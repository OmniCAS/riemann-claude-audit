## Definition

The **completed zeta function** is
\[
\Lambda(s)=\Gamma_{\mathbb R}(s)\,\zeta(s)=\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)
\]
([[gamma-function|\(\Gamma_{\mathbb{R}}\)]]). It is meromorphic on \(\mathbb C\) with exactly two simple poles, at \(s=1\) with residue \(1\) and at \(s=0\) with residue \(-1\), and satisfies \(\Lambda(1-s)=\Lambda(s)\) ([[functional-equation-zeta]]). There are two equivalent entire versions:

- Mathlib's \(\Lambda_0(s)=\Lambda(s)+\dfrac1s+\dfrac1{1-s}\), which is entire with \(\Lambda_0(1-s)=\Lambda_0(s)\);
- Riemann's \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\), which is entire with \(\xi(1-s)=\xi(s)\) and \(\xi(0)=\xi(1)=\tfrac12\).

**Zeros.** \(\Gamma_{\mathbb R}\) has no zeros; of its poles \(0,-2,-4,\dots\), the one at \(s=0\) survives as a pole of \(\Lambda\) because \(\zeta(0)=-\tfrac12\), and those at \(s=-2n\) (\(n\ge1\)) are cancelled by the trivial zeros of \(\zeta\). On \(\operatorname{Re}s>1\), \(\Lambda\neq0\) (Euler product), and by symmetry there are no zeros on \(\operatorname{Re}s<0\) either. So **the zeros of \(\Lambda\) (equivalently of \(\xi\)) are exactly the nontrivial zeros of \(\zeta\)**, with the same multiplicities.

**Recovering \(\zeta\).** \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) for \(s\neq0\). At \(s=0\) both have poles and the limit of the quotient is \((-1/s)/(2/s)=-\tfrac12\).

**Real on the critical line.** From \(\Lambda(\bar s)=\overline{\Lambda(s)}\) and the symmetry, \(\Lambda(\tfrac12+it)=\Lambda(\tfrac12-it)=\overline{\Lambda(\tfrac12+it)}\), so \(t\mapsto\Lambda(\tfrac12+it)\) is a real function; zeros on the critical line are its sign changes (or zeros of even order).

## Intuition

The Euler product of \(\zeta\) contains only the finite primes; adding the factor \(\Gamma_{\mathbb R}\) at the infinite place makes the object symmetric, and the "defect" is concentrated in two poles, which come from the trivial character ([[tate-thesis]]). The trivial zeros of \(\zeta\) are just traces left by "dividing by \(\Gamma_{\mathbb R}\)" and carry no arithmetic; the real question about zeros is expressed entirely by \(\Lambda\) or \(\xi\).

\(\xi\) is an entire function of order 1 and can be written as a product over its zeros ([[hadamard-product]]); this is the precise form of "the zeros determine the function", and it is where the explicit formula comes from.

The theta-function representation \(\Lambda(s)=\tfrac1{s(s-1)}+\int_1^\infty(x^{s/2}+x^{(1-s)/2})\,\omega(x)\,\tfrac{dx}x\) ([[riemann-zeta-function]]) shows three things at once: the two poles come from \(\tfrac1{s(s-1)}\); the integral is invariant under \(s\mapsto1-s\); and the integral is bounded in every vertical strip. Since \(\Gamma_{\mathbb R}(\sigma+it)\) decays like \(e^{-\pi|t|/4}\) while \(\zeta\) grows only polynomially, \(\Lambda\) becomes small quickly in the vertical direction: the information about zeros lies in signs and phases, not in sizes.

## Examples

**\(\xi(0)=\xi(1)=\tfrac12\).** Near \(s=1\), \(\Lambda(s)\sim\tfrac1{s-1}\), so \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\to\tfrac12\). Near \(s=0\), \(\Lambda(s)=\Lambda(1-s)\sim\tfrac1{(1-s)-1}=-\tfrac1s\), so \(\xi(s)\to\tfrac12\cdot(-1)\cdot(-1)=\tfrac12\). This also shows that the residue at \(s=0\) is \(-1\).

**Numbers at \(s=\tfrac12\).** \(\pi^{-1/4}\approx0.751126\), \(\Gamma(\tfrac14)\approx3.625610\) and \(\zeta(\tfrac12)\approx-1.460355\), so
\[
\Lambda(\tfrac12)\approx0.751126\times3.625610\times(-1.460355)\approx-3.97697,\qquad \xi(\tfrac12)=\tfrac12\cdot\tfrac12\cdot\bigl(-\tfrac12\bigr)\Lambda(\tfrac12)\approx0.497121 .
\]
\(\xi\) is positive on \((0,1)\) (there \(\zeta<0\), \(\Gamma_{\mathbb R}>0\) and \(s(s-1)<0\)), in agreement with the numbers.

**No real zeros in \((0,1)\).** By the theta-function representation, \(\Lambda(s)=\tfrac1{s(s-1)}+I(s)\) with \(I(s)=\int_1^\infty(x^{s/2}+x^{(1-s)/2})\,\omega(x)\,\tfrac{dx}x\) and \(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\). For real \(0<s<1\), \(\tfrac1{s(s-1)}\le-4\), while \(\omega(x)\le1.05\,e^{-\pi x}\) makes \(I(s)\) a very small positive number: numerically \(I(\tfrac12)\approx0.0230\) and \(I(\tfrac14)\approx0.0230\). So \(\Lambda(s)<0\), and hence \(\zeta(s)<0\), on all of \((0,1)\); at \(s=\tfrac12\), \(-4+0.0230=-3.9770\), in agreement with the value above. This is one proof of \("\zeta\) does not vanish on \((0,1)\)", which §2.1 of the main-line paper uses.

**The sign on the critical line.** At \(t=14\), \(\Lambda(\tfrac12+14i)\approx-2.05\times10^{-6}\), while Hardy's function gives \(Z(14)\approx-0.106\): the two have the same sign, and their ratio is the positive factor \(\pi^{-1/4}|\Gamma(\tfrac14+7i)|\approx1.9\times10^{-5}\). The first zero, \(t\approx14.1347\), is where \(\Lambda(\tfrac12+it)\) changes from negative to positive ([[critical-strip-line]]).

**Mathlib's conventional values.** Mathlib defines `completedRiemannZeta s = completedRiemannZeta₀ s - 1 / s - 1 / (1 - s)` with the convention \(1/0=0\). So there are values at the poles too: \(\Lambda(0)=\Lambda_0(0)-1\) and \(\Lambda(1)=\Lambda_0(1)-1\). By `completedRiemannZeta₀_zero`, \(\Lambda_0(0)=\tfrac{\gamma-\log4\pi}2+1\), so both equal \(\tfrac{\gamma-\log4\pi}2\approx-0.9769\), the same as the conventional value of `riemannZeta 1` ([[mathlib-junk-values]]) {{status:mathlib}}.

## Role in this problem

- **The second route.** For zeros with \(\operatorname{Re}s\le0\), the archive's `Claim.zeta` first excludes \(\Gamma_{\mathbb R}(s)=0\) (which would give \(s=0\) or a trivial zero), then gets \(\Lambda(s)=\zeta(s)\Gamma_{\mathbb R}(s)=0\) from `riemannZeta_def_of_ne_zero` and \(\Lambda(1-s)=0\) from `completedRiemannZeta_one_sub`, hence \(\zeta(1-s)=0\) with \(\operatorname{Re}(1-s)\ge1\), a contradiction {{status:code-review}} ([[rh-second-route]]). The condition \(s\neq0\) is exactly "the condition for using \(\zeta=\Lambda/\Gamma_{\mathbb R}\)": Mathlib's \(\Gamma_{\mathbb R}(0)\) takes the conventional value 0, division gives 0 rather than \(-\tfrac12\), and so the value of \(\zeta\) at 0 is fixed separately.
- **The Dirichlet analogue.** The completed L-function \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) of a primitive character is entire (\(\chi\neq1\)), and the endgame uses \(L=\Lambda/\gamma_\chi\) (under \(s\neq0\) or \(\chi\neq1\)) to turn a zero in the critical strip into a zero of the completed L-function ([[completed-dirichlet-l-function]], [[critical-line-primitive]]) {{status:certified}}.
- **The explicit formula.** The product expansion of \(\xi\) gives the partial fraction expansion of \(\zeta'/\zeta\) over the zeros, and from it the explicit formula for the smoothed Chebyshev function \(G\) ([[explicit-formula]]). The argument of Part I of this book uses only the Mellin identity, not the explicit formula; according to the PDF manuscript the development does not prove the explicit formula either, which we have not checked {{status:unverified}}.

## Common pitfalls

- **Clash of notation.** \(\Lambda(s)\) is the completed zeta function, \(\Lambda(n)\) the von Mangoldt function, and in Part I \(\Lambda\) also denotes a [[level|level]]. The context tells them apart.
- **One cannot divide directly at \(s=0\).** \(\zeta(0)=\Lambda(0)/\Gamma_{\mathbb R}(0)\) is mathematically a quotient of two poles and in Mathlib a quotient of conventional values (giving 0); the correct value \(-\tfrac12\) comes from the limit.
- **Normalisations differ between texts.** Some books write \(\xi\) as a function of \(t\), \(\Xi(t)=\xi(\tfrac12+it)\); Mathlib's \(\Lambda_0\) also differs from \(\xi\) (the first subtracts the principal parts, the second multiplies by \(s(s-1)\)).
- **The zeros of \(\Lambda_0\) are not the zeros of \(\zeta\).** \(\Lambda_0=\Lambda+\tfrac1s+\tfrac1{1-s}\) adds two terms, and its zeros move accordingly; its use in Mathlib is that it is entire, not its zeros. To study zeros one uses \(\Lambda\) or \(\xi\), and the Hadamard product is the product of \(\xi\).
- **\(\Lambda\) and \(\zeta\) have the same multiplicities of zeros.** This is because \(\Gamma_{\mathbb R}\) is holomorphic and non-zero in the critical strip.

## Sources

- Titchmarsh 1986: the function \(\xi\), the theta-function representation and reality on the critical line.
- Davenport 2000: the completed zeta function and \(\xi(s)\).
- The values of \(\Lambda(\tfrac12+14i)\), \(Z(14)\) and \(\xi(\tfrac12)\): computed by us with mpmath (a computation, not a proof).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`completedRiemannZeta`, `completedRiemannZeta₀`, `completedRiemannZeta_eq`, `differentiable_completedZeta₀`, `completedRiemannZeta_one_sub`, `completedRiemannZeta_residue_one`, `riemannZeta_def_of_ne_zero`, `completedZeta_eq_tsum_of_one_lt_re`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`completedRiemannZeta₀_zero`).
- This repository, `paper/parts/01-analytic/05-chebyshev.tex` (the explicit formula only as an explanation; the argument uses only the Mellin identity); main-line paper (paper-adriazola-route) §2.1.
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.prim_reflect`).
