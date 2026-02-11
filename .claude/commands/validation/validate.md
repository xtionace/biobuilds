Run validation of the BioBuilds marketing site.

Execute the following commands in sequence and report results:

## 1. Lint

```bash
pnpm lint
```

**Expected:** No errors

## 2. TypeScript Check

```bash
pnpm exec tsc --noEmit
```

**Expected:** No type errors

## 3. Production Build

```bash
pnpm build
```

**Expected:** Build completes successfully, outputs to `dist/` directory

## 4. Visual Check (Optional)

```bash
pnpm preview
```

Open http://localhost:4173 and verify:
- All pages/sections render correctly
- Navigation works
- Images load
- Responsive layout works on mobile and desktop viewports

## Summary

Report pass/fail for each step. If any command fails, fix the issue and re-run.
