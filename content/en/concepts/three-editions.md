## Content

The same five final theorems ([[main-file]]) have three Lean proofs, and one long text written from one of them. This book explains the readable edition.

### The original archive (20 November 2026)

The source published with the announcement, a tar archive joined from 14 parts: 175,187 `.lean` files, about 17.37 million lines, with no comments, no licence and no commit identifier; Lean and Mathlib v4.33.1. Every file lies in the import closure of `Main`, and the files are grouped into libraries `Development` (about 12.23 million lines), `Formalism`, `GroundTheory`, `ReciprocityTheory`, `CompanionTheory`, `PositivityTheory`, `Lemmata` and others. The announcement says that the generated text exceeds 250,000 pages and that only the Lean is published; that text has not been published.

### The compact and readable editions (25 November 2026)

At the pinned commit the rewriting's repository has two folders, each its own Lake project, proving the same five theorems with the same toolchain ([[toolchain-mathlib-pin]]). The README calls it a shorter rewriting of the original proof: it follows the same method, many steps are proved by other arguments, and some material, mostly background, was ported from the original archive and then rewritten. The repository describes itself as a research artifact, not maintained and not accepting contributions; the licence is Apache-2.0.

- **The compact edition** `grh-compact/`: about 76,000 lines of code (about 95,000 non-blank lines with comments, about 113,000 lines in all); `src/Lib` has 573 files and `src/New` 219. The README says the proofs are written to be short, not to be easy to read.
- **The readable edition** `grh/`: about 300,000 lines of code (about 433,000 non-blank lines with comments, about 477,000 lines in all), 803 files; `src/Lib` has 495 files and 177,492 lines of code, holds known results that Mathlib lacks, and imports nothing from `src/New`; `src/New` with `Main` and `Statements` has 308 files and 122,410 lines of code, in 8 folders, the first seven in the order of the argument and the last an appendix. It comes with a reading guide `GUIDE.md`, an index of results and sources `INDEX.md`, the titles of all files `CONTENTS.md` and a table of checked citations `REFERENCES.md`, and every file has a long head. The README says that, compared with the compact edition, some of its steps use other arguments.

### The main text (27 November 2026)

The main text that this book follows was written from the readable edition; it has 497 pages, and 677 anchors tie its statements to declarations at the pinned commit ([[comparison-texts]]).

### Which one this book explains, and why

The book explains the readable edition, pinned at one fixed commit of the rewriting's repository (see the sources). The reasons: it is the only one written to be read, with a reading guide, an index and file heads; the main text and the comparison texts are written from this commit or defer to it; it proves the same statements as the compact edition, while the size of the original archive makes a file-by-file reading impossible. The old route through the original archive is archived with the earlier version of the book ([[original-route]]).

## Example

| | original archive | compact edition | readable edition |
|---|---|---|---|
| lines of code | about 17.37 million | about 76,000 | about 300,000 |
| `.lean` files | 175,187 | 794 | 803 |
| comments | none | fewer | a head in every file |
| Lean | v4.33.1 | v4.35.0 | v4.35.0 |
| licence | none | Apache-2.0 | Apache-2.0 |
| proof terms in `Main.lean` | `rhOfAll`, `allChi` and others of the original code | `New.grh` and the two lemmas of `New/Main.lean` | the same |

The `Statements.lean` of all three defines the same four propositions, and the five theorems have the same names and types; the proofs differ. The difference in size shows in the dependency cones as well: for the original archive, the dependency closure computed from the export has 1,484,729 constants, and 804,912 of the project's 1,061,400 declarations are used; for the readable edition, the main text reports a dependency cone of 49,822 declarations for the five theorems, 9,621 of them under `New`, and the README says that only several hundred of the more than twenty thousand declarations are not used by the five theorems.

## Role in this problem

This page says which code the whole book explains. The Lean names and paths in the sources of every page refer to the files of the readable edition at the pinned commit; the same mathematical object often has different names in the three bodies of code, and the community repository keeps renaming ([[community-repo-drift]]).

## Sources

- The original archive: alpoge-lean-archive (14 parts, 175,187 files, about 17.37 million lines, Lean and Mathlib v4.33.1); the line counts of the libraries are in the section "Size" of the community's verification notes, repo-community-notes; the announcement alpoge-remark, page 2 (250,000 pages of text).
- The rewriting: repo-grh-lean, commit `72fead102f663d5c7a407964a13dc0cf9d977207` (2026-11-25): `README.md` (the two editions, "Status", licence), `grh/README.md` and `grh-compact/README.md` (section "Layout": lines and files), `grh/INDEX.md` (files and lines of Lib and New), `grh/GUIDE.md`.
- The main text: Liu, *The Rhythm of Primes* (paper-liu-rhythm), §1.1 (page 3), §1.4 (page 6), Appendices C and E.5 (pages 484, 491).
- Dependency cones: data-shore-dependencies (the original archive, computed from the MIT export); Liu, Appendix E.5 (the readable edition).
