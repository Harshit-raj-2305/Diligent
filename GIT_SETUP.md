# Git Setup and Push Instructions

## Step 1: Install Git

If Git is not installed on your system, download and install it from:
https://git-scm.com/download/win

After installation, restart your terminal/PowerShell.

## Step 2: Configure Git (if not already done)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Initialize Git Repository

```bash
# Navigate to project directory
cd E:\DIligent

# Initialize git repository
git init

# Add remote repository
git remote add origin https://github.com/Harshit-raj-2305/Diligent.git
```

## Step 4: Add and Commit Files

```bash
# Add all files (excluding .gitignore patterns)
git add .

# Commit changes
git commit -m "Initial commit: Diligent E-commerce app with cart functionality"
```

## Step 5: Push to GitHub

```bash
# Push to main branch
git branch -M main
git push -u origin main
```

If you encounter authentication issues, you may need to:

### Option A: Use GitHub Personal Access Token
1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate a new token with `repo` permissions
3. Use the token as password when pushing

### Option B: Use GitHub CLI
```bash
# Install GitHub CLI from https://cli.github.com/
gh auth login
git push -u origin main
```

### Option C: Use SSH (Recommended for long-term)
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
2. Add SSH key to GitHub: Settings → SSH and GPG keys → New SSH key
3. Change remote URL: `git remote set-url origin git@github.com:Harshit-raj-2305/Diligent.git`
4. Push: `git push -u origin main`

## Important Notes

- The `.gitignore` file has been created to exclude:
  - `node_modules/`
  - `.env` files (sensitive data)
  - `.next/` build files
  - Log files
  - IDE settings

- **Never commit `.env` files** - they contain sensitive information like MongoDB connection strings and JWT secrets

- If you need to update the repository later:
  ```bash
  git add .
  git commit -m "Your commit message"
  git push
  ```

