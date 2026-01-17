---
description: Create a branch from natural language input
argument-hint: <what you want to do>
allowed-tools: Bash(git:*)
---

Create a branch from natural language description.

## Arguments
- `$ARGUMENTS`: What you want to do (any language)

## Process
1. Detect intent → choose prefix:
   - new feature → `feat/`
   - bug fix → `fix/`
   - refactor → `refactor/`
   - config/deps → `chore/`
   - docs → `docs/`
   - tests → `test/`

2. Convert description to english kebab-case

3. Run `git checkout -b <type>/<description>`

4. Report created branch name

