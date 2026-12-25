# Blockwise — Crypto and web3 dark design system

> On-chain, in plain sight.

A credible crypto and web3 brand that avoids neon purple: a cyan primary, a gold accent and Outfit throughout, dark mode first. Wallet balances, transaction lists and status states are covered, and the DESIGN.md asks Claude Code for plain words about risk and fees instead of hype.

- **Live interactive preview:** https://glyph.software/kits/crypto-web3
- **Category:** crypto (Dark-first)
- **Colors:** Primary `#0891B2` · Accent `#B18705`
- **Typography:** Outfit (display) + Outfit (body)
- **Accessibility:** WCAG AA verified in light & dark mode
- **Best for:** Wallets and exchanges, DeFi dashboards, NFT and onchain tools

## Quick install

```bash
# Install everything (DESIGN.md, CLAUDE.md block, skills, PostToolUse lint hook, MCP & tokens)
npx glyph-brand init kit-crypto-web3

# Or via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-crypto-web3.json

# Or connect the hosted MCP server directly
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-crypto-web3"

# Or install offline from this repo
node ../../scripts/install-kit.mjs crypto-web3 /path/to/your-app
```

## Want a custom brand for your own product?

Paste your idea or existing URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=kit_readme&utm_campaign=crypto-web3)** — Glyph's 9 AI design bots generate your own logo, light/dark OKLCH tokens, posters, 16:9 brand reveal film, and Claude Code / Cursor / Lovable kit in 60 seconds.
