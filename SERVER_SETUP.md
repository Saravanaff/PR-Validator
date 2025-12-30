# Server-Side Git Hook Setup Guide

This guide explains how to set up **server-side validation** on your Git server to reject pushes with invalid commits.

## 🎯 What is a Server-Side Hook?

Server-side hooks run on the **Git server** (not the developer's machine) and can **reject pushes** before they reach the repository.

### Types of Server-Side Hooks:

1. **pre-receive** - Runs before any refs are updated (RECOMMENDED)
2. **update** - Runs once per branch being updated
3. **post-receive** - Runs after push is accepted (can't reject)

We use **pre-receive** because it can reject the entire push.

---

## 🏗️ Setup Options

### Option 1: GitHub Actions (Cloud-Based) ⭐ EASIEST

**Already included in this project!**

- ✅ No server setup needed
- ✅ Works with GitHub, GitLab, Bitbucket
- ✅ Free for public repos
- ✅ Validates PRs automatically

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for instructions.

---

### Option 2: Self-Hosted Git Server (Advanced)

For organizations running their own Git server.

#### Prerequisites:
- Git server (bare repository)
- Node.js installed on server
- SSH access to server

#### Installation Steps:

**1. Install commit-checker on the server:**

```bash
# SSH into your Git server
ssh git@your-server.com

# Clone commit-checker to a shared location
cd /opt
sudo git clone <your-repo-url> commit-checker
cd commit-checker
sudo npm install
sudo npm run build
```

**2. Install the pre-receive hook:**

```bash
# Navigate to your bare repository
cd /path/to/your-repo.git

# Copy the pre-receive hook
sudo cp /opt/commit-checker/hooks/pre-receive hooks/pre-receive

# Make it executable
sudo chmod +x hooks/pre-receive

# Edit the hook to set the correct path
sudo nano hooks/pre-receive
# Change CHECKER_PATH to: /opt/commit-checker
```

**3. Test the hook:**

```bash
# From a developer's machine
git clone git@your-server.com:repo.git
cd repo

# Try pushing an invalid commit
git commit --allow-empty -m "bad message"
git push

# Should see:
# ❌ PUSH REJECTED!
# Commit abc1234 has an invalid message.
```

---

### Option 3: GitLab CI/CD

**Create `.gitlab-ci.yml`:**

```yaml
stages:
  - validate

validate-commits:
  stage: validate
  image: node:20
  before_script:
    - cd commit-checker
    - npm install
    - npm run build
  script:
    - |
      if [ -n "$CI_MERGE_REQUEST_DIFF_BASE_SHA" ]; then
        BASE=$CI_MERGE_REQUEST_DIFF_BASE_SHA
        HEAD=$CI_COMMIT_SHA
        
        for commit in $(git rev-list $BASE..$HEAD); do
          message=$(git log -1 --pretty=%B $commit)
          echo "Validating: $(git log -1 --pretty=%h $commit)"
          echo "$message" | npm run check || exit 1
        done
      fi
  only:
    - merge_requests
```

**Enable in GitLab:**
1. Settings → Repository → Protected Branches
2. Require "validate-commits" pipeline to pass

---

### Option 4: Bitbucket Pipelines

**Create `bitbucket-pipelines.yml`:**

```yaml
pipelines:
  pull-requests:
    '**':
      - step:
          name: Validate Commits
          image: node:20
          script:
            - cd commit-checker
            - npm install
            - npm run build
            - |
              for commit in $(git rev-list origin/$BITBUCKET_PR_DESTINATION_BRANCH..HEAD); do
                message=$(git log -1 --pretty=%B $commit)
                echo "$message" | npm run check || exit 1
              done
```

---

## 🔒 How Server-Side Hooks Work

### Pre-Receive Hook Flow:

```
Developer → git push → Git Server
                          ↓
                    Pre-receive hook runs
                          ↓
                    Validates commits
                          ↓
              ✅ Valid → Accept push
              ❌ Invalid → Reject push
                          ↓
              Developer sees error
```

### What Developers See:

**Valid push:**
```bash
$ git push
🔍 Validating commits on server...
Checking commit: abc1234
✅ All commits valid. Push accepted.
```

**Invalid push:**
```bash
$ git push
🔍 Validating commits on server...
Checking commit: abc1234

Commit Message Validation
──────────────────────────────────────────────────
✗ Commit message is invalid!

Errors:
  • Commit message must follow conventional format

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
❌ PUSH REJECTED!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

error: failed to push some refs
```

---

## 🎯 Which Option Should You Use?

| Scenario | Recommended Solution |
|----------|---------------------|
| Using GitHub | ✅ GitHub Actions (already included) |
| Using GitLab | ✅ GitLab CI/CD |
| Using Bitbucket | ✅ Bitbucket Pipelines |
| Self-hosted Git server | ⚙️ Pre-receive hook |
| Maximum security | 🔒 Pre-receive hook + CI/CD |

---

## 🛡️ Best Practice: Multiple Layers

Use **both** client-side and server-side validation:

1. **Client-side** (commit-msg hook)
   - Fast feedback
   - Prevents mistakes early
   - `npm run install-hook`

2. **Server-side** (pre-receive or CI/CD)
   - Enforces rules
   - Can't be bypassed
   - Protects the repository

---

## 🔧 Troubleshooting

### Hook not running?
```bash
# Check if hook is executable
ls -l /path/to/repo.git/hooks/pre-receive
# Should show: -rwxr-xr-x

# Make executable if needed
chmod +x /path/to/repo.git/hooks/pre-receive
```

### Node.js not found?
```bash
# Add Node.js to PATH in hook
export PATH="/usr/local/bin:$PATH"
```

### Permission denied?
```bash
# Ensure git user can execute
sudo chown git:git /path/to/repo.git/hooks/pre-receive
```

---

## 📚 Learn More

- [Git Hooks Documentation](https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks)
- [GitHub Actions](https://docs.github.com/en/actions)
- [GitLab CI/CD](https://docs.gitlab.com/ee/ci/)
- [Bitbucket Pipelines](https://support.atlassian.com/bitbucket-cloud/docs/get-started-with-bitbucket-pipelines/)
