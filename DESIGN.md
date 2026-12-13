# Design

How Cóndor looks and feels. Adapted from Talkia's `DESIGN.md` ([ADR 0006](docs/adr/0006-design-language.md)). References: **Apple** (Messages, Settings, Dynamic Island) and **Notion**. Live examples: the home (`src/landing/`), the search (`src/search/SearchPage.tsx`) and a site page (`src/search/SitePage.tsx`). When in doubt, look at how one of them solves it.

## Principles

1. **A calm document, not a dashboard.** Content rules: text, rows and air. No gray cards, boxes or panels to "group" things: space, type and hairlines give the structure.
2. **Hairlines, not surfaces.** Separate with `border-black/[.06]`. A gray surface only for a control (a key hint, a pill), never to frame content.
3. **Color only with meaning.** Everything is ink and gray; color shows up when it says something: fraud, legitimate, a link. One interaction accent: `accent`.
4. **The urgent is noticed without shouting.** One thing per view gets louder (the fraud verdict's dot breathes); the rest stays gray.
5. **Apple physics.** Spring on the way in, quick on the way out. No long blurs, glows or bounces everywhere.
6. **Plain neutral Spanish.** The audience is non-technical, on a low-end phone with prepaid data: short words, big targets, one main action per screen.

## The home (its own voice)

One screen, no scroll (`h-dvh`, `overflow-hidden`). Little on screen, all of it moving, subtly:

- The nav: mark + name on the left; the companies page (which links the open data) as gray text and the search as a white `SoftPill` on the right.
- The headline in the display serif (`font-display`), centered, two lines ("Un · mundo · / sin · fraude."), with the official app icons of brands impersonated in the open data in the visitor's country set between the words, full-bleed (the icon is the tile), cycling one slot after another (`shared/IconHeadline.tsx`, icons in `public/impersonated/apps/`). Screen readers read the plain sentence (`aria-label`).
- One primary `InkPill` for the detected Android or Windows installer (WD-1). If none is available or the device is unsupported, it opens `/downloads`. Multiple installer variants require an explicit choice there. A quiet secondary link opens versions and other platforms when a direct installer is offered.
- The phone rising from the bottom edge where Cóndor stops a fake SMS (`shared/BlockScene live`, one CSS loop): a light frame, the sender's real mark (brands of the visitor's country, never mixed: the `/co/` or `/ec/` address says it, else the browser's time zone; `shared/country.ts`), and the block card popping up mid-screen (never at the foot: the edge crops it). Its width follows the viewport height so the card always shows. Two more phones blurred behind it, floating out of phase.
- From `lg`, two liquid-glass figures float over the blurred phones, counting up (`landing/Stat`, CSS `@property`), each with a bare colored glyph (no tile behind it): fraudulent sites, and frauds prevented once the apps report blocks (the impersonated brands until then). Real numbers only, from `shared/siteStats`; never estimates.
- No footer, no sections. If something new needs the home, something else leaves.

## Inner pages

```
Headline (PageHero, compact) ...........................
one line of what this page does
[ the search / the action ]
──────────────────────────────────────────────────────
● State word                                   (StatusLine)
the domain, big (defanged)
one line of what to do
──────────────────────────────────────────────────────
Label          value                           (Prop rows)
──────────────────────────────────────────────────────
```

- Reading column: `max-w-[760px] mx-auto`.
- **A verdict** (`search/components/Verdict`): the state as dot + word in its meaning color, the domain as the title, one line. Never a colored box.
- **Properties** (`ds/Props`): gray label `text-[14px] text-tertiary` (`w-[136px]` from `sm`), value `text-[15px]` ink, hairline between rows.
- **Dates in words** ("22 de noviembre de 2026"), never `dd/mm/yyyy`. Numbers `tabular-nums`, formatted with `Intl` (`es-CO`).

**`/companies`** speaks in the home's voice, since it is the other page that presents Cóndor: the icon headline, one `SoftPill` per thing a company can open (equal choices), and the two real counts in big figures.

**`/learn`** is one page: a serif headline, then each guide as a site page opens: the kind as dot + word, the address of a real case as the title, what happened, what to do and the source. Cases are only of the visitor's country; a guide without one there says the sign instead.

**`/how-it-works` and `/privacy`** take the home's display serif for their headline (`PageHero serif`), without icons: no brand belongs in those sentences.

## Malicious addresses

- Always defanged (`hxxps://pagos-emcali[.]st`), monospace, never a link, not selectable (`ds/Defanged`). The only external links on a site page are its public sources, and only `https`.

## Logo

One SVG (`ds/Logo`): the word _Cóndor_ in a book serif (Instrument Serif, outlined), with a condor gliding as the accent of its "ó", in `brand` red. No tile, no box behind it. The letters take the text color (ink on light, white on dark); `mono` paints the condor too (watermarks). The favicon (`public/logo.svg`) is the "ó" alone. Redraw both with `scripts/logo/draw.py`. Every variant, the GitHub banners and the social pieces: the brand kit in `brands/` (`scripts/brand/build.py`).

## Color

Tokens in `@theme` (`src/index.css`); never a hex value in a component except the brand tiles' data.

| Use                               | Token                                        |
| --------------------------------- | -------------------------------------------- |
| Main text                         | `ink` `#1d1d1f`                              |
| Secondary                         | `ink-soft` `#424245` · `secondary` `#6e6e73` |
| Tertiary (labels, meta)           | `tertiary` `#86868b`                         |
| Muted (placeholder, glyphs)       | `muted` `#aeaeb2` · `faint` `#c7c7cc`        |
| Controls                          | `control` · `control-hover` · `key`          |
| Hairline                          | `black/[.06]`                                |
| Interaction accent (links, focus) | `accent` `#0071e3`                           |

**Colors with meaning** (the only ones besides gray):

| Meaning                               | Tokens                                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Fraud (reported, confirmed)           | `danger` `#ff3b30` dot · `danger-ink` text                                                      |
| Legitimate (corrected false positive) | `safe` dot · `safe-ink` text                                                                    |
| Down / no reports                     | gray dot · `secondary` text                                                                     |
| Brand                                 | `brand` — only the condor of the logo                                                           |
| Impersonated brands                   | their real marks (`public/impersonated/`), on the home and `/companies` (`shared/data/apps.ts`) |

## Type

| Role          | Classes                                                                        |
| ------------- | ------------------------------------------------------------------------------ |
| Home headline | `font-display text-[clamp(2.9rem,…,6rem)] leading-[1.02] tracking-[-0.035em]`  |
| Page headline | `text-[clamp(2.25rem,…,4.5rem)] font-semibold leading-[1] tracking-[-0.045em]` |
| Verdict title | `text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-[-0.03em]`                |
| Body line     | `text-[17px] leading-[1.45] text-ink-soft`                                     |
| Row value     | `text-[15px] leading-6 tracking-[-0.01em]`                                     |
| Labels, meta  | `text-[13px]–[14px] text-tertiary`                                             |

Fonts: SF Pro on Apple devices, the platform's sans elsewhere (`font-sans`); the book serif for the home headline (`font-display`). No web fonts.

## Controls

- **Primary action**: `InkPill` (dark pill: on hover it lifts, a sheen crosses it and an arrow slides in).
- **Equal choices / quiet action**: `SoftPill` (white pill on a soft shadow).
- **Search**: `SearchBar` — a white capsule with a hairline that darkens on focus, never a colored glow; `/` focuses it, Esc clears.
- **Glass** (`ds/glass.ts` + `GlassHighlight`): only for chrome floating over moving content.

## Motion

- Spring in, ease-in out. General curve `ease-apple`, 200–500 ms; `ease-spring` for things that pop.
- A page's opening rises in (`animate-text-in`, staggered with `animationDelay`).
- Loops (the phone scene, the floating phones, the headline tile) are slow and small.
- `prefers-reduced-motion`: final state, no loops (global rule in `index.css` + `motion-reduce:` on each loop).
- Keyframes only inside `@theme` in `index.css`.

## Accessibility (WCAG 2.1 AA)

- Decorative glyphs `aria-hidden`; icon-only controls with `aria-label`.
- Color is never the only carrier: every state has its word.
- Visible focus everywhere (`:focus-visible` outline in the accent).
- Text over the scene stays out of it: the scene is a `figure` with an `aria-label` that says what it shows.

## Don't

- Gray cards or boxes framing content, figures or forms; cards inside cards; sections added "so it looks full".
- Decorative color, gradients behind text, glows, big shadows (except the phone's and the pills').
- Eyebrows and subtitles that repeat the title.
- Visible strings in JSX (all in `i18n/es.ts`); labels split over two lines.

## Antislop

Design explains, not text. If a glyph, a value or the layout already says it, don't write it. When in doubt: no text.

- No help text, reassuring text or marketing copy in the UI.
- No paragraphs explaining how to use a screen: if it needs instructions, redesign it.
- Labels of 1–3 words. Buttons with a concrete verb.
- No decorative emoji, no exclamation marks, no "✨", no "powered by AI".
- No redundancy: the same information never appears twice.
- Before adding something, try removing it. If nobody misses it, it stays out.
- Review with your own eyes: screenshot the page (desktop and a 390 px phone), judge it against this file, fix, repeat.
