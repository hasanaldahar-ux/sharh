# تحديث «كنز الفيزياء» (نسخة الصف) من الإنترنت. يشغّله update.vbs (زر «تحديث» في المنصة، أو النقر على update.vbs).
# يقرأ قائمة ملفات النسخة classroom/files.json من موقع المنصة (أو من GitHub إن تعذّر)، ولا ينزّل إلا الملفات التي تغيّرت
# (يقارن بصمة SHA1 لكل ملف)، ويتحقق من كل ملف بعد تنزيله قبل أن يضعه. roster.js (أسماء الطلاب) ليس في القائمة فلا يُمسّ أبداً.
# إن انقطع الاتصال في الوسط لا يتغير شيء: الملفات تُنزّل أولاً إلى مجلد مؤقت ثم تُنسخ كلها.
# -Quiet: تحديث صامت (عند تشغيل الحاسوب، أو حين تُفتح المنصة): بلا أي رسالة، ويعيد المحاولة إن لم يكن الإنترنت جاهزاً بعد.
# المصدر UTF-8 هنا، ويكتبه build_classroom.py في المجلد «منصة» بترميز UTF-8 مع BOM (يلزم PowerShell 5 للحروف العربية).
param([string]$Dir = $PSScriptRoot, [switch]$Quiet)
$ErrorActionPreference = 'Stop'
$title = 'تحديث كنز الفيزياء'
$sh = New-Object -ComObject WScript.Shell
function Say([string]$m, [int]$icon) { if (-not $Quiet) { [void]$sh.Popup($m, 0, $title, $icon) } }
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
$bases = @('https://alumaraa-school.com/physics/', 'https://raw.githubusercontent.com/hasanaldahar-ux/sharh/main/physics/')
$wc = New-Object Net.WebClient
$wc.Encoding = [Text.Encoding]::UTF8
$t = [DateTime]::Now.Ticks

# قائمة الملفات: { v, files: [{ p: المسار في المجلد, s: المسار على الموقع, h: بصمة SHA1, n: الحجم }] }
# تحديث واحد في كل مرة لكل مجلد (قد يبدأ عند تشغيل الحاسوب وعند فتح المنصة معاً)
$lock = Join-Path $env:TEMP ('kanz-update-' + [BitConverter]::ToString([Security.Cryptography.SHA1]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes($Dir.ToLower()))).Replace('-', '').Substring(0, 12) + '.lock')
if ((Test-Path -LiteralPath $lock) -and ((Get-Date) - (Get-Item -LiteralPath $lock).LastWriteTime).TotalMinutes -lt 10) { exit 0 }
Set-Content -LiteralPath $lock -Value $PID
$man = $null; $txt = $null; $base = $null
$tries = 1; if ($Quiet) { $tries = 6 }
for ($i = 0; $i -lt $tries -and -not $man; $i++) {
  if ($i -gt 0) { Start-Sleep -Seconds 30 }
  foreach ($b in $bases) {
    try { $txt = $wc.DownloadString($b + 'classroom/files.json?t=' + $t); $man = $txt | ConvertFrom-Json; $base = $b; break } catch {}
  }
}
if (-not $man -or -not $man.files) { Remove-Item -LiteralPath $lock -Force -ErrorAction SilentlyContinue; Say "تعذّر الاتصال بالإنترنت أو بموقع المنصة.`nالنسخة الحالية تبقى تعمل كما هي." 48; exit 1 }

function Sha1([string]$path) { (Get-FileHash -LiteralPath $path -Algorithm SHA1).Hash.ToLower() }
$need = @()
foreach ($f in $man.files) {
  if ($f.p -match '\.\.' -or $f.p -match '^[\\/]' -or $f.p -match ':' -or $f.p -eq 'roster.js') { continue }
  $dest = Join-Path $Dir $f.p
  if ((Test-Path -LiteralPath $dest) -and ((Sha1 $dest) -eq $f.h)) { continue }
  $need += $f
}
$lm = Join-Path $Dir 'files.json'
if ($need.Count -eq 0) {
  [IO.File]::WriteAllText($lm, $txt, (New-Object Text.UTF8Encoding $false))
  Remove-Item -LiteralPath $lock -Force -ErrorAction SilentlyContinue
  Say "لديك آخر نسخة من كنز الفيزياء ✓" 64; exit 0
}

$tmp = Join-Path $env:TEMP ('kanz-update-' + $t)
New-Item -ItemType Directory -Path $tmp -Force | Out-Null
try {
  foreach ($f in $need) {
    $to = Join-Path $tmp $f.p
    New-Item -ItemType Directory -Path (Split-Path $to) -Force | Out-Null
    $ok = $false
    foreach ($b in @($base) + ($bases | Where-Object { $_ -ne $base })) {
      try { $wc.DownloadFile($b + $f.s + '?t=' + $t, $to); if ((Sha1 $to) -eq $f.h) { $ok = $true; break } } catch {}
    }
    if (-not $ok) { throw ('لم يكتمل تنزيل ' + $f.p) }
  }
  foreach ($f in $need) {
    $dest = Join-Path $Dir $f.p
    New-Item -ItemType Directory -Path (Split-Path $dest) -Force | Out-Null
    Copy-Item -LiteralPath (Join-Path $tmp $f.p) -Destination $dest -Force
  }
  [IO.File]::WriteAllText($lm, $txt, (New-Object Text.UTF8Encoding $false))
  Say ("تم تحديث كنز الفيزياء ✓ (" + $need.Count + " ملفات)`nأغلق نافذة المنصة وافتحها من جديد.") 64
} catch {
  Say ("لم يكتمل التحديث، والنسخة الحالية باقية كما هي.`n" + $_.Exception.Message) 48
} finally {
  Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $lock -Force -ErrorAction SilentlyContinue
}
