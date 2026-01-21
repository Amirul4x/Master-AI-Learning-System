@echo off
echo Starting Mandarin Master Servers...
echo.

REM Start Backend
echo Starting Backend on Port 5000...
start "Backend Server" cmd /k "cd /d "d:\Mandarin Master\backend" && npm run dev"

REM Wait 3 seconds
timeout /t 3 /nobreak > nul

REM Start Frontend
echo Starting Frontend on Port 3000...
start "Frontend Server" cmd /k "cd /d "d:\Mandarin Master\frontend" && npm run dev"

REM Wait 5 seconds
timeout /t 5 /nobreak > nul

REM Open browser
echo.
echo Opening browser...
start http://localhost:3000

echo.
echo Servers are starting in separate windows!
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
