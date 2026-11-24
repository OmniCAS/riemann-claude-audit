# Kernel checks for the claimed Lean proof of the Riemann Hypothesis

This Lake project checks, with [comparator](https://github.com/leanprover/comparator), one part of
the claimed Lean 4 proof of the Riemann Hypothesis (Levent Alpöge, Nov 2026), distributed as
`lean.tar.gz`, SHA-256 `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc`.

Pins (the same as the archive): toolchain `leanprover/lean4:v4.33.1`; Mathlib
`0df444a360eaa60ab8c11dca51a86af692955474` (= Mathlib tag `v4.33.1`); comparator and lean4export at
tag `v4.33.0` (neither repository has a `v4.33.1` tag), built with toolchain v4.33.1 (see
`scripts/comparator/setup.sh`).

## What the endgame check certifies

The archive derives its five final statements (`src/Main.lean`, `src/Statements.lean`) from a
single deep statement, the non-vanishing of every Dirichlet `L`-function on the half-plane
`re s > 1/2`:

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

`Challenge/Endgame.lean` states, in namespace `RHAudit`, that this statement (an explicit
hypothesis `h`) implies

| theorem | conclusion |
|---|---|
| `endgame_riemannHypothesis` | Mathlib's `RiemannHypothesis` |
| `endgame_zeta_zeros_on_line` | every nontrivial zero of `riemannZeta` (not a trivial zero, `s ≠ 1`) has `re s = 1/2` |
| `endgame_zeros_on_line_all` | every zero of `L(χ, s)` with `0 < re s < 1` has `re s = 1/2`, for every Dirichlet character |
| `endgame_zeros_on_line_primitive` | the same for primitive characters |

(The fifth final statement of the archive is the hypothesis itself.) `Solution/Endgame.lean` proves
them with Mathlib only; the proofs are adapted from the archive's
`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`, `.../CritLine.lean` and
`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (which itself imports only
Mathlib). comparator checks that the Solution states exactly the Challenge statements, that the
Lean kernel accepts the proofs, and that only `propext`, `Quot.sound`, `Classical.choice` are used.

**This certifies only the short reduction from the half-plane statement to the final
statements. It does NOT check the half-plane statement itself**, which is where all the depth of
the claimed proof lies (the archive's ~175,000-file development). The check is equally valid
whether that statement is true or false.

## Rerunning the endgame check

```sh
export PATH=$HOME/.elan/bin:$PATH
cd lean
lake exe cache get                                  # Mathlib build cache
lake build Challenge Solution
scripts/comparator/setup.sh                         # clone and build comparator, lean4export into .tools/
scripts/comparator/run.sh comparator/endgame.json   # or scripts/comparator/run-all.sh
lake env lean scripts/PrintAxioms.lean              # expected output: comparator/endgame-axioms.txt
```

`lake build Checks` also builds `Checks/EndgameCoversFinal.lean`, which shows that the four
certified theorems, with the archive's deep statement `DirichletLNonvanishingRightOfHalf` (copied
verbatim in `Challenge/Final.lean`) as hypothesis, give exactly the archive's five final statements;
the fifth is the hypothesis itself.

Success is exit status 0 and the final line `Your solution is okay!`. Without `landrun` (macOS),
`run.sh` uses `scripts/comparator/landrun-passthrough`, which does **no** sandboxing; that is
acceptable here only because the Solution is this repository's own code.

## The full-development check (prepared, NOT run here)

`Challenge/Final.lean` holds the archive's five final statements, copied verbatim from
`src/Statements.lean` (the four definitions) and `src/Main.lean` (the five theorem statements),
with `sorry` proofs and only Mathlib imported. The definitions are kept rather than unfolded
because comparator compares statements syntactically and the archive's `Main` states its theorems
with these constants; comparator then also checks that the archive's definitions are identical to
the ones in `Challenge/Final.lean`. `comparator/full-development.json` runs it against the archive's
module `Main`, with the same axioms and `enable_nanoda: true` (a second, independent kernel).

To run it (expect a machine with more than about 170 GB of RAM; the archive is untrusted code, so use Linux
with the real `landrun`, in a disposable VM or container, never the pass-through shim):

1. Check `sha256sum lean.tar.gz` against the hash above and extract it into a fresh directory;
   call its `lean/` directory `$ARCHIVE` (it has `lakefile.toml`, `lean-toolchain`, `src/`).
2. Copy `Challenge/Final.lean` to `$ARCHIVE/src/Challenge/Final.lean`, copy
   `comparator/full-development.json` to `$ARCHIVE/`, and add to `$ARCHIVE/lakefile.toml`:
   ```toml
   [[lean_lib]]
   name = "Challenge"
   globs = ["Challenge.+"]
   ```
3. In `$ARCHIVE`: `lake exe cache get`, then `lake build` (the whole development) and
   `lake build Challenge.Final`.
4. Build the tools: `COMPARATOR_TOOLS_DIR=$TOOLS scripts/comparator/setup.sh` from this project,
   and `nanoda_bin` from [nanoda_lib](https://github.com/ammkrn/nanoda_lib)
   (`cargo build --release`).
5. In `$ARCHIVE`:
   ```sh
   export COMPARATOR_LANDRUN=$(command -v landrun)
   export COMPARATOR_LEAN4EXPORT=$TOOLS/lean4export/.lake/build/bin/lean4export
   export COMPARATOR_NANODA=/path/to/nanoda_lib/target/release/nanoda_bin
   lake env $TOOLS/comparator/.lake/build/bin/comparator full-development.json
   ```
   Success is exit status 0 and the final line `Your solution is okay!`.

Only that run would check the deep statement. It has not been performed in this repository.

## Files

- `lakefile.toml`, `lean-toolchain`, `lake-manifest.json`: the Lake project (libraries `Challenge`, `Solution`)
- `Challenge/Endgame.lean`, `Solution/Endgame.lean`: the endgame statements and their proofs
- `Challenge/Final.lean`: the archive's final statements (for the full-development check)
- `comparator/endgame.json`, `comparator/full-development.json`: comparator configurations
- `comparator/endgame-axioms.txt`: `#print axioms` output for the four Solution theorems
- `scripts/comparator/`: `setup.sh`, `run.sh`, `run-all.sh`, `landrun-passthrough`
- `scripts/PrintAxioms.lean`: prints the axioms of the Solution theorems
