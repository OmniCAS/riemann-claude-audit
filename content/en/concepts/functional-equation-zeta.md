## Statement

Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]) and \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) (the [[completed-zeta|completed zeta function]]).

**Symmetric form (M3).** As meromorphic functions on \(\mathbb C\),
\[
\Lambda(1-s)=\Lambda(s),
\]
and \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) for \(s\neq0\).

**Asymmetric form (M1).** For \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\),
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\!\Bigl(\frac{\pi s}2\Bigr)\zeta(s).
\]

**From the symmetric to the asymmetric form.** \(\zeta(1-s)=\Lambda(1-s)/\Gamma_{\mathbb R}(1-s)=\zeta(s)\cdot\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\), and
\[
\frac{\Gamma_{\mathbb R}(s)}{\Gamma_{\mathbb R}(1-s)}=\frac{\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(1+s)}{\Gamma_{\mathbb R}(1-s)\Gamma_{\mathbb R}(1+s)}=\frac{2(2\pi)^{-s}\Gamma(s)}{\pi^{-1}\,\Gamma\bigl(\tfrac{1-s}2\bigr)\Gamma\bigl(\tfrac{1+s}2\bigr)}=2(2\pi)^{-s}\Gamma(s)\cos\!\Bigl(\frac{\pi s}2\Bigr),
\]
using the duplication formula \(\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)=2(2\pi)^{-s}\Gamma(s)\) in the numerator and the reflection formula \(\Gamma(\tfrac{1-s}2)\Gamma(\tfrac{1+s}2)=\pi/\sin\bigl(\pi\tfrac{1+s}2\bigr)=\pi/\cos(\pi s/2)\) in the denominator.

**The heart of the proof: Poisson summation.** Put \(\vartheta(t)=\sum_{n\in\mathbb Z}e^{-\pi n^2t}\) for \(t>0\). The Fourier transform of the Gaussian \(e^{-\pi x^2t}\) is \(t^{-1/2}e^{-\pi\xi^2/t}\), and the Poisson summation formula \(\sum_nf(n)=\sum_n\hat f(n)\) gives
\[
\vartheta(1/t)=\sqrt t\,\vartheta(t).
\]
For \(\operatorname{Re}s>1\), termwise integration gives \(\int_0^\infty e^{-\pi n^2t}t^{s/2}\tfrac{dt}t=\pi^{-s/2}\Gamma(s/2)n^{-s}\), so \(\Lambda(s)=\int_0^\infty\tfrac{\vartheta(t)-1}2\,t^{s/2}\tfrac{dt}t\). Split the integral at \(t=1\) and move the part over \((0,1)\) to \((1,\infty)\) with the transformation formula: the result is a representation invariant under \(s\mapsto1-s\) (written out in [[riemann-zeta-function]]), which gives the continuation and the symmetry at once.

## Intuition

The Euler product is missing a factor: \(\Gamma_{\mathbb R}(s)\) is the Euler factor at the "infinite prime". With it, \(\Lambda\) is symmetric under \(s\leftrightarrow1-s\), with centre the line \(\operatorname{Re}s=\tfrac12\). The symmetry comes from the self-duality of the lattice \(\mathbb Z\subset\mathbb R\): Poisson summation says that the dual lattice of \(\mathbb Z\) is \(\mathbb Z\) again.

The functional equation halves the unknown region. \(\operatorname{Re}s>1\) is controlled by the series and the Euler product, \(\operatorname{Re}s<0\) by reflection; all the difficulty lies in the critical strip, whose left and right halves are mirror images of each other ([[critical-strip-line]]).

It also determines the growth of \(\zeta\) in the vertical direction. The factor of the asymmetric form has modulus about \((|t|/2\pi)^{\sigma-1/2}\) (Stirling's formula, [[gamma-function]]), so \(|\zeta|\) is about \(|t|^{1/2+\delta}\) on \(\operatorname{Re}s=-\delta\), while it is bounded on \(\operatorname{Re}s=1+\delta\). Interpolating between the two lines with the Phragmén–Lindelöf principle gives the "convexity bound" \(\zeta(\tfrac12+it)\ll|t|^{1/4+\varepsilon}\) on the critical line. Lowering the exponent \(\tfrac14\) to 0 is the Lindelöf hypothesis, a consequence of RH; growth bounds of this kind are needed to shift lines of integration and to control the remainder of the explicit formula.

This symmetry of \(\zeta\) is the first example of a large family: every primitive Dirichlet character, every number field and every automorphic representation has a completed L-function with a functional equation of the form \(\Lambda(1-s,\tilde\pi)=\varepsilon\,\Lambda(s,\pi)\). For \(\zeta\) the root number is \(\varepsilon=1\) and the dual is \(\zeta\) itself.

## Examples

**\(s=4\).** The asymmetric form gives
\[
\zeta(-3)=2(2\pi)^{-4}\,\Gamma(4)\cos(2\pi)\,\zeta(4)=\frac{2\cdot6}{16\pi^4}\cdot1\cdot\frac{\pi^4}{90}=\frac{12}{1440}=\frac1{120},
\]
in agreement with \(\zeta(-3)=-B_4/4=\tfrac1{120}\) (\(B_4=-\tfrac1{30}\)).

**The symmetric form at \(s=2\) and \(s=-1\).** \(\Lambda(2)=\pi^{-1}\Gamma(1)\zeta(2)=\pi^{-1}\cdot\tfrac{\pi^2}6=\tfrac\pi6\). On the other side, \(\Gamma(-\tfrac12)=-2\sqrt\pi\) and \(\zeta(-1)=-\tfrac1{12}\):
\[
\Lambda(-1)=\pi^{1/2}\,\Gamma(-\tfrac12)\,\zeta(-1)=\sqrt\pi\cdot(-2\sqrt\pi)\cdot\Bigl(-\frac1{12}\Bigr)=\frac\pi6 .
\]

**Growth in the left half-plane.** Apply the asymmetric form at \(s=2-100i\): the factor \(|2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)|\approx63.497\), almost exactly \((100/2\pi)^{3/2}\approx63.494\); \(|\zeta(2-100i)|\approx1.192\), so \(|\zeta(-1+100i)|\approx75.69\) (computed by us with mpmath). On the line \(\operatorname{Re}s=-1\), \(\zeta\) grows like \(|t|^{3/2}\), while at the mirror point on \(\operatorname{Re}s=2\) it is bounded.

**Zeros of the cosine factor.** \(\cos(\pi s/2)=0\) exactly when \(s\) is an odd integer. \(s=3,5,7,\dots\) give the trivial zeros \(\zeta(-2)=\zeta(-4)=\dots=0\) ([[trivial-zeros]]); \(s=1\) is excluded (there \(\zeta(s)\) has a pole and the product is of type \(0\cdot\infty\)); \(s=-1,-3,\dots\) are excluded (\(\Gamma(s)\) has a pole).

## Role in this problem

- **The endgame for (S1).** Let \(\zeta(s)=0\) with \(\operatorname{Re}s<\tfrac12\) and \(s\) not a trivial zero. Since \(\zeta(0)=-\tfrac12\), \(s\neq0\). Put \(t=1-s\); then \(\operatorname{Re}t>\tfrac12\), so \(t\) is not a non-positive integer, and \(t\neq1\). The asymmetric form at \(t\) gives \(0=\zeta(s)=2(2\pi)^{-t}\Gamma(t)\cos(\pi t/2)\zeta(t)\), where \(\Gamma(t)\neq0\) and \(\zeta(t)\neq0\) (the deep statement). If \(\cos(\pi t/2)=0\), then \(t=2k+1\) and \(s=-2k\): \(k<0\) contradicts \(\operatorname{Re}s<\tfrac12\), \(k=0\) contradicts \(s\neq0\), and \(k>0\) is a trivial zero. This is this site's `rh_of_right`, which uses Mathlib's `riemannZeta_one_sub` and has been checked with the comparator {{status:certified}} ([[rh-from-right-half-plane]]).
- **The second route.** For zeros with \(\operatorname{Re}s\le0\), the archive's `Claim.zeta` uses the symmetric form instead: when \(\Gamma_{\mathbb R}(s)\neq0\), \(\Lambda(s)=0\), hence \(\Lambda(1-s)=0\) and \(\zeta(1-s)=0\), contradicting non-vanishing on \(\operatorname{Re}(1-s)\ge1\); it uses `completedRiemannZeta_one_sub` and `riemannZeta_def_of_ne_zero` {{status:code-review}} ([[rh-second-route]]).
\(- **(M1)\) and (M3)** are among the [[standard-facts-m1-m10|standard facts used in the endgame]].
- **The Dirichlet version.** For primitive characters, Mathlib's `IsPrimitive.completedLFunction_one_sub` gives \(\Lambda(1-s,\chi)=N^{s-1/2}\varepsilon(\chi)\Lambda(s,\chi^{-1})\). The endgame proof of (S3) and (S4) uses only that "the right side is a multiple of \(\Lambda(s,\chi^{-1})\)": a zero in the strip with \(\operatorname{Re}s<\tfrac12\) is reflected to a zero of \(\chi^{-1}\) at \(1-s\), contradicting the deep statement {{status:certified}} ([[functional-equation-dirichlet]], [[critical-line-primitive]]). Unlike for \(\zeta\), the reflection here goes between a pair of characters \(\chi,\chi^{-1}\).

## Common pitfalls

- **The conditions of the asymmetric form cannot be dropped.** Mathlib's `riemannZeta_one_sub` requires \(s\neq-n\) for all \(n\in\mathbb N\) and \(s\neq1\); at those points the right side involves conventional values of \(\Gamma\) or \(\zeta\) and the identity need not hold. The endgame applies it at \(t=1-s\), where \(\operatorname{Re}t>\tfrac12\) makes the conditions automatic.
- **The symmetric form holds for every \(s\) in Mathlib.** `completedRiemannZeta_one_sub` has no conditions: at \(s=0,1\) both sides are conventional values, which agree because of the definition \(\Lambda=\Lambda_0-\tfrac1s-\tfrac1{1-s}\) and \(1/0=0\).
- **The functional equation does not locate zeros.** It only says that zeros are symmetric about \(\operatorname{Re}s=\tfrac12\); it is this symmetry that turns "no zeros in the right half of the strip" into RH.
- **The functional equation alone does not imply RH.** There are Dirichlet series with a functional equation of the same shape but no Euler product (suitable linear combinations of two L-functions), and they have zeros in \(\operatorname{Re}s>1\) and even in \(\tfrac12<\operatorname{Re}s<1\). If RH holds, its proof must use both the functional equation and the Euler product.
- **Not every zero of the cosine factor is a zero of \(\zeta\).** At \(s=1\) the cosine vanishes but \(\zeta(0)=-\tfrac12\neq0\): the pole and the zero cancel.

## Sources

- Titchmarsh 1986 (*The Theory of the Riemann Zeta-Function*): the theta-function proof and both forms of the functional equation; growth in the vertical direction, the convexity bound and the Lindelöf hypothesis.
- The numbers for the growth in the left half-plane: computed by us with mpmath (a computation, not a proof).
- Davenport 2000: theta functions and Poisson summation.
- Titchmarsh 1986: the example of Davenport and Heilbronn (a series with a functional equation but no Euler product, with zeros off the critical line).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta_one_sub`, `completedRiemannZeta_one_sub`, `completedRiemannZeta₀_one_sub`, `riemannZeta_def_of_ne_zero`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (functional equation of the even Hurwitz zeta function, from the transformation formula of Jacobi theta functions).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.rh_of_right`), `lean/comparator/endgame.json`.
- Archive: `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean` (`Formalism.VW.rh_of_right`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`).
