# PowerShell script to push project to GitHub
# Make sure Git is installed before running this script

Write-Host "=== Diligent E-commerce - GitHub Push Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "Git found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Git is not installed!" -ForegroundColor Red
    Write-Host "Please install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "Or run: winget install --id Git.Git -e --source winget" -ForegroundColor Yellow
    exit 1
}

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: package.json not found. Please run this script from the project root directory." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Step 1: Initializing Git repository..." -ForegroundColor Cyan

# Initialize git if not already initialized
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Git repository initialized." -ForegroundColor Green
} else {
    Write-Host "Git repository already initialized." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Step 2: Checking remote repository..." -ForegroundColor Cyan

# Check if remote exists
$remoteExists = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Adding remote repository..." -ForegroundColor Yellow
    git remote add origin https://github.com/Harshit-raj-2305/Diligent.git
    Write-Host "Remote repository added." -ForegroundColor Green
} else {
    Write-Host "Remote repository already exists: $remoteExists" -ForegroundColor Yellow
    $update = Read-Host "Do you want to update the remote URL? (y/n)"
    if ($update -eq "y" -or $update -eq "Y") {
        git remote set-url origin https://github.com/Harshit-raj-2305/Diligent.git
        Write-Host "Remote URL updated." -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "Step 3: Adding files to Git..." -ForegroundColor Cyan

# Add all files
git add .
Write-Host "Files added to staging area." -ForegroundColor Green

Write-Host ""
Write-Host "Step 4: Checking for changes to commit..." -ForegroundColor Cyan

# Check if there are changes to commit
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No changes to commit. Repository is up to date." -ForegroundColor Yellow
    
    # Check if we need to push
    $branch = git branch --show-current
    if ($null -eq $branch) {
        Write-Host "Creating main branch..." -ForegroundColor Yellow
        git branch -M main
        $branch = "main"
    }
    
    $remoteBranch = git ls-remote --heads origin $branch 2>$null
    if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($remoteBranch)) {
        Write-Host "Remote branch exists. Checking if local is ahead..." -ForegroundColor Yellow
        git fetch origin
        $localCommit = git rev-parse $branch
        $remoteCommit = git rev-parse "origin/$branch"
        if ($localCommit -eq $remoteCommit) {
            Write-Host "Local and remote are in sync. Nothing to push." -ForegroundColor Green
            exit 0
        }
    }
} else {
    Write-Host "Changes detected. Committing..." -ForegroundColor Yellow
    
    # Commit changes
    $commitMessage = "Initial commit: Diligent E-commerce app with cart functionality"
    if (Test-Path ".git") {
        $firstCommit = git rev-list --count HEAD 2>$null
        if ($LASTEXITCODE -ne 0 -or [int]$firstCommit -eq 0) {
            $commitMessage = "Initial commit: Diligent E-commerce app with cart functionality"
        } else {
            $commitMessage = Read-Host "Enter commit message (or press Enter for default)"
            if ([string]::IsNullOrWhiteSpace($commitMessage)) {
                $commitMessage = "Update: Diligent E-commerce app"
            }
        }
    }
    
    git commit -m $commitMessage
    Write-Host "Changes committed." -ForegroundColor Green
}

Write-Host ""
Write-Host "Step 5: Setting up main branch..." -ForegroundColor Cyan

# Ensure we're on main branch
$currentBranch = git branch --show-current
if ($null -eq $currentBranch) {
    git checkout -b main
} else {
    git branch -M main
}
Write-Host "On main branch." -ForegroundColor Green

Write-Host ""
Write-Host "Step 6: Pushing to GitHub..." -ForegroundColor Cyan
Write-Host "NOTE: You may be prompted for GitHub credentials." -ForegroundColor Yellow
Write-Host ""

# Push to GitHub
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "=== SUCCESS! ===" -ForegroundColor Green
    Write-Host "Your code has been pushed to: https://github.com/Harshit-raj-2305/Diligent.git" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "=== PUSH FAILED ===" -ForegroundColor Red
    Write-Host "Possible reasons:" -ForegroundColor Yellow
    Write-Host "1. Authentication failed - you may need to use a Personal Access Token" -ForegroundColor Yellow
    Write-Host "2. Network issues" -ForegroundColor Yellow
    Write-Host "3. Repository permissions" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To use a Personal Access Token:" -ForegroundColor Cyan
    Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor Cyan
    Write-Host "2. Generate a new token with 'repo' permissions" -ForegroundColor Cyan
    Write-Host "3. Use the token as your password when prompted" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Or use SSH:" -ForegroundColor Cyan
    Write-Host "1. Set up SSH key: https://docs.github.com/en/authentication/connecting-to-github-with-ssh" -ForegroundColor Cyan
    Write-Host "2. Change remote: git remote set-url origin git@github.com:Harshit-raj-2305/Diligent.git" -ForegroundColor Cyan
    Write-Host "3. Run this script again" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Script completed." -ForegroundColor Cyan

