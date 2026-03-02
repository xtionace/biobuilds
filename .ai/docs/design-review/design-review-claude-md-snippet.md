## Visual Development

### Design Principles
- Comprehensive design checklist in `.ai/docs/design-principles.md`
- Brand style guide in `.ai/docs/style-guide.md`
- S-tier design reference in `.ai/docs/design-review/design-principles-example.md`
- When making visual (front-end, UI/UX) changes, always refer to these files for guidance

### Quick Visual Check
IMMEDIATELY after implementing any front-end change:
1. **Identify what changed** - Review the modified components/pages
2. **Navigate to affected pages** - Use Playwright MCP `browser_navigate` to visit each changed view at `http://localhost:5173`
3. **Verify design compliance** - Compare against `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md`
4. **Validate feature implementation** - Ensure the change fulfills the user's specific request
5. **Check acceptance criteria** - Review the zone plan in `.ai/plans/design-review/` if applicable
6. **Capture evidence** - Use `browser_snapshot` at desktop viewport (1440px) of each changed view
7. **Check for errors** - Run `browser_console_messages`

This verification ensures changes meet BioBuilds design standards and user requirements.

### Comprehensive Design Review
Use the `@design-reviewer` agent (`.github/agents/design-reviewer.agent.md`) for thorough design validation when:
- Completing significant UI/UX features
- Before finalizing PRs with visual changes
- Needing comprehensive accessibility and responsiveness testing
- Running zone-by-zone reviews per `.ai/plans/design-review/README.md`
