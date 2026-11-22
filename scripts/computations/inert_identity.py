"""The inert-prime identity of the main-line paper (Result 3 / Proposition 5.1), term by term.

d > 3 a prime, d = 3 (mod 4), chi = ( . / d) the quadratic character mod d. For a >= w > 0, y = a / w:
  LHS = sum_{p inert, i odd, p^i <= y} 2 log p (a / p^i - w) + sum_{i >= 1, d^i <= y} log d (a / d^i - w),
  RHS = a (log(a / w) - 1 - gamma + L'/L(1, chi)) + w (G - G_chi)(y),
with G(y) = sum_{n<=y} Lambda(n)(y/n - 1) - y log y + (1 + gamma) y and
G_chi(y) = sum_{n<=y} Lambda(n) chi(n) (y/n - 1) + y L'/L(1, chi). Also: max |G_chi(y)| / sqrt y over
integers y <= Y, which stays bounded only when the constant L'/L(1, chi) is right.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/inert_identity.py [Y]
"""
import math
import sys

import mpmath as mp

Y = int(sys.argv[1]) if len(sys.argv) > 1 else 1_000_000
mp.mp.dps = 30
EULER_GAMMA = float(mp.euler)


def L1_and_logderiv(chi, q):
    """L(1, chi) and L'/L(1, chi) for a non-principal character mod q (chi a list of values of length q),
    from the Laurent expansion of the Hurwitz zeta function at s = 1, zeta(s, x) = 1/(s-1) - psi(x) - gamma_1(x)(s-1) + ...:
    L(s, chi) = q^(-s) sum_a chi(a) zeta(s, a/q), so L(1) = -(1/q) sum chi(a) psi(a/q) and
    L'(1) = -log(q) L(1) - (1/q) sum chi(a) gamma_1(a/q) (gamma_1 the generalized Stieltjes constant)."""
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / q) for a in range(1, q) if chi[a]) / q
    dL1 = -mp.log(q) * L1 - mp.fsum(chi[a] * mp.stieltjes(1, mp.mpf(a) / q) for a in range(1, q) if chi[a]) / q
    return L1, dL1 / L1

sieve = bytearray([1]) * (Y + 1)
sieve[0] = sieve[1] = 0
for p in range(2, math.isqrt(Y) + 1):
    if sieve[p]:
        sieve[p * p::p] = bytearray(len(range(p * p, Y + 1, p)))
primes = [p for p in range(2, Y + 1) if sieve[p]]
prime_powers = sorted((p ** i, p, i) for p in primes for i in range(1, int(math.log(Y) / math.log(p)) + 2) if p ** i <= Y)


def legendre(n, d):
    r = n % d
    return 0 if r == 0 else (1 if pow(r, (d - 1) // 2, d) == 1 else -1)


def G_pair(y, d, Lp):
    """(G(y), G_chi(y)) for real y >= 1, from the definitions."""
    s0 = s1 = 0.0
    for n, p, i in prime_powers:
        if n > y:
            break
        t = math.log(p) * (y / n - 1)
        s0 += t
        s1 += legendre(n, d) * t
    return s0 - y * math.log(y) + (1 + EULER_GAMMA) * y, s1 + y * Lp


print(f"identity checked for d in 7..83, a in {{10^3, 10^4, 10^5}}, w in {{1, 3.5, 10}}; G_chi bounded for y <= {Y}")
worst = 0.0
for d in [7, 11, 19, 23, 31, 43, 47, 59, 67, 71, 79, 83]:
    chi = [legendre(n, d) for n in range(d)]
    Lp = float(L1_and_logderiv(chi, d)[1])
    for a in [1e3, 1e4, 1e5]:
        for w in [1.0, 3.5, 10.0]:
            y = a / w
            lhs = 0.0
            for n, p, i in prime_powers:
                if n > y:
                    break
                if p == d:
                    lhs += math.log(d) * (a / n - w)
                elif legendre(p, d) == -1 and i % 2 == 1:
                    lhs += 2 * math.log(p) * (a / n - w)
            G, Gc = G_pair(y, d, Lp)
            main = a * (math.log(a / w) - 1 - EULER_GAMMA + Lp)
            rhs = main + w * (G - Gc)
            worst = max(worst, abs(lhs - rhs) / abs(lhs))
    # G_chi at integers up to Y, incrementally
    A = psi = 0.0
    ratio = 0.0
    idx = 0
    for yint in range(2, Y + 1):
        while idx < len(prime_powers) and prime_powers[idx][0] <= yint:
            n, p, i = prime_powers[idx]
            c = legendre(n, d) * math.log(p)
            A += c / n
            psi += c
            idx += 1
        g = yint * A - psi + yint * Lp
        ratio = max(ratio, abs(g) / math.sqrt(yint))
    a, w = 1e5, 1.0
    lhs_main = a * (math.log(a / w) - 1 - EULER_GAMMA + Lp)
    print(f"d = {d:>2}: L'/L(1, chi) = {Lp:+.8f}; max |G_chi(y)|/sqrt(y), y <= {Y}: {ratio:.4f}; at a = 10^5, w = 1: main term {lhs_main:.1f}")
print(f"largest relative difference LHS vs RHS: {worst:.2e}")
