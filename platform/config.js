// إعدادات المنصة. اتركها فارغة لتعمل المنصة في «الوضع التجريبي» (البيانات في الهاتف فقط).
// بعد إنشاء مشروع Supabase: ضع هنا عنوان المشروع والمفتاح العام (anon public key) من Settings > API.
window.PLATFORM_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  bookBase: "../app/",       // نسخة الشاشة التفاعلية
  emailDomain: "alumaraa-school.com", // نطاق داخلي لأسماء الحسابات فقط، لا تُرسل أي رسائل بريد
};
