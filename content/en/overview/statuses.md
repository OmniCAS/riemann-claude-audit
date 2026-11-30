Every page of this book carries one status label in its header, saying how far the page explains the mathematics. The label takes one of the seven values below; concept pages, the table of contents, lists, the results table and the dependency graph use the same colours. Machine checking is not a label of a page: which checks by others this formalisation has passed is reported once, in the chapter [This formalisation and the community's checks](#/book/g-claim). This page also explains how sources are cited, where the code anchors link to, and how pages not yet written are shown.

## The seven statuses

| Label | Meaning |
|---|---|
| {{status:proof}} | The page gives a complete argument, compared with the statement and the steps of the proof in the code. |
| {{status:reconstruction}} | The argument is written after one text and compared with the file headers of the code; the page names the text. |
| {{status:sketch}} | Only the shape of the argument: the main steps and how they fit together; the details stay in the code and the literature. Used mostly where the main-line text gives only an outline. |
| {{status:statement}} | Only what the code proves (read from its declarations and file headers), without the argument. |
| {{status:classical}} | A result of the standard literature, cited in the page's section of sources. When Mathlib has it, the header also says “In Mathlib” and the Mathlib names are recorded. |
| {{status:conjecture}} | An open conjecture: the Riemann Hypothesis, the generalised Riemann Hypothesis and the other conjectures the book mentions. |
| {{status:definition}} | A standard definition, or one of the code: neither true nor false; the question is whether it is faithful to what it names. |

## Order

The first four labels are about the argument, in order of depth: proved in the book, then reconstructed from a text, then an outline of the argument, then the statement only. The last three are not on this line: classical results have standard sources, conjectures have no proof, and definitions need none.

A page states only how far it itself goes. The prerequisites of a result may stop at different depths; the dependency graph and the list of all prerequisites of each page show them.

## How claims are marked

The label in the header gives the status of the main content of the page. A single claim that differs from the header may be marked at the end of its sentence, a few times per page at most. The text never calls the Riemann Hypothesis a proved theorem: what can be said is that this formalisation has passed machine checks run by others, and that the mathematical argument has no peer-reviewed written proof yet.

## How sources are cited

The text states the mathematics directly. Names of authors, titles, addresses and hashes appear only in the section of sources at the end of each page and in the list of [papers](#/papers). In the text only generic names are used: “the main-line text” (the complete text this book follows, compared with the code item by item), “the first-reading outline” (the best text for the overall picture), “the comparison texts” (the other expositions), “the announcement”, “the archive” and “the community repository”. Where a text and the code disagree, the code decides, and the divergence is recorded in Appendix C.

## Code anchors

The code anchors of a concept page list the relevant source paths, relative to `grh/src`; they open the source at the pinned commit. The [code graph](#/code-graph) is being rebuilt.

## Pages not yet written

The concept registry lists all concepts, but only some have a written page. A concept without one is shown as an outline page: the header, the summary, what the page will cover, the sections it will have (each marked “to be written”), its dependencies, sources and code anchors, with the mark “to be written”. In the table of contents such entries have a hollow dot, and every chapter shows how many of its sections are written.

## Notation used throughout

| Symbol | Meaning |
|---|---|
| \(q_0,\ d,\ K\) | the modulus \(q_0\) (a multiple of 18480), a prime \(d\equiv q_0/2-1\pmod{q_0}\) and the imaginary quadratic field \(K=\mathbb Q(\sqrt{-d})\) |
| \(R_q(x)\) | the prime remainder: the object of the one-sided criterion |
| \(m\) | the number of lifts, \(m\in[\sqrt x,2\sqrt x]\) |
| \(\mathrm{rem}\) | the combination of the remainders at two cut-offs; the main inequality is \(m\cdot\mathrm{rem}\le f\,a\log^5 b\) |
| A, B, C | the three theorems: short forms, enough forms, integral forms are long |

## Sources

- The definitions of the statuses: the requirements document of this project (version of 2026-11-30).
- The documents behind the generic names are in the [papers](#/papers): the main-line text is V. Liu, *The Rhythm of Primes* (version 1.0.0, CC BY 4.0, hosted here); the first-reading outline is the outline of M. O. Rubinstein (Hexagon 2611.01258v2, CC BY 4.0, hosted here); the comparison texts are the workbook of P. D. Nelson and the detailed exposition of Y. Li.
- Code: <https://github.com/lsernau/grh-lean>, `grh/src` at commit `72fead102f663d5c7a407964a13dc0cf9d977207`.
