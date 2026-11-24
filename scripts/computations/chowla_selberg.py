"""The Chowla-Selberg formula for imaginary quadratic fields, checked numerically.

Let -D < 0 be a fundamental discriminant, K = Q(sqrt(-D)), h its class number, w its number of roots of unity,
chi = chi_{-D} the Kronecker character (-D/.), and let (a, b, c) run over the reduced primitive positive definite
forms of discriminant -D, with tau = (-b + i sqrt(D))/(2a) and y = Im(tau) = sqrt(D)/(2a). The script checks

  (CS)    prod_tau y |eta(tau)|^4 = (4 pi sqrt(D))^(-h) prod_{m=1}^{D-1} Gamma(m/D)^(w chi(m)/2),

and the two identities whose combination is (CS):

  (KLF)   (1/h) sum_tau log(4 pi y |eta(tau)|^4) = gamma + log(2 pi/sqrt(D)) - L'/L(1, chi)
          (Kronecker's first limit formula averaged over the classes),
  (Lerch) L'/L(1, chi) = gamma + log(2 pi) - (w/(2h)) sum_{m=1}^{D-1} chi(m) log Gamma(m/D)
          (Lerch's formula with the functional equation),

together with the class number formulas L(1, chi) = 2 pi h/(w sqrt(D)) and h = -(w/(2D)) sum_m m chi(m).
eta(tau) = q^(1/24) prod (1 - q^n), q = exp(2 pi i tau), through the q-Pochhammer symbol. L(1, chi) and L'(1, chi)
are computed independently of the Gamma values: F(s) = sum_m chi(m) zeta(s, m/D) = D^s L(s, chi) is entire (the
values of chi add up to 0), so F(1) and F'(1) are the trapezoidal means of F(1 + z) and F(1 + z)/z over 48 points of
the circle |z| = 1/2 (Cauchy's formula; the error is below 10^-40). 40 significant digits.

Run: uv run --offline --no-project --with mpmath==1.3.0 python3 -I scripts/computations/chowla_selberg.py
"""
from math import gcd

import mpmath as mp

mp.mp.dps = 40


def kronecker(a, n):
    """Kronecker symbol (a/n) for n >= 1."""
    assert n >= 1
    if n == 1:
        return 1
    result = 1
    while n % 2 == 0:
        n //= 2
        if a % 2 == 0:
            return 0
        if a % 8 in (3, 5):
            result = -result
    # now n is odd: Jacobi symbol (a/n)
    a %= n
    while a:
        while a % 2 == 0:
            a //= 2
            if n % 8 in (3, 5):
                result = -result
        a, n = n, a
        if a % 4 == 3 and n % 4 == 3:
            result = -result
        a %= n
    return result if n == 1 else 0


def is_fundamental(D):
    """-D is a fundamental discriminant."""
    def squarefree(n):
        p = 2
        while p * p <= n:
            if n % (p * p) == 0:
                return False
            p += 1
        return True
    if D % 4 == 3:
        return squarefree(D)
    if D % 4 == 0:
        return (D // 4) % 4 in (1, 2) and squarefree(D // 4)
    return False


def reduced_forms(D):
    out, a = [], 1
    while 3 * a * a <= D:
        for b in range(-a + 1, a + 1):
            if (b * b + D) % (4 * a) == 0:
                c = (b * b + D) // (4 * a)
                if c < a or (c == a and b < 0) or gcd(gcd(a, abs(b)), c) != 1:
                    continue
                out.append((a, b, c))
        a += 1
    return out


def eta(tau):
    q = mp.exp(2j * mp.pi * tau)
    return mp.exp(2j * mp.pi * tau / 24) * mp.qp(q)


def L_values(D, chi, N=48, r=mp.mpf(1) / 2):
    """L(1, chi) and L'(1, chi), with L(s) = D^(-s) F(s), F(s) = sum_m chi(m) zeta(s, m/D) entire."""
    F0, F1 = mp.mpc(0), mp.mpc(0)
    for j in range(N):
        z = r * mp.expjpi(2 * mp.mpf(j) / N)
        Fs = mp.fsum(chi[m] * mp.zeta(1 + z, mp.mpf(m) / D) for m in range(1, D) if chi[m])
        F0 += Fs
        F1 += Fs / z
    F0, F1 = mp.re(F0) / N, mp.re(F1) / N
    return F0 / D, (F1 - mp.log(D) * F0) / D


rows = []
worst = {"CS": mp.mpf(0), "KLF": mp.mpf(0), "Lerch": mp.mpf(0), "CNF": mp.mpf(0)}
for D in [3, 4, 7, 8, 15, 20, 23, 24, 39, 47, 56, 71, 84, 163, 420]:
    assert is_fundamental(D)
    chi = [0] + [kronecker(-D, m) for m in range(1, D)]
    forms = reduced_forms(D)
    h = len(forms)
    w = 6 if D == 3 else (4 if D == 4 else 2)
    h_sum = -mp.mpf(w) / (2 * D) * sum(m * chi[m] for m in range(1, D))
    taus = [(-b + 1j * mp.sqrt(D)) / (2 * a) for a, b, c in forms]
    ys = [mp.sqrt(D) / (2 * a) for a, b, c in forms]
    log_left = mp.fsum(mp.log(y * abs(eta(t)) ** 4) for y, t in zip(ys, taus))
    gamma_sum = mp.fsum(chi[m] * mp.loggamma(mp.mpf(m) / D) for m in range(1, D) if chi[m])
    log_right = -h * mp.log(4 * mp.pi * mp.sqrt(D)) + mp.mpf(w) / 2 * gamma_sum
    L1, dL1 = L_values(D, chi)
    lpl = dL1 / L1
    class_mean = (log_left + h * mp.log(4 * mp.pi)) / h
    klf_right = mp.euler + mp.log(2 * mp.pi / mp.sqrt(D)) - lpl
    lerch_right = mp.euler + mp.log(2 * mp.pi) - mp.mpf(w) / (2 * h) * gamma_sum
    cnf = 2 * mp.pi * h / (w * mp.sqrt(D))
    worst["CS"] = max(worst["CS"], abs(log_left - log_right))
    worst["KLF"] = max(worst["KLF"], abs(class_mean - klf_right))
    worst["Lerch"] = max(worst["Lerch"], abs(lpl - lerch_right))
    worst["CNF"] = max(worst["CNF"], abs(L1 - cnf), abs(h_sum - h))
    # Omega_K: geometric mean over the classes of 4 pi y |eta|^4 = D^(-1/2) prod Gamma(m/D)^(w chi(m)/(2h))
    rows.append((D, h, w, forms, mp.exp(log_left), mp.exp(log_right), class_mean, lpl, L1, h_sum, mp.exp(class_mean)))

for D, h, w, forms, left, right, cm, lpl, L1, hs, Om in rows:
    shown = forms if len(forms) <= 4 else forms[:4] + ["..."]
    print(f"-D = -{D}: h = {h} (Dirichlet: {mp.nstr(hs, 6)}), w = {w}, reduced forms {shown}")
    print(f"   prod y|eta|^4 = {mp.nstr(left, 25)}")
    print(f"   Gamma product = {mp.nstr(right, 25)}")
    print(f"   L(1, chi) = {mp.nstr(L1, 15)}, L'/L(1, chi) = {mp.nstr(lpl, 20)}")
    print(f"   class mean of log(4 pi y |eta|^4) = {mp.nstr(cm, 20)};  Omega_K = exp(class mean) = {mp.nstr(Om, 20)}")
print()
print("closed forms:")
print(f"   D = 4: 4 pi |eta(i)|^4 = {mp.nstr(4 * mp.pi * abs(eta(1j)) ** 4, 25)};"
      f" Gamma(1/4)^4/(4 pi^2) = {mp.nstr(mp.gamma(0.25) ** 4 / (4 * mp.pi ** 2), 25)}")
rho = (-1 + 1j * mp.sqrt(3)) / 2
print(f"   D = 3: |eta(rho)|^4 = {mp.nstr(abs(eta(rho)) ** 4, 25)};"
      f" sqrt(3) Gamma(1/3)^6/(16 pi^4) = {mp.nstr(mp.sqrt(3) * mp.gamma(mp.mpf(1) / 3) ** 6 / (16 * mp.pi ** 4), 25)}")
print()
for k in ["CS", "KLF", "Lerch", "CNF"]:
    print(f"largest difference, {k}: {mp.nstr(worst[k], 3)}")
