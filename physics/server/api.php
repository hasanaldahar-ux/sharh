<?php
// خلفية «منصة الفيزياء» (أ. عبد الحسن الدهر) على موقع المدرسة: PHP 8 + SQLite. مستقلة تماماً عن «فهم»: قاعدة بيانات وإعداد خاصان بها
// كل الطلبات: POST server/api.php?a=<الأمر> بجسم JSON، والجلسة في الترويسة Authorization: Bearer <token>
//
// مسار البيانات (قاعدة البيانات، المحتوى المدفوع، رمز الإعداد) يُقرأ من إعداد، ولا يكون أبداً داخل مجلد المستودع:
//   1) متغيرا البيئة PHYS_DATA_DIR (مجلد البيانات) و PHYS_DB (ملف قاعدة البيانات، اختياري)، أو
//   2) ملف إعداد PHP يعيد مصفوفة ['data_dir' => '...'] ، مساره في متغير البيئة PHYS_CONFIG ،
//      وإلا يُبحث عن physics-config.php في المجلد الذي فوق جذر الموقع (DOCUMENT_ROOT/..).
// مفاتيح اختيارية في ملف الإعداد: umaraa_verify_url و umaraa_secret (دخول طلاب الأمراء ببطاقة المدرسة)، free_chapters.

declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const ALL_CH = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const CARD_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SESSION_DAYS = 180;
// امتحان يصحّحه الأستاذ: حدود ورقة الطالب المصوَّرة
const PAPER_PAGES = 12;        // أقصى عدد ملفات الورقة (صور صفحاتها، أو ملف PDF)
const PAPER_IMG = 1_500_000;   // أقصى حجم لصورة الصفحة بالبايت (التطبيق يصغّر الصورة قبل رفعها)
const PAPER_PDF = 10_000_000;  // أقصى حجم لملف PDF (يُرفع أجزاءً)
const PAPER_DAY = 6;           // أوراق الطالب في اليوم الواحد
const PAPER_OPEN = 5;          // أوراقه التي لم تُصحَّح بعد

function out($data, int $code = 200): never { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function fail(string $msg, int $code = 400): never { out(['error' => $msg], $code); }

/* ------------------------------ الإعداد ------------------------------ */
function cfg(): array {
  static $c = null; if ($c !== null) return $c;
  $c = [];
  $file = getenv('PHYS_CONFIG') ?: '';
  if (!$file && !empty($_SERVER['DOCUMENT_ROOT'])) $file = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/physics-config.php';
  if ($file && is_file($file)) { $x = include $file; if (is_array($x)) $c = $x; }
  if (getenv('PHYS_DATA_DIR')) $c['data_dir'] = getenv('PHYS_DATA_DIR');
  if (getenv('PHYS_DB')) $c['db'] = getenv('PHYS_DB');
  return $c;
}
function data_dir(): string {
  static $d = null; if ($d !== null) return $d;
  $raw = cfg()['data_dir'] ?? '';
  if (!$raw) fail('الخادم غير مهيأ بعد: حدّد مجلد البيانات (PHYS_DATA_DIR أو physics-config.php)', 503);
  $real = realpath($raw);
  if (!$real || !is_writable($real)) fail('مجلد البيانات غير موجود أو غير قابل للكتابة', 503);
  if (inside_repo($real)) fail('مجلد البيانات يجب أن يكون خارج مجلد الموقع', 503);
  return $d = $real;
}
// حماية: لا بيانات داخل المستودع (الذي يُسحب من GitHub ويُعرض على الويب)
function inside_repo(string $path): bool {
  $repo = realpath(__DIR__ . '/../..');
  return $repo && ($path === $repo || str_starts_with($path . '/', $repo . '/'));
}
// مسار قاعدة البيانات: PHYS_DB (أو 'db' في ملف الإعداد)، وإلا physics.db داخل مجلد البيانات
function db_path(): string {
  $p = cfg()['db'] ?? '';
  if (!$p) return data_dir() . '/physics.db';
  $dir = realpath(dirname($p));
  if (!$dir || !is_writable($dir)) fail('مجلد قاعدة البيانات غير موجود أو غير قابل للكتابة', 503);
  if (inside_repo($dir)) fail('قاعدة البيانات يجب أن تكون خارج مجلد الموقع', 503);
  return $dir . '/' . basename($p);
}
function free_chapters(): array { return array_map('intval', cfg()['free_chapters'] ?? [1]); }

/* ------------------------------ قاعدة البيانات ------------------------------ */
function db(): PDO {
  static $db = null; if ($db) return $db;
  $db = new PDO('sqlite:' . db_path(), null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $db->exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;');
  $db->exec(<<<SQL
    CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, kind TEXT NOT NULL CHECK (kind IN ('public','school','teacher')),
      name TEXT NOT NULL, phone TEXT UNIQUE, student_no TEXT UNIQUE, section TEXT, pass TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')), last_at TEXT);
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS cards (code TEXT PRIMARY KEY, plan TEXT NOT NULL CHECK (plan IN ('chapter','year')), chapter INTEGER, batch TEXT NOT NULL DEFAULT '', seller TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')), used_by INTEGER REFERENCES users(id), used_at TEXT);
    CREATE TABLE IF NOT EXISTS subs (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, plan TEXT NOT NULL, chapter INTEGER, card TEXT, expires_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, chapter INTEGER NOT NULL, kind TEXT NOT NULL,
      score INTEGER NOT NULL, total INTEGER NOT NULL, detail TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')));
    CREATE INDEX IF NOT EXISTS attempts_user ON attempts(user_id, created_at);
    CREATE TABLE IF NOT EXISTS progress (user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, data TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS roster (id INTEGER PRIMARY KEY, school TEXT NOT NULL, section TEXT NOT NULL, name TEXT NOT NULL, ord INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS throttle (k TEXT NOT NULL, at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS throttle_k ON throttle(k, at);
    CREATE TABLE IF NOT EXISTS subjects (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, ord INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1);
    CREATE TABLE IF NOT EXISTS teacher_subjects (user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE, PRIMARY KEY (user_id, subject_id));
    CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK (type IN ('video','lesson','booklet','exam','live')), chapter TEXT NOT NULL DEFAULT '', title TEXT NOT NULL,
      yt TEXT, url TEXT, file TEXT, body TEXT, starts_at TEXT, created_by INTEGER REFERENCES users(id) ON DELETE SET NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')));
    CREATE INDEX IF NOT EXISTS items_subject ON items(subject_id, type, id);
    CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY, user_id INTEGER, action TEXT NOT NULL, detail TEXT, ip TEXT, at TEXT NOT NULL DEFAULT (datetime('now')));
  SQL);
  migrate($db);
  return $db;
}
// الترحيل إلى البنية ٢: دور لكل حساب (owner/teacher/student)، مواد السادس العلمي، والفترة المجانية. يُنفَّذ مرة واحدة ولا يحذف شيئاً.
const SUBJECTS = ['الفيزياء', 'الكيمياء', 'الأحياء', 'الرياضيات', 'اللغة العربية', 'اللغة الإنكليزية', 'التربية الإسلامية'];
function migrate(PDO $db): void {
  migrate3($db); migrate4($db); migrate5($db); migrate6($db); migrate7($db); migrate8($db); migrate9($db); migrate10($db);
  $done = fn() => (int) $db->query("SELECT v FROM settings WHERE k = 'schema'")->fetchColumn() >= 2;
  if ($done()) return;
  $db->exec('BEGIN IMMEDIATE'); // طلب واحد فقط يرحّل؛ والبقية تنتظر ثم تجد الترحيل منجزاً
  if ($done()) { $db->exec('COMMIT'); return; }
  $cols = array_column($db->query('PRAGMA table_info(users)')->fetchAll(), 'name');
  if (!in_array('role', $cols, true)) $db->exec('ALTER TABLE users ADD COLUMN role TEXT');
  // الأستاذ الموجود قبل الترحيل هو المالك؛ وكل من سواه طالب
  $db->exec("UPDATE users SET role = CASE WHEN kind = 'teacher' THEN 'owner' ELSE 'student' END WHERE role IS NULL");
  $st = $db->prepare('INSERT OR IGNORE INTO subjects (name, ord) VALUES (?, ?)');
  foreach (SUBJECTS as $i => $n) $st->execute([$n, $i + 1]);
  $db->exec("INSERT OR IGNORE INTO teacher_subjects (user_id, subject_id) SELECT u.id, s.id FROM users u, subjects s WHERE u.role = 'owner' AND s.name = 'الفيزياء'");
  $db->exec("INSERT OR IGNORE INTO settings (k, v) VALUES ('free_all', '1')");
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema', '2') ON CONFLICT(k) DO UPDATE SET v = '2'");
  $db->exec('COMMIT');
}
// البنية ٣ (انتشار المنصة): مدرسة الطالب ومحافظته ومن دعاه ومن أين جاء، وعدّاد زيارات بلا أسماء
function migrate3(PDO $db): void {
  $db->exec('CREATE TABLE IF NOT EXISTS visits (day TEXT NOT NULL, src TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, src))');
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema3'")->fetchColumn() === '1'
      && !in_array('area', array_column($db->query('PRAGMA table_info(users)')->fetchAll(), 'name'), true)) $db->exec('ALTER TABLE users ADD COLUMN area TEXT'); // القضاء أو المنطقة (أُضيف بعد البنية ٣)
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema3'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $cols = array_column($db->query('PRAGMA table_info(users)')->fetchAll(), 'name');
  foreach (['school' => 'TEXT', 'gov' => 'TEXT', 'area' => 'TEXT', 'ref_by' => 'INTEGER', 'src' => 'TEXT'] as $c => $t) if (!in_array($c, $cols, true)) $db->exec("ALTER TABLE users ADD COLUMN $c $t");
  $db->exec('CREATE INDEX IF NOT EXISTS users_ref ON users(ref_by)');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema3', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
// البنية ٤ (امتحان يصحّحه الأستاذ): أوراق الطلاب المصوَّرة. الصور نفسها ملفات في مجلد البيانات papers/<رقم الورقة>/<رقم الملف>.jpg
// exam: مراجع أسئلة الورقة ودرجاتها (exam_clean)، pages: [{n, t, b}] رقم الملف ونوعه وحجمه، seq: آخر رقم ملف (لا يُعاد استعماله)
function migrate4(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema4'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $db->exec("CREATE TABLE IF NOT EXISTS papers (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','back','marked')), title TEXT NOT NULL, exam TEXT NOT NULL, pages TEXT NOT NULL DEFAULT '[]', seq INTEGER NOT NULL DEFAULT 0,
    bytes INTEGER NOT NULL DEFAULT 0, max INTEGER NOT NULL, mark REAL, marks TEXT, note TEXT, secs INTEGER, created_at TEXT NOT NULL DEFAULT (datetime('now')), sent_at TEXT, back_at TEXT, marked_at TEXT, seen_at TEXT)");
  $db->exec('CREATE INDEX IF NOT EXISTS papers_status ON papers(status, sent_at)'); $db->exec('CREATE INDEX IF NOT EXISTS papers_user ON papers(user_id, id)');
  if (!in_array('paper_id', array_column($db->query('PRAGMA table_info(attempts)')->fetchAll(), 'name'), true)) $db->exec('ALTER TABLE attempts ADD COLUMN paper_id INTEGER');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema4', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
// البنية ٥ (صفّي: خانة طلاب الأمراء): الواجبات التي يرسلها الأستاذ إلى الشعب وتسليماتها، و«أين وصلنا» لكل شعبة،
// و sec_fix شعبة يضعها الأستاذ يدوياً للطالب (تغلب ما يأتي من نظام الأمراء عند كل دخول)
function migrate5(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema5'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  if (!in_array('sec_fix', array_column($db->query('PRAGMA table_info(users)')->fetchAll(), 'name'), true)) $db->exec('ALTER TABLE users ADD COLUMN sec_fix TEXT');
  $db->exec("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, title TEXT NOT NULL, secs TEXT NOT NULL,
    items TEXT NOT NULL, min INTEGER NOT NULL DEFAULT 0, due_at TEXT NOT NULL, note TEXT, topic TEXT, created_by INTEGER, created_at TEXT NOT NULL DEFAULT (datetime('now','+3 hours')))");
  $db->exec("CREATE TABLE IF NOT EXISTS task_subs (task_id INTEGER NOT NULL REFERENCES tasks(id) ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INTEGER NOT NULL, total INTEGER NOT NULL, secs INTEGER, answers TEXT, late INTEGER NOT NULL DEFAULT 0, at TEXT NOT NULL DEFAULT (datetime('now','+3 hours')), PRIMARY KEY (task_id, user_id))");
  $db->exec('CREATE TABLE IF NOT EXISTS sec_reach (sec TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at TEXT NOT NULL)');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema5', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
// البنية ٦ (المسابقة المباشرة): غرفة حتى عشرة طلاب يجيبون الأسئلة نفسها في الوقت نفسه، كلٌّ من جهازه.
// الأوقات بالثواني (microtime). qs: [[الفصل, رقم السؤال في content/chN.json]]. الساعة: cur رقم السؤال الحالي، cur_at بدايته، all_at لحظة أجاب الجميع
// من يدخل بعد بدء المسابقة (late) يلعب الأسئلة نفسها وحده بساعته الخاصة في room_players
function migrate6(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema6'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $db->exec("CREATE TABLE IF NOT EXISTS rooms (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL, owner INTEGER NOT NULL, chs TEXT NOT NULL, n INTEGER NOT NULL, secs INTEGER NOT NULL,
    qs TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'wait', cur INTEGER NOT NULL DEFAULT 0, cur_at REAL, all_at REAL, next TEXT, created REAL NOT NULL)");
  $db->exec('CREATE INDEX IF NOT EXISTS rooms_code ON rooms(code, created)');
  $db->exec("CREATE TABLE IF NOT EXISTS room_players (room INTEGER NOT NULL REFERENCES rooms(id) ON DELETE CASCADE, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INTEGER NOT NULL DEFAULT 0, ans TEXT NOT NULL DEFAULT '{}', late INTEGER NOT NULL DEFAULT 0, cur INTEGER, cur_at REAL, all_at REAL, joined REAL NOT NULL, PRIMARY KEY (room, user_id))");
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema6', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
// البنية ٧ (ضوابط التسجيل): dev معرّف الجهاز الذي سجّل منه (عشوائي من المتصفح)، flag سبب المراجعة عند الأستاذ (null: لا مراجعة)
function migrate7(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema7'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $cols = array_column($db->query('PRAGMA table_info(users)')->fetchAll(), 'name');
  if (!in_array('dev', $cols, true)) $db->exec('ALTER TABLE users ADD COLUMN dev TEXT');
  if (!in_array('flag', $cols, true)) $db->exec('ALTER TABLE users ADD COLUMN flag TEXT');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema7', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
// البنية ٨ (الإشعارات): اشتراك إشعارات الويب لكل جهاز (endpoint فريد)، ومفتاحا التشفير من المتصفح
function migrate8(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema8'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $db->exec("CREATE TABLE IF NOT EXISTS push_subs (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, endpoint TEXT NOT NULL UNIQUE,
    p256dh TEXT NOT NULL, auth TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')), seen_at TEXT)");
  $db->exec('CREATE INDEX IF NOT EXISTS push_subs_user ON push_subs(user_id)');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema8', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}

// البنية ١٠ (لوحة التحكم): الأستاذ يوقف حساب طالب (blocked = 1) فيخرج من كل أجهزته ولا يدخل حتى يعيده
function migrate10(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema10'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $cols = array_column($db->query('PRAGMA table_info(users)')->fetchAll(PDO::FETCH_ASSOC), 'name');
  if (!in_array('blocked', $cols, true)) $db->exec('ALTER TABLE users ADD COLUMN blocked INTEGER NOT NULL DEFAULT 0');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema10', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}

// البنية ٩ (مراسلة الأستاذ): محادثة واحدة لكل طالب مع الأستاذ؛ t = 1 رسالة الأستاذ، seen وقت قراءة الطرف الآخر
function migrate9(PDO $db): void {
  if ((string) $db->query("SELECT v FROM settings WHERE k = 'schema9'")->fetchColumn() === '1') return;
  $db->exec('BEGIN IMMEDIATE');
  $db->exec("CREATE TABLE IF NOT EXISTS msgs (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, t INTEGER NOT NULL DEFAULT 0,
    body TEXT NOT NULL, at TEXT NOT NULL DEFAULT (datetime('now')), seen TEXT)");
  $db->exec('CREATE INDEX IF NOT EXISTS msgs_user ON msgs(user_id, id)');
  $db->exec("INSERT INTO settings (k, v) VALUES ('schema9', '1') ON CONFLICT(k) DO UPDATE SET v = '1'");
  $db->exec('COMMIT');
}
function msg_body(array $in): string {
  $b = trim(preg_replace('/[\x{0}-\x{8}\x{B}\x{C}\x{E}-\x{1F}]/u', '', (string) ($in['body'] ?? '')));
  if ($b === '') fail('اكتب رسالتك'); if (mb_strlen($b) > 1000) fail('الرسالة أطول من ألف حرف'); return $b;
}
function msg_rows(int $uid): array { return array_map(fn($m) => ['id' => (int) $m['id'], 'mine' => !(int) $m['t'], 'body' => $m['body'], 'at' => $m['at']], rows('SELECT * FROM msgs WHERE user_id = ? ORDER BY id', [$uid])); }
/* ------------------------------ الإشعارات (Web Push: RFC 8291 + VAPID RFC 8292) ------------------------------ */
// لا خدمة خارجية مدفوعة: الخادم يوقّع بمفتاحه (vapid.pem في مجلد البيانات، يُنشأ أول مرة) ويشفّر كل إشعار لجهاز واحد.
// خدمات الإشعارات المقبولة: Google (أندرويد وكروم)، Mozilla، Apple (آيفون بعد التثبيت)، Microsoft. push_hosts في الإعداد للفحوص فقط.
const PUSH_HOSTS = ['fcm.googleapis.com', 'android.googleapis.com', 'updates.push.services.mozilla.com', 'push.apple.com', 'notify.windows.com'];
function b64u(string $b): string { return rtrim(strtr(base64_encode($b), '+/', '-_'), '='); }
function unb64u(string $s): string { return (string) base64_decode(strtr($s, '-_', '+/')); }
function ec_raw($key): string { $d = openssl_pkey_get_details($key)['ec']; return "\x04" . str_pad($d['x'], 32, "\0", STR_PAD_LEFT) . str_pad($d['y'], 32, "\0", STR_PAD_LEFT); }
function ec_pub(string $raw) { // نقطة عامة خام (٦٥ بايت) ← مفتاح openssl
  $der = hex2bin('3059301306072a8648ce3d020106082a8648ce3d030107034200') . $raw;
  return openssl_pkey_get_public("-----BEGIN PUBLIC KEY-----\n" . chunk_split(base64_encode($der), 64, "\n") . "-----END PUBLIC KEY-----\n");
}
function ec_new() { return openssl_pkey_new(['curve_name' => 'prime256v1', 'private_key_type' => OPENSSL_KEYTYPE_EC]); }
function vapid_key() {
  static $k = null; if ($k) return $k;
  $f = data_dir() . '/vapid.pem';
  if (!is_file($f)) { $n = ec_new(); openssl_pkey_export($n, $pem); $tmp = $f . '.' . bin2hex(random_bytes(4)); file_put_contents($tmp, $pem); @chmod($tmp, 0600); if (!is_file($f)) rename($tmp, $f); else @unlink($tmp); }
  return $k = openssl_pkey_get_private((string) file_get_contents($f));
}
function push_host_ok(string $url): bool {
  $p = parse_url($url); $h = strtolower((string) ($p['host'] ?? '')); if (!$h || isset($p['user']) || isset($p['pass'])) return false;
  if (in_array($h, (array) (cfg()['push_hosts'] ?? []), true)) return in_array($p['scheme'] ?? '', ['http', 'https'], true);
  if (($p['scheme'] ?? '') !== 'https' || isset($p['port'])) return false;
  foreach (PUSH_HOSTS as $ok) if ($h === $ok || str_ends_with($h, '.' . $ok)) return true;
  return false;
}
function der2raw(string $der): string { // توقيع ECDSA بصيغة DER ← r||s (٦٤ بايت) كما يطلب JWT
  $o = 2 + (ord($der[1]) & 0x80 ? (ord($der[1]) & 0x7f) : 0);
  $rl = ord($der[$o + 1]); $r = substr($der, $o + 2, $rl); $o += 2 + $rl; $sl = ord($der[$o + 1]); $sg = substr($der, $o + 2, $sl);
  return str_pad(ltrim($r, "\0"), 32, "\0", STR_PAD_LEFT) . str_pad(ltrim($sg, "\0"), 32, "\0", STR_PAD_LEFT);
}
function vapid_header(string $endpoint): string {
  $p = parse_url($endpoint); $aud = $p['scheme'] . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : '');
  $sub = (string) (cfg()['push_contact'] ?? 'https://alumaraa-school.com/physics/');
  $data = b64u('{"typ":"JWT","alg":"ES256"}') . '.' . b64u(json_encode(['aud' => $aud, 'exp' => time() + 12 * 3600, 'sub' => $sub], JSON_UNESCAPED_SLASHES));
  openssl_sign($data, $sig, vapid_key(), OPENSSL_ALGO_SHA256);
  return 'vapid t=' . $data . '.' . b64u(der2raw($sig)) . ', k=' . b64u(ec_raw(vapid_key()));
}
function push_encrypt(string $plain, string $ua_pub, string $auth): string { // RFC 8291، سجل واحد aes128gcm
  $eph = ec_new(); $as_pub = ec_raw($eph); $peer = ec_pub($ua_pub); if (!$peer) throw new RuntimeException('مفتاح غير صالح');
  $shared = openssl_pkey_derive($peer, $eph, 32);
  $ikm = hash_hkdf('sha256', $shared, 32, "WebPush: info\0" . $ua_pub . $as_pub, $auth);
  $salt = random_bytes(16);
  $cek = hash_hkdf('sha256', $ikm, 16, "Content-Encoding: aes128gcm\0", $salt);
  $nonce = hash_hkdf('sha256', $ikm, 12, "Content-Encoding: nonce\0", $salt);
  $ct = openssl_encrypt($plain . "\x02", 'aes-128-gcm', $cek, OPENSSL_RAW_DATA, $nonce, $tag);
  return $salt . pack('N', 4096) . chr(65) . $as_pub . $ct . $tag;
}
// يرسل إلى اشتراكات (صفوف push_subs) معاً (curl_multi إن وُجد)، ويحذف ما ردّت عليه الخدمة بأنه انتهى (404/410). يعيد [وصل، فشل]
function push_send(array $subs, array $msg): array {
  $body = json_encode($msg, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); $ok = 0; $bad = 0; $dead = [];
  $reqs = [];
  foreach ($subs as $s) {
    try { $enc = push_encrypt($body, unb64u($s['p256dh']), unb64u($s['auth'])); } catch (Throwable $e) { $bad++; $dead[] = $s['id']; continue; }
    $reqs[] = [$s, $enc, ['Content-Type: application/octet-stream', 'Content-Encoding: aes128gcm', 'TTL: 86400', 'Urgency: normal', 'Authorization: ' . vapid_header($s['endpoint'])]];
  }
  $done = function (array $s, int $code) use (&$ok, &$bad, &$dead) { if ($code >= 200 && $code < 300) $ok++; else { $bad++; if ($code === 404 || $code === 410) $dead[] = $s['id']; } };
  if (function_exists('curl_multi_init')) {
    foreach (array_chunk($reqs, 50) as $chunk) {
      $mh = curl_multi_init(); $hs = [];
      foreach ($chunk as $i => [$s, $enc, $h]) { $c = curl_init($s['endpoint']);
        curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $enc, CURLOPT_HTTPHEADER => $h, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_FOLLOWLOCATION => false]);
        curl_multi_add_handle($mh, $c); $hs[$i] = $c; }
      do { $st = curl_multi_exec($mh, $run); if ($run) curl_multi_select($mh, 1.0); } while ($run && $st === CURLM_OK);
      foreach ($hs as $i => $c) { $done($chunk[$i][0], (int) curl_getinfo($c, CURLINFO_RESPONSE_CODE)); curl_multi_remove_handle($mh, $c); curl_close($c); }
      curl_multi_close($mh);
    }
  } else {
    foreach ($reqs as [$s, $enc, $h]) {
      $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => implode("\r\n", $h), 'content' => $enc, 'timeout' => 10, 'ignore_errors' => true, 'follow_location' => 0]]);
      @file_get_contents($s['endpoint'], false, $ctx); $code = 0; foreach (($http_response_header ?? []) as $l) if (preg_match('#^HTTP/\S+\s+(\d+)#', $l, $m)) $code = (int) $m[1];
      $done($s, $code);
    }
  }
  foreach ($dead as $id) q('DELETE FROM push_subs WHERE id = ?', [$id]);
  return [$ok, $bad];
}
// يرسل بعد أن يصل رد الطلب إلى المتصفح (PHP-FPM)، فلا ينتظر الأستاذ؛ في خادم التطوير يرسل قبل الرد
function push_later(callable $fn): void { if (function_exists('fastcgi_finish_request')) register_shutdown_function(function () use ($fn) { fastcgi_finish_request(); try { $fn(); } catch (Throwable $e) {} }); else { try { $fn(); } catch (Throwable $e) {} } }
function push_subs_for(?array $secs): array { // كل الاشتراكات، أو اشتراكات طلاب الأمراء في شعب معيّنة
  $l = rows('SELECT p.id, p.endpoint, p.p256dh, p.auth, u.kind, u.school, u.section, u.sec_fix FROM push_subs p JOIN users u ON u.id = p.user_id' . ($secs === null ? '' : " WHERE u.kind = 'school'"));
  return $secs === null ? $l : array_values(array_filter($l, fn($r) => in_array(sec_of($r), $secs, true)));
}
// الاسم الثلاثي: كلمات عربية فقط (٣ إلى ٦)، كل كلمة حرفان فأكثر، بلا حرف مكرر ثلاث مرات متتالية، ولا كلمة تتكرر في الاسم، ولا كلمة مسيئة
const BAD_WORDS = ['حمار', 'كلب', 'زبالة', 'غبي', 'حيوان', 'قرد', 'خنزير', 'تافه', 'زق', 'منيوك', 'كحبة', 'عاهرة', 'قحبة', 'شرموطة', 'طيز', 'زب', 'كس', 'خرا', 'اختبار', 'مجهول'];
function name_check(string $n): string {
  $n = trim(preg_replace('/\s+/u', ' ', $n));
  if (preg_match('/[^\x{0621}-\x{064A}\x{0671}-\x{06D3}\x{0640} ]/u', $n)) fail('اكتب اسمك الثلاثي بالعربية، بلا أرقام ولا رموز');
  $w = explode(' ', $n);
  if (count($w) < 3 || count($w) > 6) fail('اكتب اسمك الثلاثي: اسمك واسم أبيك وجدك');
  foreach ($w as $x) {
    if (mb_strlen($x) < 2) fail('اكتب اسمك الثلاثي كاملاً، لا حروفاً مفردة');
    if (preg_match('/(.)\1\1/u', $x)) fail('تأكد من كتابة اسمك صحيحاً');
    if (in_array($x, BAD_WORDS, true)) fail('هذا لا يبدو اسماً حقيقياً. اكتب اسمك الثلاثي');
  }
  if (count(array_unique($w)) < count($w)) fail('تأكد من كتابة اسمك الثلاثي صحيحاً');
  return $n;
}
function pin_check(string $p): string {
  $p = latin($p); if (!preg_match('/^\d{4}$/', $p)) fail('الرمز السري ٤ أرقام');
  if (preg_match('/^(\d)\1{3}$/', $p) || in_array($p, ['1234', '4321', '0123', '9876', '1212'], true)) fail('اختر رمزاً سرياً أصعب من هذا');
  return $p;
}
const BLOCKED = 'هذا الحساب موقوف. راسل الأستاذ لإعادته';
const GOVS = ['بغداد', 'البصرة', 'نينوى', 'أربيل', 'النجف', 'كربلاء', 'بابل', 'ذي قار', 'ميسان', 'واسط', 'الديوانية', 'المثنى', 'الأنبار', 'صلاح الدين', 'ديالى', 'كركوك', 'السليمانية', 'دهوك', 'حلبجة', 'خارج العراق'];
const SRCS = ['direct', 'card', 'challenge', 'room', 'invite', 'qr', 'umaraa', 'g_teacher', 'g_parent', 'g_student']; // g_*: زائر بلا حساب (مدرّس، ولي أمر، طالب)
// رمز الدعوة: رقم الحساب بصيغة قصيرة (لا يكشف شيئاً، ويُعرف به من دعا من)
function ref_code(int $id): string { return 'f' . base_convert((string) ($id * 7 + 1000), 10, 36); }
function ref_id(string $c): ?int { if (!preg_match('/^f([0-9a-z]{1,10})$/', strtolower($c), $m)) return null; $n = (int) base_convert($m[1], 36, 10) - 1000; return $n > 0 && $n % 7 === 0 ? intdiv($n, 7) : null; }
function ckey_secret(): string {
  $v = (string) (row("SELECT v FROM settings WHERE k = 'ckey_secret'")['v'] ?? '');
  if ($v !== '') return $v;
  q("INSERT INTO settings (k, v) VALUES ('ckey_secret', ?) ON CONFLICT(k) DO NOTHING", [bin2hex(random_bytes(32))]);
  return (string) row("SELECT v FROM settings WHERE k = 'ckey_secret'")['v'];
}
function q(string $sql, array $p = []): PDOStatement { $s = db()->prepare($sql); $s->execute($p); return $s; }
function row(string $sql, array $p = []) { return q($sql, $p)->fetch() ?: null; }
function rows(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }

/* ------------------------------ أدوات ------------------------------ */
function latin(string $s): string { return strtr($s, ['٠'=>'0','١'=>'1','٢'=>'2','٣'=>'3','٤'=>'4','٥'=>'5','٦'=>'6','٧'=>'7','٨'=>'8','٩'=>'9','۰'=>'0','۱'=>'1','۲'=>'2','۳'=>'3','۴'=>'4','۵'=>'5','۶'=>'6','۷'=>'7','۸'=>'8','۹'=>'9']); }
function norm_phone(string $p): string {
  $d = preg_replace('/\D/', '', latin($p));
  if (str_starts_with($d, '00964')) $d = substr($d, 5); elseif (str_starts_with($d, '964')) $d = substr($d, 3);
  if (strlen($d) === 10 && $d[0] === '7') $d = '0' . $d;
  if (!preg_match('/^07\d{9}$/', $d)) fail('اكتب رقم الهاتف العراقي كاملاً، مثل 07701234567');
  return $d;
}
function norm_code(string $c): string { return preg_replace('/[^A-Z0-9]/', '', strtoupper(latin($c))); }
function ip(): string { return $_SERVER['REMOTE_ADDR'] ?? '?'; }
// حد المحاولات: يرفض إذا تجاوز المفتاح $max خلال $win ثانية
function throttle(string $k, int $max, int $win, string $msg): void {
  q('DELETE FROM throttle WHERE at < ?', [time() - 86400]);
  $n = (int) row('SELECT count(*) n FROM throttle WHERE k = ? AND at > ?', [$k, time() - $win])['n'];
  if ($n >= $max) fail($msg, 429);
}
function hit(string $k): void { q('INSERT INTO throttle (k, at) VALUES (?, ?)', [$k, time()]); }
function role(array $u): string { return $u['role'] ?? ($u['kind'] === 'teacher' ? 'owner' : 'student'); }
function public_user(array $u): array {
  $r = ['id' => (string) $u['id'], 'kind' => $u['kind'], 'role' => role($u), 'name' => $u['name'], 'phone' => $u['phone'], 'student_no' => $u['student_no'], 'section' => $u['section'],
    'school' => $u['school'] ?? null, 'gov' => $u['gov'] ?? null, 'area' => $u['area'] ?? null, 'ref' => ref_code((int) $u['id'])];
  if ($r['role'] !== 'student') $r['subjects'] = my_subjects($u);
  return $r;
}
// المواد التي يرفع لها هذا الحساب: المالك كلها، والمدرّس موادّه فقط
function my_subjects(array $u): array {
  if (role($u) === 'owner') return array_map('intval', array_column(rows('SELECT id FROM subjects ORDER BY ord'), 'id'));
  if (role($u) !== 'teacher') return [];
  return array_map('intval', array_column(rows('SELECT subject_id id FROM teacher_subjects WHERE user_id = ?', [$u['id']]), 'id'));
}
function setting(string $k, string $def = ''): string { $r = row('SELECT v FROM settings WHERE k = ?', [$k]); return $r ? $r['v'] : $def; }
function free_all(): bool { return setting('free_all', '0') === '1'; }
function audit(?array $u, string $action, string $detail = ''): void {
  q('INSERT INTO audit (user_id, action, detail, ip) VALUES (?, ?, ?, ?)', [$u['id'] ?? null, $action, mb_substr($detail, 0, 300), ip()]);
}
// رابط يوتيوب إلى معرّف الفيديو (١١ خانة). يقبل youtu.be و watch?v= و live/ و embed/ و shorts/
function yt_id(string $url): string {
  $url = trim($url);
  if (preg_match('~^https?://(?:www\.|m\.)?(?:youtu\.be/|youtube\.com/(?:watch\?(?:[^#]*&)?v=|live/|embed/|shorts/))([A-Za-z0-9_-]{11})(?:[?&#/].*)?$~', $url, $m)) return $m[1];
  fail('رابط يوتيوب غير صحيح. انسخ رابط الفيديو كما هو من يوتيوب');
}
// إعدادات الموقع من لوحة التحكم (settings k = 'site'): تعريف الأستاذ وحساباته، إعلان الرئيسية، موعد الامتحان، فتح التسجيل
const SOCS = ['whatsapp', 'telegram', 'instagram', 'tiktok', 'facebook', 'youtube'];
function site_get(): array {
  $v = json_decode((string) (row("SELECT v FROM settings WHERE k = 'site'")['v'] ?? ''), true);
  return is_array($v) ? $v : [];
}
function site_clean(string $t, int $max): string { return mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $t)), 0, $max); }
function new_session(int $uid): array {
  if ((int) (row('SELECT blocked FROM users WHERE id = ?', [$uid])['blocked'] ?? 0)) fail(BLOCKED, 403);
  $t = bin2hex(random_bytes(32));
  q('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, datetime(\'now\', ?))', [hash('sha256', $t), $uid, '+' . SESSION_DAYS . ' days']);
  q('UPDATE users SET last_at = datetime(\'now\') WHERE id = ?', [$uid]);
  return ['token' => $t, 'user' => public_user(row('SELECT * FROM users WHERE id = ?', [$uid]))];
}
function bearer(): string {
  $h = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
  if (!$h && function_exists('getallheaders')) foreach (getallheaders() as $k => $v) if (strtolower($k) === 'authorization') $h = $v;
  return preg_match('/^Bearer\s+([a-f0-9]{64})$/i', trim($h), $m) ? $m[1] : '';
}
function me(bool $required = true): ?array {
  static $u = false; if ($u !== false) return $u ?: ($required ? fail('سجّل الدخول أولاً', 401) : null);
  $t = bearer(); $u = null;
  if ($t) $u = row('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > datetime(\'now\')', [hash('sha256', $t)]);
  if (!$u && $required) fail('انتهت الجلسة، سجّل الدخول مرة أخرى', 401);
  if ($u && (int) ($u['blocked'] ?? 0)) { $u = null; fail(BLOCKED, 403); }
  // آخر ظهور: يُحدَّث مرة كل عشر دقائق على الأكثر، لتعرف لوحة المالك من دخل اليوم
  if ($u) q("UPDATE users SET last_at = datetime('now') WHERE id = ? AND (last_at IS NULL OR last_at < datetime('now','-10 minutes'))", [$u['id']]);
  return $u;
}
function owner(): array { $u = me(); if (role($u) !== 'owner') fail('للمالك فقط', 403); return $u; }
// من يرفع محتوى هذه المادة: المالك، أو مدرّسها
function editor(int $subject): array {
  $u = me(); if (!row('SELECT 1 FROM subjects WHERE id = ?', [$subject])) fail('المادة غير موجودة', 404);
  if (!in_array($subject, my_subjects($u), true)) fail('هذه المادة ليست من موادّك', 403);
  return $u;
}
function my_chapters(array $u): array {
  if ($u['kind'] !== 'public' || free_all()) return ALL_CH; // الفترة المجانية: كل الفصول لكل مسجَّل
  $s = rows('SELECT plan, chapter FROM subs WHERE user_id = ? AND expires_at > datetime(\'now\')', [$u['id']]);
  foreach ($s as $x) if ($x['plan'] === 'year') return ALL_CH;
  $ch = free_chapters(); foreach ($s as $x) if ($x['chapter']) $ch[] = (int) $x['chapter'];
  $ch = array_values(array_unique(array_filter($ch, fn($c) => in_array($c, ALL_CH, true)))); sort($ch); return $ch;
}
/* ------------------------------ امتحان يصحّحه الأستاذ ------------------------------ */
// من يرسل ورقته؟ إعداد يغيّره الأستاذ من لوحته: school طلاب مدارس الأمراء فقط (الأصل)، all كل الطلاب، off لا أحد
function papers_from(): string { $v = setting('papers', 'school'); return in_array($v, ['school', 'all', 'off'], true) ? $v : 'school'; }
function paper_can(array $u): bool { if (role($u) !== 'student') return false; $f = papers_from(); return $f === 'all' || ($f === 'school' && $u['kind'] === 'school'); }
function paper_dir(int $id): string { return data_dir() . '/papers/' . $id; }
function paper_rm(int $id): void { $d = paper_dir($id); foreach (glob("$d/*") ?: [] as $f) @unlink($f); @rmdir($d); }
// الورقة لصاحبها وللأستاذ فقط. لغيرهما «غير موجودة»، فلا يُعرف حتى وجودها. $own: لصاحبها وحده (رفع الصور والإرسال)
function paper(int $id, array $u, bool $own = false): array {
  $p = $id > 0 ? row('SELECT * FROM papers WHERE id = ?', [$id]) : null;
  if (!$p || ((int) $p['user_id'] !== (int) $u['id'] && ($own || role($u) !== 'owner'))) fail('الورقة غير موجودة', 404);
  return $p;
}
function paper_pages(array $p): array { $x = json_decode($p['pages'] ?: '[]', true); return is_array($x) ? array_values($x) : []; }
function pages_out(array $pages): array { return array_map(fn($x) => ['n' => (int) $x['n'], 't' => (string) $x['t']], $pages); }
function pages_save(int $id, array $pages, ?int $seq = null): void {
  q('UPDATE papers SET pages = ?, bytes = ?' . ($seq === null ? '' : ', seq = ' . $seq) . ' WHERE id = ?', [json_encode(array_values($pages)), array_sum(array_column($pages, 'b')), $id]);
}
// ورقة الامتحان كما يرسلها التطبيق: مراجع إلى أسئلة المنصة (النوع والفصل والمعرّف) ودرجة كل سؤال. لا يُخزَّن غير هذه الحقول،
// فلا يصل إلى شاشة الأستاذ نص HTML كتبه طالب: التطبيق يعيد رسم السؤال من محتوى المنصة بمعرّفه، و txt نص احتياطي يُعرض مهرَّباً.
// k: th سؤال شرح من بنك الملزمة، wz مسألة وزارية محلولة، pr مسألة بمعطيات متغيرة (r رقم صف المعطيات، v فهرس قيمة كل متغير)
function exam_clean($e): array {
  $bad = fn() => fail('ورقة الامتحان غير صالحة');
  if (!is_array($e)) $bad();
  $type = $e['type'] ?? ''; $mode = $e['mode'] ?? ''; $items = $e['items'] ?? null;
  if (!in_array($type, ['daily', 'monthly', 'mid'], true) || !in_array($mode, ['mix', 'th', 'pr'], true)) $bad();
  if (!is_array($items) || !array_is_list($items) || count($items) < 1 || count($items) > 40) $bad();
  $out = [];
  foreach ($items as $x) {
    if (!is_array($x)) $bad();
    $k = $x['k'] ?? ''; $ch = $x['ch'] ?? 0; $id = $x['id'] ?? ''; $pts = $x['pts'] ?? 0;
    if (!in_array($k, ['th', 'wz', 'pr'], true) || !is_int($ch) || !in_array($ch, ALL_CH, true) || !is_string($id) || !preg_match('/^[A-Za-z0-9_-]{1,24}$/', $id) || !is_int($pts) || $pts < 1 || $pts > 100) $bad();
    $it = ['k' => $k, 'ch' => $ch, 'id' => $id, 'pts' => $pts, 'txt' => is_string($x['txt'] ?? null) ? mb_substr($x['txt'], 0, 600) : ''];
    if ($k === 'pr') {
      $r = $x['r'] ?? null; $v = $x['v'] ?? []; $vv = [];
      if (($r !== null && (!is_int($r) || $r < 0 || $r > 500)) || !is_array($v) || count($v) > 12) $bad();
      foreach ($v as $name => $i) { if (!is_string($name) || !preg_match('/^[A-Za-z]\w{0,11}$/', $name) || !is_int($i) || $i < 0 || $i > 500) $bad(); $vv[$name] = $i; }
      $it['r'] = $r; $it['v'] = (object) $vv;
    }
    $out[] = $it;
  }
  return ['type' => $type, 'mode' => $mode, 'title' => mb_substr(trim(is_string($e['title'] ?? null) ? $e['title'] : ''), 0, 120) ?: 'امتحان', 'min' => max(1, min(600, (int) ($e['min'] ?? 0))), 'items' => $out];
}
// تنظيف يجري مع فتح ورقة جديدة ومع فتح الأستاذ قائمته: المسودة المتروكة ثلاثة أيام تُحذف، والورقة المعادة التي لم يرسلها الطالب ثانية خلال ١٤ يوماً تُحذف،
// وصور الورقة المصحَّحة تُحذف بعد ٦٠ يوماً (أو papers_keep_days في ملف الإعداد) وتبقى درجتها وملاحظة الأستاذ
function paper_sweep(): void {
  foreach (rows("SELECT id FROM papers WHERE (status = 'draft' AND created_at < datetime('now','-3 days')) OR (status = 'back' AND back_at < datetime('now','-14 days'))") as $p) { paper_rm((int) $p['id']); q('DELETE FROM papers WHERE id = ?', [$p['id']]); }
  $keep = max(1, (int) (cfg()['papers_keep_days'] ?? 60));
  foreach (rows("SELECT id FROM papers WHERE status = 'marked' AND bytes > 0 AND marked_at < datetime('now', ?)", ["-$keep days"]) as $p) { paper_rm((int) $p['id']); q("UPDATE papers SET pages = '[]', bytes = 0 WHERE id = ?", [$p['id']]); }
}
function paper_row(array $p): array {
  $note = in_array($p['status'], ['marked', 'back'], true);
  return ['id' => (int) $p['id'], 'status' => $p['status'], 'title' => $p['title'], 'max' => (int) $p['max'], 'mark' => $p['mark'] === null ? null : (float) $p['mark'], 'note' => $note ? (string) $p['note'] : '',
    'pages' => count(paper_pages($p)), 'created_at' => $p['created_at'], 'sent_at' => $p['sent_at'], 'marked_at' => $p['marked_at'], 'seen' => !($note && $p['seen_at'] === null)];
}

/* ------------------------------ صفّي: خانة طلاب الأمراء ------------------------------ */
// الشعبة تأتي من دخول الطالب من نظام الأمراء (اسم المدرسة وحرف الشعبة)، فلا يجمع الأستاذ طلابه يدوياً: «بنين|أ»، «بنات|ب».
// إن نقل الأستاذ طالباً يدوياً (sec_fix) غلب نقلُه ما يأتي من نظام الأمراء
function sec_of(array $u): ?string {
  if ($u['kind'] !== 'school') return null;
  if (!empty($u['sec_fix'])) return $u['sec_fix'];
  $school = (string) ($u['school'] ?? ''); $g = str_contains($school, 'بنات') ? 'بنات' : (str_contains($school, 'بنين') ? 'بنين' : ($school ?: 'الأمراء'));
  $parts = preg_split('/\s+/u', trim((string) ($u['section'] ?? ''))); $l = end($parts) ?: '؟';
  return $g . '|' . $l;
}
function sec_label(string $sec): string { return str_replace('|', ' · ', $sec); }
function sec_ok(string $sec): bool { return (bool) preg_match('/^[^|<>"]{1,40}\|[^|<>"]{1,12}$/u', $sec); }
// طلاب الأمراء في كل شعبة: [sec => [صفوف الطلاب]]
function sec_students(): array { $by = []; foreach (rows("SELECT * FROM users WHERE kind = 'school' ORDER BY name") as $u) $by[sec_of($u)][] = $u; return $by; }
function reach_of(string $sec): ?array { $r = row('SELECT data FROM sec_reach WHERE sec = ?', [$sec]); return $r ? json_decode($r['data'], true) : null; }
function now3(): string { return gmdate('Y-m-d H:i:s', time() + 3 * 3600); } // الوقت بتوقيت بغداد (مواعيد الواجبات تُكتب به)
// أسئلة الواجب: مراجع كما في ورقة الامتحان (exam_clean)، ومعها mc سؤال اختيار من متعدد برقمه في ملف الفصل. لا يُخزَّن نص HTML
function task_items($items): array {
  if (!is_array($items) || !array_is_list($items) || count($items) < 1 || count($items) > 40) fail('أسئلة الواجب غير صالحة');
  $mc = []; $rest = [];
  foreach ($items as $x) { if (is_array($x) && ($x['k'] ?? '') === 'mc') $mc[] = $x; else $rest[] = $x; }
  $out = $rest ? exam_clean(['type' => 'daily', 'mode' => 'mix', 'items' => $rest])['items'] : [];
  foreach ($mc as $x) {
    $ch = $x['ch'] ?? 0; $id = $x['id'] ?? ''; $pts = $x['pts'] ?? 0;
    if (!is_int($ch) || !in_array($ch, ALL_CH, true) || !is_string($id) || !preg_match('/^\d{1,4}$/', $id) || !is_int($pts) || $pts < 1 || $pts > 100) fail('أسئلة الواجب غير صالحة');
    $out[] = ['k' => 'mc', 'ch' => $ch, 'id' => $id, 'pts' => $pts, 'txt' => is_string($x['txt'] ?? null) ? mb_substr($x['txt'], 0, 600) : ''];
  }
  // الترتيب كما أرسله الأستاذ
  $byKey = [];
  foreach ($out as $o) $byKey[$o['k'] . '|' . $o['ch'] . '|' . $o['id']][] = $o;
  $res = []; foreach ($items as $x) { $k = ($x['k'] ?? '') . '|' . ($x['ch'] ?? '') . '|' . ($x['id'] ?? ''); $res[] = array_shift($byKey[$k]); }
  return $res;
}
// أنواع ما يرسله الأستاذ: prep تحضير (يقرأ الطالب شرح الموضوع ثم يجيب أسئلة قصيرة)، hw واجب يومي، quiz أسئلة يومية (اختيار من متعدد)،
// وامتحان: exam يومي، monthly شهري، mid نصف السنة، wz وزاري تجريبي (أسئلة الوزاري ومسائله المحلولة)
const TASK_KINDS = ['prep', 'hw', 'quiz', 'exam', 'monthly', 'mid', 'wz'];
function task_row(array $t): array {
  return ['id' => (int) $t['id'], 'kind' => $t['kind'], 'title' => $t['title'], 'secs' => json_decode($t['secs'], true), 'n' => count(json_decode($t['items'], true)),
    'min' => (int) $t['min'], 'due_at' => $t['due_at'], 'created_at' => $t['created_at'], 'note' => (string) ($t['note'] ?? ''), 'topic' => $t['topic'] ? json_decode($t['topic'], true) : null];
}
function sub_row(?array $s, bool $answers = false): ?array {
  if (!$s) return null;
  $r = ['score' => (int) $s['score'], 'total' => (int) $s['total'], 'secs' => $s['secs'] === null ? null : (int) $s['secs'], 'late' => (bool) $s['late'], 'at' => $s['at']];
  if ($answers) $r['answers'] = json_decode($s['answers'] ?: '[]', true) ?: [];
  return $r;
}
function task_mine(int $id, array $u): array {
  $t = row('SELECT * FROM tasks WHERE id = ?', [$id]); $sec = sec_of($u);
  if (!$t || !$sec || !in_array($sec, json_decode($t['secs'], true), true)) fail('الواجب غير موجود', 404);
  return $t;
}

/* ------------------------------ المسابقة المباشرة ------------------------------ */
const ROOM_MAX = 10, ROOM_LATE_MAX = 30, ROOM_HOURS = 1, ROOM_COUNT = 3, ROOM_REVEAL = 4;
function room_mcq(int $ch): array { // أسئلة الاختيار من محتوى الفصل (المرفوع إلى مجلد البيانات أولاً، وإلا ملف المستودع)
  static $c = []; if (isset($c[$ch])) return $c[$ch];
  $f = data_dir() . "/content/ch$ch/quiz.json"; if (!is_file($f)) $f = __DIR__ . "/../content/ch$ch.json";
  $j = is_file($f) ? json_decode((string) file_get_contents($f), true) : null; return $c[$ch] = is_array($j['mcq'] ?? null) ? $j['mcq'] : [];
}
function room_get(string $code): array {
  $r = row("SELECT * FROM rooms WHERE code = ? AND created > ? ORDER BY id DESC LIMIT 1", [preg_replace('/\D/', '', latin($code)), microtime(true) - ROOM_HOURS * 3600]);
  if (!$r) fail('هذه الغرفة غير موجودة أو انتهت مدتها. اطلب من صديقك رابطاً جديداً', 404); return $r;
}
function room_new_code(): string {
  for ($k = 0; $k < 50; $k++) { $c = (string) random_int(1000, 9999); if (!row('SELECT 1 FROM rooms WHERE code = ? AND created > ?', [$c, microtime(true) - 24 * 3600])) return $c; }
  fail('تعذّر إنشاء الغرفة، حاول مرة أخرى', 503);
}
function room_make(array $u, array $chs, int $n, int $secs): array {
  $pool = []; foreach ($chs as $c) foreach (room_mcq($c) as $k => $x) if (is_array($x['o'] ?? null) && count($x['o']) >= 2) $pool[] = [$c, $k];
  if (count($pool) < 3) fail('لا توجد أسئلة كافية في الفصول المختارة');
  shuffle($pool); $qs = array_slice($pool, 0, $n);
  q('INSERT INTO rooms (code, owner, chs, n, secs, qs, created) VALUES (?, ?, ?, ?, ?, ?, ?)', [room_new_code(), $u['id'], json_encode($chs), count($qs), $secs, json_encode($qs), microtime(true)]);
  return row('SELECT * FROM rooms WHERE id = ?', [(int) db()->lastInsertId()]);
}
// يقدّم ساعة اللعب: السؤال ينتهي بانتهاء وقته أو حين يجيب الجميع، ثم يظهر الجواب ROOM_REVEAL ثوانٍ، ثم السؤال التالي
function room_tick(array &$t, int $n, int $secs, float $now): bool {
  $ch = false;
  while ($t['cur_at'] !== null && $t['cur'] < $n) {
    $rs = min((float) $t['cur_at'] + $secs, $t['all_at'] !== null ? (float) $t['all_at'] : INF);
    if ($now < $rs + ROOM_REVEAL) break;
    $t['cur']++; $t['cur_at'] = $rs + ROOM_REVEAL; $t['all_at'] = null; $ch = true;
  }
  return $ch;
}
function room_phase(array $t, int $n, int $secs, float $now): array { // [المرحلة، الثواني الباقية]
  if ($t['cur_at'] === null) return ['wait', 0];
  if ($t['cur'] >= $n) return ['done', 0];
  $at = (float) $t['cur_at']; if ($now < $at) return ['count', $at - $now];
  $rs = min($at + $secs, $t['all_at'] !== null ? (float) $t['all_at'] : INF);
  return $now < $rs ? ['q', $rs - $now] : ['r', $rs + ROOM_REVEAL - $now];
}
function room_players(int $rid): array {
  return rows("SELECT p.*, u.name, u.school FROM room_players p JOIN users u ON u.id = p.user_id WHERE p.room = ? ORDER BY p.joined", [$rid]);
}
// ساعة اللاعب: ساعة الغرفة، أو ساعته الخاصة إن دخل بعد البدء. يحفظ ما تقدّم منها
function room_clock(array &$r, ?array &$p, float $now): array {
  if ($p && $p['late']) { $t = ['cur' => (int) $p['cur'], 'cur_at' => $p['cur_at'] === null ? null : (float) $p['cur_at'], 'all_at' => $p['all_at'] === null ? null : (float) $p['all_at']];
    if (room_tick($t, (int) $r['n'], (int) $r['secs'], $now)) { q('UPDATE room_players SET cur = ?, cur_at = ?, all_at = ? WHERE room = ? AND user_id = ?', [$t['cur'], $t['cur_at'], $t['all_at'], $r['id'], $p['user_id']]); $p = array_merge($p, $t); }
    return $t; }
  $t = ['cur' => (int) $r['cur'], 'cur_at' => $r['cur_at'] === null ? null : (float) $r['cur_at'], 'all_at' => $r['all_at'] === null ? null : (float) $r['all_at']];
  if (room_tick($t, (int) $r['n'], (int) $r['secs'], $now)) {
    q('UPDATE rooms SET cur = ?, cur_at = ?, all_at = ? WHERE id = ? AND cur = ?', [$t['cur'], $t['cur_at'], $t['all_at'], $r['id'], $r['cur']]);
    $r = array_merge($r, $t);
  }
  if ($t['cur'] >= (int) $r['n'] && $r['state'] !== 'done') { q("UPDATE rooms SET state = 'done' WHERE id = ?", [$r['id']]); $r['state'] = 'done'; }
  return $t;
}
function room_view(array $r, array $u): array {
  $now = microtime(true); $ps = room_players((int) $r['id']); $me = null;
  foreach ($ps as $p) if ((int) $p['user_id'] === (int) $u['id']) $me = $p;
  $own = row('SELECT name FROM users WHERE id = ?', [$r['owner']]);
  $base = ['code' => $r['code'], 'owner' => (int) $r['owner'] === (int) $u['id'], 'owner_name' => first_word($own['name'] ?? ''), 'chs' => json_decode($r['chs'], true),
    'n' => (int) $r['n'], 'secs' => (int) $r['secs'], 'state' => $r['state'], 'next' => $r['next']];
  if (!$me) return $base + ['joined' => false, 'players' => count($ps), 'full' => $r['state'] === 'wait' && count($ps) >= ROOM_MAX];
  $t = room_clock($r, $me, $now); [$ph, $left] = room_phase($t, (int) $r['n'], (int) $r['secs'], $now);
  $qs = json_decode($r['qs'], true); $i = min($t['cur'], (int) $r['n'] - 1); $ans = json_decode($me['ans'], true) ?: [];
  $out = $base + ['joined' => true, 'late' => (bool) $me['late'], 'phase' => $ph, 'left' => round($left, 2), 'i' => $t['cur']];
  if ($ph === 'q' || $ph === 'r') {
    [$c, $k] = $qs[$t['cur']]; $x = room_mcq((int) $c)[$k] ?? ['q' => '', 'o' => []];
    $out['q'] = ['ch' => (int) $c, 'q' => $x['q'], 'o' => $x['o'], 'fig' => $x['fig'] ?? []];
    if ($ph === 'r') { $out['q']['a'] = (int) $x['a']; $out['q']['why'] = $x['why'] ?? ''; }
    $my = $ans[(string) $t['cur']] ?? null; if ($my) $out['my'] = $ph === 'r' ? $my : ['k' => $my['k']];
  }
  $out['players'] = array_map(function ($p) use ($u, $t, $ph) { $a = json_decode($p['ans'], true) ?: [];
    $x = ['name' => first_word($p['name']), 'school' => $p['school'] ?: '', 'score' => (int) $p['score'], 'me' => (int) $p['user_id'] === (int) $u['id'], 'late' => (bool) $p['late'],
      'ok' => count(array_filter($a, fn($v) => !empty($v['ok']))), 'did' => isset($a[(string) $t['cur']])];
    if ($ph === 'r' && isset($a[(string) $t['cur']])) $x['pts'] = (int) $a[(string) $t['cur']]['pts'];
    return $x; }, $ps);
  // الترتيب: النقاط ثم الإجابات الصحيحة. من يلعب لاحقاً يظهر بعد أن ينهي
  usort($out['players'], fn($a, $b) => [$b['score'], $b['ok']] <=> [$a['score'], $a['ok']]);
  return $out;
}
function first_word(string $s): string { $w = preg_split('/\s+/u', trim($s)); return $w[0] ?? ''; }

// نهاية السنة الدراسية: آخر أيلول القادم
function year_end(): string { $y = (int) date('Y') + ((int) date('n') >= 10 ? 1 : 0); return "$y-09-30 23:59:59"; }

/* ------------------------------ الأوامر ------------------------------ */
$a = preg_replace('/[^a-z_]/', '', $_GET['a'] ?? '');
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $a === 'ping') out(['ok' => true, 'app' => 'physics']);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('طلب غير صالح', 405);
$raw = file_get_contents('php://input', false, null, 0, 6_000_000);
$in = json_decode($raw ?: '{}', true); if (!is_array($in)) $in = [];
// للبيانات التي تُخزَّن كما هي (التقدم والمحتوى): فك JSON بالكائنات حتى لا تتحول {} الفارغة إلى []
$obj = json_decode($raw ?: '{}');
$s = fn(string $k, int $max = 200) => mb_substr(trim((string) ($in[$k] ?? '')), 0, $max);

try {
  switch ($a) {
    case 'status': { // هل يوجد أستاذ؟ إن لم يوجد يُنشأ رمز الإعداد في مجلد البيانات
      $ready = (bool) row("SELECT 1 FROM users WHERE kind = 'teacher'");
      $f = data_dir() . '/SETUP-CODE.txt';
      if (!$ready && !is_file($f)) { file_put_contents($f, strtoupper(bin2hex(random_bytes(4))) . "\n"); chmod($f, 0600); }
      out(['ready' => $ready]);
    }

    case 'setup': { // أول مرة فقط: إنشاء حساب الأستاذ برمز يوجد في ملف داخل مجلد البيانات
      if (row("SELECT 1 FROM users WHERE kind = 'teacher'")) fail('حساب الأستاذ موجود من قبل');
      $f = data_dir() . '/SETUP-CODE.txt';
      if (!is_file($f)) { file_put_contents($f, strtoupper(bin2hex(random_bytes(4))) . "\n"); chmod($f, 0600); }
      throttle('setup:' . ip(), 10, 3600, 'محاولات كثيرة، انتظر ساعة');
      // الرمز بعد التنظيف: أرقام عربية إلى لاتينية، حروف كبيرة، بلا مسافات أو رموز، والحرف O يُقرأ صفراً
      $norm = fn($x) => strtr(preg_replace('/[^0-9A-Z]/', '', strtoupper(latin((string) $x))), ['O' => '0']);
      if ($norm($s('code', 40)) === '' || !hash_equals($norm(file_get_contents($f)), $norm($s('code', 40)))) { hit('setup:' . ip()); fail('رمز الإعداد غير صحيح. تجده في الملف SETUP-CODE.txt داخل مجلد بيانات المنصة'); }
      $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      $pw = latin($pw); if (strlen($pw) < 4) fail('كلمة مرور الأستاذ ٤ أرقام على الأقل');
      q("INSERT INTO users (kind, role, name, phone, pass) VALUES ('teacher', 'owner', ?, ?, ?)", [$s('name') ?: 'الأستاذ', $ph, password_hash($pw, PASSWORD_DEFAULT)]);
      $id = (int) db()->lastInsertId(); @unlink($f);
      q("INSERT OR IGNORE INTO teacher_subjects (user_id, subject_id) SELECT ?, id FROM subjects WHERE name = 'الفيزياء'", [$id]);
      out(new_session($id));
    }

    case 'signup': {
      $name = $s('name', 80); $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      if (mb_strlen($name) < 3) fail('اكتب اسمك الثلاثي');
      if (strlen($pw) < 6) fail('كلمة المرور قصيرة، اكتب ٦ أحرف أو أرقام على الأقل');
      throttle('signup:' . ip(), 20, 3600, 'محاولات كثيرة، انتظر قليلاً');
      hit('signup:' . ip());
      if (row('SELECT 1 FROM users WHERE phone = ?', [$ph])) fail('هذا الرقم مسجل من قبل. اختر «دخول»');
      // المدرسة والمحافظة: لمعرفة انتشار المنصة فقط، ولا يراها إلا المالك
      $gov = $s('gov', 30); if ($gov !== '' && !in_array($gov, GOVS, true)) $gov = '';
      $school = $s('school', 80);
      $rid = ref_id($s('ref', 12)); if ($rid && !row("SELECT 1 FROM users WHERE id = ?", [$rid])) $rid = null;
      $src = $s('src', 12); if (!in_array($src, SRCS, true)) $src = $rid ? 'invite' : 'direct';
      q("INSERT INTO users (kind, role, name, phone, pass, school, gov, ref_by, src) VALUES ('public', 'student', ?, ?, ?, ?, ?, ?, ?)",
        [$name, $ph, password_hash($pw, PASSWORD_DEFAULT), $school ?: null, $gov ?: null, $rid, $src]);
      out(new_session((int) db()->lastInsertId()));
    }

    case 'quick': { // تسجيل سريع لمن يصله الرابط: الاسم الثلاثي والمحافظة والمدرسة، وهاتف الطالب ورمزه السري (يدخل بهما من أي جهاز).
      // الضوابط: name_check، ثلاثة حسابات لكل جهاز في اليوم، أربعون لكل شبكة في الساعة (المدارس تسجّل من شبكة واحدة)،
      // والمدرسة الجديدة أو الجهاز الذي سجّل من قبل يُعلَّم للمراجعة عند الأستاذ (review). الفحوص: tools/tests/signup.test.js
      if ((site_get()['signup'] ?? 'open') === 'closed') fail('التسجيل مغلق الآن. اسأل الأستاذ عن موعد فتحه');
      $name = name_check($s('name', 80));
      $area = $s('area', 40) ?: null;
      $gov = $s('gov', 30); if (!in_array($gov, GOVS, true)) fail('اختر محافظتك');
      $school = preg_replace('/\s+/u', ' ', $s('school', 80)); if (mb_strlen($school) < 3) fail('اكتب اسم مدرستك');
      if ($s('phone') === '') fail('اكتب رقم هاتفك'); $ph = norm_phone($s('phone'));
      $pin = pin_check($s('pin', 8));
      $dev = preg_replace('/[^\w.-]/', '', $s('dev', 60)) ?: null;
      throttle('quick:' . ip(), 40, 3600, 'محاولات كثيرة من هذه الشبكة، انتظر قليلاً');
      if ($dev) throttle('qdev:' . $dev, 3, 86400, 'سُجّلت ثلاثة حسابات من هذا الجهاز اليوم. ادخل بحسابك من «عندي حساب»');
      if (row('SELECT 1 FROM users WHERE phone = ?', [$ph])) fail('هذا الرقم مسجل من قبل. اختر «عندي حساب» وادخل برمزك السري');
      $flag = [];
      if (!row('SELECT 1 FROM users WHERE gov = ? AND school = ?', [$gov, $school])) $flag[] = 'مدرسة جديدة';
      if ($dev && row('SELECT 1 FROM users WHERE dev = ?', [$dev])) $flag[] = 'سجّل من الجهاز نفسه حساباً آخر';
      hit('quick:' . ip()); if ($dev) hit('qdev:' . $dev);
      $rid = ref_id($s('ref', 12)); if ($rid && !row('SELECT 1 FROM users WHERE id = ?', [$rid])) $rid = null;
      $src = $s('src', 12); if (!in_array($src, SRCS, true)) $src = $rid ? 'invite' : 'direct';
      q("INSERT INTO users (kind, role, name, phone, pass, school, gov, area, ref_by, src, dev, flag) VALUES ('public', 'student', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [$name, $ph, password_hash($pin, PASSWORD_DEFAULT), $school, $gov, $area, $rid, $src, $dev, $flag ? implode('، ', $flag) : null]);
      out(new_session((int) db()->lastInsertId()));
    }
    case 'review': { // حسابات للمراجعة عند الأستاذ: سبب العلامة والاسم والمدرسة والمحافظة
      owner(); out(rows("SELECT id, name, school, gov, flag why, created_at FROM users WHERE flag IS NOT NULL AND kind = 'public' ORDER BY id DESC LIMIT 300"));
    }
    case 'review_ok': { owner(); q("UPDATE users SET flag = NULL WHERE id = ? AND kind = 'public'", [(int) ($in['id'] ?? 0)]); out(['ok' => true]); }
    case 'review_del': { // حذف حساب وهمي: من دعاهم يبقون بلا داعٍ، وتُحذف بياناته معه
      owner(); $id = (int) ($in['id'] ?? 0); if (!row("SELECT 1 FROM users WHERE id = ? AND kind = 'public'", [$id])) fail('الحساب غير موجود', 404);
      $db = db(); $db->beginTransaction();
      try {
        q('UPDATE users SET ref_by = NULL WHERE ref_by = ?', [$id]);
        foreach (['room_players' => 'user_id', 'rooms' => 'owner'] as $t => $c) if (row("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?", [$t])) q("DELETE FROM $t WHERE $c = ?", [$id]);
        q('UPDATE cards SET used_by = NULL WHERE used_by = ?', [$id]);
        q('DELETE FROM users WHERE id = ?', [$id]); $db->commit();
      } catch (Throwable $e) { $db->rollBack(); fail('تعذّر حذف الحساب: ' . $e->getMessage(), 500); }
      out(['ok' => true]);
    }
    case 'schools': { // أسماء المدارس التي كتبها الطلاب في محافظة (لاقتراحها على من بعدهم). أسماء مدارس فقط، بلا طلاب
      $gov = $s('gov', 30); if (!in_array($gov, GOVS, true)) out([]);
      out(array_column(rows("SELECT school, count(*) n FROM users WHERE gov = ? AND school IS NOT NULL AND school <> '' GROUP BY school ORDER BY n DESC LIMIT 300", [$gov]), 'school'));
    }
    case 'claim': { // حفظ الحساب السريع برقم هاتف وكلمة مرور، ليدخل به من أي جهاز ولا يضيع تقدمه
      $u = me(); if ($u['kind'] !== 'public' || $u['phone']) fail('حسابك محفوظ برقم هاتف من قبل');
      $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      if (strlen($pw) < 6) fail('كلمة المرور قصيرة، اكتب ٦ أحرف أو أرقام على الأقل');
      if (row('SELECT 1 FROM users WHERE phone = ?', [$ph])) fail('هذا الرقم مسجل بحساب آخر. سجّل الخروج ثم اختر «عندي حساب»');
      q('UPDATE users SET phone = ?, pass = ? WHERE id = ?', [$ph, password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
      out(public_user(row('SELECT * FROM users WHERE id = ?', [$u['id']])));
    }

    case 'signin': {
      $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      throttle('in:' . $ph, 8, 900, 'محاولات خاطئة كثيرة، انتظر ربع ساعة');
      throttle('inip:' . ip(), 40, 900, 'محاولات خاطئة كثيرة، انتظر ربع ساعة');
      throttle('inday:' . $ph, 20, 86400, 'أُغلق الدخول لهذا الرقم يوماً كاملاً بسبب محاولات خاطئة كثيرة');
      $u = row('SELECT * FROM users WHERE phone = ?', [$ph]);
      if ($u && $u['kind'] === 'teacher') $pw = latin($pw);
      if ($u && $u['pass'] && !password_verify($pw, $u['pass']) && password_verify(latin($pw), $u['pass'])) $pw = latin($pw); // الرمز السري بالأرقام العربية
      if (!$u || !$u['pass'] || !password_verify($pw, $u['pass'])) { hit('in:' . $ph); hit('inip:' . ip()); hit('inday:' . $ph);
        audit($u, 'signin_fail', $u && role($u) !== 'student' ? 'حساب إداري' : ''); fail('رقم الهاتف أو كلمة المرور غير صحيحة'); }
      if (role($u) !== 'student') audit($u, 'signin');
      if (password_needs_rehash($u['pass'], PASSWORD_DEFAULT)) q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
      out(new_session((int) $u['id']));
    }

    case 'school': { // دخول طالب الأمراء: نظام الأمراء يتحقق من البطاقة (خادم إلى خادم بسر مشترك)
      $c = cfg(); if (empty($c['umaraa_verify_url']) || empty($c['umaraa_secret'])) fail('الدخول ببطاقة المدرسة لم يُفعّل بعد، استعمل رقم الهاتف', 503);
      throttle('school:' . ip(), 30, 900, 'محاولات كثيرة، انتظر ربع ساعة');
      $body = json_encode(['token' => $s('token', 200), 'code' => $s('code', 20), 'pin' => $s('pin', 12)]);
      $ctx = stream_context_create(['http' => ['method' => 'POST', 'timeout' => 10, 'ignore_errors' => true,
        'header' => "Content-Type: application/json\r\nX-Fahm-Sign: " . hash_hmac('sha256', $body, $c['umaraa_secret']) . "\r\n", 'content' => $body]]);
      $r = json_decode((string) @file_get_contents($c['umaraa_verify_url'], false, $ctx), true);
      if (!is_array($r)) fail('تعذّر الاتصال بنظام الأمراء، حاول لاحقاً', 502);
      if (!empty($r['need_pin'])) out(['need_pin' => true, 'name' => (string) ($r['name'] ?? '')]);
      if (empty($r['ok']) || empty($r['student_no'])) { hit('school:' . ip()); fail((string) ($r['error'] ?? 'البطاقة غير صالحة أو الطالب ليس في السادس العلمي')); }
      $no = 'U' . preg_replace('/\D/', '', (string) $r['student_no']);
      $u = row('SELECT * FROM users WHERE student_no = ?', [$no]);
      if ($u) q('UPDATE users SET name = ?, section = ? WHERE id = ?', [$r['name'], $r['section'] ?? null, $u['id']]);
      else { q("INSERT INTO users (kind, role, name, student_no, section) VALUES ('school', 'student', ?, ?, ?)", [$r['name'], $no, $r['section'] ?? null]); $u = ['id' => db()->lastInsertId()]; }
      out(new_session((int) $u['id']));
    }

    case 'sso': { // دخول مباشر من حساب الطالب في نظام الأمراء: تصريح موقَّع (HMAC-SHA256) صالح ٥ دقائق ويُستعمل مرة واحدة
      // التصريح: base64url(JSON) + "." + hex(hmac_sha256(الجزء الأول، umaraa_sso_secret))
      // JSON: {"sid":"رقم الطالب","name":"الاسم","section":"الشعبة","school":"اسم المدرسة","gov":"المحافظة","grade":"e6","exp":وقت الانتهاء unix,"nonce":"عشوائي"}
      $sec = (string) (cfg()['umaraa_sso_secret'] ?? ''); if (strlen($sec) < 32) fail('الدخول من نظام الأمراء لم يُفعّل بعد', 503);
      throttle('sso:' . ip(), 60, 900, 'محاولات كثيرة، انتظر ربع ساعة');
      $t = (string) ($in['t'] ?? ''); $parts = explode('.', $t);
      $bad = function (string $m) { hit('sso:' . ip()); fail($m, 401); };
      if (count($parts) !== 2 || strlen($t) > 2000) $bad('رابط الدخول غير صالح');
      if (!hash_equals(hash_hmac('sha256', $parts[0], $sec), strtolower($parts[1]))) $bad('رابط الدخول غير صالح');
      $p = json_decode((string) base64_decode(strtr($parts[0], '-_', '+/')), true);
      if (!is_array($p) || empty($p['sid']) || empty($p['name'])) $bad('رابط الدخول ناقص');
      if ((int) ($p['exp'] ?? 0) < time() || (int) $p['exp'] > time() + 900) $bad('انتهت صلاحية رابط الدخول، افتحه مرة أخرى من نظام الأمراء');
      if (($p['grade'] ?? 'e6') !== 'e6') fail('المنصة لطلاب السادس العلمي', 403);
      $nk = 'ssonce:' . hash('sha256', (string) ($p['nonce'] ?? $parts[1]));
      if (row('SELECT 1 FROM throttle WHERE k = ?', [$nk])) $bad('استُعمل رابط الدخول من قبل، افتحه مرة أخرى من نظام الأمراء');
      hit($nk);
      $no = 'U' . preg_replace('/[^0-9A-Za-z]/', '', (string) $p['sid']);
      $name = mb_substr(trim((string) $p['name']), 0, 80); $section = mb_substr(trim((string) ($p['section'] ?? '')), 0, 40) ?: null;
      $school = mb_substr(trim((string) ($p['school'] ?? '')), 0, 80) ?: 'مدارس الأمراء الأهلية';
      $gov = (string) ($p['gov'] ?? (cfg()['umaraa_gov'] ?? '')); if (!in_array($gov, GOVS, true)) $gov = null;
      $u = row('SELECT * FROM users WHERE student_no = ?', [$no]);
      if ($u) q('UPDATE users SET name = ?, section = ?, school = ?, gov = coalesce(?, gov) WHERE id = ?', [$name, $section, $school, $gov, $u['id']]);
      else { q("INSERT INTO users (kind, role, name, student_no, section, school, gov, src) VALUES ('school', 'student', ?, ?, ?, ?, ?, 'umaraa')", [$name, $no, $section, $school, $gov]); $u = ['id' => db()->lastInsertId()]; }
      out(new_session((int) $u['id']));
    }

    case 'profile_put': { // الطالب يضيف مدرسته ومحافظته (أو يغيّرهما) من «حسابي»
      $u = me(); $gov = $s('gov', 30); if ($gov !== '' && !in_array($gov, GOVS, true)) fail('اختر المحافظة من القائمة');
      q('UPDATE users SET school = ?, gov = ?, area = ? WHERE id = ?', [$s('school', 80) ?: null, $gov ?: null, $s('area', 40) ?: null, $u['id']]);
      out(public_user(row('SELECT * FROM users WHERE id = ?', [$u['id']])));
    }
    case 'visit': { // فتح المنصة: عدّاد يومي لكل مصدر، بلا اسم ولا عنوان. مرة واحدة لكل جهاز في اليوم
      $src = $s('src', 12); if (!in_array($src, SRCS, true)) $src = 'direct';
      $k = 'visit:' . hash('sha256', ip() . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? '')) . ':' . $src;
      if (!row('SELECT 1 FROM throttle WHERE k = ? AND at > ?', [$k, time() - 20 * 3600])) {
        hit($k); q("INSERT INTO visits (day, src, n) VALUES (date('now','+3 hours'), ?, 1) ON CONFLICT(day, src) DO UPDATE SET n = n + 1", [$src]);
      }
      out(['ok' => true]);
    }
    case 'signout': { $t = bearer(); if ($t) q('DELETE FROM sessions WHERE token = ?', [hash('sha256', $t)]); out(['ok' => true]); }
    case 'me': out(public_user(me()));
    // مفتاح تشفير نسخة الهاتف (sw.js): ثابت لكل حساب، مشتق من سر في قاعدة البيانات. المتصفح يحفظه مفتاحاً لا يُستخرج
    case 'ckey': { $u = me(); out(['k' => base64_encode(hash_hmac('sha256', 'ckey|' . $u['id'], ckey_secret(), true))]); }
    case 'chapters': out(my_chapters(me()));

    case 'redeem': {
      $u = me(); $k = norm_code($s('code', 40));
      throttle('card:' . $u['id'], 5, 3600, 'محاولات خاطئة كثيرة. انتظر ساعة ثم حاول');
      $c = row('SELECT * FROM cards WHERE code = ?', [$k]);
      if (!$c) { hit('card:' . $u['id']); fail('رقم الكارت غير صحيح'); }
      if ($c['used_by']) fail((int) $c['used_by'] === (int) $u['id'] ? 'فعّلت هذا الكارت من قبل' : 'هذا الكارت مستعمل من قبل');
      db()->beginTransaction();
      $n = q('UPDATE cards SET used_by = ?, used_at = datetime(\'now\') WHERE code = ? AND used_by IS NULL', [$u['id'], $k])->rowCount();
      if (!$n) { db()->rollBack(); fail('هذا الكارت مستعمل من قبل'); }
      q('INSERT INTO subs (user_id, plan, chapter, card, expires_at) VALUES (?, ?, ?, ?, ?)', [$u['id'], $c['plan'], $c['chapter'], $k, year_end()]);
      db()->commit();
      out(['plan' => $c['plan'], 'chapter' => $c['chapter'] ? (int) $c['chapter'] : null, 'chapters' => my_chapters($u)]);
    }

    case 'attempt': {
      $u = me(); $ch = (int) ($in['chapter'] ?? 0); $kind = $s('kind', 10);
      if (!in_array($ch, ALL_CH, true) || !in_array($kind, ['mcq', 'theory', 'prob', 'exam'], true)) fail('بيانات غير صالحة');
      $total = max(1, min(500, (int) ($in['total'] ?? 0))); $score = max(0, min($total, (int) ($in['score'] ?? 0)));
      $detail = json_encode($in['detail'] ?? null, JSON_UNESCAPED_UNICODE); if (strlen($detail) > 20000) $detail = null;
      q('INSERT INTO attempts (user_id, chapter, kind, score, total, detail) VALUES (?, ?, ?, ?, ?, ?)', [$u['id'], $ch, $kind, $score, $total, $detail]);
      out(['ok' => true]);
    }
    case 'attempts':
      out(rows('SELECT chapter, kind, score, total, created_at FROM attempts WHERE user_id = ? ORDER BY id DESC LIMIT 200', [me()['id']]));

    case 'progress_get': { $r = row('SELECT data, updated_at FROM progress WHERE user_id = ?', [me()['id']]);
      if (!$r) out(['data' => null]); echo '{"data":' . $r['data'] . ',"updated_at":' . json_encode($r['updated_at']) . '}'; exit; }
    case 'progress_put': {
      $u = me(); if (!is_object($obj->data ?? null)) fail('بيانات التقدم غير صالحة'); $d = json_encode($obj->data, JSON_UNESCAPED_UNICODE);
      if (strlen($d) > 2_000_000) fail('بيانات التقدم كبيرة جداً');
      q('INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, datetime(\'now\')) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at', [$u['id'], $d]);
      out(['ok' => true]);
    }

    case 'content': { // محتوى الفصل: المجاني من المستودع، والمدفوع من مجلد البيانات بعد التحقق من الاشتراك
      $ch = (int) ($in['ch'] ?? 0); $kind = $s('kind', 10);
      if (!in_array($ch, ALL_CH, true) || !in_array($kind, ['quiz', 'bank', 'problems'], true)) fail('طلب غير صالح');
      if (!in_array($ch, free_chapters(), true) && !in_array($ch, my_chapters(me()), true)) fail('هذا الفصل يُفتح بالكارت', 403);
      $f = data_dir() . "/content/ch$ch/$kind.json";
      if (!is_file($f)) { if ($kind === 'problems') out(['ch' => $ch, 'items' => []]); fail('محتوى هذا الفصل لم يُرفع إلى الخادم بعد', 404); }
      header('Content-Type: application/json; charset=utf-8'); readfile($f); exit;
    }

    /* ---------------------- امتحان يصحّحه الأستاذ: الطالب ---------------------- */
    case 'paper_can': { $u = me(); out(paper_can($u) ? ['can' => true, 'pages' => PAPER_PAGES] : ['can' => false]); }

    case 'paper_new': { // مسودة ورقة: تُفتح حين ينتهي الطالب من الحل ويبدأ تصوير ورقته
      $u = me(); if (!paper_can($u)) fail('إرسال الأوراق إلى الأستاذ غير متاح لحسابك', 403);
      $exam = exam_clean($in['exam'] ?? null); paper_sweep();
      throttle('paper:' . $u['id'], 30, 86400, 'محاولات كثيرة اليوم، حاول غداً');
      if ((int) row("SELECT count(*) n FROM papers WHERE user_id = ? AND status <> 'marked'", [$u['id']])['n'] >= PAPER_OPEN) fail('عندك خمس أوراق لم تُصحَّح بعد. انتظر تصحيحها ثم أرسل غيرها', 429);
      if ((int) row("SELECT count(*) n FROM papers WHERE user_id = ? AND created_at >= datetime(date('now','+3 hours'),'-3 hours')", [$u['id']])['n'] >= PAPER_DAY) fail('أرسلت ست أوراق اليوم، وهو الحد اليومي. أكمل غداً', 429);
      hit('paper:' . $u['id']);
      q('INSERT INTO papers (user_id, title, exam, max) VALUES (?, ?, ?, ?)', [$u['id'], $exam['title'], json_encode($exam, JSON_UNESCAPED_UNICODE), array_sum(array_column($exam['items'], 'pts'))]);
      out(['id' => (int) db()->lastInsertId()]);
    }

    case 'paper_page': { // صفحة من الورقة: صورة JPEG كاملة في طلب واحد، أو ملف PDF أجزاءً متتالية (n رقم الملف و at حجمه الحالي للأجزاء التالية)
      $u = me(); $id = (int) ($in['id'] ?? 0); $type = $s('type', 5);
      $bin = base64_decode((string) ($in['data'] ?? ''), true);
      db()->exec('BEGIN IMMEDIATE'); // رفعان متزامنان لا يكتبان القائمة معاً
      $p = paper($id, $u, true);
      if (!in_array($p['status'], ['draft', 'back'], true)) fail('أُرسلت هذه الورقة إلى الأستاذ، فلا تتغير صورها');
      if (!in_array($type, ['jpg', 'pdf'], true)) fail('أرسل صور الورقة أو ملف PDF فقط');
      if ($bin === false || $bin === '') fail('الملف لم يصل كاملاً، أعد المحاولة');
      $pages = paper_pages($p); $dir = paper_dir($id); $n = (int) ($in['n'] ?? 0);
      if ($type === 'pdf' && $n > 0) { // جزء تالٍ
        $k = array_search($n, array_column($pages, 'n'), true); $f = "$dir/$n.pdf"; clearstatcache(true, $f);
        if ($k === false || $pages[$k]['t'] !== 'pdf' || !is_file($f) || filesize($f) !== (int) ($in['at'] ?? -1)) fail('ترتيب أجزاء الملف غير صحيح، احذفه وارفعه من جديد');
        if (filesize($f) + strlen($bin) > PAPER_PDF) fail('ملف PDF كبير جداً (أكثر من ١٠ ميغا). صوّر الصفحات بدلاً منه');
        if (strlen($bin) > 3_000_000) fail('جزء الملف كبير جداً');
        if (@file_put_contents($f, $bin, FILE_APPEND) === false) fail('تعذّر حفظ الملف على الخادم، حاول مرة أخرى', 500);
        $pages[$k]['b'] += strlen($bin); pages_save($id, $pages);
      } else {
        if (count($pages) >= PAPER_PAGES) fail('الورقة لا تزيد على ١٢ صورة');
        if ($type === 'jpg') {
          if (strlen($bin) > PAPER_IMG) fail('الصورة كبيرة جداً، أعد التقاطها');
          $inf = @getimagesizefromstring($bin);
          if (!$inf || $inf[2] !== IMAGETYPE_JPEG || $inf[0] < 8 || $inf[1] < 8 || $inf[0] > 8000 || $inf[1] > 8000) fail('الملف ليس صورة صالحة. التقط صورة الورقة بالكاميرا');
        } else { if (!str_starts_with($bin, '%PDF-')) fail('الملف ليس PDF صالحاً'); if (strlen($bin) > 3_000_000) fail('جزء الملف كبير جداً'); }
        $cap = max(50, (int) (cfg()['papers_max_mb'] ?? 5000)) * 1_000_000;
        if ((int) row('SELECT coalesce(sum(bytes), 0) n FROM papers')['n'] + strlen($bin) > $cap) fail('امتلأت مساحة أوراق الامتحانات على الخادم. أخبر الأستاذ', 507);
        if (!is_dir($dir)) @mkdir($dir, 0700, true);
        $n = (int) $p['seq'] + 1;
        if (@file_put_contents("$dir/$n.$type", $bin) === false) fail('تعذّر حفظ الملف على الخادم، حاول مرة أخرى', 500);
        $pages[] = ['n' => $n, 't' => $type, 'b' => strlen($bin)]; pages_save($id, $pages, $n);
      }
      db()->exec('COMMIT'); clearstatcache(true, "$dir/$n.$type");
      out(['n' => $n, 'size' => filesize("$dir/$n.$type"), 'pages' => pages_out($pages)]);
    }

    case 'paper_page_del': {
      $u = me(); $id = (int) ($in['id'] ?? 0); $n = (int) ($in['n'] ?? 0);
      db()->exec('BEGIN IMMEDIATE'); $p = paper($id, $u, true);
      if (!in_array($p['status'], ['draft', 'back'], true)) fail('أُرسلت هذه الورقة إلى الأستاذ، فلا تتغير صورها');
      $pages = paper_pages($p); $k = array_search($n, array_column($pages, 'n'), true); if ($k === false) fail('الصورة غير موجودة', 404);
      @unlink(paper_dir($id) . "/$n." . $pages[$k]['t']); array_splice($pages, $k, 1); pages_save($id, $pages); db()->exec('COMMIT');
      out(['pages' => pages_out($pages)]);
    }

    case 'paper_done': { // إرسال الورقة إلى الأستاذ (أو إعادة إرسالها بعد أن أعادها)
      $u = me(); $p = paper((int) ($in['id'] ?? 0), $u, true);
      if (!in_array($p['status'], ['draft', 'back'], true)) fail('أُرسلت هذه الورقة من قبل');
      if (!paper_pages($p)) fail('أضف صورة واحدة على الأقل من ورقتك');
      $secs = isset($in['secs']) && $p['status'] === 'draft' ? max(0, min(86400, (int) $in['secs'])) : $p['secs'];
      q("UPDATE papers SET status = 'sent', sent_at = datetime('now'), secs = ?, seen_at = NULL WHERE id = ?", [$secs, $p['id']]);
      out(['ok' => true]);
    }

    case 'paper_mine': out(array_map('paper_row', rows('SELECT * FROM papers WHERE user_id = ? ORDER BY id DESC LIMIT 40', [me()['id']])));

    case 'paper_get': { // الورقة كاملة: لصاحبها وللأستاذ. فتح الطالب ورقته المصحَّحة أو المعادة يطفئ تنبيهها
      $u = me(); $p = paper((int) ($in['id'] ?? 0), $u); $mine = (int) $p['user_id'] === (int) $u['id'];
      if ($mine && in_array($p['status'], ['marked', 'back'], true) && $p['seen_at'] === null) q("UPDATE papers SET seen_at = datetime('now') WHERE id = ?", [$p['id']]);
      $r = paper_row($p); $r['pages'] = pages_out(paper_pages($p)); $r['exam'] = json_decode($p['exam']); $r['marks'] = $p['marks'] ? json_decode($p['marks']) : null;
      $r['secs'] = $p['secs'] === null ? null : (int) $p['secs']; $r['back_at'] = $p['back_at'];
      $r['student'] = row('SELECT name, school, section, kind FROM users WHERE id = ?', [$p['user_id']]);
      if (!$mine) { $nx = row("SELECT id FROM papers WHERE status = 'sent' AND id <> ? ORDER BY sent_at, id LIMIT 1", [$p['id']]); $r['next'] = $nx ? (int) $nx['id'] : null; }
      out($r);
    }

    case 'paper_file': { // صورة من الورقة (أو ملفها): لصاحبها وللأستاذ فقط، وتُقرأ من مجلد البيانات
      $u = me(); $p = paper((int) ($in['id'] ?? 0), $u); $n = (int) ($in['n'] ?? 0);
      $pages = paper_pages($p); $k = array_search($n, array_column($pages, 'n'), true);
      $f = $k === false ? '' : paper_dir((int) $p['id']) . "/$n." . ($pages[$k]['t'] === 'pdf' ? 'pdf' : 'jpg');
      if (!$f || !is_file($f)) fail('الملف غير موجود', 404);
      header('Content-Type: ' . ($pages[$k]['t'] === 'pdf' ? 'application/pdf' : 'image/jpeg')); header('Content-Length: ' . filesize($f)); readfile($f); exit;
    }

    case 'paper_del': { // الطالب يحذف مسودته أو ورقته المعادة، والأستاذ يحذف أي ورقة (مع صورها)
      $u = me(); $p = paper((int) ($in['id'] ?? 0), $u);
      if (role($u) !== 'owner' && !in_array($p['status'], ['draft', 'back'], true)) fail('الورقة عند الأستاذ الآن، فلا تُحذف');
      paper_rm((int) $p['id']); q('DELETE FROM attempts WHERE paper_id = ?', [$p['id']]); q('DELETE FROM papers WHERE id = ?', [$p['id']]);
      if (role($u) === 'owner') audit($u, 'paper_del', $p['title']);
      out(['ok' => true]);
    }

    /* ---------------------- امتحان يصحّحه الأستاذ: الأستاذ ---------------------- */
    case 'paper_list': { // أوراق الطلاب: sent تنتظر التصحيح (الأقدم أولاً)، marked صُحّحت، back أُعيدت لإعادة التصوير
      owner(); paper_sweep();
      $st = $s('status', 10); if (!in_array($st, ['sent', 'marked', 'back'], true)) $st = 'sent';
      $r = rows("SELECT p.*, u.name, u.school, u.section, u.kind FROM papers p JOIN users u ON u.id = p.user_id WHERE p.status = ? ORDER BY "
        . ($st === 'sent' ? 'p.sent_at, p.id' : ($st === 'marked' ? 'p.marked_at DESC, p.id DESC' : 'p.back_at DESC, p.id DESC')) . ' LIMIT 300', [$st]);
      $items = array_map(fn($p) => paper_row($p) + ['name' => $p['name'], 'school' => $p['school'], 'section' => $p['section'], 'kind' => $p['kind']], $r);
      out(['waiting' => (int) row("SELECT count(*) n FROM papers WHERE status = 'sent'")['n'], 'items' => $items]);
    }

    case 'paper_mark': { // درجة لكل سؤال (بأنصاف الدرجات) وملاحظة للطالب. تُسجَّل محاولة لكل فصل، فتدخل معدل الطالب في لوحة الأستاذ
      $me = owner(); $p = paper((int) ($in['id'] ?? 0), $me);
      if (!in_array($p['status'], ['sent', 'marked'], true)) fail('هذه الورقة ليست عند الأستاذ الآن');
      $exam = json_decode($p['exam'], true); $items = $exam['items']; $marks = $in['marks'] ?? null;
      if (!is_array($marks) || !array_is_list($marks) || count($marks) !== count($items)) fail('ضع درجة لكل سؤال');
      $clean = []; $per = [];
      foreach ($items as $i => $it) {
        $m = $marks[$i]; if (!is_int($m) && !is_float($m)) fail('اكتب درجة السؤال ' . ($i + 1) . ' رقماً');
        if ($m < 0 || $m > $it['pts']) fail('درجة السؤال ' . ($i + 1) . ' بين صفر و' . $it['pts']);
        $m = round($m * 2) / 2; $clean[] = $m; $c = $it['ch']; $per[$c] = [($per[$c][0] ?? 0) + $m, ($per[$c][1] ?? 0) + $it['pts']];
      }
      $sum = array_sum($clean); $note = mb_substr(trim((string) ($in['note'] ?? '')), 0, 1000);
      db()->beginTransaction();
      q("UPDATE papers SET status = 'marked', mark = ?, marks = ?, note = ?, marked_at = datetime('now'), seen_at = NULL WHERE id = ?", [$sum, json_encode($clean), $note, $p['id']]);
      q('DELETE FROM attempts WHERE paper_id = ?', [$p['id']]);
      foreach ($per as $c => [$got, $tot]) q('INSERT INTO attempts (user_id, chapter, kind, score, total, detail, paper_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [$p['user_id'], $c, 'exam', (int) round($got), $tot, json_encode(['type' => $exam['type'], 'mode' => $exam['mode'], 'by' => 'teacher']), $p['id']]);
      db()->commit(); audit($me, 'paper_mark', $p['title'] . ': ' . $sum . '/' . $p['max']);
      out(['ok' => true, 'mark' => $sum, 'max' => (int) $p['max']]);
    }

    case 'paper_back': { // الصورة غير واضحة أو ناقصة: تعود الورقة إلى الطالب مع السبب ليعيد تصويرها
      $me = owner(); $p = paper((int) ($in['id'] ?? 0), $me); $note = $s('note', 300);
      if ($p['status'] !== 'sent') fail('لا تُعاد إلا ورقة تنتظر التصحيح');
      if ($note === '') fail('اكتب السبب للطالب، مثل: الصورة غير واضحة');
      q("UPDATE papers SET status = 'back', note = ?, back_at = datetime('now'), seen_at = NULL WHERE id = ?", [$note, $p['id']]);
      audit($me, 'paper_back', $p['title']); out(['ok' => true]);
    }

    case 'papers_put': { // من يرسل ورقته ليصحّحها الأستاذ
      $me = owner(); $v = $s('from', 10); if (!in_array($v, ['school', 'all', 'off'], true)) fail('اختيار غير صالح');
      q("INSERT INTO settings (k, v) VALUES ('papers', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", [$v]);
      audit($me, 'papers_from', $v); out(['papers' => $v]);
    }

    /* ---------------------- صفّي: الواجبات والشعب ---------------------- */
    case 'class_me': { // خانة الطالب: شعبته و«أين وصلنا» وواجبات شعبته في آخر ستين يوماً مع تسليمه
      $u = me(); $sec = sec_of($u); if (!$sec) out(['sec' => null]);
      $list = [];
      foreach (rows("SELECT * FROM tasks WHERE created_at > datetime('now','+3 hours','-60 days') ORDER BY id DESC") as $t) {
        if (!in_array($sec, json_decode($t['secs'], true), true)) continue;
        $list[] = task_row($t) + ['mine' => sub_row(row('SELECT * FROM task_subs WHERE task_id = ? AND user_id = ?', [$t['id'], $u['id']]))];
      }
      out(['sec' => $sec, 'label' => sec_label($sec), 'reach' => reach_of($sec), 'now' => now3(), 'tasks' => $list]);
    }
    case 'task_get': { // الواجب: للطالب أسئلته وتسليمه، وللأستاذ معه كل طلاب الشعب المرسَل إليها (من سلّم ومن لم يسلّم)
      $u = me(); $id = (int) ($in['id'] ?? 0);
      if (role($u) === 'owner') {
        $t = row('SELECT * FROM tasks WHERE id = ?', [$id]); if (!$t) fail('الواجب غير موجود', 404);
        $secs = json_decode($t['secs'], true); $by = sec_students(); $out = [];
        foreach ($secs as $sec) foreach ($by[$sec] ?? [] as $x) $out[] = ['id' => (string) $x['id'], 'name' => $x['name'], 'sec' => $sec, 'label' => sec_label($sec),
          'sub' => sub_row(row('SELECT * FROM task_subs WHERE task_id = ? AND user_id = ?', [$id, $x['id']]), true)];
        out(['task' => task_row($t) + ['items' => json_decode($t['items'], true)], 'now' => now3(), 'rows' => $out]);
      }
      $t = task_mine($id, $u);
      out(['task' => task_row($t) + ['items' => json_decode($t['items'], true)], 'now' => now3(), 'mine' => sub_row(row('SELECT * FROM task_subs WHERE task_id = ? AND user_id = ?', [$id, $u['id']]), true)]);
    }
    case 'task_submit': { // تسليم الطالب: مرة واحدة. بعد الموعد يُقبل ويُعلَّم «متأخر». الدرجة تدخل سجل الطالب (محاولة لكل فصل)
      $u = me(); $id = (int) ($in['id'] ?? 0); $t = task_mine($id, $u);
      if (row('SELECT 1 FROM task_subs WHERE task_id = ? AND user_id = ?', [$id, $u['id']])) fail('سلّمت هذا الواجب من قبل');
      $items = json_decode($t['items'], true); $max = array_sum(array_column($items, 'pts'));
      $total = max(1, min(5000, (int) ($in['total'] ?? $max))); $score = max(0, min($total, (int) ($in['score'] ?? 0)));
      $ans = []; foreach (array_slice(is_array($in['answers'] ?? null) ? $in['answers'] : [], 0, 40) as $a) $ans[] = ['mine' => mb_substr((string) (is_array($a) ? ($a['mine'] ?? '') : ''), 0, 2000), 's' => is_array($a) ? (float) ($a['s'] ?? 0) : 0];
      $late = now3() > $t['due_at'] ? 1 : 0;
      q('INSERT INTO task_subs (task_id, user_id, score, total, secs, answers, late) VALUES (?, ?, ?, ?, ?, ?, ?)', [$id, $u['id'], $score, $total, max(0, min(86400, (int) ($in['secs'] ?? 0))), json_encode($ans, JSON_UNESCAPED_UNICODE), $late]);
      // محاولة لكل فصل في سجل الطالب، بنسبة درجته الكلية موزعة على درجات أسئلة كل فصل
      $per = []; foreach ($items as $x) $per[$x['ch']] = ($per[$x['ch']] ?? 0) + $x['pts'];
      foreach ($per as $ch => $pts) q('INSERT INTO attempts (user_id, chapter, kind, score, total, detail) VALUES (?, ?, ?, ?, ?, ?)',
        [$u['id'], $ch, $t['kind'] === 'quiz' ? 'mcq' : 'exam', (int) round($score / $total * $pts), $pts, json_encode(['task' => $id])]);
      out(['ok' => true, 'late' => (bool) $late]);
    }
    case 'class_secs': { // الشعب كما تكوّنت من دخول الطلاب: عدد الطلاب، من نشط في الأسبوع، «أين وصلنا»، والواجبات المفتوحة
      owner(); $out = []; $tasks = rows('SELECT secs, due_at FROM tasks');
      foreach (sec_students() as $sec => $list) {
        $ids = array_column($list, 'id'); $in_ = implode(',', array_map('intval', $ids));
        $act = (int) row("SELECT count(DISTINCT user_id) n FROM attempts WHERE user_id IN ($in_) AND created_at > datetime('now','-7 days')")['n'];
        $open = count(array_filter($tasks, fn($t) => $t['due_at'] > now3() && in_array($sec, json_decode($t['secs'], true), true)));
        $out[] = ['sec' => $sec, 'label' => sec_label($sec), 'n' => count($list), 'active' => $act, 'open' => $open, 'reach' => reach_of($sec)];
      }
      usort($out, fn($a, $b) => strcmp($a['sec'], $b['sec'])); out($out);
    }
    case 'reach_put': { // «أين وصلنا»: الفصول التي درستها الشعبة، والفصل والموضوع الحالي. لعدة شعب مرة واحدة
      $me = owner(); $secs = $in['secs'] ?? null; $chs = $in['chs'] ?? null; $ch = $in['ch'] ?? 0;
      if (!is_array($secs) || !$secs || count($secs) > 40) fail('اختر الشعبة');
      foreach ($secs as $x) if (!is_string($x) || !sec_ok($x)) fail('الشعبة غير صالحة');
      if (!is_array($chs) || !$chs) fail('اختر الفصول'); foreach ($chs as $c) if (!is_int($c) || !in_array($c, ALL_CH, true)) fail('الفصل غير صالح');
      if (!is_int($ch) || !in_array($ch, ALL_CH, true)) fail('الفصل غير صالح');
      $t = $s('t', 12); if ($t !== '' && !preg_match('/^[0-9A-Za-z-]{1,12}$/', $t)) fail('الموضوع غير صالح');
      $chs = array_values(array_unique(array_merge($chs, [$ch]))); sort($chs);
      $d = json_encode(['chs' => $chs, 'ch' => $ch, 't' => $t, 'title' => $s('title', 160)], JSON_UNESCAPED_UNICODE);
      foreach ($secs as $x) q("INSERT INTO sec_reach (sec, data, updated_at) VALUES (?, ?, datetime('now','+3 hours')) ON CONFLICT(sec) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at", [$x, $d]);
      audit($me, 'reach', implode(',', $secs) . ' ' . $d); out(['ok' => true]);
    }
    case 'sec_fix': { // نقل طالب إلى شعبة يدوياً (أو إلغاء النقل بشعبة فارغة فتعود شعبته من نظام الأمراء)
      $me = owner(); $id = (int) ($in['id'] ?? 0); $sec = $s('sec', 60);
      if ($sec !== '' && !sec_ok($sec)) fail('الشعبة غير صالحة');
      if (!q("UPDATE users SET sec_fix = ? WHERE id = ? AND kind = 'school'", [$sec ?: null, $id])->rowCount()) fail('الطالب غير موجود', 404);
      audit($me, 'sec_fix', "$id $sec"); out(['ok' => true]);
    }
    case 'task_put': { // الأستاذ يرسل إلى الشعب: تحضير أو واجب أو أسئلة يومية أو امتحان (TASK_KINDS)
      $me = owner(); $kind = $s('kind', 8); if (!in_array($kind, TASK_KINDS, true)) fail('نوع الواجب غير صالح');
      $tp = $in['topic'] ?? null; $topic = null; // موضوع التحضير: {ch, t, title}
      if ($tp !== null) { if (!is_array($tp) || !in_array($tp['ch'] ?? 0, ALL_CH, true) || !preg_match('/^[0-9A-Za-z-]{1,12}$/', (string) ($tp['t'] ?? ''))) fail('الموضوع غير صالح');
        $topic = json_encode(['ch' => $tp['ch'], 't' => (string) $tp['t'], 'title' => mb_substr((string) ($tp['title'] ?? ''), 0, 160)], JSON_UNESCAPED_UNICODE); }
      $secs = $in['secs'] ?? null; if (!is_array($secs) || !$secs || count($secs) > 40) fail('اختر الشعبة');
      foreach ($secs as $x) if (!is_string($x) || !sec_ok($x)) fail('الشعبة غير صالحة');
      $items = task_items($in['items'] ?? null);
      $due = $s('due', 20); if (!preg_match('/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/', $due) || strtotime($due) === false) fail('الموعد غير صالح');
      $due = date('Y-m-d H:i:s', strtotime(str_replace('T', ' ', $due)));
      $title = $s('title', 120) ?: 'واجب';
      q('INSERT INTO tasks (kind, title, secs, items, min, due_at, created_by, note, topic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [$kind, $title, json_encode(array_values(array_unique($secs)), JSON_UNESCAPED_UNICODE),
        json_encode($items, JSON_UNESCAPED_UNICODE), max(0, min(240, (int) ($in['min'] ?? 0))), $due, $me['id'], $s('note', 400) ?: null, $topic]);
      $id = (int) db()->lastInsertId(); audit($me, 'task_put', "$id $title");
      $nm = ['prep' => 'تحضير جديد', 'hw' => 'واجب جديد', 'quiz' => 'أسئلة جديدة', 'exam' => 'امتحان جديد', 'monthly' => 'امتحان شهري', 'mid' => 'امتحان نصف السنة', 'wz' => 'وزاري تجريبي'][$kind] ?? 'واجب جديد';
      $tsecs = array_values(array_unique($secs));
      push_later(fn() => push_send(push_subs_for($tsecs), ['title' => $nm . ' من الأستاذ', 'body' => $title . '، آخر موعد ' . substr($due, 0, 16), 'url' => '#/class/t/' . $id, 'tag' => 'task-' . $id]));
      out(['id' => $id]);
    }
    case 'task_del': { $me = owner(); $id = (int) ($in['id'] ?? 0); q('DELETE FROM task_subs WHERE task_id = ?', [$id]); q('DELETE FROM tasks WHERE id = ?', [$id]); audit($me, 'task_del', (string) $id); out(['ok' => true]); }
    case 'task_list': { // الواجبات (الأحدث أولاً): كم طالباً أُرسل إليه وكم سلّم ومعدلهم
      owner(); $by = sec_students(); $out = [];
      foreach (rows('SELECT * FROM tasks ORDER BY id DESC LIMIT 100') as $t) {
        $r = task_row($t); $r['labels'] = array_map('sec_label', $r['secs']);
        $r['assigned'] = array_sum(array_map(fn($x) => count($by[$x] ?? []), $r['secs']));
        $g = row('SELECT count(*) n, round(avg(100.0 * score / total)) pct FROM task_subs WHERE task_id = ?', [$t['id']]);
        $r['done'] = (int) $g['n']; $r['pct'] = $g['pct'] === null ? null : (int) $g['pct']; $out[] = $r;
      }
      out($out);
    }
    case 'sec_view': { // لوحة الشعبة: لكل طالب آخر ظهوره ونشاط أسبوعه، وما سلّم من واجبات شعبته ومعدلها وما فاته
      owner(); $sec = $s('sec', 60); if (!sec_ok($sec)) fail('الشعبة غير صالحة');
      $list = sec_students()[$sec] ?? []; $now = now3();
      $tasks = array_values(array_filter(rows('SELECT * FROM tasks ORDER BY id DESC LIMIT 200'), fn($t) => in_array($sec, json_decode($t['secs'], true), true)));
      $tids = implode(',', array_map(fn($t) => (int) $t['id'], $tasks)) ?: '0'; $st = [];
      foreach ($list as $u) {
        $subs = rows("SELECT task_id, score, total FROM task_subs WHERE user_id = ? AND task_id IN ($tids)", [$u['id']]); $got = array_column($subs, null, 'task_id');
        $missed = count(array_filter($tasks, fn($t) => $t['due_at'] < $now && !isset($got[$t['id']])));
        $a = row("SELECT sum(created_at > datetime('now','-7 days')) w, round(avg(100.0 * score / total)) pct, max(created_at) last FROM attempts WHERE user_id = ?", [$u['id']]);
        $pd = row('SELECT data FROM progress WHERE user_id = ?', [$u['id']]); $pd = $pd ? json_decode($pd['data'], true) : null; // «أين وصلت»: الدرس الذي حدده الطالب لنفسه
        $at = is_array($pd['at'] ?? null) && in_array($pd['at']['ch'] ?? 0, ALL_CH, true) ? ['ch' => (int) $pd['at']['ch'], 't' => mb_substr((string) ($pd['at']['t'] ?? ''), 0, 12)] : null;
        $st[] = ['id' => (string) $u['id'], 'name' => $u['name'], 'at' => $at, 'last_at' => $a['last'] ?: $u['last_at'], 'week_n' => (int) $a['w'], 'avg_pct' => $a['pct'] === null ? null : (int) $a['pct'],
          'tasks' => count($tasks), 'done' => count($subs), 'missed' => $missed, 'fixed' => !empty($u['sec_fix']),
          'task_pct' => $subs ? (int) round(array_sum(array_map(fn($x) => 100 * $x['score'] / $x['total'], $subs)) / count($subs)) : null];
      }
      $tl = array_map(function ($t) use ($list) { $r = task_row($t); $r['assigned'] = count($list);
        $ids = implode(',', array_map(fn($u) => (int) $u['id'], $list)) ?: '0';
        $r['done'] = (int) row("SELECT count(*) n FROM task_subs WHERE task_id = ? AND user_id IN ($ids)", [$t['id']])['n']; return $r; }, $tasks);
      out(['sec' => $sec, 'label' => sec_label($sec), 'reach' => reach_of($sec), 'now' => $now, 'students' => $st, 'tasks' => $tl]);
    }

    /* ---------------------- الأستاذ ---------------------- */

    /* ---------------------- المسابقة المباشرة ---------------------- */
    case 'room_peek': { // قبل التسجيل: من يدعو، وعلى أي فصول (بلا أسماء الطلاب)
      $r = room_get($s('code', 8)); $o = row('SELECT name FROM users WHERE id = ?', [$r['owner']]);
      out(['owner' => first_word($o['name'] ?? ''), 'chs' => json_decode($r['chs'], true), 'n' => (int) $r['n'], 'state' => $r['state'], 'players' => (int) row('SELECT count(*) n FROM room_players WHERE room = ?', [$r['id']])['n']]);
    }
    case 'room_new': {
      $u = me(); $chs = array_values(array_unique(array_map('intval', is_array($in['chs'] ?? null) ? $in['chs'] : [])));
      $chs = array_values(array_filter($chs, fn($c) => in_array($c, my_chapters($u), true))); sort($chs);
      if (!$chs) fail('اختر فصلاً واحداً على الأقل');
      $n = in_array((int) ($in['n'] ?? 0), [5, 10], true) ? (int) $in['n'] : 5; $secs = in_array((int) ($in['secs'] ?? 0), [15, 20, 30], true) ? (int) $in['secs'] : 20;
      throttle('room:' . $u['id'], 40, 3600, 'أنشأت غرفاً كثيرة، انتظر قليلاً'); hit('room:' . $u['id']);
      $r = room_make($u, $chs, $n, $secs);
      q('INSERT INTO room_players (room, user_id, joined) VALUES (?, ?, ?)', [$r['id'], $u['id'], microtime(true)]);
      out(room_view($r, $u));
    }
    case 'room': { $u = me(); db()->exec('BEGIN IMMEDIATE'); $v = room_view(room_get($s('code', 8)), $u); db()->exec('COMMIT'); out($v); }
    case 'room_join': {
      $u = me(); db()->exec('BEGIN IMMEDIATE'); $r = room_get($s('code', 8));
      if (!row('SELECT 1 FROM room_players WHERE room = ? AND user_id = ?', [$r['id'], $u['id']])) {
        $cnt = (int) row('SELECT count(*) n FROM room_players WHERE room = ?', [$r['id']])['n'];
        if ($r['state'] === 'wait') { if ($cnt >= ROOM_MAX) { db()->exec('ROLLBACK'); fail('الغرفة ممتلئة (عشرة طلاب). اطلب من صديقك غرفة جديدة'); }
          q('INSERT INTO room_players (room, user_id, joined) VALUES (?, ?, ?)', [$r['id'], $u['id'], microtime(true)]); }
        else { if ($cnt >= ROOM_LATE_MAX) { db()->exec('ROLLBACK'); fail('الغرفة ممتلئة'); }
          $now = microtime(true); q('INSERT INTO room_players (room, user_id, joined, late, cur, cur_at) VALUES (?, ?, ?, 1, 0, ?)', [$r['id'], $u['id'], $now, $now + ROOM_COUNT]); }
      }
      $v = room_view($r, $u); db()->exec('COMMIT'); out($v);
    }
    case 'room_start': {
      $u = me(); db()->exec('BEGIN IMMEDIATE'); $r = room_get($s('code', 8));
      if ((int) $r['owner'] !== (int) $u['id']) { db()->exec('ROLLBACK'); fail('يبدأ المسابقة صاحب الغرفة', 403); }
      if ($r['state'] === 'wait') {
        if ((int) row('SELECT count(*) n FROM room_players WHERE room = ?', [$r['id']])['n'] < 2) { db()->exec('ROLLBACK'); fail('انتظر صديقاً واحداً على الأقل'); }
        q("UPDATE rooms SET state = 'play', cur = 0, cur_at = ? WHERE id = ?", [microtime(true) + ROOM_COUNT, $r['id']]); $r = row('SELECT * FROM rooms WHERE id = ?', [$r['id']]);
      }
      $v = room_view($r, $u); db()->exec('COMMIT'); out($v);
    }
    case 'room_ans': {
      $u = me(); db()->exec('BEGIN IMMEDIATE'); $r = room_get($s('code', 8)); $now = microtime(true);
      $p = row('SELECT * FROM room_players WHERE room = ? AND user_id = ?', [$r['id'], $u['id']]); if (!$p) { db()->exec('ROLLBACK'); fail('ادخل الغرفة أولاً', 403); }
      $t = room_clock($r, $p, $now); [$ph, $left] = room_phase($t, (int) $r['n'], (int) $r['secs'], $now);
      $i = (int) ($in['i'] ?? -1); $ans = json_decode($p['ans'], true) ?: [];
      if (isset($ans[(string) $i])) { db()->exec('ROLLBACK'); fail('أجبت عن هذا السؤال'); }
      if ($ph !== 'q' || $i !== $t['cur']) { db()->exec('ROLLBACK'); fail('انتهى وقت هذا السؤال'); }
      [$c, $k] = json_decode($r['qs'], true)[$i]; $x = room_mcq((int) $c)[$k] ?? null; $pick = (int) ($in['k'] ?? -1);
      $ok = $x && $pick === (int) $x['a']; $el = $now - (float) $t['cur_at'];
      $pts = $ok ? 500 + (int) round(500 * max(0, (int) $r['secs'] - $el) / (int) $r['secs']) : 0;
      $ans[(string) $i] = ['k' => $pick, 'ok' => $ok, 'pts' => $pts, 'ms' => (int) round($el * 1000)];
      q('UPDATE room_players SET ans = ?, score = score + ? WHERE room = ? AND user_id = ?', [json_encode($ans), $pts, $r['id'], $u['id']]);
      if ($p['late']) q('UPDATE room_players SET all_at = ? WHERE room = ? AND user_id = ?', [$now, $r['id'], $u['id']]);
      else { // أجاب كل من في الغرفة (عدا من يلعب لاحقاً)؟ ينتهي السؤال الآن
        $live = rows('SELECT ans FROM room_players WHERE room = ? AND late = 0', [$r['id']]);
        if (count(array_filter($live, fn($y) => isset((json_decode($y['ans'], true) ?: [])[(string) $i]))) === count($live)) q('UPDATE rooms SET all_at = ? WHERE id = ? AND cur = ?', [$now, $r['id'], $i]);
      }
      $v = room_view(row('SELECT * FROM rooms WHERE id = ?', [$r['id']]), $u); db()->exec('COMMIT'); out($v);
    }
    case 'room_again': { // «إعادة المسابقة»: غرفة جديدة بالإعدادات نفسها وأسئلة جديدة، ويُنقل إليها كل من لعب. مرة واحدة لكل غرفة
      $u = me(); db()->exec('BEGIN IMMEDIATE'); $r = room_get($s('code', 8));
      if (!row('SELECT 1 FROM room_players WHERE room = ? AND user_id = ?', [$r['id'], $u['id']])) { db()->exec('ROLLBACK'); fail('ادخل الغرفة أولاً', 403); }
      if ($r['state'] === 'play') { $p = null; room_clock($r, $p, microtime(true)); $r = row('SELECT * FROM rooms WHERE id = ?', [$r['id']]); }
      if ($r['state'] !== 'done') { db()->exec('ROLLBACK'); fail('تُعاد المسابقة بعد انتهائها'); }
      if ($r['next']) { $nr = room_get($r['next']); if (!row('SELECT 1 FROM room_players WHERE room = ? AND user_id = ?', [$nr['id'], $u['id']])) q('INSERT INTO room_players (room, user_id, joined) VALUES (?, ?, ?)', [$nr['id'], $u['id'], microtime(true)]); db()->exec('COMMIT'); out(['code' => $nr['code']]); }
      $nr = room_make($u, json_decode($r['chs'], true), (int) $r['n'], (int) $r['secs']); $now = microtime(true);
      q('INSERT INTO room_players (room, user_id, joined) VALUES (?, ?, ?)', [$nr['id'], $u['id'], $now]);
      foreach (rows('SELECT user_id FROM room_players WHERE room = ? AND user_id <> ? ORDER BY joined LIMIT ?', [$r['id'], $u['id'], ROOM_MAX - 1]) as $k => $p)
        q('INSERT INTO room_players (room, user_id, joined) VALUES (?, ?, ?)', [$nr['id'], $p['user_id'], $now + 0.001 * ($k + 1)]);
      q('UPDATE rooms SET next = ? WHERE id = ?', [$nr['code'], $r['id']]); db()->exec('COMMIT'); out(['code' => $nr['code']]);
    }
    case 'overview': {
      owner();
      $r = rows("SELECT u.id, u.kind, u.name, u.phone, u.student_no, u.section, u.school, u.gov, u.area, u.src, u.created_at, u.last_at,
          (SELECT name FROM users x WHERE x.id = u.ref_by) ref_name, (SELECT count(*) FROM users x WHERE x.ref_by = u.id) invited, count(a.id) attempts,
          round(avg(100.0 * a.score / a.total)) avg_pct, max(a.created_at) last_try, group_concat(DISTINCT a.chapter) chs,
          sum(a.created_at > datetime('now','-7 days')) week_n, round(avg(CASE WHEN a.created_at > datetime('now','-7 days') THEN 100.0 * a.score / a.total END)) week_pct
        FROM users u LEFT JOIN attempts a ON a.user_id = u.id WHERE u.kind <> 'teacher' GROUP BY u.id ORDER BY max(a.created_at) DESC, u.name");
      foreach ($r as &$x) { $x['id'] = (string) $x['id']; $x['last_at'] = $x['last_try'] ?: $x['last_at']; $x['chapters'] = $x['chs'] ? array_map('intval', explode(',', $x['chs'])) : [];
        $x['avg_pct'] = $x['avg_pct'] === null ? null : (int) $x['avg_pct']; $x['week_pct'] = $x['week_pct'] === null ? null : (int) $x['week_pct']; $x['week_n'] = (int) $x['week_n']; $x['invited'] = (int) $x['invited']; unset($x['chs'], $x['last_try']); }
      out($r);
    }
    case 'weekly': { // تقرير الأسبوع: أضعف الفصول وأكثر الطلاب نشاطاً ومن انقطع
      owner();
      $byCh = rows("SELECT chapter, count(*) n, round(avg(100.0 * score / total)) pct FROM attempts WHERE created_at > datetime('now','-7 days') GROUP BY chapter ORDER BY chapter");
      $active = (int) row("SELECT count(DISTINCT user_id) n FROM attempts WHERE created_at > datetime('now','-7 days')")['n'];
      $total = (int) row("SELECT count(*) n FROM users WHERE kind <> 'teacher'")['n'];
      $gone = rows("SELECT u.name, u.section, max(a.created_at) last FROM users u JOIN attempts a ON a.user_id = u.id WHERE u.kind <> 'teacher' GROUP BY u.id
        HAVING max(a.created_at) < datetime('now','-7 days') ORDER BY last DESC LIMIT 30");
      $cards = row("SELECT count(*) made, sum(used_by IS NOT NULL) used, sum(used_at > datetime('now','-7 days')) week FROM cards");
      out(['by_chapter' => $byCh, 'active' => $active, 'students' => $total, 'inactive' => $gone, 'cards' => $cards]);
    }
    case 'make_cards': {
      owner(); $n = (int) ($in['count'] ?? 0); $plan = $s('plan', 10); $ch = $plan === 'chapter' ? (int) ($in['chapter'] ?? 0) : null;
      if ($n < 1 || $n > 500) fail('العدد من ١ إلى ٥٠٠');
      if (!in_array($plan, ['chapter', 'year'], true) || ($plan === 'chapter' && !in_array($ch, ALL_CH, true))) fail('نوع الكارت غير صالح');
      $out = []; db()->beginTransaction();
      while (count($out) < $n) {
        $k = ''; foreach (str_split(random_bytes(12)) as $b) $k .= CARD_ALPHA[ord($b) % 32];
        if (q('INSERT OR IGNORE INTO cards (code, plan, chapter, batch, seller) VALUES (?, ?, ?, ?, ?)', [$k, $plan, $ch, $s('batch', 60), $s('seller', 80) ?: null])->rowCount()) $out[] = $k;
      }
      db()->commit(); audit(me(), 'make_cards', "$n × $plan" . ($ch ? " فصل $ch" : '')); out($out);
    }
    case 'roster': {
      owner(); $m = [];
      foreach (rows('SELECT school, section, name FROM roster ORDER BY school, section, ord, name') as $r) $m[trim($r['school'] . ' ' . $r['section'])][] = $r['name'];
      $sec = []; foreach ($m as $k => $v) $sec[] = ['name' => $k, 'students' => $v];
      out(['sections' => $sec]);
    }
    case 'roster_put': { // يستبدل قائمة الطلاب كلها: {sections:[{name, students:[...]}]}
      owner(); $secs = $in['sections'] ?? null; if (!is_array($secs)) fail('ملف الأسماء غير صالح');
      db()->beginTransaction(); q('DELETE FROM roster'); $n = 0;
      foreach ($secs as $sec) { $nm = mb_substr(trim((string) ($sec['name'] ?? '')), 0, 60); $i = 0;
        foreach (($sec['students'] ?? []) as $st) { $st = mb_substr(trim((string) $st), 0, 80); if ($st === '' || $nm === '') continue; q('INSERT INTO roster (school, section, name, ord) VALUES (?, ?, ?, ?)', ['', $nm, $st, $i++]); $n++; } }
      db()->commit(); out(['ok' => true, 'count' => $n]);
    }
    case 'content_put': { // رفع محتوى فصل مدفوع إلى مجلد البيانات (لا يمر عبر GitHub)
      owner(); $ch = (int) ($in['ch'] ?? 0); $kind = $s('kind', 10);
      if (!in_array($ch, ALL_CH, true) || !in_array($kind, ['quiz', 'bank', 'problems'], true)) fail('اسم الملف غير صالح');
      if (!is_array($in['data'] ?? null)) fail('الملف ليس JSON صالحاً');
      $dir = data_dir() . "/content/ch$ch"; if (!is_dir($dir)) mkdir($dir, 0700, true);
      file_put_contents("$dir/$kind.json.tmp", json_encode($obj->data, JSON_UNESCAPED_UNICODE)); rename("$dir/$kind.json.tmp", "$dir/$kind.json");
      out(['ok' => true]);
    }
    case 'content_list': {
      owner(); $r = [];
      foreach (ALL_CH as $c) foreach (['quiz', 'bank', 'problems'] as $k) $r["ch$c/$k"] = is_file(data_dir() . "/content/ch$c/$k.json");
      out($r);
    }
    /* ---------------------- المواد والمحتوى (البنية ٢) ---------------------- */
    case 'settings': out(['free_all' => free_all(), 'papers' => papers_from()]);

    case 'subjects': { // المواد مع مدرّسيها وعدد ما رُفع في كل قسم
      $r = [];
      foreach (rows('SELECT id, name FROM subjects WHERE active = 1 ORDER BY ord, id') as $x) $r[(int) $x['id']] = ['id' => (int) $x['id'], 'name' => $x['name'], 'teachers' => [], 'counts' => ['video' => 0, 'lesson' => 0, 'booklet' => 0, 'exam' => 0, 'live' => 0]];
      foreach (rows('SELECT ts.subject_id s, u.name FROM teacher_subjects ts JOIN users u ON u.id = ts.user_id ORDER BY u.id') as $x) if (isset($r[$x['s']])) $r[$x['s']]['teachers'][] = $x['name'];
      foreach (rows('SELECT subject_id s, type, count(*) n FROM items GROUP BY subject_id, type') as $x) if (isset($r[$x['s']])) $r[$x['s']]['counts'][$x['type']] = (int) $x['n'];
      out(array_values($r));
    }

    case 'items': { // محتوى مادة: للمسجَّلين فقط
      me(); $sub = (int) ($in['subject'] ?? 0);
      $r = rows("SELECT i.id, i.type, i.chapter, i.title, i.yt, i.url, i.file IS NOT NULL has_file, i.body, i.starts_at, i.created_at, u.name teacher
        FROM items i LEFT JOIN users u ON u.id = i.created_by WHERE i.subject_id = ? ORDER BY i.type, i.chapter, i.id", [$sub]);
      foreach ($r as &$x) { $x['id'] = (int) $x['id']; $x['has_file'] = (bool) $x['has_file']; }
      out($r);
    }

    case 'upcoming': { // البث القادم في كل المواد (يبقى ظاهراً ثلاث ساعات بعد موعده). المواعيد بتوقيت بغداد
      me();
      $r = rows("SELECT i.id, i.subject_id, i.title, i.starts_at, s.name subject FROM items i JOIN subjects s ON s.id = i.subject_id
        WHERE i.type = 'live' AND s.active = 1 AND i.starts_at >= strftime('%Y-%m-%dT%H:%M', 'now') ORDER BY i.starts_at LIMIT 20");
      foreach ($r as &$x) { $x['id'] = (int) $x['id']; $x['subject_id'] = (int) $x['subject_id']; }
      out($r);
    }

    case 'item_put': { // المدرّس يرفع: فيديو، درس إلكتروني، ملزمة، امتحان، بث مباشر
      $id = (int) ($in['id'] ?? 0); $old = $id ? row('SELECT * FROM items WHERE id = ?', [$id]) : null;
      if ($id && !$old) fail('العنصر غير موجود', 404);
      $sub = $old ? (int) $old['subject_id'] : (int) ($in['subject'] ?? 0); $u = editor($sub);
      $type = $old ? $old['type'] : $s('type', 10); $title = $s('title', 160);
      if (!in_array($type, ['video', 'lesson', 'booklet', 'exam', 'live'], true)) fail('نوع المحتوى غير صالح');
      if (mb_strlen($title) < 2) fail('اكتب عنوان الدرس');
      $yt = null; $url = null; $body = null; $at = null; $file = $old['file'] ?? null;
      if ($type === 'video' || $type === 'live') $yt = yt_id($s('link', 300));
      if ($type === 'live') { $at = $s('starts_at', 16); if (!preg_match('/^\d{4}-\d\d-\d\dT\d\d:\d\d$/', $at)) fail('حدّد موعد البث باليوم والساعة'); }
      if ($type === 'lesson') { $body = mb_substr((string) ($in['body'] ?? ''), 0, 60000); if (mb_strlen(trim($body)) < 10) fail('اكتب نص الدرس'); }
      if ($type === 'booklet' || $type === 'exam') {
        $url = $s('link', 500);
        if ($url !== '' && !preg_match('~^https://[^\s<>"]+$~', $url)) fail('الرابط يجب أن يبدأ بـ https://');
        $pdf = (string) ($in['pdf'] ?? '');
        if ($pdf !== '') { // ملف PDF صغير يُحفظ في مجلد البيانات، خارج المستودع
          $bin = base64_decode($pdf, true);
          if ($bin === false || !str_starts_with($bin, '%PDF-')) fail('الملف ليس PDF صالحاً');
          if (strlen($bin) > 4_000_000) fail('الملف أكبر من ٤ ميغا. ارفعه إلى Google Drive أو تيليغرام وضع رابطه');
          $dir = data_dir() . '/files'; if (!is_dir($dir)) mkdir($dir, 0700, true);
          $new = bin2hex(random_bytes(16)) . '.pdf'; file_put_contents("$dir/$new", $bin);
          if ($file) @unlink("$dir/$file"); $file = $new;
        }
        $up = $s('upload', 40);
        if ($up !== '') { // ملف كبير رُفع أجزاءً بالأمر upload
          if (!preg_match('/^[a-f0-9]{32}$/', $up)) fail('رقم الرفع غير صالح');
          $part = data_dir() . "/uploads/{$u['id']}-$up.part";
          if (!is_file($part) || !str_starts_with((string) file_get_contents($part, false, null, 0, 5), '%PDF-')) fail('لم يكتمل رفع الملف، أعد المحاولة');
          $dir = data_dir() . '/files'; if (!is_dir($dir)) mkdir($dir, 0700, true);
          $new = bin2hex(random_bytes(16)) . '.pdf'; rename($part, "$dir/$new");
          if ($file) @unlink("$dir/$file"); $file = $new;
        }
        if ($url === '') $url = null;
        if (!$url && !$file) fail('ضع رابط الملف أو ارفع ملف PDF');
      }
      $p = [$s('chapter', 80), $title, $yt, $url, $file, $body, $at];
      if ($old) q('UPDATE items SET chapter = ?, title = ?, yt = ?, url = ?, file = ?, body = ?, starts_at = ? WHERE id = ?', [...$p, $id]);
      else { q('INSERT INTO items (chapter, title, yt, url, file, body, starts_at, subject_id, type, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [...$p, $sub, $type, $u['id']]); $id = (int) db()->lastInsertId(); }
      audit($u, $old ? 'item_edit' : 'item_add', "$type: $title");
      out(['ok' => true, 'id' => $id]);
    }

    case 'upload': { // رفع ملف PDF كبير أجزاءً متتالية (كل جزء ٢ ميغا تقريباً)، ثم يُسلَّم رقم الرفع إلى item_put
      $u = me(); if (role($u) === 'student') fail('للمدرّس فقط', 403);
      $dir = data_dir() . '/uploads'; if (!is_dir($dir)) mkdir($dir, 0700, true);
      foreach (glob("$dir/*.part") ?: [] as $old) if (filemtime($old) < time() - 86400) @unlink($old); // رفع لم يكتمل منذ يوم
      $i = (int) ($in['i'] ?? -1); $id = $i === 0 ? bin2hex(random_bytes(16)) : $s('upload', 40);
      if ($i < 0 || !preg_match('/^[a-f0-9]{32}$/', $id)) fail('طلب رفع غير صالح');
      $bin = base64_decode((string) ($in['data'] ?? ''), true);
      if ($bin === false || $bin === '' || strlen($bin) > 3_000_000) fail('جزء الملف غير صالح');
      $f = "$dir/{$u['id']}-$id.part";
      if ($i === 0) { if (!str_starts_with($bin, '%PDF-')) fail('الملف ليس PDF صالحاً'); file_put_contents($f, $bin); }
      else {
        if (!is_file($f)) fail('انقطع الرفع، أعد المحاولة من البداية');
        if (filesize($f) !== (int) ($in['at'] ?? -1)) fail('ترتيب الأجزاء غير صحيح، أعد المحاولة');
        if (filesize($f) + strlen($bin) > 60_000_000) { @unlink($f); fail('الملف أكبر من ٦٠ ميغا'); }
        file_put_contents($f, $bin, FILE_APPEND);
      }
      clearstatcache(true, $f);
      out(['upload' => $id, 'size' => filesize($f)]);
    }

    case 'item_del': {
      $x = row('SELECT * FROM items WHERE id = ?', [(int) ($in['id'] ?? 0)]); if (!$x) fail('العنصر غير موجود', 404);
      $u = editor((int) $x['subject_id']);
      if ($x['file']) @unlink(data_dir() . '/files/' . $x['file']);
      q('DELETE FROM items WHERE id = ?', [$x['id']]); audit($u, 'item_del', $x['type'] . ': ' . $x['title']);
      out(['ok' => true]);
    }

    case 'file': { // تنزيل ملف ملزمة أو امتحان: للمسجَّلين فقط
      me(); $x = row('SELECT file, title FROM items WHERE id = ?', [(int) ($in['id'] ?? 0)]);
      $f = $x && $x['file'] && preg_match('/^[a-f0-9]{32}\.pdf$/', $x['file']) ? data_dir() . '/files/' . $x['file'] : '';
      if (!$f || !is_file($f)) fail('الملف غير موجود', 404);
      header('Content-Type: application/pdf'); header('Content-Length: ' . filesize($f)); readfile($f); exit;
    }

    case 'password_put': { // تغيير كلمة المرور: المالك والمدرّس ٨ خانات على الأقل، والطالب ٦
      $u = me(); $old = (string) ($in['old'] ?? ''); $new = (string) ($in['new'] ?? '');
      throttle('pw:' . $u['id'], 8, 900, 'محاولات كثيرة، انتظر ربع ساعة');
      if ($u['kind'] === 'teacher' && role($u) === 'owner' && !password_verify($old, (string) $u['pass'])) $old = latin($old);
      if (!$u['pass'] || !password_verify($old, $u['pass'])) { hit('pw:' . $u['id']); fail('كلمة المرور الحالية غير صحيحة'); }
      $min = role($u) === 'student' ? 6 : 8;
      if (strlen($new) < $min) fail("كلمة المرور الجديدة $min خانات على الأقل");
      q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $u['id']]);
      q('DELETE FROM sessions WHERE user_id = ? AND token <> ?', [$u['id'], hash('sha256', bearer())]); // تُغلق الجلسات الأخرى
      audit($u, 'password_change'); out(['ok' => true]);
    }

    /* ---------------------- المالك ---------------------- */
    case 'teachers': {
      owner(); $r = rows("SELECT id, name, phone, role, last_at FROM users WHERE role IN ('owner','teacher') ORDER BY role = 'owner' DESC, id");
      foreach ($r as &$x) { $x['subjects'] = array_map('intval', array_column(rows('SELECT subject_id id FROM teacher_subjects WHERE user_id = ?', [$x['id']]), 'id')); $x['id'] = (string) $x['id']; }
      out($r);
    }
    case 'teacher_put': { // إضافة مدرّس أو تعديله: الاسم والهاتف وكلمة المرور وموادّه
      $me = owner(); $id = (int) ($in['id'] ?? 0); $name = $s('name', 80); $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      $subs = array_values(array_unique(array_map('intval', is_array($in['subjects'] ?? null) ? $in['subjects'] : [])));
      if (mb_strlen($name) < 3) fail('اكتب اسم المدرّس');
      foreach ($subs as $x) if (!row('SELECT 1 FROM subjects WHERE id = ?', [$x])) fail('مادة غير موجودة');
      $old = $id ? row("SELECT * FROM users WHERE id = ? AND role IN ('owner','teacher')", [$id]) : null; if ($id && !$old) fail('المدرّس غير موجود', 404);
      $dup = row('SELECT id FROM users WHERE phone = ?', [$ph]); if ($dup && (int) $dup['id'] !== $id) fail('هذا الرقم مسجل لحساب آخر');
      if ((!$old || $pw !== '') && strlen($pw) < 8) fail('كلمة مرور المدرّس ٨ خانات على الأقل');
      db()->beginTransaction();
      if ($old) { q('UPDATE users SET name = ?, phone = ? WHERE id = ?', [$name, $ph, $id]);
        if ($pw !== '') { q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $id]); if ($id !== (int) $me['id']) q('DELETE FROM sessions WHERE user_id = ?', [$id]); } }
      else { q("INSERT INTO users (kind, role, name, phone, pass) VALUES ('teacher', 'teacher', ?, ?, ?)", [$name, $ph, password_hash($pw, PASSWORD_DEFAULT)]); $id = (int) db()->lastInsertId(); }
      q('DELETE FROM teacher_subjects WHERE user_id = ?', [$id]);
      foreach ($subs as $x) q('INSERT INTO teacher_subjects (user_id, subject_id) VALUES (?, ?)', [$id, $x]);
      db()->commit(); audit($me, $old ? 'teacher_edit' : 'teacher_add', $name);
      out(['ok' => true, 'id' => (string) $id]);
    }
    case 'teacher_del': { // يُحذف حساب المدرّس ويبقى ما رفعه
      $me = owner(); $x = row("SELECT * FROM users WHERE id = ? AND role = 'teacher'", [(int) ($in['id'] ?? 0)]); if (!$x) fail('المدرّس غير موجود', 404);
      q('DELETE FROM users WHERE id = ?', [$x['id']]); audit($me, 'teacher_del', $x['name']); out(['ok' => true]);
    }
    case 'subject_put': { // إضافة مادة أو تعديل اسمها وترتيبها وإظهارها
      $me = owner(); $id = (int) ($in['id'] ?? 0); $name = $s('name', 60); if (mb_strlen($name) < 2) fail('اكتب اسم المادة');
      $dup = row('SELECT id FROM subjects WHERE name = ?', [$name]); if ($dup && (int) $dup['id'] !== $id) fail('هذه المادة موجودة');
      $ord = (int) ($in['ord'] ?? 99); $act = empty($in['hidden']) ? 1 : 0;
      if ($id) { if (!q('UPDATE subjects SET name = ?, ord = ?, active = ? WHERE id = ?', [$name, $ord, $act, $id])->rowCount()) fail('المادة غير موجودة', 404); }
      else { q('INSERT INTO subjects (name, ord, active) VALUES (?, ?, ?)', [$name, $ord, $act]); $id = (int) db()->lastInsertId(); }
      audit($me, 'subject_put', $name); out(['ok' => true, 'id' => $id]);
    }
    case 'settings_put': { // الفترة المجانية: تفتح كل الفصول لكل مسجَّل
      $me = owner(); $v = empty($in['free_all']) ? '0' : '1';
      q("INSERT INTO settings (k, v) VALUES ('free_all', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", [$v]);
      audit($me, 'free_all', $v === '1' ? 'مجانية' : 'بالكارت'); out(['free_all' => $v === '1']);
    }
    case 'stats': { // لوحة المالك: كل الأرقام في طلب واحد
      owner();
      $n = fn(string $sql, array $p = []) => (int) row($sql, $p)['n'];
      $st = "role = 'student'"; $day = "datetime(date('now','+3 hours'),'-3 hours')"; // بداية اليوم بتوقيت بغداد
      out([
        'students' => $n("SELECT count(*) n FROM users WHERE $st"),
        'new_today' => $n("SELECT count(*) n FROM users WHERE $st AND created_at >= $day"),
        'new_week' => $n("SELECT count(*) n FROM users WHERE $st AND created_at > datetime('now','-7 days')"),
        'active_today' => $n("SELECT count(*) n FROM users WHERE $st AND last_at >= $day"),
        'active_week' => $n("SELECT count(*) n FROM users WHERE $st AND last_at > datetime('now','-7 days')"),
        'attempts_today' => row("SELECT count(*) n, round(avg(100.0 * score / total)) pct FROM attempts WHERE created_at >= $day"),
        'attempts_week' => row("SELECT count(*) n, round(avg(100.0 * score / total)) pct FROM attempts WHERE created_at > datetime('now','-7 days')"),
        'by_chapter' => rows("SELECT chapter, count(*) n, count(DISTINCT user_id) students, round(avg(100.0 * score / total)) pct FROM attempts GROUP BY chapter ORDER BY chapter"),
        'signups' => rows("SELECT date(created_at,'+3 hours') day, count(*) n FROM users WHERE $st AND created_at > datetime('now','-14 days') GROUP BY day ORDER BY day"),
        'teachers' => $n("SELECT count(*) n FROM users WHERE role = 'teacher'"),
        'items' => rows('SELECT s.id, s.name, count(i.id) n, max(i.created_at) last FROM subjects s LEFT JOIN items i ON i.subject_id = s.id GROUP BY s.id ORDER BY s.ord'),
        'cards' => row("SELECT count(*) made, coalesce(sum(used_by IS NOT NULL), 0) used FROM cards"),
        'failed_logins_today' => $n("SELECT count(*) n FROM audit WHERE action = 'signin_fail' AND at >= $day"),
        'free_all' => free_all(),
        // الانتشار: المحافظات والمدارس ومن دعا أكثر، وزيارات آخر ١٤ يوماً حسب المصدر (الزيارات بلا أسماء)
        'by_gov' => rows("SELECT coalesce(gov, '') gov, count(*) n, sum(created_at > datetime('now','-7 days')) week FROM users WHERE $st GROUP BY gov ORDER BY n DESC"),
        'by_area' => rows("SELECT gov, area, count(*) n FROM users WHERE $st AND area IS NOT NULL AND area <> '' GROUP BY gov, area ORDER BY n DESC LIMIT 50"),
        'by_school' => rows("SELECT school, gov, count(*) n FROM users WHERE $st AND school IS NOT NULL AND school <> '' GROUP BY school, gov ORDER BY n DESC LIMIT 50"),
        'by_src' => rows("SELECT coalesce(src, 'direct') src, count(*) n FROM users WHERE $st GROUP BY 1 ORDER BY n DESC"),
        'inviters' => rows("SELECT r.name, r.school, r.gov, count(*) n FROM users u JOIN users r ON r.id = u.ref_by WHERE u.$st GROUP BY r.id ORDER BY n DESC LIMIT 20"),
        'visits' => rows("SELECT day, src, n FROM visits WHERE day > date('now','+3 hours','-14 days') ORDER BY day"),
        'visits_today' => $n("SELECT coalesce(sum(n), 0) n FROM visits WHERE day = date('now','+3 hours')"),
        'visits_week' => $n("SELECT coalesce(sum(n), 0) n FROM visits WHERE day > date('now','+3 hours','-7 days')"),
        // المسابقات المباشرة: عددها وعدد من لعب فيها (الكل، وآخر سبعة أيام)
        'rooms' => ['n' => $n('SELECT count(*) n FROM rooms'), 'week' => $n('SELECT count(*) n FROM rooms WHERE created > ?', [microtime(true) - 7 * 86400]),
          'players' => $n('SELECT count(DISTINCT user_id) n FROM room_players')],
      ]);
    }
    case 'audit': { // سجل النشاط: آخر ٢٠٠ حدث
      owner();
      out(rows('SELECT a.at, a.action, a.detail, a.ip, u.name FROM audit a LEFT JOIN users u ON u.id = a.user_id ORDER BY a.id DESC LIMIT 200'));
    }
    case 'push_key': out(['key' => b64u(ec_raw(vapid_key()))]);
    case 'push_sub': { // اشتراك هذا الجهاز في الإشعارات (يتكرر بلا ضرر عند كل فتح للتطبيق)
      $me = me(); $ep = (string) ($in['endpoint'] ?? ''); $k = is_array($in['keys'] ?? null) ? $in['keys'] : [];
      if (strlen($ep) > 800 || !push_host_ok($ep)) fail('خدمة الإشعارات غير معروفة');
      $pk = unb64u((string) ($k['p256dh'] ?? '')); $au = unb64u((string) ($k['auth'] ?? ''));
      if (strlen($pk) !== 65 || $pk[0] !== "\x04" || strlen($au) < 16 || !ec_pub($pk)) fail('مفاتيح الإشعارات غير صالحة');
      q("INSERT INTO push_subs (user_id, endpoint, p256dh, auth, seen_at) VALUES (?, ?, ?, ?, datetime('now')) ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, seen_at = excluded.seen_at",
        [$me['id'], $ep, b64u($pk), b64u($au)]);
      out(['ok' => true]);
    }
    case 'push_unsub': { $me = me(); q('DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?', [(string) ($in['endpoint'] ?? ''), $me['id']]); out(['ok' => true]); }
    case 'push_stats': { owner(); out(['subs' => (int) row('SELECT COUNT(*) n FROM push_subs')['n'], 'users' => (int) row('SELECT COUNT(DISTINCT user_id) n FROM push_subs')['n']]); }
    case 'push_send': { // الأستاذ يرسل إشعاراً: to = all (الافتراضي) أو شعبة «بنين|أ»
      $me = owner(); $t = $s('title', 60); $b = $s('body', 200); if ($t === '' && $b === '') fail('اكتب نص الإشعار');
      $to = $s('to', 60) ?: 'all'; if ($to !== 'all' && !sec_ok($to)) fail('الشعبة غير صالحة');
      $url = $s('url', 120); if ($url !== '' && !preg_match('~^#/[\w/%.-]*$~u', $url)) $url = '';
      throttle('push:' . $me['id'], 30, 3600, 'أرسلت إشعارات كثيرة، انتظر قليلاً');  hit('push:' . $me['id']);
      [$ok, $bad] = push_send(push_subs_for($to === 'all' ? null : [$to]), ['title' => $t ?: 'كنز الفيزياء', 'body' => $b, 'url' => $url ?: '#/home', 'tag' => 'kanz-' . time()]);
      audit($me, 'push_send', "$to $ok/$bad $t"); out(['sent' => $ok, 'failed' => $bad]);
    }
    case 'site': { // للجميع: ما يظهر في التطبيق من إعدادات لوحة التحكم
      $v = site_get();
      out(['teacher' => $v['teacher'] ?? null, 'ann' => !empty($v['ann']['text']) ? $v['ann'] : null, 'examDate' => $v['examDate'] ?? '', 'signup' => $v['signup'] ?? 'open']);
    }
    case 'site_put': { // الأستاذ يحفظ الإعدادات؛ الحقل الغائب يبقى كما كان
      owner(); $v = site_get();
      if (isset($in['teacher']) && is_array($in['teacher'])) { $t = $in['teacher']; $L = is_array($t['links'] ?? null) ? $t['links'] : [];
        $v['teacher'] = ['name' => site_clean((string) ($t['name'] ?? ''), 60), 'title' => site_clean((string) ($t['title'] ?? ''), 160), 'bio' => site_clean((string) ($t['bio'] ?? ''), 600), 'links' => []];
        foreach (SOCS as $k) { $x = site_clean((string) ($L[$k] ?? ''), 120);
          if ($x !== '' && preg_match('/^https?:/i', $x) && !preg_match('#^https://[^\s<>"]+$#i', $x)) fail('رابط ' . $k . ' غير صحيح');
          $v['teacher']['links'][$k] = $x; } }
      if (isset($in['ann'])) { $a = is_array($in['ann']) ? $in['ann'] : []; $tx = site_clean((string) ($a['text'] ?? ''), 300); $ln = site_clean((string) ($a['link'] ?? ''), 300);
        if ($ln !== '' && !preg_match('#^(\#/[\w/~%.-]*|https://[^\s<>"]+)$#u', $ln)) fail('الرابط في الإعلان يبدأ بـ https:// أو #/');
        $v['ann'] = $tx === '' ? null : ['text' => $tx, 'link' => $ln, 'at' => gmdate('Y-m-d H:i:s')]; }
      if (isset($in['examDate'])) { $d = (string) $in['examDate'];
        if ($d !== '' && (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $d) || !checkdate((int) substr($d, 5, 2), (int) substr($d, 8, 2), (int) substr($d, 0, 4)))) fail('التاريخ غير صحيح');
        $v['examDate'] = $d; }
      if (isset($in['signup'])) $v['signup'] = $in['signup'] === 'closed' ? 'closed' : 'open';
      q("INSERT INTO settings (k, v) VALUES ('site', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", [json_encode($v, JSON_UNESCAPED_UNICODE)]);
      out(['ok' => true]);
    }
    case 'u_info': { // تفاصيل طالب للأستاذ: بياناته وآخر محاولاته
      owner(); $id = (int) ($in['user'] ?? 0);
      $u = row("SELECT id, kind, name, phone, student_no, section, school, gov, area, src, created_at, last_at, blocked, flag FROM users WHERE id = ? AND kind <> 'teacher'", [$id]);
      if (!$u) fail('الطالب غير موجود', 404); $u['blocked'] = (int) $u['blocked'];
      $u['ref_name'] = row('SELECT x.name FROM users u JOIN users x ON x.id = u.ref_by WHERE u.id = ?', [$id])['name'] ?? null;
      $u['invited'] = (int) row('SELECT count(*) n FROM users WHERE ref_by = ?', [$id])['n'];
      out(['user' => $u, 'attempts' => rows('SELECT chapter, kind, score, total, created_at FROM attempts WHERE user_id = ? ORDER BY id DESC LIMIT 30', [$id]),
        'devices' => (int) row('SELECT count(*) n FROM sessions WHERE user_id = ? AND expires_at > datetime(\'now\')', [$id])['n']]);
    }
    case 'u_admin': { // الأستاذ يدير حساب طالب: block / unblock / pin (رمز سري جديد) / del
      $me = owner(); $id = (int) ($in['user'] ?? 0); $op = (string) ($in['op'] ?? '');
      $u = row('SELECT * FROM users WHERE id = ?', [$id]); if (!$u) fail('الطالب غير موجود', 404);
      if ($u['kind'] === 'teacher' || $id === (int) $me['id']) fail('لا يُدار حساب الأستاذ من هنا');
      if ($op === 'block') { q('UPDATE users SET blocked = 1 WHERE id = ?', [$id]); q('DELETE FROM sessions WHERE user_id = ?', [$id]); audit($me, 'u_block', (string) $id); out(['ok' => true]); }
      if ($op === 'unblock') { q('UPDATE users SET blocked = 0 WHERE id = ?', [$id]); audit($me, 'u_unblock', (string) $id); out(['ok' => true]); }
      if ($op === 'pin') { if (!$u['phone']) fail('هذا الطالب يدخل من تطبيق الأمراء، ليس له رمز سري هنا');
        $pin = (string) random_int(1000, 9999); q('UPDATE users SET pass = ? WHERE id = ?', [password_hash($pin, PASSWORD_DEFAULT), $id]);
        q('DELETE FROM sessions WHERE user_id = ?', [$id]); audit($me, 'u_pin', (string) $id); out(['ok' => true, 'pin' => $pin]); }
      if ($op === 'del') { $db = db(); $db->beginTransaction();
        try {
          q('UPDATE users SET ref_by = NULL WHERE ref_by = ?', [$id]);
          foreach (['room_players' => 'user_id', 'rooms' => 'owner'] as $t => $c) if (row("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?", [$t])) q("DELETE FROM $t WHERE $c = ?", [$id]);
          q('UPDATE cards SET used_by = NULL WHERE used_by = ?', [$id]);
          q('DELETE FROM users WHERE id = ?', [$id]); $db->commit();
        } catch (Throwable $e) { $db->rollBack(); fail('تعذّر حذف الحساب: ' . $e->getMessage(), 500); }
        audit($me, 'u_del', (string) $id); out(['ok' => true]); }
      fail('عملية غير معروفة');
    }
    case 'msg_send': { // الطالب يراسل الأستاذ
      $me = me(); if (role($me) === 'owner') fail('الأستاذ يرد من لوحته'); $b = msg_body($in);
      throttle('msg:' . $me['id'], 20, 86400, 'أرسلت رسائل كثيرة اليوم، انتظر رد الأستاذ'); hit('msg:' . $me['id']);
      q('INSERT INTO msgs (user_id, t, body) VALUES (?, 0, ?)', [$me['id'], $b]); out(['ok' => true, 'msgs' => msg_rows((int) $me['id'])]);
    }
    case 'msg_mine': { // محادثة الطالب، وتُعلَّم ردود الأستاذ مقروءة
      $me = me(); $l = msg_rows((int) $me['id']); q("UPDATE msgs SET seen = datetime('now') WHERE user_id = ? AND t = 1 AND seen IS NULL", [$me['id']]); out($l);
    }
    case 'msg_unread': { $me = me(); out(['n' => (int) row('SELECT COUNT(*) n FROM msgs WHERE user_id = ? AND t = 1 AND seen IS NULL', [$me['id']])['n']]); }
    case 'msg_inbox': { // الأستاذ: محادثة لكل طالب، الأحدث أولاً، مع عدد ما لم يقرأه
      owner();
      $l = rows("SELECT u.id, u.name, u.school, u.gov, u.section, u.kind, m.body last, m.at, m.t lt,
          (SELECT COUNT(*) FROM msgs x WHERE x.user_id = u.id AND x.t = 0 AND x.seen IS NULL) unread
        FROM msgs m JOIN users u ON u.id = m.user_id WHERE m.id = (SELECT MAX(id) FROM msgs y WHERE y.user_id = m.user_id) ORDER BY m.id DESC LIMIT 300");
      out(array_map(fn($r) => ['user' => (int) $r['id'], 'name' => $r['name'], 'school' => $r['school'] ?: ($r['kind'] === 'school' ? 'مدارس الأمراء' : ''), 'gov' => $r['gov'], 'section' => $r['section'],
        'last' => mb_substr($r['last'], 0, 140), 'at' => $r['at'], 'mine' => (bool) (int) $r['lt'], 'unread' => (int) $r['unread']], $l));
    }
    case 'msg_thread': { // الأستاذ يفتح محادثة طالب (تُعلَّم رسائله مقروءة)
      owner(); $uid = (int) ($in['user'] ?? 0); $u = row('SELECT id, name, school, gov FROM users WHERE id = ?', [$uid]); if (!$u) fail('الطالب غير موجود', 404);
      $l = array_map(fn($m) => ['id' => $m['id'], 'mine' => !$m['mine'], 'body' => $m['body'], 'at' => $m['at']], msg_rows($uid)); // mine هنا: رسالة الأستاذ
      q("UPDATE msgs SET seen = datetime('now') WHERE user_id = ? AND t = 0 AND seen IS NULL", [$uid]);
      out(['user' => ['id' => (int) $u['id'], 'name' => $u['name'], 'school' => $u['school'], 'gov' => $u['gov']], 'msgs' => $l]);
    }
    case 'msg_reply': { // رد الأستاذ، ويصل الطالب إشعاراً إن فعّل الإشعارات
      $me = owner(); $uid = (int) ($in['user'] ?? 0); if (!row('SELECT id FROM users WHERE id = ?', [$uid])) fail('الطالب غير موجود', 404); $b = msg_body($in);
      q('INSERT INTO msgs (user_id, t, body) VALUES (?, 1, ?)', [$uid, $b]); audit($me, 'msg_reply', (string) $uid);
      $subs = rows('SELECT id, endpoint, p256dh, auth FROM push_subs WHERE user_id = ?', [$uid]);
      if ($subs) push_later(fn() => push_send($subs, ['title' => 'رد الأستاذ على رسالتك', 'body' => mb_substr($b, 0, 120), 'url' => '#/about', 'tag' => 'msg-' . $uid]));
      out(['ok' => true]);
    }
    default: fail('أمر غير معروف', 404);
  }
} catch (PDOException $e) {
  error_log('physics: ' . $e->getMessage());
  fail('خطأ في الخادم، حاول مرة أخرى', 500);
}
