## Content

**Step 5 of the announcement (10-20).** This step says: switch definitively to \(\Lambda\), that is, to
\[
\sum_{n\le X}\Lambda(n)\Bigl(\frac Xn-1\Bigr)_+-X\log X+(1+\gamma)X ,
\]
where \(v_+=\max(v,0)\) and \(\gamma\) is Euler's constant; it goes on to say that the Guinand–Weil formula “had the sign”, and mentions a “variance test function trick”, a long footnote about character sums on a quadric and iterated Parseval, and the idea of making things “look trace-formula-like” {{status:unverified}}.

**Comparison with the development.** This function is, term by term, the development's [[smoothed-chebyshev-functions|smoothed Chebyshev function]] \(G\). The archive has two literal definitions: `Formalism.Gz` sums \(\Lambda(n)(x/n-1)\) over \(1\le n\le\lfloor x\rfloor\); `Deduction.G` uses `Deduction.ramp`, whose weight is exactly `max (y / n - 1) 0`, the announcement's \((X/n-1)_+\); both subtract \(x\log x\) and add \((1+\gamma)x\), and \(\Lambda\) and \(\gamma\) are Mathlib's constants {{status:code-review}}. This is one of the few correspondences between the announcement and the code that can be confirmed word for word. The rest of step 5 — the variance test-function trick, the integral over twists, the trace-formula form — has no counterpart found on the chain to the five theorems {{status:unverified}}.

**What the rest of step 5 says.** In our words: footnote 3 describes a model computation over a finite field — take an additive character sum over the quadric \(x_1x_2+x_2x_3+\cdots+x_{k-1}x_k\), sum over the parameter \(h\) first, get a definite sign from middle cohomology by an argument of Bertini type, and iterate Parseval \(k\) times to obtain a remainder of square-root quality — which is the same idea as the identity \(q^N=M^k+R\) of step 3 ([[path-quadric-idea]]); the main text then speaks of making the expressions “trace-formula-like” and mentions an integral over twists or at infinity. These descriptions are early formulations from the process of discovery, and the author says that some of them paraphrase AI summaries {{status:unverified}}.

**The mathematics of the function.** The following facts are classical.

1. *Integral form.* Interchanging sum and integral, \(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)\,t^{-2}\,dt\) with \(\psi(t)=\sum_{n\le t}\Lambda(n)\); also \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\). By the prime number theorem and \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\), \(\int_1^\infty(\psi(t)-t)\,t^{-2}\,dt=-1-\gamma\), so
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x=-x\int_x^\infty\frac{\psi(t)-t}{t^2}\,dt .
\]
\(G\) is minus the integral of the prime-counting error \(\psi(t)-t\) over \(t\ge x\) with the weight \(x/t^2\).
2. *Mellin transform.* For \(\operatorname{Re}s>1\),
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}.
\]
Since \(-\zeta'/\zeta(s)=\frac1{s-1}-\gamma+O(s-1)\), the principal part of the first term at \(s=1\) is exactly \(\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}\), which the last two terms cancel completely. So the transform is analytic at \(s=1\), and its poles in \(\operatorname{Re}s>0\) are exactly at the zeros of \(\zeta\).
3. *Explicit formula.* Shifting the line of integration gives
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}+O(x^{-2}),
\]
summed over the non-trivial zeros (with multiplicity). Since \(\sum_\rho|\rho|^{-2}<\infty\), the series converges absolutely. If RH holds, \(|x^\rho|=\sqrt x\), and \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\), so \(|G(x)-\log2\pi|\le0.0462\sqrt x\) (ignoring the \(O(x^{-2})\)).

## Intuition

\(\psi(x)-x\) jumps at every prime power, the terms of the zeros in its explicit formula are \(x^\rho/\rho\), and the series converges only conditionally. Integrating once against \(dx/x^2\) (that is, weighting by the “ramp” \((x/n-1)_+\)) smooths out the jumps and divides the term of each zero by one more \(\rho\), so the explicit formula converges absolutely, and under RH the size of \(G\) is \(O(\sqrt x)\) with no logarithmic factor. The subtracted \(x\log x-(1+\gamma)x\) is the main term, which keeps \(G\) near \(\log2\pi\) under RH; the constant \(1+\gamma\) is the trace of the Laurent expansion \(\zeta(s)=\frac1{s-1}+\gamma+\cdots\) at \(s=1\).

Conversely, by the explicit formula and Mellin inversion, RH is equivalent to \(G(x)=O(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\); the windowed criterion shows further that an upper bound on a sequence of windows is enough. So the “switch to this function” of step 5 in effect fixed the shape of the inequality the whole argument has to prove: a quantity about the primes that can be estimated from one side.

As for “the sign”, our reading is this: with this kernel the coefficient of a zero \(\rho\) is \(1/(\rho(1-\rho))\); for a zero on the critical line it equals \(1/|\rho|^2>0\), and for a real zero in \((0,1)\) it is positive too. The only sign that the [[windowed-landau-criterion|windowed Landau criterion]] uses is exactly the positivity of the residue at real zeros {{status:unverified}}.

The ramp is also the shape that the other end of the argument naturally produces: the exponent of divisibility at an inert prime, with a cutoff \(w\), is \((a/p^i-w)_+=w\,(y/p^i-1)_+\) with \(y=a/w\), exactly the kernel of \(G\) magnified by \(w\) ([[inert-prime-credit]]). So “switching to the smoothed sum of \(\Lambda\)” matched the inequality to be proved with what the geometric side can produce.

## Examples

**Computing \(G(10)\) by hand.** For \(n\le10\), \(\Lambda(n)\neq0\) exactly at \(2,3,4,5,7,8,9\):

| \(n\) | 2 | 3 | 4 | 5 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | \(\log7\) | \(\log2\) | \(\log3\) |
| \(\Lambda(n)(10/n-1)\) | 2.77259 | 2.56343 | 1.03972 | 1.60944 | 0.83396 | 0.17329 | 0.12207 |

The sum is \(9.11449\). Hence
\[
G(10)=9.11449-10\log10+(1+\gamma)\cdot10=9.11449-23.02585+15.77216=1.86080 .
\]
This is only \(0.0229\) away from the constant term \(\log2\pi=1.83788\), well within the bound \(0.0462\sqrt{10}=0.146\) under RH. Further out, \(G(100)=1.7217\) and \(G(1000)=1.5309\), differing from \(\log2\pi\) by \(-0.116\) and \(-0.307\), against bounds \(0.462\) and \(1.461\) (our numerical computation).

**Cancellation of the pole.** At \(s=2\) the transform equals \(-\frac{\zeta'}{\zeta}(2)\cdot\frac12-1+(1+\gamma)\). With \(-\frac{\zeta'}{\zeta}(2)\approx0.5700\) this is \(0.2850-1+1.5772=0.8622\), which can be compared with a numerical integration of \(\int_1^\infty G(x)x^{-3}dx\); without the last two terms the double pole would remain as \(s\to1\).

## Role in this problem

This is the starting point of Part I: the hypotheses and conclusion of the criterion are written in terms of \(G\) and its twists \(G_\chi\) ([[windowed-landau-criterion]], [[weighted-g-lambda]]), and the [[window-inequality|window inequality]] that the whole book has to prove is a one-sided upper bound for \(G_\Lambda\) on windows. The inert-prime identity of Part III shows that what the geometric side controls is exactly \(G-G_\chi\) ([[inert-prime-identity]]): for the quadratic character modulo \(d\), \(1-\chi(p^i)\) is 2 at odd powers of inert primes, 0 at even powers, 0 at split primes and 1 at powers of \(d\), so the truncated sum over inert primes plus a term at \(d\) is exactly \(w(G-G_\chi)(a/w)\) plus an explicit main term {{status:paper}}. The chapter [Smoothed Chebyshev functions](#/book/s-chebyshev) of Part I gives the definitions of \(G\) and \(G_\chi\) and the full derivation of their Mellin transforms.

## Common pitfalls

- **Thinking all of step 5 is in the code.** Only the formula agrees with \(G\); the variance test-function trick and the rest were not found.
- **Confusing \(G\) with \(\psi(x)-x\).** \(G\) is the once-integrated version; under RH it is \(O(\sqrt x)\), not \(O(\sqrt x\log^2x)\).
- **Thinking the two Lean definitions differ.** `Formalism.Gz` sums from \(n=1\), the `ramp` of `Deduction.G` sums from \(n=0\) with `max (y / n - 1) 0`; since \(\Lambda(0)=\Lambda(1)=0\) and \(y/n-1\ge0\) for \(n\le\lfloor y\rfloor\), they agree for \(x\ge1\) {{status:code-review}}. The archive has a third version as well, see [[chebyshev-three-copies]].
- **Thinking the positivity comes from the coefficients.** What matters is the sign of the residue at real zeros, not \(\Lambda(n)\ge0\); the criterion holds equally for examples with negative coefficients.

## Sources

- Announcement (alpoge-remark), pp. 3–4, timeline step 5 and footnote 3.
- Archive: `src/Formalism/StatementOC.lean` (`Formalism.Sz`, `Formalism.Gz`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean` (`Deduction.ramp`, `Deduction.G`), read by us.
- Code-map guide (paper-jaswal-zenodo) §7 Table 3, step 5; zeta-case guide (paper-rubinstein-zeta) §I.1 (\(G\) and its Mellin transform), §I.9.
- Main-line paper (paper-adriazola-route) §2.1 (definition and Mellin transform of \(G\)), §2.6 (numerical picture and the constant \(2+\gamma-\log4\pi\)).
- Davenport 2000: the explicit formula, \(\sum_\rho1/(\rho(1-\rho))\) and \(\zeta'(0)/\zeta(0)=\log2\pi\).
- Numerical values: computed by us with mpmath.
