## Statement

By part of this book, how far each step of the argument has been checked (as of 2026-11-22):

| Part | Step | Checked to | Label here |
|---|---|---|---|
| I | Endgame \((\mathrm{ZF}\ast) \Rightarrow\) (S1)–(S4) | certified by our comparator run | {{status:certified}} |
| I | Windowed Landau criterion | complete proof in the text of the main-line paper §2; another complete proof in the zeta-case guide; the development's statement read by us | {{status:paper}} |
| II | Stepanov model, slope inequality for lattices over the integers, Hilbert determinant | complete proofs in the main-line paper §3, classical in substance; the manuscript does not write out Bost's slope inequality over number fields | {{status:paper}} |
| III | Accounting of the chain (Result 2), inert-prime identity (Result 3) | proved in the text; the three error shapes are the manuscript's reading of the archive's error terms | {{status:paper}} |
| IV | Gain at inert primes, loss `LPprime` | reconstructed from the Lean text with no package remaining; the zeta-case guide writes the divisibility conditionally on an integrality hypothesis taken from Lean | {{status:unverified}} |
| V | Height and CM period, effective Hilbert–Samuel, frame theorem | reconstructed; the exact identity at good primes, the tower and covolumes, the discrete-series counting only above the packages PC-1, PC-2, PC-5 | {{status:unverified}} |
| VI | Automorphy part of the \(\text{Ш}\) window bound, torsion bound and Wach realisation, Theorems B and C | reconstructed; Theorems B and C only above the package PC-3 | {{status:unverified}} |
| VII | Seesaw identities, integrality of theta series, records | only above the packages PC-4, PC-7, PC-6 | {{status:unverified}} |
| VIII | Auxiliary primes and host field (Result 5, R5) | proved in the text from the classical inputs (C1)–(C8); (C7) quoted from the archive; the combinatorial condition `BadOK` only read | derivation {{status:paper}}, conclusion depends on (C7) |
| IX | From the excess to a bound at a point (Result 4) and the assembly | proved in the text | {{status:paper}} |
| X | Literature statements of the development | not compared with the sources; one community member reviewed 105 of them, and 83 more remain unreviewed | {{status:unverified}} |

That the whole development holds in the sense of Lean's kernel is reported by third parties; this is the same for every row and is not repeated in the table {{status:third-party}}.

## Intuition

**Compared with the boundary table of the main-line paper.** The table of §11 of the main-line paper marks each component as “proved here”, “reconstructed” or “reconstructed above a package”, and names its external boundary. Our labels differ from it in four ways:

1. **“Reconstructed” is labelled not traced.** The manuscript's “reconstructed” means: the Lean proof was read and written in ordinary mathematics down to classical statements or named published theorems. It is an account read off the Lean text, drafted by an AI model, not checked against a second independent reading, and not a kernel check. We label it “not traced”; only what is proved in the text is labelled “text reconstruction”.
2. **The endgame.** The manuscript does not treat the endgame separately; for it we rely on our own comparator certification.
3. **The proof of the frame and the proof in the archive are not the same.** The manuscript says that the frame it proves matches the statements it read in the archive, but it did not compare the proofs. Our “text reconstruction” refers to the mathematical argument; the archive's own Lean proofs have only the third-party check of the whole.
4. **The state of the formal check.** The manuscript quotes the joint statement that the formal proof is certified correct; we follow the MIT verification record: at 16:20 UTC the official kernel's check of the full export and the full `lake comparator` run were still running.

**The distribution.** What can be proved completely are the two ends: the analytic end (Parts I to III) and the assembly end (Parts VIII and IX); the geometric core in between (Parts IV to VII) is not traced. Of the four load-bearing points, (A) lies in Part VIII and its derivation is proved in the text; (B) lies in Part IV, (C) in Part IX (the interface between lattice data and sums over primes), (D) in Part VI, and all three are not traced ([[argument-architecture]]).

## Examples

**How the label of one row is obtained.** Result 5 of Part VIII says: on large windows, almost all candidate primes \(q\), \(d\) make the twisted characters satisfy square-root bounds and zero-free regions. Its derivation is written out completely in §8 of the manuscript, from the inputs (C1)–(C8): (C1)–(C6) and (C8) are quoted from the literature, and (C7), a statement about primes in progressions of large modulus, is quoted from the archive. The manuscript calls (C7) the weakest of the quoted inputs: it did not find in the literature the relative form that the second stage needs, and the derivation from a theorem of Gallagher's type has not been compared with the original.

By the rule “take the weakest step”:

- the derivation itself: text reconstruction {{status:paper}};
- (C1)–(C6), (C8): classical, but the forms quoted by the manuscript still have to be compared with the sources;
\(- (C7)\): not traced ([[dev-pnt-relative-error]]) {{status:unverified}};
- so Result 5 as a mathematical conclusion is not traced until (C7) is checked.

The table's entry “derivation text reconstruction, conclusion depends on (C7)” says these two things separately.

## Role in this problem

The table tells the reader where to spend effort, and it decides how this book is written: Parts 0 to III are written as complete chapters, the provable parts of Parts VIII and IX are written with proofs as well, and Parts IV to VII are written as “statement — mechanism — location in the code — status”, saying explicitly where reading is unfinished. The master key of the statuses is [[three-state-summary]], the main-line paper itself is [[main-line-paper]], and the fact that there is no human-reviewed proof is [[no-human-proof]].

## Common pitfalls

- **Taking “reconstructed” for “proved”.** We label only what is proved in the text as “text reconstruction”.
- **Taking “no package remaining” for “fully read”.** When the manuscript says that a component has “no remaining internal package”, it means that its proof in the Lean text has been read down to the external boundary; every published statement on that boundary still needs a comparison with its source in both directions.
- **Thinking the not-traced rows have not been machine-checked.** Like every other row, they are covered by the third-party check of the whole; “not traced” is about the mathematics.

## Sources

- Main-line paper (paper-adriazola-route) §10 (status of the results, the remark on (C7)), §11 Table 1 (reconstruction boundary), §1.3 (internal packages), §8 (Result 5 and (C1)–(C8)).
- Zeta-case guide (paper-rubinstein-zeta) Part II §1 (window criterion), §III.1–III.2 (estimates for the auxiliary primes), §III.5 (divisibility at inert primes, conditional on an integrality hypothesis taken from Lean).
- Review of the literature statements: repo-community-issue39.
- State of the formal check: MIT verification record (verify-mit-sutherland), 2026-11-22 16:20 UTC; joint statement: community blog (blog-lean-joint-statement).
- This site: `lean/comparator/endgame.json` (certification of the endgame); the guide “The state of the checks”.
