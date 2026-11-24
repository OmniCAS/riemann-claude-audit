## Statement

The fifth final theorem reads, in `src/Main.lean`,

```lean
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

Its type is defined in `src/Statements.lean`:

```lean
def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

Read as mathematics:

(S4) For every \(N\ge1\), every primitive Dirichlet character \(\chi\) modulo \(N\) and every \(s\): if \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\), then \(\operatorname{Re}s=\tfrac12\).

This is the standard textbook form of the [[grh-dirichlet|generalised Riemann Hypothesis for Dirichlet L-functions]]: for a primitive character, the non-trivial zeros are exactly the zeros in the open strip. It differs from [[final-statement-critical-line-all]] only by the hypothesis “primitive”, and the two are equivalent, for the reason given on that page.

### The definition of primitive

Mathlib's `DirichletCharacter.IsPrimitive χ` is defined as `conductor χ = N`: the conductor of the character, the least \(d\mid N\) through which it factors via \(\mathbb Z/d\mathbb Z\), equals the modulus. This agrees with the classical definition. The trivial character modulo \(1\) has conductor \(1\) and is primitive, so (S4) with \(N=1\) says that the zeros of \(\zeta\) in the open strip lie on the line, which by classical facts is equivalent to (S1). The trivial character modulo \(N>1\) is not primitive.

### The Mathlib definitions used, and the conventional values

Besides the constants used by (S3), there are `DirichletCharacter.IsPrimitive` and `DirichletCharacter.conductor` (`Mathlib.NumberTheory.DirichletCharacter.Basic`). As for (S3), the open strip does not contain \(s=1\), and the statement touches no conventional value ([[statement-conventions]]).

## Example

There are \(\varphi(12)=4\) characters modulo \(12\): the trivial character (conductor \(1\)), the character induced by \(\chi_{-4}\) (conductor \(4\)), the character induced by \(\chi_{-3}\) (conductor \(3\)), and \(\chi_{12}=\chi_{-4}\chi_{-3}\), the Kronecker symbol \(\bigl(\tfrac{12}{\cdot}\bigr)\), which takes the values \(1,-1,-1,1\) on \(n\equiv1,5,7,11\pmod{12}\) and has conductor \(12\). So (S4) with \(N=12\) concerns only \(\chi_{12}\), while (S3) concerns all four; the zeros in the open strip of the other three are those of \(\zeta\), \(L(s,\chi_{-4})\) and \(L(s,\chi_{-3})\), already covered by (S4) with \(N=1,4,3\). One zero of \(L(s,\chi_{12})\) is at about \(\tfrac12+3.8046\,i\).

## Role in this problem

In the code, `critAll` is defined in `src/Supplements/Kernels/MainTheorems.lean` and passes (S2) to `Formalism.VW.critLine` in `src/Formalism/GammaFactorNonvanishing/CritLine.lean`. Its argument does not go through induced characters: if \(\chi\) is primitive, \(L(s,\chi)=0\) and \(0<\operatorname{Re}s<\tfrac12\), then, since the gamma factor does not vanish on \(\operatorname{Re}s>0\), the completed \(L\)-function vanishes at \(s\); \(\chi^{-1}=\bar\chi\) is primitive as well, and the functional equation gives \(L(1-s,\bar\chi)=0\) with \(\operatorname{Re}(1-s)>\tfrac12\), contradicting (S2); the case \(\operatorname{Re}s>\tfrac12\) contradicts (S2) directly ([[critical-line-all]]).

The derivation of (S4) from (S2) has been certified by this book with the comparator {{status:certified}} ([[endgame-reduction]]). As a theorem of the whole development, (S4) has only machine checks reported by others, which is the third-party label in the header; on the axis of written proof it is not traced, since it presupposes (S2) ([[three-state-summary]]). On the GRH side there is one more third-party machine check: (S4) has been proved equivalent to an independently written GRH statement, and the statement comparison passed with that statement as the challenge ([[claimed-theorem]]).

## Sources

- Archive: `src/Main.lean` (`LFunction_eq_zero_re_of_isPrimitive`); `src/Statements.lean` (`PrimitiveDirichletLZerosOnLine`); `src/Supplements/Kernels/MainTheorems.lean` (`critAll`); `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`Formalism.VW.critLine`, `Formalism.VW.gammaFactor_ne_zero`).
- Mathlib (tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter.IsPrimitive`, `DirichletCharacter.conductor`, `conductor_inv`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_eq_completed_div_gammaFactor`, `IsPrimitive.completedLFunction_one_sub`).
- This repository: `lean/Challenge/Endgame.lean` (`RHAudit.endgame_zeros_on_line_primitive`), `lean/comparator/endgame.json`.
- Equivalence with an independent GRH statement and the comparison against it: repo-community-issue34, repo-formal-conjectures-grh, repo-community-pr88. Third-party machine checks: the MIT verification record (verify-mit-sutherland).
- Davenport 2000: primitive characters, conductors, the functional equation. The numbers were computed by us with mpmath.
