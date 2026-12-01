## Content

A methodological article published eight days before the announcement proposed, for any claim that "the proof is checked in Lean", four questions to be answered in order. They later became the common checklist in discussions of this formalisation.

1. **The statement question**: does the Lean statement match the informal one? Only a person can answer this: read the type of the final theorem and the definitions it uses, and make sure that no name has been swapped, no extra hypothesis added and no conventional value touched ([[statement-faithfulness]]).
2. **The compilation question**: does the code compile? That is, does the build finish without errors, and does `#print axioms` list only the standard axioms ([[standard-axioms]])?
3. **The what-is-proved question**: does the code prove the stated theorem? Untrusted code can use metaprogramming, redefinitions or rewritten notation so that the theorem that compiles differs from the statement one sees. The tool named in the article is the comparison tool `lake comparator`: write the statement in a trusted file that imports only Mathlib, and compare the solution with it, theorem by theorem.
4. **The kernel question**: does the proof exploit a bug in the official kernel? The tool is the `--paranoid` mode of the comparison tool: check with several independently implemented kernels, at least one of which has a correctness proof down to the level of machine code.

The order matters. A positive answer to the second question does not answer the third: a successful build shows that some theorems were proved, not which sentence was proved. A positive answer to the third does not answer the first: the comparison tool guarantees only that the solution proves the statements of the challenge file, and whether the challenge says the intended mathematics must still be read by a person. All four questions ask whether a formal proof is correct; none asks whether the mathematics has been understood by anyone ([[no-human-proof]]).

## Example

For the readable edition explained in this book, the table says which record answers which question; the details of the records are in [[community-checks]].

| Question | What to read or run | Records |
|---|---|---|
| 1 statement | the four definitions of `Statements.lean`, the five types of `Main.lean` and the Mathlib definitions they use | human reading: [the five final statements](#/book/s-statements); the machine proof that (S4) is equivalent to an independently written GRH statement of another library was made for the same text in the original archive |
| 2 compilation | build with the pinned Lean and Mathlib; `#print axioms` | the README of the readable edition (the authors' own report); the MIT record (a build, and a per-module replay of all 803 modules); Appendix E of the main text (the author's own report); for the compact edition only, the Waterloo record of 26 November (all 794 modules compiled, three axioms) |
| 3 what is proved | `Challenge.lean` and `comparator.json` | the README of the readable edition (the authors' own report: the comparison tool accepts the proofs, with a stand-in for the sandbox) |
| 4 kernel | `--paranoid` or independent checkers | the README of the readable edition (the authors' own report: nanoda, con-leche, con-ron accept the export); the MIT record: in `--paranoid`, lean4lean peaks at 332 GB of memory, and for the readable edition this step did not finish on a 128 GB machine; for the compact edition only, the Waterloo record of 26 November (794 of 794 modules replayed; `comparator --paranoid` accepted by six kernels, run without the sandbox) |

For the original archive, by 22 November 2026 there were records of the build, the axioms and several independent checkers, the third question had been answered by statement comparisons in two independent implementations, and only `lake comparator`, which packages everything into one command, had not finished ([[community-checks]]).

## Role in this problem

The four questions are the common frame for discussing this formalisation, and the checks of the original archive were reported question by question. This book answers the machine part of none of the questions and cites other people's records instead ([[community-checks]]); the half of the first question that asks whether the statements say the intended mathematics is read out statement by statement in the chapter [the five final statements](#/book/s-statements).

## Sources

- The methodological article: Buzzard, blog-xena-checked-in-lean (2026-11-12).
- The four questions on the original archive: on the night of the announcement the discussion held the first, second and fourth settled and the third awaiting the comparison tool, see zm-buzzard-q-status (2026-11-20 23:25 UTC) and zm-buzzard-await (2026-11-20 18:44 UTC); the joint statement of 21 November reported question by question, see blog-lean-joint-statement; on the debate over whether it should have waited for `lake comparator`, see zm-brasca-gold-standard, zm-breitner-best-abilities, zm-sutherland-cultural; the state on 22 November, see verify-mit-sutherland.
- Checks of the readable edition: repo-grh-lean (`grh/README.md`, `grh/Challenge.lean`, `grh/comparator.json`, commit `72fead10`); verify-mit-shortgrh (the state read by this project on 2026-11-30); Liu, *The Rhythm of Primes*, Appendix E (pages 490–491).
- Checks of the compact edition only (rows 2 and 4 of the table): verify-rubinstein-compact (Waterloo, last updated 2026-11-26 05:36 UTC, the state read by this project on 2026-11-30).
- The independent GRH statement and the proof of equivalence: repo-formal-conjectures-grh, repo-community-issue34.
- Several independent kernels: blog-demoura-verified-kernels.
