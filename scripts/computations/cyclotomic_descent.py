"""The cost of the descent along a generator of the cyclotomic Galois group.

Let l be an odd prime and u an integer that generates the group (Z/l^2)^*, so that u is a
topological generator of Z_l^*. For a Wach module N over Z_l[[pi]] the generator gamma with
chi(gamma) = u acts on pi^k N / pi^(k+1) N as u^k times its action on N / pi N, which is trivial,
so removing the k-th power of pi costs the factor u^k - 1. The total cost for k = 1..H is

    S(H) = sum_{k=1}^{H} v_l(u^k - 1).

The claim checked here:

    S(H) = M + v_l(M!),   M = floor(H / (l - 1)),          (exact formula)
    S(H) <= M l / (l - 1) <= H l / (l - 1)^2.              (bound)

The script computes S(H) exactly (integer arithmetic modulo a power of l) for several primes,
for the least such u and for further generators chosen with random.Random(20261122), and for
every H up to a limit. It also checks that gamma(pi^k) = u^k pi^k mod pi^(k+1), where
gamma(pi) = (1 + pi)^u - 1, on truncated power series.

Usage: python3 -I scripts/computations/cyclotomic_descent.py [H_max]
"""

import random
import sys
from fractions import Fraction


def vl(n, l):
    """l-adic valuation of a non-zero integer."""
    n = abs(n)
    v = 0
    while n % l == 0:
        n //= l
        v += 1
    return v


def vl_factorial(m, l):
    """Legendre's formula for v_l(m!)."""
    v, q = 0, l
    while q <= m:
        v += m // q
        q *= l
    return v


def is_generator_mod_l2(u, l):
    """u generates (Z/l^2)^*, a cyclic group of order l(l-1)."""
    mod = l * l
    if u % l == 0:
        return False
    order = l * (l - 1)
    for p in {l} | {q for q in range(2, l) if (l - 1) % q == 0 and all(q % r for r in range(2, q))}:
        if pow(u, order // p, mod) == 1:
            return False
    return True


def cost_table(l, u, h_max):
    """S(H) for H = 1..h_max, computed from v_l(u^k - 1) modulo l^E."""
    e = 3
    while l ** (e - 2) <= h_max:
        e += 1
    mod = l ** e
    s, out = 0, []
    for k in range(1, h_max + 1):
        r = (pow(u, k, mod) - 1) % mod
        if r == 0:
            raise ValueError("modulus too small")
        s += vl(r, l)
        out.append(s)
    return out


def check_power_series(l, u, k_max):
    """gamma(pi^k) = u^k pi^k + O(pi^(k+1)) for gamma(pi) = (1+pi)^u - 1 (integer u > 0)."""
    # coefficients of (1+pi)^u - 1 up to degree k_max + 1
    deg = k_max + 2
    binom = [1] + [0] * deg
    for _ in range(u):
        binom = [binom[i] + (binom[i - 1] if i else 0) for i in range(deg + 1)]
    g = binom[:]
    g[0] -= 1
    power = [1] + [0] * deg
    for k in range(1, k_max + 1):
        power = [sum(power[j] * g[i - j] for j in range(i + 1)) for i in range(deg + 1)]
        if any(power[i] for i in range(k)) or power[k] != u ** k:
            return False
    return True


def main():
    h_max = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
    rng = random.Random(20261122)
    lines = [f"Descent cost S(H) = sum_(k<=H) v_l(u^k - 1), u a generator of (Z/l^2)^*, H <= {h_max}", ""]
    total_checks = 0
    for l in [3, 5, 7, 11, 13, 17, 29, 101]:
        smallest = next(u for u in range(2, l * l) if is_generator_mod_l2(u, l))
        others = set()
        while len(others) < 3:
            u = rng.randrange(2, 10 ** 6)
            if is_generator_mod_l2(u, l) and u != smallest:
                others.add(u)
        worst = Fraction(0)
        worst_at = None
        for u in [smallest] + sorted(others):
            table = cost_table(l, u, h_max)
            for h, s in enumerate(table, start=1):
                m = h // (l - 1)
                exact = m + vl_factorial(m, l)
                assert s == exact, (l, u, h, s, exact)
                assert Fraction(s) <= Fraction(m * l, l - 1) <= Fraction(h * l, (l - 1) ** 2), (l, u, h)
                ratio = Fraction(s * (l - 1) ** 2, h * l)
                if ratio > worst:
                    worst, worst_at = ratio, (u, h, s)
                total_checks += 1
        series_ok = check_power_series(l, smallest, 12)
        u, h, s = worst_at
        lines.append(
            f"l = {l:3d}: least generator u = {smallest}, three more u = {sorted(others)}; "
            f"formula and bound hold for all H; max S(H)/(H l/(l-1)^2) = {float(worst):.4f} "
            f"(u = {u}, H = {h}, S = {s}); gamma(pi^k) = u^k pi^k mod pi^(k+1) for k <= 12: {series_ok}"
        )
    lines.append("")
    lines.append("Sample values for l = 11, u = 2:")
    table = cost_table(11, 2, 2000)
    for h in [9, 10, 20, 100, 110, 1000, 1100, 2000]:
        m = h // 10
        lines.append(
            f"  H = {h:5d}: M = {m:4d}, S(H) = {table[h - 1]:4d} = {m} + v_11({m}!) = {m} + {vl_factorial(m, 11)}; "
            f"bound H*11/100 = {h * 11 / 100:.2f}"
        )
    lines.append("")
    lines.append(f"{total_checks} pairs (u, H) checked; all identities exact.")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
