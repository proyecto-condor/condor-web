# `landing/` · Home

One screen, no scroll (`DESIGN.md` › The home): `Home` lays it out around `shared/BlockScene`, `Stat` is a figure floating beside it. The brands each country's phones show: `shared/data/brands.ts`.

`DevicePills` are the home's two device pills. They render the same markup prerendered and hydrated (both open `/downloads`); after hydration the visitor's own device links straight to its installer when there is exactly one. The OS is read locally, no user agent is transmitted.
