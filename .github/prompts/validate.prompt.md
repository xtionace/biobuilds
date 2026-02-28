---
description: "Run full validation of the BioBuilds site (lint, types, build, visual)"
---

Run validation of the BioBuilds marketing site. Execute the following in sequence and report results:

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

## 4. Visual Check

```bash
pnpm preview
```

Using Playwright MCP, navigate to http://localhost:4173 and perform:

### 4a. Desktop Check (1440px viewport)
- Navigate to each page that was changed
- Verify layout, spacing, and visual hierarchy against `.ai/docs/design-principles.md`
- Confirm colors match `.ai/docs/style-guide.md` tokens (warm amber primary, warm-tinted neutrals)
- Take a screenshot as evidence

### 4b. Mobile Check (375px viewport)
- Resize viewport to 375px width
- Verify responsive layout — single column, stacked cards, hamburger nav
- Confirm touch targets are ≥ 44px
- No horizontal scrolling

### 4c. Dark Mode Check
- Toggle to dark mode
- Verify all changed components render correctly
- Confirm warm-tinted dark palette (not cool grays)

### 4d. Accessibility Quick Check
- Tab through interactive elements — verify visible focus states
- Check images have alt text
- Verify heading hierarchy (h1 → h2 → h3)

### 4e. Console Check
- Check browser console for errors or warnings
- No errors in production build

## Summary

Report pass/fail for each step (1-4). If any command fails, fix the issue and re-run.
For visual checks, note any design inconsistencies with severity:
- **Blocker** — Must fix before deploy
- **High** — Should fix before deploy
- **Medium** — Follow-up task
- **Nit** — Minor polish
