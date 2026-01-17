---
description: Push commits to remote
allowed-tools: Bash(git:*), Bash(bun:*)
---

Push current branch to remote origin.

## Process
1. Run `git status` to confirm all changes are committed
2. Run `git push origin HEAD`
3. If branch is new, use `git push -u origin HEAD`

## If push fails
- If rejected due to remote changes: `git pull --rebase origin HEAD` then push again
- Report any other errors to user

