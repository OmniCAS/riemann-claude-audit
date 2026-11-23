## Definition

For \(\operatorname{Re}s>1\) the **Riemann zeta function** is the absolutely convergent [[dirichlet-series]]
\[
\zeta(s)=\sum_{n\ge1}n^{-s}\qquad(\operatorname{Re}s>1).
\]
It is holomorphic in this half-plane. The starting point of this chapter is the following theorem: \(\zeta\) continues to a meromorphic function on \(\mathbb C\) which is holomorphic on \(\mathbb C\setminus\{1\}\) and has a simple pole at \(s=1\) with residue 1.

By the uniqueness of [[analytic-continuation]] there is only one such continuation. For \(\operatorname{Re}s\le1\), \(s\neq1\), the expression \(\zeta(s)\) always means the value of this continuation; at \(s=1\) the function has no value.

### Continuation to \(\operatorname{Re}s>0\)

Let \(\operatorname{Re}s>1\). Since \(\lfloor x\rfloor\) jumps by 1 at \(x=n\), partial summation gives
\[
\zeta(s)=s\int_1^\infty\lfloor x\rfloor\,x^{-s-1}\,dx=\frac{s}{s-1}-s\int_1^\infty\{x\}\,x^{-s-1}\,dx ,
\]
where \(\{x\}=x-\lfloor x\rfloor\in[0,1)\). The integral on the right converges absolutely and is holomorphic for \(\operatorname{Re}s>0\), so the right side continues \(\zeta\) to \(\operatorname{Re}s>0\), holomorphic except at \(s=1\). From \(\tfrac{s}{s-1}=1+\tfrac1{s-1}\) one reads off the simple pole at \(s=1\) with residue 1, and
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad \gamma=1-\int_1^\infty\{x\}\,x^{-2}\,dx ,
\]
where \(\gamma=0.5772\ldots\) is Euler's constant of [[euler-mascheroni-constant]].

### Continuation to the whole plane

Put \(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\). Poisson summation gives \(1+2\omega(1/x)=\sqrt x\,\bigl(1+2\omega(x)\bigr)\), and from this, for \(\operatorname{Re}s>1\),
\[
\pi^{-s/2}\Gamma(s/2)\,\zeta(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}{x}.
\]
Since \(\omega(x)\le e^{-\pi x}/(1-e^{-\pi})\) for \(x\ge1\), the integral on the right is an entire function of \(s\). So the left side continues to a meromorphic function on \(\mathbb C\) with simple poles only at \(s=0,1\), invariant under \(s\mapsto1-s\). The factor \(\Gamma(s/2)\) of the [[gamma-function]] has no zeros, and \(1/\Gamma(s/2)\) is entire with a simple zero at \(s=0\); hence \(\zeta(s)=\pi^{s/2}\cdot\tfrac1{\Gamma(s/2)}\cdot(\text{right side})\) is meromorphic on \(\mathbb C\), the pole at \(s=0\) is cancelled, and the only pole is \(s=1\). The details are in [[functional-equation-zeta]]; the function on the left is the [[completed-zeta]].

### Basic properties

For \(\operatorname{Re}s>1\), \(\zeta\) has the [[euler-product]] \(\zeta(s)=\prod_p(1-p^{-s})^{-1}\), so \(\zeta(s)\neq0\) there and \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}\), where \(\Lambda\) is the [[von-mangoldt-function]]. The symmetry of the integral representation above is the functional equation
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}{2}\Bigr)\zeta(s),
\]
an identity between meromorphic functions on \(\mathbb C\). The coefficients are real, so \(\zeta(\bar s)=\overline{\zeta(s)}\).

\(\zeta\) has simple zeros at \(s=-2,-4,-6,\dots\), the [[trivial-zeros]]. It does not vanish on the line \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]), and by the functional equation it has no zeros in \(\operatorname{Re}s\le0\) other than the trivial ones. The remaining zeros are called the **non-trivial zeros**; they all lie in the open strip \(0<\operatorname{Re}s<1\), the [[critical-strip-line]]. The set of non-trivial zeros is invariant under \(s\mapsto\bar s\) and under \(s\mapsto1-s\), hence also under their composite \(s\mapsto1-\bar s\), the mirror reflection in the critical line \(\operatorname{Re}s=\tfrac12\). The [[riemann-hypothesis]] asserts that they all lie on this line.

## Intuition

Why the zeros govern the distribution of primes can be seen from \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\). This function has a pole of residue \(+1\) at \(s=1\) and a pole of residue \(-m\) at a zero \(\rho\) of multiplicity \(m\). Writing \(\psi(x)=\sum_{n\le x}\Lambda(n)\) by Perron's formula as an integral of \(-\tfrac{\zeta'}{\zeta}(s)\tfrac{x^s}{s}\) and shifting the line of integration to the left, the pole at \(s=1\) gives the main term \(x\) and each non-trivial zero a term \(-x^\rho/\rho\); this is the [[explicit-formula]]. A term \(x^\rho\) has size \(x^{\operatorname{Re}\rho}\). Precisely, if \(\Theta\) is the supremum of the real parts of the non-trivial zeros, then \(\psi(x)=x+O(x^{\Theta+\varepsilon})\) for every \(\varepsilon>0\), and the exponent \(\Theta\) cannot be lowered; so the Riemann Hypothesis is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]).

The functional equation divides the plane into three parts: \(\operatorname{Re}s>1\) is controlled by the series and the Euler product, \(\operatorname{Re}s<0\) by the reflection, and all the difficulty lies in the critical strip, whose left and right halves are mirror images of each other. In particular, "\(\zeta\) has no zeros in \(\operatorname{Re}s>\tfrac12\)" is already equivalent to the Riemann Hypothesis.

## Examples

\(\zeta(2)=\pi^2/6\) is the answer to the Basel problem. Together with the Euler product, \(\prod_p(1-p^{-2})=6/\pi^2\approx0.6079\), the density of pairs of coprime integers (see [[euler-product]]).

\(\zeta(0)=-\tfrac12\). Write \(\Lambda(s)=\pi^{-s/2}\Gamma(s/2)\zeta(s)\). Near \(s=0\), by the symmetry \(\Lambda(s)=\Lambda(1-s)\), the principal part comes from the pole as \(1-s\) approaches 1: \(\Lambda(s)=-\tfrac1s+O(1)\); and \(\pi^{-s/2}\Gamma(s/2)=\tfrac2s+O(1)\). Dividing gives \(\zeta(0)=-\tfrac12\).

\(\zeta(-1)=-\tfrac1{12}\). Take \(s=2\) in the functional equation:
\[
\zeta(-1)=2(2\pi)^{-2}\,\Gamma(2)\cos(\pi)\,\zeta(2)=\frac{2}{4\pi^2}\cdot1\cdot(-1)\cdot\frac{\pi^2}{6}=-\frac1{12}.
\]
In general \(\zeta(-k)=(-1)^kB_{k+1}/(k+1)\) for \(k\ge0\), with the [[bernoulli-numbers]] normalised by \(B_1=-\tfrac12\); equivalently \(\zeta(-k)=-B_{k+1}(1)/(k+1)\), where \(B_{k+1}(x)\) is the Bernoulli polynomial (see [[hurwitz-zeta]]). For \(s=3\) we have \(\cos(3\pi/2)=0\), which gives the trivial zero \(\zeta(-2)=0\). These are values of the continuation, not "sums" of the divergent series \(1+2+3+\cdots\).

\(\zeta\) has no zeros on the real interval \((0,1)\). For real \(0<s<1\) the alternating series \((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) has decreasing terms, so its sum lies between \(1-2^{-s}\) and 1 and is positive; since \(1-2^{1-s}<0\), \(\zeta(s)<0\). Numerically \(\zeta(\tfrac12)\approx-1.460355\).

The first non-trivial zero is approximately \(\tfrac12+14.134725\,i\), followed by \(\tfrac12+21.022040\,i\) and \(\tfrac12+25.010858\,i\). The number of non-trivial zeros with imaginary part in \((0,T]\), counted with multiplicity, is \(\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+O(\log T)\) ([[zero-counting-riemann-von-mangoldt]]); below height 1000 there are 649 of them, see [the computations](#/computations?at=zeta-zeros-1000).

## Role in this problem

The Riemann Hypothesis is a statement about the non-trivial zeros of this function, and its significance comes from the explicit formula above: the real parts of the zeros control the error in counting primes. The equivalent forms, the known zero-free regions and the zeros on the critical line treated in later chapters are all statements about \(\zeta\).

The first final statement of the claimed Lean proof of 2026 is the Riemann Hypothesis for this \(\zeta\) ([[final-statement-rh]]). The endgame of [the proof route](#/book/part-statement) reduces it to one deep statement: for every Dirichlet character \(\chi\) and \(\operatorname{Re}s>\tfrac12\), \(L(s,\chi)\neq0\), where \(s=1\) is excluded when \(\chi\) is principal ([[deep-statement-every-character]]). The \(L\)-function of the only character modulo 1 is \(\zeta\), so this statement contains "\(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\)"; reflecting a zero \(\rho\) with \(\operatorname{Re}\rho<\tfrac12\) to \(1-\rho\) by the functional equation then gives the Riemann Hypothesis ([[rh-from-right-half-plane]]). This step is a short classical deduction; all the difficulty of the proof lies in the deep statement, whose verification status is described in [verification and code](#/book/part-event).

The argument for the deep statement enters \(\zeta\) from the other side. The Mellin transform of the smoothed Chebyshev function
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x
\]
is \(-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\) ([[smoothed-chebyshev-functions]], [[mellin-transform-chebyshev]]). By the Laurent expansion above it is analytic at \(s=1\); in \(\operatorname{Re}s>0\) its poles are exactly the zeros \(\rho\) of \(\zeta\), with residues \(-m_\rho/(\rho(\rho-1))\). At \(s=0\) it has one more pole, with residue \(\log2\pi\), which is the source of the constant term \(\log2\pi\) of the explicit formula. The [[windowed-landau-criterion]] derives the absence of these poles from upper bounds for \(G\).

## Common pitfalls

"Zeros" include the trivial zeros. A statement of the Riemann Hypothesis must exclude \(-2,-4,\dots\), or it fails because \(\zeta(-2)=0\); \(s=0\) need not be excluded, since \(\zeta(0)=-\tfrac12\).

That there are no zeros on the boundary lines \(\operatorname{Re}s=0\) and \(\operatorname{Re}s=1\) of the critical strip is a theorem of the same depth as the prime number theorem, not part of a definition.

## Sources

- Titchmarsh 1986 (E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., revised by D. R. Heath-Brown): the two continuations, the functional equation, non-vanishing on \(\operatorname{Re}s=1\), numerical values of zeros.
- Davenport 2000: the theta function and the functional equation, the explicit formula, the asymptotic formula for \(N(T)\).
- Edwards 1974 (H. M. Edwards, *Riemann's Zeta Function*): the continuation and the formula for \(\psi(x)\) in Riemann's paper.
- Washington 1997: \(\zeta(1-n)\) and Bernoulli numbers.
- paper-adriazola-route §2.1: the definition (2.1) of \(G\), its Mellin transform (2.3)–(2.4), the residues (2.5) and the classical facts used; §2.6: the explicit formula.
- Numerical values of zeros: the computation zeta-zeros-1000 (mpmath).
