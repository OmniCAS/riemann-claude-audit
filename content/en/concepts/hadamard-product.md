## Statement

Let \(f\) be an entire function with \(f(0)\neq0\) such that for every \(\varepsilon>0\), \(|f(z)|\le\exp(|z|^{1+\varepsilon})\) once \(|z|\) is large enough; that is, \(f\) has **order** at most \(1\). Let \(a_1,a_2,\dots\) be the zeros of \(f\), listed with multiplicity. **Hadamard's factorisation theorem** (in the case of order one) says that \(\sum_n|a_n|^{-1-\varepsilon}<\infty\) for every \(\varepsilon>0\), and that there are constants \(A,B\) with
\[
f(z)=e^{A+Bz}\prod_n\Bigl(1-\frac z{a_n}\Bigr)e^{z/a_n},
\]
the product converging absolutely and uniformly on compact sets.

Apply this to Riemann's function \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) ([[completed-zeta]]). \(\xi\) is an entire function of order \(1\) whose zeros are exactly the non-trivial zeros \(\rho\) of \(\zeta\), so
\[
\xi(s)=e^{A+Bs}\prod_\rho\Bigl(1-\frac s\rho\Bigr)e^{s/\rho},\qquad e^A=\xi(0)=\frac12,\quad B=\frac{\xi'(0)}{\xi(0)}=-\frac\gamma2-1+\frac12\log4\pi\approx-0.0230957 ,
\]
where \(\gamma\) is the [[euler-mascheroni-constant]]. The series \(\sum_\rho|\rho|^{-1-\varepsilon}\) converges while \(\sum_\rho|\rho|^{-1}\) diverges, so the convergence factors \(e^{s/\rho}\) cannot be omitted. The constant \(B\) can also be expressed by the zeros:
\[
B=-\sum_\rho\operatorname{Re}\frac1\rho=-\frac12\sum_\rho\frac1{\rho(1-\rho)},
\]
both series converging absolutely, because \(0<\operatorname{Re}\rho<1\) gives \(\operatorname{Re}(1/\rho)\le|\rho|^{-2}\).

Taking the logarithmic derivative and using \(\tfrac12s\Gamma(s/2)=\Gamma(\tfrac s2+1)\) gives the partial-fraction expansion of \(\zeta'/\zeta\), as an identity of meromorphic functions:
\[
\frac{\zeta'}{\zeta}(s)=B-\frac1{s-1}+\frac12\log\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr).
\]
For a non-principal primitive character \(\chi\) modulo \(N\) (with parity index \(\mathfrak a\)), the [[completed-dirichlet-l-function|completed L-function]] \(\xi(s,\chi)\) is also an entire function of order \(1\), whose zeros are the non-trivial zeros of \(L(s,\chi)\); likewise \(\xi(s,\chi)=e^{A(\chi)+B(\chi)s}\prod_\rho(1-s/\rho)e^{s/\rho}\) and
\[
\frac{L'}{L}(s,\chi)=-\frac12\log\frac N\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac{s+\mathfrak a}2\Bigr)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad\operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho .
\]

## Proof

The proof of the general theorem has three steps; the details are in the complex analysis textbooks listed in the sources. The first step is Jensen's formula: for \(f(0)\neq0\),
\[
\log|f(0)|+\sum_{|a_n|<R}\log\frac R{|a_n|}=\frac1{2\pi}\int_0^{2\pi}\log\bigl|f(Re^{i\theta})\bigr|\,d\theta .
\]
Each zero with \(|a_n|<R\) contributes at least \(\log2\) to the formula for the radius \(2R\), so the number of zeros with \(|a_n|<R\) is at most \(\bigl(\max_{|z|=2R}\log|f(z)|-\log|f(0)|\bigr)/\log2\), which is \(O(R^{1+\varepsilon})\) for a function of order one; hence \(\sum|a_n|^{-1-2\varepsilon}<\infty\). Second, the canonical product \(P(z)=\prod_n(1-z/a_n)e^{z/a_n}\) converges, and \(f/P\) is an entire function without zeros, so it can be written as \(e^{g(z)}\). Third, a lower bound for \(|P|\) on circles that avoid the zeros, together with the growth condition and the Borel–Carathéodory lemma ([[borel-caratheodory]]), shows that \(g\) is a polynomial of degree at most one.

For \(\xi\): on \(\operatorname{Re}s\ge\tfrac12\), \(|s|\ge2\), Stirling's formula gives \(|\Gamma(s/2)|\le\exp(C|s|\log|s|)\), and the integral representation \(\zeta(s)=\tfrac s{s-1}-s\int_1^\infty\{x\}x^{-s-1}dx\) ([[riemann-zeta-function]]) gives \(\zeta(s)=O(|s|)\), so \(|\xi(s)|\le\exp(C|s|\log|s|)\); by \(\xi(s)=\xi(1-s)\) this holds on the whole plane, and the order is at most \(1\). On the real axis \(\log\xi(\sigma)\sim\log\Gamma(\sigma/2)\sim\tfrac12\sigma\log\sigma\). If \(\sum_\rho|\rho|^{-1}<\infty\), the product \(\prod_\rho(1-s/\rho)\) would itself converge and give \(|\xi(s)|\le e^{C'|s|}\), contradicting the growth on the real axis; so this series diverges, and in particular \(\zeta\) has infinitely many non-trivial zeros.

The constants: \(e^A=\xi(0)=\tfrac12\); the value of \(B=\xi'(0)/\xi(0)\) follows directly from \(\zeta(0)=-\tfrac12\), \(\zeta'(0)=-\tfrac12\log2\pi\) and \(\Gamma'(1)=-\gamma\). The logarithmic derivative satisfies \(\tfrac{\xi'}{\xi}(s)=-\tfrac{\xi'}{\xi}(1-s)\); at \(s=0\) this gives \(B=-B-\sum_\rho\bigl(\tfrac1{1-\rho}+\tfrac1\rho\bigr)\), that is, \(B=-\tfrac12\sum_\rho\tfrac1{\rho(1-\rho)}\). Taking real parts, and noting that \(\rho\mapsto1-\bar\rho\) permutes the zeros, so that the sum of \(\operatorname{Re}\tfrac1{1-\rho}\) equals the sum of \(\operatorname{Re}\tfrac1\rho\), gives \(B=-\sum_\rho\operatorname{Re}\tfrac1\rho\). For \(\chi\), the same computation with \(\xi'/\xi(s,\chi)=-\xi'/\xi(1-s,\bar\chi)\), \(B(\bar\chi)=\overline{B(\chi)}\) and the zeros \(\bar\rho\) of \(\bar\chi\) gives \(2\operatorname{Re}B(\chi)=-2\sum_\rho\operatorname{Re}\tfrac1\rho\).

## Intuition

A polynomial is determined by its roots up to a constant; an entire function of order one is determined by its zeros up to a factor \(e^{A+Bz}\). The logarithmic derivative turns the product into a sum: \(\zeta'/\zeta\) is a superposition of simple poles at the zeros, plus the contributions of the gamma factor and of the pole at \(s=1\). This formula is the bridge between zeros and primes, and it is used in two ways.

One is integration. Applying Perron's integral to \(-\zeta'/\zeta(s)=\sum\Lambda(n)n^{-s}\) and moving the contour to the left, each zero contributes a term \(x^\rho/\rho\); this is the [[explicit-formula]], and the partial fractions supply the bounds needed when the contour is moved.

The other is positivity. On taking real parts, \(B\) and \(\sum\operatorname{Re}(1/\rho)\) cancel, and
\[
-\operatorname{Re}\frac{\zeta'}{\zeta}(s)=\operatorname{Re}\frac1{s-1}-\frac12\log\pi+\frac12\operatorname{Re}\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)-\sum_\rho\operatorname{Re}\frac1{s-\rho}.
\]
For \(\sigma=\operatorname{Re}s>1\), every term \(\operatorname{Re}\tfrac1{s-\rho}=\tfrac{\sigma-\operatorname{Re}\rho}{|s-\rho|^2}\) is positive, so all terms except one zero \(\rho_0=\beta_0+i\gamma_0\) can be dropped, giving at \(s=\sigma+i\gamma_0\) the upper bound \(-\operatorname{Re}\tfrac{\zeta'}{\zeta}(s)\le O\bigl(\log(|\gamma_0|+2)\bigr)-\tfrac1{\sigma-\beta_0}\). Combined with the 3–4–1 inequality, this shows that zeros cannot come too close to the line \(\operatorname{Re}s=1\): the zero-free region of de la Vallée Poussin and the Landau–Page theorem are both obtained this way ([[zero-free-region-zeta]], [[exceptional-zero-landau-page]]).

## Examples

The product for the sine. \(\dfrac{\sin\pi z}{\pi z}=\prod_{n\ge1}\Bigl(1-\dfrac{z^2}{n^2}\Bigr)\) is the Hadamard product of an entire function of order one: pairing the zeros \(\pm n\) cancels the exponential factors, and \(B=0\). Taking the logarithmic derivative,
\[
\pi\cot\pi z=\frac1z+\sum_{n\ge1}\frac{2z}{z^2-n^2}.
\]
At \(z=\tfrac12\) the left side is \(\pi\cot\tfrac\pi2=0\), and the right side is \(2+\sum_{n\ge1}\dfrac1{\frac14-n^2}=2-2\sum_{n\ge1}\Bigl(\dfrac1{2n-1}-\dfrac1{2n+1}\Bigr)=2-2=0\).

A sum over the zeros. By the formula above,
\[
\sum_\rho\frac1{\rho(1-\rho)}=-2B=2+\gamma-\log4\pi\approx0.0461914 .
\]
The first \(200\) zeros \(\tfrac12\pm i\gamma\) all lie on the critical line, where \(\rho(1-\rho)=\tfrac14+\gamma^2\). The first pair (\(\gamma\approx14.134725\)) contributes \(2/(\tfrac14+\gamma^2)\approx0.0099980\), about \(22\%\) of the total; the first \(200\) pairs together contribute \(0.0420697\). The rest converges slowly: estimating with the zero density \(\tfrac1{2\pi}\log\tfrac t{2\pi}\), the zeros above height \(H\) contribute about \(\tfrac{\log(H/2\pi)+1}{\pi H}\), which at \(H=\gamma_{200}\approx396.38\) is about \(0.0041312\), for a total of \(0.0462010\).

A numerical check of the partial fractions. At \(s=2\), \(\tfrac{\zeta'}{\zeta}(2)\approx-0.5699610\); the terms other than the zeros add up to \(B-1+\tfrac12\log\pi-\tfrac12(1-\gamma)\approx-0.6621229\), so the sum over the zeros should be \(0.0921619\). A pair of zeros on the line contributes \(\tfrac3{9/4+\gamma^2}+\tfrac1{1/4+\gamma^2}\); the first \(200\) pairs give \(0.0839186\), and the remainder, estimated with the same density, is about \(0.0082625\), for a total of \(0.0921810\).

The bound for the smoothed Chebyshev function. For \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\), the explicit formula is \(G(x)=\log2\pi+\sum_\rho x^\rho/\bigl(\rho(1-\rho)\bigr)-T(x)\), where \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\) comes from the trivial zeros. If the Riemann Hypothesis holds, then \(\rho(1-\rho)=|\rho|^2\), and so \(|G(x)-\log2\pi+T(x)|\le0.0462\sqrt x\).

![The normalised smoothed Chebyshev function and the bound under the Riemann Hypothesis](figures/g-normalised.svg)

*Figure: \((G(x)-\log2\pi+T(x))/\sqrt x\) for \(10\le x\le10^7\); the dashed lines are \(\pm(2+\gamma-\log4\pi)\). In this range the largest absolute value is about \(0.0227\), less than half the bound. See the [computations](#/computations?at=g-function-bound).*

## Role in this problem

In the theory of the Riemann Hypothesis, the product formula and its partial fractions are the starting point of many classical results: the explicit formula ([[explicit-formula]]), zero-free regions ([[zero-free-region-zeta]], [[zero-free-region-dirichlet]]), the Landau–Page theorem ([[exceptional-zero-landau-page]]), and, together with the argument principle, the counting of zeros ([[zero-counting-riemann-von-mangoldt]]). Some equivalent forms of the Riemann Hypothesis are written directly as sums over the zeros, for instance Li's criterion ([[li-criterion]]).

The analytic frame of [the proof route](#/book/part-statement) does not use the product formula: it uses only the Mellin identities for \(G\) and \(G_\chi\) and the [[windowed-landau-criterion]]. The explicit formula for \(G\) above, with the constant \(0.0462\), serves only to show the actual size of \(G\) ([[smoothed-chebyshev-functions]]). The classical inputs used in the choice of the auxiliary primes ([host fields and auxiliary primes](#/book/part-host)), namely the prime number theorem for characters with an exceptional zero, the truncated explicit formula, Page's theorem and zero-density estimates, all have standard proofs that start from the partial fractions of \(L'/L\) ([[zero-density-estimates]]). Among them, the estimate writing \(\tfrac{L'}{L}(1,\chi)\) as a sum over zeros with an error \(O(\log3N)\) ([[lit-hecke-tate-functional-equation]]) is obtained from the formula above at \(s=1\).

## Common pitfalls

The product needs its convergence factors. \(\sum_\rho1/|\rho|\) diverges, and \(\prod_\rho(1-s/\rho)\) does not converge absolutely; dropping \(e^{s/\rho}\) is possible only by multiplying together the zeros of height \(|\operatorname{Im}\rho|<T\) and letting \(T\to\infty\). Likewise, \(\sum_\rho1/\rho\) converges only when summed in this symmetric order, and then it equals \(-B\).

In a general Hadamard factorisation the constants \(A,B\) are not determined by the set of zeros: multiplying by \(e^{a+bz}\) does not change the zeros. For \(\xi\), \(B\) is fixed by \(\xi\) itself, and the functional equation then writes it as a sum over the zeros. For a complex character, \(B(\chi)\) is in general not real; the identity above gives its real part, which is all that applications such as zero-free regions use.

Order one is not exponential type. \(\xi\) grows like \(\exp(C|s|\log|s|)\), faster than any \(\exp(C|s|)\), and this is equivalent to the divergence of \(\sum_\rho1/|\rho|\). Jensen's formula gives only the upper bound \(O(T\log T)\) for the number of zeros; the asymptotic formula \(\tfrac T{2\pi}\log\tfrac T{2\pi e}\) needs the argument principle, that is, the Riemann–von Mangoldt formula.

## Sources

- Davenport 2000: the products for \(\xi(s)\) and \(\xi(s,\chi)\), the constants \(B\) and \(B(\chi)\), the partial fractions of \(\zeta'/\zeta\) and \(L'/L\), zero-free regions.
- Titchmarsh 1986: the order of \(\xi\) and its product.
- Ahlfors 1979: Hadamard's factorisation theorem and Jensen's formula.
- paper-adriazola-route §2.6: the explicit formula for \(G\), the constant \(2+\gamma-\log4\pi\) and Figure 1; §8.1: the classical statements (C2)–(C5).
- Numerical values of the zeros: computed with mpmath; the values of \(G\): the computation g-function-bound.
