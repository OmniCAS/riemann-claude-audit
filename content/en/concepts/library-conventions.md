## Definition

The `src` of the code explained here has two parts. The **library** `src/Lib` has 495 files and 177,492 lines of code in 16 topic folders (plus two loose files, `Base.lean` and `Speed.lean`); it holds results classed as known in the literature that Mathlib lacks, with the steps of their proofs, and it imports nothing from `src/New`. The **argument** `src/New` holds the set-up of the problem, the steps of the argument, and known results stated on its data. The documentation of the code calls this sorting a working classification.

The library follows two conventions.

1. **Only the form that suffices is proved.** A result named after a classical theory is often proved in the library only in a weak form or a variant that suffices, with its own definitions rather than those of Mathlib or of the textbooks.
2. **Sources are in the file heads.** The head of every file has a section "Relation to the literature" with sources or related work; `INDEX.md` collects them, and `REFERENCES.md` lists all citations and says which were compared with their sources.

The second convention has a definite scope. `REFERENCES.md` compared only part of the citations: it lists the 228 that took part in the comparison, of which 66 were compared with the source and their place confirmed, 35 had their place confirmed only at second hand (from a table of contents, a catalogue or another work's citation), 119 had the work found but no place given, and 8 were not compared and give no place; the citations of 122 further files were outside this comparison.

## Example

The reading guide gives an example of a weak form: the Galois representations attached to eigenforms match the Hecke polynomials only for most Frobenius elements and up to each \(\epsilon'>0\); local polynomials only annihilate and need not be characteristic; and no Weil–Deligne representation is built.

Two file heads state variants. The bound for odd classes (`Lib/Cyclotomic/OddSha.lean`): for large primes such a bound follows from the Iwasawa main conjecture, while here only an upper bound for the length at finite level is proved, given by one explicit integer that serves at every prime, \(2\) included. The comparison of trace formulas (`Lib/Adelic/TraceFormula/TraceComparison.lean`): it compares simple trace formulas of two unitary groups that differ only at real places, with integrable idempotent kernels of very regular discrete series in place of pseudo-coefficients, and with no truncation and no endoscopy.

So "known in the literature" has to be read case by case: a result may be the same as in the literature, a weak form, a variant, or a result proved only in this form. The pages of the chapters on the library say for each result which of these the code uses.

## Role in this problem

These conventions fix how to read the results of the library, and the part [known results in the library](#/book/part-library). An intermediate statement that does not live up to its name does not affect the correctness of the final theorems in the kernel's sense ([[what-a-build-establishes]]), but it determines what the argument says mathematically: a reader who takes a weak form for the classical theorem overestimates what it provides ([[statement-faithfulness]]). The expositions treat the library differently too; the main text states these variants in Appendix B without proof, noting in its source remarks how they differ from the literature ([[no-human-proof]]).

## Sources

- Lean, at commit `72fead10`: `grh/GUIDE.md`, last paragraph of §1 (the guide writes that small parameter as \(\eta\); here it is \(\epsilon'\), so as not to clash with the book's small parameter \(\eta\) of the data) and §4; `grh/INDEX.md`, opening (files, lines and classification); `grh/REFERENCES.md`, opening (scope and counts of the comparison); the heads of `Lib/Cyclotomic/OddSha.lean`, `Lib/Adelic/TraceFormula/TraceComparison.lean` and `Lib/GaloisRep/Main/AttachedRepresentations.lean`.
- Liu, *The Rhythm of Primes*, §1.4 (page 6) and Appendix B (from page 457).
