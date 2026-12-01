## Definition

At the pinned Mathlib commit, \(\zeta\) is the end of a chain of definitions. They read verbatim (modules in the sources):

```lean
def riemannZeta := hurwitzZetaEven 0

noncomputable def hurwitzZetaEven (a : UnitAddCircle) :=
  Function.update (fun s ↦ completedHurwitzZetaEven a s / Gammaℝ s)
  0 (if a = 0 then -1 / 2 else 0)

def completedHurwitzZetaEven (a : UnitAddCircle) (s : ℂ) : ℂ :=
  ((hurwitzEvenFEPair a).Λ (s / 2)) / 2

noncomputable def Gammaℝ (s : ℂ) := π ^ (-s / 2) * Gamma (s / 2)
```

As mathematics:

1. `riemannZeta` is the even Hurwitz zeta function with parameter \(a=0\), of type `ℂ → ℂ`, a total function.
2. For \(s\neq0\), \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\), where \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) and \(\Lambda\) is the [[completed-zeta|completed zeta function]].
3. \(\Lambda\) is built from the "functional-equation pair" `hurwitzEvenFEPair 0`: it is the Mellin transform of the Jacobi theta function \(\sum_ne^{-\pi n^2x}\); with the poles at \(s=0,1\) removed it is an entire function \(\Lambda_0\), and \(\Lambda(s)=\Lambda_0(s)-\tfrac1s-\tfrac1{1-s}\) holds for every \(s\). This is Riemann's theta-function method ([[riemann-zeta-function]]).
4. At \(s=0\) the quotient \(\Lambda/\Gamma_{\mathbb R}\) is a ratio of two conventional values, and Mathlib sets the value directly to \(-\tfrac12\) with `Function.update`, the true value \(\zeta(0)=-\tfrac12\).
5. At \(s=1\), \(\tfrac1{1-s}\) takes the conventional value \(0\) and \(\Gamma_{\mathbb R}(1)=1\), so \(\zeta(1)=\Lambda_0(1)-1=(\gamma-\log4\pi)/2\), which is non-zero ([[mathlib-junk-values]]).

Mathlib does not define the series \(\sum n^{-s}\) first and continue it afterwards; it defines the continuation directly: the Mellin transform of the theta function gives at once a meromorphic function on the whole plane and its functional equation, and it is then proved to equal the series on \(\operatorname{Re}s>1\). Three facts suffice to recognise it as the textbook \(\zeta\): it equals the series on \(\operatorname{Re}s>1\); it is analytic on the connected open set \(\mathbb C\setminus\{1\}\); and by the [[identity-theorem-isolated-zeros|identity theorem]] only one function has these two properties. So every value at \(s\neq1\) is determined by the series, independently of the construction Mathlib chose, and only the point \(s=1\) is a convention.

## Example

First the conventional value at \(s=1\). From \(\tfrac{d}{ds}\log\Gamma_{\mathbb R}(s)\big|_{s=1}=-\tfrac12\log\pi+\tfrac12\psi(\tfrac12)=-\tfrac12(\gamma+\log4\pi)\) (with \(\psi(\tfrac12)=-\gamma-2\log2\)), \(\tfrac1{\Gamma_{\mathbb R}(s)}=1+\tfrac{\gamma+\log4\pi}2(s-1)+O\bigl((s-1)^2\bigr)\). Hence
\[
\lim_{s\to1}\Bigl(\zeta(s)-\frac1{(s-1)\Gamma_{\mathbb R}(s)}\Bigr)=\gamma-\frac{\gamma+\log4\pi}2=\frac{\gamma-\log4\pi}2=\frac{0.57722-2.53102}2\approx-0.97690 ,
\]
which is Mathlib's \(\zeta(1)\). It differs from the Laurent constant \(\gamma\approx0.57722\) because Mathlib subtracts \(\tfrac1{(s-1)\Gamma_{\mathbb R}(s)}\), not \(\tfrac1{s-1}\).

Next, why \(s=0\) is assigned by hand. Without `Function.update`, the general formula at \(s=0\) gives \(\Lambda(0)/\Gamma_{\mathbb R}(0)\): the numerator is \(\Lambda_0(0)-\tfrac10-1=\Lambda_0(0)-1\), the denominator \(\pi^0\,\Gamma(0)=0\) (\(\Gamma\) takes the conventional value \(0\) at its poles), and the quotient is \(0\) by convention. Then \(\zeta(0)=0\), \(0\) would become a "zero", and (S1) would be false because \(\operatorname{Re}0\neq\tfrac12\). Mathlib sets this value to the true \(-\tfrac12\) and avoids the problem.

## Role in this problem

(S1) uses `riemannZeta` itself ([[final-statement-rh]]). `New.zeta_zeros_on_line` in `New/Main.lean`, which derives (S1) from (S2), uses exactly the facts above: \(\zeta(0)=-\tfrac12\) excludes \(s=0\); since the poles of \(\Gamma_{\mathbb R}\) are exactly \(0,-2,-4,\dots\), \(\Gamma_{\mathbb R}(s)\neq0\) once the trivial zeros are excluded; so \(\Lambda(s)=0\), and the functional equation \(\Lambda(1-s)=\Lambda(s)\) of the completed zeta function gives \(\zeta(1-s)=0\); finally (S2) modulo \(1\) is applied at \(s\) and at \(1-s\) ([[endgame-reduction]]). Since \(\zeta(1)\neq0\), the condition \(s\neq1\) in (S1) excludes no zero ([[statement-conventions]]).

## Sources

- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `completedRiemannZeta_eq`, `riemannZeta_def_of_ne_zero`, `riemannZeta_zero`, `completedRiemannZeta_one_sub`, `differentiableAt_riemannZeta`, `analyticOn_riemannZeta`, `HurwitzZeta.hurwitzZetaEven_zero`, `zeta_eq_tsum_one_div_nat_cpow`, `riemannZeta_one_sub`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (`HurwitzZeta.hurwitzZetaEven`, `HurwitzZeta.completedHurwitzZetaEven`, `HurwitzZeta.hurwitzEvenFEPair`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Complex.Gammaℝ`, `Complex.Gammaℝ_eq_zero_iff`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`); `Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean` (`riemannZeta_eulerProduct_tprod`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`riemannZeta_ne_zero_of_one_le_re`).
- Lean, at commit `72fead10`: `New/Main.lean` (`New.zeta_zeros_on_line`).
- Titchmarsh 1986: the theta-function method and the functional equation.
