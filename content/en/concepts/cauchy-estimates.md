## Statement

Let \(c\in\mathbb C\) and \(R>0\), let \(f\) be holomorphic on the open disc \(|z-c|<R\) and continuous on the closed disc, and suppose \(|f(z)|\le M\) on the circle \(|z-c|=R\). Then for every \(k\ge0\),
\[
\frac{|f^{(k)}(c)|}{k!}\le\frac{M}{R^k}.
\]
Proof: by Cauchy's integral formula \(\dfrac{f^{(k)}(c)}{k!}=\dfrac1{2\pi i}\oint_{|z-c|=R}\dfrac{f(z)}{(z-c)^{k+1}}\,dz\); the integrand has modulus at most \(MR^{-k-1}\) and the path has length \(2\pi R\).

**The corollary in common use.** If \(f\) is holomorphic on \(|z-c|<r\), then for every \(0<r'<r\) there is a constant \(M\) with \(|f^{(k)}(c)/k!|\le Mr'^{-k}\) for all \(k\) (take \(M=\max|f|\) on the circle of radius \(r'\)). So the Taylor coefficients decay exponentially at least at the rate given by the distance to the nearest singularity: this is one half of the Cauchy–Hadamard formula for the radius of convergence.

In Mathlib this is `Complex.norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le`: the conclusion reads \(\|f^{(n)}(c)\|\le n!\,C/R^n\), and the hypothesis `DiffContOnCl ℂ f (ball c R)` means “differentiable on the open disc and continuous on its closure” {{status:mathlib}}.

## Intuition

Expanding at \(c\), the \(k\)-th Taylor coefficient is about \(d^{-k}\), where \(d\) is the distance from \(c\) to the nearest singularity: a pole \(R_0/(z-p)\) contributes exactly \(R_0(p-c)^{-k-1}\), and singularities farther away contribute exponentially less. So high Taylor coefficients “see” only the nearest singularity; the Cauchy estimate is the half of this sentence that says the rest is negligible, and the exact computation of the principal part is the other half.

## Examples

**\(e^z\) at \(0\).** The true value is \(f^{(k)}(0)/k!=1/k!\). With \(R\) the radius of the circle and \(M=e^R\), the estimate gives \(e^R/R^k\); optimising, \(R=k\), it gives \(e^k/k^k\). For \(k=5\) this is \(148.41/3125=0.0475\), against \(1/120=0.00833\), a ratio of \(5.70\); by Stirling's formula the ratio is about \(\sqrt{2\pi k}\) in general (\(5.60\) for \(k=5\)). The estimate loses only a polynomial factor.

**A single pole.** \(f(s)=1/(s-p)\), expanded at a real point \(\sigma\), with \(r=|\sigma-p|\). Directly, \(\tfrac{(-1)^k}{k!}f^{(k)}(\sigma)=(\sigma-p)^{-k-1}\), of modulus exactly \(r^{-k-1}\). On the circle of radius \(R<r\), \(|f|\le1/(r-R)\), and the Cauchy estimate gives \(R^{-k}/(r-R)\); with \(r=1\), \(R=\tfrac12\), \(k=3\) the true value is \(1\) and the bound \(16\). The bound is correct but not sharp: a **lower** bound like \(r^{-k-1}\) requires writing the principal part out separately.

**After subtracting the principal part.** If \(A\) is meromorphic near \(\sigma\), the pole nearest to \(\sigma\) is a simple pole \(p\) (at distance \(r\), residue \(R_0\)), and all other poles are at distance at least \(r''>r\), then \(Q(s)=A(s)-R_0/(s-p)\) is holomorphic on the disc of radius \(r''\), hence
\[
\frac{(-1)^k}{k!}A^{(k)}(\sigma)=R_0(\sigma-p)^{-k-1}+O\bigl(r'''^{-k}\bigr)\qquad(r<r'''<r''),
\]
and the error decays relative to the main term like \((r/r''')^k\).

## Role in this problem

- **The lower bound in the windowed Landau criterion.** The proof of the criterion (main-line paper Theorem 2.4) looks at the \(k\)-th Taylor coefficient \(T_k\) of the Mellin transform at a real point \(\sigma_1\). After subtracting the principal part of the nearest real pole or the nearest conjugate pair, the rest is holomorphic on a larger disc, and the Cauchy estimate says its contribution is negligible against the main term \(r^{-k-1}\); hence \(T_k\ge\tfrac12|R_1|r^{-k-1}\) for a real pole, and for a conjugate pair for those \(k\) where the cosine factor is at least \(\tfrac12\) ([[taylor-window-lemmas]], [[pole-location-lemmas]]) {{status:paper}}. The one-sided bound on windows gives an upper bound for \(T_k\), and the two contradict each other ([[windowed-landau-criterion]]).
- **What it replaces.** The classical Landau theorem ([[landau-nonnegative-coefficients]]) adds up **all** Taylor coefficients and uses the non-negativity of the integrand to interchange sum and integral by monotone convergence. In the windowed case there is no non-negativity everywhere, so the sum is not available; the proof looks at a **single** large \(k\) instead, and the size of a single coefficient is decided by the nearest singularity. The Cauchy estimate is the tool that controls the others.
- **The counterpart in the archive.** The archive's `Deduction.landau_cauchy` is the corollary above: if \(\Phi\) is differentiable on the disc of radius \(r\) around \(z\) and \(0<r'<r\), there is \(M\) with \(\|\Phi^{(k)}(z)/k!\|\le M/r'^k\) for all \(k\). It is called in `Deduction.landau_window` and `Deduction.landau_pole_asym` {{status:code-review}}.

## Common pitfalls

- **The whole closed disc must lie in the domain.** If the circle touches a singularity the estimate fails; one can only take radii strictly smaller than the distance to the nearest singularity.
- **It gives only upper bounds.** The Cauchy estimate cannot show that a Taylor coefficient is **large**; lower bounds come from the explicit principal part \(R_0(\sigma-p)^{-k-1}\).
- **The distance is measured from the base point.** In the criterion, “the nearest pole” is the pole nearest to the real point \(\sigma_1\), not the pole of largest real part; Lemma 2.3 of the main-line paper relates the two when \(\sigma_1\) is large.

## Sources

- Ahlfors 1979 (*Complex Analysis*, 3rd ed.): Cauchy's integral formula and the Cauchy estimates.
- Stein–Shakarchi 2003 (*Complex Analysis*): the same.
- Main-line paper (paper-adriazola-route) proof of Theorem 2.4 in §2.3 (the Cauchy estimate after subtracting the principal parts of the nearest poles), §2.2 Lemma 2.3.
- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/Analysis/Complex/Liouville.lean` (`Complex.norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le`, `Complex.norm_deriv_le_of_forall_mem_sphere_norm_le`).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LandauCauchy.lean` (`Deduction.landau_cauchy`), `landauWindow.lean` (`Deduction.landau_window`), `LandauPoleAsym.lean` (`Deduction.landau_pole_asym`).
