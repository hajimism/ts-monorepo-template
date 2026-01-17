---
description: Create a pull request using gh CLI
argument-hint: [base-branch]
allowed-tools: Bash(git:*), Bash(gh:*)
---

Create a pull request for the current branch.

## Arguments
- `$ARGUMENTS`: Base branch (default: `main`)

## PR Title
Use the same format as commit messages:
```
<type>(<scope>): <subject>
```

If multiple commits, summarize the overall change.

## PR Body
`.github/PULL_REQUEST_TEMPLATE.md` のテンプレートを使用。
コミット内容に基づいて各セクションを日本語で記入する。

## Process
1. Ensure all changes are committed and pushed
2. Run `git log origin/main..HEAD --oneline` to see commits
3. Generate title and body from commits
4. Create PR: `gh pr create --base <base-branch> --title "<title>" --body "<body>"`
5. Report the PR URL to user

