## Statement

The fourth final theorem reads, in `src/Main.lean`,

```lean
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
```

Its type is defined in `src/Statements.lean`:

```lean
def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

Read as mathematics:

(S3) For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) (primitive or not) and every \(s\): if \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).

The quantifiers, the characters and the \(L\)-function are read as in [[final-statement-nonvanishing]].

### Why “zeros in the open strip”

The textbook generalised Riemann Hypothesis says that the non-trivial zeros of a primitive \(L\)-function lie on the critical line; for a primitive character, the non-trivial zeros are exactly the zeros in the open strip \(0<\operatorname{Re}s<1\) ([[grh-dirichlet]]). (S3) quantifies over all characters, and for an imprimitive character one cannot say “non-trivial zeros”: if \(\chi\) modulo \(N\) is induced by the primitive character \(\chi^*\), then

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]

and the extra Euler factors have infinitely many zeros on \(\operatorname{Re}s=0\), which are neither trivial nor on the critical line. “Zeros in the open strip” excludes exactly these: on \(0<\operatorname{Re}s<1\) we have \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\), the Euler factors do not vanish, and \(L(s,\chi)\) and \(L(s,\chi^*)\) have the same zeros in the open strip. So (S3) is equivalent to the statement for primitive characters, [[final-statement-critical-line-primitive]], neither stronger nor weaker.

### The Mathlib definitions used, and the conventional values

The constants are those of (S2): `DirichletCharacter`, `DirichletCharacter.LFunction` ([[mathlib-dirichlet-l-function]]) and `NeZero`. The open strip does not contain \(s=1\), so the statement touches no conventional value: on \(0<\operatorname{Re}s<1\), `DirichletCharacter.LFunction` is the classical analytic continuation.

## Example

Let \(\chi\) be the character modulo \(12\) induced by \(\chi_{-4}\). Since \(\chi_{-4}(3)=-1\),

\[
L(s,\chi)=L(s,\chi_{-4})\,(1+3^{-s}).
\]

The factor \(1+3^{-s}\) vanishes at \(s=(2k+1)\pi i/\log3\), the smallest being \(s\approx2.8596\,i\). This point lies on \(\operatorname{Re}s=0\), outside the open strip, and (S3) says nothing about it. The zeros in the open strip are those of \(L(s,\chi_{-4})\), the first at about \(\tfrac12+6.0209\,i\), on the line. Had (S3) been written “apart from the trivial zeros at the non-positive integers, the zeros lie on the line”, \(2.8596\,i\) would be a counterexample.

## Role in this problem

(S3) is one of the outputs of the endgame. In the code, `claimAll` is defined in `src/Supplements/Kernels/MainTheorems.lean` as the triple `⟨allChi, Claim.strip allChi, Claim.zeta allChi⟩`; `.2.1` takes its second component, `Claim.strip` of `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` applied to (S2). The argument of `Claim.strip` is: given a zero in the open strip with \(\operatorname{Re}s<\tfrac12\), pass through the Euler factors to the primitive character inducing \(\chi\), then reflect the zero to \(1-s\) by the functional equation of the completed \(L\)-function, contradicting (S2); the case \(\operatorname{Re}s>\tfrac12\) contradicts (S2) directly ([[critical-line-all]]). The file imports only Mathlib.

The derivation of (S3) from (S2) has been certified by this book with the comparator {{status:certified}} ([[endgame-reduction]]). As a theorem of the whole development, (S3) has only machine checks reported by others, which is the third-party label in the header; on the axis of written proof it is, like (S2), not traced ([[three-state-summary]]).

## Sources

- Archive: `src/Main.lean` (`LFunction_eq_zero_re`); `src/Statements.lean` (`DirichletLZerosOnLine`); `src/Supplements/Kernels/MainTheorems.lean` (`claimAll`); `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.strip`, `Claim.prim_zero`, `Claim.prim_reflect`, `Claim.factor_ne_zero`); `src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean` (`Claim.HalfPlane`, `Claim.Strip`).
- Mathlib (tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_changeLevel`, `LFunction_eq_completed_div_gammaFactor`, `IsPrimitive.completedLFunction_one_sub`).
- This repository: `lean/Challenge/Endgame.lean` (`RHAudit.endgame_zeros_on_line_all`), `lean/comparator/endgame.json`.
- Third-party machine checks: the MIT verification record (verify-mit-sutherland); see [third-party checks](#/third-party).
- Davenport 2000: induced characters and Euler factors. The numbers were computed by us with mpmath.
