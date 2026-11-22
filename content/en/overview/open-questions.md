The questions the review leaves fall into three kinds: machine-level checks that have not finished or that we have not reproduced; the four load-bearing points and the seven internal packages of the main-line paper, which have no human-reviewed conventional proof yet; and a number of points that need a dedicated check. This page lists them one by one and suggests an order of verification.

## Mechanical

1. The final results of the official Lean kernel on the full export and of the full `lake comparator` run (still running as of 2026-11-22 16:20 UTC; awaiting an update of the MIT record) {{status:unverified}}.
2. The community repository after its move to v4.36 has no comparator run yet; later clean-up versions need to be checked again {{status:unverified}}.
3. A local reproduction of the third-party checks with enough memory: build, `#print axioms`, a run of `lean/comparator/full-development.json` {{status:unverified}}.
4. The dependency cone: kernel-level dependency data exist (about 800,000 project declarations are used), but “used” is not “needed”; the community version has already deleted the files the proof does not use ([the original code and the community version](#/community-version)) {{status:third-party}}.

## The four load-bearing points

| Point | Content | Main-line paper | Part |
|---|---|---|---|
| (A) | The auxiliary prime pair \((q,d)\) and square-root bounds for the twisted characters: chosen by a mean-square argument, without assuming a zero-free region for any character; resting on classical statements (C1)–(C8) of the kind of the prime number theorem in progressions, Landau–Page and zero density, of which (C7) is quoted from the archive and was not found in the literature in the relative form the second stage needs | Proved in the text (Section 8); the quoted forms not yet compared with their sources | [Part VIII, host fields and auxiliary primes](#/book/part-host) |
| (B) | Divisibility along the chain and the loss bound: the shape of the theta kernel and the valuation estimate at inert primes, divisibility along the chain, the nondegeneracy statement that bounds the loss; the formal counterpart of the “Stepanov-type multiplicity” of the announcement | Reconstructed from the Lean text (Section 4.5) | [Part IV, finite places: the gain at inert primes](#/book/part-inert) |
| (C) | The interface between lattice data and the sum over primes: the interface statements R1, R2, R4 and LinkG connect the lattice inequalities with the count over inert primes | Only stated (Section 6); the proofs lie in the geometric core | [Part IX, assembly](#/book/part-assembly) |
| (D) | The \(\text{Ш}\) window bound: a bound for lengths of Tate–Shafarevich groups of the cyclotomic field; one bound needs the points of a deformation ring of a residually reducible representation to be automorphic, the other gives exponents through Wach modules | Reconstructed from the Lean text (Section 4.6), PC-3 not yet read | [Part VI, Galois cohomology and p-adic Hodge theory](#/book/part-galois) |

(A) has a proof in the text that has not been reviewed {{status:paper}}; (B), (C) and (D) have only reconstructions from the Lean text {{status:unverified}}. For each point a conventional mathematical proof should be written and compared with the formal one; any point that is a new theorem should be written up on its own and refereed {{status:unverified}}. A reader's guide lists ten statements on the chain without a known reference, which are the most likely places of new mathematics {{status:unverified}}.

## Other points to check

- **The seven internal packages.** The proof bodies of PC-1 to PC-7 have not been read down to classical statements or named published theorems; two compatibility checks of constants (the record constants against the gap supply of the counting engine, and the level idempotents of `NearUnip`) are still open (the content of each package is on the [home page](#/)) {{status:unverified}}.
- **The literature boundary.** Each published theorem the archive quotes must be compared with its source in both directions: the archive's form is not stronger than the published one, and the published hypotheses hold where the archive applies it; the term behind each of the 54 `Fact` instances on the route must also be located {{status:unverified}}.
- **What the analytic frame does not yet write out.** The slope inequality over the ring of integers of a number field (which the route needs for Hermitian lattices over a cyclotomic field), a version of the criterion with window exponent tending to one, and the convergence argument for one sampled version are not yet written out in the main-line paper {{status:unverified}}.
- **Automorphic inputs.** The Galois-representation statement asks for local–global compatibility only in two restricted cases; the rules a map of local parameters obeys do not make it the local Langlands correspondence; these intermediate names cannot be read as the classical theorems ([Part VI, Galois cohomology and p-adic Hodge theory](#/book/part-galois)) {{status:unverified}}.
- **The ideas of the announcement.** A companion guide reports that the divisibility exponent of step 2 of the announcement does not check on the simplest example and that step 3 leaves no trace in the code; according to a dependency analysis the development's own Behrend-sets directory is not used {{status:unverified}}.

## A suggested order of verification

First the mechanical checks (compile with the pinned versions, check the axioms, replay with independent checkers), and the results of the official kernel and the full `lake comparator` run; then compute the dependency cone and discard dead code; then read the seven internal packages one by one along the main-line paper's division and compare the literature boundary with the sources item by item; finally write conventional proofs of (A)–(D) and of the ten statements without a reference, and submit them for refereeing. The three remaining tasks the main-line paper itself names are exactly these: close the internal packages, compare the literature in both directions, and write the proof the announcement anticipates {{status:paper}}.

## Sources

- Main-line paper: J. Adriazola, *An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*; §1.3 (the seven internal packages), §4.5–4.6 (gain, loss and `VWin`), §6 (interface statements), §8 (auxiliary primes and (C1)–(C8)), §10 (status of each result, what is not written out, (C7)), §11 (reconstruction boundary and the 54 `Fact` instances); `RECONSTRUCTION_STATUS.md`, Sections 3–4 (internal packages and the two compatibility checks), in the repository <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>, commit `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`.
- Ten statements without a reference and the map of local parameters: M. Jaswal, *The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*, Table 1, <https://doi.org/10.5281/zenodo.24410057>.
- The announcement against the code: M. Rubinstein et al., *The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*, §I.9, <https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/zeta-paper.pdf>; dependency analysis of the Behrend sets: Jinho Noh, <https://thekeunpie-hash.github.io/rh-kernel-backbone/>.
- Kernel-level dependencies: James Shore, <https://github.com/james-shore/rh-proof-dependencies>.
- README of the community repository (no comparator run yet after the move to v4.36), <https://github.com/leanprover-community/riemann-hypothesis>.
- The MIT verification record (<https://math.mit.edu/~drew/grh/>), its state of 2026-11-22 16:20 UTC.
- The ideas mentioned in the announcement (<https://alpo.ge/remark.pdf>).
