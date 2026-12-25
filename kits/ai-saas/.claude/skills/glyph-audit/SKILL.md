---
name: glyph-audit
description: Run via /glyph-audit to scan modified frontend files for off-brand colors, unapproved fonts, missing favicons/OG tags, and contrast regressions.
---

# Promptwell brand audit

Check the frontend against `DESIGN.md` and report every drift with an exact fix. Do not change files until you have listed the findings.

## 1. Pick the files
Run `git diff --name-only HEAD` and keep `.tsx`, `.jsx`, `.ts`, `.css`, `.html` and `.vue` files. If nothing changed, or the user asks for a full audit, use everything under `src/` and `app/` (whichever exist), excluding `node_modules`, `.next` and `dist`.

## 2. Search for drift
Run each search over those files and note every hit with its file and line:
1. Raw colors: `grep -nE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\("`. Skip `brand/tokens.css`.
2. Default palette classes: `grep -nE "(bg|text|border|from|via|to|ring|fill|stroke)-(purple|indigo|violet|fuchsia|pink|blue|sky|slate|gray|zinc|neutral)-[0-9]{2,3}"`.
3. Gradients and glass: `grep -nE "bg-gradient-|bg-linear-|backdrop-blur|linear-gradient"`.
4. Font overrides: `grep -nE "font-(sans|serif|mono)\b|fontFamily|font-family|fonts.googleapis.com|next/font"`.
5. Arbitrary values: `grep -nE "\[(#|[0-9]+px)"`.
6. Head tags: confirm the root layout sets a favicon (`public/brand/favicon.svg` or `app/icon.*`), `og:image`, `og:title` and a `<title>`.

## 3. Judge each hit
- **Colors.** The brand palette is #111827, #FFFFFF, #0EA54B, #FAFAF9, #0C0D0E, #55595E, #E4E4E2, #93ABDB, #000000, #73CF88, #080A0F, #12151B, #EEF0F5, #959AA4, #262A32; every other shade (hover, status, borders) comes from a token. A hit that matches the palette is still wrong in a component: replace it with its token. Anything else is off-brand.
- **Fonts.** Approved families: "Space Grotesk", "Space Grotesk". `font-display` and `font-body` are correct; `font-sans` is wrong unless the root theme maps it to "Space Grotesk". `font-mono` is fine for code only.
- **Contrast.** For every text and background pair you changed, compute the WCAG 2.1 ratio. Text needs 4.5:1, large text and UI parts 3:1. Compare against the contrast table in DESIGN.md.
- **Copy.** Flag "revolutionize", "unlock the power", "seamless", "all-in-one", "cutting-edge", "game-changer" and invented numbers or testimonials.

## 4. Replace with tokens
| Found | Replace with |
| --- | --- |
| Primary-like color (#111827, `blue-600`, `indigo-600`) as a fill | `bg-brand-primary` |
| Dark text color (`#111`, `gray-900`, `slate-900`) | `text-brand-ink` |
| Grey secondary text (`gray-500`, `slate-500`) | `text-brand-muted` |
| White or light card fill | `bg-brand-surface` |
| Light border (`gray-200`, `#e5e7eb`) | `border-brand-border` |
| Red, amber or green status | `text-[var(--ds-status-danger-fg)]`, `-warning-`, `-success-` with a word |
| Gradient background | `bg-brand-primary` once, or `bg-brand-background` |
| `font-sans` or a hardcoded family | `font-body`, or `font-display` for headings |

## 5. Report
Write a table: file:line, what you found, the replacement, and whether it changes how the page looks. End with the count per category and a one-line verdict: on-brand, or the number of fixes needed. Ask before applying the fixes unless the user already asked you to.
