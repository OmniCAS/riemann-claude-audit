# How to read this site

## Status labels

Every substantive claim is followed by one label. The labels take only five values: Certified, Third-party checked, Code review, Paper, Not verified (defined in [0.1](#ch:0.1)). "Certified" is used only for comparator runs of our own: the Lean kernel accepts the proof, the statements of the Solution match a Challenge that imports only Mathlib, and the only axioms are `propext`, `Classical.choice`, `Quot.sound`. Checks reported by others, even kernel replays, are labelled "Third-party checked" only.

The label of a check of ours that is still running is kept in one data file; while it runs it shows as "Check running", and when it ends it becomes the corresponding label, everywhere on the site at once. No check of ours is running at present.

Each chapter also has a chapter label, kept in the table of contents, giving the status of the chapter's main content; the left-hand contents show it as a coloured dot. To colour a whole part ([0.3](#ch:0.3)) we take the weakest of its chapters, in this order of strength:

Certified ＞ Third-party checked ＞ Code review ＞ Check running ＞ Paper ＞ Not verified.

## How sources are cited

The body states the mathematics and the findings directly. Names of authors, titles of documents, URLs, hashes and "who said what" appear only in [Appendix B, Sources](#ch:B). The body uses generic references only: "the announcement" (4 pages), "the archive" (the source package joined from 14 parts), "the reconstruction written from the code" (a 168-page draft), "the MIT verification record", "the community blog".

The reconstruction is a natural-language account rewritten from the code and has not been reviewed itself, so every mathematical argument that comes only from it is labelled "Paper". It calls the definitions of the code by descriptive names of its own; we keep those names and its notation, for instance (ZF), (ZF∗), (LG), (LLC⁻), (V).

## Original code and community version

- **Original code**: the published archive. It is identical, byte for byte, to the first commit of the community repository {{code-review}}. Everything this site says refers to the original code.
- **Community version**: later commits of the community repository delete files the proof does not use and shorten some proofs; the text of the five final statements is unchanged {{code-review}}. The differences are in [VIII.5](#ch:VIII.5).

## Code anchors

Each part lists the source directories it concerns ("code anchors"). Opening one leads to that directory in [VIII.4, the dependency graph](#ch:VIII.4), where every file links to the original code, and files that were not deleted also to the community version. The dependency graph is an import graph aggregated by directory, not a graph of dependencies between declarations.

## Chapters to be expanded

Chapters marked "To be expanded" have, for now, a one-paragraph summary, the planned sections and the code anchors; their chapter label gives the status of what the summary describes.

## Notation used throughout

| Symbol | Meaning |
|---|---|
| (ZF) | For every primitive character ψ and $\operatorname{Re}s>\tfrac12$, $L(s,\psi)\neq0$ ($s\neq1$ when $\psi=1$) |
| (ZF∗) | The same conclusion for all Dirichlet characters |
| (S1)–(S4) | The final statements: RH, half-plane non-vanishing, critical line for all characters, critical line for primitive characters |
| $G_\zeta$, $G_\chi$, $G_\Lambda$ | Smoothed Chebyshev functions and their weighted combination |
| (A)–(D) | The four load-bearing points: square-root bounds for twists, the divisibility inequality and loss bounds, the identification hypothesis, the plus part of the Ш window bound |
