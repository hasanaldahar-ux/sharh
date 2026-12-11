<?php
// خلفية منصة «فهم»: PHP 8 + SQLite
// كل الطلبات: POST server/api.php?a=<الأمر> بجسم JSON، والجلسة في الترويسة Authorization: Bearer <token>
//
// مسار البيانات (قاعدة البيانات، المحتوى المدفوع، رمز الإعداد) يُقرأ من إعداد، ولا يكون أبداً داخل مجلد المستودع:
//   1) متغيرا البيئة FAHM_DATA_DIR (مجلد البيانات) و FAHM_DB (ملف قاعدة البيانات، اختياري)، أو
//   2) ملف إعداد PHP يعيد مصفوفة ['data_dir' => '...'] ، مساره في متغير البيئة FAHM_CONFIG ،
//      وإلا يُبحث عن fahm-config.php في المجلد الذي فوق جذر الموقع (DOCUMENT_ROOT/..).
// مفاتيح اختيارية في ملف الإعداد: umaraa_verify_url و umaraa_secret (دخول طلاب الأمراء ببطاقة المدرسة)، free_chapters.

declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const ALL_CH = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const CARD_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SESSION_DAYS = 180;

function out($data, int $code = 200): never { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function fail(string $msg, int $code = 400): never { out(['error' => $msg], $code); }

/* ------------------------------ الإعداد ------------------------------ */
function cfg(): array {
  static $c = null; if ($c !== null) return $c;
  $c = [];
  $file = getenv('FAHM_CONFIG') ?: '';
  if (!$file && !empty($_SERVER['DOCUMENT_ROOT'])) $file = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/fahm-config.php';
  if ($file && is_file($file)) { $x = include $file; if (is_array($x)) $c = $x; }
  if (getenv('FAHM_DATA_DIR')) $c['data_dir'] = getenv('FAHM_DATA_DIR');
  if (getenv('FAHM_DB')) $c['db'] = getenv('FAHM_DB');
  return $c;
}
function data_dir(): string {
  static $d = null; if ($d !== null) return $d;
  $raw = cfg()['data_dir'] ?? '';
  if (!$raw) fail('الخادم غير مهيأ بعد: حدّد مجلد البيانات (FAHM_DATA_DIR أو fahm-config.php)', 503);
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
// مسار قاعدة البيانات: FAHM_DB (أو 'db' في ملف الإعداد)، وإلا fahm.db داخل مجلد البيانات
function db_path(): string {
  $p = cfg()['db'] ?? '';
  if (!$p) return data_dir() . '/fahm.db';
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
  SQL);
  return $db;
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
function public_user(array $u): array { return ['id' => (string) $u['id'], 'kind' => $u['kind'], 'name' => $u['name'], 'phone' => $u['phone'], 'student_no' => $u['student_no'], 'section' => $u['section']]; }
function new_session(int $uid): array {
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
  return $u;
}
function teacher(): array { $u = me(); if ($u['kind'] !== 'teacher') fail('للأستاذ فقط', 403); return $u; }
function my_chapters(array $u): array {
  if ($u['kind'] !== 'public') return ALL_CH;
  $s = rows('SELECT plan, chapter FROM subs WHERE user_id = ? AND expires_at > datetime(\'now\')', [$u['id']]);
  foreach ($s as $x) if ($x['plan'] === 'year') return ALL_CH;
  $ch = free_chapters(); foreach ($s as $x) if ($x['chapter']) $ch[] = (int) $x['chapter'];
  $ch = array_values(array_unique(array_filter($ch, fn($c) => in_array($c, ALL_CH, true)))); sort($ch); return $ch;
}
// نهاية السنة الدراسية: آخر أيلول القادم
function year_end(): string { $y = (int) date('Y') + ((int) date('n') >= 10 ? 1 : 0); return "$y-09-30 23:59:59"; }

/* ------------------------------ الأوامر ------------------------------ */
$a = preg_replace('/[^a-z_]/', '', $_GET['a'] ?? '');
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $a === 'ping') out(['ok' => true, 'app' => 'fahm']);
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
      q("INSERT INTO users (kind, name, phone, pass) VALUES ('teacher', ?, ?, ?)", [$s('name') ?: 'الأستاذ', $ph, password_hash($pw, PASSWORD_DEFAULT)]);
      @unlink($f);
      out(new_session((int) db()->lastInsertId()));
    }

    case 'signup': {
      $name = $s('name', 80); $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      if (mb_strlen($name) < 3) fail('اكتب اسمك الثلاثي');
      if (strlen($pw) < 6) fail('كلمة المرور قصيرة، اكتب ٦ أحرف أو أرقام على الأقل');
      throttle('signup:' . ip(), 20, 3600, 'محاولات كثيرة، انتظر قليلاً');
      hit('signup:' . ip());
      if (row('SELECT 1 FROM users WHERE phone = ?', [$ph])) fail('هذا الرقم مسجل من قبل. اختر «دخول»');
      q("INSERT INTO users (kind, name, phone, pass) VALUES ('public', ?, ?, ?)", [$name, $ph, password_hash($pw, PASSWORD_DEFAULT)]);
      out(new_session((int) db()->lastInsertId()));
    }

    case 'signin': {
      $ph = norm_phone($s('phone')); $pw = (string) ($in['password'] ?? '');
      throttle('in:' . $ph, 8, 900, 'محاولات خاطئة كثيرة، انتظر ربع ساعة');
      throttle('inip:' . ip(), 40, 900, 'محاولات خاطئة كثيرة، انتظر ربع ساعة');
      throttle('inday:' . $ph, 20, 86400, 'أُغلق الدخول لهذا الرقم يوماً كاملاً بسبب محاولات خاطئة كثيرة');
      $u = row('SELECT * FROM users WHERE phone = ?', [$ph]);
      if ($u && $u['kind'] === 'teacher') $pw = latin($pw);
      if (!$u || !$u['pass'] || !password_verify($pw, $u['pass'])) { hit('in:' . $ph); hit('inip:' . ip()); hit('inday:' . $ph); fail('رقم الهاتف أو كلمة المرور غير صحيحة'); }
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
      else { q("INSERT INTO users (kind, name, student_no, section) VALUES ('school', ?, ?, ?)", [$r['name'], $no, $r['section'] ?? null]); $u = ['id' => db()->lastInsertId()]; }
      out(new_session((int) $u['id']));
    }

    case 'signout': { $t = bearer(); if ($t) q('DELETE FROM sessions WHERE token = ?', [hash('sha256', $t)]); out(['ok' => true]); }
    case 'me': out(public_user(me()));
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
      if (!in_array($ch, ALL_CH, true) || !in_array($kind, ['mcq', 'theory', 'prob'], true)) fail('بيانات غير صالحة');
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

    /* ---------------------- الأستاذ ---------------------- */
    case 'overview': {
      teacher();
      $r = rows("SELECT u.id, u.kind, u.name, u.phone, u.student_no, u.section, u.last_at, count(a.id) attempts,
          round(avg(100.0 * a.score / a.total)) avg_pct, max(a.created_at) last_try, group_concat(DISTINCT a.chapter) chs,
          sum(a.created_at > datetime('now','-7 days')) week_n, round(avg(CASE WHEN a.created_at > datetime('now','-7 days') THEN 100.0 * a.score / a.total END)) week_pct
        FROM users u LEFT JOIN attempts a ON a.user_id = u.id WHERE u.kind <> 'teacher' GROUP BY u.id ORDER BY max(a.created_at) DESC, u.name");
      foreach ($r as &$x) { $x['id'] = (string) $x['id']; $x['last_at'] = $x['last_try'] ?: $x['last_at']; $x['chapters'] = $x['chs'] ? array_map('intval', explode(',', $x['chs'])) : [];
        $x['avg_pct'] = $x['avg_pct'] === null ? null : (int) $x['avg_pct']; $x['week_pct'] = $x['week_pct'] === null ? null : (int) $x['week_pct']; $x['week_n'] = (int) $x['week_n']; unset($x['chs'], $x['last_try']); }
      out($r);
    }
    case 'weekly': { // تقرير الأسبوع: أضعف الفصول وأكثر الطلاب نشاطاً ومن انقطع
      teacher();
      $byCh = rows("SELECT chapter, count(*) n, round(avg(100.0 * score / total)) pct FROM attempts WHERE created_at > datetime('now','-7 days') GROUP BY chapter ORDER BY chapter");
      $active = (int) row("SELECT count(DISTINCT user_id) n FROM attempts WHERE created_at > datetime('now','-7 days')")['n'];
      $total = (int) row("SELECT count(*) n FROM users WHERE kind <> 'teacher'")['n'];
      $gone = rows("SELECT u.name, u.section, max(a.created_at) last FROM users u JOIN attempts a ON a.user_id = u.id WHERE u.kind <> 'teacher' GROUP BY u.id
        HAVING max(a.created_at) < datetime('now','-7 days') ORDER BY last DESC LIMIT 30");
      $cards = row("SELECT count(*) made, sum(used_by IS NOT NULL) used, sum(used_at > datetime('now','-7 days')) week FROM cards");
      out(['by_chapter' => $byCh, 'active' => $active, 'students' => $total, 'inactive' => $gone, 'cards' => $cards]);
    }
    case 'make_cards': {
      teacher(); $n = (int) ($in['count'] ?? 0); $plan = $s('plan', 10); $ch = $plan === 'chapter' ? (int) ($in['chapter'] ?? 0) : null;
      if ($n < 1 || $n > 500) fail('العدد من ١ إلى ٥٠٠');
      if (!in_array($plan, ['chapter', 'year'], true) || ($plan === 'chapter' && !in_array($ch, ALL_CH, true))) fail('نوع الكارت غير صالح');
      $out = []; db()->beginTransaction();
      while (count($out) < $n) {
        $k = ''; foreach (str_split(random_bytes(12)) as $b) $k .= CARD_ALPHA[ord($b) % 32];
        if (q('INSERT OR IGNORE INTO cards (code, plan, chapter, batch, seller) VALUES (?, ?, ?, ?, ?)', [$k, $plan, $ch, $s('batch', 60), $s('seller', 80) ?: null])->rowCount()) $out[] = $k;
      }
      db()->commit(); out($out);
    }
    case 'roster': {
      teacher(); $m = [];
      foreach (rows('SELECT school, section, name FROM roster ORDER BY school, section, ord, name') as $r) $m[trim($r['school'] . ' ' . $r['section'])][] = $r['name'];
      $sec = []; foreach ($m as $k => $v) $sec[] = ['name' => $k, 'students' => $v];
      out(['sections' => $sec]);
    }
    case 'roster_put': { // يستبدل قائمة الطلاب كلها: {sections:[{name, students:[...]}]}
      teacher(); $secs = $in['sections'] ?? null; if (!is_array($secs)) fail('ملف الأسماء غير صالح');
      db()->beginTransaction(); q('DELETE FROM roster'); $n = 0;
      foreach ($secs as $sec) { $nm = mb_substr(trim((string) ($sec['name'] ?? '')), 0, 60); $i = 0;
        foreach (($sec['students'] ?? []) as $st) { $st = mb_substr(trim((string) $st), 0, 80); if ($st === '' || $nm === '') continue; q('INSERT INTO roster (school, section, name, ord) VALUES (?, ?, ?, ?)', ['', $nm, $st, $i++]); $n++; } }
      db()->commit(); out(['ok' => true, 'count' => $n]);
    }
    case 'content_put': { // رفع محتوى فصل مدفوع إلى مجلد البيانات (لا يمر عبر GitHub)
      teacher(); $ch = (int) ($in['ch'] ?? 0); $kind = $s('kind', 10);
      if (!in_array($ch, ALL_CH, true) || !in_array($kind, ['quiz', 'bank', 'problems'], true)) fail('اسم الملف غير صالح');
      if (!is_array($in['data'] ?? null)) fail('الملف ليس JSON صالحاً');
      $dir = data_dir() . "/content/ch$ch"; if (!is_dir($dir)) mkdir($dir, 0700, true);
      file_put_contents("$dir/$kind.json.tmp", json_encode($obj->data, JSON_UNESCAPED_UNICODE)); rename("$dir/$kind.json.tmp", "$dir/$kind.json");
      out(['ok' => true]);
    }
    case 'content_list': {
      teacher(); $r = [];
      foreach (ALL_CH as $c) foreach (['quiz', 'bank', 'problems'] as $k) $r["ch$c/$k"] = is_file(data_dir() . "/content/ch$c/$k.json");
      out($r);
    }
    default: fail('أمر غير معروف', 404);
  }
} catch (PDOException $e) {
  error_log('fahm: ' . $e->getMessage());
  fail('خطأ في الخادم، حاول مرة أخرى', 500);
}
