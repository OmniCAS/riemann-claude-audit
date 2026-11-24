## Statement

This bundle holds the analytic properties of Hecke \(L\)-functions: meromorphic continuation, functional equations, and non-vanishing on \(\operatorname{Re}s\ge1\), together with the classical estimate of the logarithmic derivative of Dirichlet \(L\)-functions at \(s=1\) ([[hecke-characters]], [[log-derivative-l]]). Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L14 the logarithmic derivative at \(s=1\) | there is \(C\) such that for every primitive Dirichlet character \(\chi\) modulo \(q>1\), \(\Bigl|\dfrac{L'}{L}(1,\chi)-\sum_{\rho}\dfrac1{1-\rho}\Bigr|\le C\log(3q)\), with \(\rho\) running over the zeros with \(0<\operatorname{Re}\rho<1\), \(\lvert\operatorname{Im}\rho\rvert\le1\) (with multiplicity) | B8 | special case (only \(s=1\)) | {{status:classical}} |
| L15 the Hecke–Tate functional equation | \(E\) a CM field, \(\Phi\) a CM type, \(\chi\) a unitary Hecke character with infinity type \(n\neq0\) relative to \(\Phi\) and conductor exponents \(a\). Then the completed \(L\)-functions \(\Lambda,\Lambda'\) of \(\chi\) and \(\chi^{-1}\) are entire and \(\Lambda(s)=\varepsilon_\infty(n)\,\varepsilon_{\mathrm{fin}}(\chi,a,s)\,\Lambda'(1-s)\) | B4; through L19 | special case | {{status:classical}} |
| L16 functional equation of partial \(\zeta\)-functions | \(F\) totally real, \(n=[F:\mathbb Q]\), \(\mathfrak d\) the different, ideal classes \(C,C'\) with \(CC'=[\mathfrak d]\). Then the partial \(\zeta\)-functions satisfy \(d_F^{s/2}\Gamma_{\mathbb R}(s)^nZ_C(s)=d_F^{(1-s)/2}\Gamma_{\mathbb R}(1-s)^nZ_{C'}(1-s)\) | through L19 | faithful | {{status:classical}} |
| L21 Hecke \(L\)-functions are entire and non-zero at \(1\) | \(\chi\) a unitary Hecke character of a number field \(K\). If \(\chi\) is not \(\lvert\cdot\rvert^{it}\), then \(L(s,\chi)\) continues to an entire function; if \(\chi\neq1\), then \(L(s,\chi)\) is continuous at \(s=1\) and \(L(1,\chi)\neq0\) | B8 | faithful | {{status:classical}} |
| L22 partial Hecke \(L\)-functions | for a finite set \(T\) of primes: if the unitary \(\chi\) is not \(\lvert\cdot\rvert^{it}\), then \(L^T(s,\chi)\), with the Euler factors at \(T\) removed, continues to an entire function without zeros on \(\operatorname{Re}s\ge1\); and \((s-1)\zeta_K^T(s)\) continues to an entire function without zeros on \(\operatorname{Re}s\ge1\) | B5, B8 | faithful | {{status:classical}} |

### Differences from the original statements

L15 is stated only for unitary Hecke characters of CM fields with non-zero infinity type relative to a CM type, with the Gamma factors and root numbers of the completed \(L\)-functions in the code's own definitions. The functional equation holds for every Hecke character of every number field, so this is a special case; the condition \(n\neq0\) excludes the cases with poles, which is why "entire" is correct in the conclusion.

L14 is the case \(s=1\) of the classical expansion \(\frac{L'}{L}(s,\chi)=\sum_{\lvert\gamma-t\rvert\le1}\frac1{s-\rho}+O(\log q(\lvert t\rvert+2))\) of Dirichlet \(L\)-functions restricted to \(s=1\), so it is a special case; the \(L\)-function is Mathlib's. The classes of L16 are wide ideal classes, so only \(\Gamma_{\mathbb R}(s)^n\) appears. L21 and L22 are the continuation theorem for Hecke \(L\)-functions with their non-vanishing on \(\operatorname{Re}s=1\); L22 only removes finitely many Euler factors, which do not vanish on \(\operatorname{Re}s\ge1\).

## Example

For \(F=\mathbb Q\), L16 has a single class, \(\mathfrak d=(1)\), \(C=C'\), \(Z_C=\zeta\), and the identity is Riemann's functional equation \(\Gamma_{\mathbb R}(s)\zeta(s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\) ([[functional-equation-zeta]]). Check it at \(s=2\): the left side is \(\pi^{-1}\Gamma(1)\cdot\tfrac{\pi^2}6=\tfrac\pi6\); on the right \(\Gamma_{\mathbb R}(-1)=\pi^{1/2}\Gamma(-\tfrac12)=-2\pi\) and \(\zeta(-1)=-\tfrac1{12}\), whose product is also \(\tfrac\pi6\).

For \(K=\mathbb Q\), \(T=\{2\}\), \(\chi=1\), L22 says that \((s-1)(1-2^{-s})\zeta(s)\) is entire without zeros on \(\operatorname{Re}s\ge1\); its value at \(s=1\) is \(\tfrac12\).

## Role in this problem

The analytic framework uses only properties of Dirichlet \(L\)-functions from Mathlib; this bundle holds the \(L\)-functions of number fields that the geometric core needs in addition. L14 is a field of the theta local inputs B8; in the choice of the auxiliary primes it compares \(\frac{L'}{L}(1,\chi)\) with the sum over zeros \(\sum_\rho\frac1{1-\rho}\) ([[log-derivative-l]], [[tail-and-log-derivative]]). L15 is a field of the non-endoscopic bundle B4, and together with L16 it proves the bespoke statement L19 ([[lit-siegel-klingen-deligne-ribet]]). L21 and L22 enter the theta local inputs B8, and L22 also the analytic bundle B5; these two bundles also hold the Rallis inner product formula and the doubling method, whose formulas involve exactly such partial \(L\)-functions ([[rallis-inner-product-formula]]). All five are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Hecke 1918, 1920 (continuation and functional equation of Hecke \(L\)-functions); Tate 1967 (the proof on the ideles and local root numbers); Neukirch 1999 (functional equation of partial \(\zeta\)-functions, Hecke \(L\)-series); Davenport 2000 (the expansion of \(\frac{L'}{L}\) over zeros); Landau 1918 (non-vanishing on \(\operatorname{Re}s=1\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L14 `logDerivOne`; `GlobalTheory.Mem.An.LogDerOne` (`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LogDerOne.lean`), with the zero sum `zsum χ 0 1` (`…/Definitions/Foundations/RayPrimes.lean`).
  - L15 `heckeTateFunctionalEquation'`; `GlobalTheory.Published.HeckeTateFunctionalEquation` (`…/PublishedTheorems/Divisors₂/HeckeTateFunctionalEquationCM.lean`), `IsCompletedL` (`…/BlockTheory/DivisorBase/CompletedLStripBounds.lean`).
  - L16 `partial_zeta_functional_equation_of_literature`; `GlobalTheory.Published.PartialZetaFunctionalEquation` (`…/Divisors₂/PartialZetaFunctionalEquation.lean`).
  - L21 `hecke_l_entire_and_nonzero_at_one_of_literature`; `GlobalTheory.Published.HeckeLEntireAndNonzeroAtOne` (`…/TwistedTraceFormula/HeckeLEntireAndNonzeroAtOne.lean`), `IsHeckeL` (`…/Definitions/Divisors/EntireEqOfHalfPlane.lean`).
  - L22 `hecke_l_partial_continuation_of_literature`; `GlobalTheory.Published.HeckeLPartialContinuation` (`…/TwistedTraceFormula/HeckeLPartialContinuationHolds.lean`).
