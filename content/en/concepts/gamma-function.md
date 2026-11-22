## Content

**The Gamma function.** For \(\operatorname{Re}s>0\),
\[
\Gamma(s)=\int_0^\infty e^{-t}\,t^{s-1}\,dt .
\]
Integration by parts gives \(\Gamma(s+1)=s\Gamma(s)\) and \(\Gamma(n+1)=n!\). Using this recursion to continue \(\Gamma\) to the left step by step gives a meromorphic function on \(\mathbb C\) with the following properties:

- **Poles.** Simple poles only at \(s=0,-1,-2,\dots\), with residue \((-1)^n/n!\) at \(s=-n\).
- **No zeros.** \(1/\Gamma\) is entire.
- **Reflection formula.** \(\Gamma(s)\Gamma(1-s)=\pi/\sin(\pi s)\).
- **Duplication formula.** \(\Gamma(s)\Gamma(s+\tfrac12)=2^{1-2s}\sqrt\pi\,\Gamma(2s)\).
- **Stirling's formula.** In a vertical strip \(a\le\sigma\le b\), \(|\Gamma(\sigma+it)|\sim\sqrt{2\pi}\,|t|^{\sigma-1/2}e^{-\pi|t|/2}\) as \(|t|\to\infty\); on the real axis \(\Gamma(x+1)\sim\sqrt{2\pi x}\,(x/e)^x\).
- **Logarithmic derivative.** \(\psi=\Gamma'/\Gamma\) satisfies \(\psi(s)=-\gamma-\tfrac1s+\sum_{n\ge1}\bigl(\tfrac1n-\tfrac1{s+n}\bigr)\), and \(\psi(s)=\log s+O(1/|s|)\) away from the negative real axis. It appears in the partial fraction expansion of \(\zeta'/\zeta\) and in the explicit formula ([[hadamard-product]]).
- **Modulus on the critical line.** By the reflection formula and \(\overline{\Gamma(s)}=\Gamma(\bar s)\), \(|\Gamma(\tfrac12+it)|^2=\Gamma(\tfrac12+it)\Gamma(\tfrac12-it)=\pi/\cosh(\pi t)\).
- **Uniqueness (Bohr–Mollerup).** On \((0,\infty)\), \(\Gamma\) is the only function with \(\Gamma(1)=1\), \(\Gamma(x+1)=x\Gamma(x)\) and \(\log\Gamma\) convex; the duplication formula can be checked directly from this characterisation.

**\(\Gamma_{\mathbb{R}}\) and \(\Gamma_{\mathbb{C}}\).** Put
\[
\Gamma_{\mathbb R}(s)=\pi^{-s/2}\,\Gamma(s/2),\qquad \Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\,\Gamma(s).
\]
\(\Gamma_{\mathbb R}\) has simple poles only at \(s=0,-2,-4,\dots\), no zeros, \(\Gamma_{\mathbb R}(1)=1\), and residue 2 at \(s=0\); for \(\operatorname{Re}s>0\), \(\Gamma(s)\neq0\) and \(\Gamma_{\mathbb R}(s)\neq0\). By the duplication formula,
\[
\Gamma_{\mathbb R}(s)\,\Gamma_{\mathbb R}(s+1)=\pi^{-s-1/2}\,\Gamma\bigl(\tfrac s2\bigr)\Gamma\bigl(\tfrac{s+1}2\bigr)=\pi^{-s-1/2}\cdot2^{1-s}\sqrt\pi\,\Gamma(s)=\Gamma_{\mathbb C}(s).
\]
The archimedean factor of [[riemann-zeta-function|\(\zeta\)]] is \(\Gamma_{\mathbb R}(s)\); a Dirichlet character takes \(\Gamma_{\mathbb R}(s)\) or \(\Gamma_{\mathbb R}(s+1)\) according to its [[character-parity|parity]] ([[completed-dirichlet-l-function]]).

**Mathlib's convention.** `Complex.Gamma` is a total function \(\mathbb C\to\mathbb C\) and takes the conventional value 0 at the poles \(-n\) (`Complex.Gamma_neg_nat_eq_zero`). So in Mathlib `Gammaℝ s = 0` if and only if \(s=-2n\) with \(n\in\mathbb N\), which is `Complex.Gammaℝ_eq_zero_iff`. Mathematically these points are **poles**, not zeros ([[mathlib-junk-values]]).

## Intuition

\(\Gamma_{\mathbb R}\) is "the Euler factor at the infinite place":
\[
\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\frac{dx}{|x|}=2\int_0^\infty e^{-\pi x^2}x^{s-1}\,dx=\pi^{-s/2}\Gamma(s/2)=\Gamma_{\mathbb R}(s),
\]
just as the analogous integral over \(\mathbb Z_p\) gives \((1-p^{-s})^{-1}\) ([[tate-thesis]]). Multiplying the Euler product by it makes the functional equation symmetric, \(\Lambda(1-s)=\Lambda(s)\) ([[completed-zeta]]). The poles of \(\Gamma_{\mathbb R}\) produce the [[trivial-zeros|trivial zeros]] of \(\zeta\); since it has no zeros, \(\Lambda\) and \(\zeta\) have exactly the same zeros in the critical strip.

\(\Gamma\) decays exponentially in the vertical direction: \(|\Gamma_{\mathbb R}(\sigma+it)|\) is about \(|t|^{(\sigma-1)/2}e^{-\pi|t|/4}\). Since \(\zeta\) grows at most polynomially in vertical strips, \(\Lambda\) decays rapidly in the vertical direction; this is the analytic basis for shifting lines of integration and for the theta-function representation. Conversely, the factor \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\) of the asymmetric functional equation has modulus about \((|t|/2\pi)^{\sigma-1/2}\): the exponential decays cancel and only a power remains. This is why \(\zeta\) grows like \(|t|^{1/2-\sigma}\) in the left half-plane ([[functional-equation-zeta]]).

## Examples

**\(\Gamma(\tfrac12)=\sqrt\pi\).** With \(t=u^2\): \(\Gamma(\tfrac12)=\int_0^\infty e^{-t}t^{-1/2}dt=2\int_0^\infty e^{-u^2}du=\sqrt\pi\). Hence \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\) and \(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\pi^{-1}\).

**Reflection and duplication at \(s=\tfrac12\).** Reflection: \(\Gamma(\tfrac12)^2=\pi/\sin(\pi/2)=\pi\), in agreement with the previous line. Duplication: \(\Gamma(\tfrac12)\Gamma(1)=2^{0}\sqrt\pi\,\Gamma(1)\); both sides are \(\sqrt\pi\).

**Residues.** Near \(s=-1\), \(\Gamma(s)=\Gamma(s+2)/\bigl(s(s+1)\bigr)\) and \(\Gamma(1)=1\), so \((s+1)\Gamma(s)\to1/(-1)=-1=(-1)^1/1!\). Near \(s=0\), \(s\Gamma_{\mathbb R}(s)=2\pi^{-s/2}\cdot\tfrac s2\Gamma(\tfrac s2)\to2\).

**Accuracy of Stirling's formula.** Apply \(\Gamma(x)\sim\sqrt{2\pi/x}\,(x/e)^x\) at \(x=5\): \(\sqrt{2\pi/5}\,(5/e)^5\approx1.1210\times21.055\approx23.604\), while \(\Gamma(5)=4!=24\). The ratio \(24/23.604\approx1.0168\) agrees with the next correction factor \(1+\tfrac1{12x}=1.0167\).

**Modulus on the critical line.** For \(t=1\): \(|\Gamma(\tfrac12+i)|^2=\pi/\cosh\pi\approx3.1416/11.592\approx0.2710\). Each time \(t\) grows by 1, \(\cosh\pi t\) is multiplied by about \(e^\pi\approx23\): this is the exponential decay in the vertical direction.

**The derivative and Euler's constant.** \(\Gamma'(1)=-\gamma\), with \(\gamma\) [[euler-mascheroni-constant|Euler's constant]]; hence \(\Gamma_{\mathbb R}'(1)=-\tfrac12(\gamma+\log4\pi)\), which is where the conventional value \((\gamma-\log4\pi)/2\) that Mathlib gives \(\zeta\) at \(s=1\) comes from (`riemannZeta_one`).

## Role in this problem

- **The endgame fact (M4).** "For \(\operatorname{Re}s>0\), \(\Gamma(s)\neq0\) and \(\Gamma_{\mathbb R}(s)\neq0\), and \(\Gamma_{\mathbb R}(s)=0\) if and only if \(s=-2n\)" is one of the [[standard-facts-m1-m10|standard facts used in the endgame]]. This site's `rh_of_right` uses `Complex.Gamma_ne_zero_of_re_pos` at \(t=1-s\) (with \(\operatorname{Re}t>\tfrac12\)) to exclude \(\Gamma(t)=0\); `gamma_ne_zero` uses `Complex.Gammaℝ_ne_zero_of_re_pos` to show that the Gamma factor of a Dirichlet character does not vanish on \(\operatorname{Re}s>0\) ([[gamma-factor-nonvanishing]]). This site has checked these deductions with the comparator {{status:certified}}.
- **The second route.** For a zero with \(\operatorname{Re}s\le0\), the archive's `Claim.zeta` uses `Complex.Gammaℝ_eq_zero_iff`: if \(\Gamma_{\mathbb R}(s)=0\) then \(s=-2n\); \(n=0\) gives \(s=0\) (contradicting \(\zeta(0)=-\tfrac12\)) and \(n\ge1\) gives a trivial zero (excluded by hypothesis) {{status:code-review}}. This uses precisely Mathlib's conventional values ([[rh-second-route]]).
- **The functional equation.** The factor \(2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\) in the asymmetric functional equation is \(\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\) ([[functional-equation-zeta]]).
- **The kernel of the windowed criterion.** The windowed Landau criterion looks at the \(k\)-th Taylor coefficient of the Mellin transform at a real point \(\sigma\), whose kernel is \(e^{-\sigma u}u^k/k!\). By the Gamma integral, \(\int_0^\infty e^{-\sigma u}u^k\,du/k!=\Gamma(k+1)/(k!\,\sigma^{k+1})=\sigma^{-k-1}\): multiplied by \(\sigma^{k+1}\), the kernel is the density of a Gamma distribution, concentrated near \(u\approx k/\sigma\). Lemma 2.1 in §2.2 of the main-line paper bounds the tails of this integral; it is one of the three small lemmas of the proof of the criterion {{status:paper}} ([[taylor-window-lemmas]], [[windowed-landau-criterion]]).

## Common pitfalls

- **\(\Gamma_{\mathbb R}(-2n)=0\) is only a convention.** Mathematically \(\Gamma_{\mathbb R}\) has poles at \(-2n\). In the endgame, "\(\Gamma_{\mathbb R}(s)=0\Rightarrow s=-2n\)" is a statement about Mathlib's conventional values. Mathlib even uses this conventional value (together with \(x/0=0\)) to obtain \(\zeta(-2n)=0\); the result is correct because \(\zeta\) is continuous there ([[trivial-zeros]]). Only the value of \(\zeta\) at \(s=0\) is fixed separately (\(-\tfrac12\)).
- **`Gammaℝ` is not `Real.Gamma`.** The first is Deligne's archimedean factor \(\pi^{-s/2}\Gamma(s/2)\), defined on \(\mathbb C\); the second is the Gamma function of a real variable.
- **Normalisation of \(\Gamma_{\mathbb{C}}\).** Mathlib's `Gammaℂ s` includes the factor 2; some books leave it out.
\(- **\Gamma\) has no zeros.** This is all the endgame needs: the Gamma factors do not vanish on the right half-plane, so L-functions and completed L-functions have the same zeros there.
- **\(\Gamma(s/2)\) and \(\Gamma(s)\) have different poles.** The factor of \(\zeta\) is \(\Gamma(s/2)\), with poles at \(0,-2,-4,\dots\); the \(\Gamma(s)\) of the asymmetric functional equation has poles at all non-positive integers, hence the condition \(s\notin\{0,-1,-2,\dots\}\) there. The factor \(\Gamma_{\mathbb R}(s+1)\) of an odd character has poles at \(-1,-3,\dots\), which is where the trivial zeros of odd characters lie.

## Sources

\(- E\). T. Whittaker, G. N. Watson, *A Course of Modern Analysis* (Whittaker–Watson 1927): the Gamma function, reflection and duplication formulas, Stirling's formula.
\(- E\). Artin, *The Gamma Function* (Artin 1964): the Bohr–Mollerup characterisation.
- Tate 1967: the archimedean local factor.
- Davenport 2000: the role of the Gamma function in the functional equations.
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean` (`Complex.GammaIntegral`, `Complex.Gamma`, `Complex.Gamma_eq_integral`, `Complex.Gamma_add_one`, `Complex.Gamma_nat_eq_factorial`, `Complex.Gamma_neg_nat_eq_zero`); `Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean` (`Complex.Gamma_mul_Gamma_one_sub`, `Complex.Gamma_ne_zero`, `Complex.Gamma_eq_zero_iff`, `Complex.Gamma_ne_zero_of_re_pos`, `Complex.differentiable_one_div_Gamma`, `Complex.Gamma_mul_Gamma_add_half`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Complex.Gammaℝ`, `Complex.Gammaℂ`, `Complex.Gammaℝ_ne_zero_of_re_pos`, `Complex.Gammaℝ_eq_zero_iff`, `Complex.Gammaℝ_one`, `Complex.Gammaℝ_residue_zero`); `Mathlib/Analysis/SpecialFunctions/Gamma/BohrMollerup.lean`; `Mathlib/Analysis/SpecialFunctions/Gaussian/GaussianIntegral.lean` (`Complex.Gamma_one_half_eq`); `Mathlib/NumberTheory/Harmonic/GammaDeriv.lean` (`Complex.hasDerivAt_Gamma_one`, `Complex.hasDerivAt_Gammaℝ_one`).
- Main-line paper (paper-adriazola-route) §2.2 (Lemma 2.1, tails of the gamma integral).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.rh_of_right`, `RHAudit.gamma_ne_zero`).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`).
