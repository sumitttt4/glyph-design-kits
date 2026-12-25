---
name: glyph-brand
description: Use whenever building, styling, or refactoring UI components, landing pages, marketing copy, or OG images for Morning Roast.
---

# Morning Roast UI and copy

Follow `DESIGN.md` for every value. This skill says how to apply it. Tokens are in `brand/tokens.css`; import it once in the root layout.

## Tailwind v4 classes
| Use | Class | Token |
| --- | --- | --- |
| Page background | `bg-brand-background` | `--brand-background` |
| Cards and panels | `bg-brand-surface` | `--brand-surface` |
| Body text | `text-brand-ink` | `--brand-text` |
| Secondary text | `text-brand-muted` | `--brand-muted` |
| Primary action | `bg-brand-primary` | `--brand-primary` (#7C4A2D) |
| Emphasis, one per section | `text-brand-accent` | `--brand-accent` |
| Borders | `border-brand-border` | `--brand-border` |
| Headings | `font-display` | "Young Serif", weight 400, tracking -0.02em |
| Everything else | `font-body` | "DM Sans", weight 400 |

For states and status use the semantic variables directly, for example `bg-[var(--ds-action-primary-bg-hover)]` or `text-[var(--ds-status-danger-fg)]`. Never use Tailwind's default palette (`blue-*`, `indigo-*`, `purple-*`, `slate-*`, `gray-*`) for brand UI.

## Component recipes
**Open canvas.** Separate sections with space (64 to 96px) and the occasional `--ds-surface-sunken` band, not boxes. Use cards only for repeated items such as products or posts.

**Buttons, in order of weight**
1. Primary: `bg-brand-primary text-[var(--ds-action-primary-fg)] rounded-[var(--ds-radius-md)] h-11 px-5`, hover `bg-[var(--ds-action-primary-bg-hover)]`. One per viewport.
2. Secondary: `bg-brand-surface text-brand-ink border border-brand-border`, same size and radius.
3. Tertiary: text only in `text-[var(--ds-text-link)]` with an underline on hover. No arrow icons.

**Navigation.** A top bar: logo left, at most five links centered or right, one primary CTA at the far right. It stays on `bg-brand-background` with a bottom border once the page scrolls.

**Forms.** Label above the field in `text-sm text-brand-ink`, input `h-11 border border-[var(--ds-border-strong)] rounded-[var(--ds-radius-md)]`, error text below in `text-[var(--ds-status-danger-fg)]` that says how to fix it.

**Motion and interaction.** Buttons and pressable cards get `active:[scale:var(--ds-press-scale)]` with `transition-[scale,opacity] duration-[var(--ds-duration-press)] ease-[var(--ds-ease-enter)]`. Menus and popovers enter from `scale(0.95)` + `opacity-0` and scale from their trigger; modals stay centered. Lists stagger by 40ms at most. Hover lifts only inside `@media (hover: hover)`; nothing animates on keyboard shortcuts; `prefers-reduced-motion` keeps opacity fades and drops movement.

**Dark mode elevation.** Lighter means closer: `--ds-surface-page` for the page, `--ds-surface-raised` for cards, `--ds-surface-overlay` for menus and dialogs. Never use a shadow alone to separate layers in dark mode.

## Assets
| File | Use | Rules |
| --- | --- | --- |
| `public/brand/logo.svg` | Navigation, footer, OG images | At least 24px tall. Clear space equal to the mark's height on every side. |
| `public/brand/logo-mark.svg` | App icon, avatar, tight spaces | At least 16px. Never next to the full logo. |
| `public/brand/favicon.svg` | `<link rel="icon">` | Use as is; do not add a background. |

Always render the logo as an image with "Morning Roast" as its alt text. Never redraw it in CSS, recolor it, stretch it or swap it for an icon.

**OG images (1200x630).** `bg-brand-background` or one `bg-brand-primary` field, the logo top left at 48px, one headline in `font-display` at 64 to 72px, nothing else.

## Voice
Write plain, specific, short sentences that say what Morning Roast does for the person reading. Sentence case everywhere. Buttons are a verb and its object.

| Where | Write this | Not this |
| --- | --- | --- |
| Headline | Roasted this week, on this street. | Revolutionize your workflow with cutting-edge AI. |
| Button | Open your product | Get started |
| Feature line | Built around what you need in one place. | A seamless, all-in-one platform that empowers you to unlock your full potential. |

Never write: "revolutionize", "unlock the power", "seamless", "all-in-one", "cutting-edge", "game-changer", "supercharge", "empower", "next-generation", "leverage", "elevate your", "take it to the next level". Never invent prices, customer counts, reviews, logos or statistics.

Approved lines; use them as written where they fit:
- "Roasted this week, on this street."

## Skills that work with this brand
Install once per machine, then use them inside the rules above. Where a skill's defaults (colors, fonts, easing, durations) differ from DESIGN.md, DESIGN.md wins.
- `npx skills@latest add emilkowalski/skills`: motion and interaction polish (easing, springs, press states, enter and exit). Use `--ds-ease-*`, `--ds-duration-*` and `--ds-press-scale` instead of its example values.
- `npx skills@latest add https://design.how`: run ui-review on every screen before handing off; use build-design-system and token-mapping as the app grows; component-docs for shared components; make-motion for launch videos with the Morning Roast tokens, fonts and `public/brand/logo.svg`.
- Never use a skill to replace the Morning Roast logo, palette or typefaces; they are already chosen.

## Before you hand off
Open each changed screen at 375px and 1280px wide, in light and dark mode. Run `/glyph-audit` on the files you touched and fix what it finds.

## Motion picked for this brand
- `npx skills add https://design.how/vault/eclipse-grid`: a calm animated field behind the hero or an empty state. Settings: GROUND #0E0F10, INK #BF811C. Respect reduced motion, and keep the animation behind content, never under text it makes unreadable.
- `npx skills add https://design.how/vault/cloud-type`: a soft hero headline that drifts into focus. Settings: GROUND #FBF6EF; set GLYPHS to "Roasted this week," and measure new boxes for it. Respect reduced motion, and keep the animation behind content, never under text it makes unreadable.
- `npx skills add https://design.how/vault/blur-reveal`: a sequence of brand lines for a launch video or a section intro. Settings: PANELS with your lines, bg #7C4A2D and fg #ffffff, then bg #FBF6EF and fg #2A1C14. Respect reduced motion, and keep the animation behind content, never under text it makes unreadable.
