---
name: "Ledgerline"
format: design.md
generator: "Glyph (https://glyph.software)"
wcag: "AA"
tokens-file: "brand/tokens.css"
colors:
  light:
    primary: "#1FA696"
    primary-hover: "#24C0AD"
    on-primary: "#000000"
    background: "#F6F7F7"
    surface: "#FFFFFF"
    surface-sunken: "#EBEDED"
    text: "#101415"
    text-muted: "#566064"
    link: "#177E71"
    border: "#E1E4E5"
    border-strong: "#A9ABAB"
    focus-ring: "#C27E19"
    success: "#1A7940"
    warning: "#8E6201"
    danger: "#B42E22"
    info: "#1A68AE"
  dark:
    primary: "#5DCEBD"
    primary-hover: "#46C7B3"
    on-primary: "#000000"
    background: "#060C0A"
    surface: "#0E1715"
    surface-sunken: "#161918"
    text: "#EBF2F0"
    text-muted: "#909D9A"
    link: "#5DCEBD"
    border: "#222D2B"
    border-strong: "#444947"
    focus-ring: "#F0A643"
    success: "#4BDD8A"
    warning: "#DDAA4B"
    danger: "#E45D51"
    info: "#4B97DD"
typography:
  display:
    family: "Manrope"
    weight: 600
    tracking: "-0.025em"
    line-height: 1.05
  body:
    family: "Inter"
    weight: 400
    line-height: 1.6
  mono:
    family: "JetBrains Mono"
    weight: 400
  scale: [12, 14, 16, 18, 24, 32, 48, 64]
radius:
  sm: "3px"
  md: "6px"
  lg: "11px"
  full: "9999px"
spacing:
  base: "4px"
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96]
motion:
  press: "140ms"
  fast: "150ms"
  normal: "200ms"
  slow: "260ms"
  ease-enter: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-exit: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-move: "cubic-bezier(0.77, 0, 0.175, 1)"
  press-scale: 0.97
---

# Ledgerline design system

A dark-first fintech design system for dashboards, payments and banking apps: a teal primary for actions, amber for attention, Manrope headings and Inter body text. It ships as a WCAG-checked DESIGN.md, Tailwind v4 tokens, two Claude Code skills and a lint hook, so Claude builds dense financial UI that stays on brand.

Tokens live in `brand/tokens.css` as CSS variables (`--ds-*` semantic, `--brand-*` primitive) with Tailwind v4 utilities (`bg-brand-primary`, `text-brand-text`, `font-display`). The frontmatter above is the source of truth; this file explains how to use it.

## Usage rules
- Use only the variables in `brand/tokens.css`. Never write a raw hex, rgb() or Tailwind default palette class (`blue-500`, `indigo-600`, `purple-*`, `slate-*`) in brand UI.
- Use `--ds-action-primary-bg` (`bg-brand-primary`) on at most one primary CTA per viewport. Every other action is secondary (`--ds-action-secondary-*`) or a text link.
- Put text on the primary only in `--ds-action-primary-fg` (#000000 in light mode).
- Set body text in `--ds-text-default` and secondary text in `--ds-text-subtle`. Never go lighter for words people must read.
- Set headings in "Manrope" at weight 600 with -0.025em tracking; set everything else in "Inter" at weight 400. Use "JetBrains Mono" only for code, commands and IDs.
- Load fonts with the framework's loader (`next/font/google` in Next.js). Never add another typeface or let a system default stand in for these.
- Size type from the scale only: 12, 14, 16, 18, 24, 32, 48, 64px. Make hierarchy with size and space, not extra weight.
- Space with multiples of 4px from the spacing scale. No arbitrary values such as `p-[13px]`.
- Use `--ds-radius-md` (6px) for buttons and inputs, `--ds-radius-lg` for cards and dialogs, `--ds-radius-full` only for avatars.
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
- Use `public/brand/logo.svg` (or `public/brand/logo-mark.svg` where space is tight) as an image with "Ledgerline" as its alt text. Never redraw it or replace it with an icon.
- Keep clear space equal to the mark's height on every side, and never show it smaller than 24px tall.
- Never recolor, stretch, rotate or add effects to it.

## Contrast (WCAG 2.1)
| Pair | Mode | Ratio | Level |
| --- | --- | --- | --- |
| text on background | light | 17.27:1 | AAA |
| text on background | dark | 17.37:1 | AAA |
| muted on surface | light | 6.46:1 | AA |
| muted on surface | dark | 6.49:1 | AA |
| on-primary on primary | light | 6.95:1 | AA |
| on-primary on primary | dark | 11.03:1 | AAA |
| primary on surface | light | 3.02:1 | AA |
| primary on surface | dark | 9.57:1 | AA |
| focus ring on background | light | 3.11:1 | AA |
| focus ring on background | dark | 9.62:1 | AA |

Text needs 4.5:1 (AA) or 7:1 (AAA); UI parts need 3:1. Check any new pair before you ship it.
