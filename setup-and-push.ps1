# Comprehensive script to setup Git and push to GitHub
# Run this script as Administrator for automatic Git installation

param(
    [switch]$SkipGitInstall = $false
)

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Diligent - GitHub Push Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if Git is installed
function Test-GitInstalled {
    try {
        $null = git --version 2>&1
        return $true
    } catch {
        return $false
    }
}

# Function to install Git
function Install-Git {
    Write-Host "Git is not installed. Attempting to install..." -ForegroundColor Yellow
    
    # Try winget first
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        Write-Host "Installing Git using winget..." -ForegroundColor Cyan
        try {
            winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --silent
            Write-Host "Git installation initiated. Please wait..." -ForegroundColor Yellow
            Start-Sleep -Seconds 10
            
            # Refresh PATH
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
            
            # Check if installation was successful
            if (Test-GitInstalled) {
                Write-Host "Git installed successfully!" -ForegroundColor Green
                return $true
            } else {
                Write-Host "Git installation may require a terminal restart." -ForegroundColor Yellow
                return $false
            }
        } catch {
            Write-Host "Automatic installation failed. Please install Git manually." -ForegroundColor Red
            return $false
        }
    } else {
        Write-Host "winget is not available. Please install Git manually." -ForegroundColor Red
        Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Yellow
        return $false
    }
}

# Check if Git is installed
if (-not (Test-GitInstalled)) {
    if (-not $SkipGitInstall) {
        $install = Read-Host "Git is not installed. Do you want to install it now? (y/n)"
        if ($install -eq "y" -or $install -eq "Y") {
            $installed = Install-Git
            if (-not $installed) {
                Write-Host ""
                Write-Host "Please install Git manually and restart this script." -ForegroundColor Yellow
                Write-Host "Download from: https://git-scm.com/download/win" -ForegroundColor Cyan
                Write-Host "Or run: winget install --id Git.Git -e --source winget" -ForegroundColor Cyan
                exit 1
            }
        } else {
            Write-Host "Git is required to push to GitHub. Exiting." -ForegroundColor Red
            exit 1
        }
    } else {
        Write-Host "Git is not installed. Please install it first." -ForegroundColor Red
        exit 1
    }
}

# Verify Git is working
Write-Host ""
Write-Host "Git version:" -ForegroundColor Cyan
git --version
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: Not in project root directory. Please run this script from E:\DIligent" -ForegroundColor Red
    exit 1
}

# Configure Git user (if not already configured)
Write-Host "Checking Git configuration..." -ForegroundColor Cyan
$gitUser = git config --global user.name 2>$null
$gitEmail = git config --global user.email 2>$null

if (-not $gitUser -or -not $gitEmail) {
    Write-Host "Git user not configured. Please enter your details:" -ForegroundColor Yellow
    $userName = Read-Host "Enter your name"
    $userEmail = Read-Host "Enter your email"
    git config --global user.name $userName
    git config --global user.email $userEmail
    Write-Host "Git configured successfully!" -ForegroundColor Green
} else {
    Write-Host "Git is already configured for: $gitUser <$gitEmail>" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setting up Git repository" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Initialize Git repository
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "Repository initialized." -ForegroundColor Green
} else {
    Write-Host "Git repository already initialized." -ForegroundColor Yellow
}

# Check/Add remote
Write-Host ""
Write-Host "Configuring remote repository..." -ForegroundColor Yellow
$remoteUrl = git remote get-url origin 2>$null

if ($LASTEXITCODE -ne 0) {
    Write-Host "Adding remote: https://github.com/Harshit-raj-2305/Diligent.git" -ForegroundColor Yellow
    git remote add origin https://github.com/Harshit-raj-2305/Diligent.git
    Write-Host "Remote added successfully!" -ForegroundColor Green
} else {
    Write-Host "Remote already exists: $remoteUrl" -ForegroundColor Yellow
    $update = Read-Host "Update remote URL? (y/n)"
    if ($update -eq "y" -or $update -eq "Y") {
        git remote set-url origin https://github.com/Harshit-raj-2305/Diligent.git
        Write-Host "Remote URL updated." -ForegroundColor Green
    }
}

# Add all files
Write-Host ""
Write-Host "Adding files to Git..." -ForegroundColor Yellow
git add .
Write-Host "Files added to staging area." -ForegroundColor Green

# Check if there are changes to commit
Write-Host ""
Write-Host "Checking for changes..." -ForegroundColor Yellow
$status = git status --porcelain

if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No changes to commit." -ForegroundColor Yellow
    
    # Check if we need to push
    $branch = git branch --show-current 2>$null
    if ($null -eq $branch) {
        git checkout -b main 2>$null
        $branch = "main"
    }
    
    Write-Host "Checking if push is needed..." -ForegroundColor Yellow
    git fetch origin 2>&1 | Out-Null
    
} else {
    Write-Host "Changes detected. Committing..." -ForegroundColor Yellow
    
    # Determine commit message
    $commitCount = git rev-list --count HEAD 2>$null
    if ($LASTEXITCODE -ne 0 -or [int]$commitCount -eq 0) {
        $commitMessage = "Initial commit: Diligent E-commerce app with cart functionality"
    } else {
        $commitMessage = Read-Host "Enter commit message (or press Enter for default)"
        if ([string]::IsNullOrWhiteSpace($commitMessage)) {
            $commitMessage = "Update: Diligent E-commerce app improvements"
        }
    }
    
    git commit -m $commitMessage
    Write-Host "Changes committed successfully!" -ForegroundColor Green
}

# Ensure we're on main branch
Write-Host ""
Write-Host "Setting up main branch..." -ForegroundColor Yellow
$currentBranch = git branch --show-current 2>$null
if ($null -eq $currentBranch) {
    git checkout -b main
} else {
    git branch -M main 2>$null
}
Write-Host "On main branch." -ForegroundColor Green

# Push to GitHub
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Pushing to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "NOTE: You will be prompted for GitHub credentials." -ForegroundColor Yellow
Write-Host "Username: Your GitHub username" -ForegroundColor Yellow
Write-Host "Password: Use a Personal Access Token (not your password)" -ForegroundColor Yellow
Write-Host ""
Write-Host "To create a token: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host "Select 'repo' scope when creating the token." -ForegroundColor Cyan
Write-Host ""

$push = Read-Host "Ready to push to GitHub? (y/n)"
if ($push -eq "y" -or $push -eq "Y") {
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
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Red
        Write-Host "  PUSH FAILED" -ForegroundColor Red
        Write-Host "========================================" -ForegroundColor Red
        Write-Host ""
        Write-Host "Possible issues:" -ForegroundColor Yellow
        Write-Host "1. Authentication failed - use a Personal Access Token" -ForegroundColor Yellow
        Write-Host "2. Repository permissions - verify you have push access" -ForegroundColor Yellow
        Write-Host "3. Network issues - check your internet connection" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "To create a Personal Access Token:" -ForegroundColor Cyan
        Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor Cyan
        Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor Cyan
        Write-Host "3. Select 'repo' scope" -ForegroundColor Cyan
        Write-Host "4. Generate and copy the token" -ForegroundColor Cyan
        Write-Host "5. Use the token as your password when prompted" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Then run this script again or manually run: git push -u origin main" -ForegroundColor Yellow
    }
} else {
    Write-Host ""
    Write-Host "Push cancelled. You can push manually later using:" -ForegroundColor Yellow
    Write-Host "  git push -u origin main" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Script completed." -ForegroundColor Cyan

