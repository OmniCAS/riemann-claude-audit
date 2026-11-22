# Master outline of a written proof

`main.tex` is the master draft of a conventional, written account of the argument in the Lean 4 development released on 20 November 2026. The development states RH and GRH for Dirichlet L-functions. **This version is an outline only.** No human-reviewed complete written proof of this argument exists, and nothing here asserts that the Riemann Hypothesis has been proved.

- Language: English. This is the usual language for a mathematical manuscript, and all the sources and Lean names are in English.
- Build: `~/.local/bin/tectonic -X compile main.tex` (XeTeX; bibtex runs automatically). The build is clean, with no warnings.
- Layout: `preamble.tex` holds the macros. `parts/00-introduction.tex` explains how to read the outline and gives the map, the disagreements and the index of fields. `parts/01`–`07` are Parts I–VII, and `parts/08-appendices.tex` holds the appendices. `refs.bib` is the bibliography.

## How a section is written

Every section has the same fields:

- `\Kind{precise|partial|pending|review}`: the kind of statement the section proves.
- The statement itself, in a numbered theorem environment.
- `\Deps`: the dependencies.
- `\Sources` and `\Lean`: the reconstructions side by side, and the Lean files or declarations.
- `\Status{machine}{mathematics}`.
- `\Disagree`, where the sources differ.
- `\Expand{...}`: a visible box that marks the room reserved for the expansion.

`\pend` marks a statement that is still to be supplied.

## Sources

| Key | Text | Licence |
|---|---|---|
| A | Adriazola's end-to-end reconstruction, the main line | CC BY 4.0 |
| Ru | Rubinstein et al. | link only |
| J | Jaswal | CC BY |
| K | Kramer | CC BY |
| Z | Zhang | link only |
| N | Naskręcki | 0BSD |

**G** is an anonymous 168-page reconstruction whose origin is unknown. It is used internally only and must not be cited as a public source.

Part VII lists the 185 formalised literature inputs. Their paraphrases are taken from G and have not yet been compared with the Lean declarations.
