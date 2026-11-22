"""The prime-counting error under RH: |psi(x) - x| < sqrt(x) log^2 x / (8 pi) for x >= 73.2.

This bound is known to follow from RH; the script checks it for 73.2 <= x <= N (default 10^7). psi is a
step function, so |psi(x) - x| is largest just before or at a jump: the script evaluates it at every
integer n (psi(n) - n) and just below every integer (psi(n-1) - n). Double-precision floats.
Also reports the largest |psi(x) - x| / (sqrt(x) log^2 x / 8 pi) and the first x where the bound would fail
below 73.2.

Run: python3 -I scripts/computations/psi_bound.py [N]
"""
import math
import sys

N = int(sys.argv[1]) if len(sys.argv) > 1 else 10_000_000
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

def bound(x):
    return math.sqrt(x) * math.log(x) ** 2 / (8 * math.pi)

psi = 0.0
worst, at = 0.0, None
fails_low = []
for n in range(2, N + 1):
    before = psi
    if n in lam:
        psi += lam[n]
    for x, value in ((n - 1e-9, before), (float(n), psi)):
        r = abs(value - x) / bound(x)
        if x >= 73.2:
            if r > worst:
                worst, at = r, x
        elif r >= 1 and len(fails_low) < 5:
            fails_low.append(round(x, 3))
print(f"N = {N}: checked psi(x) - x at {2 * (N - 1)} points (each integer and just below it)")
print(f"largest |psi(x) - x| / (sqrt(x) log^2 x / 8 pi) for 73.2 <= x <= N: {worst:.4f} at x = {at:.3f}")
print(f"bound holds on [73.2, N]: {worst < 1}")
print(f"points below 73.2 where the bound fails (first few): {fails_low}")
