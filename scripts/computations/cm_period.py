"""The mean CM period of Q(sqrt(-d)) and L'/L(1, chi_{-d}): the Kronecker limit formula averaged over the classes.

For a prime d = 3 (mod 4), d > 3, let h be the class number of Q(sqrt(-d)), (a, b, c) the reduced forms of
discriminant -d and tau = (-b + i sqrt(d))/(2a). The script checks

  (1/h) sum_tau log(4 pi Im(tau) |eta(tau)|^4) = gamma + log(2 pi / sqrt(d)) - L'/L(1, chi_{-d}),

where eta(tau) = q^(1/24) prod (1 - q^n), q = exp(2 pi i tau), and chi_{-d} = (./d). L'/L(1, chi) comes from
the Hurwitz zeta function at s = 1 (digamma and the first generalised Stieltjes constant), 30 digits.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/cm_period.py
"""
from math import gcd

import mpmath as mp

mp.mp.dps = 30


def legendre(n, d):
    r = n % d
    return 0 if r == 0 else (1 if pow(r, (d - 1) // 2, d) == 1 else -1)


def logderiv_at_one(d):
    chi = [legendre(n, d) for n in range(d)]
    L1 = -mp.fsum(chi[a] * mp.digamma(mp.mpf(a) / d) for a in range(1, d) if chi[a]) / d
    dL1 = -mp.log(d) * L1 - mp.fsum(chi[a] * mp.stieltjes(1, mp.mpf(a) / d) for a in range(1, d) if chi[a]) / d
    return L1, dL1 / L1


def eta(tau):
    q = mp.exp(2j * mp.pi * tau)
    return mp.exp(2j * mp.pi * tau / 24) * mp.qp(q)


def reduced_forms(d):
    out, a = [], 1
    while 3 * a * a <= d:
        for b in range(-a + 1, a + 1):
            if (b * b + d) % (4 * a) == 0:
                c = (b * b + d) // (4 * a)
                if c < a or (c == a and b < 0) or gcd(gcd(a, abs(b)), c) != 1:
                    continue
                out.append((a, b, c))
        a += 1
    return out


worst = mp.mpf(0)
for d in [7, 11, 19, 23, 31, 43, 47, 59, 67, 71, 79, 83]:
    forms = reduced_forms(d)
    h = len(forms)
    lhs = mp.fsum(mp.log(4 * mp.pi * (mp.sqrt(d) / (2 * a)) * abs(eta((-b + 1j * mp.sqrt(d)) / (2 * a))) ** 4)
                  for a, b, c in forms) / h
    L1, lpl = logderiv_at_one(d)
    rhs = mp.euler + mp.log(2 * mp.pi / mp.sqrt(d)) - lpl
    cnf = 2 * mp.pi * h / (2 * mp.sqrt(d))  # class number formula, w = 2
    worst = max(worst, abs(lhs - rhs))
    print(f"d = {d:>2}: h = {h}, forms {forms}; L(1, chi) = {mp.nstr(L1, 12)} (2 pi h/(w sqrt d) = {mp.nstr(cnf, 12)});"
          f" L'/L(1, chi) = {mp.nstr(lpl, 12)}; class mean = {mp.nstr(lhs, 15)}; right side = {mp.nstr(rhs, 15)}")
print(f"largest difference: {mp.nstr(worst, 3)}")
