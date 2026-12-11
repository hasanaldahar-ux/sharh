// إعدادات المنصة. اتركها فارغة لتعمل المنصة في «الوضع التجريبي» (البيانات في الهاتف فقط).
// بعد إنشاء مشروع Supabase: ضع هنا عنوان المشروع والمفتاح العام (anon public key) من Settings > API.
window.PLATFORM_CONFIG = {
  // الخلفية: خادم «فهم» (PHP) يعمل فقط على هذه العناوين؛ وفي غيرها (مثل GitHub Pages) تعمل المنصة تجريبياً
  backend: "php",
  phpHosts: ["fahmiq.com", "www.fahmiq.com"],
  freeChapters: [1],
  supabaseUrl: "",
  supabaseAnonKey: "",
  // بعد رفع محتوى الفصول المدفوعة إلى المخزن الخاص (tools/upload_content.py) ونشر الدالة chapter-content اجعلها true
  protectedContent: false,
  bookBase: "../app/",       // نسخة الشاشة التفاعلية
  emailDomain: "fahmiq.com", // نطاق داخلي لأسماء الحسابات فقط، لا تُرسل أي رسائل بريد
};
