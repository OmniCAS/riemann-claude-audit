"""Slopes of small Euclidean lattices and the slope inequality.

A Euclidean lattice E = (Z^n, A) (A a positive definite Gram matrix) has degree deg E = -log covol =
-1/2 log det A and slope mu(E) = deg E / n; mu_max(E) is the largest slope of a non-zero sublattice.
For n <= 3 it is computed exactly from the shortest vector of E and of its dual:
  rank-1 sublattices: deg Zv = -log |v|, largest at a shortest vector;
  rank-2 saturated sublattices (n = 3): M = E cap w^perp, w primitive in the dual, covol M = covol E * |w|*,
  largest at a shortest dual vector.
The slope inequality (the simplest form of Bost's): for an injective phi: E -> F with phi(Z^n) in Z^m,
  mu_max(E) <= mu_max(F) + log ||phi||   (operator norm from (R^n, A) to (R^m, B)).
Checked on random integer data, n, m in {1, 2, 3}, n <= m; the margin mu_max(F) + log||phi|| - mu_max(E)
is reported. Floating point (Gram data exact integers, norms and logarithms in double precision).

Run: python3 -I scripts/computations/bost_slopes.py [cases]
"""
import itertools
import math
import random
import sys
from fractions import Fraction

CASES = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
rng = random.Random(20261122)


def det(m):
    n = len(m)
    if n == 1:
        return m[0][0]
    if n == 2:
        return m[0][0] * m[1][1] - m[0][1] * m[1][0]
    return sum((-1) ** j * m[0][j] * det([row[:j] + row[j + 1:] for row in m[1:]]) for j in range(n))


def inverse(m):
    n = len(m)
    d = Fraction(det(m))
    cof = [[(-1) ** (i + j) * det([r[:j] + r[j + 1:] for k, r in enumerate(m) if k != i]) if n > 1 else 1 for j in range(n)] for i in range(n)]
    return [[Fraction(cof[j][i]) / d for j in range(n)] for i in range(n)]


def quad(g, v):
    return sum(g[i][j] * v[i] * v[j] for i in range(len(v)) for j in range(len(v)))


def lambda_min(g):
    """Smallest eigenvalue of a symmetric positive definite matrix (power iteration on the inverse)."""
    inv = [[float(x) for x in row] for row in inverse(g)]
    v = [1.0] * len(g)
    for _ in range(200):
        w = [sum(inv[i][j] * v[j] for j in range(len(v))) for i in range(len(v))]
        norm = math.sqrt(sum(x * x for x in w))
        v = [x / norm for x in w]
    rayleigh = sum(v[i] * sum(inv[i][j] * v[j] for j in range(len(v))) for i in range(len(v)))
    return 1 / rayleigh


def shortest(g):
    """Exact smallest value of the quadratic form g on Z^n minus 0 (enumeration in a box that provably contains it)."""
    n = len(g)
    best = min(g[i][i] for i in range(n))
    k = int(math.isqrt(int(float(best) / lambda_min(g)) + 1)) + 1
    for v in itertools.product(range(-k, k + 1), repeat=n):
        if any(v):
            q = quad(g, v)
            if q < best:
                best = q
    return best


def mu_max(g):
    n = len(g)
    logdet = math.log(det(g))
    candidates = [-logdet / (2 * n), -0.5 * math.log(shortest(g))]
    if n == 3:
        dual = inverse(g)
        # covol(M)^2 = det(g) * |w|_dual^2 for the saturated rank-2 sublattice orthogonal to w
        candidates.append(-0.25 * (logdet + math.log(shortest(dual))))
    return max(candidates)


def op_norm(phi, a, b):
    """||phi|| from (R^n, A) to (R^m, B): sqrt of the largest eigenvalue of A^{-1} phi^T B phi."""
    n, m = len(a), len(b)
    pbp = [[sum(phi[k][i] * b[k][l] * phi[l][j] for k in range(m) for l in range(m)) for j in range(n)] for i in range(n)]
    ainv = inverse(a)
    mat = [[float(sum(ainv[i][k] * pbp[k][j] for k in range(n))) for j in range(n)] for i in range(n)]
    v = [1.0 + 0.1 * i for i in range(n)]
    lam = 0.0
    for _ in range(500):
        w = [sum(mat[i][j] * v[j] for j in range(n)) for i in range(n)]
        lam = math.sqrt(sum(x * x for x in w)) / math.sqrt(sum(x * x for x in v))
        v = w
        s = math.sqrt(sum(x * x for x in v))
        v = [x / s for x in v]
    return math.sqrt(lam)


def random_gram(n):
    while True:
        m = [[rng.randint(-4, 4) for _ in range(n)] for _ in range(n)]
        g = [[sum(m[k][i] * m[k][j] for k in range(n)) + (rng.randint(0, 2) if i == j else 0) for j in range(n)] for i in range(n)]
        if det(g) > 0:
            return g


def random_map(n, m):
    while True:
        phi = [[rng.randint(-3, 3) for _ in range(n)] for _ in range(m)]
        gram = [[sum(phi[k][i] * phi[k][j] for k in range(m)) for j in range(n)] for i in range(n)]
        if det(gram) != 0:
            return phi


worst, tight, by_shape = math.inf, 0, {}
for c in range(CASES):
    n = rng.choice([1, 2, 3])
    m = rng.choice([k for k in (1, 2, 3) if k >= n])
    a, b = random_gram(n), random_gram(m)
    phi = random_map(n, m)
    margin = mu_max(b) + math.log(op_norm(phi, a, b)) - mu_max(a)
    worst = min(worst, margin)
    tight += margin < 0.05
    by_shape[(n, m)] = by_shape.get((n, m), 0) + 1
    assert margin > -1e-9, (a, b, phi, margin)
print(f"cases: {CASES}; by (rank E, rank F): {dict(sorted(by_shape.items()))}")
print(f"mu_max(E) <= mu_max(F) + log||phi|| in every case; smallest margin {worst:.3e}; margins below 0.05: {tight}")
# a worked example: E = Z^2 with the form x^2 + y^2 scaled, F = (Z^2, diag(1, 4)), phi = identity
a, b = [[2, 1], [1, 2]], [[1, 0], [0, 4]]
print(f"example: E = (Z^2, [[2,1],[1,2]]): deg = {-0.5 * math.log(3):.4f}, mu = {-0.25 * math.log(3):.4f}, mu_max = {mu_max(a):.4f}")
print(f"         F = (Z^2, diag(1,4)): mu = {-0.25 * math.log(4):.4f}, mu_max = {mu_max(b) + 0:.4f} (the sublattice Z e1)")
print(f"         phi = id: ||phi|| = {op_norm([[1, 0], [0, 1]], a, b):.4f}, margin {mu_max(b) + math.log(op_norm([[1, 0], [0, 1]], a, b)) - mu_max(a):.4f}")
