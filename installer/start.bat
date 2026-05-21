@echo off
setlocal enabledelayedexpansion

echo ============================================
echo Smart Factory Maintenance System
echo Starting Application...
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed
    pause
    exit /b 1
)

REM Create logs directory
if not exist "logs" mkdir logs

REM Start SQLite Server
echo Starting SQLite Server on port 3000...
start "SQLite Server" cmd /k "cd sqlite-server && npm start > ..\logs\sqlite-server.log 2>&1"
timeout /t 3 /nobreak

REM Start Backend
echo Starting Backend API on port 5000...
start "Backend API" cmd /k "cd backend && npm start > ..\logs\backend.log 2>&1"
timeout /t 3 /nobreak

REM Start Frontend
echo Starting Frontend on port 3001...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ============================================
echo Application started!
echo ============================================
echo.
echo URLs:
echo - Frontend:      http://localhost:3000
echo - Backend API:   http://localhost:5000
echo - SQLite Server: http://localhost:3000 (internal)
echo.
echo Default credentials:
echo - Username: admin
echo - Password: password123
echo.
echo Logs are saved in the logs/ directory
echo.
pause