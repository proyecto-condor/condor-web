# Logo

`src/ds/Logo.tsx` (the word) and `public/logo.svg` (the "ó" alone, favicon) come from `draw.py`: the letters of
"Condor" outlined from Instrument Serif (OFL, `github.com/google/fonts/ofl/instrumentserif`) and a condor gliding as
the accent of the "ó", in the brand red.

```sh
python3 -m venv /tmp/v && /tmp/v/bin/pip install fonttools
curl -LO https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf
/tmp/v/bin/python draw.py 3.8 -9   # condor scale, tilt (degrees) → final-wordmark.svg, final-mark.svg
```

Then paste the two paths and the viewBox into `Logo.tsx`, and the mark into `public/logo.svg`.
