"""Averaging over translates and tops on a host field: the shares, the Fourier coefficient 1/(3o+1),
and the combination of the functions G that remains.

A host is built from a Dirichlet character psi (conductor M, order o), an integer e and primes q, d with
q = 3 (mod 8), d = 7 (mod 16), -d a square modulo the odd primes of qM. With N1 = lcm(2^(e+2), M),
N = N1 q d, U1 = {a mod N1 : a = +-1 (mod 2^(e+2)), psi(a) = 1} and H = (Z/N1)^x / U1, the Galois group of
the host field is G = (Z/2)^2 x H: a unit a mod N goes to (e1, e2, [(a/q) a mod N1]) with (-1)^e1 = (a/d),
(-1)^e2 = (a/q); the factor (a/q) makes complex conjugation equal to (1, 1, 0) for every psi (for even psi,
[-1] = 0 in H and the factor changes nothing). A character (alpha, beta', eta) of G then corresponds to the
Dirichlet character (./d)^alpha (./q)^(beta' + parity of eta) eta. Phi = {e1 = 0}, f = |Phi| = 2|H|, the partner map is p_t(e1, e2, h) = (e1 + 1, e2 + 1, h t),
and A0 is the image of ker(psi) in H (index o). For u0 in A0 and a thick set T2 in A0 the place
(0, e2, h) is thick when e2 = 1 and h lies in T2 u0. Psi0 is the set of characters of G trivial on
{0} x {0} x A0.

The script checks, for three hosts (psi = 1; psi of order 3 modulo 7, even; psi of order 6 modulo 7, odd):
  0. complex conjugation: the map with the factor (a/q) sends -1 to (1, 1, 0); the map without it sends -1
     to (1, 1, [-1]), which differs from (1, 1, 0) exactly when psi is odd;
  1. the structure: |H| = c 2^e with c | o, A0 cyclic of index o, mapped injectively to (Z/2^(e+2))^x/{+-1},
     the characters of H trivial on A0 are the powers of psi, |Psi0| = 4o;
  2. the Fourier dictionary: for every character of G and every prime power p^i <= X, the coset mean
     |I_p|^-1 sum_{x in I_p} psi(i sigma_p + x) (inertia groups and Frobenius elements from the cyclotomic
     description) equals chi*(p^i) for the primitive Dirichlet character chi* inducing a -> psi(art a),
     computed independently from its local components, with the labelling (alpha, beta', eta) <-> 
     (./d)^alpha (./q)^(beta' + parity of eta) eta; for odd psi the labelling without the parity is checked to fail;
  3. the shares: a set T of tops with exactly 4k elements in A0 and 3k in every other coset has
     (1/N_T) sum_t chi(t) = 1/(3o+1) for the non-trivial characters trivial on A0; equal shares give 0;
     perturbed shares obey |sum_t chi(t) - N_T/(3o+1)| <= o delta N_T;
  4. the averaging identity: with every thick node equal to b and arbitrary values G_psi (random complex
     numbers, drawn with random.Random(20261122)),
        (1/|A0|) sum_{u0 in A0} (1/f) sum_{g not in Phi, p_t g thick for u0} sum_psi conj(psi(g)) b G_psi
          = (delta2/2) b sum_{psi in Psi0} psi(1,0,0) psi(0,0,t) G_psi,   delta2 = |T2|/|H|,
     for every t; for a single u0 the characters outside Psi0 do contribute, and the mean over u0
     removes them;
  5. the combination: summing over t in T with a_t = x b and the actual functions
     G^Psi(psi, y) = sum_{n<=y} Lambda(n) psi(n)(y/n - 1) + y L'/L(1, chi*), G^Psi(1, y) = G(y),
     at x = 10^5, the bracket sum_{psi in Psi0} psi(1,0,0) (1/N_T) sum_t psi(0,0,t) G^Psi(psi, x) equals
        sum_{xi in <psi>} c_xi ( G_xi + G_{xi chi_q} - G_{xi chi_d} - G_{xi chi_q chi_d} )(x),
     c_1 = 1, c_xi = 1/(3o+1), with G_chi = Re of the complex function; its kept part is G_cyc psi(x).
L'/L(1, chi) comes from the Laurent expansion of the Hurwitz zeta function at s = 1 (mpmath digamma
and first generalised Stieltjes constant). Double precision elsewhere.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/host_averaging.py
"""
import cmath
import math
import random
from math import gcd

import mpmath as mp

mp.mp.dps = 20
EULER_GAMMA = float(mp.euler)
rng = random.Random(20261122)
X = 100000


def primes_upto(n):
    s = bytearray([1]) * (n + 1)
    s[0] = s[1] = 0
    for p in range(2, math.isqrt(n) + 1):
        if s[p]:
            s[p * p::p] = bytearray(len(range(p * p, n + 1, p)))
    return [p for p in range(n + 1) if s[p]]


PRIMES = primes_upto(X)
PRIME_POWERS = []  # (p, i, p^i) with p^i <= X
for p in PRIMES:
    q, i = p, 1
    while q <= X:
        PRIME_POWERS.append((p, i, q))
        q *= p
        i += 1


def legendre(a, p):
    r = a % p
    return 0 if r == 0 else (1 if pow(r, (p - 1) // 2, p) == 1 else -1)


def crt(residues):
    a, mod = 0, 1
    for r, m in residues:
        while a % m != r % m:
            a += mod
        mod *= m
    return a


def root(k, o):
    return cmath.exp(2j * math.pi * k / o)


class Host:
    def __init__(self, name, M, psi_log, o, e, q, d):
        """psi on (Z/M)^x is a -> exp(2 pi i psi_log(a)/o); M is 1 or an odd prime."""
        self.name, self.M, self.psi_log, self.o, self.e, self.q, self.d = name, M, psi_log, o, e, q, d
        self.k2 = e + 2
        self.two = 2 ** self.k2
        self.N1 = self.two * M
        self.N = self.N1 * q * d
        units = [a for a in range(1, self.N1) if gcd(a, self.N1) == 1]
        self.U1 = [a for a in units if a % self.two in (1, self.two - 1) and self.psi_k(a) == 0]
        self.canon = {a: min((a * u) % self.N1 for u in self.U1) for a in units}
        self.H = sorted(set(self.canon.values()))
        self.n = len(self.H)
        self.f = 2 * self.n
        self.one = self.canon[1]
        self.A0 = sorted({self.canon[a] for a in units if self.psi_k(a) == 0})
        # characters of H: chi_{u,v} mod 2^k2 times a character psi^j mod M, kept when trivial on U1
        self.chars_H = []
        for u in (0, 1):
            for v in range(2 ** (self.k2 - 2)):
                for j in range(self.o if M > 1 else 1):
                    if all(abs(self.eta((u, v, j), a) - 1) < 1e-9 for a in self.U1):
                        self.chars_H.append((u, v, j))
        self.chars = [(al, be, c) for al in (0, 1) for be in (0, 1) for c in self.chars_H]
        self._local = {}

    def psi_k(self, a):
        return self.psi_log(a % self.M) % self.o if self.M > 1 else 0

    def dlog2(self, a):
        """a = (-1)^s 5^t mod 2^k2."""
        if not hasattr(self, "_dlog2"):
            self._dlog2 = {}
            x = 1
            for t in range(2 ** (self.k2 - 2)):
                self._dlog2[x] = (0, t)
                self._dlog2[(-x) % self.two] = (1, t)
                x = x * 5 % self.two
        return self._dlog2[a % self.two]

    def eta2(self, c, a):
        u, v, _ = c
        s, t = self.dlog2(a)
        return (-1) ** (u * s) * root(v * t, 2 ** (self.k2 - 2))

    def etaM(self, c, a):
        return 1 if self.M == 1 else root(c[2] * self.psi_log(a % self.M), self.o)

    def eta(self, c, a):
        return self.eta2(c, a) * self.etaM(c, a)

    # the group G = (Z/2)^2 x H
    def mul(self, h1, h2):
        return self.canon[(h1 * h2) % self.N1]

    def add(self, g1, g2):
        return ((g1[0] + g2[0]) % 2, (g1[1] + g2[1]) % 2, self.mul(g1[2], g2[2]))

    def smul(self, i, g):
        out = (0, 0, self.one)
        for _ in range(i):
            out = self.add(out, g)
        return out

    def chi(self, c, g):
        al, be, ch = c
        return (-1) ** (al * g[0] + be * g[1]) * self.eta(ch, g[2])

    def image(self, a):
        sq = legendre(a, self.q)
        return (0 if legendre(a, self.d) == 1 else 1, 0 if sq == 1 else 1, self.canon[(sq * a) % self.N1])

    def parity(self, ch):
        """0 if the character ch of H is even, 1 if it is odd."""
        return 0 if abs(self.eta(ch, self.N1 - 1) - 1) < 1e-9 else 1

    def qexp(self, c):
        """The exponent of (./q) in the Dirichlet character attached to c = (alpha, beta', eta)."""
        return (c[1] + self.parity(c[2])) % 2

    def local(self, p):
        if p not in self._local:
            if self.N % p:
                self._local[p] = ([(0, 0, self.one)], self.image(p))
            else:
                pv = 1
                while self.N % (pv * p) == 0:
                    pv *= p
                rest = self.N // pv
                inertia = sorted({self.image(crt([(x, pv), (1, rest)])) for x in range(1, pv) if x % p})
                self._local[p] = (inertia, self.image(crt([(1, pv), (p, rest)])))
        return self._local[p]

    def coset_mean(self, c, p, i):
        inertia, frob = self.local(p)
        base = self.smul(i, frob)
        return sum(self.chi(c, self.add(base, x)) for x in inertia) / len(inertia)

    # the primitive Dirichlet character attached to a character of G, from its local components
    def conductor2(self, c):
        if not hasattr(self, "_cond2"):
            self._cond2 = {}
        if c not in self._cond2:
            self._cond2[c] = self._conductor2(c)
        return self._cond2[c]

    def _conductor2(self, c):
        for j in range(self.k2 + 1):
            if all(abs(self.eta2(c, a) - 1) < 1e-9 for a in range(1, self.two, 2) if a % 2 ** j == 1 % 2 ** j):
                return 2 ** j
        raise ValueError

    def conductor(self, c):
        al, be, ch = c
        return (self.conductor2(ch) * (self.M if (self.M > 1 and ch[2] % self.o) else 1)
                * (self.q if self.qexp(c) else 1) * (self.d if al else 1))

    def prim(self, c, n, untwisted=False):
        al, be, ch = c
        v = 1
        if self.conductor2(ch) > 1:
            v *= 0 if n % 2 == 0 else self.eta2(ch, n)
        if self.M > 1 and ch[2] % self.o:
            v *= 0 if n % self.M == 0 else self.etaM(ch, n)
        if (be if untwisted else self.qexp(c)):
            v *= legendre(n, self.q)
        if al:
            v *= legendre(n, self.d)
        return v

    def in_phi(self, g):
        return g[0] == 0

    def partner(self, t, g):
        return ((g[0] + 1) % 2, (g[1] + 1) % 2, self.mul(g[2], t))


_lpl_cache = {}
_hurwitz_cache = {}


def lpl(fn, f):
    """L'/L(1, chi) for a primitive non-trivial chi of conductor f given by fn(a)."""
    vals = [fn(a) for a in range(1, f + 1)]
    key = (f, tuple(round(v.real, 9) + 1j * round(v.imag, 9) for v in map(complex, vals)))
    if key in _lpl_cache:
        return _lpl_cache[key]
    L1 = mp.mpc(0)
    S1 = mp.mpc(0)
    for a, v in zip(range(1, f + 1), vals):
        if v != 0:
            if (f, a) not in _hurwitz_cache:
                al = mp.mpf(a) / f
                _hurwitz_cache[(f, a)] = (mp.digamma(al), mp.stieltjes(1, al))
            dg, st = _hurwitz_cache[(f, a)]
            L1 += mp.mpc(complex(v)) * dg
            S1 += mp.mpc(complex(v)) * st
    L1 = -L1 / f
    dL1 = -mp.log(f) * L1 - S1 / f
    _lpl_cache[key] = complex(dL1 / L1)
    return _lpl_cache[key]


def G_trivial(y):
    s = sum(math.log(p) * (y / pk - 1) for p, i, pk in PRIME_POWERS if pk <= y)
    return s - y * math.log(y) + (1 + EULER_GAMMA) * y


def run(h, k_tops):
    print(f"== {h.name}: N1 = {h.N1}, N = {h.N}")
    o = h.o
    # 1. structure
    c_ = h.n // 2 ** h.e
    order = {}
    for a in h.A0:
        x, r = a, 1
        while x != h.one:
            x, r = h.mul(x, a), r + 1
        order[a] = r
    cyclic = max(order.values()) == len(h.A0)
    red = {min(a % h.two, (-a) % h.two) for a in h.A0}
    triv_A0 = [c for c in h.chars_H if all(abs(h.eta(c, a) - 1) < 1e-9 for a in h.A0)]
    powers = all(c[0] == 0 and c[1] == 0 for c in triv_A0) and sorted(c[2] for c in triv_A0) == list(range(o))
    Psi0 = [c for c in h.chars if c[2] in triv_A0]
    print(f"   |H| = n = {h.n} = {c_} * 2^{h.e} (c = {c_} divides o = {o}: {o % c_ == 0}); f = {h.f}; {4 * h.n} characters of G")
    print(f"   A0: order {len(h.A0)}, index {h.n // len(h.A0)}, cyclic: {cyclic}, injective into (Z/{h.two})^x/{{+-1}}: {len(red) == len(h.A0)}")
    print(f"   characters of H trivial on A0: {len(triv_A0)}, all of the form psi^j: {powers}; |Psi0| = {len(Psi0)} = 4o: {len(Psi0) == 4 * o}")
    tw = h.image(h.N - 1)
    untw = (1, 1, h.canon[(h.N - 1) % h.N1])
    odd = [j for j in range(o) if h.M > 1 and abs(h.etaM((0, 0, j), h.M - 1) - 1) > 1e-9]
    print(f"   complex conjugation (a = -1): twisted map gives (1, 1, [{tw[2]}]), equal to (1, 1, 0) = (1, 1, [{h.one}]): {tw == (1, 1, h.one)};"
          f" untwisted map gives (1, 1, [{untw[2]}]), equal to (1, 1, 0): {untw == (1, 1, h.one)}; [-1] = 0 in H: {h.canon[h.N1 - 1] == h.one};"
          f" odd powers psi^j: j = {odd}")

    # 2. the Fourier dictionary
    worst = 0.0
    for c in h.chars:
        for p, i, pk in PRIME_POWERS:
            worst = max(worst, abs(h.coset_mean(c, p, i) - h.prim(c, pk)))
    print(f"   dictionary: max |coset mean - chi*(p^i)| over the {len(h.chars)} characters and all p^i <= {X}: {worst:.1e}")
    oddchars = [c for c in h.chars if h.parity(c[2])]
    if oddchars:
        bad = max(abs(h.coset_mean(c, p, i) - h.prim(c, pk, untwisted=True)) for c in oddchars for p, i, pk in PRIME_POWERS)
        print(f"      {len(oddchars)} characters (alpha, beta', eta) have eta odd; with the labelling without the parity"
              f" (exponent of (./q) = beta') the difference reaches {bad:.3f}, so the twisted labelling is the right one")
    conductors = {c: h.conductor(c) for c in Psi0}

    # 3. the shares
    cosets = {}
    for a in h.H:
        key = min(h.mul(a, b) for b in h.A0)
        cosets.setdefault(key, []).append(a)
    A0key = min(h.A0)
    others = [k for k in cosets if k != A0key]
    T = rng.sample(cosets[A0key], 4 * k_tops) + [t for k in others for t in rng.sample(cosets[k], 3 * k_tops)]
    NT = len(T)
    coeff = {c: sum(h.eta(c, t) for t in T) / NT for c in h.chars_H}
    if others:
        print(f"   tops T: N_T = {NT} = {4 * k_tops} in A0 + {3 * k_tops} in each of the other {len(others)} cosets"
              f" (shares {4 * k_tops / NT:.4f} = 4/{3 * o + 1}, {3 * k_tops / NT:.4f} = 3/{3 * o + 1})")
    else:
        print(f"   tops T: N_T = {NT}, all in A0 = H (o = 1: the share of A0 is 4/{3 * o + 1} = 1)")
    for c in triv_A0:
        print(f"      (1/N_T) sum_t psi^{c[2]}(t) = {coeff[c].real:+.12f}{coeff[c].imag:+.1e}i"
              f"   (expected {1 if c[2] == 0 else 1 / (3 * o + 1):.12f})")
    rest = [abs(coeff[c]) for c in h.chars_H if c not in triv_A0]
    if rest:
        print(f"      the other {len(rest)} characters of H: |(1/N_T) sum_t eta(t)| between {min(rest):.4f} and {max(rest):.4f}")
    if o > 1:
        m_eq = min(len(cosets[k]) for k in cosets)
        Teq = [t for k in cosets for t in cosets[k][:m_eq]]
        ceq = [abs(sum(h.eta(c, t) for t in Teq)) / len(Teq) for c in triv_A0 if c[2]]
        print(f"      equal shares 1/{o} ({len(Teq)} tops): |(1/N_T) sum_t psi^j(t)| = {max(ceq):.1e}  (no positive weight)")
        for k2 in (max(k_tops, 2), k_tops):
            sizes = [4 * k2 - 1] + [3 * k2 + (1 if i == 0 else 0) for i in range(len(others))]
            if all(s <= len(cosets[k]) for s, k in zip(sizes, [A0key] + others)):
                break
        if all(s <= len(cosets[k]) for s, k in zip(sizes, [A0key] + others)):
            Tp = [t for s, k in zip(sizes, [A0key] + others) for t in cosets[k][:s]]
            Np = len(Tp)
            lam = [4 / (3 * o + 1)] + [3 / (3 * o + 1)] * len(others)
            delta = max(abs(s - l * Np) for s, l in zip(sizes, lam)) / Np
            dev = max(abs(sum(h.eta(c, t) for t in Tp) - Np / (3 * o + 1)) for c in triv_A0 if c[2])
            print(f"      perturbed shares {sizes} (N_T = {Np}, delta = {delta:.4f}): |sum_t psi^j(t) - N_T/{3 * o + 1}| = {dev:.4f}"
                  f" <= o delta N_T = {o * delta * Np:.4f}: {dev <= o * delta * Np + 1e-12}")

    # 4. the averaging identity, with random values for the functions G_psi
    T2 = rng.sample(h.A0, min(3, len(h.A0)))
    delta2 = len(T2) / h.n
    b = 1.0
    Gv = {c: complex(rng.uniform(-5, 5), rng.uniform(-5, 5)) for c in h.chars}
    worst, single, avg_out = 0.0, 0.0, 0.0
    for t in T:
        tot = 0
        out_mean = {c: 0 for c in h.chars if c not in Psi0}
        for u0 in h.A0:
            thick = {h.mul(s, u0) for s in T2}
            part = 0
            out_u = {c: 0 for c in out_mean}
            for g in [(1, 0, x) for x in h.H]:
                rho = h.partner(t, g)
                if rho[1] == 1 and rho[2] in thick:
                    for c in h.chars:
                        term = h.chi(c, g).conjugate() * b * Gv[c] / h.f
                        part += term
                        if c in out_u:
                            out_u[c] += term
            tot += part
            single = max([single] + [abs(v) for v in out_u.values()])
            for c in out_u:
                out_mean[c] += out_u[c] / len(h.A0)
        lhs = tot / len(h.A0)
        rhs = delta2 / 2 * b * sum(h.chi(c, (1, 0, h.one)) * h.chi(c, (0, 0, t)) * Gv[c] for c in Psi0)
        worst = max(worst, abs(lhs - rhs) / abs(rhs))
        avg_out = max([avg_out] + [abs(v) for v in out_mean.values()])
    print(f"   averaging identity (|T2| = {len(T2)}, delta2 = {delta2:.4f}, random G_psi): max relative difference over t in T: {worst:.1e}")
    print(f"      characters outside Psi0: largest contribution for one u0 {single:.3f}; after the mean over u0 {avg_out:.1e}")

    # 5. the combination at x = X with the actual functions
    x = float(X)
    Gx, chiinfo = {}, {}
    for c in Psi0:
        if c == (0, 0, (0, 0, 0)):
            Gx[c] = complex(G_trivial(x))
            continue
        f_ = conductors[c]
        P = sum(math.log(p) * h.prim(c, pk) * (x / pk - 1) for p, i, pk in PRIME_POWERS)
        Pc = sum(math.log(p) * h.coset_mean(c, p, i) * (x / pk - 1) for p, i, pk in PRIME_POWERS)
        ell = lpl(lambda a, c=c: h.prim(c, a), f_)
        Gx[c] = P + x * ell
        chiinfo[c] = (f_, ell, abs(P - Pc))
    bracket = sum(h.chi(c, (1, 0, h.one)) * sum(h.chi(c, (0, 0, t)) for t in T) / NT * Gx[c] for c in Psi0)
    formula = 0.0
    for c in triv_A0:
        cx = 1.0 if c[2] == 0 else 1 / (3 * o + 1)
        formula += cx * sum((-1) ** al * Gx[(al, be, c)].real for al in (0, 1) for be in (0, 1))
    kept = sum((1.0 if c[2] == 0 else 1 / (3 * o + 1)) * Gx[(0, h.parity(c), c)].real for c in triv_A0)
    print(f"   at x = {X}: the characters of Psi0 (alpha = exponent of (./{h.d}), beta = exponent of (./{h.q}), j = power of psi)")
    for c in Psi0:
        al, be, ch = c
        e_ = (-1) ** al
        s_ = sum(h.chi(c, (0, 0, t)) for t in T) / NT
        extra = ""
        if c in chiinfo:
            f_, ell, dd = chiinfo[c]
            extra = f"conductor {f_:5d}, L'/L(1) = {ell.real:+.6f}{ell.imag:+.6f}i, |prime part (coset) - (Dirichlet)| = {dd:.1e}, "
        bq = h.qexp(c)
        kind = "kept" if (al, bq) == (0, 0) else "bounded"
        bp = f" (beta'={be})" if be != bq else ""
        print(f"      alpha={al} beta={bq}{bp} j={ch[2]} ({kind:7s}): eps = {e_:+d}, share coefficient {s_.real:.4f}; {extra}"
              f"Re G = {Gx[c].real:+.3f}, |G| = {abs(Gx[c]):.3f}")
    print(f"      combination sum_Psi0 eps * coefficient * G(x): {bracket.real:+.6f} (imaginary part {bracket.imag:+.1e})")
    print(f"      formula sum_xi c_xi (G_xi + G_xi.chi_q - G_xi.chi_d - G_xi.chi_q.chi_d)(x): {formula:+.6f}")
    print(f"      kept part G_cyc psi(x) = {kept:+.6f}; sqrt(x) = {math.sqrt(x):.3f};"
          f" max |G| over the {len(Psi0) - o} bounded characters: {max(abs(Gx[c]) for c in Psi0 if (c[0], h.qexp(c)) != (0, 0)):.3f}")


print("Averaging over translates and tops: three hosts")
L23 = lpl(lambda a: legendre(a, 23), 23)
print(f"   check: L'/L(1, (./23)) = {L23.real:.8f}")
run(Host("zeta host: psi = 1, q = 3, d = 23, e = 2", 1, lambda a: 0, 1, 2, 3, 23), 1)
DLOG7 = {1: 0, 3: 1, 2: 2, 6: 3, 4: 4, 5: 5}
run(Host("psi of order 3 mod 7 (psi(3) = exp(2 pi i/3)), q = 3, d = 167, e = 3", 7, lambda a: DLOG7[a], 3, 3, 3, 167), 2)
run(Host("psi of order 6 mod 7 (psi(3) = exp(2 pi i/6), odd), q = 3, d = 167, e = 2", 7, lambda a: DLOG7[a], 6, 2, 3, 167), 1)
