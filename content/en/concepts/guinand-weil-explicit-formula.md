## Statement

Write the non-trivial zeros of \(\zeta\) as \(\rho=\tfrac12+i\gamma_\rho\) (RH is equivalent to every \(\gamma_\rho\) being real).

**The Guinand–Weil explicit formula.** Let \(h\) be even, holomorphic in the strip \(|\operatorname{Im}r|\le\tfrac12+\delta\), with \(h(r)\ll(1+|r|)^{-1-\delta}\); put \(g(u)=\tfrac1{2\pi}\int_{\mathbb R}h(r)e^{-iru}\,dr\), so that \(h(r)=\int g(u)e^{iru}\,du\). Then
\[
\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int_{\mathbb R}h(r)\,\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\,g(\log n),
\]
with the zeros counted with multiplicity. The terms on the right are, in order: the contributions of the pole of \(\zeta\) at \(s=1\) and of \(s=0\) (through the functional equation), the archimedean term (from \(\pi^{-s/2}\Gamma(s/2)\), [[gamma-function]]), and the prime term. If \(g\) is smooth with compact support, \(h\) satisfies the conditions automatically; this is the class of test functions Weil used.

**Idea of the proof.** Write \(\sum_\rho h(\gamma_\rho)\) as the integral of \(\tfrac{\xi'}{\xi}\) times \(h\bigl(-i(s-\tfrac12)\bigr)\) around a rectangle, with \(\xi\) the completed zeta function ([[completed-zeta]]); use the functional equation to move the left side onto the right side, expand \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) there ([[log-derivative-l]]) and integrate term by term: each \(n\) gives \(g(\pm\log n)\), and the \(\Gamma\)-factor gives the archimedean term. The condition that \(h\) be holomorphic on \(|\operatorname{Im}r|\le\tfrac12+\delta\) makes \(h(\pm\tfrac i2)\) defined; these two points correspond to \(s=1\) and \(s=0\). The only difference from the [[explicit-formula]] is the test function: there a specific weight like \((x/n-1)_+\), here a whole class of functions, with the two sides in completely symmetric positions.

## Intuition

The formula is a “Fourier duality” between the zero side and the prime side: the ordinates \(\gamma_\rho\) of the zeros are measured with \(h\), the logarithms \(\log n\) of the prime powers with \(g=\check h\). The narrower the support of \(g\), the fewer prime terms: with support inside \((-\log2,\log2)\) the prime terms vanish altogether, and the sum over zeros is fixed by the poles and the \(\Gamma\)-factor alone. Written symmetrically, the formula makes “positivity” a natural question: if \(h\) is non-negative on the real line, then under RH every term on the left is non-negative, so the combination of primes and archimedean term on the right must be non-negative. That is [[weil-positivity-criterion|Weil's positivity criterion]].

**Its other use is counting zeros.** Take \(h(r)=\phi\bigl((r-t)/\delta\bigr)+\phi\bigl((r+t)/\delta\bigr)\) with \(\phi\) an even function concentrated near 0; then the left side is a weighted count of the zeros in a window of width about \(\delta\) near height \(t\) (counted twice, by the symmetry \(\gamma\mapsto-\gamma\)). On the right, the archimedean term together with \(-g(0)\log\pi\) gives the main term \(\tfrac{\delta}{\pi}\log\tfrac t{2\pi}\int\phi\), that is about \(\tfrac1{2\pi}\log\tfrac t{2\pi}\) zeros per unit length near height \(t\), in agreement with the zero count ([[zero-counting-riemann-von-mangoldt]]); the prime term gives the fluctuations. The statistics of the spacings between zeros (pair correlation and \(n\)-level correlations) start from this formula in this way, controlling the prime term by restricting the support of \(g\).

## Examples

**A triangle test function.** Take \(k=\mathbf 1_{[-a,a]}\) and \(g=k*\tilde k\) (\(\tilde k(u)=\overline{k(-u)}\)), the triangle \(g(u)=(2a-|u|)_+\); then \(h(r)=\bigl(\tfrac{2\sin ar}{r}\bigr)^2\ge0\) for real \(r\). The terms can be computed by hand or by a simple numerical integral:
- \(h(\tfrac i2)=h(-\tfrac i2)=\bigl(2\sinh\tfrac a2\bigr)^2/\tfrac14=16\sinh^2\tfrac a2\), with sum \(16(\cosh a-1)\);
- \(g(0)\log\pi=2a\log\pi\);
- the prime term only contains the \(n\) with \(\log n<2a\).

| \(a\) | sum of \(h(\pm\tfrac i2)\) | \(g(0)\log\pi\) | archimedean term | prime term | right side | left side (600 zeros plus a tail estimate) |
|---|---|---|---|---|---|---|
| \(\tfrac12\log2\) | \(12\sqrt2-16\approx0.9706\) | \(\log2\log\pi\approx0.7935\) | \(\approx-0.0500\) | \(0\) | \(\approx0.1271\) | \(\approx0.1268\) |
| \(\log2\) | \(4\) | \(\approx1.5869\) | \(\approx-1.2720\) | \(\approx1.0444\) | \(\approx0.0966\) | \(\approx0.0964\) |

The prime term of the second row is \(2\bigl(\tfrac{\log2}{\sqrt2}\log2+\tfrac{\log3}{\sqrt3}(2\log2-\log3)\bigr)\), from \(n=2,3\) (\(n=4\) lies on the boundary of the support, \(g(\log4)=0\)). The two sides agree to within a thousandth, the gap coming from the tail estimate of the zero sum. In the first row no prime takes part, and the identity still holds.

## Role in this problem

- **The final route does not use it.** Part I's criterion only uses the Mellin transform of \(G\) and its residues at the zeros ([[mellin-transform-chebyshev]], [[windowed-landau-criterion]]) {{status:paper}}.
- **The announcement's timeline.** Item 5, together with the “switch to \(G\)”, says that the Guinand–Weil formula “had the sign”, and mentions a “variance” test function that makes things look like a trace formula ([[timeline-final-grh]]). A natural reading is a test function \(g=k*\tilde k\) with \(h=|\hat k|^2\), as in the example above; the announcement does not explain it and we have not checked it {{status:unverified}}. For the \(W(\cdot)\ge0\) of items 4 and 6 see [[weil-positivity-criterion]] and [[stepanov-determinant-idea]].

## Common pitfalls

- **Normalizations differ.** Some books evaluate \(\hat f(s)\) at the zeros \(\rho\) (multiplicative variable), others use \(h(\gamma_\rho)\) (additive variable), and the \(2\pi\) of the Fourier transform sits in different places; the constant term \(-g(0)\log\pi\) and the factor 2 of the prime term change accordingly. The form above has been checked numerically.
- **\(\gamma_\rho\) need not be real.** The formula itself is unconditional; only under RH are all \(\gamma_\rho\) real, and only then does \(h(\gamma_\rho)\ge0\) mean anything.
- **No new information.** It is equivalent to the classical explicit formula, only allowing a whole class of test functions symmetrically; any conclusion about the zeros still needs a separate source of positivity or size.

## Sources

- Guinand 1948 (A summation formula in the theory of prime numbers); Weil 1952 (Sur les “formules explicites” de la théorie des nombres premiers).
- Iwaniec–Kowalski 2004 (*Analytic Number Theory*): the general form of the explicit formula.
- Rudnick–Sarnak 1996 (Zeros of principal L-functions and random matrix theory): the normalization used above.
- Announcement (alpoge-remark) pp. 3–4, items 4, 5 and 6 of the timeline.
