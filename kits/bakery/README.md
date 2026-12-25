# Crumb — Bakery website brand kit

> Baked before the street wakes up.

A bakery brand with crust-orange actions, a butter-yellow accent, flour-white backgrounds, Fraunces headings and DM Sans body text. It suits menus, preorders and pickup flows. The kit gives Claude Code a contrast-checked DESIGN.md, tokens and a voice guide written for food and neighbors, not for software.

- **Live interactive preview:** https://glyph.software/kits/bakery
- **Category:** bakery (Light-first)
- **Colors:** Primary `#C2562F` · Accent `#AC8421`
- **Typography:** Fraunces (display) + DM Sans (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Bakeries and patisseries, Preorder and pickup sites, Farmers market stalls

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-bakery

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-bakery.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-bakery"

# Or install offline from this repo
node ../../scripts/install-kit.mjs bakery /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=bakery)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
