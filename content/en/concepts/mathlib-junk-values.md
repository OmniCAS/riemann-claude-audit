## Content

In Lean, a function of type `ℝ → ℝ` or `ℂ → ℂ` must give a value for every input. Where the mathematics is undefined, Mathlib picks a convenient value, usually \(0\), called a conventional value (in the community's slang, a junk value). Each row of the table corresponds to a lemma or definition of Mathlib, named in the sources.

| Lean | Value | Remark |
|---|---|---|
| `(1 : ℝ) / 0` | \(0\) | `div_zero`; in general \(x/0=0\) and \(0^{-1}=0\) |
| `(2 : ℕ) - 3` | \(0\) | subtraction of natural numbers is truncated at \(0\) |
| `(7 : ℕ) / 2` | \(3\) | division of natural numbers rounds down |
| `Real.sqrt (-1)` | \(0\) | `Real.sqrt_eq_zero'`: \(\sqrt x=0\) for \(x\le0\) |
| `Real.log 0` | \(0\) | `Real.log_zero`; also \(\log(-x)=\log x\) |
| `Complex.Gamma (-3)` | \(0\) | `Complex.Gamma_neg_nat_eq_zero`: \(0\) at the poles \(0,-1,-2,\dots\) |
| `deriv f x` (\(f\) not differentiable at \(x\)) | \(0\) | `deriv_zero_of_not_differentiableAt` |
| `LSeries f s` (series not absolutely convergent) | \(0\) | not a continuation ([[dirichlet-series]]) |
| `riemannZeta 1` | \((\gamma-\log4\pi)/2\approx-0.97690\) | `riemannZeta_one`; the conventional value at the pole, non-zero |

Total functions make statements and rewriting simple: one may write \(x/y\) without attaching a proof of \(y\neq0\) each time. The cost moves to the lemmas: wherever a conventional value would make the conclusion wrong, the lemma carries a hypothesis; for example `div_self` needs \(a\neq0\) to give \(a/a=1\) (otherwise \(0/0=0\neq1\)). Conversely, a statement must carry conditions wherever a conventional value would make it false or empty. The question to ask when reading a formal statement is exactly whether its extra conditions exclude the cases where conventional values are touched.

Conventional values are not mathematical content but bookkeeping. They do not make false propositions provable: the kernel still checks rigorous derivations, only the objects are functions in Mathlib's sense. The danger lies on the reader's side: a statement that touches a conventional value may not say what the reader thinks it says.

### Where the value of \(\zeta(1)\) comes from

In Mathlib, \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) (\(s\neq0\)), and the completed zeta function is written \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) with \(\Lambda_0\) entire. At \(s=1\), \(\tfrac1{1-s}=\tfrac10=0\), so \(\Lambda(1)=\Lambda_0(1)-1\); and \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\), so \(\zeta(1)=\Lambda_0(1)-1\). This is the limit of \(\zeta(s)-\tfrac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) as \(s\to1\): from
\[
\frac1{\Gamma_{\mathbb R}(s)}=1+\frac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr),\qquad \zeta(s)=\frac1{s-1}+\gamma+O(s-1),
\]
the limit is \(\gamma-\tfrac{\gamma+\log4\pi}2=\tfrac{\gamma-\log4\pi}2\). It is not the constant term \(\gamma\) of the Laurent expansion, nor \(\infty\) ([[mathlib-riemann-zeta]]).

## Example

Conventional values can make a lemma "stronger". `riemannZeta_ne_zero_of_one_le_re` says that \(\zeta(s)\neq0\) for \(\operatorname{Re}s\ge1\), without requiring \(s\neq1\); Mathlib's comment explains that this is because the conventional value at \(s=1\) happens to be non-zero. That is a property of the convention, not mathematical content.

Conversely, conventional values can make an innocent-looking statement false. Replace `riemannZeta` in (S1) by the series `LSeries 1`: by convention it is \(0\) on \(\operatorname{Re}s\le1\), so \(s=0.7\) satisfies "\(\sum n^{-s}=0\)" while \(\operatorname{Re}s\neq\tfrac12\), and the statement is false. The final statements use the continuations `riemannZeta` and `DirichletCharacter.LFunction`, not `LSeries`.

## Role in this problem

The four final statements explained here touch conventional values only at two places, both at \(s=1\), and their conditions make these irrelevant; the check statement by statement is in [[statement-conventions]]. Inside the proof, where `New/Main.lean` and `Lib/Analytic/ZeroSymmetry.lean` reflect zeros by the functional equation, they exclude one by one the poles of \(\Gamma_{\mathbb R}\) (where Mathlib gives it the value \(0\)) and \(s=0,1\) ([[endgame-reduction]]). The general rule of reading: at every division, logarithm, derivative or continuation, first ask what value it takes on the boundary, then whether the conditions of the statement exclude the boundary ([[statement-faithfulness]]).

## Sources

- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/Algebra/GroupWithZero/Basic.lean` (`div_zero`), `Mathlib/Algebra/GroupWithZero/Units/Basic.lean` (`div_self`), `Mathlib/Analysis/SpecialFunctions/Log/Basic.lean` (`Real.log_zero`), `Mathlib/Analysis/Real/Sqrt.lean` (`Real.sqrt_eq_zero'`), `Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean` (`Complex.Gamma_neg_nat_eq_zero`), `Mathlib/Analysis/Calculus/Deriv/Basic.lean` (`deriv_zero_of_not_differentiableAt`), `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`completedRiemannZeta_eq`, `riemannZeta_def_of_ne_zero`), `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`), `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`riemannZeta_ne_zero_of_one_le_re` and its comment).
- Lean, at commit `72fead10`: `Statements.lean`, `New/Main.lean`, `Lib/Analytic/ZeroSymmetry.lean`.
