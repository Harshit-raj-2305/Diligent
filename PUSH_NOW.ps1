# Simple script to push to GitHub after Git is installed
# Run this after installing Git

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Push to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to find Git
function Find-Git {
    $paths = @(
        "C:\Program Files\Git\bin\git.exe",
        "C:\Program Files (x86)\Git\bin\git.exe",
        "git"
    )
    
    foreach ($path in $paths) {
        try {
            if ($path -eq "git") {
                $result = & git --version 2>&1
                if ($LASTEXITCODE -eq 0) {
                    return "git"
                }
            } else {
                if (Test-Path $path) {
                    return $path
                }
            }
        } catch {
            continue
        }
    }
    return $null
}

# Try to find Git
Write-Host "Looking for Git..." -ForegroundColor Yellow
$gitPath = Find-Git

if ($null -eq $gitPath) {
    Write-Host "ERROR: Git is not installed or not in PATH!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git first:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://git-scm.com/download/win" -ForegroundColor Cyan
    Write-Host "2. Install with default settings" -ForegroundColor Cyan
    Write-Host "3. RESTART your terminal" -ForegroundColor Cyan
    Write-Host "4. Run this script again" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "OR run as Administrator:" -ForegroundColor Yellow
    Write-Host "  winget install --id Git.Git -e --source winget" -ForegroundColor Cyan
    exit 1
}

Write-Host "Git found!" -ForegroundColor Green
& $gitPath --version
Write-Host ""

# Change to use the found Git
if ($gitPath -ne "git") {
    $env:Path = "$(Split-Path $gitPath);$env:Path"
}

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: Not in project root. Please run from E:\DIligent" -ForegroundColor Red
    exit 1
}

# Configure Git
Write-Host "Configuring Git..." -ForegroundColor Yellow
git config --global user.name "Harshit-raj-2305" 2>$null
git config --global user.email "harshitraj2305@users.noreply.github.com" 2>$null

# Initialize repository
Write-Host "Initializing repository..." -ForegroundColor Yellow
if (-not (Test-Path ".git")) {
    git init
}

# Add remote
Write-Host "Configuring remote..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/Harshit-raj-2305/Diligent.git

# Add files
Write-Host "Adding files..." -ForegroundColor Yellow
git add .

# Commit
Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: Diligent E-commerce app with cart functionality" 2>$null

# Set main branch
git branch -M main 2>$null

# Push
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Ready to Push!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You will be prompted for GitHub credentials." -ForegroundColor Yellow
Write-Host ""
Write-Host "Username: Your GitHub username" -ForegroundColor White
Write-Host "Password: Use a Personal Access Token" -ForegroundColor White
Write-Host ""
Write-Host "Create token at: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host "Select 'repo' scope" -ForegroundColor Cyan
Write-Host ""

$confirm = Read-Host "Ready to push? (y/n)"
if ($confirm -eq "y" -or $confirm -eq "Y") {
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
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
        Write-Host "Push failed. Please:" -ForegroundColor Red
        Write-Host "1. Create a Personal Access Token" -ForegroundColor Yellow
        Write-Host "2. Use the token as your password" -ForegroundColor Yellow
        Write-Host "3. Run: git push -u origin main" -ForegroundColor Yellow
    }
} else {
    Write-Host "Push cancelled. Run this script again when ready." -ForegroundColor Yellow
}

Write-Host ""

