"""Tate-Shafarevich groups of Tate twists over Q, read off from Bernoulli numbers.

For an odd prime l and an integer e >= 1, Sha_l(Q, e) is the group of classes in
H^1(G_{Q,{l}}, Q_l/Z_l(-e)) that are trivial at l. For odd e its length is the l-adic valuation of the
numerator of B_{e+1}/(e+1) (a consequence of the cyclotomic main conjecture and Poitou-Tate duality),
and it is non-zero exactly when l divides B_k for the k in [2, l-3] with k = e+1 mod (l-1)
(Herbrand-Ribet). For even e the group is a plus part, which Vandiver's conjecture predicts to be zero.
This script computes, with exact integer arithmetic only:

  1. the irregular pairs (l, k): l prime, 2 <= k <= l-3 even, l | B_k, for l < LMAX (default 1000),
     from B_k = (1/l) sum_{j<l} j^k mod l;
  2. the minus part over Q: M(t) = sum over odd e < t of log(numerator of B_{e+1}/(e+1)), which by the
     statement above is sum_l log l sum_{odd e<t} len Sha_l(Q, e), for t up to TMAX (default 300), and
     the odd primes that occur for e < 40;
  3. the l-adic "centres": v_l(B_k/k) for k in one class modulo l-1 over two full periods
     modulo l(l-1), for (l, k0) = (37, 32) and (59, 44), from Voronoi's congruence modulo l^3, checked
     against the exact Bernoulli numbers for k <= TMAX;
  4. sizes: for eps = 1/53 and 1/100, the smallest log x from which the minus-part bound
     3 [E:Q] t^2 log(tN), with [E:Q] = 8x^(2+8eps), t = x^401, log(tN) = 2x^(eps/4), is at most
     sqrt(b) = exp(x^eps/2), and the same for the term exp(x^(4eps/5)) of the prime 2.

Run: python3 -I scripts/computations/sha_bernoulli.py [LMAX] [TMAX]
"""
import math
import sys
from fractions import Fraction

LMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 1000
TMAX = int(sys.argv[2]) if len(sys.argv) > 2 else 300


def primes_below(n):
    flags = bytearray([1]) * n
    flags[0:2] = b"\x00\x00"
    for p in range(2, math.isqrt(n) + 1):
        if flags[p]:
            flags[p * p::p] = bytearray(len(range(p * p, n, p)))
    return [p for p in range(n) if flags[p]]


def bernoulli_exact(n):
    """B_0..B_n as Fractions, with B_1 = -1/2 (only even indices are used)."""
    B = [Fraction(0)] * (n + 1)
    B[0] = Fraction(1)
    binom = [1]
    for m in range(1, n + 1):
        # binomial coefficients C(m+1, j), j = 0..m
        binom = [math.comb(m + 1, j) for j in range(m + 1)]
        s = sum(binom[j] * B[j] for j in range(m) if B[j])
        B[m] = -s / (m + 1)
    return B


def vp(n, p):
    n = abs(n)
    if n == 0:
        return math.inf
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


out = []
emit = out.append

# ---------------------------------------------------------------- 1. irregular pairs
primes = [p for p in primes_below(LMAX) if p >= 5]
irregular = []
for p in primes:
    m = p * p
    pw = [j * j % m for j in range(1, p)]   # j^2
    sq = pw[:]                               # j^2 again, the step
    for k in range(2, p - 2, 2):
        s = sum(pw) % m                      # sum_j j^k mod p^2
        if (s // p) % p == 0:                # p B_k = s mod p^2, so p | B_k iff p^2 | s
            irregular.append((p, k))
        pw = [x * y % m for x, y in zip(pw, sq)]
irr_primes = sorted({p for p, _ in irregular})
emit("1. Irregular pairs (l, k), l | B_k, 2 <= k <= l-3, for primes 5 <= l < %d" % LMAX)
emit("   odd primes below %d: %d; irregular: %d; regular: %d" % (
    LMAX, len(primes) + 1, len(irr_primes), len(primes) + 1 - len(irr_primes)))
emit("   irregular pairs: %d; largest index of irregularity: %d (at l = %s)" % (
    len(irregular), max(sum(1 for q, _ in irregular if q == p) for p in irr_primes),
    ", ".join(str(p) for p in irr_primes
              if sum(1 for q, _ in irregular if q == p) == max(sum(1 for q, _ in irregular if q == r) for r in irr_primes))))
emit("   pairs with l < 200 and the odd twists e with Sha_l(Q, e) != 0 (e = k-1 mod l-1):")
for p, k in irregular:
    if p < 200:
        emit("     l = %3d, k = %3d: e = %d mod %d" % (p, k, k - 1, p - 1))
emit("")

# ---------------------------------------------------------------- 2. minus part over Q
B = bernoulli_exact(TMAX)
emit("2. The minus part over Q: M(t) = sum over odd e < t of log(numerator of B_{e+1}/(e+1))")
emit("   (the numerators are odd; the sum equals sum_l log l sum_{odd e<t} len Sha_l(Q, e))")
num = {}
for e in range(1, TMAX, 2):
    num[e] = abs((B[e + 1] / (e + 1)).numerator)
assert all(n % 2 == 1 for n in num.values())
small = []
def is_prime(n):
    if n < 2:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37):
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def rho(n):
    if n % 2 == 0:
        return 2
    for c in range(1, 200):
        x = y = 2
        g = 1
        while g == 1:
            x = (x * x + c) % n
            y = (y * y + c) % n
            y = (y * y + c) % n
            g = math.gcd(abs(x - y), n)
        if g != n:
            return g
    raise ValueError(n)


def factor(n):
    if n == 1:
        return []
    if is_prime(n):
        return [n]
    for p in range(3, 1000, 2):
        if n % p == 0:
            return [p] + factor(n // p)
    g = rho(n)
    return sorted(factor(g) + factor(n // g))


for e in range(1, 40, 2):
    fac = factor(num[e])
    small.append("e=%d: %s" % (e, "*".join(map(str, fac)) if fac else "1"))
emit("   odd e < 40, numerator of B_{e+1}/(e+1) factored:")
for i in range(0, len(small), 4):
    emit("     " + "; ".join(small[i:i + 4]))
emit("   %6s %14s %14s %8s %14s" % ("t", "M(t)", "t^2 log t/4", "ratio", "3 t^2 log t"))
for t in (20, 50, 100, 150, 200, 250, TMAX):
    Mt = sum(math.log(num[e]) for e in range(1, t, 2))
    ref = t * t * math.log(t) / 4
    emit("   %6d %14.1f %14.1f %8.3f %14.1f" % (t, Mt, ref, Mt / ref, 3 * t * t * math.log(t)))
emit("")

# ---------------------------------------------------------------- 3. centres
emit("3. Centres: v_l(B_k/k) for k = k0 mod (l-1), two periods modulo l(l-1)")
emit("   (Voronoi's congruence modulo l^3: (a^k - 1) B_k = k a^(k-1) sum_{j<M} j^(k-1) floor(ja/M) mod M)")


def bern_mod(k, p, a, M, pw, fl):
    s = sum(x * f for x, f in zip(pw, fl)) % M
    return k * pow(a, k - 1, M) * s * pow(pow(a, k, M) - 1, -1, M) % M


for p, k0, a in ((37, 32, 2), (59, 44, 2)):
    M = p ** 3
    fl = [(j * a) // M for j in range(1, M)]
    step = p - 1
    ks = list(range(k0, k0 + 2 * p * (p - 1), step))
    pw = [pow(j, k0 - 1, M) for j in range(1, M)]
    mul = [pow(j, step, M) for j in range(1, M)]
    vals = []
    checked = 0
    for k in ks:
        bk = bern_mod(k, p, a, M, pw, fl)
        if k <= TMAX:
            exact = B[k]
            assert (exact.numerator * pow(exact.denominator, -1, M) - bk) % M == 0
            checked += 1
        zero = bk % M == 0
        v = (3 if zero else vp(bk, p)) - vp(k, p)
        vals.append((k, v, zero))
        pw = [x * y % M for x, y in zip(pw, mul)]
    high = [(k, v, z) for k, v, z in vals if v >= 2]
    emit("   l = %d, k = %d mod %d, k from %d to %d (%d values; %d checked against exact B_k):" % (
        p, k0, step, ks[0], ks[-1], len(ks), checked))
    emit("     values of v_l(B_k/k): %s" % sorted({v for _, v, _ in vals}))
    emit("     k with v >= 2: %s" % ", ".join("%d (v%s%d)" % (k, ">=" if z else "=", v) for k, v, z in high))
    if high:
        emit("     their difference: %s; l(l-1) = %d; residue of k modulo l(l-1): %d" % (
            [high[i + 1][0] - high[i][0] for i in range(len(high) - 1)], p * (p - 1), high[0][0] % (p * (p - 1))))
    emit("     so len Sha_%d(Q, e) = 1 for e = %d mod %d, except e = %d mod %d, where it is >= 2" % (
        p, k0 - 1, step, high[0][0] - 1 if high else -1, p * (p - 1)))
emit("")

# ---------------------------------------------------------------- 4. sizes
emit("4. Sizes: smallest L = log x with  log(3*[E:Q]*t^2*log(tN)) <= x^eps/2  ([E:Q] = 8x^(2+8eps),")
emit("   t = x^401, log(tN) = 2x^(eps/4)), and with  x^(4eps/5) + log(log 2) <= x^eps/2  (prime 2)")
for eps in (1 / 53, 1 / 100):
    def minus_ok(L):
        lhs = math.log(3 * 8) + (2 + 8 * eps) * L + 802 * L + math.log(2) + eps / 4 * L
        return math.log(lhs) <= eps * L - math.log(2)

    def two_ok(L):
        # exp(x^(4eps/5)) log 2 <= exp(x^eps / 2)
        return eps * L > 4 * eps / 5 * L and math.exp(4 * eps / 5 * L) + math.log(math.log(2)) <= math.exp(eps * L) / 2

    for name, ok in (("minus part", minus_ok), ("prime 2", two_ok)):
        lo, hi = 1.0, 2.0
        while not ok(hi):
            lo, hi = hi, hi * 2
        for _ in range(200):
            mid = (lo + hi) / 2
            if ok(mid):
                hi = mid
            else:
                lo = mid
        emit("   eps = 1/%d, %-10s: L = %.1f, i.e. x = 10^%.1f; there x^eps = %.4g and sqrt(b) = exp(x^eps/2) = exp(%.4g)" % (
            round(1 / eps), name, hi, hi / math.log(10), math.exp(eps * hi), math.exp(eps * hi) / 2))
emit("   for every x >= 2 the minus bound is at least x^804, so it is never below x^eps/2 itself")

print("\n".join(out))
