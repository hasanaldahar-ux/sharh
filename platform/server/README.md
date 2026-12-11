# خلفية «فهم» على الخادم (PHP 8 + SQLite)

الملف الوحيد: `api.php`. يعمل مع أي استضافة PHP 8 فيها امتداد `pdo_sqlite`.

## مجلد البيانات (خارج الموقع دائماً)
قاعدة البيانات `fahm.db` والفصول المدفوعة `content/chN/*.json` ورمز الإعداد `SETUP-CODE.txt` تُحفظ في مجلد **خارج** مجلد المستودع.
المسار يُقرأ من إعداد، بهذا الترتيب:
1. متغيرا البيئة `FAHM_DATA_DIR` (مجلد البيانات) و `FAHM_DB` (ملف قاعدة البيانات، مثل /var/www/physics-data/db/fahm.db). إن لم يُحدَّد FAHM_DB تُنشأ fahm.db داخل مجلد البيانات.
2. ملف إعداد PHP مساره في متغير البيئة `FAHM_CONFIG`، وإلا `fahm-config.php` في المجلد الذي فوق جذر الموقع (`DOCUMENT_ROOT/..`):

```php
<?php return [
  'data_dir' => '/home/USER/fahm-data',          // يجب أن يكون موجوداً وقابلاً للكتابة لمستخدم PHP
  'free_chapters' => [1],                         // الفصول المجانية
  // دخول طلاب الأمراء ببطاقة المدرسة (اختياري، يُفعّل لاحقاً):
  // 'umaraa_verify_url' => 'https://alumaraa-school.com/fahm-verify.php',
  // 'umaraa_secret' => '...سر مشترك طويل...',
];
```
إن كان المجلد داخل المستودع ترفض الخلفية العمل. وإن لم يُحدَّد تعمل الواجهة ويظهر للطالب «الخادم غير مهيأ».
النسخ الاحتياطي: يكفي نسخ مجلد البيانات كله (SQLite في وضع WAL: انسخ `fahm.db` و `fahm.db-wal` معاً، أو استعمل `sqlite3 fahm.db ".backup backup.db"`).

## أول تشغيل
1. افتح https://fahmiq.com/platform/#/login فيظهر رابط «إعداد حساب الأستاذ (أول مرة)»، ويُنشأ الملف `SETUP-CODE.txt` في مجلد البيانات.
2. اكتب الرمز الذي فيه ورقم هاتف الأستاذ وكلمة مرور (٤ أرقام على الأقل). بعدها يُحذف الملف ولا يمكن إنشاء أستاذ آخر.
3. من «لوحة الأستاذ» ارفع مجلد `content-bucket` (الفصول المدفوعة) وملف `roster.js` (أسماء الطلاب).

## دخول طلاب الأمراء (لاحقاً)
`api.php?a=school` يرسل إلى `umaraa_verify_url` طلب POST بجسم JSON `{token, code, pin}` وترويسة `X-Fahm-Sign` = HMAC-SHA256 للجسم بالسر المشترك.
الرد المتوقع: `{"ok":true,"student_no":"1234","name":"...","section":"أ"}` أو `{"need_pin":true,"name":"..."}` أو `{"error":"..."}`.
يقبل نظام الأمراء الطالب فقط إذا كان في السادس العلمي هذه السنة.

## الأوامر
`POST api.php?a=<أمر>` بجسم JSON، والجلسة في `Authorization: Bearer <token>` (تبقى ١٨٠ يوماً).
عام: ping (GET)، status، setup، signup، signin، school، signout.
الطالب: me، chapters، redeem، attempt، attempts، progress_get، progress_put، content.
الأستاذ: overview، weekly، make_cards، roster، roster_put، content_put، content_list.
حدود المحاولات: الدخول ٨ أخطاء لكل رقم في ربع ساعة و٢٠ في اليوم، الكارت ٥ أخطاء في الساعة.
