// تسليم محتوى الفصل المدفوع بعد التحقق من الاشتراك على الخادم.
// الطلب: POST {ch: 2..9, kind: "quiz" | "bank" | "problems"} مع رمز دخول الطالب (Authorization: Bearer ...)
// الخادم يسأل my_chapters() بهوية الطالب نفسه؛ إن لم يكن الفصل مفتوحاً له يرفض، وإلا يقرأ الملف من المخزن الخاص content.
// النشر: supabase functions deploy chapter-content
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "private, no-store" },
  });
const KINDS = ["quiz", "bank", "problems"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return reply("ok");
  if (req.method !== "POST") return reply({ error: "طريقة الطلب غير مسموحة" }, 405);
  let input: { ch?: number; kind?: string };
  try { input = await req.json(); } catch { return reply({ error: "طلب غير صحيح" }, 400); }
  const ch = Number(input.ch), kind = String(input.kind || "");
  if (!Number.isInteger(ch) || ch < 1 || ch > 9 || !KINDS.includes(kind)) return reply({ error: "طلب غير صحيح" }, 400);

  const auth = req.headers.get("Authorization") ?? "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const asUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
  const { data: u } = await asUser.auth.getUser();
  if (!u?.user) return reply({ error: "انتهت الجلسة، سجّل الدخول مرة أخرى" }, 401);
  const { data: open, error: e1 } = await asUser.rpc("my_chapters");
  if (e1) return reply({ error: "تعذّر التحقق من الاشتراك" }, 500);
  if (!(open as number[]).includes(ch)) return reply({ error: "هذا الفصل يُفتح بكارت التفعيل" }, 403);

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data, error } = await admin.storage.from("content").download(`ch${ch}/${kind}.json`);
  if (error || !data) return reply(kind === "problems" ? { ch, items: [] } : { error: "محتوى الفصل غير مرفوع بعد" }, kind === "problems" ? 200 : 404);
  return reply(await data.text());
});
