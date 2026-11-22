## Statement

Let \(U\subset\mathbb C\) be a connected open set and \(f\colon U\to\mathbb C\) holomorphic.

1. **Identity theorem.** If the zero set of \(f\) has an accumulation point in \(U\), then \(f\equiv0\). Equivalently, two functions holomorphic on \(U\) that agree on a set with an accumulation point in \(U\) agree on all of \(U\) (the uniqueness in [[analytic-continuation]] comes from here).
2. **Zeros are isolated and of finite order.** If \(f\not\equiv0\) and \(f(z_0)=0\), there are a unique integer \(m\ge1\) and a function \(g\) holomorphic near \(z_0\) with \(g(z_0)\neq0\) and \(f(z)=(z-z_0)^mg(z)\). The number \(m\) is the order of the zero; it is the least \(k\) with \(f^{(k)}(z_0)\neq0\). In particular \(f\) has no zeros in some punctured neighbourhood of \(z_0\).
3. **Logarithmic derivative.** Near \(z_0\),
\[
\frac{f'}{f}(z)=\frac{m}{z-z_0}+\frac{g'}{g}(z),
\]
with \(g'/g\) holomorphic at \(z_0\). So \(f'/f\) has a simple pole at a zero, with residue equal to the order \(m\). If \(f\) is meromorphic with a pole of order \(m\) at \(z_0\), the same computation gives residue \(-m\).

In Mathlib the local form is `AnalyticAt.eventually_eq_zero_or_eventually_ne_zero` (either identically zero on a neighbourhood, or nowhere zero on a punctured neighbourhood), and the global form `AnalyticOnNhd.eqOn_zero_of_preconnected_of_frequently_eq_zero`; the order of a zero is `analyticOrderAt`, with values in \(\mathbb N\cup\{\infty\}\), and `AnalyticAt.analyticOrderAt_eq_natCast` is the factorisation of item 2; `meromorphicOrderAt_logDeriv_eq_neg_one` says that the logarithmic derivative has meromorphic order \(-1\), that is a simple pole, at zeros and poles {{status:mathlib}}.

## Intuition

All the Taylor coefficients of a holomorphic function at one point determine its values on the whole connected region, so it cannot vanish on a small patch and be non-zero elsewhere; if some derivative is non-zero, the leading term \(a_m(z-z_0)^m\) of the Taylor expansion dominates nearby, and the zero can only be isolated. The logarithmic derivative turns products into sums: \((z-z_0)^m\) contributes \(m/(z-z_0)\), the other factor a holomorphic function. So “the order of a zero” becomes “a residue”, which integrals or Taylor coefficients can detect.

## Examples

**A double zero.** \(f(z)=\sin^2z\) has \(f=f'=0\) and \(f''(0)=2\neq0\) at \(0\), so \(m=2\); \(f'/f=2\cot z=\tfrac2z-\tfrac{2z}3+O(z^3)\), with residue \(2\).

**Zeros of \(\zeta\) and \(-\zeta'/\zeta\).** At a zero \(\rho\) of \(\zeta\) of order \(m\), the residue of \(-\zeta'/\zeta\) is \(-m\); at the pole \(s=1\), where \(\zeta\) has a simple pole, the residue of \(-\zeta'/\zeta\) is \(+1\). So the residue of \(-\zeta'/\zeta(s)\cdot\tfrac{1}{s(s-1)}\) at \(\rho\) is \(-m/(\rho(\rho-1))\) ([[contour-shift-residues]]). For a real zero \(\rho\in(0,1)\), \(\rho(\rho-1)<0\), and the residue is the positive number \(m/(\rho(1-\rho))\).

**The zero set is discrete.** By item 2, the zero set of \(\zeta\) on \(\mathbb C\setminus\{1\}\) has no accumulation point (near \(s=1\), \(\zeta\) is large and has no zeros either), so every compact set contains only finitely many zeros. In Mathlib these are `isDiscrete_riemannZetaZeros` and `IsCompact.inter_riemannZetaZeros_finite` {{status:mathlib}}.

## Role in this problem

- **The poles of the Mellin transforms are simple.** The Mellin transforms of \(G\) and \(G_\chi\) contain the factor \(-L'/L\); by item 3, their poles in \(\operatorname{Re}s>0\) are exactly at the zeros, all simple, with residue \(-m/(\rho(\rho-1))\) ([[mellin-transform-chebyshev]]) {{status:paper}}. The mathematical form of the windowed Landau criterion asks precisely for “all poles simple, positive residues at real poles” ([[windowed-landau-criterion]], [[positive-residue-real-zeros]]).
- **The counterpart in the archive.** The archive's `Deduction.logDeriv_local` is item 3: if \(f\) is analytic at \(\rho\) and not identically zero near \(\rho\), there are \(m\) (with \(m=0\) if and only if \(f(\rho)\neq0\), and \(m\) equal to `analyticOrderAt f ρ`) and \(h\) analytic at \(\rho\) such that \(f'/f=m/(s-\rho)+h\) on a punctured neighbourhood. `Deduction.poleData` uses it to verify the field `pole` of the pole data `PoleData` (principal part \(c/(s-\rho)\) at a pole, \(c\neq0\), \(c>0\) at real poles); the field `iso` (poles are isolated) is item 2 {{status:code-review}}.
- **The nearest pole exists.** In the proof of the criterion, that “the pole nearest to the base point” exists, and is a single point or a conjugate pair for all but countably many base points, uses that the set of poles is closed and discrete ([[pole-location-lemmas]]) {{status:paper}}.

## Common pitfalls

- **Connectedness is needed.** On the union of two disjoint discs a function can vanish identically on one and not on the other.
- **The accumulation point must lie in the domain.** The zeros \(1/(k\pi)\) of \(\sin(1/z)\) on \(\mathbb C\setminus\{0\}\) accumulate at \(0\), but \(0\) is not in the domain and the function is not identically zero.
- **The order of a zero is not the sign of the residue.** The residue of \(f'/f\) at a zero is always a positive integer, but after multiplying by the kernel \(1/(s(s-1))\) the sign of the residue is decided by \(\rho(\rho-1)\); the criterion uses the latter.
- **Mathlib's conventions.** `analyticOrderAt f z₀` is \(0\) at points where \(f\) is not analytic and \(\infty\) where \(f\) vanishes identically near the point ([[mathlib-junk-values]]).

## Sources

- Ahlfors 1979 (*Complex Analysis*, 3rd ed.): identity theorem, order of zeros and residues of the logarithmic derivative.
- Stein–Shakarchi 2003 (E. M. Stein, R. Shakarchi, *Complex Analysis*, Princeton): the same.
- Main-line paper (paper-adriazola-route) §2.1 (poles and residues of the Mellin transform of \(G\)), §2.2 Lemma 2.3 (the nearest pole).
- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/Analysis/Analytic/IsolatedZeros.lean` (`AnalyticAt.eventually_eq_zero_or_eventually_ne_zero`, `AnalyticOnNhd.eqOn_zero_of_preconnected_of_frequently_eq_zero`); `Mathlib/Analysis/Analytic/Order.lean` (`analyticOrderAt`, `AnalyticAt.analyticOrderAt_eq_natCast`); `Mathlib/Analysis/Meromorphic/Order.lean` (`meromorphicOrderAt_logDeriv_eq_neg_one`); `Mathlib/NumberTheory/LSeries/ZetaZeros.lean` (`isDiscrete_riemannZetaZeros`, `IsCompact.inter_riemannZetaZeros_finite`).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LogDerivLocal.lean` (`Deduction.logDeriv_local`), `poleData.lean` (`Deduction.poleData`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean` (`Deduction.PoleData`).
