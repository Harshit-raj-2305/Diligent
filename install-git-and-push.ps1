# Requires Administrator privileges
# Right-click and "Run as Administrator"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Installing Git and Pushing to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script requires Administrator privileges!" -ForegroundColor Red
    Write-Host "Please right-click and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Or run this command in an elevated PowerShell:" -ForegroundColor Cyan
    Write-Host "  winget install --id Git.Git -e --source winget" -ForegroundColor White
    pause
    exit 1
}

Write-Host "Administrator privileges confirmed." -ForegroundColor Green
Write-Host ""

# Check if Git is already installed
try {
    $gitVersion = git --version 2>&1
    Write-Host "Git is already installed: $gitVersion" -ForegroundColor Green
    $gitInstalled = $true
} catch {
    Write-Host "Git is not installed. Installing now..." -ForegroundColor Yellow
    $gitInstalled = $false
}

# Install Git if not installed
if (-not $gitInstalled) {
    Write-Host "Installing Git using winget..." -ForegroundColor Cyan
    
    try {
        winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent
        
        Write-Host "Waiting for installation to complete..." -ForegroundColor Yellow
        Start-Sleep -Seconds 15
        
        # Refresh PATH
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
        
        # Try to find Git in common locations
        $gitPaths = @(
            "C:\Program Files\Git\bin\git.exe",
            "C:\Program Files (x86)\Git\bin\git.exe",
            "$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Git.Git_Microsoft.Winget.Source_8wekyb3d8bbwe\ git.exe"
        )
        
        $gitFound = $false
        foreach ($path in $gitPaths) {
            if (Test-Path $path) {
                $env:Path = "$(Split-Path $path);$env:Path"
                $gitFound = $true
                Write-Host "Git found at: $path" -ForegroundColor Green
                break
            }
        }
        
        if (-not $gitFound) {
            # Try to refresh and check again
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
            try {
                $gitVersion = git --version 2>&1
                $gitFound = $true
                Write-Host "Git installed successfully: $gitVersion" -ForegroundColor Green
            } catch {
                Write-Host "Git installation may require a terminal restart." -ForegroundColor Yellow
                Write-Host "Please close and reopen this terminal, then run:" -ForegroundColor Yellow
                Write-Host "  .\setup-and-push.ps1" -ForegroundColor Cyan
                pause
                exit 1
            }
        }
    } catch {
        Write-Host "Installation failed: $_" -ForegroundColor Red
        Write-Host "Please install Git manually from: https://git-scm.com/download/win" -ForegroundColor Yellow
        pause
        exit 1
    }
}

# Verify Git is working
Write-Host ""
Write-Host "Verifying Git installation..." -ForegroundColor Cyan
try {
    $gitVersion = git --version
    Write-Host "Git version: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Git is not accessible. Please restart your terminal." -ForegroundColor Red
    pause
    exit 1
}

# Now proceed with Git operations
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setting up Git Repository" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: Not in project root. Please run from E:\DIligent" -ForegroundColor Red
    pause
    exit 1
}

# Configure Git user if needed
$gitUser = git config --global user.name 2>$null
$gitEmail = git config --global user.email 2>$null

if (-not $gitUser) {
    Write-Host "Git user not configured. Using default values." -ForegroundColor Yellow
    git config --global user.name "Harshit-raj-2305"
    git config --global user.email "harshitraj2305@users.noreply.github.com"
}

# Initialize repository
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Add remote
$remoteExists = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Adding remote repository..." -ForegroundColor Yellow
    git remote add origin https://github.com/Harshit-raj-2305/Diligent.git
} else {
    Write-Host "Remote repository already exists." -ForegroundColor Yellow
    git remote set-url origin https://github.com/Harshit-raj-2305/Diligent.git
}

# Add all files
Write-Host "Adding files to Git..." -ForegroundColor Yellow
git add .

# Commit
Write-Host "Committing changes..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Diligent E-commerce app with cart functionality"
git commit -m $commitMessage

# Set main branch
git branch -M main

# Push
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Pushing to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You will be prompted for GitHub credentials." -ForegroundColor Yellow
Write-Host "Username: Your GitHub username" -ForegroundColor Yellow
Write-Host "Password: Use a Personal Access Token" -ForegroundColor Yellow
Write-Host ""
Write-Host "Create token at: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host "Select 'repo' scope when creating the token." -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  SUCCESS!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your code has been pushed to GitHub!" -ForegroundColor Green
    Write-Host "Repository: https://github.com/Harshit-raj-2305/Diligent" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "Push failed. You may need to:" -ForegroundColor Yellow
    Write-Host "1. Create a Personal Access Token at https://github.com/settings/tokens" -ForegroundColor Yellow
    Write-Host "2. Use the token as your password" -ForegroundColor Yellow
    Write-Host "3. Run: git push -u origin main" -ForegroundColor Yellow
}

Write-Host ""
pause

