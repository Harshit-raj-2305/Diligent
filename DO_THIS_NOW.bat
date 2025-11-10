@echo off
echo ========================================
echo   INSTALL GIT AND PUSH TO GITHUB
echo ========================================
echo.

echo Step 1: Installing Git...
echo.
echo This will open a window asking for admin approval.
echo Please click "Yes" to allow the installation.
echo.

REM Try to install Git
powershell -Command "Start-Process winget -ArgumentList 'install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements' -Verb RunAs -Wait"

echo.
echo Waiting 10 seconds for installation to complete...
timeout /t 10 /nobreak >nul

echo.
echo Step 2: Refreshing environment...
call refreshenv 2>nul

echo.
echo Step 3: Checking if Git is installed...
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Git installation may require a terminal restart.
    echo.
    echo Please:
    echo 1. Close this window
    echo 2. Open a NEW PowerShell or Command Prompt
    echo 3. Navigate to: E:\DIligent
    echo 4. Run: setup-and-push.ps1
    echo.
    pause
    exit /b 1
)

echo Git is installed!
git --version
echo.

echo Step 4: Setting up Git repository...
echo.

REM Initialize git
if not exist .git (
    git init
)

REM Add remote
git remote remove origin 2>nul
git remote add origin https://github.com/Harshit-raj-2305/Diligent.git

REM Configure Git user if needed
git config user.name >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    git config --global user.name "Harshit-raj-2305"
    git config --global user.email "harshitraj2305@users.noreply.github.com"
)

REM Add files
echo Adding files to Git...
git add .

REM Commit
echo Committing changes...
git commit -m "Initial commit: Diligent E-commerce app with cart functionality"

REM Set main branch
git branch -M main

REM Push
echo.
echo ========================================
echo   PUSHING TO GITHUB
echo ========================================
echo.
echo You will be prompted for GitHub credentials.
echo.
echo Username: Your GitHub username
echo Password: Use a Personal Access Token
echo.
echo To create a token:
echo 1. Go to: https://github.com/settings/tokens
echo 2. Click "Generate new token (classic)"
echo 3. Select "repo" scope
echo 4. Copy the token and use it as your password
echo.

git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   SUCCESS!
    echo ========================================
    echo.
    echo Your code has been pushed to GitHub!
    echo Repository: https://github.com/Harshit-raj-2305/Diligent
    echo.
) else (
    echo.
    echo Push failed. You may need to:
    echo 1. Create a Personal Access Token
    echo 2. Use the token as your password
    echo 3. Run: git push -u origin main
    echo.
)

pause

