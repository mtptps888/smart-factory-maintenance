@echo off
setlocal enabledelayedexpansion

echo ============================================
echo Smart Factory Maintenance System
echo Installation Script (Windows)
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found: 
node --version
echo.

REM Create directories
echo Creating directories...
if not exist "data" mkdir data
if not exist "logs" mkdir logs

REM Install SQLite Server dependencies
echo.
echo Installing SQLite Server dependencies...
cd sqlite-server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install SQLite Server dependencies
    pause
    exit /b 1
)
cd ..

REM Install Backend dependencies
echo.
echo Installing Backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Backend dependencies
    pause
    exit /b 1
)
cd ..

REM Install Frontend dependencies
echo.
echo Installing Frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Frontend dependencies
    pause
    exit /b 1
)
cd ..

REM Build Frontend
echo.
echo Building Frontend...
cd frontend
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Failed to build Frontend
    pause
    exit /b 1
)
cd ..

REM Create config files
echo.
echo Creating configuration files...

REM backend/.env
(
    echo PORT=5000
    echo NODE_ENV=development
    echo JWT_SECRET=your_jwt_secret_key_here_change_in_production
    echo SQLITE_SERVER_URL=http://localhost:3000
) > backend\.env

REM sqlite-server/.env
(
    echo PORT=3000
    echo DB_PATH=../data/maintenance.db
    echo NODE_ENV=development
) > sqlite-server\.env

echo.
echo ============================================
echo Installation completed successfully!
echo ============================================
echo.
echo Next steps:
echo 1. Run start.bat to start the application
echo.
pause