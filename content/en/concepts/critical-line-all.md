## Statement

Proposition. Assume (ZF*) ([[zf-statement]]).

(a) If \(\chi\) is a primitive character modulo \(N\), \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\), then \(\operatorname{Re}s=\tfrac12\).

(b) If \(\chi\) is any Dirichlet character modulo \(N\ge1\), \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\), then \(\operatorname{Re}s=\tfrac12\).

(a) and (b) are the final statements (S4) and (S3), the Generalized Riemann Hypothesis for Dirichlet L-functions of primitive characters and of all characters. For \(N=1\), (a) is the Riemann Hypothesis in the critical strip.

The facts used are these ([[completed-dirichlet-l-function]], [[functional-equation-dirichlet]]). Let \(\chi\) be primitive modulo \(N\), with parity \(\mathfrak a\in\{0,1\}\) given by \(\chi(-1)=(-1)^{\mathfrak a}\) ([[character-parity]]). Put \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\), with \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\), and \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\). Then \(\bar\chi\) is also primitive modulo \(N\), and
\[
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),\qquad|\varepsilon(\chi)|=1 .
\]
For \(N=1\) this is \(\Lambda(1-s)=\Lambda(s)\), with poles of \(\Lambda\) at \(s=0,1\); for \(N>1\) both sides are entire.

## Proof

Lemma (Gamma factors). If \(\operatorname{Re}s>0\), then \(\gamma_\chi(s)\) is finite and non-zero.

Proof. \(\Gamma\) has no zeros and its poles are at the non-positive integers; since \(\operatorname{Re}\tfrac{s+\mathfrak a}2>0\), \(\Gamma\bigl(\tfrac{s+\mathfrak a}2\bigr)\) is finite and non-zero, and so is \(\pi^{-(s+\mathfrak a)/2}\). ∎

Proof of (a). If \(\operatorname{Re}s>\tfrac12\): then \(s\neq1\) because \(\operatorname{Re}s<1\), which contradicts (ZF*). Suppose \(\operatorname{Re}s<\tfrac12\). By the lemma, \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)=0\); here \(s\neq0,1\), so \(\Lambda\) is holomorphic at \(s\) even when \(N=1\). The functional equation for the primitive character \(\bar\chi\) gives \(\Lambda(1-s,\bar\chi)=\varepsilon(\bar\chi)N^{s-1/2}\Lambda(s,\chi)=0\). Since \(\operatorname{Re}(1-s)>0\), the lemma shows that \(\gamma_{\bar\chi}(1-s)\) is finite and non-zero, so \(L(1-s,\bar\chi)=0\). But \(\operatorname{Re}(1-s)>\tfrac12\) and \(1-s\neq1\), contradicting (ZF*) for \(\bar\chi\). Hence \(\operatorname{Re}s=\tfrac12\). ∎

Proof of (b). Let \(\chi\) be induced by the primitive character \(\chi^*\). Since \(s\neq1\),
\[
0=L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
and for \(\operatorname{Re}s>0\) no Euler factor vanishes (the lemma in [[zf-statement]]). So \(L(s,\chi^*)=0\), and (a) gives \(\operatorname{Re}s=\tfrac12\). ∎

Since (a) is a special case of (b), one can also prove (b) first: for \(\operatorname{Re}s>\tfrac12\) apply (ZF*) to \(\chi\) directly; for \(\operatorname{Re}s<\tfrac12\) pass to \(\chi^*\) and use the reflection argument of (a), which gives \(L(1-s,\bar\chi^*)=0\), contradicting (ZF*) for \(\bar\chi^*\). The proof used in the comparator check is written in this order.

## Examples

Take the non-trivial character \(\chi_{-4}\) modulo \(4\). It is odd, \(\mathfrak a=1\), and \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\). Its Gauss sum is \(\tau(\chi_{-4})=e^{\pi i/2}-e^{3\pi i/2}=2i\), and the root number is \(\varepsilon=\tau/(i\sqrt4)=1\); \(\chi_{-4}\) is real, \(\bar\chi=\chi\), so the functional equation reads \(\Lambda(1-s,\chi_{-4})=4^{s-1/2}\Lambda(s,\chi_{-4})\). At \(s=\tfrac12\) both sides agree, consistently with \(\varepsilon=1\). The first zero of \(L(s,\chi_{-4})\) is at \(\tfrac12+6.020949\,i\). If there were a zero at \(0.3+6i\), the functional equation would give a zero at \(0.7-6i\), and conjugation a zero at \(0.7+6i\), contradicting (ZF*).

Restricting the statement to the open strip \(0<\operatorname{Re}s<1\) is necessary. The character \(\chi\) modulo \(12\) induced by \(\chi_{-4}\) has \(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\), which vanishes at \(s=\pm\pi i/\log3\approx\pm2.8596\,i\), with real part \(0\). So (b) would be false if it included \(\operatorname{Re}s=0\); in the open strip the Euler factors do not vanish, and imprimitive characters have no extra zeros there.

## Role in this problem

This is the derivation of the two final statements of Generalized-Riemann-Hypothesis type, (S3) and (S4). Together with [[rh-from-right-half-plane]] it makes up the endgame; the summary and the comparator check are in [[endgame-reduction]]. On the side of the problem itself, it shows that (ZF*) is equivalent to the Generalized Riemann Hypothesis for Dirichlet L-functions ([[grh-dirichlet]]): the converse needs only the classical fact that \(L(s,\chi)\) does not vanish on \(\operatorname{Re}s\ge1\).

## Sources

- Davenport 2000 (the functional equation of primitive characters and Gauss sums); Montgomery–Vaughan 2007.
- paper-jaswal-zenodo §2.1 (Lemma 2.1 (c): the primitive case and the general case).
- alpoge-lean-archive: `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`Formalism.VW.gammaFactor_ne_zero`, `Formalism.VW.critLine`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.factor_ne_zero`, `Claim.prim_zero`, `Claim.gamma_ne_zero`, `Claim.prim_reflect`, `Claim.strip`); `src/Supplements/Kernels/MainTheorems.lean` (`critAll`, `claimAll`).
- Mathlib: `DirichletCharacter.IsPrimitive.completedLFunction_one_sub`, `DirichletCharacter.LFunction_eq_completed_div_gammaFactor`, `DirichletCharacter.LFunction_changeLevel` (`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`); `DirichletCharacter.conductor_inv` (`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`); `Complex.Gammaℝ_ne_zero_of_re_pos` (`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`).
- Numerics computed with mpmath.
