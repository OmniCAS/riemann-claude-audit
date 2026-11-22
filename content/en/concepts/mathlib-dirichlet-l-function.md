## Definition

In the Mathlib version pinned here, Dirichlet \(L\)-functions are given by three layers of definitions (verbatim; modules in the sources):

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R

noncomputable def LFunction (Φ : ZMod N → ℂ) (s : ℂ) : ℂ :=
  N ^ (-s) * ∑ j : ZMod N, Φ j * hurwitzZeta (toAddCircle j) s

noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

The second is `ZMod.LFunction`, the third `DirichletCharacter.LFunction`; both sit under `variable {N : ℕ} [NeZero N]`. In mathematics:

1. A Dirichlet character modulo \(N\) is a multiplicative character of \(\mathbb Z/N\mathbb Z\) with values in \(\mathbb C\), equal to 0 on non-units ([[dirichlet-character]]).
2. For any periodic function \(\Phi\colon\mathbb Z/N\mathbb Z\to\mathbb C\),
\[
L(\Phi,s)=N^{-s}\sum_{j\bmod N}\Phi(j)\,\zeta\bigl(s,\tfrac jN\bigr),
\]
where \(\zeta(s,a)\) is Mathlib's [[hurwitz-zeta|Hurwitz zeta function]] and `toAddCircle j` is the image of \(j/N\) in \(\mathbb R/\mathbb Z\). On \(\operatorname{Re}s>1\), grouping the terms with \(n\equiv j\) gives \(\sum_n\Phi(n)n^{-s}\), so the right side is the continuation of this series.
3. `DirichletCharacter.LFunction χ` is the case \(\Phi=\chi\). It is defined for **every** \(N\ge1\) and **every** character, without requiring primitivity and without restoring the Euler factors that an imprimitive character lacks; its docstring calls it “the unique meromorphic function which agrees with \(\sum\chi(n)n^{-s}\) wherever the latter is convergent”.

**Basic properties** (all in Mathlib) {{status:mathlib}}: on \(\operatorname{Re}s>1\) it equals the series `LSeries (χ ·) s` (`LFunction_eq_LSeries`); it is differentiable everywhere except, for the trivial character, at \(s=1\) (`differentiableAt_LFunction`), and entire for non-trivial characters (`differentiable_LFunction`); modulo 1 it equals `riemannZeta` (`LFunction_modOne_eq`); the trivial character satisfies \(L(s,\mathbf 1_N)=\prod_{p\mid N}(1-p^{-s})\,\zeta(s)\), stated only for \(s\neq1\) (`LFunctionTrivChar_eq_mul_riemannZeta`). The functional equation, completed \(L\)-functions and non-vanishing on \(\operatorname{Re}s\ge1\) are on [[mathlib-dirichlet-continuation]].

## Intuition

Mathlib reduces \(L\)-functions to finite linear combinations of Hurwitz zeta functions: grouping \(n\) by residue class modulo \(N\), each group is a shifted zeta function. Continuation, functional equation and special values are then inherited from the Hurwitz zeta function, and “the character” is just the coefficients. Since the definition works for any periodic function, imprimitive characters have \(L\)-functions as well: the continuation of their series modulo \(N\), which lacks some Euler factors compared with the \(L\)-function of the primitive character ([[l-function-imprimitive-factors]]).

## Examples

**The non-trivial character modulo 4.** \(\chi_4(1)=1\), \(\chi_4(3)=-1\), \(\chi_4(0)=\chi_4(2)=0\). The definition gives
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
At \(s=2\): \(\zeta(2,\tfrac14)=17.19733\), \(\zeta(2,\tfrac34)=2.54188\), and the difference divided by 16 is \(0.915966\), which is Catalan's constant \(1-\tfrac19+\tfrac1{25}-\cdots\). At \(s=1\) both Hurwitz zeta functions have poles, but the difference is finite: \(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) gives \(L(1,\chi_4)=\tfrac14\bigl(\psi(\tfrac34)-\psi(\tfrac14)\bigr)=\tfrac\pi4\), the Leibniz series \(1-\tfrac13+\tfrac15-\cdots\). Since `LFunction χ₄` is differentiable at \(s=1\), its value at \(1\) is this limit, not a conventional value.

**Why `[NeZero N]` is needed.** `ZMod 0` is \(\mathbb Z\) ([[dependent-type-theory]]), and a sum over all its elements makes no sense; Mathlib provides the `Fintype` instance of `ZMod N` only under `NeZero N`. So the type of `LFunction` itself requires \(N\ge1\), and the `∀ (N : ℕ) [NeZero N]` of the final statements is not a superfluous restriction but the condition that lets the statements be written at all.

**The trivial character at \(s=1\).** For \(\chi=\mathbf 1_N\), \(s=1\) is a pole and `LFunction` takes a conventional value there; Mathlib states the product relation only for \(s\neq1\), so this value is not determined by \(\zeta(1)\). The final statements exclude this point with `χ ≠ 1 ∨ s ≠ 1` ([[mathlib-junk-values]]).

## Role in this problem

- **The objects of (S2)–(S4).** The last three final statements all use `DirichletCharacter.LFunction` and quantify over all \(N\ge1\) and all characters modulo \(N\): including the trivial character (so (S2) contains the half-plane non-vanishing of \(\zeta\)) and imprimitive characters (whose zeros in the critical strip are those of the primitive characters inducing them) {{status:code-review}}. The mathematical meaning and the discussion of Euler factors are on [[dirichlet-l-function]], [[final-statement-nonvanishing]] and [[final-statement-critical-line-all]].
- **The properties the endgame uses.** This site's endgame proof returns to \(\zeta\) with `LFunction_modOne_eq`, moves a zero in the strip to the primitive character with `LFunction_changeLevel`, and reflects with the functional equation of primitive characters; comparator accepted this deduction ([[our-comparator-endgame]], [[standard-facts-m1-m10]]) {{status:certified}}.
- **The deep statement.** The development's deep statement is the half-plane non-vanishing of exactly this function: for all \(N\ge1\), all \(\chi\) and \(\operatorname{Re}s>\tfrac12\), if \(\chi\neq1\) or \(s\neq1\), then `LFunction χ s ≠ 0` ([[deep-statement-every-character]]); that it holds in the kernel rests on third-party reports only {{status:third-party}}.

## Common pitfalls

- **`LFunction` is the primitive \(L\)-function.** For imprimitive characters it is not: it lacks the Euler factors at primes dividing \(N\) but not the conductor, and so has extra zeros on the imaginary axis.
- **`LFunction` and `LSeries` are the same.** `LSeries` is 0 on \(\operatorname{Re}s\le1\); the two agree only on \(\operatorname{Re}s>1\).
- **Non-trivial characters also take a conventional value at \(s=1\).** No: for a non-trivial character `LFunction` is entire, \(L(1,\chi)\) is the true value, and it is non-zero (`LFunction_apply_one_ne_zero`).
- **The modulus may be \(N=0\).** `DirichletCharacter ℂ 0` exists as a type (multiplicative characters of \(\mathbb Z\)), but `LFunction` is not defined for it.

## Sources

- Mathlib (the version pinned here: commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`); `Mathlib/NumberTheory/LSeries/ZMod.lean` (`ZMod.LFunction`, `ZMod.differentiableAt_LFunction`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_eq_LSeries`, `differentiableAt_LFunction`, `differentiable_LFunction`, `LFunction_modOne_eq`, `LFunctionTrivChar_eq_mul_riemannZeta`, `LFunction_changeLevel`); `Mathlib/NumberTheory/LSeries/HurwitzZeta.lean` (`HurwitzZeta.hurwitzZeta`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_apply_one_ne_zero`); `Mathlib/Data/ZMod/Defs.lean` (`ZMod`, `ZMod.fintype`).
- Apostol 1976 (T. M. Apostol, *Introduction to Analytic Number Theory*, Springer): expressing and continuing \(L\)-functions by Hurwitz zeta functions.
- This repository: `lean/Challenge/Final.lean`, `lean/Solution/Endgame.lean`; numerical check `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/lchi4.py` (mpmath 1.3.0).
- Archive: `src/Statements.lean`.
