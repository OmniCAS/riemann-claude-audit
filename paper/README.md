# Paper

*The Riemann Hypothesis: the problem, its history, and a 2026 Lean proof route.*

This is the repository's PDF book. It explains the Riemann Hypothesis and the formalisation in Lean 4 that states it, with the generalised hypothesis for Dirichlet L-functions, as its final theorems: the rewritten development `grh/` of `lsernau/grh-lean` at commit `72fead10` (November 2026). The chapters correspond one to one to the chapters of the website (`content/book.yaml`) and have the same numbers. The brief is `projects/11-22-riemann-claude-audit/PRD.md` in the workspace.

## Sources

The code of `grh/` at `72fead10` is the final authority on what is stated. The main written account is Liu, *The Rhythm of Primes* (version 1.0.0, Zenodo 10.5281/zenodo.24593828); Rubinstein's outline (Hexagon 2611.01258) is the first comparison for the overall reading. Where a text and the code differ, the code decides, and Appendix C records the differences.

The formalisation has been checked by machine by others; the book cites their reports in Chapter 81 and does no checking of its own. There is no peer-reviewed written proof of the mathematical argument, and the book is not one.

## Status: draft (30 November 2026)

`main.pdf` has **201 pages**. Chapters 0–13, 16, 17, 24 and 25 are written; the other chapters and Appendices A, C, D are skeletons (the website's chapter introduction and a box with the concepts each will explain). The earlier drafts, which explained the original 17-million-line development, are on the branch `alpoge-original`.

| Group | Chapters | State | Results |
|---|---|---|---|
| Guide | 0 | written | 0 |
| Preliminaries | 1 | written | 8 |
| The problem itself | 2–10 | written | 59 |
| The idea of the proof | 11–13 | written | 16 |
| The reduction | 14–17 | 2 written, 2 skeleton | 12 |
| Lattices and the main inequality | 18–25 | 2 written, 6 skeleton | 9 |
| Derivatives of theta functions | 26–32 | skeleton | 0 |
| Upper bound: a composite lift (Theorem A) | 33–41 | skeleton | 0 |
| Spanning: a second moment (Theorem B) | 42–50 | skeleton | 0 |
| Lower bound: the determinant and one lift (Theorem C, I) | 51–58 | skeleton | 0 |
| Lower bound: congruences (Theorem C, II) | 59–68 | skeleton | 0 |
| Known results in the background library | 69–80 | skeleton | 0 |
| This formalisation | 81–84 | skeleton | 0 |

Each numbered result has one status, on one axis, how far it is understood: proof, reconstruction (with the texts that give it), sketch, statement, classical, conjecture, definition. Appendix B lists them with their Lean declarations.

## Files

| File | Content |
|---|---|
| `main.tex` | the book (`amsbook`, one-sided): a `\Group` line per group of chapters and an `\input` per chapter; chapters start at 0 |
| `preamble.tex` | packages, theorem environments, the metadata command `\meta`, the boxes `\ProofToWrite` and `\Expansion`, the footer `\Concepts`, `\Group`, `\SiteChapter` |
| `parts/00-guide/` … `parts/81-formalization/` | the fourteen groups, in the order of the website; one file per chapter, `NN-<name>.tex` with the chapter number `NN`; a group's directory starts with the number of its first chapter |
| `parts/00-guide/notation.tex` | the table of notation, after the contents |
| `parts/00-guide/chapter-table.tex` | generated; do not edit |
| `parts/99-appendices/B-anchors.tex` | Appendix B, generated; do not edit |
| `parts/99-appendices/A-symbols.tex`, `C-comparison.tex`, `D-original.tex` | Appendices A, C, D |
| `tools/build_tables.py` | regenerates the chapter table and Appendix B from the chapter files |
| `tools/check_concepts.py` | checks the concept ids of `\Concepts`, `\Expansion` and `\cid` against `content/registry.yaml` and compares each chapter's list with the sections of its website chapter (`\SiteChapter{id}`, `content/book.yaml`) |
| `refs.bib` | bibliography (BibTeX, style `amsalpha`) |
| `main.pdf` | the compiled book |

Each numbered result carries `\meta{label}{status}{-}{prose}{texts}{Lean declarations}{cross-checks}`; it prints nothing, and the generator collects it for Appendix B. The second argument is one of the seven statuses, or, in older entries, `core` or `std`, from which the status is derived. Each chapter line ends with `\SiteChapter{id}`, which also prints nothing.

## Building

From this directory:

```bash
python3 tools/build_tables.py
```

```bash
python3 tools/check_concepts.py
```

```bash
~/.local/bin/tectonic -X compile main.tex
```
