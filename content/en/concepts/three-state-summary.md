## Content

For every claim about this development, this book records how far it has been checked on two axes. The axes are compared separately and are not merged into one line ([status labels and how to read them](#/statuses)).

- **Machine checking**: certified ＞ third-party. Certified means that a comparator run of our own passed ([[comparator-tool]]); third-party means builds, kernel replays, independent checkers and statement comparisons reported by others and not reproduced by us.
- **Written proof and tracing**: text reconstruction ＞ code review ＞ not traced. Text reconstruction means there is a readable written argument; where this book itself writes out a complete proof, the text says “the book gives a complete proof”. Code review means we have read the derivation in the code but not written it as a mathematical proof. Not traced means no written argument has yet followed the step down to the code.

On each axis, a conclusion takes the weakest of the steps it depends on. Below we give first the endgame and the deep statement, then the route part by part, step by step. “Complete proof” in the tables means a complete proof given by this book on the corresponding page; many such proofs presuppose inputs supplied by other parts, which is then said in brackets.

### The endgame, the deep statement and the final statements

| Step | Machine checking | Written proof and tracing |
|---|---|---|
| the endgame: \((\mathrm{ZF}\ast)\Rightarrow\) (S1)–(S4) ([[endgame-reduction]]) | certified | text reconstruction; the book gives a complete proof |
| \((\mathrm{ZF})\Rightarrow(\mathrm{ZF}\ast)\): from primitive characters to all characters ([[zf-statement]]) | third-party | text reconstruction; the book gives a complete proof |
| the deep statement (ZF) itself | third-party | not traced |
| the final statements (S1)–(S4) as theorems of the whole development ([the five final statements](#/book/s-statements)) | third-party | not traced |
| what the final statements mean: only Mathlib's definitions, equivalent to the classical RH and Dirichlet GRH ([[statement-faithfulness]]) | two third-party statement comparisons | code review |

On the axis of machine checking, all 175,187 modules of the development have builds and kernel checks reported by others, so every step of every part below is third-party on that axis, and the tables do not repeat it; the two checks without a result yet are the official kernel's check of the full export and the kernel stage of `lake comparator` ([[official-kernel-pending]]).

### The proof route, part by part

| Part | Steps with a complete proof in the book | Steps read as code, or traced only in structure | Steps not traced | Weakest in the part |
|---|---|---|---|---|
| [the analytic framework](#/book/part-statement) | the windowed Landau criterion and the pole data on windows; the main theorem deriving (ZF) from the window inequality | | the window inequality itself | not traced |
| [origins of the ideas](#/book/part-origins) | the slope inequality in the form the route uses; the rest are classical models | | | text reconstruction |
| [the bookkeeping of the chain](#/book/part-chain) | the inert-prime credit, the inert-prime identity, the difference bound, the balance identity; the seven inequalities, the bookkeeping lemma, the cancellation of main terms, the error shapes and the exponent count (given the lattice inequalities supplied by other parts) | | | text reconstruction |
| [divisibility at finite places](#/book/part-inert) | the credit lemma; the valuation estimate; the four steps from divisibility to a lower bound for the valuation of the period pairing; the average non-degeneracy of the Hecke operators | the valuation statement inside the divisibility link condition | the integrality of the modified theta kernels; load-bearing point (B) | not traced |
| [the archimedean side](#/book/part-archimedean) | the Chowla–Selberg formula and the CM periods (classical); the frame theorem (given Theorem S and the Bessel identity) | | the height of the period map; the covolume bound for lattices of cusp forms; near-orthogonality of Poincaré series, Theorem S | not traced |
| [Tate–Shafarevich groups and Galois representations](#/book/part-galois) | the sign decomposition; the window lemma; the assembly of (V) from \((\mathrm{Win})\), \((\mathrm M^-)\), (P); the reduction to characters and the case split; case Z; uniqueness and agreement of the partial local Langlands statement | the chain from (LG) to counting; the structure of the proof of (LG); the existence of theta lifts; the loss at twisted places, traced only to its statement and the structure of its proof | (V) itself; the minus-part bound \((\mathrm M^-)\); effective finiteness (K); the window theorem \((\mathrm{Win})\); the plus-part bound (P) and its inputs (OC), (Sp4), (RT3); the weak local–global statement (LG); (Geo), (Lim); base change (BC); the bad places (R1)(R2); load-bearing points (D), (E) | not traced |
| [seesaw identities and integral structures](#/book/part-seesaw) | the seesaw identity along the chain (given the internal package PC-4); theta kernels at CM points; descent of integral forms | | agreement of theta integrals; separation of functionals; kits and the assembly of families | not traced |
| [auxiliary primes and host fields](#/book/part-host) | the prime number theorem in progressions to large moduli in relative-error form (derived from published statements); Jacobi sums; the mean square; zero density in boxes; the tail; the engine theorem; existence of good pairs of primes; the real box; existence of host fields; the supply of hosts and the \(\text{Ш}\) budget (given (V)) | | one combinatorial statement among the conditions for good hosts; the line-by-line comparison of load-bearing point (A) with the written proofs | not traced |
| [assembly](#/book/part-assembly) | the gap bound; the Fourier dictionary; kept and bounded characters; the core inequality; the window inequality at a point and on families (I); the assembly theorem; the representation by Hermitian forms (HR); the top condition implies (ZF); (G), (V), (H) imply (ZF); the logic of the assembly of the deep statement | the shape theorem, read only as a dispatch to nine inputs | the construction of the tied-chain witnesses in the global link; load-bearing point (C); the top condition (T) | not traced |
| [classical theorems formalised](#/book/part-literature) | L56 (the number of Hodge–Tate weights); part 4 of L19 (denominators of \(\zeta\)-values) | preliminary verdicts on the 185 items, comparing names with the literature; part 5 of L19, given properties of the construction of the grid data | the three bespoke items and the special case L125, still not traced (see the verdict statistics below); for the others, the full comparison with the literature (definitions unfolded to Mathlib) is not yet done | not traced |

So on the axis of written proof the route as a whole is not traced; the complete proofs are concentrated at the two ends, the analytic end and the assembly, while the geometric core in between depends on statements not yet traced.

### Classical theorems formalised: verdict statistics

The part [classical theorems formalised](#/book/part-literature) gives a verdict on each of the 185 literature theorems ([[literature-module]], [[bespoke-notions-caveat]]). It measures how many places of the route rest on the code's own statement rather than only on the literature: for the 181 items judged faithful, special case or weaker, a reader who accepts the literature can replace the proof in the code by a citation; for the 3 items judged bespoke, the route rests on the code's own statement and proof; the 1 trivial slot carries no content.

| Verdict | Count | Of these, notions not unfolded | Items |
|---|---|---|---|
| faithful | 80 | 8 |  |
| special case | 82 | 2 |  |
| weaker | 19 | 0 |  |
| bespoke | 3 | 0 | [[lit-siegel-klingen-deligne-ribet|L19]], [[lit-metaplectic-representation|L135]], [[lit-siegel-weil-convergent|L141]] |
| trivial slot | 1 | 0 | [[lit-siegel-weil-convergent|L132]] |
| undetermined | 0 | 0 |  |
| Total | 185 | 10 | |

L107 is stated only for \(\mathrm U(p,q)\) and is also weaker in its bound on the other \(K\)-types; it is counted as weaker. The ten items with the flag “notions not unfolded” are L28, L38, L41, L44, L57, L64, L65, L178 (faithful) and L56, L74 (special case); their verdicts presuppose that the code's definitions of the central notions are faithful. L36, formerly undetermined, is judged faithful after a comparison of definitions ([[lit-semistable-reduction]]).

### Items outside the chain of proof

| Item | Status |
|---|---|
| build configuration and risky constructs: no `sorry`, `axiom`, `native_decide` or `unsafe`, and the metaprogramming does not bypass the kernel | code review |
| scope: GRH for Dedekind zeta functions, Hecke L-functions and general automorphic L-functions is not among the statements | code review |
| some ideas of the announcement (the Stepanov determinant, the six-fold cover, the \(\tfrac23\) accounting, and others) have no counterpart in the code read so far | not traced |

## Example

One page can carry three labels on the two axes. [[windowed-landau-criterion]]: the reading of the statement in the development is code review, its Lean proof is covered by the third-party replay of all modules, and its mathematical proof is written out in full by this book, which is text reconstruction. The three claims rest on different evidence and cannot be merged into “the criterion has been checked”.

An example of “the weakest step” is the critical-line statement for the primitive character \(\chi_{-4}\), which goes through two steps: the deep statement \((\mathrm{ZF}\ast)\), then the endgame giving (S4). On the axis of machine checking the endgame is certified and \((\mathrm{ZF}\ast)\) third-party, so together third-party; on the axis of written proof the endgame has a complete proof and \((\mathrm{ZF}\ast)\) is not traced, so together not traced. The two axes give different conclusions, each valid.

## Role in this problem

This is the master table of the book's status labels. The label in each page header records the axis of written proof; the axis of machine checking is reported in [third-party checks](#/third-party) and [the state of verification](#/verification-status). The status result by result, the boundaries of the various reconstructions and where this book departs from them are in [[status-by-step]]; what a successful build can show is in [[what-a-build-establishes]].

## Common pitfalls

- **Merging the two axes into one line.** Certified and text reconstruction cannot be compared: the first is about machine checking, the second about a written argument.
- **Reading “not traced” as “not machine-checked” or “wrong”.** Every step lies within the third-party checks of the whole development; “not traced” says only that the step has no readable written proof yet.
- **Reading “text reconstruction” as “reviewed”.** Neither this book's proofs nor the external reconstructions have been peer reviewed; text reconstruction means there is an argument one can check step by step.
- **Forgetting the date.** The rows reflect the records of 2026-11-22 and the state of the book on 2026-11-24; checks still running and steps still being traced will change some of them.

## Sources

- The conventions: this book's [status labels and how to read them](#/statuses); the label of each step is taken from the header of its page (`content/registry.yaml`).
- Machine checks: the MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC; this repository's `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt` (the certification of the endgame, 2026-11-22).
- Build configuration and risky constructs: this project's audit report (2026-11-22, unpublished) §4; the community's verification notes (repo-community-notes).
- The ideas of the announcement compared with the code: paper-jaswal-zenodo §7 Table 3; the announcement (alpoge-remark).
