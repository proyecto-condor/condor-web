"""Cóndor's brand kit: logo variants, GitHub banners and social pieces, as SVG (text outlined) + PNG, into brands/.

    CONDOR_FONTS=/path/to/fonts python scripts/brand/build.py [only-this-prefix]

Needs fonttools, uharfbuzz and rsvg-convert. See brands/README.md.
"""

import base64
import json
import os
import re
import subprocess
import sys

from outline import SANS, SERIF

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'brands')
ONLY = sys.argv[1] if len(sys.argv) > 1 else ''

INK, INK_SOFT, SECONDARY, TERTIARY, MUTED = '#1d1d1f', '#424245', '#6e6e73', '#86868b', '#aeaeb2'
KEY, WHITE, ACCENT = '#f5f5f7', '#ffffff', '#0071e3'
BRAND, BRAND_ON_DARK = '#c21f26', '#f0443f'
DANGER, DANGER_INK, SAFE = '#ff3b30', '#d70015', '#34c759'
STATS = json.load(open(os.path.join(ROOT, 'src/shared/data/site-stats.json')))

# --- the logo, from its single sources: src/ds/Logo.tsx (the word) and public/logo.svg (the mark)
_logo = open(os.path.join(ROOT, 'src/ds/Logo.tsx')).read()
LETTERS = re.search(r"const LETTERS =\s*'([^']+)'", _logo).group(1)
CONDOR = re.search(r"const CONDOR =\s*'([^']+)'", _logo).group(1)
WORD_W, WORD_H = map(int, re.search(r'viewBox="0 0 (\d+) (\d+)"', _logo).groups())
_mark = open(os.path.join(ROOT, 'public/logo.svg')).read()
MARK_O, MARK_BIRD = re.findall(r' d="([^"]+)"', _mark)
MARK_S = int(re.search(r'viewBox="0 0 (\d+)', _mark).group(1))
# the mark's ink box inside its square (the "o" and the condor above it)
MARK_BOX = (288, 67, 666, 882)


def word(x, y, h, ink=INK, bird=BRAND):
    """The wordmark with its top-left at x, y and height h."""
    k = h / WORD_H
    return (
        f'<g transform="translate({x:.1f} {y:.1f}) scale({k:.5f})">'
        f'<path fill="{ink}" d="{LETTERS}"/><path fill="{bird}" d="{CONDOR}"/></g>'
    )


def word_w(h):
    return WORD_W * h / WORD_H


def mark(x, y, size, ink=INK, bird=BRAND):
    """The mark in its square, top-left at x, y."""
    k = size / MARK_S
    return (
        f'<g transform="translate({x:.1f} {y:.1f}) scale({k:.5f})">'
        f'<path fill="{ink}" d="{MARK_O}"/><path fill="{bird}" d="{MARK_BIRD}"/></g>'
    )


def text(s, size, x, y, fill=INK, face=None, anchor='start', tracking=0.0, weight=400):
    f = face or SANS[weight]
    return f'<path fill="{fill}" d="{f.path(s, size, x, y, tracking, anchor)}"/>'


def serif(s, size, x, y, fill=INK, anchor='middle', tracking=-0.015):
    return text(s, size, x, y, fill, SERIF, anchor, tracking)


def svg(w, h, body, bg=WHITE, defs=''):
    back = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" '
        f'width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{defs}{BLURS}</defs>{back}{body}</svg>\n'
    )


BLURS = ''.join(
    f'<filter id="b{s}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{s}"/></filter>'
    for s in (4, 8, 12, 16, 24, 32, 48)
)


def shadow(x, y, w, h, r, dy, blur, spread, alpha):
    """A CSS-like box-shadow: a blurred black rounded rect under the element."""
    return (
        f'<rect x="{x - spread:.1f}" y="{y + dy - spread:.1f}" width="{w + 2 * spread:.1f}" '
        f'height="{h + 2 * spread:.1f}" rx="{r + spread:.1f}" fill="#000" opacity="{alpha}" filter="url(#b{blur})"/>'
    )


def card(x, y, w, h, r, fill=WHITE, lift=1.0):
    """A white surface on a soft shadow and a hairline (the pills, the block card, the glass figures)."""
    return (
        shadow(x, y, w, h, r, 26 * lift, 24 if lift >= 1 else 16, -14 * lift, 0.3)
        + f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r:.1f}" fill="{fill}" '
        f'stroke="#000" stroke-opacity=".06" stroke-width="1.5"/>'
    )


_imgs = {}


def brand_img(name, x, y, size):
    if name not in _imgs:
        raw = open(os.path.join(ROOT, f'public/impersonated/{name}.png'), 'rb').read()
        _imgs[name] = 'data:image/png;base64,' + base64.b64encode(raw).decode()
    return f'<image x="{x:.1f}" y="{y:.1f}" width="{size:.1f}" height="{size:.1f}" xlink:href="{_imgs[name]}"/>'


def stamp(cx, cy, d):
    """The red ✕ that stamps an impersonated brand."""
    k = d / 24
    return (
        f'<g transform="translate({cx - d / 2:.1f} {cy - d / 2:.1f}) scale({k:.4f})">'
        f'<circle cx="12" cy="12" r="11" fill="{DANGER}" stroke="#fff" stroke-width="2"/>'
        f'<path d="m8 8 8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>'
    )


def tile(brand, x, baseline, em):
    """An impersonated brand's mark on a white tile, stamped out, playing a letter (landing/Headline.tsx)."""
    s, r = 0.7 * em, 0.19 * em
    y = baseline + 0.02 * em - s
    return (
        shadow(x, y, s, s, r, 0.06 * em, 8 if em < 200 else 12, -0.04 * em, 0.3)
        + f'<rect x="{x:.1f}" y="{y:.1f}" width="{s:.1f}" height="{s:.1f}" rx="{r:.1f}" fill="#fff" '
        f'stroke="#000" stroke-opacity=".08" stroke-width="{0.012 * em:.1f}"/>'
        + brand_img(brand, x + 0.11 * s, y + 0.11 * s, 0.78 * s)
        + stamp(x + s + 0.14 * em - 0.18 * em, y + s + 0.12 * em - 0.18 * em, 0.36 * em)
    )


def headline(cx, y1, em, brand='bancolombia', lines=2, fill=INK):
    """"Un mundo sin fraude", the "a" of fraude played by a stamped-out brand. y1 = first baseline."""
    tr = -0.015
    gap = 0.03 * em
    tw = 0.7 * em + 2 * gap
    a, b = SERIF.width('sin fr', em, tr), SERIF.width('ude', em, tr)
    out = []
    if lines == 2:
        out.append(serif('Un mundo', em, cx, y1, fill))
        y2 = y1 + 1.02 * em
        x = cx - (a + tw + b) / 2
    else:
        lead = SERIF.width('Un mundo ', em, tr)
        x = cx - (lead + a + tw + b) / 2
        out.append(serif('Un mundo', em, x, y1, fill, 'start'))
        x += lead
        y2 = y1
    out.append(serif('sin fr', em, x, y2, fill, 'start'))
    out.append(tile(brand, x + a + gap, y2, em))
    out.append(serif('ude', em, x + a + tw, y2, fill, 'start'))
    return ''.join(out)


SHIELD = 'M12 2.5 4.5 5.2v6c0 4.8 3.2 8.6 7.5 10.3 4.3-1.7 7.5-5.5 7.5-10.3v-6L12 2.5Z'


def shield(x, y, size, ok=False):
    k = size / 24
    glyph = (
        '<path d="m8.5 12.2 2.4 2.4 4.6-5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" '
        'stroke-linejoin="round" fill="none"/>'
        if ok
        else '<path d="m9 9 6 6M15 9l-6 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>'
    )
    return (
        f'<g transform="translate({x:.1f} {y:.1f}) scale({k:.4f})">'
        f'<path d="{SHIELD}" fill="{SAFE if ok else DANGER}"/>{glyph}</g>'
    )


SMS = {
    'emcali': ('EMCALI', ['Su factura vence hoy. Evite la', 'suspensión del servicio pagando', 'aquí:'], 'pagos-emcali[.]st', 'Emcali'),
    'nequi': ('Nequi', ['Tu cuenta será bloqueada.', 'Verifica tus datos en:'], 'nequi-verifica[.]com', 'Nequi'),
}


def phone(x, y, w, sms='emcali', blocked=True, card_gap=14, veil=0.12, compact=False):
    """compact: less room above the sender and no time line, for tight formats."""
    top = 34 if compact else 44
    """The light-frame phone where Cóndor stops a fake SMS (landing/BlockScene.tsx), drawn at width w."""
    k = w / 300
    h = w * 19 / 9
    sender, lines, link, brand = SMS[sms]
    sx, sy, sw, sh = x + 6 * k, y + 6 * k, w - 12 * k, h - 12 * k
    cid = f'scr{int(x)}{int(y)}'
    o = [
        f'<linearGradient id="fr{cid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/>'
        f'<stop offset="1" stop-color="#ececf0"/></linearGradient>',
        f'<clipPath id="{cid}"><rect x="{sx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{sh:.1f}" rx="{40 * k:.1f}"/></clipPath>',
        shadow(x, y, w, h, 46 * k, 30 * k, 32, -28 * k, 0.35),
        f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{46 * k:.1f}" fill="url(#fr{cid})" '
        f'stroke="#000" stroke-opacity=".07" stroke-width="{1 * k:.1f}"/>',
        f'<g clip-path="url(#{cid})">',
        f'<rect x="{sx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{sh:.1f}" fill="#fff"/>',
    ]
    # header: the sender
    hh = top * k + 44 * k + 6 * k + 16 * k + 12 * k
    o.append(f'<rect x="{sx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{hh:.1f}" fill="{KEY}"/>')
    o.append(f'<rect x="{sx:.1f}" y="{sy + hh:.1f}" width="{sw:.1f}" height="{1 * k:.1f}" fill="#000" fill-opacity=".06"/>')
    cx = x + w / 2
    ay = sy + top * k
    o.append(f'<circle cx="{cx:.1f}" cy="{ay + 22 * k:.1f}" r="{22 * k:.1f}" fill="#fff" stroke="#000" stroke-opacity=".06" stroke-width="{1 * k:.1f}"/>')
    o.append(brand_img(sms, cx - 16 * k, ay + 6 * k, 32 * k))
    o.append(text(sender, 12 * k, cx, ay + 44 * k + 6 * k + 12 * k, INK, anchor='middle', weight=500))
    # the message
    by = sy + hh + 16 * k
    if compact:
        by -= 22 * k
    else:
        o.append(text('Hoy 9:41', 10.5 * k, cx, by + 10 * k, TERTIARY, anchor='middle', weight=500))
    fs, lh = 13.5 * k, 13.5 * 1.32 * k
    bx, bt = sx + 14 * k, by + 10 * k + 8 * k + 4 * k
    rows = lines + [link]
    bw = max(SANS[400].width(r, fs, -0.01) for r in rows) + 28 * k
    bh = len(rows) * lh + 20 * k
    r = 18 * k
    o.append(
        f'<path fill="#e9e9eb" d="M{bx + r:.1f} {bt:.1f}H{bx + bw - r:.1f}A{r:.1f} {r:.1f} 0 0 1 {bx + bw:.1f} {bt + r:.1f}'
        f'V{bt + bh - r:.1f}A{r:.1f} {r:.1f} 0 0 1 {bx + bw - r:.1f} {bt + bh:.1f}H{bx + 6 * k:.1f}'
        f'A{6 * k:.1f} {6 * k:.1f} 0 0 1 {bx:.1f} {bt + bh - 6 * k:.1f}V{bt + r:.1f}A{r:.1f} {r:.1f} 0 0 1 {bx + r:.1f} {bt:.1f}Z"/>'
    )
    ty = bt + 10 * k + fs * 0.98
    for i, row in enumerate(rows):
        col = ACCENT if row == link else INK
        o.append(text(row, fs, bx + 14 * k, ty + i * lh, col, tracking=-0.01))
    lw = SANS[400].width(link, fs, -0.01)
    o.append(f'<rect x="{bx + 14 * k:.1f}" y="{ty + (len(rows) - 1) * lh + 2.5 * k:.1f}" width="{lw:.1f}" height="{1 * k:.1f}" fill="{ACCENT}" fill-opacity=".4"/>')
    if blocked:
        o.append(f'<rect x="{sx:.1f}" y="{sy:.1f}" width="{sw:.1f}" height="{sh:.1f}" fill="#000" fill-opacity="{veil}"/>')
        cxl, cw = sx + 12 * k, sw - 24 * k
        ct = bt + bh + card_gap * k
        why = ['Cóndor lo detuvo antes de que', 'abriera. No entregaste ningún dato.']
        ch = (20 + 56 + 12 + 19 * 1.25 + 4 + 16 + 8 + 2 * 13 * 1.35 + 16 + 16 + 20) * k
        o.append(shadow(cxl, ct, cw, ch, 26 * k, 24 * k, 24, -16 * k, 0.4))
        o.append(f'<rect x="{cxl:.1f}" y="{ct:.1f}" width="{cw:.1f}" height="{ch:.1f}" rx="{26 * k:.1f}" fill="#fff" stroke="#000" stroke-opacity=".05" stroke-width="{1 * k:.1f}"/>')
        yy = ct + 20 * k
        o.append(shield(cx - 28 * k, yy, 56 * k))
        yy += 56 * k + 12 * k + 19 * k
        o.append(text('Sitio bloqueado', 19 * k, cx, yy, INK, anchor='middle', weight=700, tracking=-0.02))
        yy += 4 * k + 16 * k
        o.append(text(f'Suplanta a {brand}', 13 * k, cx, yy, DANGER_INK, anchor='middle', weight=600))
        yy += 8 * k + 13 * k
        for i, row in enumerate(why):
            o.append(text(row, 13 * k, cx, yy + i * 13 * 1.35 * k, SECONDARY, anchor='middle'))
        yy += 13 * 1.35 * k + 16 * k
        o.append(word(cx - word_w(16 * k) / 2, yy, 16 * k, TERTIARY, TERTIARY))
    o.append('</g>')
    o.append(f'<rect x="{x + w / 2 - 0.15 * sw:.1f}" y="{sy + 0.016 * sh:.1f}" width="{0.3 * sw:.1f}" height="{0.3 * sw * 2 / 7:.1f}" rx="{0.15 * sw * 2 / 7:.1f}" fill="{INK}"/>')
    return ''.join(o)


def search_bar(x, y, w, h, value, placeholder=False, fs=None):
    k = h / 64
    o = [card(x, y, w, h, h / 2, lift=0.8)]
    ix, iy = x + 24 * k, y + h / 2 - 11 * k
    o.append(
        f'<g transform="translate({ix:.1f} {iy:.1f}) scale({22 * k / 24:.4f})" fill="none" stroke="{TERTIARY}" '
        f'stroke-width="2.25" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></g>'
    )
    fs = fs or 19 * k
    o.append(text(value, fs, ix + 22 * k + 16 * k, y + h / 2 + fs * 0.36, MUTED if placeholder else INK, tracking=-0.01))
    return ''.join(o)


# --- writing

def save(rel, content, png_scales=(1,)):
    if ONLY and not rel.startswith(ONLY):
        return
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write(content)
    base = path[:-4]
    for s in png_scales:
        png = base + ('' if len(png_scales) == 1 else f'@{s}x') + '.png'
        subprocess.run(['rsvg-convert', '-z', str(s), '-o', png, path], check=True)
    print(rel)


# --- logo

LOGO_VARIANTS = {
    'ink': (INK, BRAND),
    'white': (WHITE, BRAND_ON_DARK),
    'mono-ink': (INK, INK),
    'mono-white': (WHITE, WHITE),
}


def logos():
    for name, (ink, bird) in LOGO_VARIANTS.items():
        save(f'logo/wordmark-{name}.svg', svg(WORD_W, WORD_H, word(0, 0, WORD_H, ink, bird), bg=None)
             .replace(f'width="{WORD_W}" height="{WORD_H}"', 'width="480" height="161"'), (1, 2))
        x0, y0, x1, y1 = MARK_BOX
        pad = 40
        side = max(x1 - x0, y1 - y0) + 2 * pad
        body = f'<g transform="translate({side / 2 - (x0 + x1) / 2:.1f} {side / 2 - (y0 + y1) / 2:.1f})">{mark(0, 0, MARK_S, ink, bird)}</g>'
        save(f'logo/mark-{name}.svg', svg(side, side, body, bg=None)
             .replace(f'width="{side}" height="{side}"', 'width="256" height="256"'), (1, 2))
    # adaptive: ink on light, white on dark, following the viewer's color scheme (READMEs, favicons)
    auto = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="161" viewBox="0 0 {WORD_W} {WORD_H}">'
        f'<style>path{{fill:{INK}}}path+path{{fill:{BRAND}}}@media (prefers-color-scheme:dark)'
        f'{{path{{fill:{WHITE}}}path+path{{fill:{BRAND_ON_DARK}}}}}</style>'
        f'<path d="{LETTERS}"/><path d="{CONDOR}"/></svg>\n'
    )
    save('logo/wordmark-auto.svg', auto, ())
    # app icons: the only place a background is allowed
    for name, bg, ink, bird in (('light', WHITE, INK, BRAND), ('dark', INK, WHITE, BRAND_ON_DARK)):
        x0, y0, x1, y1 = MARK_BOX
        size = 1024
        k = 0.66 * size / (y1 - y0)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        body = f'<g transform="translate({size / 2:.1f} {size / 2 + 8:.1f}) scale({k:.4f}) translate({-cx} {-cy})">{mark(0, 0, MARK_S, ink, bird)}</g>'
        save(f'logo/app-icon-{name}.svg', svg(size, size, body, bg=bg))


# --- GitHub

REPOS = {
    'condor-web': 'Revisa enlaces y reporta fraudes',
    'condor-datos': 'La base abierta de sitios fraudulentos',
    'condor-apps': 'El escudo en tu celular',
    'condor-desktop': 'El escudo en tu computador',
    'condor-backend': 'Detecta, analiza, distribuye y denuncia',
}


def banner(repo, tagline, dark=False):
    """README banner, 1280×400, transparent: it sits on GitHub's own light or dark page."""
    w, h = 1280, 400
    ink, bird = (WHITE, BRAND_ON_DARK) if dark else (INK, BRAND)
    soft = '#8b949e' if dark else TERTIARY
    wh = 118
    o = [word(w / 2 - word_w(wh) / 2, 62, wh, ink, bird)]
    o.append(serif(tagline, 58, w / 2, 262, ink, tracking=-0.02))
    o.append(text(f'proyecto-condor / {repo}', 24, w / 2, 326, soft, anchor='middle', weight=500, tracking=0.01))
    return svg(w, h, ''.join(o), bg=None)


def social_preview(repo, tagline):
    """GitHub's social preview, 1280×640: what a shared link to the repo shows. GitHub asks for a 40 px margin."""
    w, h = 1280, 640
    wh = 170
    o = [word(w / 2 - word_w(wh) / 2, 120, wh)]
    o.append(serif(tagline, 76, w / 2, 410, tracking=-0.02))
    o.append(text(f'github.com/proyecto-condor/{repo}', 28, w / 2, 500, TERTIARY, anchor='middle', weight=500, tracking=0.005))
    return svg(w, h, ''.join(o))


def github():
    for repo, tagline in REPOS.items():
        # PNG at 2x (2560×800): sharp on high-density screens
        save(f'github/banner-{repo}.svg', banner(repo, tagline), (2,))
        save(f'github/banner-{repo}-dark.svg', banner(repo, tagline, dark=True), (2,))
        save(f'github/social-preview-{repo}.svg', social_preview(repo, tagline))


# --- social pieces (neutral Spanish, real facts only)

def signature(cx, y, h):
    return word(cx - word_w(h) / 2, y, h)


def lines(rows, size, cx, y, fill=SECONDARY, weight=500, lh=1.3):
    return ''.join(text(r, size, cx, y + i * size * lh, fill, anchor='middle', weight=weight, tracking=-0.01)
                   for i, r in enumerate(rows))


MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
          'noviembre', 'diciembre']


def social():
    import datetime

    sites, brands = STATS['sites'], STATS['brands']
    today = datetime.date.today()
    as_of = f'Cifras a {MONTHS[today.month - 1]} de {today.year}'

    # 1. Un mundo sin fraude: the home's headline, a real impersonated brand stamped out as the "a"
    save('social/mundo-sin-fraude-1080x1080.svg', svg(1080, 1080, ''.join([
        headline(540, 410, 168, 'bancolombia'),
        lines(['Gratis y de código abierto.'], 40, 540, 720),
        signature(540, 830, 76),
    ])))
    save('social/mundo-sin-fraude-1080x1350.svg', svg(1080, 1350, ''.join([
        headline(540, 520, 176, 'nequi'),
        lines(['Gratis y de código abierto.', 'Para Colombia y Ecuador.'], 42, 540, 830),
        signature(540, 1010, 80),
    ])))
    save('social/mundo-sin-fraude-1080x1920.svg', svg(1080, 1920, ''.join([
        headline(500, 700, 180, 'emcali'),
        lines(['Gratis y de código abierto.', 'Para Colombia y Ecuador.'], 50, 500, 1010),
        signature(500, 1210, 92),
    ])))
    save('social/mundo-sin-fraude-1920x1080.svg', svg(1920, 1080, ''.join([
        headline(960, 370, 190, 'davivienda'),
        lines(['Gratis y de código abierto.'], 40, 960, 680),
        signature(960, 760, 76),
    ])))
    save('social/header-1500x500.svg', svg(1500, 500, headline(790, 310, 124, 'bancolombia', lines=1)))

    # 2. The fake SMS, and Cóndor's block card over it
    def blocked_piece(w, h, cx, title_y, em, sub, sub_y, ph_w, ph_y, compact=False):
        o = [serif('Si es falso,', em, cx, title_y), serif('no abre.', em, cx, title_y + 1.02 * em)]
        o.append(lines(sub[1], sub[0], cx, sub_y))
        o.append(phone(cx - ph_w / 2, ph_y, ph_w, 'emcali', compact=compact))
        return svg(w, h, ''.join(o))

    save('social/sitio-bloqueado-1080x1350.svg', blocked_piece(
        1080, 1350, 540, 175, 112, (40, ['Pronto, gratis en tu celular y tu computador.']), 372, 520, 440))
    save('social/sitio-bloqueado-1080x1920.svg', blocked_piece(
        1080, 1920, 500, 370, 120, (48, ['Pronto, gratis en tu celular.']), 575, 520, 625, compact=True))

    # 3. Check a link before opening it (the site's search, live today)
    def check_piece(cx, y, em, bar_w, bar_h, bar_fs, sub):
        o = [serif('¿Te llegó un', em, cx, y), serif('enlace raro?', em, cx, y + 1.02 * em)]
        yy = y + 1.02 * em + sub * 2.1
        o.append(lines(['Revísalo antes de abrirlo.'], sub, cx, yy))
        by = yy + sub * 1.5
        o.append(search_bar(cx - bar_w / 2, by, bar_w, bar_h, 'pagos-emcali[.]st', fs=bar_fs))
        vy = by + bar_h + sub * 2
        dot = sub * 0.3
        label = 'Fraude reportado'
        lw = SANS[600].width(label, sub, -0.01)
        lx = cx - (lw + dot * 2 + sub * 0.4) / 2
        o.append(f'<circle cx="{lx + dot:.1f}" cy="{vy - sub * 0.36:.1f}" r="{dot:.1f}" fill="{DANGER}"/>')
        o.append(text(label, sub, lx + dot * 2 + sub * 0.4, vy, DANGER_INK, weight=600, tracking=-0.01))
        o.append(lines(['Suplanta a Emcali'], sub * 0.96, cx, vy + sub * 1.4, TERTIARY))
        return ''.join(o), vy + sub * 1.4

    body, end = check_piece(540, 250, 124, 720, 110, 36, 40)
    save('social/enlace-raro-1080x1080.svg', svg(1080, 1080, body + signature(540, end + 120, 68)))
    body, end = check_piece(500, 470, 150, 860, 140, 48, 50)
    save('social/enlace-raro-1080x1920.svg', svg(1080, 1920, body + signature(500, end + 130, 88)))

    # 4. The open data: real counts from src/shared/data/site-stats.json
    def figure(cx, y, n, label, size, label_size):
        dot = label_size * 0.28
        return (serif(f'{n}', size, cx, y, tracking=-0.01)
                + lines([label], label_size, cx, y + label_size * 2.0, SECONDARY))

    save('social/datos-abiertos-1080x1080.svg', svg(1080, 1080, ''.join([
        figure(540, 470, sites, 'sitios fraudulentos', 300, 46),
        lines([f'{brands} marcas suplantadas'], 46, 540, 670, SECONDARY),
        signature(540, 800, 72),
        lines([f'Datos abiertos, {as_of.lower()}'], 30, 540, 975, TERTIARY),
    ])))
    save('social/datos-abiertos-1920x1080.svg', svg(1920, 1080, ''.join([
        figure(700, 470, sites, 'sitios fraudulentos', 280, 44),
        figure(1220, 470, brands, 'marcas suplantadas', 280, 44),
        '<rect x="959" y="290" width="2" height="280" fill="#000" fill-opacity=".07"/>',
        lines([f'Datos abiertos, cada sitio con su fuente pública. {as_of}.'], 36, 960, 700, TERTIARY),
        signature(960, 770, 68),
    ])))

if __name__ == '__main__':
    logos()
    github()
    social()
