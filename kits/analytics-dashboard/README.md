# Signalroom — Analytics dashboard dark theme for shadcn/ui

> See the number that matters.

A data-dense analytics brand with a dark-first shadcn/ui theme: a deep violet primary, an emerald signal color and DM Sans with tabular figures. Charts, tables, filters and KPI cards are covered. Install it with npx shadcn add and Claude Code gets the matching DESIGN.md, skills and lint hook.

- **Live interactive preview:** https://glyph.software/kits/analytics-dashboard
- **Category:** analytics (Dark-first)
- **Colors:** Primary `#6D28D9` · Accent `#0CA06F`
- **Typography:** DM Sans (display) + DM Sans (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Product analytics, Business intelligence dashboards, Monitoring tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-analytics-dashboard

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-analytics-dashboard.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-analytics-dashboard"

# Or install offline from this repo
node ../../scripts/install-kit.mjs analytics-dashboard /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=analytics-dashboard)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
