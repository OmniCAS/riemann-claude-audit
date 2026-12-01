## Statement

Let \(\chi\) be a [[primitive-character-conductor|primitive character]] modulo \(N\) with parity index \(\mathfrak a\) ([[character-parity]]), let \(\tau(\chi)\) be its [[gauss-sum|Gauss sum]], and let \(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\) be its root number. With the symmetric normalisation of the [[completed-dirichlet-l-function|completed L-function]]
\[
\xi(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi),
\]
one has, as an identity of meromorphic functions on \(\mathbb C\),
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad|\varepsilon(\chi)|=1 .
\]
For \(N>1\) both sides are entire, and the equation holds at every \(s\). For \(N=1\) it is the functional equation \(\Lambda(s)=\Lambda(1-s)\) of \(\zeta\) ([[functional-equation-zeta]]); both sides have poles at \(s=0,1\) and are equal at every other point.

From \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\) ([[gauss-sum]]) one gets \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\); moreover \(\varepsilon(\bar\chi)=\overline{\varepsilon(\chi)}\), so the equation is symmetric in \(\chi\) and \(\bar\chi\). In the normalisation \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) without the conductor it reads \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\). Simplifying the ratio of gamma factors with the duplication and reflection formulas (as for \(\zeta\)) gives the asymmetric form
\[
L(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi(s-\mathfrak a)}2\Bigr)L(s,\bar\chi).
\]

The reflection of zeros is an immediate consequence. Let \(0<\operatorname{Re}\rho<1\) and \(L(\rho,\chi)=0\). The gamma factor is finite and non-zero on the right half-plane, so \(\xi(\rho,\chi)=0\), hence \(\xi(1-\rho,\bar\chi)=0\), that is, \(L(1-\rho,\bar\chi)=0\); and by \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\), \(L(1-\bar\rho,\chi)=0\). So \(s\mapsto1-s\) exchanges the zeros of \(\chi\) and of \(\bar\chi\), while the composite \(s\mapsto1-\bar s\) (the mirror in the critical line) preserves the zero set of one and the same \(L\)-function, with multiplicities.

## Proof

Suppose first that \(\chi\) is even and \(N>1\). For \(t>0\) put \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\).

The first step is the transformation formula of the theta series. By [[gauss-sum]], primitivity gives \(\chi(n)\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\). For each \(a\), apply the Poisson summation formula \(\sum_nf(n)=\sum_m\hat f(m)\) (with \(\hat f(y)=\int_{\mathbb R}f(x)e^{-2\pi ixy}\,dx\)) to \(f(x)=e(ax/N)e^{-\pi x^2t/N}\):
\[
\sum_{n\in\mathbb Z}e\Bigl(\frac{an}N\Bigr)e^{-\pi n^2t/N}=\Bigl(\frac Nt\Bigr)^{1/2}\sum_{m\in\mathbb Z}e^{-\pi(a-mN)^2/(Nt)} .
\]
Multiplying by \(\bar\chi(a)\) and summing over \(a\), with \(k=a-mN\) running through all integers, gives \(\theta_\chi(t)=\tau(\bar\chi)^{-1}(N/t)^{1/2}\theta_{\bar\chi}(1/t)\). For an even character \(\tau(\chi)\tau(\bar\chi)=N\), so
\[
\theta_\chi(1/t)=\frac{\tau(\chi)}{\sqrt N}\,t^{1/2}\,\theta_{\bar\chi}(t).
\]

The second step is the Mellin transform. For \(\operatorname{Re}s>1\), integrating term by term with \(\int_0^\infty e^{-\pi n^2t/N}t^{s/2}\tfrac{dt}t=(N/\pi n^2)^{s/2}\Gamma(s/2)\), and using \(\chi(-n)=\chi(n)\) and \(\chi(0)=0\), gives \(\xi(s,\chi)=\tfrac12\int_0^\infty\theta_\chi(t)t^{s/2}\tfrac{dt}t\). Split the integral at \(t=1\), substitute \(t\mapsto1/t\) on \((0,1)\) and use the first step:
\[
\xi(s,\chi)=\frac12\int_1^\infty\Bigl(\theta_\chi(t)\,t^{s/2}+\varepsilon(\chi)\,\theta_{\bar\chi}(t)\,t^{(1-s)/2}\Bigr)\frac{dt}t .
\]
\(\theta_\chi(t)\) has no constant term and decays like \(e^{-\pi t/N}\) as \(t\to\infty\), so the right-hand side converges for every \(s\); it continues \(\xi(s,\chi)\) to the whole plane as an entire function. Replacing \(\chi\) by \(\bar\chi\) and \(s\) by \(1-s\), then multiplying by \(\varepsilon(\chi)\) and using \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\), leaves the right-hand side unchanged; this is the functional equation.

For an odd character \(\theta_\chi\) vanishes identically, and one uses \(\theta^1_\chi(t)=\sum_nn\chi(n)e^{-\pi n^2t/N}\) instead, whose Mellin transform produces \(\Gamma((s+1)/2)\). The Fourier transform of \(xe^{-\pi x^2t/N}\) is \(-i\,(N/t)^{3/2}\,y\,e^{-\pi y^2N/t}\); the extra phase \(-i=i^{-1}\), together with \(\tau(\chi)\tau(\bar\chi)=-N\), gives \(\theta^1_\chi(1/t)=-i\,\tau(\chi)N^{-1/2}t^{3/2}\theta^1_{\bar\chi}(t)\). The rest is the same, with the constant \(-i\,\tau(\chi)/\sqrt N=\tau(\chi)/(i\sqrt N)\), that is, \(\varepsilon(\chi)=i^{-\mathfrak a}\tau(\chi)/\sqrt N\).

## Intuition

The functional equation is the Mellin image of Poisson summation: the transformation of the theta series under \(t\leftrightarrow1/t\) becomes \(s\leftrightarrow1-s\). The Gaussian is its own Fourier transform, and the Fourier transform of a primitive character on \(\mathbb Z/N\mathbb Z\) is \(\tau(\chi)\bar\chi\); so the transformation replaces \(\chi\) by \(\bar\chi\) and brings out the root number.

The conductor is the scale of this symmetry. In the variable \(u=t/N\) the theta series is \(\sum_n\chi(n)e^{-\pi n^2u}\), and its Mellin transform in \(u\) gives \(\Lambda(s,\chi)\), without the conductor; but the transformation formula relates \(u\) and \(1/(N^2u)\), with centre of symmetry \(u=1/N\). Passing to the variable \(t=Nu\), whose centre is \(1\), the Mellin transform acquires the factor \(N^{s/2}\); this is the power of the conductor in \(\xi\). The conductor also governs how many zeros there are: applying the argument principle to \(\xi(s,\chi)\) on the boundary of a rectangle, the functional equation makes the left and right sides contribute equally, and Stirling's formula gives the contribution of the gamma factor. The result is that the number of zeros of \(L(s,\chi)\) with \(0<\operatorname{Re}s<1\) and \(|\operatorname{Im}s|\le T\) is \(\tfrac T\pi\log\tfrac{NT}{2\pi e}+O(\log NT)\) (\(T\ge2\)). Near height \(T\) the zeros have density about \(\tfrac1{2\pi}\log\tfrac{NT}{2\pi}\); for \(N=1\) this is [[zero-counting-riemann-von-mangoldt]].

## Examples

The odd character \(\chi_1\) modulo \(5\) (\(\chi_1(2)=i\); the table of characters is in [[dirichlet-character]]). By [[gauss-sum]], \(\varepsilon(\chi_1)\approx0.850651+0.525731\,i\), with argument about \(31.72^\circ\). At \(s=\tfrac12\), the functional equation and \(\xi(\tfrac12,\bar\chi)=\overline{\xi(\tfrac12,\chi)}\) give \(\xi(\tfrac12,\chi_1)=\varepsilon(\chi_1)\,\overline{\xi(\tfrac12,\chi_1)}\). So if the central value is non-zero, its argument must be \(\tfrac12\arg\varepsilon(\chi_1)\) (modulo \(\pi\)). Numerically \(L(\tfrac12,\chi_1)\approx0.763748+0.216965\,i\) and
\[
\xi(\tfrac12,\chi_1)=\Bigl(\frac5\pi\Bigr)^{3/4}\Gamma(\tfrac34)L(\tfrac12,\chi_1)\approx1.326169+0.376737\,i ,
\]
with argument about \(15.86^\circ\), and \(\xi/\bar\xi\approx0.850651+0.525731\,i=\varepsilon(\chi_1)\). The root number can also be written with a [[jacobi-sum]]: \(\tau(\chi_1)^2=\sqrt5\,J(\chi_1,\chi_1)\) with \(J(\chi_1,\chi_1)=-1-2i\), so \(\varepsilon(\chi_1)^2=-\tau(\chi_1)^2/5=(1+2i)/\sqrt5\).

The character \(\chi_{-4}\) modulo \(4\) (odd, \(\varepsilon=1\)) and the asymmetric form. Take \(s=3\), \(\mathfrak a=1\):
\[
L(-2,\chi_{-4})=4^{5/2}\cdot2(2\pi)^{-3}\cdot\Gamma(3)\cos\pi\cdot L(3,\chi_{-4})=32\cdot\frac1{4\pi^3}\cdot2\cdot(-1)\cdot\frac{\pi^3}{32}=-\frac12 ,
\]
where \(L(3,\chi_{-4})=1-3^{-3}+5^{-3}-\cdots=\pi^3/32\); this agrees with \(L(-2,\chi_{-4})=-B_{3,\chi_{-4}}/3\), \(B_{3,\chi_{-4}}=\tfrac32\). Taking \(s=2\), \(\cos\tfrac\pi2=0\) gives the trivial zero \(L(-1,\chi_{-4})=0\).

A numerical check for all \(167\) non-trivial primitive characters of modulus at most \(30\), at \(501\) random points, is in the [computations](#/computations?at=functional-equations); the largest relative error is \(3\times10^{-30}\).

## Role in this problem

The functional equation lets the generalised Riemann Hypothesis be written as non-vanishing on a half-plane: for every character, \(L(s,\chi)\) has no zeros with \(\operatorname{Re}s>\tfrac12\) (excluding \(s=1\) for principal characters) if and only if all non-trivial zeros lie on the critical line ([[grh-dirichlet]]).

The main line uses it in exactly this way, for every character, to pass from the half-plane statement (S2) to the critical-line statements (Theorem 5 and Proposition 6 of [[endgame-reduction]]). Let \(\chi\) be a character, \(0<\operatorname{Re}s<\tfrac12\) and \(L(s,\chi)=0\). The primitive character \(\psi\) inducing \(\chi\) has \(L(s,\psi)=0\) as well ([[l-function-imprimitive-factors]]); \(\bar\psi\) has the same conductor and is also primitive; by the reflection above, \(L(1-s,\bar\psi)=0\), hence \(L(1-s,\bar\chi)=0\), while \(\operatorname{Re}(1-s)>\tfrac12\), contradicting non-vanishing on the half-plane. This step uses only that one side vanishes when the other does; the value of the root number, its being non-zero, or its having modulus \(1\) are never needed. In the [[choice-of-d]] the functional equation enters only in absolute value, as the transformation of \(|\theta_\chi|\) for a primitive twist, which is the form proved there ([[dirichlet-theta-series]]). The same reflection compares formulations of the generalised Riemann Hypothesis: the form stated only for the critical strip, together with the description of \(\operatorname{Re}s\le0\) given by the functional equation, is equivalent to the form stated for all non-trivial zeros.

## Common pitfalls

The functional equation has this shape only for primitive characters. Under \(s\mapsto1-s\) the extra factors \(1-\chi^*(p)p^{-s}\) of an imprimitive character become \(1-\chi^*(p)p^{s-1}\), and the two sides no longer match; but these factors vanish only on the imaginary axis and do not affect the critical strip.

That real primitive characters have root number \(1\) is not a consequence of the functional equation. For real \(\chi\), the equation at \(s=\tfrac12\) gives only \(\varepsilon(\chi)=1\) or \(L(\tfrac12,\chi)=0\); excluding \(\varepsilon(\chi)=-1\) requires Gauss's determination of the sign of the quadratic Gauss sum. The root number of a complex character is a general complex number of modulus \(1\), and it is replaced by its conjugate when \(\chi\) and \(\bar\chi\) are exchanged.

## Sources

- Davenport 2000: theta series, Poisson summation and the functional equation for primitive characters, the sign of the quadratic Gauss sum, the asymptotic formula for \(N(T,\chi)\).
- Washington 1997: \(L(1-n,\chi)=-B_{n,\chi}/n\).
- The values of the central value and the root number: computed with mpmath; the check of the functional equation: the computation functional-equations.
- Lean, commit `72fead10`: Mathlib's `DirichletCharacter.IsPrimitive.completedLFunction_one_sub` and `DirichletCharacter.rootNumber`, used in `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` (`Lib/Analytic/ZeroSymmetry.lean`); `New.norm_thetaSeries_inv` in `Lib/Analytic/DirichletTheta.lean` (the transformation in absolute value).
