# Instructions to Push to GitHub

## Quick Start (Recommended)

### Option 1: Use the Automated Script

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or use winget (requires admin): `winget install --id Git.Git -e --source winget`
   - Restart your terminal after installation

2. **Run the push script**:
   ```powershell
   .\push-to-github.ps1
   ```

3. **Follow the prompts** - the script will:
   - Check if Git is installed
   - Initialize the repository
   - Add all files
   - Commit changes
   - Push to GitHub

### Option 2: Manual Git Commands

If you prefer to run commands manually:

```powershell
# 1. Initialize Git (if not already done)
git init

# 2. Add remote repository
git remote add origin https://github.com/Harshit-raj-2305/Diligent.git

# 3. Add all files
git add .

# 4. Commit changes
git commit -m "Initial commit: Diligent E-commerce app with cart functionality"

# 5. Set main branch and push
git branch -M main
git push -u origin main
```

## Authentication

When pushing, you'll be prompted for credentials. You have two options:

### Option A: Personal Access Token (Recommended)

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (full control of private repositories)
4. Generate and copy the token
5. When prompted for password, paste the token

### Option B: SSH Key (For long-term use)

1. Generate SSH key:
   ```powershell
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. Add SSH key to GitHub:
   - Copy the public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to: https://github.com/settings/ssh/new
   - Paste the key and save

3. Change remote URL:
   ```powershell
   git remote set-url origin git@github.com:Harshit-raj-2305/Diligent.git
   ```

4. Push again:
   ```powershell
   git push -u origin main
   ```

## What Gets Pushed

The `.gitignore` file ensures that sensitive files are NOT pushed:
- ✅ Source code
- ✅ Configuration files
- ✅ Documentation
- ❌ `.env` files (contain sensitive data)
- ❌ `node_modules/` (dependencies)
- ❌ `.next/` (build files)
- ❌ Log files

## Troubleshooting

### "Git is not recognized"
- Install Git from https://git-scm.com/download/win
- Restart your terminal
- Verify with: `git --version`

### "Authentication failed"
- Use a Personal Access Token instead of password
- Or set up SSH keys

### "Repository not found"
- Check that the repository exists at: https://github.com/Harshit-raj-2305/Diligent
- Verify you have push permissions

### "Permission denied"
- Make sure you're authenticated with GitHub
- Check repository permissions
- Try using a Personal Access Token

## After Pushing

Once pushed, you can:
- View your code at: https://github.com/Harshit-raj-2305/Diligent
- Clone it elsewhere: `git clone https://github.com/Harshit-raj-2305/Diligent.git`
- Make changes and push: `git add . && git commit -m "message" && git push`

## Next Steps

1. Set up GitHub Actions for CI/CD (if not already configured)
2. Add a license file
3. Update repository description and topics
4. Add collaborators if needed
5. Set up branch protection rules

