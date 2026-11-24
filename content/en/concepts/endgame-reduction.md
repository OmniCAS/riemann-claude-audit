## Statement

Theorem (the endgame). (ZF*) implies (S1), (S3) and (S4) below; (S2) is (ZF*) itself ([[zf-statement]]).

(S1) For all \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

(S2) For all \(N\ge1\), all Dirichlet characters \(\chi\) modulo \(N\) and all \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is not principal or \(s\neq1\), then \(L(s,\chi)\neq0\).

(S3) For all \(N\ge1\), all Dirichlet characters \(\chi\) modulo \(N\) and all \(0<\operatorname{Re}s<1\): if \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).

(S4) The same as (S3), for primitive characters only.

The five final theorems of the Lean code are these four statements, with (S1) occurring twice, once through Mathlib's definition of the Riemann Hypothesis and once with the definition written out ([[final-statement-rh]], [[final-statement-nonvanishing]], [[final-statement-critical-line-all]], [[final-statement-critical-line-primitive]]).

The deduction uses only the following ten standard facts, all of them in Mathlib:

(M1) The asymmetric functional equation of \(\zeta\): for \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\), \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\).

(M2) \(\zeta(0)=-\tfrac12\).

(M3) \(\zeta\) has no zeros on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]).

(M4) For \(\operatorname{Re}s>0\), \(\Gamma(s)\neq0\) and \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\neq0\).

(M5) \(\cos z=0\) if and only if \(z\in\tfrac\pi2+\pi\mathbb Z\).

(M6) The L-function of the character modulo \(1\) is \(\zeta\).

(M7) Change of level: if \(\chi\) modulo \(N\) is induced by \(\chi^*\), and \(\chi^*\) is non-trivial or \(s\neq1\), then \(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\).

(M8) Completed L-functions: \(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\) (for \(N=1\) one needs \(s\neq0\)), with \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\); for primitive \(\chi\), \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\) with \(\varepsilon(\chi)\neq0\).

(M9) \(\bar\chi\) and \(\chi\) have the same conductor; in particular \(\bar\chi\) is primitive when \(\chi\) is.

(M10) \(|\chi(n)|\le1\).

## Proof

(S1): apply (ZF*) with \(N=1\); by (M6), \(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\), and [[rh-from-right-half-plane]] applies. Its first proof uses (M1), (M2), (M4), (M5); its second proof also uses (M3).

(S3) and (S4): [[critical-line-all]]. The non-vanishing of Euler factors uses (M10), the passage to primitive characters (M7), the non-vanishing of Gamma factors (M4), and the reflection (M8) and (M9). ∎

The deduction uses none of the route's own definitions, only Mathlib's \(\zeta\), Dirichlet characters, L-functions and \(\Gamma\) function. The step from (ZF) to (ZF*) also uses only (M7) and (M10), but in the code it lies inside the deep argument.

## Examples

Following one particular zero shows which instance of (ZF*) each step uses. Suppose the character \(\chi\) modulo \(12\) induced by \(\chi_{-4}\) had a zero at \(s=0.3+6i\).

- Euler factor: \(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\) and \(|3^{-s}|=3^{-0.3}=0.7192\), so \(|1+3^{-s}|\ge0.2808>0\), and \(L(s,\chi_{-4})=0\).
- Gamma factor: \(\Gamma_{\mathbb R}(s+1)\) is finite and non-zero at \(\operatorname{Re}s=0.3\), so \(\Lambda(s,\chi_{-4})=0\).
- Reflection: \(\chi_{-4}\) is real with \(\varepsilon(\chi_{-4})=1\), so the functional equation gives \(\Lambda(0.7-6i,\chi_{-4})=0\), and dividing by the non-zero Gamma factor gives \(L(0.7-6i,\chi_{-4})=0\).

This contradicts the instance of (ZF*) at \((\chi_{-4},\,0.7-6i)\). In the same way, (S1) uses only the instances of (ZF*) with \(N=1\).

Conversely, given classical facts the four statements are almost equivalent to each other: (S4) implies (S3) through the Euler factors, (S3) together with the non-vanishing of L-functions on \(\operatorname{Re}s\ge1\) implies (S2), and (S1) is equivalent to the case \(N=1\) of (S2). Nothing is lost in the endgame.

## Evidence and scope

The Lean version of this deduction passed a comparator check ([[comparator-tool]]), run on 2026-11-22. The check involves two files. The challenge file imports only Mathlib and states four theorems, each with (ZF*) as an explicit hypothesis, whose conclusions are Mathlib's Riemann Hypothesis, (S1) written out, (S3) and (S4), with the proofs left open. The solution file also imports only Mathlib and proves the four theorems by the arguments of the two preceding sections; the proofs are adapted from the short files of the endgame in the Lean code, which themselves depend only on Mathlib. comparator and the export tool it uses were taken at version v4.33.0 and built with Lean v4.33.1, and Mathlib at v4.33.1, the same version as the archive. It confirmed three things: the statements in the solution are exactly those of the challenge; the Lean kernel accepts the proofs; and the proofs use only the three standard axioms of propositional extensionality, choice and soundness of quotients ([[standard-axioms]]). The program exited with status \(0\).

A further Lean file confirms the coverage: with the (ZF*) copied verbatim from the archive's statement file as hypothesis, the four certified theorems give exactly the five final statements of the archive, the fifth being the hypothesis itself.

What the check shows: the deduction from (ZF*) to the final statements is correct; the final statements mean what this chapter says they mean, provided that Mathlib's definitions of \(\zeta\), characters and L-functions are what the reader takes them to be ([[mathlib-riemann-hypothesis]]); and all the depth of the route lies in (ZF*).

What it does not show is anything about (ZF*) itself. The check holds equally whether (ZF*) is true or false. (ZF*) has only third-party builds and kernel checks of the whole Lean code {{status:third-party}}. A configuration for running the same kind of check on the whole Lean code is written, but it needs more than about 170 GB of memory and has not been run ([[full-development-config]]) {{status:unverified}}. On macOS the sandbox that comparator expects is not available, and a stand-in without isolation was used; this is acceptable only because the solution file is one's own code.

## Role in this problem

The endgame is where the route meets the final statements. It shows that everything comes down to (ZF), and the rest of the book explains how the route claims to prove (ZF): the analytic framework, starting with [smoothed Chebyshev functions](#/book/s-chebyshev), reduces it to the [[window-inequality]], and the later parts present the route's argument for that inequality. The comparator check is this book's only certification; the checks run by others are tracked in [the state of verification](#/verification-status), and the files and how to rerun the check are in [our comparator check](#/our-check).

In the original code the chain above the final theorems has three steps: the Riemann Hypothesis comes from the statement that every character's \(L\)-function has no zeros to the right of the critical line; that statement comes from a proof \(h\) of the weak local–global statement (LG); and the final implication of the literature module is applied to the open literature statements \(O=\langle h,\ \text{existence of the partial local Langlands map},\ h\rangle\) and to (V) obtained from \(h\). So the final theorems carry no hypotheses; the deep statement, the literature module and the derivation of (V) all lie below this chain ([[zf-statement]], [[literature-module]], [[sha-window-bound-v]]) {{status:code-review}}.

## Sources

- paper-jaswal-zenodo §2.1 (Lemma 2.1), §2.2 (Lemma 2.2).
- alpoge-lean-archive: `src/Main.lean`, `src/Statements.lean` (the five final statements and four definitions); `src/Supplements/Kernels/MainTheorems.lean` (`allChi`, `rhOfAll`, `critAll`, `claimAll`); `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`, `src/Formalism/GammaFactorNonvanishing/CritLine.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (the proofs of the endgame).
- Mathlib (commit 0df444a360eaa60ab8c11dca51a86af692955474, tag v4.33.1): `riemannZeta_one_sub`, `riemannZeta_zero`, `RiemannHypothesis` (`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`); `riemannZeta_ne_zero_of_one_le_re` (`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`); `Complex.Gamma_ne_zero_of_re_pos` (`Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean`); `Complex.Gammaℝ_ne_zero_of_re_pos` (`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`); `Complex.cos_eq_zero_iff`; `DirichletCharacter.LFunction_modOne_eq`, `LFunction_changeLevel`, `LFunction_eq_completed_div_gammaFactor`, `IsPrimitive.completedLFunction_one_sub` (`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`); `DirichletCharacter.conductor_inv` (`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`); `DirichletCharacter.norm_le_one` (`Mathlib/NumberTheory/DirichletCharacter/Bounds.lean`).
- This repository: `lean/Challenge/Endgame.lean` (`endgame_riemannHypothesis`, `endgame_zeta_zeros_on_line`, `endgame_zeros_on_line_all`, `endgame_zeros_on_line_primitive` in the namespace `RHAudit`), `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt` (output `[propext, Classical.choice, Quot.sound]`), `lean/Challenge/Final.lean`, `lean/comparator/full-development.json`, `lean/README.md`. The coverage check is `lean/Checks/EndgameCoversFinal.lean`: it imports `Challenge.Final` and `Solution.Endgame` and states five examples; it was first checked on 2026-11-22, added to this repository on 2026-11-24, and is rerun with `lake build Checks`.
- comparator: tag v4.33.0 (commit 3927ad38); lean4export: tag v4.33.0 (commit 15f6055e); both built with Lean v4.33.1.
- The chain above the final theorems in the original code: `UpperTheory.FinalTheorems.riemannHypothesis := riemannHypothesis_of_everyCharacter everyCharacter`; `everyCharacter := everyCharacter_of_row galoisLocalGlobalStrong_recParameter`; `everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)` (`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`).
