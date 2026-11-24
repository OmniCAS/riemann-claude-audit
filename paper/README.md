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

`main.pdf` has **199 pages**. It is compiled from `main.tex` with Tectonic 0.17.0. The build has no overfull or underfull boxes, no undefined references, no font warnings and no BibTeX warnings.

| Group | Chapters | State | Results | With proof | Sketched | Proof to be written |
|---|---|---|---|---|---|---|
| Guide | 0 | written | 0 | 0 | 0 | 0 |
| Preliminaries | 1 | skeleton | 2 | 2 | 0 | 0 |
| The problem itself | 2–10 | 1 written, 8 skeleton | 4 | 1 | 0 | 0 |
| The analytic frame | 11–15 | written | 15 | 13 | 1 | 1 |
| Origins of the idea | 16–20 | 4 written, 1 skeleton | 9 | 7 | 0 | 0 |
| The accounting of the chain | 21–27 | 4 written, 3 skeleton | 7 | 6 | 0 | 0 |
| Divisibility at the finite places | 28–30 | written | 7 | 0 | 5 | 0 |
| The archimedean side | 31–36 | 4 written, 2 skeleton | 7 | 1 | 3 | 2 |
| Tate–Shafarevich groups and Galois representations | 37–45 | 5 written, 4 skeleton | 19 | 1 | 2 | 9 |
| Seesaw identities and integral structures | 46–48 | 2 written, 1 skeleton | 7 | 0 | 3 | 3 |
| Auxiliary primes and host fields | 49–51 | 2 written, 1 skeleton | 20 | 15 | 4 | 1 |
| The assembly | 52–55 | 3 written, 1 skeleton | 8 | 7 | 0 | 1 |
| The formalised classical theorems | 56–67 | skeleton | 0 | 0 | 0 | 0 |
| Verification and code | 68–71 | 1 written, 3 skeleton | 0 | 0 | 0 | 0 |

The chapters correspond one to one to the chapters of the website (`content/book.yaml`) and have the same numbers; the groups are not numbered. The restructure is in progress (plan: `projects/11-22-riemann-claude-audit/reports/pdf-restructure-sketch.md` in the workspace): each chapter's concept list equals the sections of its website chapter; a skeleton chapter gives the website's chapter introduction, any sections already moved into it, and a box with the concepts it will explain (steps 6 and 7). Chapters marked skeleton may contain written sections.

The written parts give explanations, precise statements, proofs where the sources and the code give them, and background chapters. Results not counted in the last three columns are classical results stated with a reference. In the written parts, the results marked "to be written" are statements proved in the later, skeleton parts (for instance the window inequality and the existence of tied data), and the spreading condition on the tops, which no written account proves yet. The skeleton parts give the main statements, sketches where available, and a box saying what each chapter will explain. Each chapter ends with the concept ids of the website's registry (420 concepts), so book and site share one vocabulary.

Appendices:

- A: results, Lean anchors and status (generated), with a last section on the formal artefacts left out of the body;
- B: the texts compared step by step;
- C: the ten statements without a known reference;
- D: the internal packages not yet read.

The verification record is now Chapter 70, and the table of notation stands after the contents. The website's appendices E–P (timeline, verification and code in detail) are still to be added (step 7).

## Files

| File | Content |
| --- | --- |
| `main.tex` | the book (`amsbook`, one-sided): a `\Group` line per group of chapters and an `\input` per chapter; chapters start at 0 |
| `preamble.tex` | packages, theorem environments, `\New`, the metadata command `\meta`, the boxes `\ProofToWrite` and `\Expansion`, the footer `\Concepts`, the status labels |
| `parts/00-guide/` … `parts/68-event/` | the fourteen groups, in the order of the website; one file per chapter, `NN-<name>.tex` with the chapter number `NN` (chapters 0–71); a group's directory starts with the number of its first chapter |
| `parts/00-guide/chapter-table.tex` | generated; do not edit |
| `parts/99-appendices/A-results.tex` | Appendix A, generated; do not edit |
| `parts/99-appendices/A-artefacts.tex` | the last section of Appendix A (formal artefacts omitted from the text), input by the generated file |
| `parts/99-appendices/B-comparison.tex` … `D-packages.tex` | Appendices B–D |
| `parts/00-guide/notation.tex` | the table of notation, after the contents |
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
