"""Chebyshev-type integrality and the Hilbert matrix (exact rational arithmetic).

1. d_n = lcm(1, ..., n). Since int_0^1 x^n (1 - x)^n dx = 1 / ((2n + 1) C(2n, n)) and d_{2n+1} times the
   integral of an integer polynomial of degree <= 2n is an integer, (2n + 1) C(2n, n) divides d_{2n+1},
   so d_{2n+1} >= 4^n. Checked exactly for n <= N (default 1000); also d_n >= 2^n for 7 <= n <= 2N + 1.
2. The Hilbert matrix H_n = (1 / (i + j - 1)) is the Gram matrix of 1, x, ..., x^(n-1) in L^2[0, 1].
   det H_n by exact Gaussian elimination for n <= 20, compared with c_n^4 / c_{2n}, c_n = prod_{k<n} k!;
   1 / det H_n is an integer. The lattice Z[x]_{<n} with this norm has degree -1/2 log det H_n and
   slope (degree / n); log det H_n / n^2 -> -log 4.

Run: python3 -I scripts/computations/chebyshev_hilbert.py [N]
"""
import math
import sys
from fractions import Fraction

N = int(sys.argv[1]) if len(sys.argv) > 1 else 1000

lcm = [1] * (2 * N + 3)
for n in range(1, 2 * N + 3):
    lcm[n] = lcm[n - 1] * n // math.gcd(lcm[n - 1], n)
div_ok = all(lcm[2 * n + 1] % ((2 * n + 1) * math.comb(2 * n, n)) == 0 for n in range(N + 1))
small = [n for n in range(1, 2 * N + 2) if lcm[n] < 2 ** n]
print(f"1. (2n+1) C(2n,n) divides lcm(1..2n+1) for all n <= {N}: {div_ok}")
print(f"   n <= {2 * N + 1} with lcm(1..n) < 2^n: {small}")
for n in [10, 100, 1000, 2 * N + 1]:
    if n <= 2 * N + 1:
        print(f"   log lcm(1..{n}) / {n} = psi(n)/n = {math.log(lcm[n]) / n:.6f}")


def det_exact(n):
    m = [[Fraction(1, i + j + 1) for j in range(n)] for i in range(n)]
    det = Fraction(1)
    for c in range(n):
        piv = m[c][c]
        det *= piv
        for r in range(c + 1, n):
            f = m[r][c] / piv
            for k in range(c, n):
                m[r][k] -= f * m[c][k]
    return det


def c(n):
    out = 1
    for k in range(1, n):
        out *= math.factorial(k)
    return out


ok = True
for n in range(1, 21):
    d = det_exact(n)
    closed = Fraction(c(n) ** 4, c(2 * n))
    ok &= d == closed and d.numerator == 1
print(f"2. det H_n = c_n^4 / c_2n and 1/det H_n is an integer, n = 1..20: {ok}")
print(f"   1/det H_5 = {Fraction(c(10), c(5) ** 4)}")
for n in [5, 10, 20, 50, 100, 200, 400]:
    logdet = 4 * math.log(c(n)) - math.log(c(2 * n)) if n > 20 else math.log(Fraction(c(n) ** 4, c(2 * n)))
    degree = -logdet / 2
    print(f"   n = {n:>3}: log det H_n / n^2 = {logdet / n ** 2:.5f} (limit -log 4 = {-math.log(4):.5f}); slope degree/n = {degree / n:.3f}, slope/n = {degree / n ** 2:.5f} (limit log 2 = {math.log(2):.5f})")
