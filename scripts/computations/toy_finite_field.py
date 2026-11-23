#!/usr/bin/env python3
"""Small, honest computations that illustrate the core idea of the claimed proof.

Standard library only.  Run:
    python3 -I scripts/computations/toy_finite_field.py > scripts/computations/out/toy_finite_field.txt

Parts
  1. Hasse-Weil for elliptic curves y^2 = x^3 + a x + b over F_p, p < 2000.
  2. Stepanov's "vanish to order m at every point vs. degree" count for
     y^2 = f(x), with the balance at m ~ sqrt(p).
     2b. The identity q N = M^k + R from footnote 3 of the announcement,
         checked exactly for small p and k.
  3. Rubinstein's sanity check (his section I.1): the smoothed Chebyshev
     quantity G(x) at x = 10^3 .. 10^6, compared with log 2 pi and 0.0462 sqrt(x).
  4. Chebyshev / Erdos: the product of the primes in (n, 2n] divides
     binom(2n, n) <= 4^n ("divisibility <= size"), and why this gives only
     constants.

Every printed line says whether it is a THEOREM being checked, an exact
COMPUTATION, or a HEURISTIC illustration.
"""

import cmath
import math
import time

T0 = time.time()
EULER_GAMMA = 0.57721566490153286061


def primes_upto(n):
    sieve = bytearray([1]) * (n + 1)
    sieve[0:2] = b"\x00\x00"
    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            sieve[i * i :: i] = bytearray(len(sieve[i * i :: i]))
    return [i for i in range(n + 1) if sieve[i]]


def legendre_table(p):
    """chi[x] = Legendre symbol (x / p) for x in 0..p-1 (p odd prime)."""
    chi = [-1] * p
    chi[0] = 0
    for y in range(1, (p - 1) // 2 + 1):
        chi[y * y % p] = 1
    return chi


def header(title):
    print()
    print("=" * 78)
    print(title)
    print("=" * 78)


# ---------------------------------------------------------------------------
# Part 1. Hasse-Weil: |#E(F_p) - (p+1)| <= 2 sqrt(p)
# ---------------------------------------------------------------------------
def part1():
    header("Part 1. Elliptic curves y^2 = x^3 + a x + b over F_p, p < 2000")
    print("THEOREM being checked (Hasse 1933, the finite-field RH for genus 1):")
    print("  a_p := p + 1 - #E(F_p) satisfies |a_p| <= 2 sqrt(p) at every good prime.")
    print("  Equivalently both roots of T^2 - a_p T + p have absolute value sqrt(p).")
    print("COMPUTATION: #E(F_p) = p + 1 + sum_x chi(x^3 + a x + b), chi = Legendre symbol.")
    curves = [(-1, 0, "CM by Z[i]; a_p = 0 for p = 3 mod 4 (inert primes)"),
              (0, 1, "CM by Z[w]; a_p = 0 for p = 2 mod 3"),
              (1, 1, "no CM"),
              (-2, 3, "no CM")]
    ps = [p for p in primes_upto(1999) if p > 3]
    for a, b, note in curves:
        worst = (0.0, None, None)
        zero_count = 0
        good = 0
        samples = []
        for p in ps:
            if (4 * a ** 3 + 27 * b ** 2) % p == 0:
                continue
            good += 1
            chi = legendre_table(p)
            s = 0
            for x in range(p):
                s += chi[(x * x * x + a * x + b) % p]
            n_e = p + 1 + s
            ap = p + 1 - n_e
            ratio = abs(ap) / (2 * math.sqrt(p))
            if ratio > worst[0]:
                worst = (ratio, p, ap)
            if ap == 0:
                zero_count += 1
            if p in (5, 7, 101, 1009, 1999):
                samples.append((p, n_e, ap, ratio))
        print()
        print(f"  E: y^2 = x^3 + ({a}) x + ({b})   [{note}]")
        print(f"    good primes 5 <= p < 2000: {good};  primes with a_p = 0: {zero_count}")
        for p, n_e, ap, ratio in samples:
            print(f"    p = {p:5d}: #E = {n_e:5d}, a_p = {ap:5d}, |a_p|/(2 sqrt p) = {ratio:.4f}")
        print(f"    largest |a_p|/(2 sqrt p) = {worst[0]:.4f} at p = {worst[1]} (a_p = {worst[2]})"
              f"  -> bound {'holds' if worst[0] <= 1 else 'FAILS'}")
    print()
    print("  Reading: the error #E - (p+1) is of size sqrt(p), never p^(1/2+e) for")
    print("  fixed e > 0 -- this is exactly what RH for the curve says.  For zeta the")
    print("  analogue would be psi(x) - x = O(x^(1/2+e)).")


# ---------------------------------------------------------------------------
# Part 2. Stepanov's balance
# ---------------------------------------------------------------------------
def stepanov_budget(p, d, m):
    """Leading-order Stepanov count for S = #{x : f(x) is a nonzero square}.

    Schematic parameter count (lower-order terms dropped, see printout):
      auxiliary R(x) = f(x)^m * sum_{j<J} (r_j(x) + s_j(x) g(x)) x^{jp},
      g = f^((p-1)/2), deg r_j, s_j < K ~ p/2;
      unknowns 2JK, conditions ~ m(K + J) + m^2 d/2  =>  J ~ m/2 + m^2 d/(2p);
      deg R ~ m d + K + p d/2 + (J-1) p; vanishing to order m at each x in S
      gives  m |S| <= deg R, i.e.
        |S| <= p/2 + d + m d/2 + p (d-1)/(2m).
    """
    fixed = p * (d - 1) / (2.0 * m)       # one-off degree cost, divided by m
    growing = m * d / 2.0                 # cost of imposing order-m vanishing
    return p / 2.0 + d + fixed + growing, fixed, growing


def part2():
    header("Part 2. Stepanov: vanishing to order m at every point vs. degree")
    print("Setting: f in F_p[x] squarefree of degree d, S = #{x in F_p : f(x) is a nonzero square}.")
    print("  Then 2S = p - r + sum_x chi(f(x)),  r = #roots of f in F_p.")
    print("THEOREM (Weil 1948): |sum_x chi(f(x))| <= (d-1) sqrt(p), so S <= p/2 + (d-1) sqrt(p)/2.")
    print("THEOREM (Stepanov 1969, simplified by Bombieri 1974 / Schmidt 1976): an elementary")
    print("  auxiliary-polynomial argument gives |S - p/2| <= C d sqrt(p) for p > p0(d).")
    print("HEURISTIC illustration below: the leading-order parameter count of that argument,")
    print("  budget(m) = p/2 + d + p(d-1)/(2m) + m d/2.")
    print("  Term A = p(d-1)/(2m): a fixed degree cost (g = f^((p-1)/2) has degree ~ pd/2),")
    print("           paid once and divided by the multiplicity m.")
    print("  Term B = m d/2      : the cost of the m vanishing conditions (each derivative")
    print("           raises degrees), which grows with m.")
    print("  A + B is smallest at m* = sqrt(p(d-1)/d) ~ sqrt(p), where A = B ~ sqrt(p).")
    print("  The constants are schematic; only the shape A/m + B*m and the balance are the point.")
    print("  (Rubinstein's reading of the claimed proof: a cost x/m and a cost m, balanced at sqrt(x).)")
    examples = [(1009, [1, 0, 1, 1]),            # x^3 + x + 1
                (1999, [1, 0, 0, 2, 5]),         # x^4 + 2x + 5
                (1999, [1, 0, 3, 0, 1, 0, 7])]   # x^6 + 3x^4 + x^2 + 7
    for p, coeffs in examples:
        d = len(coeffs) - 1
        chi = legendre_table(p)
        vals = []
        for x in range(p):
            v = 0
            for c in coeffs:
                v = (v * x + c) % p
            vals.append(v)
        roots = sum(1 for v in vals if v == 0)
        s_count = sum(1 for v in vals if chi[v] == 1)
        char_sum = sum(chi[v] for v in vals)
        assert 2 * s_count == p - roots + char_sum
        weil = p / 2.0 + (d - 1) * math.sqrt(p) / 2.0
        poly = " + ".join(f"{c}x^{d - i}" for i, c in enumerate(coeffs) if c)
        print()
        print(f"  p = {p}, f = {poly} (d = {d}): COMPUTATION S = {s_count},"
              f" sum chi(f) = {char_sum}, |sum|/((d-1)sqrt p) = {abs(char_sum) / ((d - 1) * math.sqrt(p)):.3f}")
        print(f"    p/2 = {p / 2:.1f};  Weil's bound on S: {weil:.1f}")
        print("      m    term A    term B    budget(m)")
        best = None
        for m in [1, 2, 4, 8, 16, 24, 32, 48, 64, 128, 256]:
            if m >= p:
                continue
            b, fa, gb = stepanov_budget(p, d, m)
            if best is None or b < best[0]:
                best = (b, m)
            print(f"    {m:4d} {fa:9.1f} {gb:9.1f} {b:12.1f}")
        mstar = math.sqrt(p * (d - 1) / d)
        bstar = min(stepanov_budget(p, d, m)[0] for m in range(1, p))
        mbest = min(range(1, p), key=lambda m: stepanov_budget(p, d, m)[0])
        print(f"    optimal integer m = {mbest} (formula m* = {mstar:.1f}, sqrt(p) = {math.sqrt(p):.1f});"
              f" budget there = {bstar:.1f}")
        print(f"    so the heuristic count gives S <= p/2 + {bstar - p / 2:.1f}  vs  Weil p/2 + {weil - p / 2:.1f}"
              f"  vs actual p/2 + {s_count - p / 2:.1f}")
        print(f"    with m = 1 (no multiplicity) the same count gives only p/2 + {stepanov_budget(p, d, 1)[0] - p / 2:.1f}"
              " -- worse than the trivial bound S <= p.")


def part2b():
    header("Part 2b. Footnote 3 of the announcement: q N = M^k + R (exact check)")
    print("Setting (as written out by D. Watson's rh-weil-bound-toy): t(x) = chi(f(x)),")
    print("  Q(x) = x1 x2 + x2 x3 + ... + x_{k-1} x_k,  N = sum over Q(x) = 0 of t(x1)...t(xk),")
    print("  M = sum_x t(x),  S(h) = sum_x t(x1)...t(xk) e_p(h Q(x)),  R = sum_{h != 0} S(h).")
    print("THEOREM (orthogonality, elementary): p N = M^k + R.")
    print("THEOREM (k-1 Parseval steps, elementary): |S(h)| <= (p - r) p^((k-1)/2) for h != 0.")
    print("NOT checked here (and the only hard step): that the top term alpha^k of R does not")
    print("  cancel; given that, |alpha|^k <= p^((k+3)/2) and k -> infinity gives |alpha| <= sqrt(p).")
    print("  Watson's study reports this sign input is FALSE for some quadrics (k = 4, c1+c2+c3 = 0).")
    for p, coeffs, k in [(11, [1, 0, 1, 1], 3), (13, [1, 0, 1, 1], 4), (31, [1, 0, 1, 1], 3),
                         (29, [1, 0, 0, 2, 5], 4)]:
        chi = legendre_table(p)
        t = []
        for x in range(p):
            v = 0
            for c in coeffs:
                v = (v * x + c) % p
            t.append(chi[v])
        r = sum(1 for x in range(p) if t[x] == 0)
        M = sum(t)
        # exact N by dynamic programming over the path, tracking Q mod p
        # state: (last x, partial Q mod p) -> weighted count
        layer = {}
        for x1 in range(p):
            if t[x1]:
                layer[(x1, 0)] = layer.get((x1, 0), 0) + t[x1]
        for _ in range(k - 1):
            nxt = {}
            for (x, q), w in layer.items():
                for y in range(p):
                    if t[y]:
                        key = (y, (q + x * y) % p)
                        nxt[key] = nxt.get(key, 0) + w * t[y]
            layer = nxt
        N = sum(w for (x, q), w in layer.items() if q == 0)
        # S(h) by transfer matrices (floating point), for the bound check
        Rsum = 0j
        smax = 0.0
        for h in range(1, p):
            vec = [complex(t[x]) for x in range(p)]
            for _ in range(k - 1):
                vec = [t[y] * sum(vec[x] * cmath.exp(2j * math.pi * h * x * y / p) for x in range(p))
                       for y in range(p)]
            s_h = sum(vec)
            Rsum += s_h
            smax = max(smax, abs(s_h))
        R_exact = p * N - M ** k
        bound = (p - r) * p ** ((k - 1) / 2)
        print()
        print(f"  p = {p}, deg f = {len(coeffs) - 1}, k = {k}:  M = {M},  N = {N},  M^k = {M ** k}")
        print(f"    R = pN - M^k = {R_exact};  sum of S(h) numerically = {Rsum.real:.3f} (imag {Rsum.imag:+.1e})")
        print(f"    max_h |S(h)| = {smax:.1f}  <=  (p - r) p^((k-1)/2) = {bound:.1f}"
              f"  [{'holds' if smax <= bound + 1e-6 else 'FAILS'}]")
        print(f"    exponent check: |R| = {abs(R_exact)} vs p^((k+3)/2) = {p ** ((k + 3) / 2):.0f};"
              f" sign-input exponent 1/2 + 3/(2k) = {0.5 + 1.5 / k:.3f}")


# ---------------------------------------------------------------------------
# Part 3. Smoothed Chebyshev quantity G(x)
# ---------------------------------------------------------------------------
def part3():
    header("Part 3. The smoothed Chebyshev quantity G(x) (Rubinstein, section I.1)")
    print("G(x) = sum_{n <= x} Lambda(n) (x/n - 1) - x log x + (1 + gamma) x.")
    print("THEOREM (explicit formula): G(x) = log(2 pi) - sum_rho x^rho/(rho(rho-1)) + O(1/x^2).")
    print("THEOREM: if every zero has real part 1/2 then |G(x) - log 2pi| <= 0.0462 sqrt(x) for large x,")
    print("  since sum_rho 1/(rho(1-rho)) = 2 + gamma - log 4pi = 0.0461...")
    print("THEOREM (Landau, one-sided): an upper bound G(x) <= x^theta for all large x already")
    print("  excludes zeros with Re s > theta.  (The claimed proof needs it only on windows.)")
    print("COMPUTATION below (floating point with math.fsum; log 2pi = 1.838).  Rubinstein reports")
    print("  G(10^4) = 1.749, G(10^5) = 3.671, G(10^6) = 11.040.")
    X = 10 ** 6
    lam = [0.0] * (X + 1)
    for p in primes_upto(X):
        lp = math.log(p)
        q = p
        while q <= X:
            lam[q] = lp
            q *= p
    print("        x        G(x)  |G - log 2pi|   0.0462 sqrt(x)   G(x)/sqrt(x)")
    for x in [10 ** 3, 10 ** 4, 10 ** 5, 10 ** 6]:
        s = math.fsum(lam[n] * (x / n - 1.0) for n in range(2, x + 1) if lam[n])
        g = s - x * math.log(x) + (1 + EULER_GAMMA) * x
        print(f"  {x:9d} {g:10.3f} {abs(g - math.log(2 * math.pi)):14.3f} {0.0462 * math.sqrt(x):16.2f}"
              f" {g / math.sqrt(x):14.5f}")
    print("  Reading: G stays far inside +-0.0462 sqrt(x).  This is consistent with RH but proves")
    print("  nothing: a zero at 1/2 + delta + i gamma with huge gamma would show up only at huge x.")
    print("  What the claimed proof supplies is an UPPER bound G(x) <= x^(1/2+9e) on windows")
    print("  [Y, Y^(3/2)] for arbitrarily large Y -- a statement no computation can reach.")


# ---------------------------------------------------------------------------
# Part 4. Chebyshev / Erdos binomial bound
# ---------------------------------------------------------------------------
def part4():
    header("Part 4. Divisibility <= size: primes in (n, 2n] and binom(2n, n) <= 4^n")
    print("THEOREM (elementary): every prime in (n, 2n] divides binom(2n, n), and")
    print("  4^n/(2n+1) <= binom(2n, n) <= 4^n.  A nonzero integer is at least as large as")
    print("  any product of distinct primes that divides it, hence")
    print("    theta(2n) - theta(n) = sum_{n < p <= 2n} log p <= log binom(2n, n) <= n log 4.")
    print("  Summing over n = x/2, x/4, ...  gives theta(x) <= (log 4) x = 1.386 x (Chebyshev-Erdos).")
    print("  Truth (prime number theorem): theta(2n) - theta(n) ~ n.  RH: error O(sqrt(n) log^2 n).")
    print("COMPUTATION:")
    print("        n   theta(2n)-theta(n)   log binom(2n,n)    n log 4   ratio theta-diff / n")
    P = primes_upto(2 * 10 ** 6)
    logs = [math.log(p) for p in P]
    import bisect
    for n in [10, 100, 1000, 10 ** 4, 10 ** 5, 10 ** 6]:
        lo = bisect.bisect_right(P, n)
        hi = bisect.bisect_right(P, 2 * n)
        td = math.fsum(logs[lo:hi])
        lb = math.lgamma(2 * n + 1) - 2 * math.lgamma(n + 1)
        print(f"  {n:7d} {td:20.2f} {lb:17.2f} {n * math.log(4):12.2f} {td / n:12.4f}")
    print("  Reading: the inequality always holds, but it loses a constant factor (1 vs 1.386)")
    print("  forever.  The integer binom(2n, n) is 'divisible' (by all primes in (n, 2n]) and")
    print("  'small' (<= 4^n), yet the two sides never meet up to an error of size sqrt(n).")
    print("  The claimed proof is described (Rubinstein, Jaswal) as the same comparison of")
    print("  divisibility with size, made with far better 'integers' (entries of theta lifts)")
    print("  so that the comparison is sharp up to x^(1/2+e).  That step is NOT illustrated here.")


if __name__ == "__main__":
    print("Toy computations for the 'Key ideas' section.  Generated by scripts/toy_finite_field.py")
    print("Nothing here checks the claimed proof; parts 1-4 check classical facts and")
    print("illustrate the SHAPE of the argument (divisibility vs size, multiplicity vs degree).")
    part1()
    part2()
    part2b()
    part3()
    part4()
    print()
    print(f"[total runtime {time.time() - T0:.1f} s]")
