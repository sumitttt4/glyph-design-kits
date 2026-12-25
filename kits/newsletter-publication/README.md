# The Margin — Newsletter and publication brand kit

> Read slower. Know more.

An editorial brand for newsletters, magazines and blogs: a newsprint red, ink black, Newsreader headlines and Open Sans for interface text. Article pages, subscribe forms and archives are covered, with long-form type rules in the DESIGN.md so Claude Code sets text that people actually finish.

- **Live interactive preview:** https://glyph.software/kits/newsletter-publication
- **Category:** media (Light-first)
- **Colors:** Primary `#B91C1C` · Accent `#1F2937`
- **Typography:** Newsreader (display) + Open Sans (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Newsletters, Online magazines, Company blogs

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-newsletter-publication

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-newsletter-publication.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-newsletter-publication"

# Or install offline from this repo
node ../../scripts/install-kit.mjs newsletter-publication /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=newsletter-publication)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
