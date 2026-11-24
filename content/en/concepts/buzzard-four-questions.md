## Content

A methodological article published eight days before the announcement proposed four questions to be answered, in order, about any claim that “the proof is checked in Lean”. They later became the checklist used by the public and by journalists to test this development.

1. **The statement question**: does the Lean statement match the informal one? Only a person can answer this: read the type of the final theorem and the definitions it uses, and make sure that no name has been swapped, no extra hypothesis added and no conventional value touched ([[statement-faithfulness]]).
2. **The compilation question**: does the code compile? That is, does the build finish without errors, and does `#print axioms` list only the standard axioms ([[standard-axioms]])?
3. **The what-is-proved question**: does the code prove the stated theorem? Untrusted code can use metaprogramming, redefinitions or rewritten notation so that the theorem that compiles differs from the statement one sees. The tool named in the article is `lake comparator`: write the statement in a trusted file that imports only Mathlib, and compare the solution with it verbatim ([[comparator-tool]]).
4. **The kernel question**: does the proof exploit a bug in the official kernel? The tool is the comparator's paranoid mode: check with several independently implemented kernels, at least one of which has a formal correctness proof down to the level of machine code.

The order matters. A positive answer to the second question does not answer the third: a successful build shows that some theorems were proved, not which sentence was proved. A positive answer to the third does not answer the first: the comparator guarantees only that the solution proves the statements of the challenge, and whether the challenge says the intended mathematics must still be read by a person. All four questions ask whether a formal proof is correct; none asks whether the mathematics has been understood by anyone.

## Example

The four questions applied to this development, according to the verification records and our own reading, as of 2026-11-22:

| Question | What was done | State |
|---|---|---|
| 1 statement | the five final statements use only Mathlib's definitions, have been read one by one, and are equivalent to the classical RH and Dirichlet GRH; the equivalence of the primitive-character statement with an independently written GRH statement has a machine proof | human reading (the community's verification notes, the verification record, this book); the equivalence is a third-party machine proof |
| 2 compilation | all 175,187 modules compile without errors; `#print axioms` for the five theorems lists only the three standard axioms | third-party, reported by many |
| 3 what is proved | the `--compare` of con-leche and con-ron passed; the statement comparison and axiom check of `lake comparator` passed in one run | third-party; the kernel stage of `lake comparator` is still running |
| 4 kernel | the full export was accepted by independent kernels such as nanoda, con-leche and con-ron, and a reduced export by con-agua; the official kernel's per-module replay passed throughout | third-party; the official default and paranoid kernels on the full export are still running |

This book has answered the four questions only for the endgame: the first by reading the challenge file, the second and third by our comparator run {{status:certified}}; that run did not enable a second kernel, so the fourth is answered only by Lean's default kernel ([[endgame-reduction]]).

On the night of the announcement the view in the discussion was that the first, second and fourth questions were settled and that the third awaited the comparator; by 22 November the third had been answered by comparisons in two independent implementations, and only `lake comparator`, which packages everything into one command, had not finished.

## Role in this problem

The four questions are the common frame for discussing this development. The joint statement reports the checks question by question, and whether, “since the four questions are the gold standard”, the statement should have waited for `lake comparator` to finish became a debate ([[joint-statement]]). The book's status labels correspond to the four questions as follows: the first is our code review, the second to fourth are third-party checks, and we have certified only the endgame ourselves; the question outside the four, whether the argument has a readable written proof, is recorded on the other axis ([[three-state-summary]]).

## Common pitfalls

- **Thinking a successful build answers the what-is-proved question.** A build shows that some theorems were proved; whether the one proved is the intended sentence needs a statement comparison.
- **Thinking that passing all four questions means the mathematics is understood.** The four questions concern only the formal proof; there is still no complete written proof reviewed by a person ([[no-human-proof]]).
- **Thinking the fourth question requires the official kernel to be bug-free.** It requires that the proof does not exploit a bug; acceptance by several independent kernels is evidence of that.

## Sources

- The methodological article: blog-xena-checked-in-lean (2026-11-12).
- The state of the four questions on 11-20: zm-buzzard-q-status (2026-11-20 23:25 UTC); zm-buzzard-await (2026-11-20 18:44 UTC).
- The results for each question: the MIT verification record (verify-mit-sutherland), its state of 2026-11-22 16:20 UTC; the community's verification notes (repo-community-notes); repo-community-issue34 (machine proof of the equivalence with an independent GRH statement); verify-tezewski-checkers, verify-sbp-con-ron.
- Our check: this repository's `lean/comparator/endgame.json` (`enable_nanoda: false`), `lean/comparator/endgame-axioms.txt`.
