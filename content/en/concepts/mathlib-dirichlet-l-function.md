## Definition

At the pinned Mathlib commit, Dirichlet \(L\)-functions are given by three layers of definitions (verbatim; modules in the sources):

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R

noncomputable def LFunction (Φ : ZMod N → ℂ) (s : ℂ) : ℂ :=
  N ^ (-s) * ∑ j : ZMod N, Φ j * hurwitzZeta (toAddCircle j) s

noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

The second is `ZMod.LFunction` and the third `DirichletCharacter.LFunction`, both under `variable {N : ℕ} [NeZero N]`. As mathematics:

1. A Dirichlet character modulo \(N\) is a multiplicative character of \(\mathbb Z/N\mathbb Z\) with values in \(\mathbb C\), zero on non-units ([[dirichlet-character]]).
2. For any periodic function \(\Phi\colon\mathbb Z/N\mathbb Z\to\mathbb C\),
\[
L(\Phi,s)=N^{-s}\sum_{j\bmod N}\Phi(j)\,\zeta\bigl(s,\tfrac jN\bigr),
\]
where \(\zeta(s,a)\) is Mathlib's [[hurwitz-zeta|Hurwitz zeta function]] and `toAddCircle j` is the image of \(j/N\) in \(\mathbb R/\mathbb Z\). On \(\operatorname{Re}s>1\), grouping the terms with \(n\equiv j\) gives \(\sum_n\Phi(n)n^{-s}\), so the right side is the continuation of this series.
3. `DirichletCharacter.LFunction χ` is the case \(\Phi=\chi\). It is defined for every \(N\ge1\) and every character, without requiring primitivity, and without restoring the Euler factors that an imprimitive character lacks.

Mathlib proves that it equals the series `LSeries (χ ·) s` on \(\operatorname{Re}s>1\); that modulo \(1\) it equals `riemannZeta`; and that the principal character satisfies \(L(s,\mathbf 1_N)=\prod_{p\mid N}(1-p^{-s})\,\zeta(s)\), stated only for \(s\neq1\). Differentiability, change of level, the completed \(L\)-function and the functional equation are in [[mathlib-dirichlet-continuation]].

Mathlib reduces \(L\)-functions to finite linear combinations of Hurwitz zeta functions: grouping \(n\) by residue class modulo \(N\), each group is a shifted zeta function. Continuation, functional equation and special values are then inherited from the Hurwitz zeta function, and the character is only a coefficient. Since the definition works for any periodic function, imprimitive characters have \(L\)-functions as well: the continuation of the series modulo \(N\), with some Euler factors fewer than the \(L\)-function of the primitive character ([[l-function-imprimitive-factors]]). Note that `LFunction` differs from `LSeries`: the latter is \(0\) by convention on \(\operatorname{Re}s\le1\), where the series does not converge, and the two agree only on \(\operatorname{Re}s>1\).

## Example

The non-principal character \(\chi_4\) modulo \(4\): \(\chi_4(1)=1\), \(\chi_4(3)=-1\), \(\chi_4(0)=\chi_4(2)=0\). The definition gives
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
At \(s=2\): \(\zeta(2,\tfrac14)=17.19733\) and \(\zeta(2,\tfrac34)=2.54188\); their difference divided by \(16\) is \(0.915966\), Catalan's constant \(1-\tfrac19+\tfrac1{25}-\cdots\). At \(s=1\): both Hurwitz zeta functions have poles, but the difference is finite; \(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) gives \(L(1,\chi_4)=\tfrac14\bigl(\psi(\tfrac34)-\psi(\tfrac14)\bigr)=\tfrac\pi4\), the Leibniz series \(1-\tfrac13+\tfrac15-\cdots\). Since `LFunction χ₄` is differentiable at \(s=1\), its value there is this limit, not a conventional value.

Why `[NeZero N]` is needed: `ZMod 0` is \(\mathbb Z\) ([[dependent-type-theory]]), over all of whose elements a sum makes no sense; Mathlib gives a `Fintype` instance for `ZMod N` only under `NeZero N`. So the type of `LFunction` itself requires \(N\ge1\), and the `∀ (N : ℕ) [NeZero N]` of the final statements is not a superfluous restriction but the condition that lets the statements be written at all. `DirichletCharacter ℂ 0` exists as a type (multiplicative characters of \(\mathbb Z\)), but `LFunction` is not defined for it.

## Role in this problem

(S2)–(S4) in `Statements.lean` all use `DirichletCharacter.LFunction` and quantify over every \(N\ge1\) and every character modulo \(N\): the principal character included (so (S2) contains the half-plane non-vanishing of \(\zeta\)), and imprimitive characters too (whose zeros in the open strip are those of the primitive characters inducing them, [[final-statement-critical-line-all]]). In the proof, `New.grh` in `New/Reduction/OneSidedBound.lean` lifts a character modulo \(q\) to modulus \(18480q\) by the change-of-level formula ([[final-statement-nonvanishing]]), and `Lib/Analytic/ZeroSymmetry.lean` obtains the symmetry of zeros from the completed \(L\)-function and the functional equation of primitive characters ([[endgame-reduction]]).

## Sources

- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`); `Mathlib/NumberTheory/LSeries/ZMod.lean` (`ZMod.LFunction`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_eq_LSeries`, `LFunction_modOne_eq`, `LFunctionTrivChar_eq_mul_riemannZeta`); `Mathlib/NumberTheory/LSeries/HurwitzZeta.lean` (`HurwitzZeta.hurwitzZeta`); `Mathlib/Data/ZMod/Defs.lean` (`ZMod`, `ZMod.fintype`).
- Lean, at commit `72fead10`: `Statements.lean`; `New/Reduction/OneSidedBound.lean` (`New.grh`); `Lib/Analytic/ZeroSymmetry.lean`.
- Apostol 1976 (T. M. Apostol, *Introduction to Analytic Number Theory*, Springer): representation and continuation of \(L\)-functions by Hurwitz zeta functions. Numbers computed in double precision.
