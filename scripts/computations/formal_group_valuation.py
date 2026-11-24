"""The valuation of the inverse of a height-two logarithm, and the credit lemma, on two CM curves.

Let p be a prime, q = p^2 and rho = 1/(p^2 - 1).

1. The model logarithm l(X) = sum_{j>=0} X^(q^j) / p^j. Its inverse g(z) = sum_a g_a z^a has
   g_a != 0 only for a = 1 (mod q - 1), and the claim is v_p(g_a) >= -(a - 1) rho, with equality exactly
   when a is a power of q. The script computes g through the substitution X = w Y, w^(q-1) = p:
   L(Y) = l(wY)/w = sum_j p^((q^j - 1)/(q - 1) - j) Y^(q^j) has integer coefficients and linear term Y,
   so its inverse E has integer coefficients, and g_a = E_a w^(1-a) = E_a / p^k for a = 1 + k(q - 1).
   It also checks E = sum_j (-1)^j W^(q^j) modulo p, and compares with a direct rational computation of
   g in low degree.

2. Two curves with complex multiplication, y^2 = x^3 + A x + B:
     C1: y^2 = x^3 - x   (CM by Z[i]),      inert primes p = 3 (mod 4), split p = 1 (mod 4);
     C2: y^2 = x^3 + 1   (CM by Z[zeta_3]), inert primes p = 2 (mod 3), split p = 1 (mod 3).
   With t = -x/y, w = -1/y and the invariant differential dz = dx/(2y), the parameter t of the formal
   group is a function of z: t(z) is the exponential of the formal group (the inverse of its
   logarithm). From x' = 2y, y' = 3x^2 + A and w = t^3 + A t w^2 + B w^3 one gets the polynomial system
     t' = 1 - 2A t w - 3B w^2,   w' = 3t^2 + A w^2,   t(0) = w(0) = 0,
   so the derivatives T_a = t^(a)(0) and W_a = w^(a)(0) are integers, computed exactly by the Leibniz
   rule. The coefficient of z^a in t(z) is c_a = T_a / a!. For each prime the script checks
     (i)  v_p(c_a) >= -(a - 1)/(p^2 - 1)                           (inverse of a height-two logarithm),
     (ii) v_p(T_a) >= (a - s_p(a))/(p - 1) - (a - 1)/(p^2 - 1)     (the credit lemma; s_p = digit sum),
   reports the least slack and where it is attained, and the range of v_p(T_a) - a p/(p^2 - 1).
   At the split primes it reports the height-one bound v_p(c_a) >= -(a - 1)/(p - 1) and the size of
   v_p(T_a). The parameter t is cross-checked against t = -2 P/P' computed from the Laurent series of
   the Weierstrass function P of the same lattice.

3. Contrast: the Weierstrass sigma function of C1 (g2 = 4, g3 = 0, so s2 = 0 and the normalised theta
   function is sigma itself), sigma = z exp(-sum_n c_n z^(2n) / (2n (2n - 1))) with P = z^-2 + sum c_n
   z^(2n-2). Its derivatives at 0 are compared with the credit: they fall short, because sigma = t e^(-phi)
   and the correction e^(-phi) is not integral at a supersingular prime.

Exact integer and rational arithmetic; no randomness.
Run: python3 -I scripts/computations/formal_group_valuation.py [N]   (N = largest order, default 601)
"""
import math
import sys
from fractions import Fraction
from math import comb, factorial

N = int(sys.argv[1]) if len(sys.argv) > 1 else 601
NSIGMA = 241


def vp(x, p):
    """p-adic valuation of a non-zero integer or Fraction."""
    if isinstance(x, Fraction):
        return vp(x.numerator, p) - vp(x.denominator, p)
    x = abs(x)
    assert x != 0
    k = 0
    while x % p == 0:
        x //= p
        k += 1
    return k


def digit_sum(a, p):
    s = 0
    while a:
        s += a % p
        a //= p
    return s


def fmt(x):
    return f"{float(x):+.4f}"


# ---------------------------------------------------------------------------------------------------
# 1. The model logarithm
# ---------------------------------------------------------------------------------------------------

def model_inverse(p, K):
    """E = inverse of L(Y) = sum_j c_j Y^(q^j), written E(W) = W e(W^(q-1)); returns e_0..e_K (integers).

    E^(q^j) = W u^(d_j) e(u)^(q^j) with u = W^(q-1), d_j = (q^j - 1)/(q - 1), so
    e(u) = 1 - sum_{j>=1} c_j u^(d_j) e(u)^(q^j). Powers of e are updated with Miller's recurrence
    k f_k = sum_{i=1}^k ((n + 1) i - k) e_i f_{k-i} for f = e^n, e_0 = 1."""
    q = p * p
    js = []
    j = 1
    while (q ** j - 1) // (q - 1) <= K:
        d = (q ** j - 1) // (q - 1)
        c = p ** (d - j)  # (q^j - 1)/(q - 1) - j = v_p of the coefficient of Y^(q^j) in L
        js.append((q ** j, d, c))
        j += 1
    e = [1] + [0] * K
    pw = {n: [1] + [0] * K for n, _, _ in js}  # e^n, filled incrementally
    for k in range(1, K + 1):
        s = 0
        for n, d, c in js:
            if k - d >= 0:
                s += c * pw[n][k - d]
        e[k] = -s
        for n, _, _ in js:
            f = pw[n]
            tot = 0
            for i in range(1, k + 1):
                if e[i]:
                    tot += ((n + 1) * i - k) * e[i] * f[k - i]
            assert tot % k == 0
            f[k] = tot // k
    return e


def model_direct(p, amax):
    """g = inverse of l, by g = z - sum_{j>=1} g^(q^j)/p^j, with Fractions, up to degree amax."""
    q = p * p
    g = [Fraction(0)] * (amax + 1)
    g[1] = Fraction(1)

    def mul(f, h):
        out = [Fraction(0)] * (amax + 1)
        for i, fi in enumerate(f):
            if fi:
                for k, hk in enumerate(h[: amax + 1 - i]):
                    if hk:
                        out[i + k] += fi * hk
        return out

    def power(f, n):
        res = [Fraction(0)] * (amax + 1)
        res[0] = Fraction(1)
        base = f
        while n:
            if n & 1:
                res = mul(res, base)
            n >>= 1
            if n:
                base = mul(base, base)
        return res

    for _ in range(amax):
        new = [Fraction(0)] * (amax + 1)
        new[1] = Fraction(1)
        j = 1
        while q ** j <= amax:
            gp = power(g, q ** j)
            for a in range(amax + 1):
                new[a] -= gp[a] / p ** j
            j += 1
        if new == g:
            break
        g = new
    return g


print("1. The inverse g of the model logarithm l(X) = sum_j X^(p^(2j)) / p^j")
for p, K in [(3, 150), (5, 50), (7, 25)]:
    q = p * p
    e = model_inverse(p, K)
    amax = 1 + K * (q - 1)
    powers_q = {(q ** j - 1) // (q - 1) for j in range(0, 8)}
    unit_at = [k for k in range(K + 1) if e[k] % p != 0]
    ok_mod_p = all((e[k] % p != 0) == (k in powers_q) for k in range(K + 1))
    signs_ok = all(e[k] % p == ((-1) ** j) % p for j in range(0, 8)
                   for k in [(q ** j - 1) // (q - 1)] if k <= K)
    slack = [(vp(e[k], p) if e[k] else math.inf, k) for k in range(K + 1)]
    min_slack = min(s for s, _ in slack)
    where = [1 + k * (q - 1) for s, k in slack if s == min_slack]
    print(f"   p = {p}: degrees a = 1 + k(p^2 - 1) <= {amax} ({K + 1} non-zero coefficients);"
          f" v_p(g_a) + (a - 1)/(p^2 - 1) = v_p(E_a) >= {min_slack},"
          f" with equality exactly at a = {where}")
    print(f"      E = sum_j (-1)^j W^(p^(2j)) mod p: {ok_mod_p and signs_ok}"
          f" (E_a is a p-adic unit only at a = p^(2j), where it is (-1)^j mod p)")
    if p == 3:
        a_dir = 1 + 25 * (q - 1)
        gd = model_direct(p, a_dir)
        agree = all(gd[1 + k * (q - 1)] == Fraction(e[k], p ** k) for k in range(26)) and all(
            gd[a] == 0 for a in range(a_dir + 1) if (a - 1) % (q - 1) != 0)
        print(f"      direct rational computation of g up to degree {a_dir} agrees with E_a / p^k: {agree}")
        print(f"      g_1, g_9, g_17, g_25 = {gd[1]}, {gd[9]}, {gd[17]}, {gd[25]}; g_81 = {gd[81]}")

# ---------------------------------------------------------------------------------------------------
# 2. Two CM curves: derivatives of the formal exponential t(z)
# ---------------------------------------------------------------------------------------------------


def curve_derivatives(A, B, nmax):
    """T_n = t^(n)(0), W_n = w^(n)(0) for t' = 1 - 2A t w - 3B w^2, w' = 3t^2 + A w^2."""
    T = [0] * (nmax + 2)
    W = [0] * (nmax + 2)
    for n in range(0, nmax + 1):
        tw = sum(comb(n, i) * T[i] * W[n - i] for i in range(n + 1) if T[i] and W[n - i])
        ww = sum(comb(n, i) * W[i] * W[n - i] for i in range(n + 1) if W[i] and W[n - i])
        tt = sum(comb(n, i) * T[i] * T[n - i] for i in range(n + 1) if T[i] and T[n - i])
        T[n + 1] = (1 if n == 0 else 0) - 2 * A * tw - 3 * B * ww
        W[n + 1] = 3 * tt + A * ww
    return T, W


def wp_laurent(g2, g3, nmax):
    """DLMF 23.9.2: P = z^-2 + sum_{n>=2} c_n z^(2n-2)."""
    c = {2: Fraction(g2, 20), 3: Fraction(g3, 28)}
    for n in range(4, nmax + 1):
        c[n] = Fraction(3, (2 * n + 1) * (n - 3)) * sum(c[m] * c[n - m] for m in range(2, n - 1))
    return c


def series_div(num, den, deg):
    out = [Fraction(0)] * (deg + 1)
    for k in range(deg + 1):
        s = num[k] if k < len(num) else Fraction(0)
        for i in range(1, k + 1):
            if i < len(den) and den[i]:
                s -= den[i] * out[k - i]
        out[k] = s / den[0]
    return out


def t_from_wp(g2, g3, deg):
    """t = -2P/P' = z (1 + sum c_n z^(2n)) / (1 - sum (n - 1) c_n z^(2n)), as a series in z."""
    c = wp_laurent(g2, g3, deg // 2 + 2)
    m = deg // 2 + 1
    num = [Fraction(0)] * (m + 1)
    den = [Fraction(0)] * (m + 1)
    num[0] = den[0] = Fraction(1)
    for n in range(2, m + 1):
        num[n] = c[n]
        den[n] = -(n - 1) * c[n]
    q = series_div(num, den, m)  # in u = z^2
    t = [Fraction(0)] * (deg + 1)
    for k, qk in enumerate(q):
        if 2 * k + 1 <= deg:
            t[2 * k + 1] = qk
    return t


curves = [
    ("C1: y^2 = x^3 - x, CM by Z[i]", -1, 0, 4, 0, [3, 7, 11, 19, 23], [5, 13, 17]),
    ("C2: y^2 = x^3 + 1, CM by Z[zeta_3]", 0, 1, 0, -4, [5, 11, 17, 23, 29], [7, 13, 19]),
]

print(f"2. Derivatives T_a = t^(a)(0) of the formal exponential t(z), a <= {N}")
for name, A, B, g2, g3, inert, split in curves:
    T, W = curve_derivatives(A, B, N)
    nz = [a for a in range(1, N + 1) if T[a]]
    period = 4 if A else 6
    assert all(a % period == 1 for a in nz)
    tw = t_from_wp(g2, g3, 61)
    cross = all(tw[a] == Fraction(T[a], factorial(a)) for a in range(62))
    print(f"   {name}: {len(nz)} non-zero T_a (a = 1 mod {period}); T_1.. = "
          + ", ".join(f"T_{a} = {T[a]}" for a in nz[:4])
          + f"; agrees with t = -2P/P' (g2 = {g2}, g3 = {g3}) up to degree 61: {cross}")
    for p in inert:
        rho = Fraction(1, p * p - 1)
        s1, s2, dc = [], [], []
        for a in nz:
            va = vp(T[a], p)
            vc = va - vp(factorial(a), p)
            s1.append((vc + (a - 1) * rho, a))
            bound = Fraction(a - digit_sum(a, p), p - 1) - (a - 1) * rho
            s2.append((va - bound, a))
            dc.append((va - a * p * rho, a))
        m1 = min(s1)
        m2 = min(x for x in s2 if x[1] > 1)
        eq1 = [a for s, a in s1 if s == m1[0]]
        lo, hi = min(dc), max(dc)
        ex = 101 if A else 103
        print(f"   inert p = {p:>2}: (i) min of v_p(c_a) + (a-1)/(p^2-1) = {fmt(m1[0])}"
              f" (attained at a = {eq1[:6]}{' ...' if len(eq1) > 6 else ''});"
              f" (ii) min slack of the credit lemma over a > 1 = {fmt(m2[0])} (a = {m2[1]});"
              f" v_p(T_a) - a p/(p^2-1) in [{fmt(lo[0])} (a = {lo[1]}), {fmt(hi[0])} (a = {hi[1]})];"
              f" a = {ex}: v_p(T_a) = {vp(T[ex], p)}, bound {float(Fraction(ex - digit_sum(ex, p), p - 1) - (ex - 1) * rho):.2f},"
              f" credit {ex * p / (p * p - 1):.2f}")
        assert m1[0] >= 0 and min(s2)[0] >= 0
    for p in split:
        r1 = min(vp(T[a], p) - vp(factorial(a), p) + Fraction(a - 1, p - 1) for a in nz)
        r2 = min(vp(T[a], p) - vp(factorial(a), p) + Fraction(a - 1, p * p - 1) for a in nz)
        mx = max((vp(T[a], p), a) for a in nz)
        cnt = sum(1 for a in nz if T[a] % p == 0)
        print(f"   split p = {p:>2}: min of v_p(c_a) + (a-1)/(p-1) = {fmt(r1)} (height-one bound holds);"
              f" min of v_p(c_a) + (a-1)/(p^2-1) = {fmt(r2)} (height-two bound fails);"
              f" p | T_a for {cnt} of {len(nz)} a, max v_p(T_a) = {mx[0]} (a = {mx[1]})")

# ---------------------------------------------------------------------------------------------------
# 3. Contrast: the sigma function of C1
# ---------------------------------------------------------------------------------------------------

print(f"3. The sigma function of C1 (g2 = 4, g3 = 0; s2 = 0, so it is the normalised theta function), a <= {NSIGMA}")
c = wp_laurent(4, 0, NSIGMA // 2 + 2)
m = NSIGMA // 2 + 1
L = [Fraction(0)] * (m + 1)  # log(sigma/z) as a series in u = z^2
for n in range(2, m + 1):
    L[n] = -c[n] / ((2 * n - 1) * (2 * n))
Eexp = [Fraction(0)] * (m + 1)  # exp(L), by k E_k = sum_i i L_i E_{k-i}
Eexp[0] = Fraction(1)
for k in range(1, m + 1):
    Eexp[k] = sum(i * L[i] * Eexp[k - i] for i in range(1, k + 1)) / k
S = {2 * k + 1: Eexp[k] * factorial(2 * k + 1) for k in range(m + 1) if 2 * k + 1 <= NSIGMA}
snz = [a for a in sorted(S) if S[a]]
print("   sigma^(a)(0) for a = 1, 5, 9, 13, 17, 21: " + ", ".join(str(S[a]) for a in [1, 5, 9, 13, 17, 21]))
T1, _ = curve_derivatives(-1, 0, NSIGMA)
for p in [3, 7, 11]:
    rows = []
    for a in [101, 241]:
        rows.append(f"a = {a}: v_p(sigma^(a)(0)) = {vp(S[a], p)}, v_p(T_a) = {vp(T1[a], p)}, credit {a * p / (p * p - 1):.1f}")
    worst = min((vp(S[a], p) - a * p / (p * p - 1), a) for a in snz if a >= 5)
    print(f"   p = {p:>2}: " + "; ".join(rows) + f"; min of v_p(sigma^(a)(0)) - credit = {worst[0]:+.2f} (a = {worst[1]})")
print("   sigma is t e^(-phi(t)): its derivatives fall short of the credit; t itself satisfies the credit lemma.")
