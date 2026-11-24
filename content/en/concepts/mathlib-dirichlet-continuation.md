## Statement

In the Mathlib version pinned by this site, the file `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` proves the following for every \(N\ge1\) (in Lean the instance argument `[NeZero N]`) and every [[dirichlet-character|Dirichlet character]] \(\chi\) modulo \(N\), primitive or not. Write \(L(s,\chi)\) for `DirichletCharacter.LFunction χ s` ([[mathlib-dirichlet-l-function]]).

1. **Continuation.** \(L(\cdot,\chi)\) is a total function \(\mathbb C\to\mathbb C\), built as a linear combination of Hurwitz zeta functions; for \(\operatorname{Re}s>1\) it equals the series \(\sum_{n\ge1}\chi(n)n^{-s}\) (`LFunction_eq_LSeries`). If \(\chi\neq1\) it is differentiable on all of \(\mathbb C\) (`differentiable_LFunction`); in general it is differentiable at \(s\) as soon as \(s\neq1\) or \(\chi\neq1\) (`differentiableAt_LFunction`). Modulo 1 it is \(\zeta\) (`LFunction_modOne_eq`).
2. **Change of modulus.** If \(M\mid N\), \(\chi\) is a character modulo \(M\) and \(\chi_N\) the character modulo \(N\) it induces, then for \(\chi\neq1\) or \(s\neq1\)
\[
L(s,\chi_N)=L(s,\chi)\prod_{p\mid N}\bigl(1-\chi(p)p^{-s}\bigr)
\]
(`LFunction_changeLevel`; the factors at primes dividing \(M\) equal 1).
3. **Completed L-function.** The Gamma factor `gammaFactor χ s` is \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) for even characters and \(\Gamma_{\mathbb R}(s+1)\) for odd ones. The completed L-function \(\Lambda(s,\chi)\) (`completedLFunction`) satisfies: if \(s\neq0\) or \(N\neq1\), then \(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\) (`LFunction_eq_completed_div_gammaFactor`).
4. **Functional equation.** If \(\chi\) is primitive, then for every \(s\)
\[
\Lambda(1-s,\chi)=N^{s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},
\]
where \(\tau(\chi)\) is the [[gauss-sum|Gauss sum]] and \(\mathfrak a\in\{0,1\}\) according as \(\chi\) is even or odd (`IsPrimitive.completedLFunction_one_sub`, `rootNumber`).
5. **Non-vanishing on \(\operatorname{Re}s\ge1\).** If \(\chi\neq1\) or \(s\neq1\), and \(\operatorname{Re}s\ge1\), then \(L(s,\chi)\neq0\) (`LFunction_ne_zero_of_one_le_re`, in `Mathlib/NumberTheory/LSeries/Nonvanishing.lean`).

Compared with the textbook there are two differences: Mathlib's completed L-function has no factor \(N^{s/2}\), hence the \(N^{s-1/2}\) on the right of the functional equation; and for odd characters the Gamma factor is \(\Gamma_{\mathbb R}(s+1)\), which differs from the textbook's \((N/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)\) only by an exponential factor in \(s\). Both give the same [[functional-equation-dirichlet|functional equation]].

## Intuition

Mathlib does not start from the series and continue it step by step. It first builds, for an arbitrary function \(\Phi\) on \(\mathbb Z/N\mathbb Z\), a function \(L(\Phi,s)\) on the whole plane out of Hurwitz zeta functions, and then takes \(\Phi=\chi\). So `LFunction` is total from the start, and “continuation” is the theorem `LFunction_eq_LSeries`: it agrees with the series where the series converges. This is also why it differs from `LSeries`: `LSeries χ s` is the series itself and is \(0\) by convention on \(\operatorname{Re}s\le1\), where the series does not converge.

Item 3 is written as a quotient rather than a product so that it also holds at the poles of the Gamma factor. In Lean \(x/0=0\), and Mathlib gives \(\Gamma\) the value \(0\) at its poles \(0,-1,-2,\dots\), so \(\Gamma_{\mathbb R}(-2n)=0\) (`Gammaℝ_eq_zero_iff`). At these points the quotient is \(0\); for even nontrivial characters \(L\) has its [[trivial-zeros|trivial zeros]] exactly there, so the conventional value agrees with the true one. The only exception is \(N=1\), \(s=0\): \(\zeta(0)=-\tfrac12\neq0\), while \(\Lambda(0)/\Gamma_{\mathbb R}(0)\) is \(0\) in Lean. The condition “\(s\neq0\) or \(N\neq1\)” excludes exactly this point.

## Examples

**The functional equation modulo 4, by hand at \(s=1\).** Let \(\chi_{-4}\) be the nontrivial character modulo 4: primitive, odd and real, so \(\chi_{-4}^{-1}=\chi_{-4}\), \(\mathfrak a=1\) and \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\).

- \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\) and \(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\tfrac1\pi\), so \(\Lambda(1,\chi_{-4})=\tfrac14\).
- \(L(0,\chi_{-4})=-\tfrac14\sum_{a=1}^{4}a\,\chi_{-4}(a)=-\tfrac14(1-3)=\tfrac12\) and \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\), so \(\Lambda(0,\chi_{-4})=\tfrac12\).
- \(\tau(\chi_{-4})=\sum_a\chi_{-4}(a)e^{2\pi ia/4}=i-(-i)=2i\), so \(\varepsilon(\chi_{-4})=\tfrac{2i}{i\cdot2}=1\).

At \(s=1\) the functional equation asks for \(\Lambda(0,\chi_{-4})=4^{1/2}\cdot1\cdot\Lambda(1,\chi_{-4})=2\cdot\tfrac14=\tfrac12\), which is the left-hand side.

**The exceptional point of the quotient form.** Take \(N=1\), \(s=0\): \(\Lambda(0)\) is finite and \(\Gamma_{\mathbb R}(0)\) is \(0\) in Lean, so \(\Lambda(0)/\Gamma_{\mathbb R}(0)=0\neq\zeta(0)=-\tfrac12\). Take the trivial character \(\chi_0\) modulo \(N=2\) and \(s=0\): by item 2, \(L(0,\chi_0)=\zeta(0)(1-2^{0})=0\), which agrees with the quotient, so for \(N\neq1\) the point \(s=0\) need not be excluded.

## Role in this problem

**The endgame uses only these facts.** The endgame deduction certified by our comparator check ([[endgame-reduction]]) imports only Mathlib, and every fact about L-functions it uses comes from the items above: modulus 1 gives \(\zeta\), the Euler-factor relation under change of modulus, \(L=\Lambda/\gamma_\chi\), and the functional equation for primitive characters {{status:certified}}. Together with the functional equation of \(\zeta\) and the properties of \(\Gamma\) they are numbered as the [[endgame-reduction|standard facts (M1)–(M10)]]. Item 5 is not used in our proof; its form for \(\zeta\), `riemannZeta_ne_zero_of_one_le_re` (same file), is used by the archive's second derivation of RH ([[rh-from-right-half-plane]]) {{status:code-review}}.

**The final statements need only this file.** The Mathlib names used by the four final propositions ([[statements-file]]), `riemannZeta`, `DirichletCharacter`, `DirichletCharacter.LFunction` and `DirichletCharacter.IsPrimitive`, are all available through this file: it imports `LSeries.ZMod`, which imports `LSeries.RiemannZeta`. The archive's `Statements.lean` says `import Mathlib`; a pull request of the community repository states that it narrows this line to `import Mathlib.NumberTheory.LSeries.DirichletContinuation` with the definitions unchanged. We have not checked the community version's file line by line {{status:unverified}}.

**It fixes what the statements mean.** The \(L(s,\chi)\) of the final statements (S2)–(S4) is this `LFunction`: defined for every character, and in the strip the genuine analytic continuation, not `LSeries`, which is \(0\) on \(\operatorname{Re}s\le1\) ([[statement-faithfulness]]).

## Common pitfalls

- **Confusing `LFunction` with `LSeries`.** They agree only on \(\operatorname{Re}s>1\); a statement about zeros in the strip must use `LFunction`.
- **Thinking that the functional equation holds for every character.** Mathlib states it for primitive characters only; an imprimitive character is first replaced, via item 2, by the primitive character that induces it.
- **Ignoring the value of the trivial character at \(s=1\).** For every \(N\) the trivial character's \(L(\cdot,\chi_0)\) has a pole at \(s=1\), and the value of `LFunction` there is only a conventional one; the final statements exclude this point by “\(\chi\neq1\) or \(s\neq1\)” and never touch it ([[statement-conventions]]).

## Sources

- Mathlib (the version pinned by this site: commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1, the same as the archive's): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction`, `LFunction_eq_LSeries`, `differentiableAt_LFunction`, `differentiable_LFunction`, `LFunction_modOne_eq`, `LFunction_changeLevel`, `gammaFactor`, `completedLFunction`, `LFunction_eq_completed_div_gammaFactor`, `rootNumber`, `IsPrimitive.completedLFunction_one_sub`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_ne_zero_of_one_le_re`, `riemannZeta_ne_zero_of_one_le_re`); `Mathlib/NumberTheory/LSeries/ZMod.lean` (imports `LSeries.RiemannZeta`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Gammaℝ`, `Gammaℝ_eq_zero_iff`).
- Davenport 2000 (*Multiplicative Number Theory*): the functional equation of primitive characters and the root number; \(L(1,\chi_{-4})=\pi/4\).
- This repository: `lean/Solution/Endgame.lean` (the lemmas of the endgame deduction).
- Community repository (repo-community), pull request #8, <https://github.com/leanprover-community/riemann-hypothesis/pull/8>: narrows the import of `Statements.lean` to `Mathlib.NumberTheory.LSeries.DirichletContinuation`.
- Archive: `src/Statements.lean` (`import Mathlib`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`).
