"""The site's computed figures (public/figures/*.svg). Each figure is recomputed from scratch.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/figures/make_figures.py [name ...]
(names: hardy-z, g-normalised, chebyshev-psi, l-functions-line, sato-tate, error-balance, hilbert-det, landau-toy)
"""
import importlib.util
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "public", "figures")
spec = importlib.util.spec_from_file_location("svgplot", os.path.join(HERE, "svgplot.py"))
sp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sp)
EULER_GAMMA = 0.57721566490153286061


def out(name):
    return os.path.join(OUT, name + ".svg")


def sieve_lambda(N):
    flags = bytearray([1]) * (N + 1)
    flags[0] = flags[1] = 0
    for p in range(2, math.isqrt(N) + 1):
        if flags[p]:
            flags[p * p::p] = bytearray(len(range(p * p, N + 1, p)))
    lam = {}
    for p in range(2, N + 1):
        if flags[p]:
            q, lp = p, math.log(p)
            while q <= N:
                lam[q] = lp
                q *= p
    return lam, flags


def hardy_z():
    import mpmath as mp
    ts = [i * 0.05 for i in range(0, 1201)]
    zs = [float(mp.siegelz(t)) for t in ts]
    zeros = [float(mp.zetazero(n).imag) for n in range(1, 11)]
    p = sp.Plot(xlabel="t", ylabel="Z(t)", legend="tl")
    p.line(ts, zs, 0, label="Hardy Z(t) = e^(iθ(t)) ζ(1/2 + it)")
    p.points(zeros, [0] * len(zeros), 1, label="zeros 1/2 + iγ")
    p.hline(0)
    sp.save(p, out("hardy-z"), xrange=(0, 60))


def g_normalised():
    N = 10_000_000
    lam, _ = sieve_lambda(N)
    B = 2 + EULER_GAMMA - math.log(4 * math.pi)
    A = psi = 0.0
    xs, rs = [], []
    nxt = 10.0
    for n in range(2, N + 1):
        if n in lam:
            A += lam[n] / n
            psi += lam[n]
        if n >= nxt:
            g = n * A - psi - n * math.log(n) + (1 + EULER_GAMMA) * n
            u2 = 1.0 / (n * n)
            tail = sum(u2 ** k / (2 * k * (2 * k + 1)) for k in range(1, 6))
            xs.append(n)
            rs.append((g - math.log(2 * math.pi) + tail) / math.sqrt(n))
            nxt *= 1.004
    p = sp.Plot(xlabel="x (log scale)", ylabel="(G(x) − log 2π + T(x)) / √x", xlog=True, legend="bl")
    p.line(xs, rs, 0, width=1.0, label="computed")
    p.hline(B, sp.COLORS[1], "5 3", label="±(2+γ−log 4π)")
    p.hline(-B, sp.COLORS[1], "5 3")
    p.hline(0)
    sp.save(p, out("g-normalised"), xrange=(10, N), yrange=(-0.06, 0.06))


def chebyshev_psi():
    N = 100_000
    lam, flags = sieve_lambda(N)
    psi = theta = 0.0
    xs, ps, ts, bs = [], [], [], []
    for n in range(2, N + 1):
        if n in lam:
            psi += lam[n]
            if flags[n]:
                theta += lam[n]
        if n % 50 == 0:
            xs.append(n)
            ps.append(psi - n)
            ts.append(theta - n)
            bs.append(math.sqrt(n) * math.log(n) ** 2 / (8 * math.pi))
    p = sp.Plot(xlabel="x", ylabel="error", legend="bl")
    p.line(xs, bs, sp.GREY, dash="4 3", label="±√x log²x / 8π")
    p.line(xs, [-b for b in bs], sp.GREY, dash="4 3")
    p.line(xs, ps, 0, width=1.0, label="ψ(x) − x")
    p.line(xs, ts, 1, width=1.0, label="θ(x) − x")
    sp.save(p, out("chebyshev-psi"), xrange=(0, N))


def l_functions_line():
    import mpmath as mp
    mp.mp.dps = 15
    chars = {"χ mod 4": [0, 1, 0, -1], "χ mod 5 (real)": [0, 1, -1, -1, 1], "χ mod 3": [0, 1, -1]}
    ts = [i * 0.05 for i in range(0, 601)]
    p = sp.Plot(xlabel="t", ylabel="|L(1/2 + it, χ)|")
    for k, (name, chi) in enumerate(chars.items()):
        vals = [abs(complex(mp.dirichlet(mp.mpc(0.5, t), chi))) for t in ts]
        p.line(ts, vals, k, width=1.2, label=name)
    sp.save(p, out("l-functions-line"), xrange=(0, 30))


def sato_tate():
    p = 199
    chi = [-1] * p
    chi[0] = 0
    for x in range(1, p):
        chi[x * x % p] = 1
    cubes = [x * x * x % p for x in range(p)]
    counts = {}
    total = 0
    for a in range(p):
        base = [(cubes[x] + a * x) % p for x in range(p)]
        for b in range(p):
            if (4 * a ** 3 + 27 * b * b) % p == 0:
                continue
            ap = -sum(chi[(v + b) % p] for v in base)
            counts[ap] = counts.get(ap, 0) + 1
            total += 1
    # Bins of two consecutive values of a_p: a_p is even exactly when the curve has a point of
    # order 2, so single values alternate between high and low counts.
    r = 2 * math.sqrt(p)
    lo = min(counts) - (1 if min(counts) % 2 == 0 else 0)
    edges, dens = [], []
    for k in range(lo, -lo + 1, 2):
        edges.append((k - 0.5) / r)
        dens.append((counts.get(k, 0) + counts.get(k + 1, 0)) / total * r / 2)
    edges.append((k + 1.5) / r)
    xs = [-1 + i / 200 for i in range(401)]
    plot = sp.Plot(xlabel="t = aₚ / 2√p", ylabel="density", legend="tr")
    plot.bars(edges, dens, 0, label=f"all {total:,} curves y² = x³ + ax + b over 𝔽₁₉₉")
    plot.line(xs, [2 / math.pi * math.sqrt(max(0.0, 1 - x * x)) for x in xs], 1, width=1.8, label="Sato–Tate density (2/π)√(1−t²)")
    sp.save(plot, out("sato-tate"), xrange=(-1.05, 1.05), yrange=(0, 0.85))


def error_balance():
    x = 1e24
    ms = [10 ** (i / 50) for i in range(0, 24 * 50 + 1)]
    p = sp.Plot(xlabel="chain length m (log scale)", ylabel="log₁₀ E(m),  x = 10²⁴", xlog=True, legend="bl")
    for k, (beta, name) in enumerate([(0.0, "per-step cost 1"), (0.05, "per-step cost x⁰·⁰⁵"), (1 / 3, "per-step cost x¹ᐟ³")]):
        p.line(ms, [math.log10(x / m + m * x ** beta) for m in ms], k, label=name)
    p.hline(12, sp.GREY, "4 3", label="exponent 1/2 (log₁₀ √x = 12)")
    sp.save(p, out("error-balance"), xrange=(1, 1e24), yrange=(8, 26))


def hilbert_det():
    def c(n):
        r = 0.0
        for k in range(1, n):
            r += math.lgamma(k + 1)
        return r
    ns = list(range(2, 401))
    vals = [-(4 * c(n) - c(2 * n)) / n ** 2 for n in ns]
    p = sp.Plot(xlabel="n", ylabel="−log det Hₙ / n²", legend="br")
    p.line(ns, vals, 0, width=1.6, label="Gram matrix Hₙ of 1, x, …, xⁿ⁻¹ in L²[0,1]")
    p.hline(math.log(4), sp.COLORS[1], "5 3", label="limit log 4")
    sp.save(p, out("hilbert-det"), xrange=(0, 400), yrange=(0.6, 1.45))


def landau_toy():
    L2 = math.log(2)

    def g(x):
        K = math.floor(math.log2(x))
        low = (2 ** (0.75 * (K + 1)) - 2 ** 0.75) / (2 ** 0.75 - 1)
        return L2 * (low + x * 2 ** (-(K + 1) / 4) / (1 - 2 ** -0.25))
    us = [40 + i / 400 for i in range(1201)]
    p = sp.Plot(xlabel="log₂ x", ylabel="G_f(x) / x³ᐟ⁴")
    p.line(us, [g(2 ** u) / 2 ** (0.75 * u) for u in us], 0, width=1.6, label="f(s) = 1 − 2^(3/4 − s)")
    p.hline(16 / 3, sp.COLORS[1], "5 3", label="residue 16/3 at the real zero 3/4")
    sp.save(p, out("landau-toy"), xrange=(40, 43), yrange=(5.30, 5.39))


FIGURES = {"hardy-z": hardy_z, "g-normalised": g_normalised, "chebyshev-psi": chebyshev_psi, "l-functions-line": l_functions_line,
           "sato-tate": sato_tate, "error-balance": error_balance, "hilbert-det": hilbert_det, "landau-toy": landau_toy}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name in (sys.argv[1:] or FIGURES):
        FIGURES[name]()
