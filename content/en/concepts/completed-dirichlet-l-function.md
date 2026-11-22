## Definition

Write \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[gamma-function]]). Let \(\chi\) be a Dirichlet character modulo \(N\) with parity index \(\mathfrak a\) (\(\chi(-1)=(-1)^{\mathfrak a}\), [[character-parity]]). The **Gamma factor** is

\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)=\begin{cases}\pi^{-s/2}\,\Gamma(s/2),&\chi\ \text{even},\\ \pi^{-(s+1)/2}\,\Gamma((s+1)/2),&\chi\ \text{odd}.\end{cases}
\]

The **completed L-function** has two common normalisations:

\[
\Lambda(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi)=N^{(s+\mathfrak a)/2}\,\gamma_\chi(s)\,L(s,\chi)
\qquad(\text{classical}),
\]
\[
\Lambda_{\mathrm M}(s,\chi)=\gamma_\chi(s)\,L(s,\chi)\qquad(\text{Mathlib's }\texttt{completedLFunction}).
\]

They differ by the entire factor \(N^{(s+\mathfrak a)/2}\) and have the same zeros. In the classical normalisation the functional equation has no factor \(N^{s-1/2}\) ([[functional-equation-dirichlet]]). For modulus 1, \(\Lambda_{\mathrm M}\) is the [[completed-zeta|completed zeta function]].

**Properties.**

1. **Entireness.** For \(\chi\neq\mathbf 1_N\), \(\Lambda_{\mathrm M}(s,\chi)\) is entire: the poles \(s=-\mathfrak a,-\mathfrak a-2,\dots\) of \(\gamma_\chi\) are cancelled by the trivial zeros of \(L(s,\chi)\). Mathlib's `differentiable_completedLFunction` states this for every non-trivial character (not necessarily primitive). For \(\chi=\mathbf 1_N\) the only pole is at \(s=1\) (and also at \(s=0\) when \(N=1\)).
2. **The Gamma factor has no zeros**, because \(\Gamma\) has none. So the zeros of \(\Lambda\) are the zeros of \(L\) minus the trivial zeros.
3. **The right half-plane.** For \(\operatorname{Re}s>0\), \((s+\mathfrak a)/2\) has positive real part and is not a pole of \(\Gamma\), so \(\gamma_\chi(s)\) is finite and non-zero; hence on \(\operatorname{Re}s>0\), \(L(s,\chi)=0\) if and only if \(\Lambda(s,\chi)=0\), with the same order ([[gamma-factor-nonvanishing]]).

In Mathlib, `completedLFunction χ` is constructed from `ZMod.completedLFunction` (a combination of completed even and odd Hurwitz zeta functions), and `LFunction_eq_completed_div_gammaFactor` says that \(L=\Lambda_{\mathrm M}/\gamma_\chi\) when \(s\neq0\) or \(N\neq1\); it is written as a quotient so that it holds at the poles of the Gamma factor too.

## Intuition

\(\Gamma_{\mathbb R}(s)=\int_{\mathbb R}e^{-\pi x^2}|x|^{s}\,\tfrac{dx}{|x|}\) is the “local zeta integral” of the real numbers and can be regarded as the Euler factor at the infinite place: the finite places contribute \((1-\chi(p)p^{-s})^{-1}\), the infinite place contributes \(\Gamma_{\mathbb R}(s+\mathfrak a)\), and \(N^{s/2}\) comes from the conductor. Once the factor at infinity is included, \(\Lambda\) is a Mellin transform of a theta function, and only then does the functional equation become a clean symmetry \(s\leftrightarrow1-s\).

## Examples

**\(\chi_{-3}\) (odd, \(N=3\)).** In the classical normalisation \(\Lambda(s,\chi_{-3})=(3/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)L(s,\chi_{-3})\).

- \(s=1\): \(L(1,\chi_{-3})=\tfrac{\pi}{3\sqrt3}\), so \(\Lambda(1)=\tfrac3\pi\cdot\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{\sqrt3}\).
- \(s=0\): \(L(0,\chi_{-3})=-\tfrac13\bigl(1\cdot1+2\cdot(-1)\bigr)=\tfrac13\), so \(\Lambda(0)=\bigl(\tfrac3\pi\bigr)^{1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac{\sqrt3}{\sqrt\pi}\cdot\sqrt\pi\cdot\tfrac13=\tfrac1{\sqrt3}\).

\(\Lambda(0)=\Lambda(1)\), exactly as the functional equation \(\Lambda(s)=\Lambda(1-s)\) requires when the root number is \(\varepsilon(\chi_{-3})=1\) and \(\bar\chi_{-3}=\chi_{-3}\). In Mathlib's normalisation, \(\Lambda_{\mathrm M}(1)=\pi^{-1}\Gamma(1)\cdot\tfrac{\pi}{3\sqrt3}=\tfrac1{3\sqrt3}\) and \(\Lambda_{\mathrm M}(0)=\pi^{-1/2}\Gamma(\tfrac12)\cdot\tfrac13=\tfrac13\), which satisfy Mathlib's form \(\Lambda_{\mathrm M}(0)=3^{1/2}\,\varepsilon\,\Lambda_{\mathrm M}(1)\).

**\((\cdot/5)\) (even, \(N=5\)).** \(\Lambda(s,\chi_5)=(5/\pi)^{s/2}\Gamma(s/2)L(s,\chi_5)\). At \(s=1\): \(\Lambda(1)=(5/\pi)^{1/2}\Gamma(\tfrac12)L(1,\chi_5)=\sqrt5\,L(1,\chi_5)=2\log\tfrac{1+\sqrt5}2\approx0.962424\) (class number formula, [[quadratic-character-field]]). At \(s=0\): \(\Gamma(s/2)\sim2/s\) has a pole while \(L(0,\chi_5)=0\) (the example in [[character-parity]]); the two cancel and \(\Lambda(0)=2L'(0,\chi_5)\). The root number is 1, so the functional equation gives \(\Lambda(0)=\Lambda(1)\), i.e. \(L'(0,\chi_5)=\log\tfrac{1+\sqrt5}2\approx0.481212\); differentiating directly with mpmath gives the same value. This shows that the poles of the Gamma factor and the trivial zeros must cancel exactly for \(\Lambda\) to be entire.

**Trivial zeros.** For an odd character, \(\Gamma((s+1)/2)\) has poles at \(s=-1,-3,\dots\) while \(\Lambda\) is finite there, so \(L(-1,\chi_{-3})=L(-3,\chi_{-3})=\dots=0\).

A numerical check of the functional equation for all primitive characters of modulus at most 30 (in the classical normalisation) is in the [Computations section](#/computations?at=functional-equations).

## Role in this problem

- **The first step of the endgame.** This site's certified `RHAudit.prim_reflect` first uses `LFunction_eq_completed_div_gammaFactor` (here \(s\neq0\)) to write a zero \(L(\psi,s)=0\) in the strip as \(\Lambda_{\mathrm M}(\psi,s)/\gamma_\psi(s)=0\), then gets \(\Lambda_{\mathrm M}(\psi,s)=0\) from `RHAudit.gamma_ne_zero` (\(\gamma_\psi(s)\neq0\) for \(\operatorname{Re}s>0\)), reflects with the functional equation, and finally returns to \(L\) with the same identity at \(1-s\) ([[critical-line-primitive]], [[endgame-reduction]]) {{status:certified}}.
- **Why \(s=0\) is excluded.** For modulus 1, \(\Lambda_{\mathrm M}\) has a pole at \(s=0\) while \(\zeta(0)=-\tfrac12\) is finite, so \(L=\Lambda/\gamma\) fails there; the endgame works inside the strip and avoids this automatically.
- **The Mellin transforms of Part I.** The Mellin transform of the smoothed function \(G_\chi\) is \(-\tfrac{L'}{L}(s,\chi)\cdot\tfrac1{s(s-1)}\) plus a correction ([[smoothed-chebyshev-functions]], [[mellin-transform]]); its poles in \(\operatorname{Re}s>0\) are exactly at the zeros of \(L(s,\chi)\), and this uses precisely property 3: in the right half-plane the Gamma factor creates no extra poles or zeros {{status:paper}}.

## Common pitfalls

- **Do not mix the two normalisations.** The functional equation of the classical \(\Lambda\) is \(\Lambda(s,\chi)=\varepsilon(\chi)\Lambda(1-s,\bar\chi)\); Mathlib's \(\Lambda_{\mathrm M}\) has an extra factor \(N^{s-1/2}\). Applying the functional equation of one normalisation to the other is off by a power of \(N\).
- **The Gamma factor is not harmless in the left half-plane.** On \(\operatorname{Re}s\le0\), \(\gamma_\chi\) has poles and \(L=\Lambda/\gamma_\chi\) vanishes there; so the zeros of the completed L-function correspond only to the non-trivial zeros of the L-function, and property 3 holds only in the right half-plane.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Gamma factors, completed L-functions and theta functions.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`gammaFactor`, `completedLFunction`, `completedLFunction_modOne_eq`, `differentiable_completedLFunction`, `LFunction_eq_completed_div_gammaFactor`).
- Main-line paper (paper-adriazola-route) §2.1 (the Mellin transforms of \(G_\chi\) in (2.4)–(2.5)).
- Archive: `src/Formalism/GammaFactorNonvanishing/CritLine.lean`.
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.gamma_ne_zero`, `RHAudit.prim_reflect`), `lean/comparator/endgame.json`.
