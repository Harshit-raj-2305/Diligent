# Quick Guide: Install Git and Push to GitHub

## ⚡ Quick Method (5 minutes)

### Step 1: Install Git

**Option A: Using winget (Fastest)**
1. Open PowerShell **as Administrator**
2. Run: `winget install --id Git.Git -e --source winget`
3. Wait for installation to complete
4. **Close and reopen your terminal**

**Option B: Manual Download**
1. Go to: https://git-scm.com/download/win
2. Download and run the installer
3. Use default settings (click Next through all steps)
4. **Restart your terminal after installation**

### Step 2: Verify Git Installation

Open a new terminal and run:
```powershell
git --version
```

You should see something like: `git version 2.x.x`

### Step 3: Push to GitHub

**Easy Method - Run the batch file:**
```powershell
.\QUICK_PUSH.bat
```

**Or run the PowerShell script:**
```powershell
.\setup-and-push.ps1
```

**Or manual commands:**
```powershell
# Initialize repository
git init

# Add remote
git remote add origin https://github.com/Harshit-raj-2305/Diligent.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: Diligent E-commerce app"

# Push
git branch -M main
git push -u origin main
```

### Step 4: Authenticate

When prompted for credentials:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your GitHub password)

**To create a token:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name it: "Diligent Push"
4. Select scope: **`repo`** (full control)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again)
7. Use this token as your password when pushing

## 🎯 That's It!

After pushing, your code will be at:
**https://github.com/Harshit-raj-2305/Diligent**

## 🔄 Future Updates

To push changes in the future:
```powershell
git add .
git commit -m "Your message"
git push
```

## ❓ Troubleshooting

### "Git is not recognized"
- Make sure you **restarted your terminal** after installing Git
- Try: `refreshenv` (if using Chocolatey)
- Or manually add Git to PATH: `C:\Program Files\Git\bin`

### "Authentication failed"
- Make sure you're using a **Personal Access Token**, not your password
- Token must have `repo` scope
- Check that the token hasn't expired

### "Permission denied"
- Verify you have push access to the repository
- Check that the repository exists: https://github.com/Harshit-raj-2305/Diligent
- Make sure you're using the correct GitHub account

### "Repository not found"
- Verify the repository URL is correct
- Check that the repository exists on GitHub
- Make sure you're logged into the correct GitHub account

## 📝 Alternative: GitHub Desktop

If you prefer a graphical interface:

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select the `E:\DIligent` folder
5. Click "Publish repository" → Select "Harshit-raj-2305/Diligent"
6. Click "Publish repository"

## 🚀 Need Help?

If you encounter any issues:
1. Make sure Git is installed: `git --version`
2. Check your GitHub credentials
3. Verify repository permissions
4. Check your internet connection

---

**Ready to push?** Run `.\QUICK_PUSH.bat` after installing Git!

