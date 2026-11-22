"""The smoothed Chebyshev function G(x) of the windowed Landau criterion, up to x = N.

    G(x) = sum_{n <= x} Lambda(n) (x/n - 1) - x log x + (1 + gamma) x.

The explicit formula gives exactly
    G(x) = log(2 pi) - sum_rho x^rho / (rho (rho - 1)) - T(x),   T(x) = sum_{k>=1} x^(-2k) / (2k (2k + 1)),
the sum over the nontrivial zeros rho of zeta. If all rho lie on Re s = 1/2 then
|x^rho / (rho (rho - 1))| = sqrt(x) / |rho|^2, and sum_rho 1/|rho|^2 = 2 + gamma - log(4 pi) = 0.04619...,
so R(x) = (G(x) - log 2 pi + T(x)) / sqrt(x) satisfies |R(x)| <= 0.04619... for every x >= 1.
The script computes R(x) at every integer 2 <= x <= N and at the interior maxima of G (G is
concave between consecutive integers), and reports the extreme values. Double-precision floats
with compensated summation; not interval arithmetic.

Run: python3 -I scripts/computations/landau_g.py [N]
"""
import math
import sys
import time

N = int(sys.argv[1]) if len(sys.argv) > 1 else 10_000_000
EULER_GAMMA = 0.57721566490153286061
B = 2 + EULER_GAMMA - math.log(4 * math.pi)
LOG2PI = math.log(2 * math.pi)
start = time.time()

sieve = bytearray([1]) * (N + 1)
sieve[0] = sieve[1] = 0
for p in range(2, math.isqrt(N) + 1):
    if sieve[p]:
        sieve[p * p::p] = bytearray(len(range(p * p, N + 1, p)))
lam = {}
for p in range(2, N + 1):
    if sieve[p]:
        lp = math.log(p)
        q = p
        while q <= N:
            lam[q] = lp
            q *= p
del sieve

def tail(x):
    u2, total, term, k = 1.0 / (x * x), 0.0, 1.0, 1
    while True:
        term *= u2
        add = term / (2 * k * (2 * k + 1))
        total += add
        if add < 1e-18:
            return total
        k += 1

def ratio(x, A, psi):
    g = x * A - psi - x * math.log(x) + (1 + EULER_GAMMA) * x
    return (g - LOG2PI + tail(x)) / math.sqrt(x)

A, comp, psi = 0.0, 0.0, 0.0
r_max, x_max, r_min, x_min = -1e9, None, 1e9, None
checked = 0
for n in range(2, N + 1):
    if n in lam:
        y = lam[n] / n - comp
        t = A + y
        comp = (t - A) - y
        A = t
        psi += lam[n]
    r = ratio(n, A, psi)
    checked += 1
    if r > r_max: r_max, x_max = r, n
    if r < r_min: r_min, x_min = r, n
    # G is concave on [n, n+1); its maximum there is at exp(A + gamma) if that point lies inside.
    xs = math.exp(A + EULER_GAMMA)
    if n < xs < n + 1:
        r = ratio(xs, A, psi)
        checked += 1
        if r > r_max: r_max, x_max = r, xs

print(f"N = {N}; points checked: {checked}")
print(f"bound under RH: 2 + gamma - log(4 pi) = {B:.6f}")
print(f"max R(x) = {r_max:.6f} at x = {x_max:.3f}")
print(f"min R(x) = {r_min:.6f} at x = {x_min}")
print(f"max |R(x)| / bound = {max(r_max, -r_min) / B:.4f}")
print(f"R within the bound everywhere: {max(r_max, -r_min) <= B}")
print(f"psi(N) / N = {psi / N:.6f}")
print(f"time {time.time() - start:.1f} s")
