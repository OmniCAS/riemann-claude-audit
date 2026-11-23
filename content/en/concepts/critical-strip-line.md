## Definition

Write \(s=\sigma+it\). The **critical strip** is the open strip \(0<\operatorname{Re}s<1\), and the **critical line** is its middle line \(\operatorname{Re}s=\tfrac12\). The zeros of the [[riemann-zeta-function]] other than the [[trivial-zeros]] \(-2,-4,-6,\dots\) are called the **non-trivial zeros**; one usually writes them \(\rho=\beta+i\gamma\).

The basic tool for studying the non-trivial zeros is Riemann's function \(\xi\) ([[completed-zeta]]),
\[
\xi(s)=\tfrac12\,s(s-1)\,\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s).
\]
It is entire, real on the real axis, and satisfies the functional equation \(\xi(1-s)=\xi(s)\) ([[functional-equation-zeta]]). The two propositions below show that the non-trivial zeros are exactly the zeros of \(\zeta\) in the critical strip, and exactly the zeros of \(\xi\), and that their positions have a twofold symmetry.

Proposition 1 (where the zeros are). (a) \(\zeta(s)\neq0\) for \(\operatorname{Re}s>1\). (b) If \(\operatorname{Re}s\le0\) and \(\zeta(s)=0\), then \(s\) is a trivial zero, and a simple one. (c) \(\zeta(\sigma)<0\) for \(0<\sigma<1\). Consequently every non-trivial zero lies in the critical strip and is not real; in the critical strip \(\zeta\) and \(\xi\) have the same zeros with the same multiplicities, and \(\xi\) has no zeros outside the strip.

Proposition 2 (symmetry). If \(\rho\) is a non-trivial zero of multiplicity \(m\), then \(\bar\rho\), \(1-\rho\) and \(1-\bar\rho\) are non-trivial zeros of multiplicity \(m\).

## Proof

(a) For \(\sigma>1\), the [[euler-product]] and \(|1-p^{-s}|\le1+p^{-\sigma}\) give
\[
|\zeta(s)|=\prod_p|1-p^{-s}|^{-1}\ge\prod_p(1+p^{-\sigma})^{-1}=\prod_p\frac{1-p^{-\sigma}}{1-p^{-2\sigma}}=\frac{\zeta(2\sigma)}{\zeta(\sigma)}>0 .
\]

(b) Let \(\operatorname{Re}s\le0\), \(s\neq0\), and put \(s'=1-s\), so that \(\operatorname{Re}s'\ge1\) and \(s'\neq1\). The factors \(\tfrac12s'(s'-1)\), \(\pi^{-s'/2}\) and \(\Gamma(s'/2)\) are finite and non-zero at \(s'\), and \(\zeta(s')\neq0\): by (a) if \(\operatorname{Re}s'>1\), and by the next section, [[zeta-nonvanishing-re-one]], if \(\operatorname{Re}s'=1\). Hence \(\xi(s)=\xi(s')\neq0\). If \(s\) is not a negative even integer, \(\Gamma(s/2)\) is finite at \(s\), so \(\zeta(s)\neq0\). If \(s=-2n\) with \(n\ge1\), \(\Gamma(s/2)\) has a simple pole while \(\xi(s)\) is finite and non-zero, so \(\zeta\) has exactly a simple zero at \(s\). Finally \(\zeta(0)=-\tfrac12\).

(c) The alternating series \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) converges for \(\operatorname{Re}s>0\), and \(\eta(s)=(1-2^{1-s})\zeta(s)\): both sides agree for \(\operatorname{Re}s>1\), hence for \(\operatorname{Re}s>0\) by the uniqueness of [[analytic-continuation]]. For \(0<\sigma<1\) the absolute values of the terms of \(\eta(\sigma)\) decrease, so \(\eta(\sigma)\ge1-2^{-\sigma}>0\), while \(1-2^{1-\sigma}<0\); hence \(\zeta(\sigma)<0\).

By (a), (b) and the next section, there are no zeros with \(\operatorname{Re}s\ge1\) and only trivial zeros outside the strip; by (c), the zeros in the strip are not real. In the critical strip the factor \(\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\) is holomorphic and non-zero, so \(\xi\) and \(\zeta\) have the same zeros with the same multiplicities; outside the strip, at a trivial zero the simple zero of \(\zeta\) cancels the simple pole of \(\Gamma(s/2)\), and \(\xi\) equals \(\tfrac12\) at \(s=0,1\).

Proposition 2: \(\zeta\) is real on \((1,\infty)\), so the Schwarz reflection principle gives \(\zeta(\bar s)=\overline{\zeta(s)}\), and \(\rho\) and \(\bar\rho\) have the same multiplicity; by \(\xi(1-s)=\xi(s)\), so do \(\rho\) and \(1-\rho\). Composing the two gives \(\rho\mapsto1-\bar\rho\), the reflection in the critical line.

## Examples

By Proposition 2, zeros off the critical line come in groups of four: if \(\rho=\beta+i\gamma\) with \(\beta\neq\tfrac12\), then \(\rho,\bar\rho,1-\rho,1-\bar\rho\) are four distinct points (\(\gamma\neq0\) by Proposition 1 (c)). A hypothetical zero \(0.6+100i\), for instance, would bring \(0.6-100i\), \(0.4+100i\) and \(0.4-100i\) with it, two of them to the left of the critical line and two to the right. On the critical line \(1-\bar\rho=\rho\), and the group of four degenerates to a pair \(\rho,\bar\rho\). Ordered by imaginary part, the first three non-trivial zeros with \(\gamma>0\) have imaginary parts about \(14.134725\), \(21.022040\) and \(25.010858\), and real part \(\tfrac12\).

The lower bound of Proposition 1 (a) can be computed directly: on \(\sigma=2\), \(|\zeta(2+it)|\ge\zeta(4)/\zeta(2)=(\pi^4/90)/(\pi^2/6)=\pi^2/15\approx0.658\). Proposition 1 (c) at \(\sigma=\tfrac12\) gives \(\eta(\tfrac12)=1-\tfrac1{\sqrt2}+\tfrac1{\sqrt3}-\cdots\approx0.604899\) and \(1-\sqrt2\approx-0.414214\), so \(\zeta(\tfrac12)\approx-1.460355\).

The multiplicity of a trivial zero can also be read off from the functional equation. Near \(s=-2\), \(\Gamma(s/2)\sim-2/(s+2)\) and \(\zeta(s)=\zeta'(-2)(s+2)+O((s+2)^2)\), so \(\xi(s)\to3\cdot\pi\cdot(-2)\,\zeta'(-2)=-6\pi\zeta'(-2)\); on the other hand \(\xi(-2)=\xi(3)=3\pi^{-3/2}\Gamma(\tfrac32)\zeta(3)=\tfrac{3}{2\pi}\zeta(3)\). Hence \(\zeta'(-2)=-\zeta(3)/(4\pi^2)\approx-0.030448\neq0\), and \(-2\) is a simple zero.

## Role in this problem

The whole question of the non-trivial zeros lives in the critical strip. Proposition 2 shows that the zeros are symmetric about the critical line, so "all on the critical line" is the strongest statement the symmetry allows; it also shows that the [[riemann-hypothesis]] is equivalent to the absence of zeros in the right half \(\tfrac12<\operatorname{Re}s<1\) of the strip: a zero \(\rho\) with \(\operatorname{Re}\rho<\tfrac12\) gives the zero \(1-\rho\) in the right half. Since \(\xi(\tfrac12+it)=\xi(\tfrac12-it)=\overline{\xi(\tfrac12+it)}\), \(\xi\) is real on the critical line, so zeros on the line can be found through sign changes; this is the starting point of [[hardy-z-function]], and [[zero-counting-riemann-von-mangoldt]] gives the number of zeros in the strip.

For Dirichlet L-functions the symmetry takes a different form. For a primitive character \(\chi\), the functional equation sends a zero \(\rho\) of \(L(s,\chi)\) to the zero \(1-\rho\) of \(L(s,\bar\chi)\) ([[functional-equation-dirichlet]]), and conjugation sends \(\rho\) to the zero \(\bar\rho\) of \(L(s,\bar\chi)\); composing the two, \(\rho\mapsto1-\bar\rho\) preserves the zero set of \(L(s,\chi)\) itself. So the zeros of a fixed L-function are symmetric about the critical line, but not necessarily about the real axis when \(\chi\) is not real. The L-function of an imprimitive character differs from that of the primitive character inducing it by finitely many factors \(1-\chi^*(p)p^{-s}\), which vanish only on \(\operatorname{Re}s=0\), so the two have the same zeros in the critical strip.

The proof route of Volume III sets out to prove exactly the right-half form: no Dirichlet L-function has a zero with \(\operatorname{Re}s>\tfrac12\) (with \(s=1\) excluded for principal characters), which is [[deep-statement-every-character]]; the reflection above then gives the statements on the critical line ([[rh-from-right-half-plane]], [[critical-line-primitive]]). The [[windowed-landau-criterion]] deduces the absence of zeros in a half-plane \(\operatorname{Re}s>\theta\) from one-sided upper bounds for sums over primes; it uses that \(\zeta\) and \(L(s,\chi)\) do not vanish on \(\operatorname{Re}s\ge1\), and its sampled form for \(\zeta\) also uses Proposition 1 (c).

## Sources

- Titchmarsh 1986; Davenport 2000; Edwards 1974: non-trivial zeros, the function \(\xi\) and the symmetry of the zeros.
- paper-adriazola-route §2.1 (the four classical facts used, among them that \(\zeta\) has no zeros in \((0,1)\)), §2.5, Proposition 2.8 (the sampled form with equally spaced dilations).
- The imaginary parts of the first three zeros and the values of \(\zeta(\tfrac12)\) and \(\zeta'(-2)\): computed with mpmath.
