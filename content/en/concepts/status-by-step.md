## Content

[[three-state-summary]] gives the status on the two axes part by part. This page takes another angle and goes through the units of the argument: an end-to-end written reconstruction sums up the analytic framework in five numbered results, the inputs from the geometric core in a few load-bearing points, and lists seven internal packages not yet read through; this book keeps these labels. The tables give the status of each unit on the axis of written proof (as of 2026-11-24); on the axis of machine checking they are, like every declaration of the development, third-party.

### The five results

| Unit | Content | Pages of this book | Written proof and tracing |
|---|---|---|---|
| Result 1 | a one-sided bound on windows gives a zero-free region | [[windowed-landau-criterion]], [[windowed-landau-pole-data]] | text reconstruction; the book gives a complete proof |
| Result 2 | the bookkeeping of the chain: seven lattice inequalities give an upper bound for a sum over primes | [[seven-inequalities]], [[bookkeeping-lemma]], [[three-error-shapes]] | text reconstruction; the book gives a complete proof (given the seven inequalities) |
| Result 3 | the sum over inert primes equals the main term plus a \(G-G_\chi\) term exactly | [[inert-prime-identity]], [[balance-identity]] | text reconstruction; the book gives a complete proof |
| Result 4 | from the excess to a bound at a point | [[core-inequality]], [[window-inequality-at-point]], [[fourier-dictionary]] | text reconstruction; the book gives a complete proof (given the identification hypothesis and the host conditions) |
| Result 5 | auxiliary primes: almost all candidate pairs of primes give square-root bounds and zero-free regions for the twisted characters | [[engine-theorem]], [[existence-of-good-pairs]], [[mean-square-prime-family]], [[dev-pnt-relative-error]] | text reconstruction; the book gives a complete proof (from published classical inputs) |

### Load-bearing points and internal packages

| Unit | Content | Pages of this book | Written proof and tracing |
|---|---|---|---|
| (A) | square-root bounds for the twisted characters of the auxiliary pairs, holding pointwise for one chosen pair | [[load-bearing-a-twisted-bounds]] | text reconstruction: every step has a written argument from the classical inputs (C1)–(C8); the line-by-line comparison of the code's statements with the written proofs has not been done |
| (B) | divisibility along the chain and the loss bounds | [[load-bearing-b-divisibility]] | not traced: the valuation estimate has a complete proof, the integrality of the modified theta kernels is reconstructed only in the structure of its proof |
| (C) | the identification hypothesis: the quantity computed from the lattice data equals the arithmetic quantity over inert primes | [[load-bearing-c-identification]] | not traced |
| (D) | the plus part of the \(\text{Ш}\) window bound | [[load-bearing-d-sha-plus]] | not traced: the sign decomposition, the reduction to characters and other deductions have complete proofs, the inputs of the plus-part bound are read only as statements |
| (E) | weak forms of Galois representations and base change | [[load-bearing-e-galois-bc]] | not traced: the uniqueness in the partial local Langlands statement, the subtraction principle and the outer layer of (BC) have complete proofs, the stages of (LG) are read only as statements and as the structure of the proof |
| PC-1…PC-7 | seven internal packages: statements, uses and mechanisms known, proofs not read down to classical statements | [[internal-packages-overview]] | not traced |

The complete proofs lie at the two ends: the five results cover the analytic end and the assembly; the geometric core in between enters through the five load-bearing points, all of which are not traced. The inputs and outputs of the layers of the argument are in [[argument-architecture]].

### Comparison with that reconstruction's table of boundaries

In its table of boundaries, the reconstruction marks each component as “proved in the text”, “reconstructed” or “reconstructed above a package”. The labels of this book differ from it in four ways.

1. The reconstruction's “reconstructed” means: the Lean proof was read and written in conventional mathematics down to classical statements or named published theorems, but the proof is not written out in the text. It is an account read off the Lean text, not an argument one can check step by step. This book labels such steps “not traced”; only steps whose argument is written in a text, or proved by this book, are labelled “text reconstruction”.
2. The reconstruction does not list the endgame separately; this book relies on its own comparator certification ([[endgame-reduction]]).
3. The framework proved in the text and the Lean proof in the archive are not the same argument, and the statements do not fully agree either: the windowed Landau theorem, for example, assumes in the code only a coarse growth bound and a window hypothesis in integral form, with poles allowed anywhere in \(\operatorname{Re}s>0\). The pages of this book follow the code's statements and explain the differences on the page.
4. The reconstruction quotes the joint statement as saying that the formal proof has been certified correct; this book follows the verification record: at 16:20 UTC on 2026-11-22, the official kernel's check of the full export and the kernel stage of `lake comparator` were still running ([[joint-statement]]).

## Example

Here is how the label of Result 5 is obtained. It says: on large windows, almost all candidate primes \(q\), \(d\) make the twisted characters satisfy square-root bounds and a zero-free region. The derivation has two stages, first choosing \(q\), then \(d\), and its inputs are six classical results: the dual form of the large sieve, the mean square over a family of quadratic twists, zero density in boxes, the Landau–Page theorem, a case of Siegel's theorem, and the prime number theorem in progressions to large moduli. The relative-error form needed for the last was not found stated as such in the literature; this book gives a checkable derivation from a published theorem ([[dev-pnt-relative-error]]). So the derivation together with its inputs is text reconstruction, and the book gives a complete proof.

What the route actually uses, however, is load-bearing point (A): on one chosen pair of primes, the square-root bound holds pointwise. The step turning the “almost all” of Result 5 into this pointwise statement has a proof in the code, but the line-by-line comparison of the code's statements with the written proofs has not been done, so (A) is labelled not traced. By the rule of the weakest step, every conclusion depending on (A) is not traced on the axis of written proof, while Result 5 itself remains text reconstruction. The tables give the two on separate rows precisely to keep these two facts apart.

## Role in this problem

The tables tell the reader where to spend effort, and they also determine how the book is written: the analytic framework, the bookkeeping of the chain, the hosts and the assembly are written with complete proofs; the parts on finite places, the archimedean side, Galois representations and seesaw are written as “statement, mechanism, use in the route, how far traced”, saying plainly what has not been read. The part-by-part table is [[three-state-summary]], the end-to-end reconstruction itself is described in [[main-line-paper]], and the fact that no complete proof has been reviewed by a person is the subject of [[no-human-proof]].

## Common pitfalls

- **Taking “reconstructed” for “proved”.** Only an argument written out in a text is labelled text reconstruction.
- **Taking “no internal package left” for “read through”.** It means the proof was read in the Lean text down to its outer boundary; every published statement on that boundary still has to be compared with the original.
- **Thinking the rows that are not traced were not machine-checked.** Like all the others they lie within the third-party checks of the whole development; “not traced” is about the written proof.

## Sources

- The end-to-end written reconstruction (paper-adriazola-route): §1.1 (Results 1–5), §1.3 (the seven internal packages), §8 (Result 5 and the classical inputs (C1)–(C8)), §10 (the status of each result), §11 Table 1 (the boundaries of the reconstruction).
- The guide to the case of \(\zeta\) (paper-rubinstein-zeta): Part II §1 (the window criterion), §III.1–III.2 (the estimates for auxiliary primes), §III.5 (divisibility at inert primes).
- The windowed Landau theorem as stated in the code: the archive's `Deduction.landau_window` (see the sources of [[windowed-landau-pole-data]]).
- The state of formal verification: the MIT verification record (verify-mit-sutherland), 2026-11-22 16:20 UTC; the joint statement (blog-lean-joint-statement).
- This repository: `lean/comparator/endgame.json` (the certification of the endgame).
