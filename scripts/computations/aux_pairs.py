"""Auxiliary pairs of primes (q, d): window pairs for toy parameters, twisted sums, and the mean square
over a family of quadratic twists.

The window-pair conditions are those of the route: with z = Y^(eps/5) and z' = z (log Y)^2,
  q prime, q = 3 (mod 8), z/2 < log q <= z;
  d prime, d = 7 (mod 16), z'/2 < log d <= z';
  q | d + 1, and every odd prime p <= z divides d + 1.
The values of Y and eps below are toys, far outside the range of the theorem (eps < 1/52, Y large);
only the congruence structure and the shape of the sums are illustrated.

Part A. All window pairs for Y = e^2, eps = (5/2) log 5 (so z = 5, z' = 20), with a count against the
        prediction (li(e^20) - li(e^10)) / phi(m0), m0 = 16 q * 3 * 5; consequences of the congruences.
Part A2. Y = e^4, eps = (5/4) log 7 (z = 7, z' = 112): the first q and the first probable primes d above
        e^56 in the class a0 mod m0, m0 = 16 q * 3 * 5 * 7.
Part B. For a few pairs, the three twisted characters of the case of zeta, (./q), (./d), (./qd):
        S_Z(y) = sum_{n <= Z} Lambda(n) chi(n) min(1, y/n) with Z = 10^7, normalised by sqrt(y) and by
        sqrt(y log y), for 100 <= y <= 10^5, and psi(u, chi) / sqrt(u) for 100 <= u <= Z. For chi = (./q) also the exact
        G*(y) = sum_{n<=y} Lambda(n) chi(n)(y/n - 1) + y L'/L(1, chi), with L'/L(1, chi) from Hurwitz zeta.
Part C. The mean square over a family: P = the first 1000 primes q = 3 (mod 8) above 10^10, Z = 10^5,
        S_q(y) = sum_{n <= Z} Lambda(n) (n/q) min(1, y/n); the mean of |S_q(y)|^2 against the diagonal
        D(y) = sum_{n n' = square} Lambda(n) Lambda(n') min(1, y/n) min(1, y/n'), and the number of q with
        |S_q(y)| > lambda sqrt(D(y)) for some grid point y in [100, 10^4].
Part D. The mean of |sum_{n <= 10} Lambda(n) (n/q)|^2 over the primes q = 3 (mod 8) in (10^4, 10^6], against the
        diagonal sum corrected by the class s = 2 (fixed because (2/q) = -1 for every such q).

No randomness is used.
Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/aux_pairs.py
"""
import bisect
import math
from decimal import Decimal, getcontext

import mpmath as mp

mp.mp.dps = 30
getcontext().prec = 60
out = []


def emit(s=""):
    print(s)
    out.append(s)


# ---------------------------------------------------------------- primes
def sieve(n):
    s = bytearray([1]) * (n + 1)
    s[0] = s[1] = 0
    for p in range(2, math.isqrt(n) + 1):
        if s[p]:
            s[p * p::p] = bytearray(len(range(p * p, n + 1, p)))
    return s


SMALL = [p for p in range(2, 200) if all(p % r for r in range(2, int(p ** 0.5) + 1))]


def is_sprp(n, a):
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    x = pow(a, d, n)
    if x == 1 or x == n - 1:
        return True
    for _ in range(s - 1):
        x = x * x % n
        if x == n - 1:
            return True
    return False


BASES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41]


def is_prime(n):
    """Deterministic for n < 3.3 * 10^24 (bases up to 41); a strong probable-prime test beyond."""
    if n < 2:
        return False
    for p in SMALL:
        if n % p == 0:
            return n == p
    return all(is_sprp(n, a) for a in BASES)


def jacobi(a, n):
    assert n > 0 and n % 2 == 1
    a %= n
    t = 1
    while a:
        while a % 2 == 0:
            a //= 2
            if n % 8 in (3, 5):
                t = -t
        a, n = n, a
        if a % 4 == 3 and n % 4 == 3:
            t = -t
        a %= n
    return t if n == 1 else 0


def crt(residues):
    """residues: list of (r, m) with pairwise coprime m; returns (a, M)."""
    a, M = 0, 1
    for r, m in residues:
        t = ((r - a) * pow(M, -1, m)) % m
        a, M = a + M * t, M * m
    return a % M, M


def li(x):
    return float(mp.li(x) - mp.li(2))


def odd_primes_upto(z):
    return [p for p in range(3, int(math.floor(z)) + 1) if is_prime(p)]


# ---------------------------------------------------------------- Part A
emit("Part A. Window pairs for the toy parameters Y = e^2, eps = (5/2) log 5 (z = 5, z' = z (log Y)^2 = 20)")
z, zp = 5.0, 20.0
qs = [q for q in range(3, int(math.exp(z)) + 1) if q % 8 == 3 and is_prime(q) and z / 2 < math.log(q) <= z]
small_odd = odd_primes_upto(z)
emit(f"  first set P1 = primes q = 3 (mod 8), e^2.5 < q <= e^5: {qs}  ({len(qs)} primes)")
emit(f"  odd primes p <= z: {small_odd}")
lo, hi = math.exp(zp / 2), math.exp(zp)
emit(f"  second window: e^10 = {lo:.2f} < d <= e^20 = {hi:.1f}")
emit("  q    m0       a0 (mod m0)   #d     predicted   ratio   smallest d   largest d")
total = 0
pairs_A = {}
bad = 0
for q in qs:
    a0, m0 = crt([(7, 16)] + [(p - 1, p) for p in small_odd] + [(q - 1, q)])
    assert m0 == 16 * q * math.prod(small_odd)
    start = a0 + m0 * max(0, (int(lo) - a0) // m0)
    ds = []
    d = start
    while d <= hi:
        if d > lo and is_prime(d):
            ds.append(d)
        d += m0
    phi_m0 = 8 * math.prod(p - 1 for p in small_odd) * (q - 1)
    pred = (li(hi) - li(lo)) / phi_m0
    for d in ds:
        ok = (d % 16 == 7 and (d + 1) % q == 0 and all((d + 1) % p == 0 for p in small_odd)
              and zp / 2 < math.log(d) <= zp
              and jacobi(-d % q, q) == 1                      # HostHyp: (-d/q) = 1
              and all(jacobi(-d % p, p) == 1 for p in small_odd)  # (-d/p) = 1 for odd p <= z
              and jacobi(2, d) == 1                           # (2/d) = 1
              and jacobi(-q % d, d) == jacobi(d % q, q))      # reciprocity used for the host
        bad += not ok
    pairs_A[q] = ds
    total += len(ds)
    emit(f"  {q:<4} {m0:<8} {a0:<13} {len(ds):<6} {pred:<11.1f} {len(ds) / pred:<7.3f} {ds[0]:<12} {ds[-1]}")
emit(f"  window pairs in all: {total}; pairs failing a congruence or a consequence: {bad}")
dd = [d for d in range(int(lo) + 1, int(lo) + 2_000_000) if d % 16 == 7 and is_prime(d)]
hh = sum(1 for d in dd if jacobi(-d % 19, 19) == 1)
ww = sum(1 for d in dd if (d + 1) % 19 == 0 and (d + 1) % 15 == 0)
emit(f"  for comparison, among the {len(dd)} primes d = 7 (mod 16) in (e^10, e^10 + 2*10^6]: (-d/19) = 1 for {hh},"
     f" 19 * 15 | d + 1 for {ww}")
emit()

# ---------------------------------------------------------------- Part A2
emit("Part A2. Y = e^4, eps = (5/4) log 7 (z = 7, z' = 112): sizes closer to the route, log d / log q between 8 and 32")
z2, zp2 = 7.0, 112.0
qs2 = [q for q in range(3, int(math.exp(z2)) + 1) if q % 8 == 3 and is_prime(q) and z2 / 2 < math.log(q) <= z2]
small2 = odd_primes_upto(z2)
emit(f"  first set: {len(qs2)} primes q = 3 (mod 8) in (e^3.5, e^7], from {qs2[0]} to {qs2[-1]}")
lo2 = int(Decimal(56).exp()) + 1
pairs_A2 = []
for q in qs2[:2]:
    a0, m0 = crt([(7, 16)] + [(p - 1, p) for p in small2] + [(q - 1, q)])
    d = a0 + m0 * ((lo2 - a0) // m0 + 1)
    found, tried = [], 0
    while len(found) < 3:
        tried += 1
        if is_prime(d):
            found.append((d, tried))
        d += m0
    for d, t in found:
        assert d % 16 == 7 and (d + 1) % q == 0 and all((d + 1) % p == 0 for p in small2)
        assert Decimal(56) < Decimal(d).ln() <= Decimal(112)
    pairs_A2.append((q, found[0][0]))
    dens = (m0 / (8 * math.prod(p - 1 for p in small2) * (q - 1))) / math.log(found[0][0])
    emit(f"  q = {q}, m0 = {m0}: first probable primes d above e^56 in the class: "
         + ", ".join(f"{d} (log d = {math.log(d):.2f}, candidate no. {t})" for d, t in found))
    emit(f"     expected spacing between primes in the class, in candidates: about {1 / dens:.0f}")
emit()

# ---------------------------------------------------------------- Part B
ZB = 10 ** 7
emit(f"Part B. Twisted characters of the case of zeta, S_Z(y) with Z = {ZB:.0e}, 100 <= y <= 10^5")
sv = sieve(ZB)
primes = [p for p in range(2, ZB + 1) if sv[p]]
pp = []
for p in primes:
    if p * p > ZB:
        pp.append((p, p, 1))
        continue
    x, k = p, 1
    while x <= ZB:
        pp.append((x, p, k))
        x *= p
        k += 1
pp.sort()
N_list = [x for x, _, _ in pp]
LOG = [math.log(p) for _, p, _ in pp]
grid = [10 ** (2 + 3 * i / 60) for i in range(61)]


def twisted_stats(chi_p):
    """chi_p(p) = chi at the prime p (multiplicative, values +-1 or 0). Returns max |S_Z(y)|/sqrt(y) on grid,
    max |psi(u)|/sqrt(u) over prime powers 100 <= u <= Z, and S_Z, psi at y = 10^5."""
    vals = {}
    A = []          # prefix sums of Lambda chi
    B = []          # prefix sums of Lambda chi / n
    a = b = 0.0
    mpsi = 0.0
    for (x, p, k), lg in zip(pp, LOG):
        c = vals.get(p)
        if c is None:
            c = vals[p] = chi_p(p)
        v = lg * (c ** k)
        a += v
        b += v / x
        A.append(a)
        B.append(b)
        if x >= 100:
            mpsi = max(mpsi, abs(a) / math.sqrt(x))
    BZ = B[-1]
    mS = mL = 0.0
    for y in grid:
        i = bisect.bisect_right(N_list, y) - 1
        S = A[i] + y * (BZ - B[i])
        mS = max(mS, abs(S) / math.sqrt(y))
        mL = max(mL, abs(S) / math.sqrt(y * math.log(y)))
    return mS, mpsi, mL, A, B


pairs_B = [(19, pairs_A[19][0]), (43, pairs_A[43][len(pairs_A[43]) // 2]), (139, pairs_A[139][-1])] + pairs_A2[1:2]
emit("  q     d                          character   max|S_Z(y)|/sqrt(y)   max|S_Z(y)|/sqrt(y log y)   max|psi(u)|/sqrt(u)")
for q, d in pairs_B:
    lq = {}
    for name, f in (("(./q)", lambda p: jacobi(p, q)), ("(./d)", lambda p: jacobi(p, d)),
                    ("(./qd)", lambda p: jacobi(p, q) * jacobi(p, d))):
        mS, mpsi, mL, _, _ = twisted_stats(f)
        emit(f"  {q:<5} {d:<26} {name:<11} {mS:<21.3f} {mL:<27.3f} {mpsi:.3f}")
emit()

emit("  Exact G*(y) for chi = (./q), q = 19 and q = 139, with L'/L(1, chi) from the Hurwitz zeta function:")
for q in (19, 139):
    chi = [jacobi(a, q) for a in range(q)]
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / q) for a in range(1, q)) / q
    dL1 = -mp.log(q) * L1 - mp.fsum(chi[a] * mp.stieltjes(1, mp.mpf(a) / q) for a in range(1, q)) / q
    ld = float(dL1 / L1)
    _, _, _, A, B = twisted_stats(lambda p: jacobi(p, q))
    mG = 0.0
    mT = 0.0
    for y in grid:
        i = bisect.bisect_right(N_list, y) - 1
        G = (y * B[i] - A[i]) + y * ld          # sum_{n<=y} Lambda chi (y/n - 1) + y L'/L(1)
        S = A[i] + y * (B[-1] - B[i])
        mG = max(mG, abs(G) / math.sqrt(y))
        mT = max(mT, abs(-S - G) / math.sqrt(y))  # = y |T_Z| / sqrt(y), T_Z the tail beyond Z
    emit(f"  q = {q}: L(1,chi) = {float(L1):.6f}, L'/L(1,chi) = {ld:+.6f}; max |G*(y)|/sqrt(y) = {mG:.3f};"
         f" max y|T_Z|/sqrt(y) = {mT:.4f}  (G* = -S_Z - y T_Z)")
emit()

# ---------------------------------------------------------------- Part C
ZC = 10 ** 5
emit(f"Part C. Mean square over a family: the first 1000 primes q = 3 (mod 8) above 10^10, Z = {ZC:.0e}, kappa = 1")
fam = []
q = 10 ** 10 + 1
while len(fam) < 1000:
    if q % 8 == 3 and is_prime(q):
        fam.append(q)
    q += 2
ppC = [(x, p, k) for (x, p, k) in pp if x <= ZC]
NC = [x for x, _, _ in ppC]
LC = [math.log(p) for _, p, _ in ppC]
pC = sorted({p for _, p, _ in ppC})
gridC = [10 ** (2 + 2 * i / 20) for i in range(21)]
idxC = [bisect.bisect_right(NC, y) - 1 for y in gridC]
sumsq = [0.0] * len(gridC)
maxn = [0.0] * len(gridC)
allS = []
for q in fam:
    leg = {p: (1 if pow(p, (q - 1) // 2, q) == 1 else -1) for p in pC}
    a = b = 0.0
    A, B = [], []
    for (x, p, k), lg in zip(ppC, LC):
        v = lg * (leg[p] ** k)
        a += v
        b += v / x
        A.append(a)
        B.append(b)
    row = []
    for j, (y, i) in enumerate(zip(gridC, idxC)):
        S = A[i] + y * (B[-1] - B[i])
        sumsq[j] += S * S
        maxn[j] = max(maxn[j], abs(S) / math.sqrt(y))
        row.append(S)
    allS.append(row)


def diagonal(y):
    """sum over n, n' <= Z with n n' a square of Lambda(n) Lambda(n') w(n) w(n'), w(n) = min(1, y/n)."""
    w = lambda n: min(1.0, y / n)
    tot = 0.0
    byp = {}
    for (x, p, k), lg in zip(ppC, LC):
        byp.setdefault(p, []).append((x, k, lg))
    sq = 0.0          # sum over the squares n = p^(2j) of Lambda(n) w(n)
    for p, lst in byp.items():
        ev = sum(lg * w(x) for x, k, lg in lst if k % 2 == 0)
        od = sum(lg * w(x) for x, k, lg in lst if k % 2 == 1)
        tot += od * od + ev * ev  # same prime, both exponents odd or both even
        sq += ev
    tot += sq * sq - sum(sum(lg * w(x) for x, k, lg in lst if k % 2 == 0) ** 2 for lst in byp.values())
    return tot


Dg = [diagonal(y) for y in gridC]
emit("  y          mean|S_q(y)|^2 / D(y)   D(y) / (y log y)   max_q |S_q(y)|/sqrt(y)")
for j, y in enumerate(gridC):
    if j % 4:
        continue
    emit(f"  {y:<10.0f} {sumsq[j] / len(fam) / Dg[j]:<23.4f} {Dg[j] / (y * math.log(y)):<18.4f} {maxn[j]:.3f}")
r = [max(abs(S) / math.sqrt(D) for S, D in zip(row, Dg)) for row in allS]
emit(f"  r_q = max over the {len(gridC)} grid points y in [100, 10^4] of |S_q(y)| / sqrt(D(y)):")
for lam in (2, 3, 4):
    per_point = max(sum(abs(row[j]) > lam * math.sqrt(Dg[j]) for row in allS) for j in range(len(gridC)))
    cheb = max(sumsq[j] / Dg[j] for j in range(len(gridC))) / lam ** 2
    emit(f"    lambda = {lam}: r_q > lambda for {sum(x > lam for x in r)} of {len(fam)} q; at a single grid point at most"
         f" {per_point} q exceed lambda sqrt(D(y)), where Chebyshev's inequality allows {cheb:.0f}")
emit(f"    largest r_q = {max(r):.3f}")

emit()
emit("Part D. A hand-sized mean square: S_q = sum_{n <= 10} Lambda(n) (n/q) over the primes q = 3 (mod 8) in (10^4, 10^6]")
small = {n: math.log(p) for n, p in ((2, 2), (3, 3), (4, 2), (5, 5), (7, 7), (8, 2), (9, 3))}
Dsmall = 5 * math.log(2) ** 2 + 2 * math.log(3) ** 2 + math.log(5) ** 2 + math.log(7) ** 2 + 2 * math.log(2) * math.log(3)
corr = -2 * (2 * math.log(2)) * (math.log(2) + math.log(3))   # pairs with n n' / 2 a square; (2/q) = -1 for q = 3 (mod 8)
qsD = [q for q in range(10 ** 4 + 1, 10 ** 6 + 1) if q % 8 == 3 and sv[q]]
meanD = sum(sum(v * (1 if pow(n, (q - 1) // 2, q) == 1 else -1) for n, v in small.items()) ** 2 for q in qsD) / len(qsD)
emit(f"  diagonal sum D = {Dsmall:.4f}; the class s = 2 contributes {corr:.4f}; prediction {Dsmall + corr:.4f}")
emit(f"  mean of |S_q|^2 over the {len(qsD)} primes: {meanD:.4f}")

with open("scripts/computations/out/aux_pairs.txt", "w") as f:
    f.write("\n".join(out) + "\n")
