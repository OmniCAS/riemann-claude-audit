## Statement

As of 30 November 2026, the theorem claimed by the formalisation has no complete, peer-reviewed written proof. There are three reasons.

First, the original announcement published only Lean code. It says that the AI-generated text already exceeds 250,000 pages, that publishing such an unreadable document seemed inappropriate, and that the argument is to be simplified and written up properly later; that text has not been published.

Second, the README of the rewritten version that this book explains says that the proof has passed machine checks only, that no mathematician has read it through, and that no paper comes with it.

Third, none of the existing texts has been refereed, and each leaves gaps (see the table below). None writes the whole argument out to the point where it can be separated from the code and checked line by line by a referee.

Meanwhile, the formalisation has passed machine checks run by others ([[community-checks]]). The usual order is a paper first, read and accepted by referees, with a formalisation, if any, much later; here the order is reversed: first a machine-checkable proof, then attempts to turn it into a readable text. A machine check answers "is the written statement proved?", not "why is it true, which ideas does it use, which step is new?"; only someone who understands the proof can answer those ([[what-a-build-establishes]]).

## Example

First, size. The readable edition has about 300,000 lines of code and the main text has 497 pages, about 600 lines of code per page on average; the outline read first has 48 pages.

Next, a concrete gap. The main text says that it proves the part of the argument in full and only states the results of the library; its Appendix B lists the results of the library, giving the form used and the sources without repeating the proofs. By the heads of the code files, two of them, the comparison of trace formulas and the bound for odd classes, are variants of results of the literature: the first uses integrable idempotent kernels instead of pseudo-coefficients, with no truncation and no endoscopy; the second proves only an upper bound for the length at finite level, given by one explicit integer. The main text notes these differences in the source remarks of Appendix B, but only states the results without proof; the constant in the Chowla–Selberg formula is not derived in the text either. At such places the reader can only go back to the code ([[library-conventions]]).

## Evidence and scope

The table lists the existing texts with what they cover and where their gaps are; none has been refereed.

| Text | Length | Covers | Gaps |
|---|---|---|---|
| The main text | 497 pages | everything, written from the pinned readable edition; the reduction (Part I) is complete | Parts II to VI are often outlines close to the vocabulary of the code; two statements each miss a hypothesis; the notation for \(\beta_\ell\) and \(N\) is inconsistent; single author, drafted with AI assistance |
| The outline read first | 48 pages | the reduction, and the main inequality from Theorems A, B, C, each step with a complete proof; three small numerical models | A, B, C only in outline; one step on auxiliary forms is described as the decomposition of the chain |
| The workbook | a set of exercises (9-page overview hosted) | GRH from A, B, C, and the three theorems from their inputs | comes with a list of inputs that no text proves and that are recorded as given; drafted and refereed by AI agents |
| The detailed exposition | 665 pages | a different derivation | changes the parameters, the sizes of the errors and the final bound, and the stronger estimate has no support in the code |

How these texts are used in this book, and where they differ from the code, is in [[comparison-texts]] in Appendix C. On 24 November 2026 mathematicians also launched a public Polymath collaboration aimed at auditing, simplifying and extracting a human-readable, understandable proof, though no peer-reviewed paper has yet emerged from it.

## Role in this problem

This fact determines how the book is written. The status of each page says only how far the book takes the mathematics: a complete proof in the book, a reconstruction from a named text, the shape of the argument only, or the statement only ([status labels](#/statuses)). The reduction and the derivation of the main inequality from the three theorems have complete proofs in the book; in the parts on the proofs of Theorems A, B and C most pages reach an outline or a statement, and each gap is named where it occurs.

## Sources

- The announcement: alpoge-remark, page 1 (the intention to write the argument up), page 2 and footnote 2 (250,000 pages of text; only the Lean is published).
- The rewriting: repo-grh-lean, `README.md`, section "Status" (commit `72fead10`).
- The main text: Liu, *The Rhythm of Primes* (paper-liu-rhythm), §1.4 (page 6), Appendix B (from page 457); its limits as described in the entry paper-liu-rhythm.
- The heads of the code files (commit `72fead10`): "Relation to the literature" in `Lib/Adelic/TraceFormula/TraceComparison.lean` and `Lib/Cyclotomic/OddSha.lean`.
- The outline read first: Rubinstein, *An outline of the shortened proof* (paper-rubinstein-outline), Hexagon 2611.01258v2.
- The workbook: Nelson, *GRH via exercises* (paper-nelson-workbook) and its 9-page overview (paper-nelson-overview).
- The detailed exposition: Li, *Alpöge's proof of the generalized Riemann hypothesis for Dirichlet L-functions: a detailed exposition* (paper-li-exposition), Hexagon 2611.01264v1.
- Discussion: zm-loeffler-statement-scope (the joint statement concerns the formalisation); blog-tao (a proof that exists only in Lean; digesting it takes time); GRH Polymath launch post (blog-tao-polymath, 2026-11-24) and public discussion forum (zulip-rh-polymath).
