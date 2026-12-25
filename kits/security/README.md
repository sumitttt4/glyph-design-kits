# Keystone — Cybersecurity product design system

> Know what changed.

A serious security brand for monitoring, identity and compliance tools: a signal green primary, an amber warning accent and Space Grotesk throughout, dark mode first. Alerts, audit logs and severity states are covered, and the DESIGN.md makes Claude Code show status in words, never color alone.

- **Live interactive preview:** https://glyph.software/kits/security
- **Category:** security (Dark-first)
- **Colors:** Primary `#15803D` · Accent `#C27E19`
- **Typography:** Space Grotesk (display) + Space Grotesk (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Security monitoring, Identity and access tools, Compliance platforms

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-security

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-security.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-security"

# Or install offline from this repo
node ../../scripts/install-kit.mjs security /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=security)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
