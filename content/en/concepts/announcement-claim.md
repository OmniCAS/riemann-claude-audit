## Content

### What the announcement is

The announcement is an untitled four-page PDF, generated on 2026-11-20 at 12:52 UTC and released on the same day as the Lean source in 14 parts. It contains no proof and no precise statement of a theorem.

Page 1 is the claim. The author says that, working with an AI model, he believes he has found a proof of the Riemann Hypothesis; that the method extends to the Generalised Riemann Hypothesis and, with more time, to the Extended Riemann Hypothesis; and that the argument has been formalised without additional assumptions. He describes the route as a descendant of Stepanov's argument: Stepanov's proof of the Riemann hypothesis over function fields uses a divisor with multiplicity, multiplicity is hard to find over the integers, “something like differentiating whole numbers”, and Fourier-analytic ideas in a toy setting led to chaining theta lifts so that the same tricks recur in an automorphic way; for a von Mangoldt sum of length \(X\), the chain length suggested by the AI model was \(\sqrt X\). He says the argument is very long at present, the formalisation is finished, and he intends to simplify it and write it up properly.

Page 2 contains remarks: on the timing; on the decision to release only Lean, because posting an unreadable long text would be inappropriate, with a footnote saying that the AI-generated text exceeds 250,000 pages ([[unpublished-long-text]]); acknowledgements; and the remark that the author recognised a Siegel-type argument in another piece of work as “Stepanov without multiplicity”, together with a mention of a sign-only proof of Weil and Deligne through the identity \(q^N=M^k+R\). Pages 3–4 list twenty dated steps, which the author calls a rough timeline compiled by the AI model after a thorough search ([[timeline-final-grh]]); a footnote says that parts of it paraphrase AI summaries and may make no sense, and that the Lean is authoritative.

The announcement is a record of discovery, not a proof text: it contains early formulations and motivating ideas as well as steps of the final argument. It says GRH without stating the scope; the statements in the code are GRH for Dirichlet L-functions ([[claimed-theorem]]) {{status:code-review}}. The only complete proof is the Lean archive itself.

### The twenty steps and the code

The table summarises each step in this book's words and gives its counterpart in the development according to the comparison in a step-by-step code map. “Yes” means a corresponding declaration is named, “in part” that the counterpart covers part of the step, “by role” that a declaration plays the step's role without stating it, and “not found” that no counterpart was found on the chain to the five theorems.

| Step | Content | In the code | In this book |
|---|---|---|---|
| 1 | Stepanov determinant | not found | [[stepanov-determinant-idea]] |
| 2 | invariant derivation on a CM curve and divisibility at inert primes | yes | [[invariant-derivation-cm-idea]] |
| 3 | path quadric and \(q^N=M^k+R\) | in part | [[path-quadric-idea]] |
| 4 | \(W(1_S)\ge0\) from a determinant, read as Stepanov with multiplicity one | not found | [[stepanov-determinant-idea]] |
| 5 | switch to the smoothed sum of \(\Lambda\) | in part | [[lambda-smoothing-idea]] |
| 6 | positivity of a Weil functional gives a zero-free region | by role | [[weil-positivity-criterion]] |
| 7 | determinants containing GGP periods, interlacing weights | in part | [[bessel-periods]] |
| 8 | iterated theta lifts between definite unitary groups, chain length about \(\sqrt X\) | yes | [[iterated-lifts-multiplicity-idea]] |
| 9 | norms of the lifts; Chowla–Selberg, Weyl and Siegel masses | yes | [[cm-mean-period]] |
| 10 | lower bound for the divisibility of the \(m\)-fold lift | yes | [[load-bearing-b-divisibility]] |
| 11 | an Iwasawa tower by analogy with a pigeonhole on \(\mathbb F_{q^n}/\mathbb F_q\) | yes | [[host]] |
| 12 | seesaw: the period of the iterated lift is a Bessel period | in part | [[seesaw-bessel-idea]] |
| 13 | Bost's slope inequality | yes | [[bost-slope-idea]] |
| 14 | the “cost” of each lift; stopping at \(\tfrac23\) a priori | by role | [[iterated-lifts-multiplicity-idea]] |
| 15 | gluing an integral structure across Hecke characters | yes | [[descent-integral-forms]] |
| 16 | relative trace formula and projected Poincaré series | in part | [[near-orthogonality-theorem-s]] |
| 17 | cohomology classes not killed by twisting; a weakening of Vandiver | yes | [[vandiver-weakening-idea]] |
| 18 | covolumes, the index of theta series, congruences between lifts | yes | [[cusp-form-covolume-bound]] |
| 19 | choosing the Iwasawa tower with Behrend's construction | yes | [[host]] |
| 20 | GRH | yes | [[timeline-final-grh]] |

The code column is that code map's reading. This book has itself checked only the formula of step 5, the chain-length condition of step 8 and the slope inequality of step 13 {{status:code-review}}, and not the other correspondences.

By this comparison the twenty steps fall into three groups. The first has clear counterparts in the code: the smoothed sum \(G\), the chain length, the slope inequality, the \(\text{Ш}\) window bound, the host field; they form the skeleton of the argument. The second has only partial counterparts or counterparts by role: positivity and zero-free regions (replaced in the final proof by the [[windowed-landau-criterion|windowed Landau criterion]]), GGP periods, the seesaw, the relative trace formula. The third cannot be found in the code: the Stepanov determinant itself, \(W(1_S)\ge0\), automorphy on a sixfold cover, the \(\tfrac23\) accounting and the transfer to a function field. The third group consists mostly of early formulations from the process of discovery, and the author himself expects the argument to be simplified a great deal.

## Examples

Count the code column: “yes” for steps 2, 8, 9, 10, 11, 13, 15, 17, 18, 19, 20, 11 steps; “in part” for steps 3, 5, 7, 12, 16, 5 steps; “by role” for steps 6 and 14; “not found” for steps 1 and 4. In total \(11+5+2+2=20\). The step-by-step comparison of a guide that treats only \(\zeta\) broadly agrees and adds two points: steps 4 and 6 and most of step 3 cannot be found in Lean and can only be matched from the announcement's description; and the exponent of divisibility given in step 2 could not be confirmed on the simplest example.

One step can be checked directly. The function written in step 5,
\[
G(X)=\sum_{n\le X}\Lambda(n)\Bigl(\frac Xn-1\Bigr)_+-X\log X+(1+\gamma)X,
\]
is term by term the development's smoothed sum. At \(X=10\), \(\sum_{n\le10}\Lambda(n)(10/n-1)\approx9.1145\), so \(G(10)\approx9.1145-23.0259+15.7722\approx1.861\), only \(0.023\) away from the constant term \(\log2\pi\approx1.838\) of the explicit formula ([[lambda-smoothing-idea]]).

## Role in this problem

The chapter [The idea of the proof](#/book/g-idea) and the group [Origins of the idea](#/book/part-origins) take these steps as their thread but explain the mathematics actually present in the development: each idea page first restates the corresponding step, then says whether and how far it has a counterpart in the code, and finally explains the mathematics of the idea itself, which is mostly classical. The appendix [The texts compared](#/book/ap-comparison) compares the accounts of the reconstructions step by step ([[announcement-comparison]]).

## Common pitfalls

- Taking the announcement for a summary of the proof. It is a record of discovery, and some of its steps were not used in the end.
- Thinking every step of the timeline is in the code. Two were not found at all, and five have only partial counterparts.
- Taking “the AI model suggested the chain length \(\sqrt X\)” as content of the development. It is the announcement's description of the discovery; what the development contains is the chain-length condition itself ([[rank-scale-relation]]).

## Sources

- Announcement (alpoge-remark), pp. 1–4, footnotes 1–7; the generation time of the PDF is taken from its metadata.
- Code map (paper-jaswal-zenodo) §7, Table 3: the twenty steps against the chain; the meaning of “In part”, “By role”, “Not found”.
- Guide to the case of \(\zeta\) (paper-rubinstein-zeta) §I.9: dictionary with the announcement; the exponent of step 2.
- End-to-end reconstruction (paper-adriazola-route) §1: content of the announcement and the attribution of ideas.
- Archive (alpoge-lean-archive), read by us: `src/Formalism/StatementOC.lean` (`Formalism.Gz`), `src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`RankVal`), `src/Formalism/HarderNarasimhan/Statement.lean` (`SlopeIneq`).
