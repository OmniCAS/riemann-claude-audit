"""Stepanov's auxiliary function, built and checked on small curves over finite fields.

1. y^2 = f(x) over F_p (Stepanov's polynomial form).  For S = {x in F_p : f(x) a non-zero square},
   a polynomial F(X) = sum_{j<J} (r_j(X) + s_j(X) g(X)) X^(jp), g = f^((p-1)/2), deg r_j, s_j < K,
   is found by solving the linear conditions that make f^k F^(k) agree, at every x in S, with a
   polynomial that is required to vanish identically (k < M).  Then F != 0, F vanishes to order
   >= M at every x in S, and M |S| <= deg F.  The multiplicities are checked by division.
   Parameters as in Step 5 of the theorem (order of vanishing M): M = floor(sqrt p), K = floor((p - d + 1)/2),
   J = floor((M(K-1) + (d-1)M(M-1)/2) / (2K - M)) + 1, d = deg f.
2. Bombieri's form over F_q, q = q0^2: for a curve with one point P0 at infinity, functions
   f = sum_i a_i^M b_i^q (a_i in L(l), b_i in L(n), M = q0) with sum_i a_i^M b_i = 0.  Then
   f = h^M, h = sum_i a_i b_i^(q/M) vanishes at every affine rational point, and
   N - 1 <= (pole order of h at P0) <= l + nq/M.  Genus 1 over F_25 and genus 2 over F_121.
3. The balance: the bound of Step 4 minus p/2, as a function of M, for p = 10007, d = 3.
4. The bound of Step 4 (parameters of Step 5) against the true |S| for f = x^3 + x + 1 and every
   prime 144 < p < 20000; Theorem 1 simplifies this bound to p/2 + 1.5(d+1) sqrt p.

Exact arithmetic over finite fields; no randomness.

Run: python3 -I scripts/computations/stepanov_count.py
"""
import math
import time

start = time.time()


def primes_upto(n):
    sieve = bytearray([1]) * (n + 1)
    sieve[0:2] = b"\x00\x00"
    for i in range(2, math.isqrt(n) + 1):
        if sieve[i]:
            sieve[i * i :: i] = bytearray(len(sieve[i * i :: i]))
    return [i for i in range(n + 1) if sieve[i]]


# ---------------------------------------------------------------- polynomials over F_p (lists, low to high)
def trim(a):
    while a and a[-1] == 0:
        a.pop()
    return a


def padd(a, b, p):
    n = max(len(a), len(b))
    return trim([((a[i] if i < len(a) else 0) + (b[i] if i < len(b) else 0)) % p for i in range(n)])


def pmul(a, b, p):
    if not a or not b:
        return []
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                out[i + j] = (out[i + j] + x * y) % p
    return trim(out)


def pscale(a, c, p):
    return trim([x * c % p for x in a])


def pderiv(a, p):
    return trim([i * a[i] % p for i in range(1, len(a))])


def ppow(a, e, p):
    out, base = [1], a[:]
    while e:
        if e & 1:
            out = pmul(out, base, p)
        base = pmul(base, base, p)
        e >>= 1
    return out


def peval(a, x, p):
    v = 0
    for c in reversed(a):
        v = (v * x + c) % p
    return v


def divide_linear(a, x, p):
    """Return (quotient, remainder) of a(X) divided by X - x."""
    if not a:
        return [], 0
    q = [0] * (len(a) - 1)
    r = a[-1]
    for i in range(len(a) - 2, -1, -1):
        q[i] = r
        r = (a[i] + r * x) % p
    return trim(q), r


def kernel_vector(rows, ncols, add, mul, neg, inv, zero=0):
    """A non-zero vector v with rows . v = 0 (needs rank < ncols); generic field operations."""
    rows = [r[:] for r in rows]
    pivots = []
    r = 0
    for col in range(ncols):
        piv = next((i for i in range(r, len(rows)) if rows[i][col] != zero), None)
        if piv is None:
            continue
        rows[r], rows[piv] = rows[piv], rows[r]
        c = inv(rows[r][col])
        rows[r] = [mul(c, v) for v in rows[r]]
        for i in range(len(rows)):
            if i != r and rows[i][col] != zero:
                t = neg(rows[i][col])
                rows[i] = [add(a, mul(t, b)) for a, b in zip(rows[i], rows[r])]
        pivots.append(col)
        r += 1
        if r == len(rows):
            break
    free = next(c for c in range(ncols) if c not in set(pivots))
    v = [zero] * ncols
    v[free] = 1
    for i, col in enumerate(pivots):
        v[col] = neg(rows[i][free])
    return v


# ---------------------------------------------------------------- part 1: y^2 = f(x) over F_p
def stepanov_parameters(p, m):
    D = math.isqrt(p)
    K = (p - m + 1) // 2
    X = D * (K - 1) + (m - 1) * D * (D - 1) // 2
    J = X // (2 * K - D) + 1
    return D, K, J


def stepanov_polynomial(p, f):
    m = len(f) - 1
    c = (p - 1) // 2
    D, K, J = stepanov_parameters(p, m)
    assert 2 * (K - 1) + m < p and D <= c and J * (2 * K - D) > D * (K - 1) + (m - 1) * D * (D - 1) // 2
    df = pderiv(f, p)
    P = [[1]]  # D^i g = f^(c-i) P_i
    for i in range(D - 1):
        P.append(padd(pscale(pmul(df, P[i], p), (c - i) % p, p), pmul(f, pderiv(P[i], p), p), p))
    fpow = [[1]]
    for k in range(D):
        fpow.append(pmul(fpow[-1], f, p))
    binom = [[math.comb(k, i) % p for i in range(k + 1)] for k in range(D)]
    falling = lambda i, k: math.perm(i, k) % p  # i (i-1) ... (i-k+1)
    # Columns: unknowns r_j[i], s_j[i]; rows: coefficients of T_k (k < D) = sum_j X^j (A_jk + B_jk).
    lengths = [J + K - 1 + k * (m - 1) for k in range(D)]
    offsets = [sum(lengths[:k]) for k in range(D)]
    nrows = sum(lengths)
    columns = []
    for kind in ("r", "s"):
        for j in range(J):
            for i in range(K):
                col = [0] * nrows
                for k in range(D):
                    if kind == "r":
                        contrib = pscale(fpow[k], falling(i, k), p) if i >= k else []
                        contrib = [0] * (i - k) + contrib if i >= k else []
                    else:
                        contrib = []
                        for l in range(k + 1):
                            e = k - l
                            if i < e:
                                continue
                            term = pmul(fpow[e], P[l], p)
                            term = pscale([0] * (i - e) + term, binom[k][l] * falling(i, e) % p, p)
                            contrib = padd(contrib, term, p)
                    for t, v in enumerate(contrib):
                        col[offsets[k] + j + t] = (col[offsets[k] + j + t] + v) % p
                columns.append(col)
    ncols = len(columns)
    rows = [[columns[c][r] for c in range(ncols)] for r in range(nrows)]
    rows = [r for r in rows if any(r)]
    v = kernel_vector(rows, ncols, lambda a, b: (a + b) % p, lambda a, b: a * b % p,
                      lambda a: -a % p, lambda a: pow(a, p - 2, p))
    r_j = [trim(v[j * K:(j + 1) * K]) for j in range(J)]
    s_j = [trim(v[J * K + j * K:J * K + (j + 1) * K]) for j in range(J)]
    g = ppow(f, c, p)
    F = []
    for j in range(J):
        F = padd(F, [0] * (j * p) + padd(r_j[j], pmul(s_j[j], g, p), p), p) if (r_j[j] or s_j[j]) else F
    return dict(D=D, K=K, J=J, unknowns=ncols, equations=nrows, F=F)


def square_classes(p, f):
    squares = {x * x % p for x in range(1, p)}
    S = [x for x in range(p) if peval(f, x, p) in squares]
    roots = [x for x in range(p) if peval(f, x, p) == 0]
    return S, roots


print("1. Stepanov's polynomial for y^2 = f(x) over F_p")
for p, f in [(53, [1, 1, 0, 1]), (101, [1, 1, 0, 1])]:
    t = time.time()
    data = stepanov_polynomial(p, f)
    F = data["F"]
    S, roots = square_classes(p, f)
    mults = []
    for x in S:
        a, k = F[:], 0
        while True:
            q, r = divide_linear(a, x, p)
            if r:
                break
            a, k = q, k + 1
        mults.append(k)
    print(f"   p = {p}, f = x^3 + x + 1: M = {data['D']}, K = {data['K']}, J = {data['J']}; "
          f"{data['unknowns']} unknowns, {data['equations']} linear conditions")
    print(f"   F != 0: {bool(F)}; deg F = {len(F) - 1} (bound K - 1 + cd + (J-1)p = "
          f"{data['K'] - 1 + (p - 1) // 2 * 3 + (data['J'] - 1) * p})")
    print(f"   |S| = {len(S)} points with f(x) a non-zero square; least order of vanishing of F on S: {min(mults)} "
          f"(needed >= M = {data['D']}); total order on S: {sum(mults)} <= deg F")
    print(f"   bound |S| <= floor(deg F / M) = {(len(F) - 1) // data['D']}; p/2 = {p / 2}; "
          f"N = #{{y^2 = f(x)}} = 2|S| + #roots = {2 * len(S) + len(roots)}  ({time.time() - t:.1f} s)")


# ---------------------------------------------------------------- part 2: Bombieri's form over F_q, q = p^2
class Fq:
    """F_{p^2} = F_p[t]/(t^2 - n), n a non-square; element a + b t coded as a + p b."""

    def __init__(self, p):
        self.p, self.q = p, p * p
        self.n = next(a for a in range(2, p) if pow(a, (p - 1) // 2, p) == p - 1)
        q = self.q
        self.mul_t = [[0] * q for _ in range(q)]
        for x in range(q):
            a, b = x % p, x // p
            for y in range(q):
                c, d = y % p, y // p
                self.mul_t[x][y] = (a * c + b * d * self.n) % p + p * ((a * d + b * c) % p)
        self.inv_t = [0] * q
        for x in range(1, q):
            self.inv_t[x] = next(y for y in range(1, q) if self.mul_t[x][y] == 1)

    def add(self, x, y):
        p = self.p
        return (x % p + y % p) % p + p * ((x // p + y // p) % p)

    def neg(self, x):
        p = self.p
        return (-(x % p)) % p + p * ((-(x // p)) % p)

    def mul(self, x, y):
        return self.mul_t[x][y]

    def frob(self, x):  # x -> x^p : a + b t -> a - b t
        p = self.p
        return x % p + p * ((-(x // p)) % p)


def bombieri(p, fpoly, genus):
    """Curve y^2 = fpoly(x), deg fpoly = 2*genus + 1, over F_q, q = p^2; P0 the point at infinity."""
    K = Fq(p)
    q, M = p * p, p
    odd = 2 * genus + 1  # pole order of y; x has pole order 2

    def basis(k):  # monomials x^i y^j with pole order 2i + odd*j <= k, j in {0, 1}
        return [(i, j) for j in (0, 1) for i in range(k // 2 + 1) if 2 * i + odd * j <= k]

    # functions: dict {(i, j): coefficient in F_q}, j in {0, 1}
    def fadd(u, v):
        out = dict(u)
        for e, c in v.items():
            out[e] = K.add(out.get(e, 0), c)
            if out[e] == 0:
                del out[e]
        return out

    fco = {i: c % p for i, c in enumerate(fpoly) if c % p}

    def fmul(u, v):
        out = {}
        for (i1, j1), c1 in u.items():
            for (i2, j2), c2 in v.items():
                c = K.mul(c1, c2)
                if j1 + j2 < 2:
                    terms = [((i1 + i2, j1 + j2), c)]
                else:  # y^2 = f(x)
                    terms = [((i1 + i2 + k, 0), K.mul(c, a)) for k, a in fco.items()]
                for e, cc in terms:
                    out[e] = K.add(out.get(e, 0), cc)
                    if out[e] == 0:
                        del out[e]
        return out

    def fpow(u, e):
        out, base = {(0, 0): 1}, u
        while e:
            if e & 1:
                out = fmul(out, base)
            base = fmul(base, base)
            e >>= 1
        return out

    ell = genus * M // (genus + 1) + genus + 1
    n = M + 2 * genus
    assert ell * M < q
    A = basis(ell)
    B = basis(n)
    assert len(A) == ell + 1 - genus and len(B) == n + 1 - genus
    a_M = [fpow({e: 1}, M) for e in A]
    unknowns = [(ia, eb) for ia in range(len(A)) for eb in B]
    target = basis(ell * M + n)
    columns = [fmul(a_M[ia], {eb: 1}) for ia, eb in unknowns]
    for col in columns:
        assert all(e in target for e in col)
    rows = [[col.get(e, 0) for col in columns] for e in target]
    rows = [r for r in rows if any(r)]
    v = kernel_vector(rows, len(unknowns), K.add, K.mul, K.neg, lambda a: K.inv_t[a])
    b = [{} for _ in A]
    for (ia, eb), c in zip(unknowns, v):
        if c:
            b[ia][eb] = c
    # h = sum_i a_i b_i^(q/M); here q/M = p, and b^p applies Frobenius to the coefficients.
    h = {}
    for ia, ea in enumerate(A):
        bp = {}
        for e, c in b[ia].items():
            bp = fadd(bp, fmul({(0, 0): K.frob(c)}, fpow({e: 1}, p)))
        h = fadd(h, fmul({ea: 1}, bp))
    pole_h = max(2 * i + odd * j for (i, j) in h) if h else None

    def ev(u, x, y):
        s = 0
        for (i, j), c in u.items():
            t = c
            for _ in range(i):
                t = K.mul(t, x)
            if j:
                t = K.mul(t, y)
            s = K.add(s, t)
        return s

    def evf(x):
        s, xp = 0, 1
        for i in range(len(fpoly)):
            s = K.add(s, K.mul(fpoly[i] % p, xp))
            xp = K.mul(xp, x)
        return s

    points = [(x, y) for x in range(q) for y in range(q) if K.mul(y, y) == evf(x)]
    zeros = sum(1 for (x, y) in points if ev(h, x, y) == 0)
    N = len(points) + 1
    print(f"   genus {genus}, y^2 = {fpoly} (coefficients from x^0), over F_{q}: l = {ell}, n = {n}, M = {M}; "
          f"dim V = {len(unknowns)}, dim L(lM+n) = {len(target)}")
    print(f"   h != 0: {bool(h)}; h vanishes at {zeros} of the {len(points)} affine rational points; "
          f"pole order of h at P0 = {pole_h} (bound l + nq/M = {ell + n * q // M})")
    print(f"   N = {N}; Stepanov-Bombieri bound q + (2g+1) q0 = {q + (2 * genus + 1) * p}; "
          f"Hasse-Weil q + 1 + 2g q0 = {q + 1 + 2 * genus * p}")


print("2. Bombieri's form over F_q, q = q0^2, q0 > (g+1)^2")
t = time.time()
bombieri(5, [1, 1, 0, 1], 1)
bombieri(11, [1, 1, 0, 0, 0, 1], 2)
print(f"   ({time.time() - t:.1f} s)")


# ---------------------------------------------------------------- part 3: the balance
def bound_for(p, m, D):
    c = (p - 1) // 2
    K = (p - m + 1) // 2
    X = D * (K - 1) + (m - 1) * D * (D - 1) // 2
    J = X // (2 * K - D) + 1
    return (K - 1 + c * m + (J - 1) * p) / D


p, m = 10007, 3
print(f"3. The balance, p = {p}, d = {m}, sqrt p = {math.sqrt(p):.1f}: (bound(M) - p/2)/sqrt p")
row = []
for D in [2, 5, 10, 25, 50, 75, 100, 150, 200, 400, 1000, 2500]:
    row.append(f"M={D}: {(bound_for(p, m, D) - p / 2) / math.sqrt(p):.2f}")
print("   " + ", ".join(row))
best = min(range(2, 3000), key=lambda D: bound_for(p, m, D))
print(f"   best M = {best}, value {(bound_for(p, m, best) - p / 2) / math.sqrt(p):.3f}")

# ---------------------------------------------------------------- part 4: the bound against the truth
worst_true, worst_bound = (0, 0), (0, 0)
count = 0
for p in primes_upto(20000):
    if p < 144:
        continue
    count += 1
    S, _ = square_classes(p, [1, 1, 0, 1]) if p < 3000 else (None, None)
    if S is None:
        squares = bytearray(p)
        for x in range(1, p):
            squares[x * x % p] = 1
        S = [x for x in range(p) if squares[(x * x * x + x + 1) % p]]
    D = math.isqrt(p)
    tr = (len(S) - p / 2) / math.sqrt(p)
    bd = (bound_for(p, 3, D) - p / 2) / math.sqrt(p)
    assert len(S) <= bound_for(p, 3, D)
    worst_true = max(worst_true, (tr, p))
    worst_bound = max(worst_bound, (bd, p))
print(f"4. f = x^3 + x + 1, the {count} primes 144 < p < 20000: (|S| - p/2)/sqrt p is at most "
      f"{worst_true[0]:.3f} (p = {worst_true[1]}); for the Step-4 bound with Step-5 parameters, (bound - p/2)/sqrt p "
      f"is at most {worst_bound[0]:.3f} (p = {worst_bound[1]}), below Theorem 1's simplified 1.5(d+1) = 6")
print(f"time {time.time() - start:.1f} s")
