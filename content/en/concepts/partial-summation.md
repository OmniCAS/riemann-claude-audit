## Content

**Abel's summation formula.** Let \(a_n\) be complex numbers, \(A(t)=\sum_{n\le t}a_n\), \(0\le y<x\), and \(f\) continuously differentiable on \([y,x]\). Then
\[
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,dt .
\]
**Proof.** For \(y<n\le x\) write \(f(n)=f(x)-\int_n^xf'(t)\,dt\), sum, and exchange sum and integral:
\[
\sum_{y<n\le x}a_nf(n)=\bigl(A(x)-A(y)\bigr)f(x)-\int_y^x\bigl(A(t)-A(y)\bigr)f'(t)\,dt ;
\]
then \(\int_y^xf'=f(x)-f(y)\) combines the two terms with \(A(y)\).

**Infinite intervals.** If \(A(t)f(t)\to0\) (\(t\to\infty\)) and the integral converges, then
\[
\sum_{n>y}a_nf(n)=-A(y)f(y)-\int_y^\infty A(t)f'(t)\,dt .
\]

**Some standard instances.**
1. **Dirichlet series.** If \(A(x)=O(x^c)\), then for \(\operatorname{Re}s>c\), \(\sum_na_nn^{-s}=s\int_1^\infty A(x)x^{-s-1}\,dx\). With \(a_n=1\) this is the starting point of the elementary continuation of \(\zeta\) ([[riemann-zeta-function]]).
2. **Changing the weight.** Take \(f(t)=x/t-1\), so \(f(x)=0\) and \(f'(t)=-x/t^2\):
\[
\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)=x\int_1^x\frac{\psi(t)}{t^2}\,dt .
\]
3. **Tails.** Take \(f(t)=1/t\) and \(a_n=\Lambda(n)\chi(n)\) with \(\chi\) non-principal; \(\psi(t,\chi)/t\to0\) is the prime number theorem in arithmetic progressions ([[pnt-arithmetic-progressions]]). One gets
\[
\sum_{n>x}\frac{\Lambda(n)\chi(n)}n=-\frac{\psi(x,\chi)}x+\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du,\qquad
\widehat G_\chi(x)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du ,
\]
and likewise \(G(x)=-x\int_x^\infty\bigl(\psi(u)-u\bigr)u^{-2}\,du\) ([[twisted-chebyshev]]).
4. **From \(\theta\) to \(\pi\).** Take \(a_p=\log p\) and \(f(t)=1/\log t\): \(\pi(x)=\theta(x)/\log x+\int_2^x\theta(t)/(t\log^2t)\,dt\) ([[chebyshev-functions]]).

## Intuition

Partial summation is discrete integration by parts: it moves the variation of the weight \(f\) from the coefficients onto the partial sums \(A\). Any estimate for \(A\) (an upper bound, an asymptotic) then carries over to the weighted sum, and the smoother the weight, the easier the resulting integral is to control. Written with Stieltjes integrals, the formula is \(\int_{(y,x]}f\,dA=\bigl[fA\bigr]_y^x-\int_y^xA\,df\). The most common use is “main term plus error”: if \(A(t)=M(t)+R(t)\) with \(M\) smooth, the weighted sum is \(\int_y^xf(t)M'(t)\,dt\) plus a part depending only on \(R\), namely \(\bigl[fR\bigr]_y^x-\int_y^xR\,f'\,dt\); so \(|R|\le E\) directly gives an error \(O\bigl(|f(x)|E(x)+|f(y)|E(y)+\int_y^x|f'|E\bigr)\). This is how the prime number theorem, Mertens' estimates and error terms of RH type are carried over from \(\psi\) to other weighted sums.

On the side of the Mellin transform ([[mellin-transform]]), integrating the partial sums once corresponds to dividing the transform by a linear factor: the kernel of the truncated sum \(\psi\) is \(1/s\), that of the ramp weight, obtained by one integration, is \(1/\bigl(s(s-1)\bigr)\) ([[smoothed-prime-sums]]).

## Examples

**Instance 2 by hand at \(x=4\).** Left side: \(\Lambda(2)(2-1)+\Lambda(3)(\tfrac43-1)+\Lambda(4)(1-1)=\log2+\tfrac13\log3\approx1.0593\). Right side: \(\psi\) is \(0\) on \([1,2)\), \(\log2\) on \([2,3)\) and \(\log6\) on \([3,4)\), so
\[
4\int_1^4\frac{\psi(t)}{t^2}\,dt=4\Bigl[\log2\Bigl(\frac12-\frac13\Bigr)+\log6\Bigl(\frac13-\frac14\Bigr)\Bigr]=\frac23\log2+\frac13\log6=\log2+\frac13\log3 ,
\]
and the two sides agree.

**The elementary estimate of \(\log N!\).** Take \(a_n=1\) and \(f=\log\): \(A(t)=\lfloor t\rfloor\), and \(\sum_{n\le x}\log n=\lfloor x\rfloor\log x-\int_1^x\lfloor t\rfloor\,\frac{dt}t=x\log x-x+O(\log x)\), since replacing \(\lfloor t\rfloor\) by \(t\) costs only \(\int_1^x\{t\}\,dt/t=O(\log x)\). This is the starting point of the elementary proof of Mertens' estimates ([[mertens-estimates]]).

**Recovering \(\pi(10)\) from \(\theta\).** Instance 4 at \(x=10\): \(\theta(10)/\log10=\log210/\log10\approx2.3222\); in the integral \(\int_2^{10}\theta(t)/(t\log^2t)\,dt\), \(\theta\) equals \(\log2,\log6,\log30,\log210\) on \([2,3),[3,5),[5,7),[7,10]\), and on each piece \(\int dt/(t\log^2t)=\bigl[-1/\log t\bigr]\) can be written down, for a total of about \(1.6778\). The sum of the two is exactly \(4=\pi(10)\): the formula is an identity, with no error.

**Mertens' second estimate from the first.** Take \(a_p=\log p/p\), \(f(t)=1/\log t\), \(A(t)=\log t+R(t)\) with \(R=O(1)\) ([[mertens-estimates]]):
\[
\sum_{p\le x}\frac1p=\frac{A(x)}{\log x}+\int_2^x\frac{A(t)}{t\log^2t}\,dt=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr),
\]
with the constant \(M=1-\log\log2+\int_2^\infty R(t)/(t\log^2t)\,dt\).

**Two integrations and the kernel \(\tfrac1{s(s-1)}\).** By instance 1, \(\int_1^\infty\psi(t)t^{-s-1}\,dt=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s\). The transform of \(S(x)=x\int_1^x\psi(t)t^{-2}\,dt\) from instance 2 follows by exchanging the order of integration:
\[
\int_1^\infty x^{-s}\!\int_1^x\frac{\psi(t)}{t^2}\,dt\,dx=\int_1^\infty\frac{\psi(t)}{t^2}\cdot\frac{t^{1-s}}{s-1}\,dt=\frac1{s-1}\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)} .
\]
The factor \(\tfrac1s\) comes from taking partial sums, and \(\tfrac1{s-1}\) from integrating once more: this is how the kernel of the ramp weight is put together.

## Role in this problem

- **Part I.** \(G\) is \(\psi\) integrated once (instance 2); its derivative \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\) is bounded by Mertens' estimate, so \(G\) is Lipschitz (the main-line paper's (2.7)) {{status:paper}}. See [[smoothed-chebyshev-functions]].
- **Part VIII.** The three identities (8.1)–(8.3) of the main-line paper's Lemma 8.2 are partial summations, the first being instance 3 {{status:paper}}. §8.1 says that the archive's (C7) (the prime number theorem in progressions with a relative error) follows from a published theorem by partial summation, and notes that this derivation was not compared line by line with the source {{status:paper}} ([[gallagher-pnt-progressions]], [[dev-pnt-relative-error]]).
- **Convergence of Dirichlet series.** Instance 1 shows that if \(A(x)=O(x^c)\), then \(\sum a_nn^{-s}\) converges for \(\operatorname{Re}s>c\). For a non-principal \(\chi\), \(\sum_{n\le x}\chi(n)\) is bounded (\(c=0\)), so the series of \(L(s,\chi)\) already converges (conditionally) on \(\operatorname{Re}s>0\), and \(L(1,\chi)\) is the sum of a convergent series ([[dirichlet-l-function]]).
- **Mathlib.** Abel's summation formula is `sum_mul_eq_sub_sub_integral_mul` in Mathlib, which uses it to prove the conversion between \(\pi\) and \(\theta\) (`Chebyshev.primeCounting_eq_theta_div_log_add_integral`) {{status:mathlib}}.

## Common pitfalls

- **Endpoint conventions.** \(A(t)=\sum_{n\le t}a_n\) is right-continuous and the sum runs over \(y<n\le x\); for \(y\le n<x\) the boundary terms change accordingly.
- **Smoothness.** \(f\) has to be continuously differentiable (or absolutely continuous); if \(f\) jumps, use Stieltjes integrals.
- **The condition at infinity is not free.** Instance 3 needs \(\psi(t,\chi)/t\to0\), a fact of the strength of the prime number theorem, not an elementary one.
- **Partial summation creates no information.** It only carries information about \(A\) over to weighted sums; if all one knows about \(A\) is \(O(x)\), the weighted sum gets a bound of the corresponding order and no better.

## Sources

- Apostol 1976 (*Introduction to Analytic Number Theory*); Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): Abel summation and its standard applications.
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/AbelSummation.lean` (`sum_mul_eq_sub_sub_integral_mul`); `Mathlib/NumberTheory/Chebyshev.lean` (`Chebyshev.primeCounting_eq_theta_div_log_add_integral`).
- Main-line paper (paper-adriazola-route) §2.1 (2.6), (2.7); §8.1 (the remark on (C7)); §8.2 Lemma 8.2.
