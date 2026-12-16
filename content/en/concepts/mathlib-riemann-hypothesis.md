## Definition

**December 2026.** Family 384 reaches the same Mathlib statement. Keep the namespaces of the two developments separate. [Number-field guide](#/openai/lean)

In the Mathlib version pinned by this book (the same version the archive uses, see Sources), the file `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` reads, verbatim:

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

(The docstring above it says that constructing a term of this type is worth a million dollars.) In mathematics:

\[
\forall s\in\mathbb C:\qquad \zeta(s)=0,\quad s\notin\{-2,-4,-6,\dots\},\quad s\neq1\ \Longrightarrow\ \operatorname{Re}s=\tfrac12 ,
\]

where \(\zeta\) is Mathlib's `riemannZeta` ([[mathlib-riemann-zeta]]). An anonymous binder of the form `(_ : P)` is an implication: it is the same type as `P → …`.

**Reading each part.**

| Lean | Mathematical meaning | Remark |
|---|---|---|
| `∀ (s : ℂ)` | for every complex \(s\) | not restricted to the critical strip; zeros outside it are handled by the next two conditions |
| `riemannZeta s = 0` | \(\zeta(s)=0\) | `riemannZeta` is a total function \(\mathbb C\to\mathbb C\): equal to \(\sum n^{-s}\) on \(\operatorname{Re}s>1\), the continuation elsewhere, and a conventional value at \(s=1\) |
| `¬∃ n : ℕ, s = -2 * (n + 1)` | \(s\) is not \(-2,-4,-6,\dots\) | \(n\) is a natural number cast to \(\mathbb C\); \(n=0\) gives \(-2\), so \(s=0\) is not excluded, but it is not a zero anyway (\(\zeta(0)=-\tfrac12\)) |
| `s ≠ 1` | \(s\neq1\) | excludes the pole; since the conventional value is non-zero, this clause is in fact redundant |
| `s.re = 1 / 2` | \(\operatorname{Re}s=\tfrac12\) | `s.re : ℝ`, so `1 / 2` is real division and equals \(0.5\); only in \(\mathbb N\) would `1 / 2` be 0 |

**Comparison with the classical statement.** The classical [[riemann-hypothesis|Riemann Hypothesis]] says that the nontrivial zeros of \(\zeta\) lie on \(\operatorname{Re}s=\tfrac12\). By the functional equation the zeros in \(\operatorname{Re}s<0\) are only the trivial zeros \(-2,-4,\dots\) ([[trivial-zeros]]), and there are no zeros on \(\operatorname{Re}s\ge1\) or on \(\operatorname{Re}s=0\); so “all zeros other than the trivial ones” are the zeros in the critical strip, and Mathlib's definition is equivalent to the classical statement. This equivalence is classical and independent of the development.

## Intuition

Formalising a conjecture is hard not in its mathematics but in its edge cases: where the function is defined, which points to exclude, what type a constant has. Mathlib's functions are total, so `riemannZeta 1` has a value too; the statement must therefore say \(s\neq1\), otherwise, should the conventional value happen to be 0, the proposition would be false because \(\operatorname{Re}1=1\neq\tfrac12\). The current conventional value \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) is non-zero (`riemannZeta_one`, `riemannZeta_one_ne_zero`), so the condition \(s\neq1\) is vacuous, but writing it makes the definition independent of the convention ([[mathlib-junk-values]]). Likewise the trivial zeros must be excluded explicitly, or the proposition is false because \(\zeta(-2)=0\).

The value of this definition is that it is **public**: it is written in Mathlib, which anyone can read, independently of this development. The type of the development's first final theorem is this very constant, so a reviewer can tell what is claimed without reading the development's 175,187 files ([[statement-faithfulness]]).

## Examples

**The five final statements side by side.** The development ends in the five theorems of `src/Main.lean`; the types of the last four are definitions in `src/Statements.lean` written with Mathlib only ([[main-file]]). The left column gives the archive's names, the right column the corresponding theorem checked here under the explicit hypothesis \(h\) (which is the proposition (S2) itself):

| | Archive theorem : type | Mathlib names used | Theorem certified here (hypothesis \(h\)) |
|---|---|---|---|
| (S1) | `riemannHypothesis : RiemannHypothesis` | `RiemannHypothesis`, `riemannZeta` | `RHAudit.endgame_riemannHypothesis` |
| (S1′) | `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | `riemannZeta` | `RHAudit.endgame_zeta_zeros_on_line` |
| (S2) | `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | `DirichletCharacter`, `DirichletCharacter.LFunction`, `NeZero` | (the hypothesis \(h\) itself) |
| (S3) | `LFunction_eq_zero_re : DirichletLZerosOnLine` | as above | `RHAudit.endgame_zeros_on_line_all` |
| (S4) | `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | also `DirichletCharacter.IsPrimitive` | `RHAudit.endgame_zeros_on_line_primitive` |

The definition of (S1′) is

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

It differs from `RiemannHypothesis` only in notation: arrows instead of anonymous binders, and the cast `(n : ℂ)` written out. This book's solution proves `endgame_zeta_zeros_on_line` simply as `endgame_riemannHypothesis h`, which the kernel accepts, so the two are definitionally equal {{status:certified}}. The development also has a copy of its own, `Claim.Zeta`, and proves `Claim.zeta_iff : Zeta ↔ RiemannHypothesis` by `Iff.rfl` {{status:code-review}}. So the five theorems state only four distinct propositions.

**Name resolution.** `Main.lean` has no `open` and no namespace; its `RiemannHypothesis` resolves to Mathlib's `_root_.RiemannHypothesis`, and no declaration, `export`, `notation`, `macro` or `syntax` anywhere in the archive introduces an identifier of the same name {{status:code-review}} ([[statement-resolution-check]]).

## Role in this problem

**The type of (S1) is this definition.** The exact meaning of “the development's claimed RH” is: the archive contains a theorem `riemannHypothesis` whose type is Mathlib's `RiemannHypothesis` and whose proof term is `rhOfAll` {{status:code-review}} ([[final-statement-rh]], [[claimed-theorem]]).

**What this book has certified.** In a challenge file that imports only Mathlib, this book states four statements, each with the half-plane non-vanishing as the explicit hypothesis \(h\):

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

The comparator confirms that the solution states exactly the challenge statements, that the Lean kernel accepts the proofs, and that the only axioms are `propext`, `Classical.choice`, `Quot.sound` {{status:certified}} ([[endgame-reduction]]). A further Lean file confirms that these four theorems give exactly the archive's five final statements {{status:certified}} ([[endgame-reduction]]). This certifies only the reduction from the deep statement to the final statements; the check holds equally whether the deep statement is true or false.

**What rests on third-party checks only.** The deep statement itself, the archive's `LFunction_ne_zero_of_half_lt_re` ([[zf-statement]]), and with it the five final theorems as a whole: the build of all modules, the module-by-module kernel replay, several independent checkers and `#print axioms` are reported to pass by others {{status:third-party}} ([[third-party-build]], [[independent-checker-results]], [[print-axioms]]). The official kernel's check of the full export was still running in the record cited here {{status:unverified}} ([[official-kernel-pending]]). The comparator configuration this book prepared for the whole development is written but has not been run {{status:unverified}}.

**So the status of (S1) is “third-party”.** A conclusion carries the weakest label among the steps it depends on: the endgame is certified, the deep statement has third-party checks only, so together they can only be labelled third-party. RH remains an open problem, and what the development offers is a claimed proof.

## Common pitfalls

- **Reading “third-party” as “certified”.** Checks reported by others, even kernel replays, are labelled third-party here; certified is reserved for this book's own comparator runs.
- **Taking \(s\neq1\) as substantive.** In this Mathlib version \(\zeta(1)\neq0\), so this clause excludes no zero; it only insures against the convention.
- **Thinking that `-2 * (n + 1)` misses a trivial zero.** \(n\) starts at 0, so the excluded points are \(-2,-4,\dots\), exactly all the trivial zeros; \(s=0\) is not a zero.
- **Thinking that the statement is only about the critical strip.** The definition quantifies over every complex \(s\); that there are no other zeros outside the strip is a property of \(\zeta\), not an assumption of the definition.
- **Thinking that Mathlib's RH contains GRH.** `RiemannHypothesis` is about \(\zeta\) only; the statements (S2)–(S4) about Dirichlet L-functions are written separately by the development in `Statements.lean`, with Mathlib's `DirichletCharacter.LFunction` ([[grh-dirichlet]]).
- **Thinking that the kernel guarantees faithfulness.** The kernel only guarantees that the type of the proof term is this constant; whether the constant is the Riemann Hypothesis has to be checked by reading the definition. That is what this page does.

## Sources

- Mathlib: commit `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1, the archive's pinned version). `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`, `riemannZeta`, `riemannZeta_neg_two_mul_nat_add_one`, `riemannZeta_zero`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`).
- Titchmarsh 1986 (E. C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., Oxford): functional equation and trivial zeros.
- Archive: `src/Main.lean` (the five theorems), `src/Statements.lean` (the four definitions), `src/Supplements/Kernels/MainTheorems.lean` (`rhOfAll`, `allChi`, `critAll`, `claimAll`), `src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean` (`Claim.Zeta`), `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta_iff`).
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`, `lean/Challenge/Final.lean`, `lean/comparator/full-development.json`; the coverage file `projects/11-22-riemann-claude-audit/playground/EndgameCoversFinal.lean`; this book's run on 2026-11-22.
- The MIT verification record (Andrew Sutherland, verify-mit-sutherland, <https://math.mit.edu/~drew/grh/>), as of 2026-11-22 04:35 UTC: build, `leanchecker`, nanoda, lean4lean, `--compare` of con-leche and con-ron, official kernel still running.
- Discussion of the change to the docstring of `RiemannHypothesis` in Mathlib: repo-mathlib-rh-doc.
