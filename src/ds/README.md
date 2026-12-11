# `ds/` · Design system

Copied from Talkia's front (`employees/frontend/src/ds`) and adapted to Cóndor's tokens. No domain: nothing here imports from the site, and labels come in as props.

`Pill` (`InkPill`, the primary action) · `SoftPill` (white pill, equal choices) · `SearchBar` · `Headline` (`PageHero`) · `Props` (`PropList`, `Prop`) · `StatusLine` (state as dot + word) · `Defanged` (malicious address, never a link) · `Logo` · `Arrow` · `glass` + `GlassHighlight`.

A component moves here when it is generic for real, not because two pages look alike today. A prop only one page understands goes back to that page.
