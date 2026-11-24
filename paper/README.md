# Paper

*The Alpöge–Claude route to the Riemann Hypothesis and to GRH for Dirichlet L-functions: a book for human readers.*

This is the repository's PDF. A Lean 4 development released on 20 November 2026 (175,187 files) states the Riemann Hypothesis and GRH for Dirichlet L-functions as its final theorems. The book explains to a mathematician how this route argues. It covers what is claimed, the overall idea, what each step does, why it is needed and why it holds, which classical results it uses, and where the new mathematics is. It is not a translation of the code. It is written in English. It never states that the Riemann Hypothesis has been proved: no human-reviewed complete proof exists, and this book is not one.

## Sources

The code is the final authority. The understanding comes from the written reconstructions, read side by side:

- Adriazola (end to end; the book follows its route);
- Rubinstein (the case of ζ);
- Jaswal (map to the files; ten statements without a reference);
- Kramer (thematic);
- Zhang (origins of the ideas);
- Naskręcki (architecture).

Where they disagree in the written parts, a footnote says so. Appendix C compares them step by step. The brief is `projects/11-22-riemann-claude-audit/PRD.md` in the workspace.

## Status: draft

`main.pdf` has **160 pages**. It is compiled from `main.tex` with Tectonic 0.17.0. The build has no overfull or underfull boxes, no undefined references, no font warnings and no BibTeX warnings.

| Part | Chapters | State | Results | With proof | Sketched | Proof to be written |
|---|---|---|---|---|---|---|
| 0 Guide | 2 | written | 0 | 0 | 0 | 0 |
| I Statements and the analytic frame | 5 | written | 19 | 16 | 1 | 1 |
| II Where the idea comes from | 4 | written | 10 | 7 | 0 | 0 |
| III The accounting of the chain | 4 | written | 7 | 6 | 0 | 0 |
| IV Finite places: the gain at inert primes | 3 | written | 7 | 0 | 5 | 0 |
| V The archimedean side | 4 | written | 7 | 1 | 3 | 2 |
| VI Galois cohomology and p-adic Hodge theory | 5 | written | 19 | 1 | 2 | 9 |
| VII Records and seesaw identities | 2 | written | 7 | 0 | 3 | 3 |
| VIII Host fields and auxiliary primes | 3 | written | 21 | 15 | 4 | 1 |
| IX Assembly | 3 | written | 8 | 7 | 0 | 1 |
| X The formalised literature | 1 | skeleton | 0 | 0 | 0 | 0 |

The written parts give explanations, precise statements, proofs where the sources and the code give them, and background chapters. Results not counted in the last three columns are classical results stated with a reference. In the written parts, the results marked "to be written" are statements proved in the later, skeleton parts (for instance the window inequality and the existence of tied data), and the spreading condition on the tops, which no written account proves yet. The skeleton parts give the main statements, sketches where available, and a box saying what each chapter will explain. Each chapter ends with the concept ids of the website's registry (967 concepts), so book and site share one vocabulary.

Appendices:

- A: results, Lean anchors and status (generated);
- B: the verification record;
- C: the reconstructions compared step by step;
- D: the ten statements without a known reference;
- E: the internal packages not yet read;
- F: the formal artefacts left out of the body;
- G: notation.

## Files

| File | Content |
| --- | --- |
| `main.tex` | the book (`amsbook`, one-sided): the `\part` lines and an `\input` per chapter |
| `preamble.tex` | packages, theorem environments, `\New`, the metadata command `\meta`, the boxes `\ProofToWrite` and `\Expansion`, the footer `\Concepts`, the status labels |
| `parts/00-guide/` … `parts/10-literature/` | Parts 0–X, one file per chapter (`NN-<name>.tex`, chapters 1–36) |
| `parts/00-guide/chapter-table.tex` | generated; do not edit |
| `parts/99-appendices/A-results.tex` | Appendix A, generated; do not edit |
| `parts/99-appendices/B-verification.tex` … `G-notation.tex` | Appendices B–G |
| `tools/build_tables.py` | regenerates the chapter table and Appendix A from the chapter files |
| `tools/check_concepts.py` | checks the concept ids of `\Concepts`, `\Expansion` and `\cid` against `content/registry.yaml` and compares each chapter's list with the sections of its website chapter (`\SiteChapter{id}`, `content/book.yaml`); `--strict` makes old ids and differences errors |
| `refs.bib` | bibliography (BibTeX, style `amsalpha`) |
| `main.pdf` | the compiled book |

Each numbered result carries `\meta{label}{class}{machine}{prose}{texts}{Lean anchor}{cross-checks}`. The command prints nothing; the generator collects it for Appendix A. Each chapter line ends with `\SiteChapter{id}`, the website chapter it corresponds to; it also prints nothing.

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

## Next

Write Parts IV–VII (the geometric core: statement, mechanism, code location, status, and say where the reading stops), then Part X and the appendices. Open points from the code: where the tie hypotheses that link the theta-derivative kernels to the Weil-representation side (`UnfAll`, `BesselId`, `MIstar2`) are discharged on the final route.
