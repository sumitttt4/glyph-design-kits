# Promptwell — AI SaaS design system without the purple gradient

> Answers you can check.

An AI product brand that avoids the default purple gradient: near-black actions, one green signal color and Space Grotesk throughout. It is built for chat tools, copilots and agent dashboards, and it ships with a DESIGN.md, Tailwind v4 tokens and a lint hook that blocks the stock indigo and violet palette in Claude Code.

- **Live interactive preview:** https://glyph.software/kits/ai-saas
- **Category:** ai (Light-first)
- **Colors:** Primary `#111827` · Accent `#0EA54B`
- **Typography:** Space Grotesk (display) + Space Grotesk (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** AI assistants and copilots, Agent dashboards, LLM developer tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-ai-saas

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-ai-saas.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-ai-saas"

# Or install offline from this repo
node ../../scripts/install-kit.mjs ai-saas /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=ai-saas)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
