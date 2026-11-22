The table is taken from the MIT verification record (its state at 04:35 UTC on 2026-11-22). The archive SHA-256 checked there agrees with the one we downloaded ([sources, versions and hashes](#/provenance)); we have reproduced none of the items {{status:third-party}}.

| Step | Status |
|---|---|
| Build all 175,187 modules with `lean` | Passed, 0 errors |
| `#print axioms` for the five theorems | Passed: `[propext, Classical.choice, Quot.sound]` |
| Mathlib `.olean` files against the official cache | \(8,322 + 378\) files byte-identical |
| Offline sandbox `lake build Main` | Passed; export of 61,570,595,788 bytes, identical to the published export |
| Sandbox `.olean` files against the manifest | \(175,186 / 175,187\) identical (`LocModel.olean` is non-deterministic: a 38-byte difference in bound variable names; the export is unaffected) |
| `leanchecker` per-module kernel replay | \(175,187 / 175,187\) passed |
| nanoda (full export) | Accepted, 80 threads, 27 min 42 s |
| lean4lean (per module) | 175,187 passed (5 modules after raising the fuel limit) |
| con-leche `--verified` (full export) | Accepted, 1,468,418 declarations |
| con-leche `--compare`, con-ron `--compare` | Accepted: all five theorems established by the solution |
| Official Lean default kernel and paranoid kernel (full export) | **Running, no result yet** |
| `lake comparator` (v4.36.0), full run | **Running**: statement comparison and axiom check passed in one run, kernel stage not finished |

## A difference in wording

The community blog (2026-11-21) says the development has been checked by several checkers "including the official Lean kernel". The MIT record, which is later, lists the official kernel on the full export as still running; the `leanchecker` that passed in the record is a per-module replay. The two are worded inconsistently, and we follow the record {{status:third-party}}.

## What these checks show

If the official kernel also accepts the full export, then, granted the soundness of the Lean kernel, the five final statements are established, independently of whether the intermediate definitions mean what their names suggest {{status:paper}}. They do not show that intermediate statements named after classical theorems are those theorems, that the argument can be compressed into a humanly checkable proof, or which of the 17 million lines are logically necessary {{status:paper}}.

## Sources

- The MIT verification record: Andrew Sutherland, <https://math.mit.edu/~drew/grh/>; we cite its state of 2026-11-22 04:35 UTC (lean4lean at commit `67f63b0c`, `lake comparator` v4.36.0).
- The community blog: Lean community blog post, 2026-11-21, <https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>.
