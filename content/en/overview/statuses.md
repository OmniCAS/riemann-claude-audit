Every page of this book carries one status label in its header, saying how far the page explains the mathematics. The label takes one of the seven values below; concept pages, the table of contents, lists, the results table and the dependency graph use the same colours. Machine checking is not a label of a page: which checks by others this formalisation has passed is reported once, in the chapter [This formalisation and the community's checks](#/book/g-claim). This page also explains how sources are cited, where the code anchors link to, and how pages not yet written are shown.

## The seven statuses

| Label | Meaning |
|---|---|
| {{status:proof}} | The page gives a complete argument, compared with the statement and the steps of the proof in the code. |
| {{status:reconstruction}} | The argument is written after one text and compared with the file headers of the code; the page names the text. |
| {{status:sketch}} | Only the shape of the argument: the main steps and how they fit together; the details stay in the code and the literature, and steps without proof are named where they occur. Used mostly where the main text gives only an outline. |
| {{status:statement}} | Only what the code proves (read from its declarations and file headers), without the argument. |
| {{status:classical}} | A result of the standard literature, cited in the page's section of sources. When Mathlib has it, the header also says “In Mathlib” and the Mathlib names are recorded. |
| {{status:conjecture}} | An open conjecture: the Riemann Hypothesis, the Generalized Riemann Hypothesis and the other conjectures the book mentions. |
| {{status:definition}} | A standard definition, or one of the code: neither true nor false; the question is whether it is faithful to what it names. |

## Order

The first four labels are about the argument, in order of depth: proved in the book, then reconstructed from a text, then an outline of the argument, then the statement only. The last three are not on this line: classical results have standard sources, conjectures have no proof, and definitions need none.

A page states only how far it itself goes. The prerequisites of a result may stop at different depths; the dependency graph and the list of all prerequisites of each page show them. "Proved in the book" refers to the book's argument for that step, not for the whole route: [[endgame-reduction]], for example, proves in full that the other statements follow from the half-plane statement, while the half-plane statement itself is the one the route claims to prove.

## How claims are marked

The label in the header gives the status of the main content of the page. Where a single claim on a page differs from the header, it may be marked at the end of its sentence, a few times per page at most; the chapters of the guide, the preliminaries and the problem itself carry no marks in their text. The text never says that the Riemann Hypothesis is "proved": the accurate wording is that this formalisation has passed machine checks run by others, and that the mathematical argument has no peer-reviewed written proof yet.

## How sources are cited

The text states the mathematics directly. Names of authors, titles, addresses and hashes appear only in the final section "Sources" of each page and in [the literature](#/papers). The text uses generic names only: "the main text" (the complete text the book follows; its 677 anchors tie its statements to declarations at the pinned commit, and its top-level chain agrees with the code), "the outline read first" (the first choice for the large-scale reading), "the comparison texts" (the other expositions), "the announcement", "the original archive" and "the community repository". Where a text and the code disagree, the code prevails, and the difference goes into Appendix C. The sources of the pages on the proof name the Lean declarations compared and the pinned commit, and the section, theorem and page of the main text.

## Code anchors

The "code" field of a concept page lists the relevant source paths, relative to `grh/src`; they open the source at the pinned commit. The [code graph](#/code-graph) is being rebuilt.

## Pages not yet written

The concept registry lists every concept, but only some have a written body. A concept without a body is shown as an outline page: header, summary, the planned content, the planned sections (each marked "to be written"), dependencies, sources and code anchors, with a "to be expanded" mark. In the table of contents such entries have a hollow dot, and each chapter shows how many of its pages are written.

## Notation used throughout

| Symbol | Meaning |
|---|---|
| \(q_0,\ d,\ K\) | the modulus \(q_0\) (a multiple of 18480), the prime \(d\equiv q_0/2-1\pmod{q_0}\) and the imaginary quadratic field \(K=\mathbb Q(\sqrt{-d})\) |
| \(R_q(x)\) | the prime remainder: the object of the one-sided criterion |
| \(m\) | the number of lifts, \(m\in[\sqrt x,2\sqrt x]\) |
| \(h,\ \mathrm{rem}\) | the main amount and the remainder: \(\mathrm{rem}\) is the sum over the \(a\)-places of the prime sums minus their expected values, equal to \(a\,\#\Phi_b\,R_{q_0}(x)\) apart from the terms at the cut-off \(x_1\) |
| A, B, C | the three theorems: short forms, enough forms, integral forms are long |
| main inequality | \(m\,\mathrm{rem}\le f\,a\log^5 b\) |

## Sources

- The definition of the statuses: the project's requirements document (version of 2026-11-30); the site's code `src/status-info.js`.
- The references behind the generic names are in [the literature](#/papers): the main text is V. Liu, *The Rhythm of Primes* (version 1.0.0, CC BY 4.0, hosted here); the outline read first is M. O. Rubinstein's outline (Hexagon 2611.01258v2, CC BY 4.0, hosted here); the comparison texts are P. D. Nelson's workbook and Y. Li's detailed exposition.
- Code: <https://github.com/lsernau/grh-lean>, `grh/src` at commit `72fead102f663d5c7a407964a13dc0cf9d977207`.
