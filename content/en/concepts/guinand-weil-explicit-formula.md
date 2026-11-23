## Statement

The explicit formulas of the previous section each use one fixed weight. Replacing the weight by a whole class of test functions, and writing the zero side and the prime side symmetrically, gives the explicit formula in the form of Guinand and Weil. Write the non-trivial zeros of \(\zeta\) as \(\rho=\tfrac12+i\gamma_\rho\); in general \(\gamma_\rho\) is complex, and the Riemann Hypothesis is equivalent to all of them being real.

Theorem (the Guinand–Weil explicit formula). Let \(h\) be an even function which, for some \(\delta>0\), is holomorphic in the strip \(|\operatorname{Im}r|\le\tfrac12+\delta\) and satisfies \(h(r)\ll(1+|r|)^{-1-\delta}\) there. Put \(g(u)=\frac1{2\pi}\int_{\mathbb R}h(r)e^{-iru}\,dr\), so that \(h(r)=\int_{\mathbb R}g(u)e^{iru}\,du\) and \(g\) is even as well. Then
\[
\sum_\rho h(\gamma_\rho)=h\bigl(\tfrac i2\bigr)+h\bigl(-\tfrac i2\bigr)-g(0)\log\pi+\frac1{2\pi}\int_{\mathbb R}h(r)\,\frac{\Gamma'}{\Gamma}\Bigl(\frac14+\frac{ir}2\Bigr)dr-2\sum_{n\ge1}\frac{\Lambda(n)}{\sqrt n}\,g(\log n),
\]
with the zeros counted with multiplicity and the left side absolutely convergent. The terms on the right are, in order, the contributions of the pole of \(\zeta\) at \(s=1\) and of \(s=0\), its mirror image under the functional equation; the archimedean term, from the \(\Gamma\)-factor \(\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]); and the prime term. If \(g\) is smooth, even and compactly supported, then \(h\) is entire and decays rapidly in every horizontal strip, so the conditions hold automatically; this is the most common class of test functions.

## Proof

Put \(H(s)=h\bigl(-i(s-\tfrac12)\bigr)\), so that \(H(\tfrac12+ir)=h(r)\), and \(h\) being even means \(H(1-s)=H(s)\). Let \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) be the [[completed-zeta|completed zeta function]]; it is entire, its zeros are exactly the non-trivial zeros, and \(\xi(1-s)=\xi(s)\). Take \(0<\eta<\delta\) and integrate \(\frac1{2\pi i}\frac{\xi'}{\xi}(s)H(s)\) around the rectangle with vertical sides \(\operatorname{Re}s=-\eta\), \(\operatorname{Re}s=1+\eta\) and horizontal sides \(\operatorname{Im}s=\pm T_j\) avoiding the zeros. On the horizontal sides \(\xi'/\xi=O(\log^2T_j)\) while \(H\) decays like \(T_j^{-1-\delta}\), so the horizontal integrals tend to 0. By the residue theorem, substituting \(s\mapsto1-s\) in the integral over the left side and using \(\frac{\xi'}{\xi}(1-s)=-\frac{\xi'}{\xi}(s)\) and \(H(1-s)=H(s)\),
\[
\sum_\rho h(\gamma_\rho)=\frac2{2\pi i}\int_{(1+\eta)}\frac{\xi'}{\xi}(s)H(s)\,ds,\qquad \frac{\xi'}{\xi}(s)=\frac1s+\frac1{s-1}-\frac12\log\pi+\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2\Bigr)+\frac{\zeta'}{\zeta}(s).
\]
The four parts are computed separately. On \(\operatorname{Re}s=1+\eta\), expand \(\frac{\zeta'}{\zeta}\) as \(-\sum\Lambda(n)n^{-s}\) ([[log-derivative-l]]) and integrate term by term; each term \(n^{-s}H(s)\) is holomorphic in the strip, so its line of integration can be moved to \(\operatorname{Re}s=\tfrac12\), giving \(\frac1{2\pi}\int h(r)n^{-1/2-ir}\,dr=n^{-1/2}g(\log n)\); together these make the prime term. The other three parts are also moved to \(\operatorname{Re}s=\tfrac12\). On that line the \(\Gamma\)-factor and \(-\tfrac12\log\pi\) give the archimedean term and \(-g(0)\log\pi\), because \(\frac1{2\pi}\int h=g(0)\). Moving the part \(\frac1s+\frac1{s-1}\) crosses the pole at \(s=1\) and gives \(2H(1)=2h(-\tfrac i2)=h(\tfrac i2)+h(-\tfrac i2)\); in the remaining integral over the line, \(\frac1{1/2+ir}+\frac1{-1/2+ir}\) is an odd function of \(r\), and its product with the even function \(h\) integrates to 0.

## Intuition

The formula is a Fourier duality between the zero side and the prime side: the ordinates \(\gamma_\rho\) of the zeros are measured with \(h\), the logarithms \(\log n\) of the prime powers with \(g\). The narrower the support of \(g\), the fewer primes enter the formula; with support inside \((-\log2,\log2)\) the prime term vanishes altogether, and the weighted sum over the zeros is determined by the pole terms and the \(\Gamma\)-factor alone. The symmetric form also makes positivity a natural question: if \(k\) is a real-valued smooth function of compact support, then \(g=k*\tilde k\) (\(\tilde k(u)=k(-u)\)) is even and \(h=|\hat k|^2\) is non-negative on the real line. Under the Riemann Hypothesis every term on the left is non-negative, so the right side is non-negative for all such \(g\); conversely this positivity implies the Riemann Hypothesis, and this is [[weil-positivity-criterion]].

The smoothed form of the previous section is an instance of the formula too, only at the edge of the class of functions. By Theorem 3 there and the symmetry of the zeros under \(\gamma\mapsto-\gamma\),
\[
G(x)-\log2\pi+T(x)=\sqrt x\sum_\rho h_x(\gamma_\rho),\qquad h_x(r)=\frac{\cos(r\log x)}{\tfrac14+r^2},
\]
where \(T(x)\) is the contribution of the trivial zeros. \(h_x\) is even but has poles at \(r=\pm\tfrac i2\), so it lies outside the class above. These two poles correspond to \(s=1\) and \(s=0\), and they are exactly where the main term \(x\log x-(1+\gamma)x\) subtracted in the definition of \(G\) and the constant \(\log2\pi\) come from.

The formula is also used to study the distribution of the zeros. Take \(h(r)=\phi\bigl((r-t)/\Delta\bigr)+\phi\bigl((r+t)/\Delta\bigr)\), with \(\phi\) an even function concentrated near 0 whose Fourier transform has compact support; then the left side is a weighted count of the zeros in a window of width about \(\Delta\) near height \(t\) (counted twice, by symmetry). On the right, the archimedean term together with \(-g(0)\log\pi\) is about \(\frac\Delta\pi\log\frac t{2\pi}\int\phi\), that is, about \(\frac1{2\pi}\log\frac t{2\pi}\) zeros per unit length near height \(t\), in agreement with [[zero-counting-riemann-von-mangoldt|the count of zeros]]; the prime term gives the fluctuations. The statistics of the spacings between zeros ([[pair-correlation-random-matrices]]) start from here, controlling the prime term by restricting the support of \(g\).

## Example

Take \(k=\mathbf 1_{[-a,a]}\); then \(g=k*\tilde k\) is the triangle \(g(u)=(2a-|u|)_+\) and \(h(r)=\bigl(\frac{2\sin ar}{r}\bigr)^2\). This \(h\) is entire and \(O(|r|^{-2})\) in every horizontal strip, so it satisfies the conditions of the theorem, and it is non-negative on the real line. All the terms can be computed: \(h(\pm\tfrac i2)=\bigl(4\sinh\tfrac a2\bigr)^2\), with sum \(32\sinh^2\tfrac a2=16(\cosh a-1)\); \(-g(0)\log\pi=-2a\log\pi\); the prime term contains only the \(n\) with \(\log n<2a\); and the archimedean term is a numerical integral. The table lists the signed contributions; the left side is the sum over the first 2000 zeros plus the tail estimate \(\frac2\pi\bigl(\log\frac T{2\pi}+1\bigr)/T\) with \(T\approx2515\).

| \(a\) | \(h(\tfrac i2)+h(-\tfrac i2)\) | \(-g(0)\log\pi\) | archimedean term | prime term | right side | left side |
|---|---|---|---|---|---|---|
| \(\tfrac12\log2\) | \(12\sqrt2-16\approx0.9706\) | \(-0.7935\) | \(-0.0500\) | \(0\) | \(0.1271\) | \(0.1270\) |
| \(\log2\) | \(4\) | \(-1.5869\) | \(-1.2720\) | \(-1.0444\) | \(0.0966\) | \(0.0965\) |

The prime term of the second row is \(-2\bigl(\frac{\log2}{\sqrt2}\log2+\frac{\log3}{\sqrt3}\log\frac43\bigr)\), from \(n=2,3\); \(n=4\) lies on the boundary of the support, where \(g(\log4)=0\). The two sides differ by about \(10^{-4}\), which comes from the crude tail estimate. In the first row no prime takes part, and the identity holds all the same.

## Role in this problem

In the theory of the Riemann Hypothesis, the Guinand–Weil formula is the standard form for questions of positivity and for the statistics of zeros: Weil's positivity criterion writes the Riemann Hypothesis as the positivity of a quadratic form, and the comparison of the pair correlation of zeros with random matrices also starts from it. It is also the bridge to the analogy with finite fields. For a curve over a finite field, the formula of the same shape is the Lefschetz trace formula \(\#C(\mathbb F_{q^n})=q^n+1-\sum_i\alpha_i^n\) ([[grothendieck-lefschetz-trace]]); the corresponding positivity is there a theorem of intersection theory on an algebraic surface, and this is how the Riemann Hypothesis for curves is proved ([[function-field-analogy]]).

The proof route does not use the formula in this generality. It uses a single test function, the ramp weight of \(G\), and only the location of the poles of the Mellin transform of \(G\) and their residues ([[windowed-landau-criterion]]); positivity enters through the positive residues at real zeros, not through \(h\ge0\). How the route passed from the Guinand–Weil formulation to the ramp weight is told in [[lambda-smoothing-idea]].

## Common pitfalls

Normalizations differ: some formulations evaluate a Mellin-type transform at the zeros \(\rho\) (a multiplicative variable), others, as here, use \(h(\gamma_\rho)\) (an additive variable), and the \(2\pi\) of the Fourier transform sits in different places; the constant term \(-g(0)\log\pi\) and the factor 2 of the prime term change accordingly. The numbers in the example can be used to check the constants of the form given here. The theorem requires \(h\), equivalently \(g\), to be even; for a general \(h\), since the zeros are symmetric under \(\gamma\mapsto-\gamma\), first replace \(h\) by its even part \(\tfrac12\bigl(h(r)+h(-r)\bigr)\) and then apply the formula. The formula itself is unconditional and \(\gamma_\rho\) need not be real; only under the Riemann Hypothesis does \(h(\gamma_\rho)\ge0\) mean anything. Finally, it is equivalent to the classical explicit formula and only allows a whole class of test functions; any conclusion about the zeros still needs a separate source of positivity or of size.

## Sources

- Guinand 1948 (A summation formula in the theory of prime numbers); Weil 1952 (Sur les « formules explicites » de la théorie des nombres premiers).
- Weil 1948: the Riemann Hypothesis for curves over finite fields.
- Iwaniec–Kowalski 2004: the general form of the explicit formula.
- Rudnick–Sarnak 1996: the normalization used here.
- alpoge-remark pp. 3–4, items 4–6 of the timeline (the connection with this proof route).
- Numerical values: zeros computed with mpmath, the archimedean term by numerical integration.
