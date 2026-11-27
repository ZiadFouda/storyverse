@echo off
title STORYVERSE - The Great Science Expedition
echo ============================================================
echo   STORYVERSE - The Great Science Expedition (Grade 6)
echo   Localhost Web Server Launcher
echo ============================================================
echo.

cd /d "%~dp0"

echo [Local PC URL]
echo   http://localhost:5173/
echo.
echo [Phone / Tablet URL on fouda 5G]
powershell -NoProfile -Command "$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.InterfaceAlias -eq 'Wi-Fi' }).IPAddress; if ($ip) { Write-Host '  http://' $ip ':5173/' -ForegroundColor Yellow } else { Write-Host '  Connect to Wi-Fi first' }"
echo.
echo NOTE: If other devices cannot connect, double-click:
echo   ENABLE_NETWORK_SHARING.bat
echo.
echo Starting server...
echo.

:: Open browser on this PC
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:5173/"

:: Run Vite Dev Server on all network interfaces
npx vite --host 0.0.0.0 --port 5173

pause
