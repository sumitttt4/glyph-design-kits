---
name: "Pebble Club"
format: design.md
generator: "Glyph (https://glyph.software)"
wcag: "AA"
tokens-file: "brand/tokens.css"
colors:
  light:
    primary: "#7C3AED"
    primary-hover: "#8F56F0"
    on-primary: "#FFFFFF"
    background: "#FFFBF5"
    surface: "#FFFFFF"
    surface-sunken: "#F5F1ED"
    text: "#231942"
    text-muted: "#5C5470"
    link: "#7C3AED"
    border: "#EFE6DA"
    border-strong: "#B8B0BC"
    focus-ring: "#DC7611"
    success: "#007E3E"
    warning: "#A3550A"
    danger: "#B4222C"
    info: "#2264B4"
  dark:
    primary: "#AF96FF"
    primary-hover: "#9877FF"
    on-primary: "#000000"
    background: "#0A090E"
    surface: "#15141A"
    surface-sunken: "#18171A"
    text: "#F0EFF4"
    text-muted: "#9A98A3"
    link: "#AF96FF"
    border: "#2A2931"
    border-strong: "#47474A"
    focus-ring: "#F99F5B"
    success: "#4BDD8A"
    warning: "#DD8B4B"
    danger: "#E85560"
    info: "#4B8DDD"
typography:
  display:
    family: "Quicksand"
    weight: 600
    tracking: "-0.025em"
    line-height: 1.05
  body:
    family: "Quicksand"
    weight: 400
    line-height: 1.6
  mono:
    family: "JetBrains Mono"
    weight: 400
  scale: [12, 14, 16, 18, 24, 32, 48, 64]
radius:
  sm: "8px"
  md: "16px"
  lg: "28px"
  full: "9999px"
spacing:
  base: "4px"
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96]
motion:
  press: "120ms"
  fast: "130ms"
  normal: "170ms"
  slow: "220ms"
  ease-enter: "cubic-bezier(0.34, 1.3, 0.64, 1)"
  ease-exit: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-move: "cubic-bezier(0.77, 0, 0.175, 1)"
  press-scale: 0.97
---

# Pebble Club design system

A playful brand for kids and family apps: a friendly violet, a tangerine accent, warm paper and rounded Quicksand type, with generous radius and bouncy motion. Violet suits this audience, so here it is a deliberate brand color, and the kit still keeps Claude Code away from gradients and clutter.

Tokens live in `brand/tokens.css` as CSS variables (`--ds-*` semantic, `--brand-*` primitive) with Tailwind v4 utilities (`bg-brand-primary`, `text-brand-text`, `font-display`). The frontmatter above is the source of truth; this file explains how to use it.

## Usage rules
- Use only the variables in `brand/tokens.css`. Never write a raw hex, rgb() or Tailwind default palette class (`blue-500`, `indigo-600`, `purple-*`, `slate-*`) in brand UI.
- Use `--ds-action-primary-bg` (`bg-brand-primary`) on at most one primary CTA per viewport. Every other action is secondary (`--ds-action-secondary-*`) or a text link.
- Put text on the primary only in `--ds-action-primary-fg` (#FFFFFF in light mode).
- Set body text in `--ds-text-default` and secondary text in `--ds-text-subtle`. Never go lighter for words people must read.
- Set headings in "Quicksand" at weight 600 with -0.025em tracking; set everything else in "Quicksand" at weight 400. Use "JetBrains Mono" only for code, commands and IDs.
- Load fonts with the framework's loader (`next/font/google` in Next.js). Never add another typeface or let a system default stand in for these.
- Size type from the scale only: 12, 14, 16, 18, 24, 32, 48, 64px. Make hierarchy with size and space, not extra weight.
- Space with multiples of 4px from the spacing scale. No arbitrary values such as `p-[13px]`.
- Use `--ds-radius-md` (16px) for buttons and inputs, `--ds-radius-lg` for cards and dialogs, `--ds-radius-full` only for avatars.
- Show status as a word plus `--ds-status-*-fg`; never a colored dot alone.
- Give every interactive element a visible 2px `--ds-focus-ring` outline at 2px offset and a hit area of at least 44px.
- Get dark mode from the `.dark` token values. Never hand-write `dark:` color variants.
- Never use gradients, glassmorphism, glowing shadows or emoji as decoration.
- Animate only `transform` and `opacity`, with `--ds-duration-*` and `--ds-ease-*`: `--ds-ease-enter` for things appearing or leaving, `--ds-ease-standard` for things moving on screen. Never `ease-in`, never `transition: all`, and keep UI motion under 300ms.
- Give every pressable element `scale: var(--ds-press-scale)` on `:active`. Enter from `scale(0.95)` and `opacity: 0`, never `scale(0)`. Gate hover motion behind `@media (hover: hover)` and do not animate keyboard-triggered actions.
- Stop and ask when a token or component you need is missing. Never invent one.

## Components
- **Primary button:** `--ds-action-primary-bg`, text `--ds-action-primary-fg`, hover `--ds-action-primary-bg-hover`, radius `--ds-radius-md`, height 40 to 44px.
- **Secondary button:** `--ds-action-secondary-bg` with a 1px `--ds-border-default` border and `--ds-text-default` text.
- **Card:** `--ds-surface-raised`, 1px `--ds-border-default`, `--ds-radius-lg`, `--ds-shadow-sm` at most.
- **Input:** `--ds-surface-page`, 1px `--ds-border-strong`, label above the field, error text in `--ds-status-danger-fg` below it.
- **Navigation:** logo left, at most five links, one primary CTA right.

## Logo
- Use `public/brand/logo.svg` (or `public/brand/logo-mark.svg` where space is tight) as an image with "Pebble Club" as its alt text. Never redraw it or replace it with an icon.
- Keep clear space equal to the mark's height on every side, and never show it smaller than 24px tall.
- Never recolor, stretch, rotate or add effects to it.

## Contrast (WCAG 2.1)
| Pair | Mode | Ratio | Level |
| --- | --- | --- | --- |
| text on background | light | 15.80:1 | AAA |
| text on background | dark | 17.35:1 | AAA |
| muted on surface | light | 7.10:1 | AAA |
| muted on surface | dark | 6.45:1 | AA |
| on-primary on primary | light | 5.70:1 | AA |
| on-primary on primary | dark | 8.63:1 | AAA |
| primary on surface | light | 5.70:1 | AA |
| primary on surface | dark | 7.52:1 | AA |
| focus ring on background | light | 3.07:1 | AA |
| focus ring on background | dark | 9.58:1 | AA |

Text needs 4.5:1 (AA) or 7:1 (AAA); UI parts need 3:1. Check any new pair before you ship it.
