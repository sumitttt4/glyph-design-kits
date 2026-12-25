# Saltgrove — Restaurant website design system

> A seasonal table, every night.

An evening restaurant brand: deep wine red, a gold accent, Cormorant Garamond for the menu and Montserrat for details, with a dark mode for night browsing. It is built for menus, reservations and private events, and the kit hands Claude Code the tokens, rules and copy voice to match.

- **Live interactive preview:** https://glyph.software/kits/restaurant
- **Category:** restaurant (Dark-first)
- **Colors:** Primary `#9F1239` · Accent `#BC831D`
- **Typography:** Cormorant Garamond (display) + Montserrat (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Restaurants and wine bars, Reservation pages, Event venues

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-restaurant

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-restaurant.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-restaurant"

# Or install offline from this repo
node ../../scripts/install-kit.mjs restaurant /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=restaurant)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
