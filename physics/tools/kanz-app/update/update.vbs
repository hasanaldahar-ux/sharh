' تحديث «كنز الفيزياء» (نسخة الصف) من الإنترنت. المصدر UTF-8 هنا، ويكتبه build_classroom.py في المجلد «منصة» بترميز UTF-16.
' - النقر عليه مرتين: يفعّل التحديث على هذا الحاسوب، ثم يحدّث المجلد الذي هو فيه (مع رسالة بالنتيجة).
' - update.vbs /register : يفعّل التحديث فقط (يستدعيه «تثبيت كنز الفيزياء.vbs»).
' - التفعيل: (1) الرابط kanz-update: للمستخدم الحالي، (2) تحديث صامت لهذا المجلد كلما شُغّل الحاسوب (مفتاح Run للمستخدم).
' - يستدعيه المتصفح بالرابط kanz-update:<مسار المجلد بحروف UTF-16 بالست عشري> (زر «تحديث»: برسالة)
'   أو kanz-update:q<المسار> (التحديث الصامت حين تُفتح المنصة)، فيحدّث ذلك المجلد.
' التحديث نفسه في update.ps1 بجانبه: يقارن الملفات بقائمة classroom/files.json على الموقع ولا ينزّل إلا ما تغيّر، ولا يمسّ roster.js.
Option Explicit
Dim fso, sh, selfPath, appDir, handler, arg, dir, quiet
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
selfPath = WScript.ScriptFullName
appDir = sh.ExpandEnvironmentStrings("%LocalAppData%") & "\DahrPhysics"
handler = appDir & "\kanz-update.vbs"
arg = ""
If WScript.Arguments.Count > 0 Then arg = WScript.Arguments(0)

If LCase(Left(arg, 12)) = "kanz-update:" Then
  arg = Mid(arg, 13)
  quiet = (LCase(Left(arg, 1)) = "q")
  If quiet Then arg = Mid(arg, 2)
  dir = HexPath(arg)
  If Not SafeDir(dir) Then
    If Not quiet Then MsgBox "لم أجد مجلد المنصة على هذا الحاسوب:" & vbCrLf & dir, 48, "تحديث كنز الفيزياء"
    WScript.Quit
  End If
  RunUpdate dir, quiet
  WScript.Quit
End If

Register
If LCase(arg) = "/register" Then WScript.Quit
RunUpdate fso.GetParentFolderName(selfPath), False

' يسجّل الرابط kanz-update: للمستخدم الحالي (بلا صلاحيات مدير)، وينسخ هذا الملف إلى مسار إنجليزي ثابت،
' ويضيف تحديثاً صامتاً لهذا المجلد عند كل تشغيل للحاسوب (قيمة لكل مجلد: نسخة الحاسوب ونسخة الفلاش كلٌّ وحدها)
Sub Register
  Dim d
  On Error Resume Next
  If Not fso.FolderExists(appDir) Then fso.CreateFolder appDir
  If LCase(selfPath) <> LCase(handler) Then fso.CopyFile selfPath, handler, True
  sh.RegWrite "HKCU\Software\Classes\kanz-update\", "URL:Kanz Physics update", "REG_SZ"
  sh.RegWrite "HKCU\Software\Classes\kanz-update\URL Protocol", "", "REG_SZ"
  sh.RegWrite "HKCU\Software\Classes\kanz-update\shell\open\command\", "wscript.exe """ & handler & """ ""%1""", "REG_SZ"
  d = fso.GetParentFolderName(selfPath)
  If LCase(selfPath) <> LCase(handler) Then
    sh.RegWrite "HKCU\Software\Microsoft\Windows\CurrentVersion\Run\KanzPhysicsUpdate " & Left(ToHex(d), 200), "wscript.exe """ & handler & """ ""kanz-update:q" & ToHex(d) & """", "REG_SZ"
  End If
  On Error GoTo 0
End Sub

Sub RunUpdate(d, q)
  Dim ps, extra
  ps = d & "\update.ps1"
  If Not fso.FileExists(ps) Then
    If Not q Then MsgBox "لم أجد ملف التحديث update.ps1 في:" & vbCrLf & d, 48, "تحديث كنز الفيزياء"
    Exit Sub
  End If
  extra = ""
  If q Then extra = " -Quiet"
  sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & ps & """ -Dir """ & d & """" & extra, 0, False
End Sub

' المسار مكتوب حرفاً حرفاً بأربع خانات ست عشرية (UTF-16)، فيصل سليماً بالحروف العربية والمسافات
Function ToHex(t)
  Dim i, out
  out = ""
  For i = 1 To Len(t)
    out = out & Right("000" & LCase(Hex(AscW(Mid(t, i, 1)) And &HFFFF&)), 4)
  Next
  ToHex = out
End Function

Function HexPath(s)
  Dim i, out, h
  out = ""
  For i = 1 To Len(s) - 3 Step 4
    h = Mid(s, i, 4)
    If Not IsHex(h) Then
      HexPath = ""
      Exit Function
    End If
    out = out & ChrW(CLng("&H" & h))
  Next
  HexPath = out
End Function

Function IsHex(h)
  Dim j, c
  IsHex = (Len(h) = 4)
  For j = 1 To Len(h)
    c = LCase(Mid(h, j, 1))
    If InStr("0123456789abcdef", c) = 0 Then IsHex = False
  Next
End Function

' مجلد على قرص محلي (لا مسار شبكة)، فيه المنصة وملف التحديث
Function SafeDir(d)
  SafeDir = False
  If Len(d) < 4 Then Exit Function
  If Mid(d, 2, 2) <> ":\" Then Exit Function
  If InStr(d, "..") > 0 Then Exit Function
  If Not fso.FolderExists(d) Then Exit Function
  If Not fso.FileExists(d & "\index.html") Then Exit Function
  If Not fso.FileExists(d & "\update.ps1") Then Exit Function
  SafeDir = True
End Function
