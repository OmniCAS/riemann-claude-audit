Every substantive claim on this book carries a status label that says how far it is checked. The labels take only the nine values below; concept pages, the table of contents, the lists, the results table and the dependency graph use the same colours. This page also explains how sources are cited, how the original code differs from the community version, and how pages that are not yet written are shown.

## The nine statuses

| Label | Meaning |
|---|---|
| {{status:certified}} | Checked by a comparator run of our own: the Lean kernel accepts the proof, the statements match a challenge file that imports only Mathlib, and the only axioms are `propext`, `Classical.choice`, `Quot.sound`. Used only for our own runs. |
| {{status:third-party}} | Machine checks reported by others (build, kernel replay, independent checkers, statement comparison), not reproduced here. |
| {{status:code-review}} | Our static reading of the source code, without compiling or running it. |
| {{status:paper}} | Text reconstruction: this book gives a readable proof of this step, or one or more natural-language reconstructions give the argument for it. The page's “Sources” section names which reconstruction supports it (the main-line paper, the zeta-case guide, the code-map guide, the long exposition, the attribution note, the architecture guide, …), and the accounts are cross-compared with the code where possible; not checked by a machine or by us. |
| {{status:unverified}} | Not traced: no reconstruction traces this step to the code, or the accounts disagree and the code has not settled it. Also used for checks not yet completed and for open questions. |
| {{status:classical}} | A classical result of the standard literature, independent of this development; the source is in the page's “Sources” section. |
| {{status:conjecture}} | An open conjecture: the Riemann Hypothesis, the generalized Riemann Hypothesis and the other conjectures the book discusses. They are the problem itself, not a step of the development; the text says what the proof route claims about them. |
| {{status:mathlib}} | A definition or theorem formalised in Mathlib, the part that the five final statements use directly. |
| {{status:definition}} | A definition of the development: it is neither true nor false; the only question is whether it is faithful to the classical object its name refers to. |

“Certified” is used only for comparator runs of our own. Checks reported by others, even kernel replays, are labelled “Third-party checked” only.

Machine checking and mathematical tracing are reported separately. Every statement in the dependency closure of the final theorems lies in the archive, and the whole archive has been machine-checked by others: according to the MIT verification record (as of 2026-11-22), all 175,187 modules were replayed module by module and accepted by Lean's official kernel (leanchecker) and by lean4lean, and the full export was accepted by the independent checkers nanoda and con-leche; the official kernel's check of the full export is still running, and this book has reproduced none of these checks {{status:third-party}}; so the label in a page header records whether the step has a readable written proof and how far it has been traced, not whether it has been checked. Readers should not read “Not traced” as “nobody has checked it”: a deep statement without a complete written proof is labelled “Not traced” {{status:unverified}}. The machine checks of the whole development are reported separately, in [third-party checks](#/third-party) and [the state of the checks](#/verification-status). Only the endgame, certified by this book's own comparator run, is labelled “Certified”.

## Order of strength

The five labels about this development lie on two axes, which are compared separately and not on one line.

- Machine checking: Certified ＞ Third-party checked. Code review is this book's static reading and is not a machine check.
- Written proof and tracing: Text reconstruction (a readable written argument exists) ＞ Code review (the derivation was read in the code but not written as a mathematical proof) ＞ Not traced.

A step for which this book itself gives a complete proof is also labelled “Text reconstruction”, and the text says “the book gives a complete proof”, to distinguish it from steps supported only by external reconstructions.

Pages at the level of the theorem (the claimed theorem, the five final statements, the deep statement (ZF) and the window inequality) carry two labels side by side in the header, “Written proof: not traced”, then “Machine check: third-party checked”. The first is the main label, which colours the contents, the lists and the dependency graph; every other page carries one label.

On each axis, a conclusion gets the weakest label among the steps it depends on. The endgame, for instance, is certified, but on the machine-checking axis the final statements as a whole are third-party checked only, because the endgame takes the deep statement as its hypothesis; on the written-proof axis the final statements are not traced, because the deep statement has no complete written proof yet.

## How claims are marked

Every substantive claim of a page about this development ends with a status label; the metadata header of a page has one more label for the status of its main content. Classical results and Mathlib's definitions are labelled once, in the header. The text never says that the Riemann Hypothesis is “proved”: the accurate word is “claimed”, together with how far each step is checked.

## How sources are cited

The body states the mathematics and the findings directly. Names of authors, titles of documents, URLs, hashes and “who said what” appear only in the “Sources” section at the end of each page and in the list of [papers](#/papers). The body uses generic references only: “the announcement” (4 pages), “the archive” (the source package joined from 14 parts), “the main-line paper” (a 67-page end-to-end reconstruction drafted by AI and not reviewed), “the companion guides” (other reconstructions and guides covering part of the argument: the zeta-case guide, the code-map guide, the long exposition, the attribution note, the architecture guide and others), “the MIT verification record”, “the community blog”, “the community repository”.

Each reconstruction is a natural-language account read from the Lean code, and none has been reviewed. This book follows none of them alone: for every step of the argument the code and the accounts are compared side by side; where they agree the step is labelled “Text reconstruction” and its sources name the reconstructions it rests on; where they disagree and the code has not settled it, or where no account traces the step to the code, it is labelled “Not traced”. A reconstruction obtained by reading Lean text is not a kernel check. The main-line paper is the most complete single account. We keep its names and numbering, for instance the interface statements R1–R7, the internal packages PC-1…PC-7 and the classical inputs (C1)–(C8); the notation (ZF), \((\mathrm{ZF}\ast), (\mathrm{LG}), (\mathrm{LLC}^{-})\), (V) is our own. There is a four-letter English word this book does not use; the statements that would carry it are called “initial forms”, written (Init).

## Original code and community version

- **Original code**: the published archive. It is identical, byte for byte, to the first commit of the community repository {{status:code-review}}. Everything this book says refers to the original code.
- **Community version**: later commits of the community repository delete files the proof does not use and shorten some proofs; the text of the five final statements is unchanged {{status:code-review}}. The differences are in [the original code and the community version](#/community-version).

## Code anchors

Concept pages list the source paths they concern (“code anchors”). Opening one leads to that directory in [the directory-level import graph](#/code-graph), where every file links to the original code, and files that were not deleted also to the community version. The import graph is aggregated by directory; it is not a graph of dependencies between declarations.

## Pages not yet written

The concept registry lists all concepts, but only some have a written page. A concept without one is shown as an outline page: the metadata header, the summary, the sections planned for it (each marked “to be written”), its dependencies, sources and code anchors, with the mark “To be written”. In the table of contents such entries have a hollow dot, and every chapter shows how many of its sections are written.

## Notation used throughout

| Symbol | Meaning |
|---|---|
| (ZF) | For every primitive character \(\psi\) and \(\operatorname{Re}s>\tfrac12\), \(L(s,\psi)\neq0\) (\(s\neq1\) when \(\psi=1\)) |
| \((\mathrm{ZF}\ast)\) | The same conclusion for all Dirichlet characters |
| (S1)–(S4) | The final statements: RH, half-plane non-vanishing, critical line for all characters, critical line for primitive characters |
| \(G_\zeta\), \(G_\chi\), \(G_\Lambda\) | Smoothed Chebyshev functions and their weighted combination |
| (A)–(D) | The four load-bearing points: the auxiliary prime pair and square-root bounds for twists, divisibility along the chain and the loss bound, the interface between lattice data and the sum over primes, the \(\text{Ш}\) window bound |
| R1–R7 | The interface statements (R1–R6 of Section 6 of the main-line paper and R7 of Section 7.4), through which the geometric core enters the analytic frame |
| PC-1…PC-7 | The seven internal packages the main-line paper lists as not yet read (see the [home page](#/)) |

## Sources

- The definitions of the statuses and the generic references: our audit report (2026-11-22), not published.
- The documents behind the generic references are in the list of [papers](#/papers): the announcement, the archive, the main-line paper (J. Adriazola, *An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*, CC BY 4.0, hosted here), the companion guides (the group “Reconstructions and guides”), the MIT verification record, the community blog, the community repository.
- Numbering of the interface statements and internal packages: main-line paper §1.3, §6, §11.
- The reconstructions behind “Text reconstruction” (generic reference \(\to\) document): the main-line paper (J. Adriazola), the zeta-case guide (written by AI at the behest of M. O. Rubinstein), the code-map guide (M. Jaswal), the long exposition (B. Kramer), the attribution note (Robin Zhang), the architecture guide (B. Naskręcki); all in the group “Reconstructions and guides” of the [papers](#/papers). The labels follow this project's requirements document on two axes: machine checking (certified by us, third-party) and written proof and tracing (text reconstruction, code review, not traced).
