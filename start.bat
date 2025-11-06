@echo off
REM BMWarehouse Local Testing Script for Windows

echo ==================================
echo    BMWarehouse Local Testing     
echo ==================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Node.js detected
    echo Starting BMWarehouse server...
    echo.
    echo Server running at: http://localhost:8080
    echo Press Ctrl+C to stop
    echo.
    node server.js
) else (
    REM Try Python
    where python >nul 2>nul
    if %errorlevel%==0 (
        echo [WARNING] Node.js not found, using Python instead
        echo Starting Python server...
        echo.
        echo Server running at: http://localhost:8080
        echo Press Ctrl+C to stop
        echo.
        python -m http.server 8080
    ) else (
        echo [ERROR] No suitable server found!
        echo.
        echo Please install one of the following:
        echo   - Node.js: https://nodejs.org
        echo   - Python: https://python.org
        echo.
        echo Or open index.html directly in your browser
        echo.
        pause
        exit /b 1
    )
)
