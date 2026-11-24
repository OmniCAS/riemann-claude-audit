"""The balance identity ASK - MAIN = De on actual host fields, and the table for zeta.

A host is built from a Dirichlet character psi (conductor M, order o), an integer e >= 0 and primes
q = 3 (mod 8), d = 7 (mod 16) with q | d + 1 (and every prime of M dividing d + 1). With N1 = lcm(2^(e+2), M),
N = N1 q d, U1 = {a mod N1 : a = +-1 (mod 2^(e+2)), psi(a) = 1} and H = (Z/N1)^x / U1, the Galois group of
the host field E is G = (Z/2)^2 x H: a class a mod N goes to (e1, e2, [a mod N1]) with (-1)^e1 = (a/d) (the
action on sqrt(-d)) and (-1)^e2 = (a/q) (the action on sqrt(-q)). Phi = {e1 = 0}, f = |Phi| = 2|H|, and the
partner map is p_t(e1, e2, h) = (e1 + 1, e2 + 1, h t). For every prime p the script computes the inertia
group I_p and a Frobenius element sigma_p from the cyclotomic description, checks the host facts (HF)_S with
S = {2, q} and the primes of M, checks that sigma_p lies outside Phi exactly when (p/d) = -1, and then checks

  ASK(a, t, w) - MAIN(a, w) = De(a, t, w)

for random positive weights w on Phi, random t in H and random complex constants l(psi) (the identity holds
for every choice), with
  ASK  = 2 sum_{p not in S u {d}, sigma_p not in Phi} log p sum_{i odd} (a/p^i - w(p_t(i sigma_p)))_+
         + log d sum_{i >= 1} (a/d^i - w(p_t g_i))_+,        g_i the element of i sigma_d + I_d outside Phi,
  MAIN = a (log a - 1 - gamma + l(chi_C) - (1/f) sum_{rho in Phi} log w(rho)),  chi_C(e1, e2, h) = (-1)^e1,
  De   = (1/f) sum_{g not in Phi} sum_psi conj(psi(g)) w(p_t g) G^Psi(psi, a / w(p_t g)),
where G^Psi(1, y) = G(y) and, for psi != 1, G^Psi(psi, y) = sum_{p^i <= y} log p psi(p^i) (y/p^i - 1) + y l(psi)
with the coset mean psi(p^i) = |I_p|^-1 sum_{x in I_p} psi(i sigma_p + x).

Last, the table of the zeta case q = 3, d = 23, N = 16: the cells of the primes up to 61, and the sum P over
prime powers with weight 10 at one distinguished cell (row 1) and 0.05 elsewhere, a = 10^4, against the
centred main term M = a (log a - 1 - gamma + L'/L(1, chi_23) - <log w>).

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/balance_identity.py
"""
import cmath
import math
import random
from math import gcd

import mpmath as mp

mp.mp.dps = 30
EULER_GAMMA = float(mp.euler)
rng = random.Random(20261122)


def primes_upto(n):
    s = bytearray([1]) * (n + 1)
    s[0] = s[1] = 0
    for p in range(2, math.isqrt(n) + 1):
        if s[p]:
            s[p * p::p] = bytearray(len(range(p * p, n + 1, p)))
    return [p for p in range(n + 1) if s[p]]


PRIMES = primes_upto(200000)


def legendre(a, p):
    r = a % p
    return 0 if r == 0 else (1 if pow(r, (p - 1) // 2, p) == 1 else -1)


def lpl_real(d):
    """L'/L(1, (./d)) for a prime d, from the Laurent expansion of the Hurwitz zeta function at s = 1."""
    chi = [legendre(n, d) for n in range(d)]
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / d) for a in range(1, d) if chi[a]) / d
    dL1 = -mp.log(d) * L1 - mp.fsum(chi[a] * mp.stieltjes(1, mp.mpf(a) / d) for a in range(1, d) if chi[a]) / d
    return float(dL1 / L1)


def G(y):
    """The smoothed Chebyshev function G(y) = sum_{n<=y} Lambda(n)(y/n - 1) - y log y + (1 + gamma) y."""
    s = 0.0
    for p in PRIMES:
        if p > y:
            break
        q = p
        while q <= y:
            s += math.log(p) * (y / q - 1)
            q *= p
    return s - y * math.log(y) + (1 + EULER_GAMMA) * y


def prime_factors(n):
    out, p = [], 2
    while p * p <= n:
        if n % p == 0:
            out.append(p)
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        out.append(n)
    return out


class Host:
    def __init__(self, M, psi_exp, o, e, q, d):
        """psi given on (Z/M)^x by psi(a) = exp(2 pi i psi_exp(a)/o)."""
        self.M, self.o, self.e, self.q, self.d = M, o, e, q, d
        self.two = 2 ** (e + 2)
        self.N1 = self.two * M // gcd(self.two, M)
        self.N = self.N1 * q * d
        units = [a for a in range(1, self.N1) if gcd(a, self.N1) == 1]
        U1 = [a for a in units if (a % self.two in (1, self.two - 1)) and psi_exp(a % M if M > 1 else 1) % o == 0]
        self.U1 = U1
        self.canon = {}
        for a in units:
            self.canon[a] = min((a * u) % self.N1 for u in U1)
        self.H = sorted(set(self.canon.values()))
        self.n = len(self.H)
        self.f = 2 * self.n
        self.one = self.canon[1]
        # characters of H: Dirichlet characters mod N1 trivial on U1, from generators of (Z/N1)^x
        self.chars_H = self._characters(units)
        assert len(self.chars_H) == self.n, (len(self.chars_H), self.n)
        self.G_elems = [(e1, e2, h) for e1 in (0, 1) for e2 in (0, 1) for h in self.H]
        self.chars = [(al, be, k) for al in (0, 1) for be in (0, 1) for k in range(self.n)]
        self.S = sorted({2, q} | set(prime_factors(M)) - {1})
        self._frob_cache = {}

    def mul(self, h1, h2):
        return self.canon[(h1 * h2) % self.N1]

    def add(self, g1, g2):
        return ((g1[0] + g2[0]) % 2, (g1[1] + g2[1]) % 2, self.mul(g1[2], g2[2]))

    def smul(self, i, g):
        out = (0, 0, self.one)
        for _ in range(i):
            out = self.add(out, g)
        return out

    def _characters(self, units):
        # generators: for each prime power factor of N1 a cyclic decomposition
        gens = []  # (generator mod N1, order)
        fac = {}
        n = self.N1
        for p in prime_factors(n):
            k = 0
            while n % p == 0:
                n //= p
                k += 1
            fac[p] = k
        for p, k in fac.items():
            pk = p ** k
            rest = self.N1 // pk
            def lift(x):
                # x mod pk, 1 mod rest
                for a in range(x, self.N1, pk):
                    if a % rest == 1 % rest:
                        return a
                raise ValueError
            if p == 2:
                if k >= 2:
                    gens.append((lift(pk - 1), 2))
                if k >= 3:
                    gens.append((lift(5), 2 ** (k - 2)))
            else:
                phi = pk - pk // p
                for g in range(2, pk):
                    if gcd(g, p) == 1 and all(pow(g, phi // r, pk) != 1 for r in prime_factors(phi)):
                        break
                gens.append((lift(g), phi))
        # discrete log of every unit in terms of the generators
        logs = {}
        import itertools
        for exps in itertools.product(*[range(o) for _, o in gens]):
            a = 1
            for (g, _), x in zip(gens, exps):
                a = a * pow(g, x, self.N1) % self.N1
            logs[a] = exps
        assert len(logs) == len(units)
        chars = []
        for ks in itertools.product(*[range(o) for _, o in gens]):
            def chi(a, ks=ks):
                return cmath.exp(2j * math.pi * sum(k * x / o for k, x, (_, o) in zip(ks, logs[a % self.N1], gens)))
            if all(abs(chi(u) - 1) < 1e-9 for u in self.U1):
                chars.append({h: chi(h) for h in self.H})
        return chars

    def psi(self, c, g):
        al, be, k = c
        return (-1) ** (al * g[0] + be * g[1]) * self.chars_H[k][g[2]]

    def image(self, a):
        """The element of G attached to a unit a mod N."""
        return (0 if legendre(a, self.d) == 1 else 1, 0 if legendre(a, self.q) == 1 else 1, self.canon[a % self.N1])

    def crt(self, residues):
        """a mod N with prescribed residues mod pairwise coprime moduli."""
        a, mod = 0, 1
        for r, m in residues:
            while a % m != r % m:
                a += mod
            mod *= m
        return a

    def local(self, p):
        """(inertia group as a set, Frobenius element) at the prime p."""
        if p in self._frob_cache:
            return self._frob_cache[p]
        if self.N % p:
            res = ({(0, 0, self.one)}, self.image(p))
        else:
            pv = 1
            while self.N % (pv * p) == 0:
                pv *= p
            rest = self.N // pv
            inertia = set()
            for x in range(1, pv):
                if gcd(x, p) == 1:
                    inertia.add(self.image(self.crt([(x, pv), (1, rest)])))
            frob = self.image(self.crt([(1, pv), (p, rest)]))
            res = (inertia, frob)
        self._frob_cache[p] = res
        return res

    def in_phi(self, g):
        return g[0] == 0

    def partner(self, t, g):
        return ((g[0] + 1) % 2, (g[1] + 1) % 2, self.mul(g[2], t))

    def host_facts(self, P=2000):
        ok = True
        for p in primes_upto(P):
            inertia, frob = self.local(p)
            if p in self.S:
                ok &= all(self.in_phi(x) for x in inertia) and self.in_phi(frob)
            elif p == self.d:
                ok &= inertia == {(0, 0, self.one), (1, 0, self.one)}
            else:
                ok &= inertia == {(0, 0, self.one)}
                ok &= (not self.in_phi(frob)) == (legendre(p, self.d) == -1)
        return ok and self.d not in self.S

    def coset_mean(self, c, p, i):
        inertia, frob = self.local(p)
        base = self.smul(i, frob)
        return sum(self.psi(c, self.add(base, x)) for x in inertia) / len(inertia)

    def G_psi(self, c, y, ell):
        if c == (0, 0, 0) and self.chars_H[0][self.one] == 1 and all(abs(v - 1) < 1e-12 for v in self.chars_H[0].values()):
            return G(y)
        s = 0
        for p in PRIMES:
            if p > y:
                break
            q, i = p, 1
            while q <= y:
                s += math.log(p) * self.coset_mean(c, p, i) * (y / q - 1)
                q *= p
                i += 1
        return s + y * ell[c]

    def ask(self, a, t, w):
        total = 0.0
        ymax = a / min(w.values())
        for p in PRIMES:
            if p > ymax:
                break
            if p in self.S:
                continue
            inertia, frob = self.local(p)
            if p == self.d:
                q, i = p, 1
                while q <= ymax:
                    base = self.smul(i, frob)
                    outside = [self.add(base, x) for x in inertia if not self.in_phi(self.add(base, x))]
                    assert len(outside) == 1
                    total += math.log(p) * max(a / q - w[self.partner(t, outside[0])], 0)
                    q *= p
                    i += 1
            elif not self.in_phi(frob):
                q, i = p, 1
                while q <= ymax:
                    if i % 2 == 1:
                        total += 2 * math.log(p) * max(a / q - w[self.partner(t, self.smul(i, frob))], 0)
                    q *= p
                    i += 1
        return total

    def main(self, a, w, ell):
        chiC = (1, 0, 0) if all(abs(v - 1) < 1e-12 for v in self.chars_H[0].values()) else None
        return a * (math.log(a) - 1 - EULER_GAMMA + ell[chiC] - sum(math.log(w[r]) for r in self.phi()) / self.f)

    def phi(self):
        return [g for g in self.G_elems if self.in_phi(g)]

    def de(self, a, t, w, ell):
        total = 0
        for g in self.G_elems:
            if self.in_phi(g):
                continue
            wg = w[self.partner(t, g)]
            for c in self.chars:
                total += self.psi(c, g).conjugate() * wg * self.G_psi(c, a / wg, ell)
        return total / self.f


def trivial_index(host):
    for k, ch in enumerate(host.chars_H):
        if all(abs(v - 1) < 1e-12 for v in ch.values()):
            return k
    raise ValueError


print("1. The host fields")
hosts = [
    ("psi = 1, q = 3, d = 23, e = 2", Host(1, lambda a: 0, 1, 2, 3, 23)),
    ("psi = 1, q = 11, d = 263, e = 1", Host(1, lambda a: 0, 1, 1, 11, 263)),
    ("psi = 1, q = 3, d = 71, e = 3", Host(1, lambda a: 0, 1, 3, 3, 71)),
    ("psi = (./5), q = 3, d = 359, e = 2", Host(5, lambda a: 0 if legendre(a, 5) == 1 else 1, 2, 2, 3, 359)),
    ("psi of order 3 mod 7, q = 3, d = 167, e = 1",
     Host(7, lambda a: {1: 0, 3: 1, 2: 2, 6: 3, 4: 4, 5: 5}[a % 7] % 3, 3, 1, 3, 167)),
]
worst = 0.0
for name, h in hosts:
    k0 = trivial_index(h)
    # reorder so that the character with index 0 of H is the trivial one
    h.chars_H.insert(0, h.chars_H.pop(k0))
    hf = h.host_facts()
    cases = []
    for trial in range(3):
        a = rng.choice([500.0, 1500.0, 3000.0])
        t = rng.choice(h.H)
        w = {r: rng.uniform(1.0, 12.0) for r in h.phi()}
        ell = {c: complex(rng.uniform(-3, 3), rng.uniform(-3, 3)) for c in h.chars}
        ell[(1, 0, 0)] = complex(rng.uniform(-3, 3), rng.uniform(-3, 3))
        ask = h.ask(a, t, w)
        lhs = ask - h.main(a, w, ell)
        rhs = h.de(a, t, w, ell)
        rel = abs(lhs - rhs) / ask
        worst = max(worst, rel)
        cases.append(f"a = {a:g}: ASK = {ask:.4f}, |ASK - MAIN - De|/ASK = {rel:.1e}")
    print(f"   {name}: |H| = n = {h.n}, f = {h.f}, |G| = {4 * h.n} characters, S = {h.S}; (HF)_S and"
          f" 'sigma_p outside Phi iff (p/d) = -1' for p <= 2000: {hf}")
    for c in cases:
        print("      " + c)
print(f"   largest relative difference over all cases: {worst:.1e}")

print("2. The table for zeta: q = 3, d = 23, N = 16")
h = hosts[0][1]
cells = {}
for p in primes_upto(61):
    if p in (2, 3):
        continue
    inertia, frob = h.local(p)
    if p == 23:
        g = [x for x in (h.add(frob, y) for y in inertia) if not h.in_phi(x)][0]
    elif not h.in_phi(frob):
        g = frob
    else:
        continue
    rho = h.partner(h.one, g)
    cells.setdefault((rho[1], rho[2]), []).append(p)
for v in (0, 1):
    print(f"   row {v}: " + "; ".join(f"[{c}]: {cells.get((v, c), [])}" for c in h.H))
L23 = lpl_real(23)
a = 1e4
for col in h.H:
    w = {r: 0.05 for r in h.phi()}
    w[(0, 1, col)] = 10.0
    P = h.ask(a, h.one, w)
    M = a * (math.log(a) - 1 - EULER_GAMMA + L23 - sum(math.log(x) for x in w.values()) / h.f)
    print(f"   distinguished cell (row 1, column [{col}]), weight 10, other cells 0.05, a = 10^4:"
          f" P = {P:.3f}, M = {M:.3f}, P - M = {P - M:.3f}")
print(f"   L'/L(1, (./23)) = {L23:.8f}")
