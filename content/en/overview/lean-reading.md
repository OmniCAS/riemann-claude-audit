For readers who do not read Lean: the five final statements read one by one as mathematics, the three Mathlib definitions they use, the four endgame statements we checked, and which files a human has to read and trust. A Lean proof establishes its statement and nothing else; if the statement is misread, the most reliable proof is of no use.

## The files a human reads

Only two statement files in `lean/` of this repository need a human reader; both import only Mathlib {{status:code-review}}:

- `Challenge/Final.lean`: the archive's five final statements and the four definitions they use, copied verbatim from the archive's `Statements.lean` and `Main.lean`, with the proofs replaced by `sorry`. It is the challenge file of the comparator configuration prepared for the whole development; that check was not run {{status:unverified}}.
- `Challenge/Endgame.lean`: the four endgame statements we checked, each with the half-plane non-vanishing as an explicit hypothesis \(h\).

The proof file `Solution/Endgame.lean` need not be read line by line: comparator checks that its statements are those of the challenge file, that the Lean kernel accepts the proofs, and that only the three standard axioms are used {{status:certified}}.

## Three Mathlib definitions

Each has a concept page: [[riemann-zeta-function|the zeta function]], [[dirichlet-character|Dirichlet characters]], [[dirichlet-l-function|Dirichlet L-functions]].

- `riemannZeta : ℂ → ℂ`: defined as `hurwitzZetaEven 0`. On \(\operatorname{Re}s>1\) it equals \(\sum_{n\ge1}n^{-s}\), elsewhere it is the meromorphic continuation; at the pole \(s=1\) a Lean function must still have a value, and Mathlib gives it a non-zero conventional one, so the condition \(s\neq1\) in the statements is harmless {{status:code-review}}.
- `DirichletCharacter ℂ N`: an abbreviation of `MulChar (ZMod N) ℂ`, a multiplicative character of \(\mathbb Z/N\mathbb Z\), equal to \(0\) on non-units. `χ.IsPrimitive` is defined as “the conductor equals \(N\)”; the trivial character is written `1`.
- `DirichletCharacter.LFunction χ s`: the unique meromorphic function that agrees with \(\sum_n\chi(n)n^{-s}\) where that converges (built as a linear combination of Hurwitz zeta functions); it needs `[NeZero N]`, that is \(N\ge1\). It is not Mathlib's `LSeries χ`, which is \(0\) on \(\operatorname{Re}s\le1\).

Mathlib writes the Riemann Hypothesis as the proposition `RiemannHypothesis`:

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

As mathematics: for every complex \(s\), if \(\zeta(s)=0\), \(s\) is not \(-2,-4,-6,\dots\), and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

## The five final statements

| Lean | As mathematics |
|---|---|
| `riemannHypothesis : RiemannHypothesis` | The Riemann Hypothesis above |
| `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | The same proposition, written out (the definition `RiemannZetaZerosOnLine` spells out the formula above) |
| `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | For every \(N\ge1\), every character \(\chi\) mod \(N\) (not necessarily primitive) and \(\operatorname{Re}s>\tfrac12\): if \(\chi\neq1\) or \(s\neq1\), then \(L(s,\chi)\neq0\) |
| `LFunction_eq_zero_re : DirichletLZerosOnLine` | For every character: \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) |
| `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | The same, for primitive characters |

The four definitions can be read verbatim in `Challenge/Final.lean`; the reader has to confirm that they say what their names say {{status:code-review}}. For example:

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

`∀ (N : ℕ) [NeZero N]` is “for every \(N\ge1\)”; `s.re` is the real part; the arrow `→` is “implies”; `χ ≠ 1 ∨ s ≠ 1` only excludes the trivial character at its pole.

## The four statements we checked

`Challenge/Endgame.lean` states four theorems in the namespace `RHAudit`: `endgame_riemannHypothesis`, `endgame_zeta_zeros_on_line`, `endgame_zeros_on_line_all`, `endgame_zeros_on_line_primitive`. Each has the same explicit hypothesis \(h\), the content of `DirichletLNonvanishingRightOfHalf` above; the conclusions are the Riemann Hypothesis, its written-out form, the critical line for all characters, and the critical line for primitive characters. comparator accepted them {{status:certified}}.

Read them carefully: these four theorems say “if \(h\) then the conclusion”; they do not prove \(h\). \(h\) is exactly the third final statement, the single deep statement of the development; that it holds in the Lean kernel rests on third-party reports only {{status:third-party}}.

## How to read

- `∀ x, P x`: for all \(x\); `∃ x, P x`: there is an \(x\); `¬`: not; `∧`, `∨`: and, or.
- `(_ : A)` inside a `∀` means “if \(A\)”.
- The type of a numeral comes from its context: in `1 / 2 < s.re`, `1 / 2` is the real number \(\tfrac12\).
- `theorem name : statement := proof`: read only the part between the colon and `:=`.
- `#print axioms name` lists the axioms a proof uses; our result and the third-party report both give only `propext`, `Classical.choice`, `Quot.sound`.

## What a human has to read and trust

A Lean proof can be trusted when three things hold: the statement and the definitions say what is meant (a human reads them); the kernel is sound (trust in Lean); only standard axioms are used (a machine check). For this development: we read the statements and the four definitions and found them faithful {{status:code-review}}; we checked the endgame {{status:certified}}; the kernel check of the whole development rests on third-party reports, and the official kernel's result was still pending {{status:third-party}}.

## Sources

- Mathlib: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `RiemannHypothesis`), `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`, `IsPrimitive`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`), commit `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1).
- This repository: `lean/Challenge/Final.lean`, `lean/Challenge/Endgame.lean`, `lean/comparator/endgame.json`.
- The archive: `src/Statements.lean`, `src/Main.lean`.
