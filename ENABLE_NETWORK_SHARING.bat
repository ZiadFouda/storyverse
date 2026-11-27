@echo off
:: Self-elevate to Administrator if not already running as Admin
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Requesting Administrator privileges to allow network sharing...
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)

title STORYVERSE - Enable Network Sharing for fouda 5G
cls
echo ====================================================================
echo   STORYVERSE - Enable Sharing for Other Devices on fouda 5G
echo ====================================================================
echo.

echo [1/2] Allowing port 5173 through Windows Firewall...
netsh advfirewall firewall delete rule name="STORYVERSE_Vite_Port_5173" >nul 2>&1
netsh advfirewall firewall add rule name="STORYVERSE_Vite_Port_5173" dir=in action=allow protocol=TCP localport=5173 profile=any
echo       Port 5173 allowed successfully!
echo.

echo [2/2] Setting 'fouda 5G' network to Private mode...
powershell -NoProfile -Command "Set-NetConnectionProfile -Name 'fouda 5G' -NetworkCategory Private -ErrorAction SilentlyContinue"
echo       Network profile set to Private!
echo.

echo ====================================================================
echo   SUCCESS! Any device on 'fouda 5G' can now open STORYVERSE!
echo ====================================================================
echo.
echo On your phone, tablet, or another laptop connected to 'fouda 5G',
echo open any web browser (Safari, Chrome) and type this exact URL:
echo.
powershell -NoProfile -Command "$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.InterfaceAlias -eq 'Wi-Fi' }).IPAddress; Write-Host '   -->  http://' $ip ':5173/' -ForegroundColor Green"
echo.
echo ====================================================================
echo.
pause
