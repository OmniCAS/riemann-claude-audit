"""Point counts over F_p against the Hasse-Weil bound, and Weil's bound for character sums.

1. Every elliptic curve y^2 = x^3 + a x + b over F_p, 5 <= p < P1 (default 100), 4a^3 + 27b^2 != 0:
   a_p = p + 1 - #E(F_p) satisfies a_p^2 <= 4p (exact integer check), and every integer
   |t| <= 2 sqrt p occurs as some a_p (Deuring's theorem).
2. Genus-2 curves y^2 = f(x), f monic squarefree of degree 5, random ones for primes in [100, 2000]:
   #C(F_p) = p + 1 + sum_x (f(x)/p) satisfies (#C - p - 1)^2 <= 16 p.
3. Weil's bound: for f squarefree of degree d (3 <= d <= 8) over F_p, |sum_x (f(x)/p)| <= (d - 1) sqrt p,
   checked exactly as S^2 <= (d - 1)^2 p for random f and primes in [100, 2000].
Exact integer arithmetic.

Run: python3 -I scripts/computations/hasse_weil.py [P1]
"""
import math
import random
import sys
import time

P1 = int(sys.argv[1]) if len(sys.argv) > 1 else 100
rng = random.Random(20261122)
start = time.time()


def primes_between(a, b):
    return [p for p in range(max(a, 2), b) if all(p % q for q in range(2, math.isqrt(p) + 1))]


def legendre_table(p):
    t = [-1] * p
    t[0] = 0
    for x in range(1, p):
        t[x * x % p] = 1
    return t


def poly_mod(a, b, p):
    a = a[:]
    inv = pow(b[-1], p - 2, p)
    while len(a) >= len(b):
        c = a[-1] * inv % p
        shift = len(a) - len(b)
        for i, bi in enumerate(b):
            a[shift + i] = (a[shift + i] - c * bi) % p
        while a and a[-1] == 0:
            a.pop()
    return a


def poly_gcd_degree(a, b, p):
    while b:
        a, b = b, poly_mod(a, b, p)
    return len(a) - 1


def squarefree(f, p):
    """f: coefficients low to high, monic of degree >= 1."""
    df = [(i * c) % p for i, c in enumerate(f)][1:]
    while df and df[-1] == 0:
        df.pop()
    return bool(df) and poly_gcd_degree(f, df, p) == 0


def char_sum(f, p, chi):
    s = 0
    for x in range(p):
        v = 0
        for c in reversed(f):
            v = (v * x + c) % p
        s += chi[v]
    return s


# 1. all elliptic curves in short Weierstrass form
curves = 0
worst = 0.0
deuring_ok = True
for p in primes_between(5, P1):
    chi = legendre_table(p)
    cubes = [x * x * x % p for x in range(p)]
    seen = set()
    for a in range(p):
        base = [(cubes[x] + a * x) % p for x in range(p)]
        for b in range(p):
            if (4 * a ** 3 + 27 * b * b) % p == 0:
                continue
            ap = -sum(chi[(v + b) % p] for v in base)
            curves += 1
            assert ap * ap <= 4 * p, (p, a, b, ap)
            worst = max(worst, abs(ap) / (2 * math.sqrt(p)))
            seen.add(ap)
    bound = math.isqrt(4 * p)
    deuring_ok &= seen == set(range(-bound, bound + 1))
print(f"1. elliptic curves y^2 = x^3 + ax + b over F_p, 5 <= p < {P1}: {curves} curves, all with a_p^2 <= 4p")
print(f"   largest |a_p| / (2 sqrt p): {worst:.4f}; every |t| <= 2 sqrt p occurs for every p: {deuring_ok}")

# 2. genus 2 and 3. Weil's bound
mid_primes = [p for p in primes_between(100, 2000)][::12]
g2, g2_worst = 0, 0.0
weil, weil_worst = 0, {}
for p in mid_primes:
    chi = legendre_table(p)
    for d in range(3, 9):
        made = 0
        while made < 20:
            f = [rng.randrange(p) for _ in range(d)] + [1]
            if not squarefree(f, p):
                continue
            made += 1
            s = char_sum(f, p, chi)
            assert s * s <= (d - 1) ** 2 * p, (p, f, s)
            weil += 1
            weil_worst[d] = max(weil_worst.get(d, 0.0), abs(s) / ((d - 1) * math.sqrt(p)))
            if d == 5:
                g2 += 1
                assert s * s <= 16 * p
                g2_worst = max(g2_worst, abs(s) / (4 * math.sqrt(p)))
print(f"2. genus-2 curves y^2 = f(x), deg f = 5: {g2} curves over {len(mid_primes)} primes in [100, 2000], all with (#C - p - 1)^2 <= 16p; largest ratio {g2_worst:.4f}")
print(f"3. Weil's bound, degrees 3..8: {weil} squarefree polynomials, all with S^2 <= (d-1)^2 p")
print("   largest |S| / ((d-1) sqrt p) by degree: " + ", ".join(f"d={d}: {v:.4f}" for d, v in sorted(weil_worst.items())))
print(f"   primes: {mid_primes}")
print(f"time {time.time() - start:.1f} s")
