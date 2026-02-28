---
description: "Technical code review on recently changed files"
---

Perform a technical code review on recently changed files.

## Review Philosophy

- Simplicity is the ultimate sophistication — every line should justify its existence
- Code is read far more often than it's written — optimize for readability
- The best code is often the code you don't write

## Steps

1. Read `AGENT.md` and key project files to understand codebase standards
2. Run `git status`, `git diff HEAD`, `git diff --stat HEAD`
3. Check new files: `git ls-files --others --exclude-standard`
4. Read each changed/new file in its entirety (not just the diff) for full context

## For Each File, Analyze

1. **Logic Errors** — off-by-one, incorrect conditionals, missing error handling
2. **Type Safety** — proper TypeScript types, no `any`, correct generics
3. **Code Quality** — naming, readability, single responsibility, DRY
4. **Security** — XSS vectors, unsafe patterns, hardcoded secrets
5. **Performance** — unnecessary re-renders, missing memoization, bundle size
6. **Accessibility** — alt text, ARIA attributes, keyboard navigation, focus states
7. **Design Compliance** — check against `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md`

## Output

For each issue found:
- **File**: path
- **Line**: number
- **Severity**: Blocker / High / Medium / Nit
- **Issue**: description
- **Fix**: suggested correction

Summarize: total issues by severity, overall assessment, and whether it's safe to commit.
