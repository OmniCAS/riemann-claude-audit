## Statement

Proposition. If \(\zeta(s)\neq0\) for all \(s\) with \(\operatorname{Re}s>\tfrac12\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\) for every \(s\in\mathbb C\) with \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\).

The conclusion is the Riemann Hypothesis in a form that does not mention the critical strip ([[riemann-hypothesis]]). The condition \(s\neq1\) comes from Mathlib's statement: \(\zeta\) takes a non-zero conventional value at the pole \(s=1\), and the condition is harmless ([[mathlib-riemann-hypothesis]]). The converse is trivial, so the hypothesis is equivalent to the Riemann Hypothesis; this is the equivalent form obtained by reflecting zeros in the critical line, and a direct proof is given here.

Corollary. (ZF*) implies the final statement (S1). Apply (ZF*) to \(N=1\) and the trivial character, whose L-function is \(\zeta\).

The proof uses four facts only: the asymmetric functional equation of \(\zeta\) ([[functional-equation-zeta]]), for \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\),
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr)\zeta(s);
\]
\(\zeta(0)=-\tfrac12\); the fact that \(\Gamma\) has no zeros ([[gamma-function]]); and \(\cos z=0\) if and only if \(z\in\tfrac\pi2+\pi\mathbb Z\).

## Proof

Let \(\zeta(s)=0\) with \(s\neq1\) and \(s\) not a trivial zero. If \(\operatorname{Re}s>\tfrac12\) this contradicts the hypothesis; if \(\operatorname{Re}s=\tfrac12\) there is nothing to prove. Suppose \(\operatorname{Re}s<\tfrac12\). Since \(\zeta(0)=-\tfrac12\), \(s\neq0\). Put \(t=1-s\); then \(\operatorname{Re}t>\tfrac12\), \(t\neq1\) because \(s\neq0\), and \(t\) is not a non-positive integer because \(\operatorname{Re}t>0\). The functional equation at \(t\) gives
\[
0=\zeta(s)=\zeta(1-t)=2(2\pi)^{-t}\,\Gamma(t)\cos\Bigl(\frac{\pi t}2\Bigr)\zeta(t).
\]
On the right, \(2(2\pi)^{-t}\neq0\), \(\Gamma(t)\neq0\), and \(\zeta(t)\neq0\) by hypothesis. So \(\cos(\pi t/2)=0\), that is, \(t=2k+1\) and \(s=-2k\) with \(k\in\mathbb Z\). For \(k<0\), \(\operatorname{Re}s=-2k\ge2\), contradicting \(\operatorname{Re}s<\tfrac12\); for \(k=0\), \(s=0\), which is excluded; for \(k\ge1\), \(s\) is a trivial zero, also excluded. This is a contradiction. ∎

A second proof uses the symmetric form. Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) and \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) ([[completed-zeta]]). \(\Lambda\) has poles only at \(s=0,1\) and satisfies \(\Lambda(1-s)=\Lambda(s)\); \(\Gamma_{\mathbb R}\) has no zeros, and its poles are exactly \(0,-2,-4,\dots\). Let \(\zeta(s)=0\) with \(\operatorname{Re}s<\tfrac12\) and \(s\) not a trivial zero; since \(\zeta(0)\neq0\), \(s\) is not \(0\) either. Then \(\Gamma_{\mathbb R}(s)\) is finite and non-zero, \(\Lambda(s)=0\), and hence \(\Lambda(1-s)=0\). Since \(\operatorname{Re}(1-s)>0\), \(\Gamma_{\mathbb R}(1-s)\) is finite, so \(\zeta(1-s)=0\) with \(\operatorname{Re}(1-s)>\tfrac12\) and \(1-s\neq1\), contradicting the hypothesis. The two proofs differ only in where the trivial zeros come from: in the first from the zeros of the cosine factor, in the second from the poles of \(\Gamma_{\mathbb R}\). The Riemann Hypothesis among the final statements, and the solution checked by comparator, both use the first proof. The second proof has a separate formalisation in the Lean code, which hands the case \(0<\operatorname{Re}s<1\) to the critical-line statement for the character modulo \(1\) and treats \(\operatorname{Re}s\ge1\) and \(\operatorname{Re}s\le0\) by the non-vanishing of \(\zeta\) on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]); the final theorems do not obtain the Riemann Hypothesis from it {{status:code-review}}.

## Examples

The factor in the functional equation is finite and non-zero, and that is what moves zeros from the left to the right. Suppose \(\zeta\) had a zero at \(s=0.3+20i\). With \(t=1-s=0.7-20i\), a numerical computation gives
\[
\Bigl|2(2\pi)^{-t}\,\Gamma(t)\cos\frac{\pi t}2\Bigr|=1.2606,
\]
in agreement with the value \((20/2\pi)^{0.2}=1.2606\) from Stirling's formula; as a check, \(|\zeta(0.3+20i)|=1.3162\) and \(|\zeta(0.7+20i)|=1.0441\), whose ratio is exactly \(1.2606\). So a zero at \(s\) would force a zero at \(0.7-20i\), and by \(\zeta(\bar s)=\overline{\zeta(s)}\) also at \(0.7+20i\), in the half-plane excluded by the hypothesis.

The zeros of the cosine factor give the three cases of the proof. \(t=-1\) corresponds to \(s=2\), and \(\zeta(2)=\pi^2/6\neq0\) is not a zero; \(t=1\) corresponds to \(s=0\), where \(\zeta(0)=-\tfrac12\); \(t=3\) corresponds to \(s=-2\), and the functional equation gives \(\zeta(-2)=2(2\pi)^{-3}\Gamma(3)\cos\tfrac{3\pi}2\,\zeta(3)=0\), the first trivial zero. The zero \(\rho=\tfrac12+14.1347\,i\) on the critical line is reflected to \(1-\rho=\bar\rho\), still on the line.

## Role in this problem

This is the derivation of the Riemann Hypothesis among the final statements. On the route it turns the case \(N=1\) of (ZF*), the non-vanishing of \(\zeta\) on \(\operatorname{Re}s>\tfrac12\), into the Riemann Hypothesis; the first two of the five final theorems are both obtained from it. The rest of the endgame is [[critical-line-all]], and the summary and the check are in [[endgame-reduction]]. The classical facts on trivial zeros and the critical strip are in [[trivial-zeros]] and [[critical-strip-line]].

## Sources

- Riemann 1859; Titchmarsh 1986; Davenport 2000 (the functional equation and the trivial zeros).
- paper-jaswal-zenodo §2.1 (Lemma 2.1 (a) uses the second proof; the end of the same section notes that the archive's final theorems use the first).
- alpoge-lean-archive: `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean` (`Formalism.VW.rh_of_right`); `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`Formalism.VW.rh_of_every`); `src/Supplements/Kernels/MainTheorems.lean` (`rhOfAll`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`, the second proof).
- Mathlib: `riemannZeta_one_sub` and `RiemannHypothesis` (`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`), `riemannZeta_zero`, `Complex.Gamma_ne_zero_of_re_pos` (`Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean`), `completedRiemannZeta_one_sub`, `riemannZeta_ne_zero_of_one_le_re` (`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`).
- Numerics computed with mpmath.
