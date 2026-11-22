## Content

**The convention of total functions.** In Lean a function of type `ℝ → ℝ` or `ℂ → ℂ` must give a value for **every** input. Where the mathematics is undefined, Mathlib chooses a convenient value, usually 0, called a conventional value (in community slang a junk value). This site ran each line below on the pinned toolchain or found the corresponding lemma in the Mathlib sources:

| Lean | Value | Remark |
|---|---|---|
| `(1 : ℝ) / 0` | \(0\) | `div_zero`; in general \(x/0=0\), \(0^{-1}=0\) |
| `(2 : ℕ) - 3` | \(0\) | subtraction of natural numbers is truncated at 0 |
| `(7 : ℕ) / 2` | \(3\) | division of natural numbers rounds down |
| `Real.sqrt (-1)` | \(0\) | `Real.sqrt_eq_zero'`: \(\sqrt x=0\) for \(x\le0\) |
| `Real.log 0` | \(0\) | `Real.log_zero`; also \(\log(-x)=\log x\) |
| `Complex.Gamma (-3)` | \(0\) | `Complex.Gamma_neg_nat_eq_zero`: the value 0 at the poles \(0,-1,-2,\dots\) |
| `deriv f x` (\(f\) not differentiable at \(x\)) | \(0\) | `deriv_zero_of_not_differentiableAt` |
| `LSeries f s` (series not absolutely convergent) | \(0\) | not the continuation ([[dirichlet-series]]) |
| `analyticOrderAt f z₀` (\(f\) not analytic at \(z_0\)) | \(0\) | \(\infty\) where \(f\) vanishes identically nearby |
| `riemannZeta 1` | \((\gamma-\log4\pi)/2\approx-0.97690\) | `riemannZeta_one`; the conventional value at the pole, non-zero |

**Why.** Total functions keep statements and rewriting simple: one can write \(x/y\) without attaching a proof of \(y\neq0\) every time. The cost moves to the lemmas: wherever the conventional value would make a conclusion wrong, the lemma carries a hypothesis; for example `div_self` needs \(a\neq0\) to give \(a/a=1\) (otherwise \(0/0=0\neq1\)). Conversely, **statements** must carry conditions wherever the conventional value would make them false or empty; when reading a formal statement, the question to ask is exactly whether its extra conditions exclude the cases in which conventional values are reached.

**Where the value of \(\zeta(1)\) comes from.** In Mathlib \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) (for \(s\neq0\)), and the completed zeta function is written \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) with \(\Lambda_0\) entire (`completedRiemannZeta_eq`). At \(s=1\), \(\tfrac1{1-s}=\tfrac10=0\), so \(\Lambda(1)=\Lambda_0(1)-1\); and \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\), so \(\zeta(1)=\Lambda_0(1)-1\). This is the limit of \(\zeta(s)-\tfrac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) as \(s\to1\): with \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\) and \(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\), the limit is \(\gamma-\tfrac{\gamma+\log4\pi}2=\tfrac{\gamma-\log4\pi}2\). It is not the constant term \(\gamma\) of the Laurent expansion ([[mathlib-riemann-zeta]]).

## Intuition

Conventional values are not mathematical content but bookkeeping. They do not make false propositions provable: the kernel still checks rigorous derivations, only the objects of the derivations are functions in Mathlib's sense. The danger is only on the reading side: a statement that reaches a conventional value may not say what the reader thinks. So the boundary cases of every final statement have to be checked.

## Examples

**Checking the five final statements one by one.** The statements are quoted in [reading the Lean statements](#/lean-reading) and on [[mathlib-riemann-hypothesis]].

| Statement | Where a conventional value could be reached | Condition in the statement | Conclusion |
|---|---|---|---|
| (S1) `RiemannHypothesis`, (S1′) | \(\zeta(1)\) | `s ≠ 1` | the conventional value is non-zero (`riemannZeta_one_ne_zero`), so the condition excludes no zero; it insures against the convention |
| (S1), (S1′) | `1 / 2` | `s.re : ℝ` | real division, value \(0.5\); only in \(\mathbb N\) would `1 / 2` be 0 |
| (S2) half-plane non-vanishing | the value of the trivial character at \(s=1\) | `χ ≠ 1 ∨ s ≠ 1` | `LFunction χ` can fail to be differentiable only at \(\chi=1\), \(s=1\) (`differentiableAt_LFunction`), and the condition excludes exactly this point; for \(\chi\neq1\), \(L(1,\chi)\) is the true value, and non-zero |
| (S2)–(S4) | modulus \(N=0\) | `[NeZero N]` | `ZMod 0` is \(\mathbb Z\), and the definition of `LFunction` sums over `ZMod N`, so \(N\ge1\) is required |
| (S3), (S4) critical line | none (`LFunction` is analytic in the strip) | `0 < s.re`, `s.re < 1` | the open strip excludes \(s=1\); it also excludes the genuine zeros of imprimitive characters on \(\operatorname{Re}s=0\) (such as \(L(0,\mathbf 1_3)=0\)), which are not conventional values, but without this condition the statement would be false |

Conclusion: the conditions of all five statements make the conventional values harmless, and the \(s\neq1\) of (S1) is empty in this version of Mathlib ([[statement-conventions]]) {{status:code-review}}.

**Conventional values make lemmas “stronger”.** `riemannZeta_ne_zero_of_one_le_re` says that \(\zeta(s)\neq0\) for \(\operatorname{Re}s\ge1\), without requiring \(s\neq1\); Mathlib's comment explains that this is because the conventional value at \(s=1\) happens to be non-zero. That is a property of the convention, not mathematical content.

## Role in this problem

- **The endgame.** This site's `rh_of_right` reflects a zero with \(\operatorname{Re}s<\tfrac12\) to \(1-s\); the functional equation `riemannZeta_one_sub` requires \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\), because \(\Gamma\) and \(\zeta\) take conventional values at these points. The proof excludes them one by one (\(\zeta(0)=-\tfrac12\neq0\)), and comparator accepted it ([[our-comparator-endgame]]) {{status:certified}}.
- **Elsewhere in the development.** Intermediate definitions of the development may also reach conventional values; Part VI discusses one example, where placeholder values play no role in (LG) ([[junk-values-inert]]) {{status:paper}}.
- **The general rule for reading.** For every division, logarithm, derivative or continuation, first ask what value it takes at the boundary, then check whether the conditions of the statement exclude the boundary ([[statement-faithfulness]]).

## Common pitfalls

- **Conventional values make Mathlib unreliable.** They do not. A conventional value is part of a definition, and all theorems hold rigorously for that definition.
- **\(\zeta(1)=\gamma\).** Mathlib's \(\zeta(1)\) is \((\gamma-\log4\pi)/2\), neither the Laurent constant \(\gamma\) nor \(\infty\).
- **`LSeries` is the \(L\)-function.** `LSeries` is 0 outside its region of convergence; the final statements use the continuations `riemannZeta` and `DirichletCharacter.LFunction`.
- **The condition \(s\neq1\) is redundant and can be dropped.** In this version, dropping it does not change the truth of (S1), but writing it makes the statement independent of the choice of conventional value; if the convention ever became 0, the statement without it would be false.

## Sources

- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/Algebra/GroupWithZero/Basic.lean` (`div_zero`), `Mathlib/Algebra/GroupWithZero/Units/Basic.lean` (`div_self`), `Mathlib/Analysis/SpecialFunctions/Log/Basic.lean` (`Real.log_zero`), `Mathlib/Analysis/Real/Sqrt.lean` (`Real.sqrt_eq_zero'`), `Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean` (`Complex.Gamma_neg_nat_eq_zero`), `Mathlib/Analysis/Calculus/Deriv/Basic.lean` (`deriv_zero_of_not_differentiableAt`), `Mathlib/Analysis/Analytic/Order.lean` (`analyticOrderAt`), `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`completedRiemannZeta_eq`, `riemannZeta_def_of_ne_zero`), `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`), `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`riemannZeta_ne_zero_of_one_le_re`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`differentiableAt_LFunction`).
- This repository: `lean/Challenge/Final.lean` (copy of the five final statements), `lean/Solution/Endgame.lean` (`RHAudit.rh_of_right`); this site's check file `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (2026-11-22).
- Archive: `src/Statements.lean`, `src/Main.lean`.
