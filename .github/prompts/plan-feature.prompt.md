---
description: "Create a comprehensive implementation plan for a feature"
---

# Plan a Feature

Transform a feature request into a comprehensive implementation plan through codebase analysis and strategic planning.

**Core Principle**: Do NOT write code in this phase. Create a context-rich plan that enables one-pass implementation.

## Planning Process

### Phase 1: Feature Understanding

- Extract the core problem being solved
- Identify user value and impact
- Determine type: New Capability / Enhancement / Refactor / Bug Fix
- Assess complexity: Low / Medium / High
- Map affected components

Create a user story:
```
As a <type of user>
I want to <action/goal>
So that <benefit/value>
```

### Phase 2: Codebase Analysis

1. **Project Structure** — review `AGENT.md`, directory layout, architecture patterns
2. **Pattern Recognition** — find existing patterns in similar components
3. **Dependency Mapping** — identify files that will be affected
4. **Design System** — check `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md`

### Phase 3: Implementation Plan

Write a step-by-step plan covering:
- Files to create or modify (with paths)
- Specific changes per file
- Component hierarchy and data flow
- Styling approach (Tailwind classes, design tokens)
- Validation steps (`pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`)

### Phase 4: Risk Assessment

- Edge cases and error states
- Responsive/accessibility considerations
- Dark mode implications
- Performance impact

## Output

Save the plan to `.ai/plans/[feature-name].md`
