# Implementation Checklist

Follow these steps to implement automatic PR validation:

## ✅ Step 1: Commit and Push to GitHub

```bash
# Add all files
git add .

# Commit with valid message
git commit -m "feat(ci): add automatic PR commit validation"

# Push to GitHub
git push origin main
```

## ✅ Step 2: Enable Branch Protection on GitHub

1. Go to your GitHub repository
2. Click **Settings** (top right)
3. Click **Branches** (left sidebar)
4. Under "Branch protection rules", click **Add rule**
5. Configure:
   - **Branch name pattern:** `main`
   - ✅ Check **Require status checks to pass before merging**
   - ✅ Check **Require branches to be up to date before merging**
   - In the search box, type: `validate-commits`
   - ✅ Select **validate-commits** from the list
   - (Optional) ✅ Check **Require pull request reviews before merging**
6. Click **Create** or **Save changes**

## ✅ Step 3: Test with a Pull Request

### Create a test branch with invalid commit:

```bash
# Create and switch to test branch
git checkout -b test-invalid-commit

# Make an invalid commit
git commit --allow-empty -m "bad commit message"

# Push to GitHub
git push origin test-invalid-commit
```

### On GitHub:
1. Go to your repository
2. Click **Pull requests** → **New pull request**
3. Select: `base: main` ← `compare: test-invalid-commit`
4. Click **Create pull request**

### Expected Result:
- ❌ Status check **validate-commits** will fail
- 💬 Bot will comment with validation errors
- 🚫 Merge button will be **blocked**

## ✅ Step 4: Test with Valid Commit

### Create another test branch with valid commit:

```bash
# Create new branch from main
git checkout main
git checkout -b test-valid-commit

# Make a valid commit
git commit --allow-empty -m "feat(test): verify commit validation works"

# Push to GitHub
git push origin test-valid-commit
```

### Create PR on GitHub

### Expected Result:
- ✅ Status check **validate-commits** will pass
- 💬 Bot will comment: "All commits are valid!"
- ✅ Merge button will be **enabled**

## ✅ Step 5: Share with Your Team

Send this to your teammates:

```markdown
## Setup Instructions for Team Members

After cloning the repository:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Install the commit hook (REQUIRED):
   ```bash
   npm run install-hook
   ```

This will prevent you from making invalid commits locally!
```

## 🎉 Done!

Your repository now has:
- ✅ Automatic PR validation
- ✅ Invalid commits are blocked from merging
- ✅ Clear error messages for developers
- ✅ Bot comments on PRs with validation results

## 📚 Next Steps

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed configuration
- Read [SERVER_SETUP.md](SERVER_SETUP.md) for self-hosted Git servers
- Customize `.commitcheckerrc` for your team's needs
