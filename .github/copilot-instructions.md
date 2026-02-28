# BioBuilds — Copilot Instructions

See `AGENT.md` in the project root for full project overview, tech stack, structure, commands, code conventions, and reference documentation.

## Copilot-Specific

### Custom Agents

- `@design-reviewer` — Full design review with accessibility, responsive, and visual compliance checks
- `@visual-check` — Quick post-implementation visual validation

### Key Design Tokens (quick reference)

- **Colors**: Warm amber/gold primary (oklch hue 80°), warm-tinted neutrals (hue 75°). Never cool blue grays.
- **Font**: Inter Variable only. Follow the type scale in `.ai/docs/style-guide.md`.
- **Spacing**: 4px base unit (4, 8, 12, 16, 24, 32, 48, 64px).
- **Components**: shadcn/ui (`new-york-v4`) + Lucide icons.
- **Responsive**: Mobile-first → `md:` (768px) → `lg:` (1024px).
- **Dark mode**: Full support via `.dark` class.

For full design system details, see `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md`.
