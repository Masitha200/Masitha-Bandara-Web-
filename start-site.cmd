@echo off
setlocal
cd /d "%~dp0"

title Masitha Bandara - Local Website

if not exist "node_modules\" (
  echo Installing dependencies. This only happens once...
  call npm install
  if errorlevel 1 goto :fail
)

echo.
echo Starting the site at http://localhost:3000
echo Keep this window open while you use the site.
echo Close this window to stop the server.
echo.

start "" /B cmd /c "timeout /t 4 /nobreak >nul & explorer http://localhost:3000"

call npm run dev
exit /b 0

:fail
echo.
echo The site could not start. Read the messages above.
pause
exit /b 1
