"""Balancing the error shapes of the chain: why the exponent is 1/2, and 2/3 with a cost x^(1/3) per step.

With m steps, a cost x^beta per step and a one-off cost x (after dividing by the total weight the
first shape is x/m), the total is E(m) = x/m + m x^beta (logarithmic factors left out). The minimum
over m is at m = x^((1 - beta)/2), with E = 2 x^((1 + beta)/2). The script finds the minimum numerically
on a grid in log m and reports log E_min / log x for several x and beta.

Run: python3 -I scripts/computations/error_shapes.py
"""
import math

for beta in [0.0, 0.01, 0.05, 1 / 3]:
    for k in [12, 24, 48, 96]:
        lx = k * math.log(10)
        best = None
        for i in range(0, 100001):
            lm = lx * i / 100000
            le = math.log(math.exp(lx - lm - lx / 2) + math.exp(lm + beta * lx - lx / 2)) + lx / 2
            if best is None or le < best[0]:
                best = (le, lm)
        le, lm = best
        print(f"beta = {beta:.4f}, x = 10^{k:<3}: best m = x^{lm / lx:.4f} (predicted {(1 - beta) / 2:.4f}); E_min = x^{le / lx:.4f} (predicted {(1 + beta) / 2:.4f} + log 2/log x = {(1 + beta) / 2 + math.log(2) / lx:.4f})")
