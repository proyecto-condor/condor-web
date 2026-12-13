# 0004 · What changes together lives together

- **Status:** Accepted
- **Date:** 2026-12-10

Taken from Talkia's front-end ADR 0001 (itself from the [untangle-codebase](https://github.com/caldoai/skills/blob/main/skills/untangle-codebase/SKILL.md) skill). We adopt the question and the rules, not a big-bang refactor: each improvement lands in the change that touches that page or component.

## The question

Before adding, moving or sharing code: **do these pieces change together?** What changes together lives together; what changes for different reasons is not tied; everything depends on what changes less than it does.

## How the site is laid out

- **Areas**: `landing/`, `search/`, `report/`, `companies/`, each with its components, `rules/` and `data/` next to the page that uses them. Imports are relative inside an area and `@/…` between layers.
- **Dependency direction**: `ds/` has no domain and imports nothing from the site. `shared/` (site chrome, paths, things two areas need) never imports an area. Areas never import each other: what two areas need moves down to `shared/`. Only `src/resolvePage.tsx` (the composition root) and the entries know every area. oxlint enforces all of it (`no-restricted-imports` overrides in `.oxlintrc.json`).
- **One source**: routes and outside links in `shared/paths.ts`; every visible string in `i18n/es.ts`; colors, fonts and animations as `@theme` tokens in `index.css`.
- Something moves to `ds/` when it is truly generic, not because two pages look alike today.

## Three mistakes to watch in every change

**Hidden coupling**: pieces that must change together without the code showing it.

- Copies of a list or a value (statuses, labels, colors of a state): one exported array everyone reads.
- A component reading `localStorage`, a global or the URL that another writes: the owner exports a hook (`useQueryParam`).
- A call order or a prop you "have to know" to pass: make the type demand it.

**Needless coupling**: pieces tied together that change for different reasons.

- A `ds/` component with a prop only one page understands: that variant goes back to the page (composition or `className`).
- A component reacting to another one's internals (its DOM, its state).

**Leftovers**: pieces with no reason of their own to change.

- Wrappers that only pass props, props for something that never varies, components or strings nobody uses. Delete them.

## Special cases

A `setTimeout` to wait for focus or an animation, an `if` for one route or one id, an empty `catch`, a global flag so a component doesn't do something: each one is a requirement the design doesn't cover. Before adding one, look for the design change that makes it unnecessary. If it stays, it gets a comment with the external cause.

## Comments

- Remove the ones that repeat the code.
- Keep the ones about something outside that the code can't show (`// a domain has dots: without the slash static hosts read it as an extension`).

## When a change is done

- Did it land in one place? If it touched several folders for one reason, there's a hidden coupling to note or fix.
- Does a new import point at something more volatile (`ds/` → an area, `shared/` → an area)?
- Did I add a special case? Why doesn't the design cover it?
