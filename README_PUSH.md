# 🚀 Quick Push Guide

## Install Git and Push in 3 Steps

### Step 1: Install Git (Requires Admin)

**Right-click PowerShell and "Run as Administrator", then run:**
```powershell
winget install --id Git.Git -e --source winget
```

**OR download manually:**
- Go to: https://git-scm.com/download/win
- Install with default settings
- **RESTART your terminal after installation**

### Step 2: Run Push Script

After Git is installed, run:
```powershell
.\PUSH_NOW.ps1
```

### Step 3: Authenticate

When prompted:
- **Username:** Your GitHub username  
- **Password:** Create a token at https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Select `repo` scope
  - Copy token and use as password

## ✅ Done!

Your code will be at: https://github.com/Harshit-raj-2305/Diligent

---

## Alternative: Automated Script

Run `DO_THIS_NOW.bat` - it will attempt to install Git and push automatically (requires admin approval).

---

**All 82 files are ready to push!**

