-- منصة الفيزياء · السادس العلمي · مخطط قاعدة البيانات (Supabase / Postgres)
-- يُشغَّل مرة واحدة من SQL Editor في لوحة Supabase.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  kind text not null check (kind in ('school','public','teacher')),
  name text not null,
  phone text,
  student_no text unique,
  section text,
  school text,
  created_at timestamptz not null default now()
);

-- كارتات التفعيل: كل كارت يُستعمل مرة واحدة
create table if not exists public.cards (
  code text primary key,
  plan text not null check (plan in ('chapter','year')),
  chapter int check (chapter between 1 and 9),
  batch text not null,
  seller text,
  created_at timestamptz not null default now(),
  used_by uuid references public.profiles(id),
  used_at timestamptz
);

create table if not exists public.subscriptions (
  id bigserial primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan text not null check (plan in ('chapter','year','school')),
  chapter int,
  card_code text references public.cards(code),
  starts_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists subscriptions_user on public.subscriptions(user_id);

create table if not exists public.attempts (
  id bigserial primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  chapter int not null check (chapter between 1 and 9),
  kind text not null check (kind in ('mcq','theory','prob')),
  score int not null,
  total int not null,
  detail jsonb,
  created_at timestamptz not null default now()
);
create index if not exists attempts_user on public.attempts(user_id, created_at desc);

create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and kind = 'teacher')
$$;

-- طالب جديد من العراق: ينشأ ملفه تلقائياً من بيانات التسجيل (الاسم والهاتف)
create or replace function public.on_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.raw_user_meta_data->>'kind','public') = 'public' then
    insert into profiles (id, kind, name, phone)
    values (new.id, 'public', coalesce(nullif(new.raw_user_meta_data->>'name',''),'طالب'), new.raw_user_meta_data->>'phone')
    on conflict (id) do nothing;
  end if;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.on_new_user();

-- الفصول المفتوحة للطالب: الفصل الأول مجاني للجميع، وطالب المدرسة والأستاذ كل الفصول
create or replace function public.my_chapters() returns int[]
language sql stable security definer set search_path = public as $$
  select case
    when (select kind from profiles where id = auth.uid()) in ('school','teacher') then array[1,2,3,4,5,6,7,8,9]
    when exists (select 1 from subscriptions where user_id = auth.uid() and plan = 'year' and expires_at > now()) then array[1,2,3,4,5,6,7,8,9]
    else array(select distinct c from unnest(array[1] || array(
      select chapter from subscriptions where user_id = auth.uid() and plan = 'chapter' and expires_at > now())) c order by c)
  end
$$;

-- تفعيل كارت
create or replace function public.redeem_card(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare c cards; code_norm text := upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'سجّل الدخول أولاً'; end if;
  select * into c from cards where code = code_norm for update;
  if not found then raise exception 'رقم الكارت غير صحيح'; end if;
  if c.used_by is not null then raise exception 'هذا الكارت مستعمل من قبل'; end if;
  update cards set used_by = auth.uid(), used_at = now() where code = code_norm;
  insert into subscriptions (user_id, plan, chapter, card_code, expires_at)
  values (auth.uid(), c.plan, c.chapter, c.code,
          -- ينتهي الاشتراك في نهاية السنة الدراسية (٣١ آب)
          make_timestamptz(extract(year from now())::int + case when extract(month from now()) > 8 then 1 else 0 end, 8, 31, 23, 59, 0, 'Asia/Baghdad'));
  return json_build_object('plan', c.plan, 'chapter', c.chapter, 'chapters', my_chapters());
end $$;

-- الأستاذ يولّد دفعة كارتات
create or replace function public.make_cards(p_count int, p_plan text, p_chapter int, p_batch text, p_seller text)
returns setof text language plpgsql security definer set search_path = public as $$
declare i int; k text; alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if not is_teacher() then raise exception 'للأستاذ فقط'; end if;
  if p_count < 1 or p_count > 500 then raise exception 'العدد من ١ إلى ٥٠٠'; end if;
  for i in 1..p_count loop
    loop
      select string_agg(substr(alphabet, 1 + (get_byte(b, j) % 32), 1), '') into k
        from (select uuid_send(gen_random_uuid()) as b) r, generate_series(0, 11) j;
      exit when not exists (select 1 from cards where code = k);
    end loop;
    insert into cards (code, plan, chapter, batch, seller) values (k, p_plan, case when p_plan = 'chapter' then p_chapter end, p_batch, p_seller);
    return next k;
  end loop;
end $$;

-- لوحة الأستاذ: كل طالب مع آخر نشاط ومعدل درجاته
create or replace function public.teacher_overview() returns table (
  id uuid, kind text, name text, phone text, student_no text, section text,
  attempts bigint, avg_pct numeric, last_at timestamptz, chapters int[]
) language sql stable security definer set search_path = public as $$
  select p.id, p.kind, p.name, p.phone, p.student_no, p.section,
         count(a.id), round(avg(100.0 * a.score / nullif(a.total,0)), 0), max(a.created_at),
         array(select distinct a2.chapter from attempts a2 where a2.user_id = p.id order by 1)
  from profiles p left join attempts a on a.user_id = p.id
  where is_teacher() and p.kind <> 'teacher'
  group by p.id order by max(a.created_at) desc nulls last, p.name
$$;

alter table public.profiles enable row level security;
alter table public.cards enable row level security;
alter table public.subscriptions enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select using (id = auth.uid() or public.is_teacher());
drop policy if exists "own subs" on public.subscriptions;
create policy "own subs" on public.subscriptions for select using (user_id = auth.uid() or public.is_teacher());
drop policy if exists "teacher cards" on public.cards;
create policy "teacher cards" on public.cards for select using (public.is_teacher());
drop policy if exists "own attempts read" on public.attempts;
create policy "own attempts read" on public.attempts for select using (user_id = auth.uid() or public.is_teacher());
drop policy if exists "own attempts write" on public.attempts;
create policy "own attempts write" on public.attempts for insert with check (user_id = auth.uid());

grant execute on function public.my_chapters, public.redeem_card, public.make_cards, public.teacher_overview to authenticated;
revoke execute on function public.my_chapters, public.redeem_card, public.make_cards, public.teacher_overview from anon;

-- قائمة طلاب الأستاذ حسب الشعب (لأسئلة اليوم ولوحة الأستاذ)
-- محمية بالكامل: لا يقرؤها إلا الأستاذ. الطالب لا يرى منها شيئاً، ويرى حسابه فقط من جدول profiles.
-- الأسماء لا تُرفع إلى GitHub أبداً؛ تُضاف بملف roster-seed.sql الخاص من SQL Editor.
create table if not exists public.roster (
  id bigserial primary key,
  school text not null,          -- بنين / بنات
  section text not null,         -- A, B, أ, ب, الانتساب ...
  name text not null,
  study text,                    -- نوع الدراسة
  ord int,
  unique (school, section, name)
);
alter table public.roster enable row level security;
revoke all on public.roster from anon;
drop policy if exists "teacher roster" on public.roster;
create policy "teacher roster" on public.roster for all using (public.is_teacher()) with check (public.is_teacher());

-- ================= حماية المحتوى المدفوع =================
-- محتوى الفصول المدفوعة (من الثاني إلى التاسع) يوضع في مخزن خاص اسمه content، ولا يُقرأ إلا من الدالة
-- chapter-content بعد أن تتحقق من اشتراك الطالب. لا توجد صلاحيات قراءة للطلاب على هذا المخزن.
-- المسارات: ch2/quiz.json و ch2/bank.json و ch2/problems.json ... إلى ch9
insert into storage.buckets (id, name, public) values ('content', 'content', false) on conflict (id) do nothing;

-- ================= حماية الكارتات من التخمين =================
-- كل محاولة تفعيل تُسجَّل، وبعد ٥ محاولات خاطئة في ساعة يتوقف التفعيل لذلك الحساب ساعة كاملة.
create table if not exists public.card_attempts (
  id bigserial primary key,
  user_id uuid not null references auth.users on delete cascade,
  code text,
  ok boolean not null default false,
  at timestamptz not null default now()
);
create index if not exists card_attempts_user_at on public.card_attempts (user_id, at);
alter table public.card_attempts enable row level security;
revoke all on public.card_attempts from anon, authenticated;

-- نسخة جديدة من تفعيل الكارت: تُرجع {error} بدل رفع خطأ حتى تبقى المحاولة الخاطئة مسجّلة
create or replace function public.redeem_card(p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare c cards; code_norm text := upper(regexp_replace(coalesce(p_code,''), '[^A-Za-z0-9]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'سجّل الدخول أولاً'; end if;
  if (select count(*) from card_attempts where user_id = auth.uid() and not ok and at > now() - interval '1 hour') >= 5 then
    return json_build_object('error', 'محاولات خاطئة كثيرة. انتظر ساعة ثم حاول مرة أخرى، أو راسل الأستاذ.');
  end if;
  select * into c from cards where code = code_norm for update;
  if not found or c.used_by is not null then
    insert into card_attempts (user_id, code, ok) values (auth.uid(), left(code_norm, 40), false);
    return json_build_object('error', case when found then 'هذا الكارت مستعمل من قبل' else 'رقم الكارت غير صحيح' end);
  end if;
  update cards set used_by = auth.uid(), used_at = now() where code = code_norm;
  insert into subscriptions (user_id, plan, chapter, card_code, expires_at)
  values (auth.uid(), c.plan, c.chapter, c.code,
          make_timestamptz(extract(year from now())::int + case when extract(month from now()) > 8 then 1 else 0 end, 8, 31, 23, 59, 0, 'Asia/Baghdad'));
  insert into card_attempts (user_id, code, ok) values (auth.uid(), code_norm, true);
  return json_build_object('plan', c.plan, 'chapter', c.chapter, 'chapters', my_chapters());
end $$;
grant execute on function public.redeem_card to authenticated;
revoke execute on function public.redeem_card from anon;
