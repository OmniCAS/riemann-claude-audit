The whole route has a single statement to prove: no L-function of a primitive Dirichlet character vanishes on \(\operatorname{Re}s>\tfrac12\). This chapter shows how the final statements, which are forms of the Riemann Hypothesis and of the Generalized Riemann Hypothesis for Dirichlet L-functions, follow from it. Only classical properties of the functional equations, the Euler products and the \(\Gamma\) function are used, the proofs are short, and they are given in full below; details and examples are on the pages of this chapter. The Lean version of the part from (ZF*) to the final statements passed a comparator check; the step from (ZF) to (ZF*) is not part of that check. The check does not touch the deep statement itself, whose origin is described in [the single deep statement](#/deep-statement).

## What is to be derived

(ZF) is the statement: for every primitive character \(\psi\) and \(\operatorname{Re}s>\tfrac12\), \(L(s,\psi)\neq0\), with \(s=1\) excluded when \(\psi\) is the trivial character modulo \(1\). (ZF*) is the same statement for all Dirichlet characters \(\chi\), primitive or not, with the case "\(\chi\) principal and \(s=1\)" excluded ([[endgame-reduction]]).

There are four final statements: (S1) the Riemann Hypothesis, that the zeros of \(\zeta\) other than the trivial zeros and \(s=1\) lie on \(\operatorname{Re}s=\tfrac12\); (S2) is (ZF*); (S3) for every character, the zeros of \(L(s,\chi)\) in \(0<\operatorname{Re}s<1\) lie on \(\operatorname{Re}s=\tfrac12\); (S4) the same as (S3) for primitive characters. The five final theorems of the Lean code are these four, with (S1) written twice ([[endgame-reduction]]). This chapter proves (ZF) \(\Rightarrow\) (ZF*) and (ZF*) \(\Rightarrow\) (S1), (S3), (S4).

## Standard facts used

The deduction uses only ten classical facts, all of them in Mathlib, numbered (M1)–(M10) and listed in [[endgame-reduction]]: the asymmetric functional equation of \(\zeta\), \(\zeta(0)=-\tfrac12\), the absence of zeros of \(\zeta\) on \(\operatorname{Re}s\ge1\), the non-vanishing of \(\Gamma\) and of \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) on \(\operatorname{Re}s>0\), the zeros of the cosine, the fact that the character modulo \(1\) gives \(\zeta\), the Euler-factor relation for induced characters, the functional equation of the completed L-function \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) of a primitive character,
\[
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),\qquad\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a),
\]
the fact that \(\bar\chi\) is primitive when \(\chi\) is, and \(|\chi(n)|\le1\). The deduction uses none of the route's own definitions.

## Euler factors and Gamma factors

Lemma 1. If \(\operatorname{Re}s>0\), then \(1-\psi(p)p^{-s}\neq0\) for every character \(\psi\) and every prime \(p\), since \(|\psi(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\).

Lemma 2. If \(\operatorname{Re}s>0\), then \(\gamma_\chi(s)\) is finite and non-zero: \(\Gamma\) has no zeros and its poles are at the non-positive integers, while \(\operatorname{Re}\tfrac{s+\mathfrak a}2>0\).

## From primitive characters to all characters

Let \(\chi\) be a character modulo \(N\) induced by the primitive character \(\chi^*\). Comparing Euler products, \(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\). The character \(\chi\) is principal exactly when \(\chi^*\) is the trivial character modulo \(1\), so the pairs \((\chi,s)\) allowed in (ZF*) correspond to pairs \((\chi^*,s)\) allowed in (ZF); the first factor is non-zero by (ZF) and the others by Lemma 1. Hence (ZF) implies (ZF*); the converse is clear. In the Lean code this step lies inside the deep argument. The proof and an example modulo \(12\) are in [[endgame-reduction]].

## RH from the right half-plane

Suppose that \(\zeta\) does not vanish on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\), and let \(\zeta(s)=0\) with \(s\neq1\), \(s\) not a trivial zero and \(\operatorname{Re}s<\tfrac12\). Since \(\zeta(0)=-\tfrac12\), \(s\neq0\). The functional equation at \(t=1-s\) gives
\[
0=\zeta(s)=2(2\pi)^{-t}\,\Gamma(t)\cos\Bigl(\frac{\pi t}2\Bigr)\zeta(t).
\]
Since \(\operatorname{Re}t>\tfrac12\) and \(t\neq1\), neither \(\Gamma(t)\) nor \(\zeta(t)\) vanishes, so \(\cos(\pi t/2)=0\) and \(s=-2k\); the cases \(k<0\), \(k=0\) and \(k>0\) contradict \(\operatorname{Re}s<\tfrac12\), \(s\neq0\) and the exclusion of trivial zeros. Hence \(\operatorname{Re}s=\tfrac12\). Applying (ZF*) to the character modulo \(1\) gives (S1). Another proof, through the completed \(\Lambda=\Gamma_{\mathbb R}\zeta\), and numerical examples at \(s=-2\) and \(s=0\) are in [[endgame-reduction]].

## The critical line

Assume (ZF*), let \(\chi\) be primitive, \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<\tfrac12\). By Lemma 2, \(\Lambda(s,\chi)=0\); the functional equation for \(\bar\chi\) gives \(\Lambda(1-s,\bar\chi)=0\), and Lemma 2 again gives \(L(1-s,\bar\chi)=0\), while \(\operatorname{Re}(1-s)>\tfrac12\), contradicting (ZF*). The case \(\operatorname{Re}s>\tfrac12\) contradicts (ZF*) directly. This is (S4). For a general \(\chi\), by Lemma 1 a zero in the open strip is a zero of \(L(s,\chi^*)\), which gives (S3). The full proof and examples are in [[endgame-reduction]].

## The check in Lean

A challenge file imports only Mathlib and states four theorems with (ZF*) as an explicit hypothesis, whose conclusions are the two forms of (S1), (S3) and (S4); a solution file proves them with Mathlib only. comparator confirmed that the statements on both sides are identical, that the Lean kernel accepts the proofs, and that the proofs use only the three standard axioms; a further file confirmed that, with (ZF*) as hypothesis, the four theorems give exactly the five final statements of the Lean code. So the check certifies only the deduction from (ZF*) to the final statements; it holds equally whether (ZF*) is true or false. (ZF*) itself has only third-party machine checks. What the check shows and what it does not show is discussed in [[endgame-reduction]]; the files and how to rerun them are in [our comparator check](#/our-check).

## Sources

- Davenport 2000; Montgomery–Vaughan 2007 (primitive characters, Euler products and the functional equation of L-functions); Titchmarsh 1986 (the functional equation of \(\zeta\)).
- paper-jaswal-zenodo §2.1 (Lemma 2.1), §2.2 (Lemma 2.2); paper-adriazola-route §2.4.
- The archive: `src/Main.lean`, `src/Statements.lean`, `src/Supplements/Kernels/MainTheorems.lean`, `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`, `src/Formalism/GammaFactorNonvanishing/CritLine.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`.
- The functional equations in Mathlib: `riemannZeta_one_sub` (`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`) and `DirichletCharacter.IsPrimitive.completedLFunction_one_sub` (`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`).
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`, run on 2026-11-22.
- comparator: <https://github.com/leanprover/comparator>, tag v4.33.0, commit 3927ad38; lean4export tag v4.33.0, commit 15f6055e; both built with Lean v4.33.1.
- Mathlib: commit 0df444a360eaa60ab8c11dca51a86af692955474 of the official repository (tag v4.33.1).
