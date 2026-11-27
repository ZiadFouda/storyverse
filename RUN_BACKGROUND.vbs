Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
currentDir = fso.GetParentFolderName(WScript.ScriptFullName)

If fso.FolderExists(currentDir & "\storyverse") Then
    targetDir = currentDir & "\storyverse"
Else
    targetDir = currentDir
End If

' Run Vite silently in background (0 = hide window)
WshShell.Run "cmd /c cd /d """ & targetDir & """ && npx vite --host 0.0.0.0 --port 5173", 0, False

' Open browser after 2 seconds
WScript.Sleep 2000
WshShell.Run "http://localhost:5173/"
