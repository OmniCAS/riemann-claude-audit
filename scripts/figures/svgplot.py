"""A small SVG plotter for the site's figures (no dependencies).

Figures are shown as <img>, so they cannot follow the page's theme switch; they use a transparent
background, mid-grey axes and text, and series colours readable on the light and the dark theme.
"""
import math

GREY = "#8a8f98"
COLORS = ["#14958a", "#d0782f", "#6d6fd8", "#c2478f"]
FONT = "font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-size:12px"


def nice_ticks(lo, hi, n=5):
    span = hi - lo
    step = 10 ** math.floor(math.log10(span / n))
    for m in (1, 2, 2.5, 5, 10):
        if span / (step * m) <= n:
            step *= m
            break
    start = math.ceil(lo / step) * step
    ticks, t = [], start
    while t <= hi + 1e-12 * span:
        ticks.append(round(t, 12))
        t += step
    return ticks


def fmt(v):
    """A tick label (SVG text content, exponents as superscripts)."""
    if abs(v) >= 1e4 or (0 < abs(v) < 1e-3):
        e = int(math.floor(math.log10(abs(v)) + 1e-9))
        m = v / 10 ** e
        sup = f'10<tspan dy="-5" style="font-size:9px">{e}</tspan><tspan dy="5"> </tspan>'
        return sup if abs(m - 1) < 1e-9 else f"{m:g}·" + sup
    return f"{v:g}"


class Plot:
    def __init__(self, width=640, height=300, xlabel="", ylabel="", xlog=False, title="", legend="tr"):
        self.w, self.h, self.xlabel, self.ylabel, self.xlog, self.title = width, height, xlabel, ylabel, xlog, title
        self.legend_at = legend
        self.ml, self.mr, self.mt, self.mb = 58, 16, 18 if not title else 34, 42
        self.items, self.legend = [], []
        self.xr = self.yr = None

    def _tx(self, x):
        x0, x1 = self.xr
        if self.xlog:
            x, x0, x1 = math.log10(x), math.log10(x0), math.log10(x1)
        return self.ml + (x - x0) / (x1 - x0) * (self.w - self.ml - self.mr)

    def _ty(self, y):
        y0, y1 = self.yr
        return self.h - self.mb - (y - y0) / (y1 - y0) * (self.h - self.mt - self.mb)

    def line(self, xs, ys, color=0, width=1.4, dash=None, label=None):
        self.items.append(("line", xs, ys, COLORS[color] if isinstance(color, int) else color, width, dash))
        if label:
            self.legend.append((label, COLORS[color] if isinstance(color, int) else color, dash))

    def points(self, xs, ys, color=1, r=2.6, label=None):
        self.items.append(("points", xs, ys, COLORS[color] if isinstance(color, int) else color, r, None))
        if label:
            self.legend.append((label, COLORS[color] if isinstance(color, int) else color, "dot"))

    def bars(self, edges, heights, color=0, label=None):
        self.items.append(("bars", edges, heights, COLORS[color] if isinstance(color, int) else color, 0, None))
        if label:
            self.legend.append((label, COLORS[color] if isinstance(color, int) else color, "bar"))

    def hline(self, y, color=GREY, dash="4 3", label=None):
        self.items.append(("hline", None, y, color, 1, dash))
        if label:
            self.legend.append((label, color, dash))

    def svg(self, xrange=None, yrange=None, xticks=None, yticks=None):
        xs = [x for it in self.items if it[0] != "hline" for x in it[1]]
        ys = [y for it in self.items if it[0] in ("line", "points") for y in it[2]] + \
             [y for it in self.items if it[0] == "bars" for y in it[2]] + [it[2] for it in self.items if it[0] == "hline"]
        self.xr = xrange or (min(xs), max(xs))
        lo, hi = yrange or (min(ys), max(ys))
        if not yrange:
            pad = 0.06 * (hi - lo or 1)
            lo, hi = lo - pad, hi + pad
        self.yr = (lo, hi)
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}" role="img">',
               f'<style>text{{{FONT};fill:{GREY}}}</style>']
        if self.title:
            out.append(f'<text x="{self.ml}" y="18" style="font-size:13px">{self.title}</text>')
        x0, x1 = self.ml, self.w - self.mr
        y0, y1 = self.h - self.mb, self.mt
        out.append(f'<path d="M{x0} {y1}V{y0}H{x1}" fill="none" stroke="{GREY}" stroke-width="1"/>')
        if self.xlog:
            a, b = math.ceil(math.log10(self.xr[0]) - 1e-9), math.floor(math.log10(self.xr[1]) + 1e-9)
            step = max(1, math.ceil((b - a + 1) / 9))
            xt = xticks or [10 ** k for k in range(a, b + 1, step)]
        else:
            xt = xticks or nice_ticks(*self.xr)
        for t in xt:
            px = self._tx(t)
            out.append(f'<path d="M{px:.1f} {y0}v4" stroke="{GREY}"/><text x="{px:.1f}" y="{y0 + 17}" text-anchor="middle">{fmt(t)}</text>')
        for t in (yticks or nice_ticks(*self.yr)):
            py = self._ty(t)
            out.append(f'<path d="M{x0} {py:.1f}h-4" stroke="{GREY}"/><path d="M{x0} {py:.1f}H{x1}" stroke="{GREY}" stroke-opacity="0.18"/>'
                       f'<text x="{x0 - 7}" y="{py + 4:.1f}" text-anchor="end">{fmt(t)}</text>')
        out.append(f'<text x="{(x0 + x1) / 2}" y="{self.h - 6}" text-anchor="middle">{self.xlabel}</text>')
        out.append(f'<text transform="translate(14 {(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">{self.ylabel}</text>')
        out.append(f'<clipPath id="c"><rect x="{x0}" y="{y1}" width="{x1 - x0}" height="{y0 - y1}"/></clipPath><g clip-path="url(#c)">')
        for kind, a, b, color, width, dash in self.items:
            if kind == "line":
                d = "M" + " L".join(f"{self._tx(x):.1f} {self._ty(y):.1f}" for x, y in zip(a, b))
                out.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}"' + (f' stroke-dasharray="{dash}"' if dash else "") + ' stroke-linejoin="round"/>')
            elif kind == "points":
                out.extend(f'<circle cx="{self._tx(x):.1f}" cy="{self._ty(y):.1f}" r="{width}" fill="{color}"/>' for x, y in zip(a, b))
            elif kind == "bars":
                for (l, r), hgt in zip(zip(a, a[1:]), b):
                    px, pr, py = self._tx(l), self._tx(r), self._ty(hgt)
                    out.append(f'<rect x="{px:.1f}" y="{py:.1f}" width="{max(pr - px - 1, 0.5):.1f}" height="{max(self._ty(self.yr[0]) - py, 0):.1f}" fill="{color}" fill-opacity="0.55"/>')
            elif kind == "hline":
                py = self._ty(b)
                out.append(f'<path d="M{x0} {py:.1f}H{x1}" stroke="{color}" stroke-width="1.2" stroke-dasharray="{dash}"/>')
        out.append("</g>")
        # Legend: symbols at the edge of the plot, text beside them (no width estimate needed).
        right = self.legend_at.endswith("r")
        top = self.legend_at.startswith("t")
        sx = x1 - 26 if right else x0 + 10
        ly = y1 + 14 if top else y0 - 10 - 17 * (len(self.legend) - 1)
        for label, color, dash in self.legend:
            if dash == "dot":
                sym = f'<circle cx="{sx + 9}" cy="{ly - 4}" r="3" fill="{color}"/>'
            elif dash == "bar":
                sym = f'<rect x="{sx + 3}" y="{ly - 9}" width="12" height="9" fill="{color}" fill-opacity="0.55"/>'
            else:
                sym = f'<path d="M{sx} {ly - 4}h18" stroke="{color}" stroke-width="2"' + (f' stroke-dasharray="{dash}"' if dash else "") + "/>"
            tx, anchor = (sx - 6, "end") if right else (sx + 24, "start")
            out.append(sym + f'<text x="{tx}" y="{ly}" text-anchor="{anchor}" style="paint-order:stroke;stroke:rgba(128,128,128,0.0)">{label}</text>')
            ly += 17
        out.append("</svg>")
        return "\n".join(out)


def save(plot, path, **kw):
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(plot.svg(**kw) + "\n")
    print("wrote", path)
