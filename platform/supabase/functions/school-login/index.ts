// دخول طلاب مدارس الأمراء ببطاقة المدرسة (QR) أو برقم الطالب والرمز السري.
// المنصة تسأل نظام الأمراء من خادم إلى خادم، ثم تفتح للطالب حساباً في المنصة.
// المتغيرات السرية (supabase secrets set): UMARAA_VERIFY_URL و UMARAA_SECRET و ALLOWED_GRADES (افتراضياً e6)
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });

async function hmacHex(secret: string, body: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function randomPassword() {
  const b = new Uint8Array(24); crypto.getRandomValues(b);
  return btoa(String.fromCharCode(...b));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return reply("ok");
  if (req.method !== "POST") return reply({ error: "طريقة الطلب غير مسموحة" }, 405);
  let input: { token?: string; code?: string; pin?: string };
  try { input = await req.json(); } catch { return reply({ error: "طلب غير صحيح" }, 400); }

  const url = Deno.env.get("UMARAA_VERIFY_URL")!, secret = Deno.env.get("UMARAA_SECRET")!;
  const allowed = (Deno.env.get("ALLOWED_GRADES") ?? "e6").split(",").map((s) => s.trim());
  const body = JSON.stringify({
    token: input.token ? String(input.token).slice(0, 300) : undefined,
    code: input.code ? String(input.code).slice(0, 20) : undefined,
    pin: input.pin ? String(input.pin).slice(0, 6) : "",
    ts: Math.floor(Date.now() / 1000),
  });
  let r: Response;
  try {
    r = await fetch(url, { method: "POST", body, headers: { "Content-Type": "application/json", "X-Sig": await hmacHex(secret, body) } });
  } catch { return reply({ error: "تعذّر الاتصال بنظام المدرسة. حاول بعد قليل." }, 502); }
  const v = await r.json().catch(() => null);
  if (!v || !v.ok) return reply({ error: v?.error ?? "تعذّر التحقق من البطاقة." }, r.status >= 400 ? r.status : 401);
  if (v.need_pin) return reply({ need_pin: true, name: v.name });
  const st = v.student;
  if (!allowed.includes(st.grade_code)) return reply({ error: "المنصة لطلاب السادس العلمي فقط." }, 403);

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const email = `s${String(st.student_no).replace(/\D/g, "")}@${Deno.env.get("EMAIL_DOMAIN") ?? "alumaraa-school.com"}`;
  const password = randomPassword();
  const { data: prof } = await admin.from("profiles").select("id").eq("student_no", st.student_no).maybeSingle();
  let id = prof?.id as string | undefined;
  if (id) {
    const { error } = await admin.auth.admin.updateUserById(id, { password });
    if (error) return reply({ error: "تعذّر فتح الحساب." }, 500);
  } else {
    const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { kind: "school" } });
    if (error || !data.user) return reply({ error: "تعذّر إنشاء الحساب." }, 500);
    id = data.user.id;
  }
  await admin.from("profiles").upsert({ id, kind: "school", name: st.name, student_no: st.student_no, section: st.section, school: st.school });

  const anon = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { auth: { persistSession: false } });
  const { data: s, error } = await anon.auth.signInWithPassword({ email, password });
  if (error || !s.session) return reply({ error: "تعذّر تسجيل الدخول." }, 500);
  return reply({ session: { access_token: s.session.access_token, refresh_token: s.session.refresh_token }, name: st.name });
});
