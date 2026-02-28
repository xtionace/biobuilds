---
description: "Create an atomic commit for all uncommitted changes"
---

Create a new commit for all uncommitted changes.

## Steps

1. Run `git status`, `git diff HEAD`, and `git status --porcelain` to see what files are uncommitted
2. Add the untracked and changed files
3. Write an atomic commit message with an appropriate conventional commit tag (`feat`, `fix`, `docs`, `refactor`, `chore`, `style`, etc.)
4. Commit
