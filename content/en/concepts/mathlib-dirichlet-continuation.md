## Statement

At the pinned Mathlib commit, the files `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` and `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` prove the following for every \(N\ge1\) (in Lean the instance argument `[NeZero N]`) and every [[dirichlet-character|Dirichlet character]] \(\chi\) modulo \(N\) (primitive or not). Write \(L(s,\chi)\) for `DirichletCharacter.LFunction χ s` ([[mathlib-dirichlet-l-function]]).

1. **Differentiability.** If \(\chi\) is non-principal, \(L(\cdot,\chi)\) is differentiable everywhere on \(\mathbb C\) (`differentiable_LFunction`); in general it is differentiable at \(s\) whenever \(s\neq1\) or \(\chi\) is non-principal (`differentiableAt_LFunction`).
2. **Change of modulus.** If \(M\mid N\), \(\chi\) is a character modulo \(M\) and \(\chi_N\) the character modulo \(N\) it induces, then, when \(\chi\) is non-principal or \(s\neq1\),
\[
L(s,\chi_N)=L(s,\chi)\prod_{p\mid N}\bigl(1-\chi(p)p^{-s}\bigr)
\]
(`LFunction_changeLevel`; the factors at primes dividing \(M\) equal \(1\)).
3. **The completed \(L\)-function.** The gamma factor `gammaFactor χ s` is \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) for even characters and \(\Gamma_{\mathbb R}(s+1)\) for odd ones. The completed \(L\)-function \(\Lambda(s,\chi)\) (`completedLFunction`) satisfies \(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\) whenever \(s\neq0\) or \(N\neq1\) (`LFunction_eq_completed_div_gammaFactor`).
4. **Functional equation.** If \(\chi\) is primitive, then for every \(s\)
\[
\Lambda(1-s,\chi)=N^{s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},
\]
where \(\tau(\chi)\) is the [[gauss-sum|Gauss sum]] and \(\mathfrak a\in\{0,1\}\) according as \(\chi\) is even or odd (`IsPrimitive.completedLFunction_one_sub`, `rootNumber`).
5. **Non-vanishing on \(\operatorname{Re}s\ge1\).** If \(\chi\) is non-principal or \(s\neq1\), and \(\operatorname{Re}s\ge1\), then \(L(s,\chi)\neq0\) (`LFunction_ne_zero_of_one_le_re`).

Compared with the textbooks there are two differences: Mathlib's completed \(L\)-function has no factor \(N^{s/2}\), so \(N^{s-1/2}\) appears on the right of the functional equation; and the gamma factor of odd characters is \(\Gamma_{\mathbb R}(s+1)\), which differs from the textbook \((N/\pi)^{(s+1)/2}\Gamma(\tfrac{s+1}2)\) only by an exponential factor. Both give the same [[functional-equation-dirichlet|functional equation]].

Item 3 is written as a division rather than a product so that it holds at the poles of the gamma factor as well. In Lean \(x/0=0\), and Mathlib gives \(\Gamma\) the value \(0\) at its poles \(0,-1,-2,\dots\), so \(\Gamma_{\mathbb R}(-2n)=0\). At these points the division gives \(0\); for even non-principal characters \(L\) has exactly its [[trivial-zeros|trivial zeros]] there, so the conventional value agrees with the true one. The only exception is \(N=1\), \(s=0\): \(\zeta(0)=-\tfrac12\neq0\), while \(\Lambda(0)/\Gamma_{\mathbb R}(0)\) is \(0\) in Lean. The condition "\(s\neq0\) or \(N\neq1\)" excludes exactly this point.

## Example

The functional equation modulo \(4\) at \(s=1\), by hand. Let \(\chi_{-4}\) be the non-principal character modulo \(4\): primitive, odd and real, so \(\chi_{-4}^{-1}=\chi_{-4}\), \(\mathfrak a=1\) and \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+1)\).

- \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\) and \(\Gamma_{\mathbb R}(2)=\pi^{-1}\Gamma(1)=\tfrac1\pi\), so \(\Lambda(1,\chi_{-4})=\tfrac14\).
- \(L(0,\chi_{-4})=-\tfrac14\sum_{a=1}^{4}a\,\chi_{-4}(a)=-\tfrac14(1-3)=\tfrac12\) and \(\Gamma_{\mathbb R}(1)=\pi^{-1/2}\Gamma(\tfrac12)=1\), so \(\Lambda(0,\chi_{-4})=\tfrac12\).
- \(\tau(\chi_{-4})=\sum_a\chi_{-4}(a)e^{2\pi ia/4}=i-(-i)=2i\) and \(\varepsilon(\chi_{-4})=\tfrac{2i}{i\cdot2}=1\).

At \(s=1\) the functional equation requires \(\Lambda(0,\chi_{-4})=4^{1/2}\cdot1\cdot\Lambda(1,\chi_{-4})=2\cdot\tfrac14=\tfrac12\), in agreement with the left side.

Next, the exceptional point of the division form. Take \(N=1\), \(s=0\): \(\Lambda(0)\) is a finite number in Lean and \(\Gamma_{\mathbb R}(0)\) is \(0\), so \(\Lambda(0)/\Gamma_{\mathbb R}(0)=0\neq\zeta(0)=-\tfrac12\). Take the principal character \(\chi_0\) modulo \(2\) at \(s=0\): by item 2, \(L(0,\chi_0)=\zeta(0)(1-2^{0})=0\), in agreement with the \(0\) given by the division, so for \(N\neq1\) the point \(s=0\) need not be excluded.

## Role in this problem

`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero` in `Lib/Analytic/ZeroSymmetry.lean` uses only items 2–4: it passes to the primitive character inducing \(\chi\), goes over to the completed \(L\)-function by the division form, and reflects a zero \(s\) to \(1-s\) by the functional equation of the primitive character (Proposition 6 of [[endgame-reduction]]). `New.grh` in `New/Reduction/OneSidedBound.lean` uses item 2 to lift a character modulo \(q\) to modulus \(18480q\), and item 5 for \(s=1\) ([[final-statement-nonvanishing]]). The \(L(s,\chi)\) of the final statements (S2)–(S4) is this `LFunction`: defined for every character, and the true analytic continuation in the open strip.

## Sources

- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`differentiableAt_LFunction`, `differentiable_LFunction`, `LFunction_changeLevel`, `gammaFactor`, `completedLFunction`, `LFunction_eq_completed_div_gammaFactor`, `rootNumber`, `IsPrimitive.completedLFunction_one_sub`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_ne_zero_of_one_le_re`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Gammaℝ`, `Gammaℝ_eq_zero_iff`); `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`conductor_inv`).
- Lean, at commit `72fead10`: `Lib/Analytic/ZeroSymmetry.lean` (`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`), `New/Reduction/OneSidedBound.lean` (`New.grh`).
- Davenport 2000 (*Multiplicative Number Theory*): the functional equation and root number of primitive characters; \(L(1,\chi_{-4})=\pi/4\).
