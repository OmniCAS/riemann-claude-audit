"""The credit at an inert prime: the odd half of the p-adic valuation of a factorial.

1. Legendre's formula v_p(a!) = sum_i floor(a/p^i) = (a - s_p(a))/(p - 1), s_p the sum of the base-p digits,
   and its split into the odd half O_p(a) = sum_{i odd} floor(a/p^i) and the even half E_p(a). Without the
   floors the halves are a p/(p^2 - 1) (the credit) and a/(p^2 - 1); the script reports the differences.
2. The ramp: for a node w > 0 and x = a/w, (a/p^i - w)_+ = w (x/p^i - 1)_+, and the truncated credit
   sum_{i odd} (a/p^i - w)_+.
3. An example with complex multiplication: the integers A_n = sl^(n)(0), the derivatives at 0 of the
   lemniscate sine (sl'' = -2 sl^3, sl(0) = 0, sl'(0) = 1; the curve y^2 = 1 - x^4 has CM by Z[i]).
   A_n = 0 unless n = 1 (mod 4). For the primes p = 3 (mod 4), inert in Q(i), the script compares v_p(A_n)
   with the credit n p/(p^2 - 1); for the split primes p = 1 (mod 4) it checks whether p divides A_n.

Run: python3 -I scripts/computations/inert_credit.py [nmax]
"""
import math
import sys
from math import comb

NMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 201


def vp(n, p):
    if n == 0:
        return math.inf
    n = abs(n)
    k = 0
    while n % p == 0:
        n //= p
        k += 1
    return k


def digit_sum(a, p):
    s = 0
    while a:
        s += a % p
        a //= p
    return s


print("1. Legendre's formula and the two halves")
worst = 0.0
for p in [2, 3, 5, 7, 11, 13, 101]:
    for a in [100, 1000, 10 ** 4, 10 ** 6]:
        powers = []
        q, i = p, 1
        while q <= a:
            powers.append((i, a // q))
            q *= p
            i += 1
        v = sum(f for _, f in powers)
        assert v == (a - digit_sum(a, p)) // (p - 1) and (a - digit_sum(a, p)) % (p - 1) == 0
        odd = sum(f for i, f in powers if i % 2 == 1)
        even = v - odd
        credit = a * p / (p * p - 1)
        worst = max(worst, abs(credit - odd) / max(1, math.log(a, p)))
        if a in (100, 1000) and p in (3, 7, 11):
            print(f"   p = {p:>2}, a = {a:>4}: v_p(a!) = {v:>3} = (a - s_p(a))/(p-1), s_p(a) = {digit_sum(a, p)};"
                  f" odd half {odd:>3} vs credit ap/(p^2-1) = {credit:.3f}; even half {even:>2} vs a/(p^2-1) = {a / (p * p - 1):.3f}")
print(f"   Legendre = digit formula in all cases; max |credit - odd half| / log_p(a) = {worst:.3f}")

print("2. The ramp and the truncated credit")
for p, a, w in [(3, 100, 5), (7, 100, 5), (3, 10 ** 4, 10)]:
    x = a / w
    trunc = sum(max(a / p ** i - w, 0) for i in range(1, 60, 2))
    ramp = sum(w * max(x / p ** i - 1, 0) for i in range(1, 60, 2))
    print(f"   p = {p}, a = {a}, w = {w}, x = a/w = {x:g}: sum_(i odd) (a/p^i - w)_+ = {trunc:.4f}"
          f" = sum_(i odd) w (x/p^i - 1)_+ = {ramp:.4f}; untruncated credit {a * p / (p * p - 1):.4f}")

print(f"3. The lemniscate sine: A_n = sl^(n)(0) for n <= {NMAX}")
A = [0] * (NMAX + 3)
B = [0] * (NMAX + 3)  # B_n = n-th derivative of sl^2 at 0
A[1] = 1
for n in range(0, NMAX + 1):
    # sl^2 and sl^3 in the exponential normalisation: (fg)^(n) = sum C(n, i) f^(i) g^(n-i)
    B[n] = sum(comb(n, i) * A[i] * A[n - i] for i in range(n + 1))
    C = sum(comb(n, i) * A[i] * B[n - i] for i in range(n + 1))
    if n + 2 <= NMAX + 2:
        A[n + 2] = -2 * C
nonzero = [n for n in range(1, NMAX + 1) if A[n]]
assert all(n % 4 == 1 for n in nonzero)
print(f"   A_1, A_5, A_9, A_13 = {A[1]}, {A[5]}, {A[9]}, {A[13]}; A_n = 0 unless n = 1 (mod 4)")
for p in [3, 7, 11, 19, 23, 31]:
    diffs = [(vp(A[n], p) - n * p / (p * p - 1), n) for n in nonzero if n >= 5]
    lo = min(diffs)
    hi = max(diffs)
    print(f"   inert p = {p:>2}: v_p(A_n) - n p/(p^2-1) lies in [{lo[0]:+.3f} (n = {lo[1]}), {hi[0]:+.3f} (n = {hi[1]})] for 5 <= n <= {NMAX}")
for p in [5, 13, 17, 29]:
    hits = [n for n in nonzero if A[n] % p == 0]
    print(f"   split p = {p:>2}: divides A_n for {len(hits)} of the {len(nonzero)} non-zero A_n")
n = 101
print(f"   at n = {n}: " + ", ".join(f"v_{p}(A_n) = {vp(A[n], p)} (credit {n * p / (p * p - 1):.2f})" for p in [3, 7, 11]))
