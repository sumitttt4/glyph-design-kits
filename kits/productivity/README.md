# Taskline — Productivity SaaS design system

> The next thing, done.

A focused productivity brand for task, notes and planning apps: a pine green primary, a mustard accent and Manrope throughout, with dense, keyboard-friendly layouts. The kit gives Claude Code rules for lists, sidebars and command menus, and a lint hook that stops the usual blue SaaS palette from creeping in.

- **Live interactive preview:** https://glyph.software/kits/productivity
- **Category:** saas (Light-first)
- **Colors:** Primary `#2F5D50` · Accent `#B88408`
- **Typography:** Manrope (display) + Manrope (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Task and project managers, Note-taking apps, Team planning tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-productivity

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-productivity.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-productivity"

# Or install offline from this repo
node ../../scripts/install-kit.mjs productivity /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=productivity)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
