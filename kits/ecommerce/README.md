# Hallmade — E-commerce store brand kit for Shopify and Next.js

> Made well, sent fast.

A modern store brand for independent shops and DTC products: near-black actions, a burnt-amber accent, DM Serif Display for product names and DM Sans for everything else. The kit covers product cards, carts and checkout in its DESIGN.md and skills, so Claude Code builds a store that looks curated rather than templated.

- **Live interactive preview:** https://glyph.software/kits/ecommerce
- **Category:** ecommerce (Light-first)
- **Colors:** Primary `#1C1917` · Accent `#B45309`
- **Typography:** DM Serif Display (display) + DM Sans (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** DTC product stores, Shopify headless storefronts, Marketplaces

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-ecommerce

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-ecommerce.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-ecommerce"

# Or install offline from this repo
node ../../scripts/install-kit.mjs ecommerce /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=ecommerce)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
