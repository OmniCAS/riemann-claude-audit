"""A toy example for Landau's lemma: a real zero at s = 3/4.

f(s) = 1 - 2^(3/4 - s) has its zeros at s = 3/4 + 2 pi i k / log 2. With b_n the coefficients of
-f'/f (supported on powers of 2, all negative), put
    G_f(x) = sum_{n <= x} b_n (x/n - 1) + x f'/f(1)
           = log 2 * ( sum_{2^k <= x} 2^(3k/4) + x * sum_{2^k > x} 2^(-k/4) ).
G_f(x) / x = sum_{n <= x} b_n (1/n - 1/x) + f'/f(1) has the shape of the prime remainder R_q of the
one-sided criterion: the weights 1/n - 1/x, and a constant that makes it tend to 0. G_f is
positive, and G_f(x) / x^(3/4) is periodic in log_2 x. Its mean over one period should be the
residue 1 / ((3/4)(1/4)) = 16/3 at the real zero. The script evaluates the closed form over one
period on a fine grid and reports the range and the mean (trapezoidal rule in log_2 x), and
checks the closed form against the defining sum at a few points.

Run: python3 -I scripts/computations/landau_toy.py
"""
import math

L2 = math.log(2)

def g_closed(x):
    K = math.floor(math.log2(x))
    low = (2 ** (0.75 * (K + 1)) - 2 ** 0.75) / (2 ** 0.75 - 1)  # sum_{k=1}^{K} 2^(3k/4)
    high = x * 2 ** (-(K + 1) / 4) / (1 - 2 ** -0.25)
    return L2 * (low + high)

def g_sum(x):
    """G_f from its definition: sum_{n<=x} b_n (x/n - 1) + x f'/f(1), b_{2^k} = -log 2 * 2^(3k/4)."""
    total = 0.0
    k = 1
    while 2 ** k <= x:
        total += -L2 * 2 ** (0.75 * k) * (x / 2 ** k - 1)
        k += 1
    fprime_over_f_1 = L2 * 2 ** -0.25 / (1 - 2 ** -0.25)
    return total + x * fprime_over_f_1

for x in [37.0, 1000.0, 2 ** 20 + 12345.5]:
    print(f"x = {x}: closed form {g_closed(x):.10f}, defining sum {g_sum(x):.10f}")

K0, M = 40, 200000
vals = []
for i in range(M + 1):
    u = K0 + i / M
    x = 2 ** u
    vals.append(g_closed(x) / x ** 0.75)
mean = (sum(vals) - (vals[0] + vals[-1]) / 2) / M
print(f"over one period [2^{K0}, 2^{K0 + 1}], {M} steps in log_2 x:")
print(f"min G_f/x^(3/4) = {min(vals):.6f}, max = {max(vals):.6f}")
print(f"mean = {mean:.6f}; 16/3 = {16 / 3:.6f}")
print(f"positive everywhere: {min(vals) > 0}")
