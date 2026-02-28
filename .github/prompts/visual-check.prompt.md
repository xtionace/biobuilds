---
mode: agent
description: Quick visual check after implementing a front-end change — verify design compliance and screenshot evidence
tools: changes, codebase, terminalLastCommand, problems
---

Perform a quick visual validation of the most recent front-end changes to the BioBuilds site.

## Steps

1. **Identify what changed** — Review the recent modifications to determine which pages/components are affected

2. **Check design compliance** — Verify against `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md`:
   - Colors use the warm amber (hue 80°) token system
   - Typography follows Inter Variable scale
   - Spacing uses 4px-based system
   - Components match shadcn/ui patterns
   - Dark mode works correctly

3. **Verify responsiveness** — Confirm layout works at:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)

4. **Check accessibility basics**:
   - Alt text on images
   - Keyboard focusable interactive elements
   - Sufficient color contrast

5. **Report** — Brief summary of pass/fail with any issues found

This is a lightweight check — for comprehensive review, use the `design-review` prompt instead.
