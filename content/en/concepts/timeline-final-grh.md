## Content

**The end of the timeline.** The timeline on pages 3–4 of the announcement has 20 entries dated from 2026-10-06 to 2026-11-16; the last one (step 20) is the single word “GRH”, dated 11-16 {{status:unverified}}. Page 2 of the announcement says the result came “late Sunday night”, i.e. late on 11-15 (a Sunday); news reports give 11-16 (a Monday). Late at night the date changes, so the two do not contradict each other; this site follows the announcement {{status:unverified}}.

**Who compiled it.** The announcement says that the timeline is a rough one, compiled by the AI model after a thorough search, and that the author used it, on a mathematician's advice, instead of his original narrative; a footnote adds that where the AI is the expert he is paraphrasing summaries, which may need revision. So the dates and descriptions are an after-the-fact compilation that we cannot verify independently {{status:unverified}}.

**Release.** The announcement PDF was generated on 2026-11-20 at 12:52 UTC; on the same day the Lean source was released in 14 parts, which concatenated give 175,187 files and 17,374,215 lines, with no comments, no licence, no commit identifier, and all timestamps in the tar set to epoch 0 {{status:code-review}}. The hashes of the parts we downloaded and of their concatenation agree with the MIT verification record {{status:code-review}}. The later timeline of compilation, kernel replay and independent checkers is in [Timeline and the state of the checks](#/timeline) and the appendix [Timeline](#/book/ap-timeline) ([[verification-timeline]]).

**What “GRH” means in the code.** In the development, step 20 corresponds to the deep statement `everyCharacter`, the passage from primitive to all characters, and `rh_of_every`, which derives RH from the right half-plane; the scope is Dirichlet L-functions ([[claimed-theorem]]) {{status:code-review}}. The zeta-case guide treats only the trivial character, and for it this step is the case of \(\zeta\).

## Intuition

The numbering of the timeline is not chronological but roughly thematic: the first seven entries are mostly early models (determinants and positivity, the smoothed sum, divisibility on a CM curve, the path quadric), entries 8–18 are the chain of theta lifts and the mechanisms it needs, entry 19 returns to the host field, and entry 20 is the conclusion. Sorted by date, the entries show the rhythm of the discovery: one line of thought is already present in the first half of October (the Stepanov determinant, Bost's slope inequality, the analogy for the Iwasawa tower), the analytic end is settled on 10-20 (the switch to \(G\)); then nearly four weeks with no entry; finally, the chain of theta lifts with all the mechanisms it needs is recorded on the single day 11-15, and GRH on the next.

**Rhythm.** This rhythm agrees with page 3 of the announcement: the author says that once they saw a “natively automorphic” determinant giving multiplicity, and more lifts winning more multiplicity, they knew they would succeed. But the dates were compiled by an AI, and should not be over-interpreted.

**What is said beyond the end point.** The timeline stops at GRH; page 1 of the announcement goes one step further: the author expects that “with more time” the method will also give the Extended Riemann Hypothesis, the Riemann hypothesis for Dedekind zeta functions of number fields ([[extended-riemann-hypothesis]]). The development contains no such statement; for abelian number fields the Extended Riemann Hypothesis already follows from GRH for Dirichlet L-functions, and non-abelian fields are outside the scope of the development {{status:code-review}}. The announcement also says that the argument is “incredibly long” at present and that the author intends to simplify it and write it up; as of 2026-11-22 no such written account has appeared ([[no-human-proof]]) {{status:unverified}}.

## Examples

**Sorted by date.** The twenty entries by date (“from” means that the announcement says “from this day on”):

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

In total \(4+1+1+2+2+1+8+1=20\). The first and last entries are 41 days apart; between 10-20 and 11-15 there are 26 days with no dated entry at all. The single day 11-15 carries 8 entries, which are exactly the subjects of Parts III to VII of this book.

## Role in this problem

The table sorted by date also suggests an order of reading: the October entries mostly correspond to Parts I and II of this book (the criterion, the smoothed sum, the classical models of Stepanov and Bost, divisibility on a CM curve), the group of 11-15 to Parts III to VII (the chain of lifts, the gain, the archimedean side, the \(\text{Ш}\) window bound, seesaw and integral structures), and entries 11 and 19 to the host fields of Part VIII. On a first reading one can follow this order from the classical models to the new mechanisms.

This page gives the timeline a definite end point and scope: “obtaining GRH” means in the development the deep statement \((\mathrm{ZF}\ast)\) and its consequences, which Part I treats in the [[deep-statement-every-character|deep statement]] and [the endgame](#/book/s-endgame). Where each entry of the timeline sits in this book is in [[announcement-claim]]; the timeline of checks after the release belongs to the appendices.

## Common pitfalls

- **Taking the timeline for a verifiable record.** It was compiled after the fact by an AI, and the author says the descriptions may need revision.
- **Taking the numbering for chronological order.** The numbering is thematic; the dates are the chronology.
- **Taking “GRH” to cover all L-functions.** The statements of the development go only as far as Dirichlet L-functions.
- **Confusing the date of discovery with the date of publication.** The result came late on 11-15, the announcement and code were released on 11-20, and the joint statement was published on 11-21.

## Sources

- Announcement (alpoge-remark), p. 2 (late Sunday night), pp. 3–4 (the timeline, how it was compiled, footnote 4).
- The date in the press: news-quanta.
- Generation time of the PDF: zulip-main (PDF metadata looked up in the discussion).
- Archive (alpoge-lean-archive): size and tar metadata; MIT verification record (verify-mit-sutherland): hashes.
- Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`everyCharacter`), `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`rh_of_every`).
- Code-map guide (paper-jaswal-zenodo) §7 Table 3, step 20; zeta-case guide (paper-rubinstein-zeta) §I.9.
- Our audit report (2026-11-22, unpublished) §1 (sources, versions and hashes).
