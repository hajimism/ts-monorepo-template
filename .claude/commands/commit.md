---
description: Create atomic commits with meaningful messages
allowed-tools: Bash(git:*), Bash(bun:*)
---

Create git commits following these rules:


## Commit Granularity
- One commit per logical change (feature, fix, refactor, etc.)
- If changes span multiple concerns, split into separate commits
- Related file changes should be in the same commit

## Commit Message Format
Use Conventional Commits:
```
<type>(<scope>): <subject>

<body>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `docs`: Documentation only
- `style`: Formatting, no code change
- `test`: Adding or updating tests
- `chore`: Build process, dependencies, configs

### Scope
Use package name: `api`, `front`, `shared`, or `root` for monorepo root

### Subject
- Imperative mood ("add" not "added")
- No period at end
- Max 50 chars

### Body (optional)
- Explain what and why, not how
- Wrap at 72 chars

## Process
1. Run `git status` to see changes
2. Group related changes
3. Stage files for each logical unit: `git add <files>`
4. Commit with proper message
5. Repeat until all changes are committed

