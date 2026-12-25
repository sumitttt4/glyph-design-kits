# Arcadia — Real estate brand kit and design system

> Homes chosen for the way you live.

A considered real estate brand for agencies, listings and property management: aubergine actions, a soft terracotta accent, Lora headings and Lato body text. Listing cards, maps and enquiry forms are covered in the DESIGN.md, so Claude Code builds pages that feel premium without stock photo clichés.

- **Live interactive preview:** https://glyph.software/kits/real-estate
- **Category:** real estate (Light-first)
- **Colors:** Primary `#5B3C88` · Accent `#B48370`
- **Typography:** Lora (display) + Lato (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Estate agencies, Listing sites, Property management tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-real-estate

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-real-estate.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-real-estate"

# Or install offline from this repo
node ../../scripts/install-kit.mjs real-estate /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=real-estate)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
