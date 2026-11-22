## Statement

Let \(\chi\) be a **primitive** Dirichlet character modulo \(N\) with parity index \(\mathfrak a\), [[gauss-sum|Gauss sum]] \(\tau(\chi)\) and root number \(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\). With the classically normalised [[completed-dirichlet-l-function|completed L-function]] \(\Lambda(s,\chi)=(N/\pi)^{(s+\mathfrak a)/2}\Gamma(\tfrac{s+\mathfrak a}2)L(s,\chi)\), for all \(s\):

\[
\Lambda(s,\chi)=\varepsilon(\chi)\,\Lambda(1-s,\bar\chi),\qquad |\varepsilon(\chi)|=1 .
\]

Since \(\varepsilon(\chi)\varepsilon(\bar\chi)=\tau(\chi)\tau(\bar\chi)/\bigl((-1)^{\mathfrak a}N\bigr)=1\), an equivalent form is \(\Lambda(1-s,\bar\chi)=\varepsilon(\bar\chi)\Lambda(s,\chi)\). In Mathlib's normalisation \(\Lambda_{\mathrm M}=\gamma_\chi L\), the same identity reads

\[
\Lambda_{\mathrm M}(1-s,\chi)=N^{\,s-1/2}\,\varepsilon(\chi)\,\Lambda_{\mathrm M}(s,\chi^{-1})
\qquad(\texttt{IsPrimitive.completedLFunction\_one\_sub}),
\]

where `rootNumber χ` is \(\varepsilon(\chi)\) and \(\chi^{-1}=\bar\chi\). For real primitive characters \(\varepsilon(\chi)=1\) (Gauss's theorem on the sign of quadratic Gauss sums). For modulus 1 this is the functional equation of \(\zeta\) ([[functional-equation-zeta]]).

**Sketch of proof (even character, \(N>1\)).** Put \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\).

1. Primitivity gives \(\chi(n)\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\) (property 2 of Gauss sums), which writes \(\chi\) as a combination of additive characters; Poisson summation applied to each term, together with \(\tau(\chi)\tau(\bar\chi)=N\), gives
\[
\theta_\chi(1/t)=\frac{\tau(\chi)}{\sqrt N}\,t^{1/2}\,\theta_{\bar\chi}(t).
\]
2. Integrating term by term, \(\int_0^\infty e^{-\pi n^2t/N}t^{s/2}\tfrac{dt}t=(N/\pi n^2)^{s/2}\Gamma(s/2)\), gives \(\Lambda(s,\chi)=\tfrac12\int_0^\infty\theta_\chi(t)t^{s/2}\tfrac{dt}t\) (\(\chi(0)=0\), so there is no constant term).
3. Split the integral at \(t=1\) and treat the part over \((0,1)\) with \(t\mapsto1/t\) and step 1:
\[
\Lambda(s,\chi)=\frac12\int_1^\infty\Bigl(\theta_\chi(t)\,t^{s/2}+\frac{\tau(\chi)}{\sqrt N}\,\theta_{\bar\chi}(t)\,t^{(1-s)/2}\Bigr)\frac{dt}t .
\]
The right side converges for all \(s\) and is entire; replacing \(\chi\) by \(\bar\chi\) and \(s\) by \(1-s\) and multiplying by \(\tau(\chi)/\sqrt N\) gives back the same expression. For odd characters one uses \(\sum_n\chi(n)\,n\,e^{-\pi n^2t/N}\), and the extra factor \(-i\) produces \(i^{\mathfrak a}\).

## Intuition

The functional equation is Poisson summation: the transformation of a theta function under \(t\leftrightarrow1/t\) becomes \(s\leftrightarrow1-s\) after the Mellin transform. The Fourier transform of \(\chi\) is \(\bar\chi\) times a Gauss sum, so the symmetry exchanges \(\chi\) and \(\bar\chi\) and brings out the root number.

Symmetry of the zeros: if \(L(\rho,\chi)=0\) with \(0<\operatorname{Re}\rho<1\), then \(L(1-\rho,\bar\chi)=0\); with \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\) this gives \(L(1-\bar\rho,\chi)=0\). So the zeros in the strip of **one and the same** L-function are symmetric about the line \(\operatorname{Re}s=\tfrac12\) (\(\rho\mapsto1-\bar\rho\) is the reflection in this line). This is why “no zeros in \(\operatorname{Re}s>\tfrac12\) for every character” is already equivalent to GRH ([[grh-dirichlet]]).

**Counting zeros.** Apply the argument principle to \(\Lambda(s,\chi)\) along the boundary of a rectangle: the functional equation makes the contributions of the left and right sides equal, and Stirling's formula gives that of the Gamma factor. The result: the number of zeros of \(L(s,\chi)\) with \(0<\operatorname{Re}s<1\), \(|\operatorname{Im}s|<T\) is \(\tfrac T\pi\log\tfrac{NT}{2\pi e}+O(\log NT)\) (for \(N=1\) this corresponds to [[zero-counting-riemann-von-mangoldt]]). The conductor \(N\) enters the main term: it measures the “complexity” of the L-function.

## Examples

**\(\chi_1\) modulo 5** (odd, \(\chi_1(2)=i\)). By [[gauss-sum]], \(\varepsilon(\chi_1)=\tau(\chi_1)/(i\sqrt5)\approx0.850651+0.525731i\). At \(s=\tfrac12\) the functional equation says \(\Lambda(\tfrac12,\chi_1)=\varepsilon\,\Lambda(\tfrac12,\bar\chi_1)=\varepsilon\,\overline{\Lambda(\tfrac12,\chi_1)}\), so the argument of \(\Lambda(\tfrac12,\chi_1)\) must be half the argument of \(\varepsilon\) (modulo \(\pi\)), about \(15.86^\circ\). Numerically \(L(\tfrac12,\chi_1)\approx0.763748+0.216965i\), \(\Lambda(\tfrac12,\chi_1)=(5/\pi)^{3/4}\Gamma(\tfrac34)L(\tfrac12,\chi_1)\approx1.326169+0.376737i\), and \(\Lambda/\bar\Lambda\approx0.850651+0.525731i=\varepsilon\).

**\(\chi_{-3}\)** (real, \(\varepsilon=1\)): \(\Lambda(0)=\Lambda(1)=1/\sqrt3\); see the example in [[completed-dirichlet-l-function]].

**Root numbers and Jacobi sums.** \(\varepsilon(\chi_1)^2=-\tau(\chi_1)^2/5=(1+2i)/\sqrt5\), where \(\tau(\chi_1)^2=\sqrt5\,J(\chi_1,\chi_1)\) and \(J(\chi_1,\chi_1)=-1-2i\) ([[jacobi-sum]]).

A numerical check for all 167 non-trivial primitive characters of modulus at most 30, at 501 random points, is in the [Computations section](#/computations?at=functional-equations); the largest relative error is \(3\times10^{-30}\).

## Role in this problem

- **The endgame: the critical line for primitive characters (S4).** Let \(\psi\) be primitive, \(0<\operatorname{Re}s<\tfrac12\), \(L(s,\psi)=0\). This site's certified `RHAudit.prim_reflect` first gets \(\Lambda_{\mathrm M}(s,\psi)=0\) (the Gamma factor is non-zero), then learns from `conductor_inv` that \(\psi^{-1}\) is primitive and applies the functional equation to it at \(s\): \(\Lambda_{\mathrm M}(1-s,\psi^{-1})=N^{s-1/2}\varepsilon(\psi^{-1})\Lambda_{\mathrm M}(s,\psi)=0\), so \(L(1-s,\psi^{-1})=0\) with \(\operatorname{Re}(1-s)>\tfrac12\), contradicting half-plane non-vanishing ([[critical-line-primitive]], [[final-statement-critical-line-primitive]]) {{status:certified}}. The proof uses only that the right side is a multiple of \(\Lambda_{\mathrm M}(s,\psi)\): zero gives zero, and neither the value of the root number nor its being non-zero nor \(|\varepsilon|=1\) is used.
- **(S1) uses the asymmetric functional equation of \(\zeta\)** ([[functional-equation-zeta]], [[rh-from-right-half-plane]]), not the form on this page.
- **Faithfulness of the statement.** Issue #34 of the community repository reports a machine-checked proof that the development's statement (S4) for primitive characters is equivalent to the GRH written independently in formal-conjectures, using the functional equation to cover \(\operatorname{Re}s\le0\) {{status:third-party}} ([[formal-conjectures-statements]]).
- **Why only primitive characters.** The extra Euler factors of imprimitive characters break the symmetry ([[l-function-imprimitive-factors]]), so the endgame passes to the primitive character first, and the deep statement (ZF) is stated for primitive characters only ([[zf-statement]]).

## Common pitfalls

- **Which \(\Lambda\) is on the left.** The classical form is \(\Lambda(s,\chi)=\varepsilon(\chi)\Lambda(1-s,\bar\chi)\); exchanging \(\chi\) and \(\bar\chi\) turns the constant into \(\varepsilon(\bar\chi)=\overline{\varepsilon(\chi)}\). If one only records \(|\varepsilon|=1\) the difference does not matter, but it does when computing root numbers.
- **Mathlib's form has \(N^{s-1/2}\)** because its completed L-function does not contain \(N^{s/2}\); the two forms are equivalent.
- **The root number of a real character is 1, but this is not trivial.** For real \(\chi\), \(\Lambda(s,\chi)=\varepsilon\Lambda(1-s,\chi)\) at \(s=\tfrac12\) only gives \(\varepsilon=1\) or \(\Lambda(\tfrac12,\chi)=0\); excluding \(\varepsilon=-1\) needs Gauss's determination of the sign of quadratic Gauss sums (property 6 in [[gauss-sum]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): theta functions, Poisson summation and the functional equation for primitive characters; the sign of quadratic Gauss sums.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`rootNumber`, `rootNumber_modOne`, `IsPrimitive.completedLFunction_one_sub`); `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`conductor_inv`).
- repo-community-issue34 (equivalence of (S4) with the GRH of formal-conjectures).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.prim_reflect`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.prim_reflect`, `RHAudit.endgame_zeros_on_line_primitive`), `lean/comparator/endgame.json`.
