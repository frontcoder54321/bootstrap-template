# 🛡️ Git Safety Guide - Prevention for Future

## ✅ What We Fixed

1. **Deleted old `master` branch** → Was pulling files back to 2-week-old version
2. **Set `main` as default branch** → Prevents confusion between branches
3. **Configured safe pull defaults** → `pull.rebase=false` (merge instead of rebase)
4. **Cleaned up git references** → Removed stale remote tracking branches
5. **Recovered all your files** → From lint-staged stashes (thanks, Husky!)

---

## 🚨 What Went Wrong

**Timeline of the incident:**
```
1. You made new files and edits locally (commit 6babe81)
2. Ran: git pull --rebase origin main  ← DANGEROUS!
3. Git tried to rebase unpushed commits
4. Rebase failed/aborted, reset HEAD
5. Local files appeared deleted
6. Only recovered because lint-staged auto-stashed your work
```

---

## 📋 Safe Git Workflow (Going Forward)

### ✅ DO THIS (Safe)

```bash
# 1. Check what's unpushed
git status
git log origin/main..HEAD  # See commits not on GitHub

# 2. Push BEFORE pulling
git push origin main

# 3. Then pull safely
git pull origin main

# 4. Repeat for all work
```

### ❌ DON'T DO THIS (Dangerous)

```bash
# ❌ Never use --rebase with unpushed commits
git pull --rebase origin main

# ❌ Never force-push unless you're ABSOLUTELY sure
git push origin main --force

# ❌ Don't reset HEAD when you're not sure what it does
git reset --hard HEAD~5

# ❌ Never checkout unknown branches
git checkout origin/master  # Could lose current branch pointer
```

---

## 🔒 Your Current Safe Configuration

| Setting | Value | Why |
|---------|-------|-----|
| `pull.rebase` | `false` | Merge pulls = safer (creates merge commits) |
| `main` | default branch | All PRs and clones start from `main` |
| Branches on GitHub | Only `main` | No confusing old `master` branch |
| Husky pre-commit | Active | Lint-staged auto-stashes as backup |

---

## 📦 How Husky Saved You

Your `.husky/pre-commit` hook runs `lint-staged` which:
1. **Stages files** for commit
2. **Auto-stashes pending changes** as backup
3. **Creates entries** in `git stash list`

This is why we recovered everything from `stash@{0}`, `stash@{1}`, `stash@{2}`.

---

## 🚀 Safe Daily Workflow

### Before Starting Work
```bash
cd your-project
git status                    # Check you're on 'main'
git fetch origin              # Get latest info from GitHub
git pull origin main          # Merge any remote changes
```

### During Work
```bash
# Edit files...
git add .                     # Stage changes
git commit -m "Clear message" # Commit locally
# Husky runs linters and auto-stashes if needed
```

### Before End of Day (Push)
```bash
git log origin/main..HEAD     # Verify your commits exist locally
git push origin main          # Push to GitHub
git log --oneline -5          # Verify push succeeded
```

---

## 🚨 Emergency Recovery Commands

**If you ever lose files again:**

```bash
# 1. Check git stash
git stash list
git stash show stash@{0}      # See what's in the stash
git stash apply stash@{0}    # Restore it

# 2. Check git reflog
git reflog
git reset --hard SHA          # Reset to a specific commit

# 3. Check for dangling commits
git fsck --lost-found
git show SHA                  # Inspect the commit
```

---

## 🔍 Verify Safety Regularly

```bash
# Check your branch health
git branch -avv              # See branch tracking status
git remote -v                # Verify correct GitHub URL
git config pull.rebase       # Should be 'false'
git log --oneline -10        # Recent history

# Check for issues
git status                   # Should be "clean"
git diff                     # Should be empty
```

---

## ✨ Best Practices Going Forward

### Commit Frequency
- **Commit often** (every 30 min of work)
- **Push daily** (end of work day)
- Never keep work only on local machine

### Branch Strategy
- Always work on `main` (for this simple project)
- Create feature branches only for experimental work:
  ```bash
  git checkout -b feature/my-feature
  git push origin feature/my-feature
  ```

### Message Clarity
```bash
# Good commit messages
git commit -m "Add case study images and update styling"
git commit -m "Fix navbar accessibility issues"

# Bad commit messages
git commit -m "fix"
git commit -m "asdf"
```

### Pre-Push Checklist
- [ ] `git status` shows "clean"
- [ ] `git log origin/main..HEAD` shows your commits
- [ ] No uncommitted changes: `git diff --staged`
- [ ] Latest from GitHub: `git fetch origin`
- [ ] Ready to push: `git push origin main`

---

## 📞 If Something Goes Wrong Again

1. **STOP** - Don't do anything else
2. **Check** - `git reflog` and `git stash list`
3. **Save** - Copy any visible files to backup
4. **Recover** - `git stash apply` or `git reset --hard SHA`
5. **Verify** - Check `git log` and `git status`
6. **Push** - Only after confirming files are correct

---

## 🎯 Bottom Line

**Your files are now safe because:**
- ✅ No duplicate branches to confuse git
- ✅ Pull defaults to safe merge (not rebase)
- ✅ All work is on main branch
- ✅ Husky/lint-staged auto-backups your work
- ✅ Push to GitHub frequently = multiple backups

**Going forward:**
1. Push before pulling
2. Never use `--rebase` with unpushed work
3. Check `git status` before any dangerous operations
4. Push daily to GitHub

You're now protected! 🛡️
