## Content

The book wrote a comparator configuration for the whole archive, but did not run it {{status:unverified}}. It uses the same tool as the endgame check that was run ([[endgame-reduction]]); the difference is the solution. In the endgame check the solution is the book's own proof, which imports only Mathlib; here the solution is the archive's module `Main`, that is, the whole untrusted code.

The configuration reads:

```json
{
  "challenge_module": "Challenge.Final",
  "solution_module": "Main",
  "theorem_names": ["riemannHypothesis", "riemannZeta_eq_zero_re",
    "LFunction_ne_zero_of_half_lt_re", "LFunction_eq_zero_re",
    "LFunction_eq_zero_re_of_isPrimitive"],
  "permitted_axioms": ["propext", "Quot.sound", "Classical.choice"],
  "enable_nanoda": true
}
```

The challenge module imports only Mathlib and copies verbatim the archive's file defining four propositions and its file stating the five theorems, with the proofs replaced by `sorry`. The comparator checks three things: that the types of these five names in the solution are literally those of the challenge; that the kernel accepts the solution's proofs (with nanoda run as a second kernel); and that the proofs use only the three standard axioms.

### Why the four definitions are kept

The comparator compares types syntactically, without unfolding definitions. The archive's final theorems have the form `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine`, whose type is a propositional constant defined by the archive itself. If the challenge file unfolded the definitions into the theorems, its types would differ from the solution's and the comparison would fail; so the challenge must use constants of the same names and give their definitions, and the comparator checks that the solution's definitions are the same. The price is that whoever reads the challenge file must confirm that these four definitions say what their names claim ([[statement-faithfulness]]). The community repository's challenge file does the same for the same reason; the four definitions and five statements of the two files are literally identical, and they differ only slightly in how the proofs are left out.

## Evidence and scope

It was not run for reasons of resources and of safety. According to the third-party records, building the whole archive takes from several hundred to over a thousand core-hours (about an hour on 8 machines of 192 cores, about 6.7 hours on one 94-core virtual machine), the export takes more than an hour on one thread with a peak memory of about 163 GB, and nanoda checking the complete export peaks at about 89 GB ([[verification-timeline]]); so it needs a machine with about 170 GB of memory or more. The archive is untrusted code, and building it runs its metaprograms, so it should be run in a disposable Linux virtual machine or container with the real landrun or equivalent isolation, not with the pass-through layer the book used on macOS for the endgame ([[third-party-build]]).

Even if this check ran successfully, what it would add on the axis of machine checking is only one reproduction by the book itself: the same statement comparison and kernel checks have been done several times by third parties, the official kernel's pass over the complete export being still under way ([[official-kernel-pending]], [[independent-checker-results]]). It does not check the meaning of any intermediate statement.

## Role in this problem

The book's certification covers only the endgame: from the single deep statement of non-vanishing in the half-plane to RH and the critical-line statements. The deep statement itself has only third-party checking on the axis of machine checking. Running this configuration would extend the book's own certification from the endgame to the whole archive; it is the concrete form of the item "reproduce the third-party checks locally" among the [open questions](#/open-questions). The steps are in this repository's instructions ([our comparator check](#/our-check)).

## Sources

- This repository: `lean/comparator/full-development.json`; `lean/Challenge/Final.lean` (its header explains why the definitions are kept); `lean/README.md`, section "The full-development check" (steps and resources).
- Archive (alpoge-lean-archive): `src/Statements.lean`, `src/Main.lean`.
- Community repository: `src/Challenge.lean` and `comparator.json` of repo-community (external kernels: the official paranoid kernel and nanoda).
- Resources: verify-mit-sutherland; repo-community-notes, section "Building"; zm-sutherland-nanoda.
- How the comparator works: the documentation of the Lean community's comparator repository; see [[comparator-tool]].
