# Ledgerline — Fintech dark theme for Tailwind v4 and Claude Code

> Every payment, accounted for.

A dark-first fintech design system for dashboards, payments and banking apps: a teal primary for actions, amber for attention, Manrope headings and Inter body text. It ships as a WCAG-checked DESIGN.md, Tailwind v4 tokens, two Claude Code skills and a lint hook, so Claude builds dense financial UI that stays on brand.

- **Live interactive preview:** https://glyph.software/kits/fintech-dark
- **Category:** fintech (Dark-first)
- **Colors:** Primary `#1FA696` · Accent `#C27E19`
- **Typography:** Manrope (display) + Inter (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Payment and invoicing apps, Personal finance dashboards, B2B treasury tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-fintech-dark

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-fintech-dark.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-fintech-dark"

# Or install offline from this repo
node ../../scripts/install-kit.mjs fintech-dark /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=fintech-dark)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
