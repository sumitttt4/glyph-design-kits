# Glyph Design Kits — 26 Free `DESIGN.md` Systems + Claude Code Anti-Slop Lint Hook

[![MIT License](https://img.shields.io/badge/license-MIT-1FA696.svg)](./LICENSE)
[![Starter Kits](https://img.shields.io/badge/starter_kits-26_WCAG_AA-0A0A0A.svg)](https://glyph.software/kits)
[![Claude Code Hook](https://img.shields.io/badge/Claude_Code-PostToolUse_Hook-FF4500.svg)](#how-the-glyph-lint-posttooluse-hook-works)
[![Hosted MCP](https://img.shields.io/badge/MCP-glyph.software%2Fmcp-2563EB.svg)](https://glyph.software/mcp)

Stop Claude Code, Cursor, Lovable, v0, and Codex from styling your app with stock Tailwind purple gradients and Inter defaults.

<p align="center">
  <img src="./assets/glyph-lint-demo.svg" alt="Claude Code PostToolUse glyph-lint hook blocking off-brand Tailwind classes and enforcing DESIGN.md tokens" width="100%" />
</p>

This open-source repository ships **26 complete, WCAG-verified brand systems** ready to drop into any Next.js, Tailwind v4, or shadcn/ui project — each bundled with:

- **`DESIGN.md`** — YAML light/dark token frontmatter, spacing/radius rules, typography, and contrast-verified color pairs
- **`CLAUDE.md` block** — Marker-fenced import block (`@DESIGN.md`) that merges cleanly without overwriting your project rules
- **`.claude/skills/`** — `glyph-brand` (UI & copy recipes) and `glyph-audit` (`/glyph-audit` drift checker)
- **`.claude/hooks/glyph-lint.mjs`** — A **Claude Code `PostToolUse` hook** that intercepts every `Edit` / `Write` / `MultiEdit` and blocks off-brand hex codes, stock Tailwind palette classes (`bg-indigo-500`, `from-purple-500`, etc.), and wrong fonts automatically
- **`brand/tokens.css` + SVGs** — Tailwind v4 `@theme` CSS custom properties, logo, mark, and favicon
- **Hosted MCP server** — Streamable HTTP at `https://glyph.software/mcp`

> **Want a custom brand built for your own startup or live website?**  
> Paste your idea or URL at **[glyph.software](https://glyph.software/?utm_source=github&utm_medium=readme&utm_campaign=glyph_design_kits)** — Glyph's 9 AI design bots generate a unique logo, WCAG light/dark palette, typography, posters, 16:9 brand reveal film, and the full Claude Code / Cursor / Lovable kit in 60 seconds (free to preview, no signup).

---

## Quick Start (1 Command)

Install any starter kit directly into your repo:

```bash
# Option 1: Install everything (DESIGN.md, CLAUDE.md merge, skills, PostToolUse lint hook, MCP, tokens)
npx glyph-brand init kit-fintech-dark

# Option 2: Install via shadcn/ui registry
npx shadcn@latest add https://glyph.software/r/kit-fintech-dark.json

# Option 3: Connect hosted MCP only
claude mcp add --transport http --scope project glyph "https://glyph.software/mcp?brand=kit-fintech-dark"

# Option 4: Install offline from a local clone of this repo
node scripts/install-kit.mjs fintech-dark /path/to/your-app
```

Then import `brand/tokens.css` once in your root layout / global CSS.

---

## How the `glyph-lint` PostToolUse Hook Works

Whenever Claude Code writes or edits UI code, [`hooks/glyph-lint.mjs`](./hooks/glyph-lint.mjs) inspects the changed lines against `glyph.brand.json`:

1. **Blocks stock Tailwind AI-slop defaults** (`bg-indigo-600`, `from-purple-500`, `bg-blue-500`, gradients where flat tokens belong).
2. **Catches raw off-brand hex codes** and maps them back to the exact semantic token (`bg-brand-primary`, `text-brand-ink`, `bg-brand-surface`).
3. **Returns structured feedback straight to Claude Code** (exit code `2`) so Claude fixes the violation immediately before moving on.

---

## All 26 Free Starter Kits

| Kit | Industry | Mode | Primary / Accent | Typography | Contrast | Live UI |
|---|---|---|---|---|---|---|
| [Ledgerline](./kits/fintech-dark) | fintech | Dark-first | `#1FA696` / `#C27E19` | Manrope + Inter | WCAG AA | [Preview](https://glyph.software/kits/fintech-dark) |
| [Tallyfold](./kits/fintech-light) | fintech | Light | `#1F4ED8` / `#289D9C` | Plus Jakarta Sans + Inter | WCAG AA | [Preview](https://glyph.software/kits/fintech-light) |
| [Promptwell](./kits/ai-saas) | ai | Light | `#111827` / `#0EA54B` | Space Grotesk + Space Grotesk | WCAG AA | [Preview](https://glyph.software/kits/ai-saas) |
| [Stackmark](./kits/developer-tools) | developer tools | Dark-first | `#F26D04` / `#1896C9` | JetBrains Mono + Geist | WCAG AA | [Preview](https://glyph.software/kits/developer-tools) |
| [Carewell](./kits/healthcare) | healthcare | Light | `#0F766E` / `#E11D48` | Nunito + Open Sans | WCAG AA | [Preview](https://glyph.software/kits/healthcare) |
| [Stillwater](./kits/wellness) | wellness | Light | `#5B7F6B` / `#B58337` | Fraunces + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/wellness) |
| [Pacekeep](./kits/fitness) | fitness | Light | `#E11D48` / `#AB8C1A` | Unbounded + Unbounded | WCAG AA | [Preview](https://glyph.software/kits/fitness) |
| [Hallmade](./kits/ecommerce) | ecommerce | Light | `#1C1917` / `#B45309` | DM Serif Display + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/ecommerce) |
| [Morning Roast](./kits/coffee-shop) | coffee | Light | `#7C4A2D` / `#BF811C` | Young Serif + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/coffee-shop) |
| [Crumb](./kits/bakery) | bakery | Light | `#C2562F` / `#AC8421` | Fraunces + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/bakery) |
| [Saltgrove](./kits/restaurant) | restaurant | Dark-first | `#9F1239` / `#BC831D` | Cormorant Garamond + Montserrat | WCAG AA | [Preview](https://glyph.software/kits/restaurant) |
| [Arcadia](./kits/real-estate) | real estate | Light | `#5B3C88` / `#B48370` | Lora + Lato | WCAG AA | [Preview](https://glyph.software/kits/real-estate) |
| [Brightpath](./kits/education) | education | Light | `#2563EB` / `#C5811E` | Outfit + Outfit | WCAG AA | [Preview](https://glyph.software/kits/education) |
| [Pebble Club](./kits/kids-app) | kids | Light | `#7C3AED` / `#DC7611` | Quicksand + Quicksand | WCAG AA | [Preview](https://glyph.software/kits/kids-app) |
| [Northfold](./kits/creative-agency) | creative agency | Light | `#0A0A0A` / `#F44F2B` | Syne + Manrope | WCAG AA | [Preview](https://glyph.software/kits/creative-agency) |
| [Counsel & Co](./kits/legal) | legal | Light | `#1E3A5F` / `#AA8751` | Libre Baskerville + Inter | WCAG AA | [Preview](https://glyph.software/kits/legal) |
| [Commonground](./kits/nonprofit) | nonprofit | Light | `#B45309` / `#0F766E` | Bitter + Raleway | WCAG AA | [Preview](https://glyph.software/kits/nonprofit) |
| [Wayfare](./kits/travel) | travel | Light | `#0369A1` / `#E36D22` | Poppins + Inter | WCAG AA | [Preview](https://glyph.software/kits/travel) |
| [Taskline](./kits/productivity) | saas | Light | `#2F5D50` / `#B88408` | Manrope + Manrope | WCAG AA | [Preview](https://glyph.software/kits/productivity) |
| [Signalroom](./kits/analytics-dashboard) | analytics | Dark-first | `#6D28D9` / `#0CA06F` | DM Sans + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/analytics-dashboard) |
| [Blockwise](./kits/crypto-web3) | crypto | Dark-first | `#0891B2` / `#B18705` | Outfit + Outfit | WCAG AA | [Preview](https://glyph.software/kits/crypto-web3) |
| [Hireloop](./kits/hr-recruiting) | hr | Light | `#BE185D` / `#1F98D4` | Work Sans + Work Sans | WCAG AA | [Preview](https://glyph.software/kits/hr-recruiting) |
| [Routewise](./kits/logistics) | logistics | Light | `#EA580C` / `#1D4ED8` | Chivo + Chivo | WCAG AA | [Preview](https://glyph.software/kits/logistics) |
| [Loudhouse](./kits/music-podcast) | media | Dark-first | `#DB2777` / `#109CB1` | Bricolage Grotesque + DM Sans | WCAG AA | [Preview](https://glyph.software/kits/music-podcast) |
| [The Margin](./kits/newsletter-publication) | media | Light | `#B91C1C` / `#1F2937` | Newsreader + Open Sans | WCAG AA | [Preview](https://glyph.software/kits/newsletter-publication) |
| [Keystone](./kits/security) | security | Dark-first | `#15803D` / `#C27E19` | Space Grotesk + Space Grotesk | WCAG AA | [Preview](https://glyph.software/kits/security) |

Browse all live interactive previews (light & dark mode) at **[glyph.software/kits](https://glyph.software/kits?utm_source=github&utm_medium=readme&utm_campaign=glyph_design_kits)**.

---

## Free Tools from Glyph

- **[Free Brand Audit & AI Slop Score](https://glyph.software/brand-audit?utm_source=github&utm_medium=readme)** — Check if your live website looks AI-generated and download a free Claude Code fix kit + scorecard PNG.
- **[Glyph Bot (9 AI Design Bots)](https://glyph.software/bot?utm_source=github&utm_medium=readme)** — Paste your idea or existing website URL to generate a complete custom brand system.
- **[MCP Server Docs](https://glyph.software/mcp?utm_source=github&utm_medium=readme)** — Connect brand tokens, rules, SVG assets, and compliance checks directly to your AI coding agent.

---

## License

MIT — use any starter kit freely in personal or commercial projects. Generated custom brands & commercial export packs live at [glyph.software](https://glyph.software).
