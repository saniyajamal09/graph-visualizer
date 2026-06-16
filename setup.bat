@echo off
echo ============================================
echo  Graph Algorithm Visualizer - Setup
echo ============================================
echo.

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org
    echo Then re-run this script.
    pause
    exit /b 1
)

echo [OK] Node.js found:
node --version
echo [OK] npm found:
npm --version
echo.

echo Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
)

echo.
echo [OK] Setup complete!
echo.
echo Starting development server...
echo Open http://localhost:3000 in your browser.
echo.
npm run dev
