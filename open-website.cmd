@echo off
setlocal
cd /d "%~dp0"
title Bhaavin's portfolio

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://localhost:4321'"

where npm >nul 2>&1
if not errorlevel 1 (
  call npm run dev
  goto :done
)

set "CODEX_NODE=C:\Users\bhaav\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%CODEX_NODE%" (
  "%CODEX_NODE%" node_modules\astro\astro.js dev --host localhost --port 4321
  goto :done
)

echo.
echo I could not find Node.js. Open Codex once, or install Node.js, then try again.
pause

:done
endlocal
