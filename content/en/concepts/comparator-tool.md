## Content

The **comparator** is a checking program maintained by the Lean organisation. It answers the following question. There is a trusted **challenge** file, which imports only trusted libraries and states some theorems with `sorry` as proof; and there is an untrusted **solution**, which claims to prove them. How can one be sure, without reading the solution, that it proves exactly the statements of the challenge, uses only permitted axioms, and has proofs that the kernel accepts?

### The configuration

The comparator reads a JSON configuration. The one we used to check the endgame is

```json
{
    "challenge_module": "Challenge.Endgame",
    "solution_module": "Solution.Endgame",
    "theorem_names": [
        "RHAudit.endgame_riemannHypothesis",
        "RHAudit.endgame_zeta_zeros_on_line",
        "RHAudit.endgame_zeros_on_line_all",
        "RHAudit.endgame_zeros_on_line_primitive"
    ],
    "permitted_axioms": ["propext", "Quot.sound", "Classical.choice"],
    "enable_nanoda": false
}
```

It names the two modules, the theorems to compare and the permitted axioms ([[standard-axioms]]); when `enable_nanoda` is true, the independently implemented nanoda kernel checks everything a second time.

### The steps of the check

1. Build the challenge module in a sandbox and export it with [[lean4export]]: the theorems to compare, the permitted axioms, the primitive constants built into the kernel (addition, multiplication, greatest common divisor and other operations on natural numbers, for which the kernel has accelerated implementations), and every declaration these depend on.
2. Build the solution module in a sandbox and export it with the same list of names.
3. Statement comparison. For each theorem name, both sides must be theorems with the same name, universe parameters and type. The equality is syntactic: the exported terms are compared, and no definition is unfolded. The comparison then descends recursively through the constants occurring in the type: each must be identical on both sides, definitions together with their bodies. So a solution cannot replace the definition of `riemannZeta`, nor of any constant the statement uses indirectly. The theorems being compared are compared by type only, not by proof.
4. Axiom check. Starting from these theorems in the solution, walk through all constants their types and proofs use; every axiom met must be on the permitted list.
5. Kernel check. Replay the solution's export, declaration by declaration, into the Lean kernel starting from an empty environment (with nanoda first, if enabled). The export contains the entire dependency closure of the theorems, so what is checked is not only the last few steps but every declaration the proofs use, those of Mathlib included.

If all five steps pass, the program exits with status \(0\) and prints `Your solution is okay!`.

### What it guarantees, and on what assumptions

Under the following assumptions, every theorem on the list proves the same statement as in the challenge, uses only permitted axioms, and is accepted by the kernel: the challenge, its import closure and the build configuration are trustworthy; neither the solution nor any other potentially hostile file was compiled before the run, so that the challenge could not be tampered with during a build; the landrun sandbox works and the solution cannot escape it; the Lean kernel is correct (with nanoda enabled, it suffices that one of the two kernels is); the program is not run as a privileged user.

It does not guarantee that the statement of the challenge is the intended mathematical proposition. The comparator replaces the question “what does this huge development prove” by the question “what does this small file, which imports only Mathlib, say”, and the latter still has to be read by a person ([[statement-faithfulness]]).

### Why primitives and definitions are compared

If only the types of the theorems were compared, a solution could tamper with something else. In one of the comparator's own tests, the solution redefines `Nat.gcd` in `prelude` mode as the function that is constantly \(0\), and then uses the kernel's built-in evaluation of `Nat.gcd` to derive a contradiction and “prove” `False`. That is why the kernel's primitive constants are on the comparison list and must agree on both sides. Likewise, since the comparison does not unfold definitions, a challenge that uses a proposition constant defined by the development itself must write out that definition, and the comparator checks that the definitions agree on both sides ([[full-development-config]]).

## Example

Our check of the endgame is a complete instance. The challenge `Challenge/Endgame.lean` imports only Mathlib and states four theorems, each with half-plane non-vanishing as an explicit hypothesis; their conclusions are Mathlib's `RiemannHypothesis`, (S1) written out, the critical line for all characters, and the critical line for primitive characters. The solution `Solution/Endgame.lean` also imports only Mathlib; its proofs are adapted from the endgame files of the development. The comparator (tag v4.33.0, built with Lean v4.33.1) built, exported, compared, checked the axioms, replayed the solution in the kernel, and exited with status \(0\) {{status:certified}} ([[endgame-reduction]]).

Had one hypothesis of the solution read `1 / 2 ≤ s.re` instead of `1 / 2 < s.re`, step 3 would have reported a statement mismatch; had the solution finished a proof with an auxiliary proposition introduced by `axiom`, step 4 would have reported an illegal axiom. According to the comparator's source code, these two changes are stopped at the statement comparison and at the axiom check respectively; its own test projects contain examples of the same kind.

On macOS there is no landrun, and our run used a pass-through layer that isolates nothing. This is acceptable only because the solution is our own code; untrusted code must be checked in a real sandbox.

## Role in this problem

The book's only “certified” label comes from one comparator run: the endgame ([[endgame-reduction]]). For the whole development we wrote a configuration but did not run it ([[full-development-config]]). The `lake comparator` (v4.36.0) run on the whole development by others has, in the record we cite, passed the statement comparison and the axiom check, with the kernel stage still running {{status:third-party}}; there are also two independently implemented statement comparisons, see [[verified-compare-meaning]] and [the state of verification](#/verification-status). Among the four questions for testing an announced formal proof, the third, “does it prove the stated theorem”, is exactly the question the comparator answers ([[buzzard-four-questions]]).

## Common pitfalls

- **Thinking the comparator checks what the statement means.** It checks only that the two files state the same thing; whether the challenge states the Riemann Hypothesis must be read by a person.
- **Thinking it checks only the last step.** The kernel replays the entire dependency closure of the solution.
- **Thinking the comparison unfolds definitions.** It is syntactic; two forms of one proposition, such as (S1) and (S1′), are two different statements to the comparator.
- **Thinking a pass means the mathematics is understood.** A pass concerns the axis of machine checking, not whether there is a readable written proof ([[three-state-summary]]).

## Sources

- comparator: <https://github.com/leanprover/comparator>, tag v4.33.0, commit `3927ad38`: `README.md` (configuration, assumptions and guarantees, definition holes), `Main.lean` (building, exporting, the list of primitive constants, the kernel replay), `Comparator/Compare.lean` (statement comparison), `Comparator/Axioms.lean` (axiom check), `tests/projects/` (`simple_mismatch`, `simple_axiom_issue`, `simple_kind_mismatch`, `primitive_issue`).
- lean4export: <https://github.com/leanprover/lean4export>, tag v4.33.0, commit `15f6055e`.
- This repository: `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`, `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/scripts/comparator/`, `lean/README.md`; run on 2026-11-22.
- Lean community documentation “Did you prove it?”, <https://leanprover-community.github.io/did_you_prove_it.html>; the four methodological questions: blog-xena-checked-in-lean.
- Runs by others: the MIT verification record (verify-mit-sutherland).
