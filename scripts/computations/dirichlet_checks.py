"""Dirichlet characters of small modulus: orthogonality, Gauss sums, functional equations, and
zero counts in boxes by the argument principle.

  fe    [Q]        every character mod q <= Q (default 30): orthogonality; primitive ones found
                   from the definition and counted against sum_{d|q} mu(q/d) phi(d); |tau(chi)|^2 = q;
                   the functional equation Lambda(s, chi) = tau(chi)/(i^a sqrt q) Lambda(1-s, conj chi)
                   at random points; for zeta: xi(s) = xi(1-s), zeta(-2n) = 0, zeta(1-2n) = -B_2n/(2n).
  near1 [D] [T]    every real primitive character chi_d (d a fundamental discriminant, |d| <= D, default 200):
                   the number of zeros in the thin box [1 - 1/400, 2] x [-T, T] (default T = 10), by the
                   same argument-principle routine.
  boxes [Q] [T]    every primitive character mod q <= Q (default 13) and zeta: the number of zeros
                   in [sigma, 3] x [-T, T] by tracking arg f along the boundary, for sigma = 0.51
                   (right of the critical line) and sigma = 0.49 (the line included). For zeta,
                   f(s) = (s - 1) zeta(s).

Floating-point computation with mpmath (30 digits for fe, 15 for boxes), not interval arithmetic.
Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/dirichlet_checks.py fe|boxes ...
"""
import math
import random
import sys
import time
from fractions import Fraction
from math import gcd

import mpmath as mp


def factor(n):
    out, p = {}, 2
    while p * p <= n:
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out


def phi(n):
    r = n
    for p in factor(n):
        r = r // p * (p - 1)
    return r


def mobius(n):
    f = factor(n)
    return 0 if any(e > 1 for e in f.values()) else (-1) ** len(f)


def primitive_root(p):
    for g in range(2, p):
        if all(pow(g, (p - 1) // r, p) != 1 for r in factor(p - 1)):
            return g


def local_logs(pk, p, k):
    """Discrete logarithms on (Z/p^k)^*: a list of (order, log) generators-coordinates for each unit."""
    units = [a for a in range(pk) if gcd(a, p) == 1]
    if p == 2:
        if k == 1:
            return [], {1: ()}
        if k == 2:
            return [2], {1: (0,), 3: (1,)}
        orders = [2, 2 ** (k - 2)]
        table = {}
        for e1 in range(2):
            for e2 in range(2 ** (k - 2)):
                table[(pow(-1, e1, pk) * pow(5, e2, pk)) % pk] = (e1, e2)
        return orders, table
    g = primitive_root(p)
    # a primitive root mod p^k: g or g + p
    if k > 1 and pow(g, p - 1, p * p) == 1:
        g += p
    order = pk // p * (p - 1)
    table, x = {}, 1
    for e in range(order):
        table[x] = (e,)
        x = x * g % pk
    return [order], table


class Character:
    """chi(n) = exp(2 pi i * r(n)) with r(n) an exact rational number in [0, 1), or 0 if gcd(n, q) > 1."""

    def __init__(self, q, parts, exps):
        self.q, self.parts, self.exps = q, parts, exps

    def phase(self, n):
        n %= self.q
        if gcd(n, self.q) != 1:
            return None
        r = Fraction(0)
        for (pk, orders, table), ex in zip(self.parts, self.exps):
            coords = table[n % pk]
            for c, o, e in zip(coords, orders, ex):
                r += Fraction(c * e, o)
        return r % 1

    def value(self, n):
        ph = self.phase(n)
        return mp.mpc(0) if ph is None else mp.expjpi(2 * mp.mpf(ph.numerator) / ph.denominator)

    def values(self):
        return [self.value(n) for n in range(self.q)]

    def is_trivial(self):
        return all(e == 0 for ex in self.exps for e in ex)

    def parity(self):
        return 0 if self.phase(-1) == 0 else 1


def characters(q):
    parts = []
    for p, k in factor(q).items():
        orders, table = local_logs(p ** k, p, k)
        parts.append((p ** k, orders, table))
    exps = [[]]
    for _, orders, _ in parts:
        local = [[]]
        for o in orders:
            local = [l + [e] for l in local for e in range(o)]
        exps = [e + [tuple(l)] for e in exps for l in local]
    return [Character(q, parts, ex) for ex in exps]


def is_primitive(chi):
    """From the definition: chi is not induced from a proper divisor d of q, i.e. for every d | q,
    d < q, chi is non-trivial on the units n = 1 (mod d)."""
    q = chi.q
    for d in range(1, q):
        if q % d:
            continue
        if all(chi.phase(n) == 0 for n in range(1, q) if gcd(n, q) == 1 and n % d == 1 % d):
            return False
    return True


def gauss_sum(chi):
    q = chi.q
    return mp.fsum(chi.value(a) * mp.expjpi(mp.mpf(2 * a) / q) for a in range(q))


def L(s, chi_values, derivative=0):
    return mp.dirichlet(s, chi_values, derivative)


def completed(s, q, a, chi_values):
    return (mp.mpf(q) / mp.pi) ** ((s + a) / 2) * mp.gamma((s + a) / 2) * L(s, chi_values)


def run_fe(Q):
    mp.mp.dps = 30
    rng = random.Random(20261122)
    tol = mp.mpf(10) ** -20
    worst = {"orth": 0, "gauss": 0, "fe": 0, "xi": 0}
    n_chars = n_prim = n_points = 0
    count_ok = True
    for q in range(1, Q + 1):
        chars = characters(q)
        assert len(chars) == phi(q)
        n_chars += len(chars)
        vals = [[c.value(n) for n in range(q)] for c in chars]
        # orthogonality: sum_n chi(n) conj psi(n) = phi(q) [chi = psi]; sum_chi chi(a) conj chi(b) = phi(q) [a = b], gcd = 1
        for i in range(len(chars)):
            for j in range(len(chars)):
                s = mp.fsum(vals[i][n] * mp.conj(vals[j][n]) for n in range(q))
                worst["orth"] = max(worst["orth"], abs(s - (phi(q) if i == j else 0)))
        for a in range(q):
            for b in range(q):
                if gcd(a, q) == 1 and gcd(b, q) == 1:
                    s = mp.fsum(v[a] * mp.conj(v[b]) for v in vals)
                    worst["orth"] = max(worst["orth"], abs(s - (phi(q) if a == b else 0)))
        prim = [c for c in chars if is_primitive(c)]
        expected = sum(mobius(q // d) * phi(d) for d in range(1, q + 1) if q % d == 0)
        count_ok &= len(prim) == expected
        for c in prim:
            if q == 1:
                continue
            n_prim += 1
            tau = gauss_sum(c)
            worst["gauss"] = max(worst["gauss"], abs(abs(tau) ** 2 - q))
            a = c.parity()
            eps = tau / (mp.mpc(0, 1) ** a * mp.sqrt(q))
            v = c.values()
            vbar = [mp.conj(x) for x in v]
            for _ in range(3):
                s = mp.mpc(rng.uniform(-1, 2), rng.uniform(-20, 20))
                lhs = completed(s, q, a, v)
                rhs = eps * completed(1 - s, q, a, vbar)
                worst["fe"] = max(worst["fe"], abs(lhs - rhs) / abs(lhs))
                n_points += 1
    xi = lambda s: s * (s - 1) / 2 * mp.pi ** (-s / 2) * mp.gamma(s / 2) * mp.zeta(s)
    for _ in range(50):
        s = mp.mpc(rng.uniform(-3, 4), rng.uniform(-40, 40))
        worst["xi"] = max(worst["xi"], abs(xi(s) - xi(1 - s)) / abs(xi(s)))
    trivial = max(abs(mp.zeta(-2 * n)) for n in range(1, 31))
    odd_ok = all(abs(mp.zeta(1 - 2 * n) + mp.bernoulli(2 * n) / (2 * n)) < tol * (1 + abs(mp.bernoulli(2 * n))) for n in range(1, 31))
    print(f"moduli q <= {Q}: {n_chars} characters, {n_prim} primitive non-trivial ones")
    print(f"number of primitive characters equals sum_(d|q) mu(q/d) phi(d) for every q: {count_ok}")
    print(f"orthogonality, largest error: {mp.nstr(worst['orth'], 3)}")
    print(f"| |tau(chi)|^2 - q |, largest: {mp.nstr(worst['gauss'], 3)}")
    print(f"functional equation of L(s, chi) at {n_points} random points, largest relative error: {mp.nstr(worst['fe'], 3)}")
    print(f"xi(s) = xi(1 - s) at 50 random points, largest relative error: {mp.nstr(worst['xi'], 3)}")
    print(f"max |zeta(-2n)|, n = 1..30: {mp.nstr(trivial, 3)}; zeta(1-2n) = -B_2n/(2n) for n = 1..30: {odd_ok}; zeta(0) = {mp.zeta(0)}")
    print(f"all within 1e-20: {max(worst.values()) < tol and count_ok and odd_ok and trivial < tol}")


def winding(f, path, h0=0.05, max_darg=0.4, h_min=1e-6):
    """Number of turns of f along the closed polygon `path`, with adaptive steps so that each step
    changes arg f by less than max_darg. Returns (turns, smallest |f| seen, evaluations)."""
    total, fmin, evals = mp.mpf(0), mp.inf, 0
    for a, b in zip(path, path[1:] + path[:1]):
        length = abs(b - a)
        u, fu = mp.mpf(0), f(a)
        evals += 1
        fmin = min(fmin, abs(fu))
        h = h0
        while length - u > mp.mpf(10) ** -12:
            step = min(h, length - u)
            while True:
                z = a + (b - a) * (u + step) / length
                fz = f(z)
                evals += 1
                d = mp.arg(fz / fu)
                if abs(d) < max_darg:
                    break
                if step < h_min:
                    raise RuntimeError(f"arg f changes by {d} over a step of {step} near {z}")
                step /= 2
            total += d
            u += step
            fu = fz
            fmin = min(fmin, abs(fz))
            h = min(h0, step * 2)
    return total / (2 * mp.pi), fmin, evals


def run_boxes(Q, T):
    mp.mp.dps = 15
    start = time.time()
    rows = []
    def box(sigma):
        return [mp.mpc(sigma, -T), mp.mpc(3, -T), mp.mpc(3, T), mp.mpc(sigma, T)]
    def zeta_f(s):
        return (s - 1) * mp.zeta(s)
    funcs = [("zeta", 1, zeta_f)]
    for q in range(3, Q + 1):
        for c in characters(q):
            if not c.is_trivial() and is_primitive(c):
                v = c.values()
                funcs.append((f"q={q} chi#{len(funcs)}", q, (lambda vv: (lambda s: mp.dirichlet(s, vv)))(v)))
    total_evals = 0
    for name, q, f in funcs:
        right, fmin_r, e1 = winding(f, box(0.51))
        line, fmin_l, e2 = winding(f, box(0.49))
        total_evals += e1 + e2
        rows.append((name, q, right, line, min(fmin_r, fmin_l)))
        print(f"{name:>14}: zeros in [0.51,3]x[-{T},{T}] = {mp.nstr(right, 6)}; in [0.49,3]x[-{T},{T}] = {mp.nstr(line, 6)}; min|f| on boundary {mp.nstr(min(fmin_r, fmin_l), 3)}", flush=True)
    right_counts = [int(mp.nint(r[2])) for r in rows]
    line_counts = [int(mp.nint(r[3])) for r in rows]
    worst_int = max(max(abs(r[2] - mp.nint(r[2])), abs(r[3] - mp.nint(r[3]))) for r in rows)
    print(f"functions: {len(rows)} (zeta and the primitive characters mod 3..{Q}); T = {T}")
    print(f"zeros right of Re s = 0.51 in the boxes: {sum(right_counts)} in total")
    print(f"zeros in the boxes with the critical line: {sum(line_counts)} in total, per function {line_counts}")
    print(f"largest distance of a winding number from an integer: {mp.nstr(worst_int, 3)}")
    print(f"evaluations: {total_evals}; time {time.time() - start:.0f} s")


def kronecker(d, n):
    """Kronecker symbol (d / n), n >= 1."""
    result = 1
    while n % 2 == 0:
        n //= 2
        if d % 2 == 0:
            return 0
        result *= 1 if d % 8 in (1, 7) else -1
    a, m = d % n, n
    while a:
        while a % 2 == 0:
            a //= 2
            if m % 8 in (3, 5):
                result = -result
        a, m = m, a
        if a % 4 == 3 and m % 4 == 3:
            result = -result
        a %= m
    return result if m == 1 else 0


def fundamental(d):
    def squarefree(n):
        return all(n % (p * p) for p in range(2, math.isqrt(n) + 1))
    if d % 4 == 1:
        return squarefree(abs(d))
    if d % 4 == 0:
        m = d // 4
        return m % 4 in (2, 3) and squarefree(abs(m))
    return False


def run_near1(D, T):
    mp.mp.dps = 15
    start = time.time()
    sigma = 1 - mp.mpf(1) / 400
    box = [mp.mpc(sigma, -T), mp.mpc(2, -T), mp.mpc(2, T), mp.mpc(sigma, T)]
    count, zeros, worst, evals, fmin = 0, 0, 0, 0, mp.inf
    for d in [x for x in range(-D, D + 1) if x not in (0, 1) and fundamental(x)]:
        q = abs(d)
        chi = [0] + [kronecker(d, n) for n in range(1, q)]
        f = (lambda vv: (lambda s: mp.dirichlet(s, vv)))(chi)
        turns, smallest, e = winding(f, box, h0=0.1)
        count += 1
        evals += e
        fmin = min(fmin, smallest)
        zeros += int(mp.nint(turns))
        worst = max(worst, abs(turns - mp.nint(turns)))
    print(f"real primitive characters chi_d, d fundamental, |d| <= {D}: {count}")
    print(f"box [1 - 1/400, 2] x [-{T}, {T}]: zeros found in total: {zeros}")
    print(f"largest distance of a winding number from an integer: {mp.nstr(worst, 3)}; smallest |L| on a boundary: {mp.nstr(fmin, 4)}")
    print(f"evaluations: {evals}; time {time.time() - start:.0f} s")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "fe"
    if mode == "fe":
        run_fe(int(sys.argv[2]) if len(sys.argv) > 2 else 30)
    elif mode == "near1":
        run_near1(int(sys.argv[2]) if len(sys.argv) > 2 else 200, float(sys.argv[3]) if len(sys.argv) > 3 else 10)
    else:
        run_boxes(int(sys.argv[2]) if len(sys.argv) > 2 else 13, float(sys.argv[3]) if len(sys.argv) > 3 else 30)
