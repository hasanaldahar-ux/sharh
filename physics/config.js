// إعدادات «منصة الفيزياء» على الإنترنت (موقع مدارس الأمراء الأهلية: alumaraa-school.com/physics/)
window.PLATFORM_CONFIG = {
  backend: "php",
  phpHosts: ["alumaraa-school.com", "www.alumaraa-school.com"],
  freeChapters: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  protectedContent: false,
  bookBase: "app/",          // الكتاب التفاعلي (نسخة الشاشة): alumaraa-school.com/physics/app/
  hwBase: "https://hasanaldahar-ux.github.io/sharh/", // صفحات شرح الواجبات wN/ (عنوان رموز QR في ملزمة الواجبات)؛ ليست داخل مجلد المنصة على موقع المدرسة
  siteUrl: "https://alumaraa-school.com/physics/", // الرابط الذي يُطبع على بطاقات المشاركة وروابط الدعوة
  emailDomain: "alumaraa-school.com",
  // صفحة «عن الأستاذ» (#/about). links: اكتب اسم الحساب فقط (أو الرقم لواتساب بصيغة 9647XXXXXXXXX)، والفارغ لا يظهر
  teacher: {
    name: "أ. عبد الحسن الدهر",
    title: "ماجستير فيزياء · مدرّس فيزياء السادس العلمي في مدارس الأمراء الأهلية",
    bio: "صاحب ملزمة الدهر و«كنز الفيزياء». اكتب لي سؤالك أو ملاحظتك هنا، وسأرد عليك.",
    links: { whatsapp: "", telegram: "", instagram: "", tiktok: "", facebook: "", youtube: "" },
  },
  // اختبار تحديد المستوى لطلاب الأمراء: الفصول التي درستها كل شعبة (أول قاعدة تنطبق). match يُبحث عنه في اسم المدرسة والشعبة،
  // و sections حرف الشعبة. حدّثها كلما تقدّمت الشعب في المنهج (الطالب يستطيع تغييرها قبل الاختبار).
  umaraaProgress: [
    { match: "بنات", sections: ["أ", "ب"], chapters: [1, 2, 3, 5] }, // بنات أ و ب: الأول والثاني والثالث، والآن الاستقطاب في الخامس
    { match: "بنات", chapters: [1, 2] },                              // بقية شعب البنات: نهاية الفصل الثاني
    { match: "بنين", chapters: [1, 2, 3] },                           // البنون: منتصف الفصل الثالث
  ],
};
