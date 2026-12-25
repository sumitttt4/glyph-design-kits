# Stackmark — Developer tools brand kit for docs, CLIs and dashboards

> Ship it from the terminal.

A developer-tools brand for CLIs, APIs and documentation sites: an orange primary, a sky accent, JetBrains Mono headings and Geist body text. Dark mode is first-class. The kit gives Claude Code a DESIGN.md, Tailwind v4 tokens and skills for docs pages, code blocks and dashboards, plus a hook that catches off-brand colors.

- **Live interactive preview:** https://glyph.software/kits/developer-tools
- **Category:** developer tools (Dark-first)
- **Colors:** Primary `#F26D04` · Accent `#1896C9`
- **Typography:** JetBrains Mono (display) + Geist (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** CLI and API products, Documentation sites, Infrastructure dashboards

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-developer-tools

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-developer-tools.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-developer-tools"

# Or install offline from this repo
node ../../scripts/install-kit.mjs developer-tools /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=developer-tools)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
