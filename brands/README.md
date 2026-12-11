# Brand kit

Proyecto Cóndor's logo, GitHub images and social pieces. Every file is an SVG with its text outlined (it renders the
same anywhere, no font needed) plus its PNG. All of it comes from one script, `scripts/brand/build.py`: change the
script, not the files.

The look and its reasons live in [`DESIGN.md`](../DESIGN.md): calm, a lot of white, ink and grays, color only when it
means something.

## What is here

| Folder    | Files                                                                                                                                                                                                                                                                          |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `logo/`   | `wordmark-*` (the word _Cóndor_), `mark-*` (the "ó" alone), each in `ink`, `white`, `mono-ink`, `mono-white`; SVG + PNG `@1x`/`@2x` (transparent). `wordmark-auto.svg` switches ink/white with the viewer's color scheme (READMEs). `app-icon-light`/`app-icon-dark`, 1024 px. |
| `github/` | `banner-<repo>.svg/png` (1280×400, PNG at 2x, transparent, for the README; `-dark` for GitHub's dark mode) and `social-preview-<repo>.svg/png` (1280×640, the repo's link preview).                                                                                            |
| `social/` | Ads, one idea each: `mundo-sin-fraude-*`, `sitio-bloqueado-*`, `enlace-raro-*`, `datos-abiertos-*`, `header-1500x500` (X, LinkedIn). The size is in the file name.                                                                                                             |

## The logo

The word _Cóndor_ set in Instrument Serif, outlined, with a condor gliding as the accent of its "ó". The mark is that
"ó" alone (favicon, avatars, small places).

- **Wordmark** by default. The **mark** only where the word does not fit or the name is already next to it.
- **Clear space**: around the logo, at least the height of the "o" of _Cóndor_ (about half the wordmark's height).
- **Minimum size**: wordmark 72 px wide on screen (18 mm in print); mark 16 px.
- **On light**: `ink` letters, condor in brand red. **On dark**: `white` letters, condor in `#f0443f` (the same red,
  lifted so it holds on dark).
- **Mono** (`mono-ink`, `mono-white`): one color for everything, for watermarks, stamps and one-ink printing.

### Don't

- Put a tile, box, circle or badge behind the logo. The app icon is the only exception.
- Recolor the condor (other than the mono versions), or the letters (other than ink or white).
- Stretch, skew, rotate, outline or add shadows or gradients to it.
- Retype the word in another font, or move the condor.
- Place it on busy photos or on a color that is not white, ink or very dark.

## Colors

| Role                        | Hex       |
| --------------------------- | --------- |
| Ink (text, letters)         | `#1d1d1f` |
| Secondary text              | `#6e6e73` |
| Tertiary text               | `#86868b` |
| Paper                       | `#ffffff` |
| Brand red (only the condor) | `#c21f26` |
| Brand red on dark           | `#f0443f` |
| Danger (fraud)              | `#ff3b30` |
| Safe (legitimate)           | `#34c759` |

Red and green only mean fraud and safe. The brand red is only the condor.

## Type

- **Display** (headlines, the word): [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) (OFL).
- **Text** (UI, body): the system sans (SF Pro on Apple, the platform's elsewhere). In these images, where text is
  outlined, [Inter](https://rsms.me/inter/) (OFL) stands in.

## Social pieces

- Neutral Spanish, short. No emoji, no exclamation marks.
- Real facts only. The counts (`368 sitios`, `71 marcas`) come from `src/shared/data/site-stats.json` at build time,
  with the month they were taken. The apps say **"Pronto"** until they ship.
- Malicious addresses always defanged (`pagos-emcali[.]st`). Impersonated brands appear with their real mark
  (`public/impersonated/`), stamped out, never as if they endorsed Cóndor.
- Safe zones. **9:16** (1080×1920): essentials inside x 60–940, y 285–1440, text ≥ 48 px. **16:9** (1920×1080):
  192 px sides, 108 px top, bottom 15 % free, key content in the central 1080×1080, text ≥ 36 px. The phone mockups'
  interface text is an illustration and stays smaller.

## Regenerate

```sh
python3 -m venv /tmp/brand && /tmp/brand/bin/pip install fonttools uharfbuzz
mkdir -p /tmp/fonts && cd /tmp/fonts
curl -LO https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf
curl -L -o Inter.ttf 'https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf'
for w in 400 500 600 700; do /tmp/brand/bin/fonttools varLib.instancer Inter.ttf wght=$w opsz=32 -o Inter-$w.ttf; done
cd - && CONDOR_FONTS=/tmp/fonts /tmp/brand/bin/python scripts/brand/build.py   # or a prefix: … build.py social/
```

Needs `rsvg-convert` (librsvg) for the PNGs. The logo's shapes are read from `src/ds/Logo.tsx` and `public/logo.svg`
(drawn by `scripts/logo/draw.py`), so a new logo flows into the whole kit on the next build. After a build, look at
every PNG before committing.
