"""The class number formula for imaginary quadratic fields.

For every fundamental discriminant -D with 3 <= D <= Dmax (default 1000): h(-D) by counting reduced
binary quadratic forms (exact), and L(1, chi_{-D}) = -(1/D) sum_{a=1}^{D} chi(a) psi(a/D) (psi the digamma
function; the value of the series sum chi(n)/n, evaluated by mpmath), compared with 2 pi h / (w sqrt D), w the number of roots of unity. Also: for primes
D = 3 (mod 4), D > 3, h(-D) is odd (genus theory) and L'/L(1, chi_{-D}).

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/class_numbers.py [Dmax]
"""
import math
import sys

import mpmath as mp

Dmax = int(sys.argv[1]) if len(sys.argv) > 1 else 1000
mp.mp.dps = 25


def L1_and_logderiv(chi, q):
    """L(1, chi) and L'/L(1, chi) for a non-principal character mod q (chi a list of values of length q),
    from the Laurent expansion of the Hurwitz zeta function at s = 1, zeta(s, x) = 1/(s-1) - psi(x) - gamma_1(x)(s-1) + ...:
    L(s, chi) = q^(-s) sum_a chi(a) zeta(s, a/q), so L(1) = -(1/q) sum chi(a) psi(a/q) and
    L'(1) = -log(q) L(1) - (1/q) sum chi(a) gamma_1(a/q) (gamma_1 the generalized Stieltjes constant)."""
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / q) for a in range(1, q) if chi[a]) / q
    dL1 = -mp.log(q) * L1 - mp.fsum(chi[a] * mp.stieltjes(1, mp.mpf(a) / q) for a in range(1, q) if chi[a]) / q
    return L1, dL1 / L1


def squarefree(n):
    return all(n % (p * p) for p in range(2, math.isqrt(n) + 1))


def fundamental(D):
    d = -D
    if d % 4 == 1 and squarefree(D):
        return True
    if D % 4 == 0 and (D // 4) % 4 in (1, 2) and squarefree(D // 4):
        return True
    return False


def class_number(D):
    h = 0
    a = 1
    while 3 * a * a <= D:
        for b in range(-a + 1, a + 1):
            if (b * b + D) % (4 * a):
                continue
            c = (b * b + D) // (4 * a)
            if c < a or (c == a and b < 0):
                continue
            if math.gcd(math.gcd(a, abs(b)), c) == 1:
                h += 1
        a += 1
    return h


def kronecker(d, n):
    """Kronecker symbol (d / n) for n >= 1."""
    if n < 1:
        raise ValueError("n must be positive")
    if n == 1:
        return 1
    result = 1
    while n % 2 == 0:
        n //= 2
        if d % 2 == 0:
            return 0
        result *= 1 if d % 8 in (1, 7) else -1
    # Jacobi symbol (d / n), n odd
    a, m = d % n, n
    while a:
        while a % 2 == 0:
            a //= 2
            if m % 8 in (3, 5):
                result = -result
        a, m = m, a
        if a % 4 == 3 and m % 4 == 3:
            result = -result
        a %= m
    return result if m == 1 else 0


count, worst, rows = 0, mp.mpf(0), []
odd_ok = True
for D in range(3, Dmax + 1):
    if not fundamental(D):
        continue
    h = class_number(D)
    w = 6 if D == 3 else 4 if D == 4 else 2
    chi = [0] + [kronecker(-D, n) for n in range(1, D)]
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / D) for a in range(1, D)) / D
    predicted = 2 * mp.pi * h / (w * mp.sqrt(D))
    worst = max(worst, abs(L1 - predicted) / predicted)
    count += 1
    if D % 4 == 3 and D > 3 and all(D % p for p in range(2, math.isqrt(D) + 1)):
        odd_ok &= h % 2 == 1
        if D <= 100:
            rows.append((D, h, L1_and_logderiv(chi, D)[1]))
print(f"fundamental discriminants -D, 3 <= D <= {Dmax}: {count}")
print(f"largest relative difference between L(1, chi) and 2 pi h / (w sqrt D): {mp.nstr(worst, 3)}")
print(f"h(-D) odd for every prime D = 3 (mod 4), 3 < D <= {Dmax}: {odd_ok}")
hh = mp.mpf(10) ** -8
chi43 = [0] + [kronecker(-43, n) for n in range(1, 43)]
diff = (mp.dirichlet(1 + hh, chi43) - mp.dirichlet(1 - hh, chi43)) / (2 * hh) / L1_and_logderiv(chi43, 43)[0]
print(f"check of L'/L(1) for D = 43: Stieltjes formula {mp.nstr(L1_and_logderiv(chi43, 43)[1], 15)}, central difference {mp.nstr(diff, 15)}")
print("prime D = 3 mod 4, D <= 100: D, h(-D), L'/L(1, chi):")
for D, h, r in rows:
    print(f"   {D:>3}  h = {h:>2}  L'/L(1) = {mp.nstr(r, 10)}")
# cross-check of the digamma formula against the partial sums of the series for D = 23
chi23 = [0] + [kronecker(-23, n) for n in range(1, 23)]
partial = mp.fsum(mp.mpf(chi23[n % 23]) / n for n in range(1, 2_000_001))
print(f"D = 23: digamma formula {mp.nstr(-mp.fsum(chi23[a] * mp.digamma(mp.mpf(a) / 23) for a in range(1, 23)) / 23, 12)}, partial sum to 2*10^6 {mp.nstr(partial, 12)}, 2 pi h/(w sqrt D) = {mp.nstr(2 * mp.pi * 3 / (2 * mp.sqrt(23)), 12)}")
big = max((class_number(D), D) for D in range(3, Dmax + 1) if fundamental(D))
print(f"largest class number in the range: h(-{big[1]}) = {big[0]}; h = 1 exactly for D in {[D for D in range(3, Dmax + 1) if fundamental(D) and class_number(D) == 1]}")
