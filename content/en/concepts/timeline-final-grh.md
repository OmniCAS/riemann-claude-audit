## Content

### The end of the timeline

The timeline on pages 3–4 of the announcement has 20 entries dated from 2026-10-06 to 2026-11-16; the last one (step 20) is the single word “GRH”, dated 11-16. Page 2 of the announcement says the result came “late Sunday night”, i.e. late on 11-15 (a Sunday); news reports give 11-16 (a Monday). Late at night the date changes, so the two do not contradict each other; this book follows the announcement.

The announcement says that the timeline is a rough one, compiled by the AI model after a thorough search, and that the author used it, on a mathematician's advice, instead of his original narrative; a footnote adds that where the AI is the expert he is paraphrasing summaries, and that the descriptions may need revision. So the dates and descriptions are an after-the-fact compilation that this book cannot verify independently.

The timeline stops at GRH. Page 1 of the announcement also expects that “with more time” the method will give the [[extended-riemann-hypothesis|Extended Riemann Hypothesis]]; the development contains no such statement, and the written account the author intends to produce had not appeared as of 2026-11-22 ([[no-human-proof]]).

### Release

The announcement PDF was generated on 2026-11-20 at 12:52 UTC. On the same day the Lean source was released in 14 parts, which concatenated give 175,187 files and 17,374,215 lines, with no comments, no licence, no commit identifier, and all timestamps in the tar set to epoch 0; the hash of the concatenated package downloaded by this book agrees with the MIT verification record {{status:code-review}}. The later checks are listed in order of time in [Timeline and the state of the checks](#/timeline) and [[verification-timeline]].

### What “GRH” means in the code

A step-by-step code map matches step 20 with three declarations: the deep statement `everyCharacter`, the passage from primitive to all characters `imprimitive`, and `rh_of_every`, which derives RH from the right half-plane. Here `everyCharacter` is `UpperTheory.FinalTheorems.everyCharacter`, at line 10 of `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`, and `rh_of_every` is `Formalism.VW.rh_of_every`, in `src/Formalism/GammaFactorNonvanishing/CritLine.lean`. The scope is Dirichlet L-functions ([[claimed-theorem]]) {{status:code-review}}.

## Examples

The twenty entries by date (“from” means that the announcement says “from this day on”):

| Date | Entries | Count |
|---|---|---|
| 10-06 | 1 Stepanov determinant; 4 \(W(1_S)\ge0\) from a determinant (from); 11 analogy for the Iwasawa tower; 13 Bost's slope inequality | 4 |
| 10-08 | 6 positivity of a Weil functional gives a zero-free region | 1 |
| 10-09 | 2 invariant derivation on a CM curve and divisibility | 1 |
| 10-14 | 7 determinants containing GGP periods; 16 relative trace formula | 2 |
| 10-19 | 3 \(q^N=M^k+R\) (from); 19 choosing the tower with Behrend's construction | 2 |
| 10-20 | 5 switch to the smoothed sum of \(\Lambda\) | 1 |
| 11-15 | 8 iterated theta lifts, chain length \(\sqrt X\); 9 norms of the lifts, Chowla–Selberg and others; 10 lower bound for divisibility; 12 seesaw and Bessel periods; 14 cost of the lifts and \(\tfrac23\); 15 gluing integral structures; 17 weakening of Vandiver; 18 covolumes and congruences | 8 |
| 11-16 | 20 GRH | 1 |

In total \(4+1+1+2+2+1+8+1=20\). The first and last entries are 41 days apart; in the 26 days between 10-20 and 11-15 there is no dated entry at all.

The numbering is not chronological but roughly thematic: the first seven entries are mostly early models (determinants and positivity, the smoothed sum, divisibility on a CM curve, the path quadric), entries 8–18 are the chain of theta lifts and the mechanisms it needs, entry 19 returns to the host field, and entry 20 is the conclusion. Sorted by date, the entries show the rhythm of the discovery: one line of thought is already present in the first half of October (the Stepanov determinant, Bost's slope inequality, the analogy for the Iwasawa tower), the analytic end is settled on 10-20 (the switch to \(G\)); then nearly four weeks with no entry; finally, the chain of theta lifts with all the mechanisms it needs is recorded on the single day 11-15, and GRH on the next. This agrees with page 3 of the announcement: the author says that once they saw a “natively automorphic” determinant giving multiplicity, and more lifts winning more multiplicity, they knew they would succeed. But the dates were compiled by an AI and should not be over-interpreted.

## Role in this problem

The table sorted by date also suggests an order of reading. The October entries mostly belong to [the analytic frame](#/book/part-statement) and [the origins of the idea](#/book/part-origins): the smoothed sum, positivity and zeros, the classical models of Stepanov and Bost; entries 11 and 19 correspond to [auxiliary primes and host fields](#/book/part-host). The eight entries of 11-15 are exactly the subjects of the groups [the accounting of the chain](#/book/part-chain), [divisibility at the finite places](#/book/part-inert), [the archimedean side](#/book/part-archimedean), [Tate–Shafarevich groups and Galois representations](#/book/part-galois) and [seesaw identities and integral structures](#/book/part-seesaw). On a first reading one can follow this order from the classical models to the new mechanisms.

This page gives the timeline a definite end point and scope: “obtaining GRH” means in the development the deep statement \((\mathrm{ZF}\ast)\) and its consequences, treated in [[zf-statement]] and [the endgame](#/book/s-endgame). Where each entry sits in this book is in [[announcement-claim]].

## Common pitfalls

- Taking the timeline for a verifiable record. It was compiled after the fact by an AI, and the author says the descriptions may need revision.
- Taking the numbering for chronological order. The numbering is thematic; the dates are the chronology.
- Taking “GRH” to cover all L-functions. The statements of the development go only as far as Dirichlet L-functions.
- Confusing the date of discovery with the date of publication. The result came late on 11-15, the announcement and code were released on 11-20, and the community's joint statement was published on 11-21.

## Sources

- Announcement (alpoge-remark), p. 1 (the outlook on the Extended Riemann Hypothesis, the intention to write it up), p. 2 (late Sunday night), pp. 3–4 (the timeline, how it was compiled, footnote 4).
- The date in the press: news-quanta.
- Generation time of the PDF: the PDF metadata (CreationDate), also looked up in the discussion (zulip-main).
- Archive (alpoge-lean-archive): size and tar metadata; MIT verification record (verify-mit-sutherland): hash of the concatenated package; this book's check is in [Timeline and the state of the checks](#/timeline).
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`, line 10 (`UpperTheory.FinalTheorems.everyCharacter`), `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`), `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`Formalism.VW.rh_of_every`).
- Code map (paper-jaswal-zenodo) §7, Table 3, step 20.
- Date of the joint statement: blog-lean-joint-statement.
