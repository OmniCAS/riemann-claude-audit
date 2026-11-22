This chapter reduces the final statements to one statement: no Dirichlet L-function vanishes on \(\operatorname{Re}s>\tfrac12\). The reduction uses only classical facts, and the short proofs are given in full below. Its formal version in Lean passed our comparator check {{status:certified}}; what that shows concerns only the step from the deep statement to the final statements, and the deep statement itself is the subject of [the single deep statement](#/deep-statement).

## What is to be derived

Write

- (ZF): for every primitive character \(\psi\) and \(\operatorname{Re}s>\tfrac12\), \(L(s,\psi)\neq0\) (\(s\neq1\) when \(\psi=1\));
\(- (\mathrm{ZF}\ast)\): for every Dirichlet character \(\chi\), primitive or not, and \(\operatorname{Re}s>\tfrac12\), \(L(s,\chi)\neq0\) unless \(\chi=1\) and \(s=1\).

\((\mathrm{ZF}\ast)\) is literally the third final theorem (S2) {{status:code-review}}. We prove (ZF) \(\Rightarrow (\mathrm{ZF}\ast)\), and \((\mathrm{ZF}\ast) \Rightarrow\) (S1), (S3), (S4).

## Standard facts used

The functional equation \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\tfrac{\pi s}{2})\zeta(s)\) (\(s\notin\{0,-1,-2,\dots\}\), \(s\neq1\)); \(\zeta(0)=-\tfrac12\) and \(\zeta\) does not vanish on \(\operatorname{Re}s\ge1\); \(\Gamma(s)\) and \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) do not vanish on \(\operatorname{Re}s>0\); the character modulo 1 gives \(\zeta\); the Euler-factor relation for induced characters; for primitive \(\chi\) the completed L-function \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) satisfies \(\Lambda(1-s,\chi)=\epsilon(\chi)N^{s-1/2}\Lambda(s,\chi^{-1})\), where \(\gamma_\chi\) is \(\Gamma_{\mathbb R}(s)\) or \(\Gamma_{\mathbb R}(s+1)\); \(\chi^{-1}\) is primitive if and only if \(\chi\) is; \(\lvert\chi(n)\rvert\le1\). All of these are in Mathlib {{status:code-review}}.

## Euler factors and Gamma factors

**Lemma 1.** If \(\operatorname{Re}s>0\), then \(1-\psi(p)p^{-s}\neq0\) for every character \(\psi\) and prime \(p\), since \(\lvert\psi(p)p^{-s}\rvert\le p^{-\operatorname{Re}s}<1\) {{status:certified}}.

**Lemma 2.** If \(\operatorname{Re}s>0\), then \(\gamma_\chi(s)\neq0\): it is \(\Gamma_{\mathbb R}(s)\) or \(\Gamma_{\mathbb R}(s+1)\), and both arguments have positive real part {{status:certified}}.

## From primitive characters to all characters

**Proposition 3.** (ZF) \(\Rightarrow (\mathrm{ZF}\ast)\). Let \(\chi\) have modulus \(N\) and be induced by the primitive character \(\psi\) of conductor \(f\mid N\). If \(\chi\neq1\) then \(\psi\neq1\), so "\(\chi\neq1\) or \(s\neq1\)" implies "\(\psi\neq1\) or \(s\neq1\)". In \(L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\) the first factor is non-zero by (ZF) and the others by Lemma 1 {{status:paper}}.

In the development this step lies inside the deep argument (which delivers \((\mathrm{ZF}\ast)\) directly), outside the scope of our check. The development's (ZF) does not exclude \(s=1\) for \(\psi=1\) but asserts in addition \(\zeta(1)\neq0\) for the conventional value, which is true, so it is equivalent to the statement above {{status:paper}}.

## RH from the right half-plane

**Proposition 4.** If \(\zeta\) does not vanish on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\), then RH holds {{status:certified}}.

*Proof.* Let \(\zeta(s)=0\) with \(s\neq1\) and \(s\) not a trivial zero. If \(\operatorname{Re}s>\tfrac12\) this contradicts the hypothesis; if \(\operatorname{Re}s=\tfrac12\) we are done. Suppose \(\operatorname{Re}s<\tfrac12\). Since \(\zeta(0)=-\tfrac12\), \(s\neq0\). Put \(t=1-s\); then \(\operatorname{Re}t>\tfrac12\), \(t\) is not a non-positive integer, and \(t\neq1\). The functional equation at \(t\) gives

\[0=\zeta(s)=\zeta(1-t)=2(2\pi)^{-t}\,\Gamma(t)\cos\!\Bigl(\frac{\pi t}{2}\Bigr)\zeta(t).\]

\(2(2\pi)^{-t}\neq0\); \(\Gamma(t)\neq0\); \(\zeta(t)\neq0\) by hypothesis. If \(\cos(\pi t/2)=0\) then \(t=2k+1\) and \(s=-2k\) with \(k\in\mathbb Z\): \(k<0\) gives \(\operatorname{Re}s\ge2\), a contradiction; \(k=0\) gives \(s=0\), excluded; \(k\ge1\) gives a trivial zero, excluded too. So the right-hand side is non-zero, a contradiction. ∎

**Corollary.** Applying \((\mathrm{ZF}\ast)\) to \(N=1\) and the trivial character shows that \(\zeta\) does not vanish on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\); Proposition 4 then gives (S1) {{status:certified}}.

## The critical line

**Proposition 5 (primitive characters).** Assume \((\mathrm{ZF}\ast)\). If \(\chi\) is primitive modulo \(N\), \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\), then \(\operatorname{Re}s=\tfrac12\) {{status:certified}}.

*Proof.* \(\operatorname{Re}s>\tfrac12\) contradicts \((\mathrm{ZF}\ast)\). Suppose \(\operatorname{Re}s<\tfrac12\). By Lemma 2, \(\gamma_\chi(s)\neq0\), so \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)=0\). The character \(\chi^{-1}\) is primitive too; the functional equation for \(\chi^{-1}\) at \(s\) makes \(\Lambda(1-s,\chi^{-1})\) a multiple of \(\Lambda(s,\chi)=0\), hence \(L(1-s,\chi^{-1})=0\). But \(\operatorname{Re}(1-s)>\tfrac12\) and \(1-s\neq1\), contradicting \((\mathrm{ZF}\ast)\) for \(\chi^{-1}\). ∎

**Proposition 6 (all characters).** Assume \((\mathrm{ZF}\ast)\). For every Dirichlet character \(\chi\), if \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<1\) then \(\operatorname{Re}s=\tfrac12\) {{status:certified}}.

*Proof.* Let \(\psi\) be the primitive character inducing \(\chi\). As \(s\neq1\), \(0=L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\); the Euler factors are non-zero by Lemma 1, so \(L(s,\psi)=0\), and Proposition 5 applies. ∎

## The check in Lean

We checked this derivation with comparator in the folder `lean/` {{status:certified}}:

- Versions: comparator and lean4export at tag v4.33.0, built with Lean v4.33.1; Mathlib at tag v4.33.1, the same pin as the archive (commits in the sources of this page).
- `Challenge/Endgame.lean` imports only Mathlib and states, in the namespace `RHAudit`, four theorems `endgame_riemannHypothesis`, `endgame_zeta_zeros_on_line`, `endgame_zeros_on_line_all`, `endgame_zeros_on_line_primitive`, each with the explicit hypothesis that no Dirichlet L-function vanishes on the half-plane \(\operatorname{Re}s>\tfrac12\); `Solution/Endgame.lean` proves them with Mathlib only, with proofs adapted from the development's `RhOfRight.lean`, `CritLine.lean` and `ClaimStrip.lean`.
- comparator exits with status 0 and reports that the Lean default kernel accepts the solution; `#print axioms` gives `[propext, Classical.choice, Quot.sound]`.

The fifth final theorem is that hypothesis itself. So this check certifies **only the reduction from the single deep statement to the final statements**; the deep statement itself has only third-party checks, which we have not reproduced {{status:third-party}}. Details of the check are in [our comparator check](#/our-check).

## Sources

- Classical facts: Davenport 2000, Chapter 5 (primitive characters) and Chapter 9 (the functional equation of the L-functions); the functional equations in Mathlib, `riemannZeta_one_sub` (`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`) and `DirichletCharacter.IsPrimitive.completedLFunction_one_sub` (`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`).
- Main-line paper: §2.4 (the window criterion gives non-vanishing of \(\zeta\) and of the L-functions on the half-plane; the endgame itself is not written out there).
- The archive: `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`, `src/Formalism/GammaFactorNonvanishing/CritLine.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`.
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`.
- comparator: <https://github.com/leanprover/comparator>, tag v4.33.0, commit `3927ad38`; lean4export tag v4.33.0, commit `15f6055e`; both built with Lean v4.33.1.
- Mathlib: commit `0df444a360eaa60ab8c11dca51a86af692955474` of the official repository (tag v4.33.1).
