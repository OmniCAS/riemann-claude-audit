## Definition

In the Mathlib version pinned here, \(\zeta\) is the end of a chain of definitions, which read verbatim (modules in the sources):

```lean
def riemannZeta := hurwitzZetaEven 0

noncomputable def hurwitzZetaEven (a : UnitAddCircle) :=
  Function.update (fun s ↦ completedHurwitzZetaEven a s / Gammaℝ s)
  0 (if a = 0 then -1 / 2 else 0)

def completedHurwitzZetaEven (a : UnitAddCircle) (s : ℂ) : ℂ :=
  ((hurwitzEvenFEPair a).Λ (s / 2)) / 2

noncomputable def Gammaℝ (s : ℂ) := π ^ (-s / 2) * Gamma (s / 2)
```

In mathematics:

1. `riemannZeta` is the even Hurwitz zeta function with parameter \(a=0\), of type `ℂ → ℂ`, a total function.
2. For \(s\neq0\), \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\), where \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) and \(\Lambda\) is the [[completed-zeta|completed zeta function]] (Mathlib's `riemannZeta_def_of_ne_zero`).
3. \(\Lambda\) is built from the “functional-equation pair” `hurwitzEvenFEPair 0`: it is the Mellin transform of the Jacobi theta function \(\sum_ne^{-\pi n^2x}\), which after removing the poles at \(s=0,1\) is the entire function \(\Lambda_0\), and \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) holds for **all** \(s\) (`completedRiemannZeta_eq`). This is Riemann's theta-function method ([[riemann-zeta-function]]).
4. At \(s=0\) the quotient \(\Lambda/\Gamma_{\mathbb R}\) is a ratio of conventional values at two “poles”; Mathlib sets the value to \(-\tfrac12\) directly with `Function.update`, the true value \(\zeta(0)=-\tfrac12\) (`riemannZeta_zero`).
5. At \(s=1\), \(\tfrac1{1-s}\) takes the conventional value \(0\) and \(\Gamma_{\mathbb R}(1)=1\), so \(\zeta(1)=\Lambda_0(1)-1=(\gamma-\log4\pi)/2\) (`riemannZeta_one`), which is non-zero (`riemannZeta_one_ne_zero`).

## Intuition

Mathlib does not first define the series \(\sum n^{-s}\) and then continue it; it defines the continuation directly: the Mellin transform of the theta function gives the meromorphic function on the whole plane and the functional equation at once, and then it is **proved** that this equals the series on \(\operatorname{Re}s>1\). So the functional equation is almost part of the definition, and the uniqueness of continuation guarantees that this is the textbook \(\zeta\) ([[analytic-continuation]]). The price is two special points: the value at \(s=0\) has to be specified by hand, and the value at \(s=1\) is decided by the convention \(x/0=0\) ([[mathlib-junk-values]]).

How does one confirm that this is the textbook \(\zeta\)? Three facts suffice: it equals the series on \(\operatorname{Re}s>1\) (`zeta_eq_tsum_one_div_nat_cpow`); it is analytic on the connected open set \(\mathbb C\setminus\{1\}\) (`analyticOn_riemannZeta`); and by the [[identity-theorem-isolated-zeros|identity theorem]] there is only one function on \(s\neq1\) with these two properties. So every value at \(s\neq1\) is determined uniquely by the series, independently of the construction Mathlib chose, and only the single point \(s=1\) is a convention. This is all one needs to know to review a statement that uses only `riemannZeta`.

## Examples

**The conventional value at \(s=1\).** \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\), since \(\tfrac{d}{ds}\log\Gamma_{\mathbb R}(s)\big|_{s=1}=-\tfrac12\log\pi+\tfrac12\psi(\tfrac12)=-\tfrac12(\gamma+\log4\pi)\) (with \(\psi(\tfrac12)=-\gamma-2\log2\)). Hence
\[
\lim_{s\to1}\Bigl(\zeta(s)-\frac1{(s-1)\Gamma_{\mathbb R}(s)}\Bigr)=\gamma-\frac{\gamma+\log4\pi}2=\frac{\gamma-\log4\pi}2=\frac{0.57722-2.53102}2\approx-0.97690 ,
\]
which is Mathlib's \(\zeta(1)\). It differs from the Laurent constant \(\gamma\approx0.57722\) because Mathlib subtracts \(\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\) rather than \(\tfrac1{s-1}\).

**Why \(s=0\) is assigned by hand.** Without `Function.update`, the general formula would give \(\Lambda(0)/\Gamma_{\mathbb R}(0)\) at \(s=0\): the numerator is \(\Lambda_0(0)-\tfrac10-1=\Lambda_0(0)-1\), the denominator \(\pi^0\,\Gamma(0)=0\) (\(\Gamma\) takes the conventional value 0 at its poles), and the quotient is \(0\) by convention. Then \(\zeta(0)=0\), \(0\) would be a “zero”, and (S1) would be false because \(\operatorname{Re}0\neq\tfrac12\). Mathlib changes the value at this point to the true value \(-\tfrac12\) and so avoids the problem.

**Definitional equality.** This site checked on the pinned toolchain that `example : riemannZeta = HurwitzZeta.hurwitzZetaEven 0 := rfl` is accepted; Mathlib itself has `HurwitzZeta.hurwitzZetaEven_zero : hurwitzZetaEven 0 = riemannZeta := rfl`.

**The lemmas in common use.** The series on \(\operatorname{Re}s>1\), `zeta_eq_tsum_one_div_nat_cpow`; differentiability at \(s\neq1\), `differentiableAt_riemannZeta`; the functional equation `riemannZeta_one_sub`; the Euler product `riemannZeta_eulerProduct_tprod`; the trivial zeros `riemannZeta_neg_two_mul_nat_add_one`; non-vanishing on \(\operatorname{Re}s\ge1\), `riemannZeta_ne_zero_of_one_le_re`. Their mathematical content is explained on [[riemann-zeta-function]] {{status:mathlib}}.

## Role in this problem

- **The \(\zeta\) of (S1).** Mathlib's `RiemannHypothesis` uses exactly `riemannZeta` ([[mathlib-riemann-hypothesis]]); the type of the development's (S1) is this constant, and the name is not shadowed ([[final-statement-rh]], [[statement-resolution-check]]) {{status:code-review}}. Since \(\zeta(1)\neq0\), the condition \(s\neq1\) in (S1) excludes no zero ([[statement-conventions]]) {{status:code-review}}.
- **The endgame.** This site's `endgame_riemannHypothesis` specialises the half-plane hypothesis to \(\zeta\) with `LFunction_modOne_eq` (the \(L\)-function modulo 1 is `riemannZeta`), and `rh_of_right` reflects to the left half-plane with `riemannZeta_one_sub` and `riemannZeta_zero`; comparator accepted this deduction ([[our-comparator-endgame]]) {{status:certified}}.
- **The analytic framework.** Part I's \(G\) is written in the archive directly with Mathlib's von Mangoldt function and Euler's constant (`Formalism.Gz`), and \(\zeta\) itself enters the character families as the `DirichletCharacter.LFunction` modulo 1 {{status:code-review}}.

## Common pitfalls

- **`riemannZeta` is the series.** The series is `LSeries 1`, which is 0 on \(\operatorname{Re}s\le1\); `riemannZeta` is the continuation, and the two agree only on \(\operatorname{Re}s>1\).
- **\(\zeta(1)\) is \(\gamma\) or infinite.** Neither; see the example above.
- **\(\zeta(0)\) is a conventional value too.** It is not: \(-\tfrac12\) is the true value; Mathlib only has to write it in by hand, because the general formula degenerates at \(s=0\).
- **The functional equation holds without conditions.** `riemannZeta_one_sub` requires \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\); at these points \(\Gamma\) or \(\zeta\) takes a conventional value and the identity may fail.

## Sources

- Mathlib (the version pinned here: commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `completedRiemannZeta`, `completedRiemannZeta_eq`, `riemannZeta_def_of_ne_zero`, `riemannZeta_zero`, `differentiableAt_riemannZeta`, `HurwitzZeta.hurwitzZetaEven_zero`, `zeta_eq_tsum_one_div_nat_cpow`, `riemannZeta_one_sub`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (`HurwitzZeta.hurwitzZetaEven`, `HurwitzZeta.completedHurwitzZetaEven`, `HurwitzZeta.hurwitzEvenFEPair`); `Mathlib/NumberTheory/LSeries/AbstractFuncEq.lean` (`WeakFEPair.Λ`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Complex.Gammaℝ`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`); `Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean` (`riemannZeta_eulerProduct_tprod`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`riemannZeta_ne_zero_of_one_le_re`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.endgame_riemannHypothesis`, `RHAudit.rh_of_right`); this site's check file `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (2026-11-22).
- Archive: `src/Main.lean`, `src/Formalism/StatementOC.lean` (`Formalism.Gz`).
