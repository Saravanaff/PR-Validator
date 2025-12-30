# Setup Guide for Automatic PR Validation

This guide explains how to set up automatic Pull Request validation that **rejects PRs with invalid commits**.

## 🎯 What This Does

- ✅ Automatically validates **all commits** in every Pull Request
- ❌ **Blocks merging** if any commit has an invalid message
- 💬 Posts a **comment on the PR** with validation results
- 🚫 **Prevents bad commits** from entering your main branch

## 📋 Prerequisites

- GitHub repository
- GitHub Actions enabled (free for public repos)

## 🚀 Setup Steps

### 1. Push the Workflow Files

The workflow files are already created in `.github/workflows/`:
- `validate-commits.yml` - Validates commits and blocks PR if invalid
- `pr-comment.yml` - Posts validation results as PR comment

Push these to your repository:

```bash
git add .github/workflows/
git commit -m "ci: add commit message validation workflows"
git push
```

### 2. Enable Branch Protection (IMPORTANT!)

To **prevent merging** PRs with invalid commits:

1. Go to your GitHub repository
2. Click **Settings** → **Branches**
3. Click **Add rule** (or edit existing rule for `main`)
4. Configure:
   - Branch name pattern: `main` (or your default branch)
   - ✅ Check **Require status checks to pass before merging**
   - ✅ Search and select: **validate-commits**
   - ✅ Check **Require branches to be up to date before merging**
   - ✅ (Optional) Check **Require pull request reviews before merging**
5. Click **Create** or **Save changes**

### 3. Test It!

Create a test branch with invalid commits:

```bash
# Create test branch
git checkout -b test-invalid-commits

# Make an invalid commit
git commit --allow-empty -m "bad commit message"

# Push and create PR
git push origin test-invalid-commits
```

Then create a Pull Request on GitHub. You should see:
- ❌ **Status check fails**
- 💬 **Bot comment** explaining what's wrong
- 🚫 **Merge button is blocked**

## 🎨 What It Looks Like

### When Commits Are Invalid ❌

**PR Status:**
```
❌ validate-commits — Failed
Some checks were not successful
```

**Bot Comment:**
```
🔍 Commit Message Validation Report

❌ abc1234 - bad commit message
```
Commit message must follow conventional format: type(scope): subject
```

Summary: 0 valid, 1 invalid

⚠️ Action Required
Please fix the invalid commit messages using:
git rebase -i HEAD~1
```

**Merge Button:** 🚫 Disabled

### When Commits Are Valid ✅

**PR Status:**
```
✅ validate-commits — Passed
All checks have passed
```

**Bot Comment:**
```
🔍 Commit Message Validation Report

✅ abc1234 - feat(auth): add login functionality
✅ def5678 - fix(api): resolve timeout issue

Summary: 2 valid, 0 invalid

✅ All commits are valid!
```

**Merge Button:** ✅ Enabled

## 🔧 Configuration

### Customize Validation Rules

Edit `.commitcheckerrc` to change validation rules:

```json
{
  "types": ["feat", "fix", "docs", "style", "refactor", "test", "chore"],
  "maxSubjectLength": 72,
  "requireIssueReference": false,
  "requireScope": false
}
```

### Customize Workflow Triggers

Edit `.github/workflows/validate-commits.yml`:

```yaml
on:
  pull_request:
    types: [opened, synchronize, reopened]
    branches:
      - main
      - develop  # Add more branches
```

## 🛡️ Complete Protection Strategy

For maximum protection, use all layers:

1. **commit-msg hook** (local) - Prevents bad commits
   ```bash
   npm run install-hook
   ```

2. **pre-push hook** (local) - Catches before pushing
   
3. **GitHub Actions** (server) - Validates PRs ← **YOU ARE HERE**

4. **Branch Protection** (server) - Blocks merging ← **YOU ARE HERE**

## 🔍 Troubleshooting

### Workflow not running?
- Check that `.github/workflows/` is in your repository root
- Verify GitHub Actions is enabled in Settings → Actions

### Merge button not blocked?
- Ensure branch protection is enabled
- Verify "validate-commits" is selected as required status check

### Bot not commenting?
- Check workflow permissions in Settings → Actions → General
- Ensure "Read and write permissions" is enabled

## 📚 Learn More

- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Branch Protection Rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## ✅ Success!

Once set up, **no invalid commits can be merged** into your protected branches! 🎉
