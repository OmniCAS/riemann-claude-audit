"""Zeros of the Riemann zeta function on the critical line up to height T.

Counts the sign changes of Hardy's function Z(t) on a grid of step h in [0, T] (each sign change
is a zero of zeta on the line Re s = 1/2), and compares the count with mpmath.nzeros(T), the
number of zeros in the whole strip 0 < Re s < 1, 0 < Im s <= T computed by a separate method
(Gram points and Turing's method). Equal counts mean: every zero of the strip up to height T
lies on the line. Floating-point computation with mpmath, not interval arithmetic.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/zeta_zeros.py [T] [h]
"""
import sys
import time

import mpmath as mp

T = float(sys.argv[1]) if len(sys.argv) > 1 else 1000.0
h = float(sys.argv[2]) if len(sys.argv) > 2 else 0.01
mp.mp.dps = 15
start = time.time()

changes = []
steps = int(round(T / h))
prev_t, prev_z = 0.0, mp.siegelz(0)
for k in range(1, steps + 1):
    t = k * h
    z = mp.siegelz(t)
    if z == 0 or (z > 0) != (prev_z > 0):
        changes.append((prev_t, t))
    prev_t, prev_z = t, z

def refine(a, b):
    return mp.findroot(mp.siegelz, (mp.mpf(a), mp.mpf(b)), solver="anderson")

first = [refine(a, b) for a, b in changes[:10]]
roots = [refine(a, b) for a, b in changes]
gaps = [roots[i + 1] - roots[i] for i in range(len(roots) - 1)]
min_gap = min(gaps)
i_min = gaps.index(min_gap)
strip = mp.nzeros(T)
theta_main = mp.siegeltheta(T) / mp.pi + 1

print(f"T = {T}, grid step h = {h}, grid points = {steps}")
print(f"sign changes of Z(t) on (0, T]: {len(changes)}")
print(f"mpmath.nzeros(T) (zeros in the strip up to height T): {strip}")
print(f"equal: {len(changes) == strip}")
print(f"theta(T)/pi + 1 = {mp.nstr(theta_main, 8)}; S(T) ~ {mp.nstr(strip - theta_main, 6)}")
print("first ten zeros 1/2 + i*gamma, gamma =", ", ".join(mp.nstr(r, 12) for r in first))
print(f"check against mpmath.zetazero(1) = {mp.zetazero(1)}")
print(f"smallest gap between consecutive zeros: {mp.nstr(min_gap, 6)} between {mp.nstr(roots[i_min], 10)} and {mp.nstr(roots[i_min + 1], 10)}")
print(f"largest gamma <= T: {mp.nstr(roots[-1], 10)}")
print(f"time {time.time() - start:.1f} s")
