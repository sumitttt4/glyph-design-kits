# Carewell — Healthcare app design system with WCAG AA contrast

> Care that fits your day.

A warm, accessible healthcare brand for patient apps, clinics and telehealth: a deep teal primary, a rose accent for alerts, Nunito headings and Open Sans body text. Every text pair is checked against WCAG AA in light and dark mode, and the DESIGN.md tells Claude Code exactly how to keep it that way.

- **Live interactive preview:** https://glyph.software/kits/healthcare
- **Category:** healthcare (Light-first)
- **Colors:** Primary `#0F766E` · Accent `#E11D48`
- **Typography:** Nunito (display) + Open Sans (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Telehealth apps, Clinic booking, Patient portals

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-healthcare

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-healthcare.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-healthcare"

# Or install offline from this repo
node ../../scripts/install-kit.mjs healthcare /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=healthcare)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
