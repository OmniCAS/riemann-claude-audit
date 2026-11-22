## Content

**Definition.** Euler's constant (the Euler–Mascheroni constant) is
\[
\gamma=\lim_{n\to\infty}\Bigl(1+\frac12+\cdots+\frac1n-\log n\Bigr)=0.5772156649\ldots
\]
Write \(H_N=\sum_{k\le N}1/k\). Since \(\lfloor x\rfloor=k\) on \([k,k+1)\),
\[
\int_1^N\frac{\lfloor x\rfloor}{x^2}\,dx=\sum_{k=1}^{N-1}k\Bigl(\frac1k-\frac1{k+1}\Bigr)=H_N-1,\qquad\text{so}\qquad \int_1^N\frac{\{x\}}{x^2}\,dx=\log N-H_N+1 ,
\]
and letting \(N\to\infty\) gives the integral representation \(\gamma=1-\int_1^\infty\{x\}x^{-2}\,dx\), with \(\{x\}\) the fractional part.

**The expansion of \(\zeta\) at \(s=1\).** For \(\operatorname{Re}s>0\), \(\zeta(s)=\dfrac{s}{s-1}-s\displaystyle\int_1^\infty\{x\}x^{-s-1}\,dx\) ([[riemann-zeta-function]]). The integral is holomorphic at \(s=1\), so
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad\text{equivalently}\qquad (s-1)\zeta(s)=1+\gamma(s-1)+O\bigl((s-1)^2\bigr).
\]
So \((s-1)\zeta(s)\) has a removable singularity at \(s=1\), with value 1 and derivative \(\gamma\). Taking logarithmic derivatives:
\[
-\frac{\zeta'(s)}{\zeta(s)}=\frac1{s-1}-\gamma+O(s-1).
\]
Also \(\Gamma'(1)=-\gamma\) ([[gamma-function]]).

**How it looks in prime sums.** The \(-\gamma\) in the expansion of the logarithmic derivative corresponds to the constant term of a prime sum: by the prime number theorem,
\[
\sum_{n\le x}\frac{\Lambda(n)}n=\log x-\gamma+o(1),
\]
while Mertens' elementary estimate only gives \(\log x+O(1)\) ([[mertens-estimates]]). The same constant appears in Mertens' product \(\prod_{p\le x}(1-1/p)\sim e^{-\gamma}/\log x\).

## Intuition

\(\gamma\) measures how much the discrete sum \(\sum_{n\le N}1/n\) exceeds the integral \(\int_1^N dx/x\): on each interval \([k,k+1]\), \(1/k\) exceeds \(1/x\) by a small triangle-like area, and these areas add up to \(\gamma\). In the expansion of \(\zeta\), the pole \(1/(s-1)\) corresponds to the integral and the constant \(\gamma\) to this discrete correction. It also appears in the Gamma function: differentiating \(\Gamma(s)=\int_0^\infty e^{-t}t^{s-1}dt\) at \(s=1\) gives \(\int_0^\infty e^{-t}\log t\,dt=-\gamma\), i.e. the mean of \(\log t\) under the exponential distribution is \(-\gamma\).

The same happens for prime sums. By Perron's formula, the main term of \(\sum_{n\le x}\Lambda(n)(x/n-1)\) comes from the double pole at \(s=1\) of \(-\tfrac{\zeta'}{\zeta}(s)\cdot\tfrac1{s(s-1)}\); multiplying the expansion above by \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\),
\[
-\frac{\zeta'}{\zeta}(s)\cdot\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1),
\]
and \(1/(s-1)^2\) and \(1/(s-1)\) are the Mellin transforms of \(x\log x\) and \(x\). So the main term is \(x\log x-(1+\gamma)x\), and this is where the \(+(1+\gamma)x\) in the smoothed Chebyshev function \(G\) comes from.

The derivative makes this even clearer. Away from the integers, \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\), which tends to 0 by the prime sum above. So \(+\gamma\) is not an arbitrary normalisation: it makes the slope of \(G\) vanish on average, leaving only the oscillations caused by the zeros. Mertens' estimate keeps this derivative bounded, so \(|G(x)|\le Bx\) and \(G\) is Lipschitz (main-line paper (2.6)–(2.7)); the first is exactly the growth hypothesis that the windowed criterion places on its function {{status:paper}} ([[chebyshev-growth-conjugation]]).

## Examples

**A sum of small triangles.** \(\gamma=\sum_{k\ge1}\bigl(\tfrac1k-\log(1+\tfrac1k)\bigr)\), the \(k\)-th term being the area between \(1/k\) and \(1/x\) on \([k,k+1]\), about \(\tfrac1{2k^2}\). The first three terms are \(1-\log2\approx0.3069\), \(\tfrac12-\log\tfrac32\approx0.0945\) and \(\tfrac13-\log\tfrac43\approx0.0457\), with sum \(0.4470\); the remaining terms add up to \(\gamma-0.4470\approx0.1302\) (the estimate \(\sum_{k\ge4}\tfrac1{2k^2}\approx0.142\) is slightly too large, since each term is really \(\tfrac1{2k^2}-\tfrac1{3k^3}+\cdots\)).

**Speed of convergence.** \(H_{10}-\log10=2.928968-2.302585=0.626383\), larger than \(\gamma\) by about \(0.049\), in line with \(H_n-\log n-\gamma\approx\tfrac1{2n}=0.05\).

**The constant of the prime sum.** Computed by us from the prime powers up to \(10^6\): \(\sum_{n\le10^6}\Lambda(n)/n-\log10^6\approx-0.57762\), within \(4\times10^{-4}\) of \(-\gamma\approx-0.57722\). Mertens' product: \(\prod_{p\le10}(1-\tfrac1p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac{48}{210}\approx0.2286\), against \(e^{-\gamma}/\log10\approx0.2438\); for \(p\le100\) the two are \(0.12032\) and \(0.12192\).

**\(G(10)\) by hand.** The prime powers \(n\le10\) are \(2,3,4,5,7,8,9\):
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=4\log2+\tfrac73\log3+\tfrac32\log2+\log5+\tfrac37\log7+\tfrac14\log2+\tfrac19\log3\approx9.1145 .
\]
The main term is \(10\log10-(1+\gamma)\cdot10\approx23.0259-15.7722=7.2537\), so \(G(10)\approx1.8608\). The constant term of the explicit formula is \(\log2\pi\approx1.8379\); the two differ by only \(0.023\). Leaving out the term \(\gamma x\) would shift \(G(10)\) by \(10\gamma\approx5.77\); the constant \(\gamma\) is exactly what keeps \(G\) near \(\log2\pi\) ([[smoothed-chebyshev-functions]]).

**The value Mathlib gives \(\zeta\) at \(s=1\).** `riemannZeta 1` is not \(\gamma\) but \((\gamma-\log4\pi)/2\approx-0.9769\); it is the limit of \(\zeta(s)-\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\) as \(s\to1\), and \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac12(\gamma+\log4\pi)(s-1)+\cdots\) ([[mathlib-junk-values]]) {{status:mathlib}}.

## Role in this problem

- **The normalisation of the smoothed Chebyshev functions.** The function \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) of Part I subtracts exactly the main term computed above. In the archive it is `Formalism.Gz`, with \(\gamma\) written directly as Mathlib's `Real.eulerMascheroniConstant` {{status:code-review}}.
- **The Mellin transform is analytic at \(s=1\).** The Mellin transform of \(G\) is \(F(s)=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\). By the expansion above the last two terms cancel exactly the principal part of the first at \(s=1\), so \(F\) is analytic at 1; this step is given in the text of §2.1 of the main-line paper {{status:paper}} ([[mellin-transform-chebyshev]]).
- **Why analyticity is needed.** The [[windowed-landau-criterion|windowed Landau criterion]] requires the poles of the Mellin transform in \(\operatorname{Re}s>\theta\) to have real part less than 1; a pole left at \(s=1\) would make the criterion unusable {{status:paper}}.
- **The same linear term at both ends of the chain.** The main term of the [[inert-prime-identity|identity for the inert primes]] (main-line paper, Result 3) is \(a\bigl(\log\tfrac aw-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)\), whose \(-1-\gamma\) is precisely the normalisation of \(G\) {{status:paper}}; on the archimedean side the CM period is given by Kronecker's limit formula and the Chowla–Selberg formula, \(\log\Omega=\gamma+\log\tfrac{2\pi}{\sqrt d}-\tfrac{L'}{L}(1,\chi)\), which contains \(\gamma\) as well ([[chowla-selberg-formula]], [[cm-mean-period]]). The divisibility side and the size side produce the same linear term, and the two cancel ([[main-term-cancellation]]) {{status:paper}}.

## Common pitfalls

- **Whether \(\gamma\) is irrational is unknown.** It has been computed to enormously many digits, but irrationality is not proved.
- **Mathlib's definition uses \(\log(n+1)\).** `Real.eulerMascheroniConstant` is defined as the limit of the increasing sequence \(H_n-\log(n+1)\); `Real.tendsto_harmonic_sub_log` says that \(H_n-\log n\) tends to it as well. Mathlib's results on its size are only rough bounds such as \(\tfrac12<\gamma<\tfrac23\); more precise numerical values are not formalised, and are not needed.
- **Do not confuse \(\gamma\) with the conventional value of \(\zeta(1)\).** The first is the limit of \(\zeta(s)-\tfrac1{s-1}\) (`tendsto_riemannZeta_sub_one_div`), the second is the value Mathlib chooses for its total function.
- **The constant term of the logarithmic derivative is \(-\gamma\).** The constant of \(\zeta\) is \(+\gamma\), that of \(-\zeta'/\zeta\) is \(-\gamma\); the sign is easy to get wrong.
- **The constant of the prime sum needs the prime number theorem.** The \(o(1)\) in \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) is equivalent to the prime number theorem; elementary methods give only a bounded error. The definition of \(G\) uses only boundedness, which is why it needs nothing beyond Mertens' estimate.

## Sources

- Titchmarsh 1986: \(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\).
- Davenport 2000: Euler's constant and the behaviour of \(\zeta\) near 1.
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/Harmonic/EulerMascheroni.lean` (`Real.eulerMascheroniSeq`, `Real.eulerMascheroniConstant`, `Real.tendsto_harmonic_sub_log`, `Real.one_half_lt_eulerMascheroniConstant`, `Real.eulerMascheroniConstant_lt_two_thirds`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`tendsto_riemannZeta_sub_one_div`, `riemannZeta_one`); `Mathlib/NumberTheory/Harmonic/GammaDeriv.lean` (`Complex.hasDerivAt_Gamma_one`).
- Main-line paper (paper-adriazola-route) §2.1 (definition (2.1) of \(G\), Mellin transforms (2.3)–(2.4), the expansions at \(s=1\), the bounds (2.6)–(2.7)), §1.1, Result 3 and §5 (the identity for the inert primes), §1.2 (the CM period and the cancellation of main terms).
- This repository, `paper/parts/00-guide/02-idea.tex` (the formula for \(\log\Omega\) and the cancellation of the linear terms of the two sides).
- The values of \(\sum\Lambda(n)/n\) and of Mertens' product: computed by us (a computation, not a proof).
- Archive: `src/Formalism/StatementOC.lean` (`Formalism.Gz`).
