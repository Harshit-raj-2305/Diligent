@echo off
echo ========================================
echo   Diligent - Quick GitHub Push
echo ========================================
echo.

REM Check if Git is installed
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Download from: https://git-scm.com/download/win
    echo 2. Or run: winget install --id Git.Git -e --source winget
    echo 3. Restart your terminal after installation
    echo.
    pause
    exit /b 1
)

echo Git is installed.
git --version
echo.

REM Run the PowerShell script
echo Running setup script...
echo.
powershell -ExecutionPolicy Bypass -File "setup-and-push.ps1"

pause

