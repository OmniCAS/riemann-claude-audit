"""Eisenstein congruences at one Frobenius, counted by one non-zero integer.

For an even weight k and the space S_k of cusp forms of level 1, let T_2 be the Hecke operator at 2
and lambda_k = 1 + 2^(k-1) the eigenvalue of T_2 on the Eisenstein series E_k. The integer

    D_k = det(lambda_k - T_2 | S_k) = prod_f (lambda_k - a_f(2))     (f over the normalised eigenforms)

is the norm of the differences between the Eisenstein trace and the cuspidal traces at Frob_2.
It is non-zero, because |a_f(2)| <= 2 * 2^((k-1)/2) < lambda_k (Deligne), and
log|D_k| <= d_k * log(lambda_k + 2^((k+1)/2)) with d_k = dim S_k. If a prime l > k+1 divides the
numerator of B_k/k, some eigenform is congruent to E_k modulo a prime above l, so l divides D_k.
So all these l are read off from one integer whose size is bounded by the number of forms: the
mechanism of the congruence bound of the plus part, in its classical setting (GL_2 over Q, the
character omega^(1-k)), where the congruence produces classes in a minus part.

Standard library only; exact integer and rational arithmetic.
Usage: python3 -I scripts/computations/eisenstein_congruence_count.py [K]   (even weights 12..K)
"""
import math
import sys
from fractions import Fraction
import random

RNG = random.Random(20261122)


def sigma(n, r):
    s = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            s += d ** r
            if d * d != n:
                s += (n // d) ** r
        d += 1
    return s


def mul(a, b, prec):
    c = [0] * prec
    for i, x in enumerate(a[:prec]):
        if x:
            for j in range(prec - i):
                c[i + j] += x * b[j]
    return c


def power(a, n, prec):
    r = [1] + [0] * (prec - 1)
    for _ in range(n):
        r = mul(r, a, prec)
    return r


def cusp_basis(k, prec):
    E4 = [1] + [240 * sigma(n, 3) for n in range(1, prec)]
    E6 = [1] + [-504 * sigma(n, 5) for n in range(1, prec)]
    disc = [(x - y) // 1728 for x, y in zip(power(E4, 3, prec), power(E6, 2, prec))]
    basis = []
    i = 1
    while 12 * i <= k:
        m = k - 12 * i
        if m == 2:
            break
        if m % 4 == 0:
            g = power(E4, m // 4, prec)
        else:
            g = mul(power(E4, (m - 6) // 4, prec), E6, prec)
        basis.append(mul(power(disc, i, prec), g, prec))
        i += 1
    return basis  # basis[i-1] = q^i + O(q^(i+1))


def hecke2_matrix(k, basis):
    d = len(basis)
    rows = []
    for f in basis:
        g = [0] * (d + 1)
        for n in range(1, d + 1):
            g[n] = f[2 * n] + (2 ** (k - 1) * f[n // 2] if n % 2 == 0 else 0)
        coeffs = [0] * d
        for i in range(d):  # triangular solve: basis[i] starts at q^(i+1) with coefficient 1
            c = g[i + 1]
            coeffs[i] = c
            if c:
                for n in range(i + 1, d + 1):
                    g[n] -= c * basis[i][n]
        rows.append(coeffs)
    # rows[j][i]: coefficient of basis i in T_2(basis j); the matrix acts on columns
    return [[rows[j][i] for j in range(d)] for i in range(d)]


def det_int(m):
    n = len(m)
    if n == 0:
        return 1
    a = [row[:] for row in m]
    sign, prev = 1, 1
    for k in range(n - 1):
        if a[k][k] == 0:
            for r in range(k + 1, n):
                if a[r][k]:
                    a[k], a[r] = a[r], a[k]
                    sign = -sign
                    break
            else:
                return 0
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                a[i][j] = (a[i][j] * a[k][k] - a[i][k] * a[k][j]) // prev
        prev = a[k][k]
    return sign * a[n - 1][n - 1]


def bernoulli(nmax):
    B = [Fraction(0)] * (nmax + 1)
    B[0] = Fraction(1)
    for m in range(1, nmax + 1):
        B[m] = -sum(math.comb(m + 1, j) * B[j] for j in range(m)) / (m + 1)
    return B


def is_probable_prime(n):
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


def pollard(n):
    if n % 2 == 0:
        return 2
    while True:
        c = RNG.randrange(1, n)
        f = lambda x: (x * x + c) % n
        x = y = RNG.randrange(2, n)
        g = 1
        while g == 1:
            x = f(x)
            y = f(f(y))
            g = math.gcd(abs(x - y), n)
        if g != n:
            return g


def factor(n, out):
    if n == 1:
        return
    if is_probable_prime(n):
        out[n] = out.get(n, 0) + 1
        return
    for p in range(2, 10000):
        if n % p == 0:
            while n % p == 0:
                out[p] = out.get(p, 0) + 1
                n //= p
            factor(n, out)
            return
    d = pollard(n)
    factor(d, out)
    factor(n // d, out)


def val(n, p):
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


def main():
    K = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    B = bernoulli(K)
    print("Eisenstein congruences at Frob_2 in level 1: D_k = det(1 + 2^(k-1) - T_2 | S_k)")
    print(f"even weights 12 <= k <= {K}")
    print()
    total_l, total_ok = 0, 0
    for k in range(12, K + 1, 2):
        prec = 2 * (k // 12) + 3
        basis = cusp_basis(k, prec)
        d = len(basis)
        if d == 0:
            continue
        A = hecke2_matrix(k, basis)
        lam = 1 + 2 ** (k - 1)
        D = det_int([[(lam if i == j else 0) - A[i][j] for j in range(d)] for i in range(d)])
        upper = d * math.log(lam + 2 ** ((k + 1) / 2))
        lower = d * math.log(lam - 2 ** ((k + 1) / 2))
        num = abs((B[k] / k).numerator)
        fac = {}
        factor(num, fac)
        big = sorted(p for p in fac if p > k + 1)
        checks = []
        share = 0.0
        for p in big:
            total_l += 1
            v = val(D, p)
            if v >= 1:
                total_ok += 1
            share += v * math.log(p)
            checks.append(f"{p}^{fac[p]}:v={v}")
        tr = sum(A[i][i] for i in range(d))
        print(f"k={k:3d} dim={d} tr T2={tr} log|D|={math.log(abs(D)):.2f} "
              f"(between {lower:.2f} and {upper:.2f}); primes l>k+1 of num(B_k/k): "
              + (", ".join(checks) if checks else "none")
              + f"; share of log|D| {share / math.log(abs(D)):.2f}")
        if k <= 22:
            print(f"        D_{k} = {D}")
    print()
    print(f"primes l > k+1 dividing the numerator of B_k/k: {total_l}; dividing D_k: {total_ok}")


if __name__ == "__main__":
    main()
