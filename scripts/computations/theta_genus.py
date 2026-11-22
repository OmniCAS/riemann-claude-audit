"""Theta series and the Siegel-Weil formula in the smallest cases (exact integer arithmetic).

1. Z^4 and Z^8 (genus of one class): r_4(n) = 8 sum_{d | n, 4 !| d} d and
   r_8(n) = 16 sum_{d | n} (-1)^(n+d) d^3 for n <= N (default 3000), r_k from powers of theta(q) = sum q^(m^2).
2. The genus of binary forms of discriminant -23: Q1 = x^2 + xy + 6y^2, Q2 = 2x^2 + xy + 3y^2,
   Q3 = 2x^2 - xy + 3y^2 (three classes, each with |O^+(Q)| = 2). Each theta series differs from the
   Eisenstein series, but the average over the genus is it: r_Q1 + r_Q2 + r_Q3 = 2 sum_{d | n} (-23 / d).

Run: python3 -I scripts/computations/theta_genus.py [N]
"""
import math
import sys

N = int(sys.argv[1]) if len(sys.argv) > 1 else 3000

theta = [0] * (N + 1)
m = 0
while m * m <= N:
    theta[m * m] += 1 if m == 0 else 2
    m += 1


def mul(a, b):
    out = [0] * (N + 1)
    for i, ai in enumerate(a):
        if ai:
            for j in range(N + 1 - i):
                if b[j]:
                    out[i + j] += ai * b[j]
    return out


t2 = mul(theta, theta)
t4 = mul(t2, t2)
t8 = mul(t4, t4)
divs = [[] for _ in range(N + 1)]
for d in range(1, N + 1):
    for k in range(d, N + 1, d):
        divs[k].append(d)
ok4 = all(t4[n] == 8 * sum(d for d in divs[n] if d % 4) for n in range(1, N + 1))
ok8 = all(t8[n] == 16 * sum((-1) ** (n + d) * d ** 3 for d in divs[n]) for n in range(1, N + 1))
print(f"1. r_4(n) = 8 sum_(d|n, 4!|d) d for 1 <= n <= {N}: {ok4}")
print(f"   r_8(n) = 16 sum_(d|n) (-1)^(n+d) d^3 for 1 <= n <= {N}: {ok8}")
print(f"   r_4(1..10) = {t4[1:11]}")


def reps(a, b, c):
    out = [0] * (N + 1)
    D = 4 * a * c - b * b
    ymax = math.isqrt(4 * a * N // D) + 1
    for y in range(-ymax, ymax + 1):
        xmax = math.isqrt(N // a) + abs(y) + 1
        for x in range(-xmax, xmax + 1):
            v = a * x * x + b * x * y + c * y * y
            if v <= N:
                out[v] += 1
    return out


def kronecker_m23(d):
    r = d % 23
    if r == 0:
        return 0
    return 1 if pow(r, 11, 23) == 1 else -1  # (-23/d) = (d/23) by reciprocity


forms = [(1, 1, 6), (2, 1, 3), (2, -1, 3)]
r = [reps(*f) for f in forms]
avg_ok = all(r[0][n] + r[1][n] + r[2][n] == 2 * sum(kronecker_m23(d) for d in divs[n]) for n in range(1, N + 1))
differ = sum(1 for n in range(1, N + 1) if 3 * r[0][n] != r[0][n] + r[1][n] + r[2][n])
print(f"2. r_Q1 + r_Q2 + r_Q3 = 2 sum_(d|n) (-23/d) for 1 <= n <= {N}: {avg_ok}")
print(f"   n <= {N} where r_Q1(n) differs from the genus average: {differ}")
print(f"   r_Q1(1..12) = {r[0][1:13]}; r_Q2(1..12) = {r[1][1:13]}")
first = next(n for n in range(2, N + 1) if all(kronecker_m23(q) == 1 for q in [n]) and r[0][n] == 0 and r[1][n] > 0)
print(f"   example: n = {first}, a split prime represented by Q2 but not by Q1: r_Q1 = {r[0][first]}, r_Q2 = {r[1][first]}")
