"""Text as SVG paths: shaped with HarfBuzz (kerning, ligatures), outlined with fontTools. Files render the same
anywhere, with no font installed. Fonts live in $CONDOR_FONTS (see brands/README.md)."""

import os
import re

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

FONTS = os.environ.get('CONDOR_FONTS', os.path.join(os.path.dirname(__file__), 'fonts'))


def _num(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


class Face:
    def __init__(self, file):
        path = os.path.join(FONTS, file)
        self.tt = TTFont(path)
        self.glyphs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.upm = self.tt['head'].unitsPerEm
        self.cap = self.tt['OS/2'].sCapHeight / self.upm
        self.xh = self.tt['OS/2'].sxHeight / self.upm
        self.hb = hb.Font(hb.Face(hb.Blob.from_file_path(path)))

    def _shape(self, text):
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {'kern': True, 'liga': True})
        return zip(buf.glyph_infos, buf.glyph_positions)

    def width(self, text, size, tracking=0.0):
        """Advance width in px; `tracking` in em, like CSS letter-spacing."""
        k = size / self.upm
        return sum(p.x_advance * k + tracking * size for _, p in self._shape(text)) - tracking * size

    def path(self, text, size, x, y, tracking=0.0, anchor='start'):
        """The `d` of `text` set at `size` px with its baseline at `y`. `anchor`: start, middle or end."""
        k = size / self.upm
        w = self.width(text, size, tracking)
        x -= {'start': 0, 'middle': w / 2, 'end': w}[anchor]
        out = []
        for info, pos in self._shape(text):
            pen = SVGPathPen(self.glyphs, ntos=_num)
            gx, gy = x + pos.x_offset * k, y - pos.y_offset * k
            self.glyphs[self.order[info.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, gx, gy)))
            out.append(pen.getCommands())
            x += pos.x_advance * k + tracking * size
        return re.sub(r'\s+', ' ', ' '.join(c for c in out if c))


SERIF = Face('InstrumentSerif-Regular.ttf')
SANS = {w: Face(f'Inter-{w}.ttf') for w in (400, 500, 600, 700)}
