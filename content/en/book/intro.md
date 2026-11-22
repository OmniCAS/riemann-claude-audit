A Lean 4 development published in November 2026 (175,187 files, about 17.4 million lines, built on Mathlib) claims a formal proof of the Riemann Hypothesis (RH) and of the Generalised Riemann Hypothesis (GRH) for Dirichlet L-functions. Our conclusions are as follows. The statements of the five final theorems use only Mathlib's standard definitions and state RH and Dirichlet GRH faithfully {{status:code-review}}. Several machine checks reported by third parties have passed, but the official Lean kernel on the full export and the full `lake comparator` run were still running as of 2026-11-22 16:20 UTC, and we have not reproduced these checks of the whole development {{status:third-party}}. The endgame, which derives the final statements from the single deep statement, passed our own comparator check {{status:certified}}. The mathematics behind the deep statement has no human-reviewed complete natural-language proof yet: several AI-assisted reconstructions, none reviewed, give a common five-step route and a written argument for part of its steps; the main-line paper is the most complete of them, proving the analytic frame in the text and reconstructing the geometric core from the Lean text {{status:paper}}; the seven internal packages it lists and some other deep steps have not been traced to the code by any reconstruction {{status:unverified}}. So this site does not present the Riemann Hypothesis as a proved theorem. The accurate description is: a Lean development that states RH and Dirichlet GRH faithfully, reported to pass several checkers with some checks still running, and not yet reviewed mathematically.

## The three states at a glance

| Item | Status | Note |
|---|---|---|
| Endgame: half-plane non-vanishing \(\Rightarrow\) RH and the two critical-line statements | {{status:certified}} | Our comparator run, see [our comparator check](#/our-check) |
| The five final theorems (deep statement included) hold in the Lean kernel | {{status:third-party}} | Build, `#print axioms`, per-module replay and several independent checkers passed; the official kernel on the full export and the full `lake comparator` run still running; not reproduced here |
| The final statements are faithful to the standard RH and Dirichlet GRH | {{status:code-review}} | Only Mathlib definitions; no swapped definitions, extra hypotheses or kernel bypasses, see [the five final statements](#/final-statements) |
| Machine comparison of the statements | {{status:third-party}} | `--compare` of two independent checkers accepts; on the GRH side there is also a machine proof of equivalence with an independently written GRH statement |
| The analytic frame (window criterion, accounting of the chain, inert-prime identity, bound at a point, auxiliary primes and host field) | {{status:paper}} | Proved in the text of the main-line paper, not reviewed |
| The mechanisms of the geometric core (gain and loss, heights and covolume, frame theorem, seesaw and records, automorphy for the \(\text{Ш}\) window bound) | {{status:paper}} | Reconstructed from the Lean text by the main-line paper, with declaration names from the code-map guide; reading Lean text is not a kernel check |
| The seven internal packages PC-1…PC-7, the literature boundary and the points where the accounts disagree | {{status:unverified}} | Not yet traced to the code by any reconstruction, or not settled by the code, see [open questions](#/open-questions) |
| How some ideas of the announcement match the code | {{status:unverified}} | A companion guide reports that the divisibility exponent of step 2 of the announcement does not check on the simplest example and that step 3 leaves no trace in the code |
| GRH for Dedekind \(\zeta\), Hecke L-functions and general automorphic L-functions | — | Outside the scope of the statements |

The labels say whether the mathematics has been traced and checked by people, not whether a machine has checked it: the third-party whole-build check covers every declaration of the development, the intermediate deep statements included {{status:third-party}}; but a deep statement that no reconstruction has traced to the code is still labelled {{status:unverified}}. See [status labels](#/statuses).

## The five-step reduction (the route common to the reconstructions)

| Step | Content | Main-line paper | Status |
|---|---|---|---|
| 1 Endgame ([Part I](#/book/part-statement)) | By the functional equations, RH and GRH reduce to \(L(s,\chi)\neq0\) on \(\operatorname{Re}s>\tfrac12\) for every Dirichlet character | Section 2 gives the criterion for half-plane non-vanishing; the endgame itself is classical | {{status:certified}} |
| 2 Windowed Landau criterion ([Part I](#/book/part-statement)) | It suffices to have the one-sided bound \(G_+(x)\le Cx^{1/2+C\varepsilon}\) on infinitely many windows \([Y,Y^{\lambda}]\) | Proved in Section 2 | {{status:paper}} |
| 3 Arithmetic engine ([Parts II](#/book/part-origins) and [III](#/book/part-chain); the auxiliary primes in [Part VIII](#/book/part-host), the bound at a point in [Part IX](#/book/part-assembly)) | A Stepanov-type argument over the integers: seven lattice inequalities bound a sum over primes, with errors balancing at chain length \(m=\sqrt x\); the inert-prime sum, the bound at a point, the auxiliary prime pair \((q,d)\) | Proved in Sections 3, 4.1, 5, 7, 8 | {{status:paper}} |
| 4 Families ([Parts IV](#/book/part-inert) to [VII](#/book/part-seesaw)) | A chain of about \(\sqrt x\) theta lifts between totally definite unitary groups: gain at inert primes, loss, heights, covolume, frame theorem, seesaw and records | Reconstructed from the Lean text in Sections 4.5–4.7; internal packages not traced | {{status:paper}} |
| 5 Arithmetic inputs ([Parts VI](#/book/part-galois) and [X](#/book/part-literature)) | The \(\text{Ш}\) window bound, Galois representations and local–global compatibility, Wach modules, the formalised literature | Sections 4.6, 6, 9; literature boundary not checked | {{status:unverified}} |

The status of step 1 refers to its formal derivation in Lean (our comparator check); the mathematics of the other steps has not been checked by us, and their correctness in the sense of the kernel rests only on the third-party checks of the whole development {{status:third-party}}.

## The four load-bearing points

| Point | Content | Step | Status |
|---|---|---|---|
| (A) | The auxiliary prime pair \((q,d)\) and square-root bounds for the twisted characters: chosen by a mean-square argument, without assuming a zero-free region for any character | Step 3 | {{status:paper}} |
| (B) | Divisibility along the chain and the loss bound: the valuation estimate at inert primes, divisibility along the chain, the nondegeneracy statement that bounds the loss | Step 4 | {{status:unverified}} |
| (C) | The interface between lattice data and the sum over primes: the interface statements R1, R2, R4 and LinkG | Between steps 3 and 4 | {{status:unverified}} |
| (D) | The \(\text{Ш}\) window bound: a bound for lengths of Tate–Shafarevich groups of the cyclotomic field; one of its bounds needs the points of a deformation ring of a residually reducible representation to be automorphic (an automorphy statement of \(R = T\) type) | Step 5 | {{status:unverified}} |

## The linear order is a simplification

The linear order is a simplification. The \(\text{Ш}\) window bound ([Part VI](#/book/part-galois)) enters the argument twice: once as the interface statement R4 bounding the local terms of the lifts, once as an input of the existence statement R5, which produces the field and the auxiliary data at every scale; the auxiliary prime pair ([Part VIII](#/book/part-host)) also enters the conditions of R5; the formalised literature ([Part X](#/book/part-literature)) feeds Parts IV to VII at once {{status:paper}}.

## Companion guides and other attempts

Besides the main-line paper, several companion guides each cover part of the argument: a long guide for \(\zeta\) alone covers the analytic part and point (A), a reader's guide gives the code files and lines of the whole chain and ten statements without a known reference, a long exposition addresses general mathematical readers, a note traces the literature, and there are architecture guides, reading blueprints and a popular book {{status:paper}}. A 940-page attempt at GRH follows an entirely different route and is not a guide to this development; the text of about 250,000 pages mentioned in the announcement has not been released {{status:unverified}}. All of them are listed under [papers](#/papers).

## The structure of the book

The book has twelve parts (the guide, Parts I to X and the appendices), 87 chapters and 990 concepts; its parts and chapters are those of the manuscript PDF. **Part 0, the guide**, gives the claim and the state of the checks, and one chapter on the overall idea. **Part I** is the statements and the analytic frame: RH and GRH, the five final statements, the endgame, the smoothed Chebyshev functions and the windowed Landau criterion. **Part II** is where the idea comes from: Stepanov's method, Chebyshev's divisibility argument, slopes of lattices and Bost's slope inequality. **Part III** is the accounting of the chain: the chain of theta lifts, the inert-prime identity, the seven inequalities and the balance \(m\approx\sqrt x\). **Parts IV to VII** are the mechanisms of the geometric core: the gain at inert primes, the archimedean side (heights, covolumes, the frame theorem), Galois cohomology and \(p\)-adic Hodge theory (the \(\text{Ш}\) window bound), records and seesaw identities. **Part VIII** is host fields and auxiliary primes, **Part IX** the assembly, **Part X** the catalogue of literature theorems that the development proves for itself; the **appendices** hold the Lean anchors, the state of the checks and how the parties word it, the texts compared, the ten statements without a reference, the unread internal packages, code and verification, and background on Lean and Mathlib.

Every part opens with chapters “Background”: the preliminary knowledge that part needs, placed in the first part that needs it, with later parts linking back. Every part has an opening page that says in plain mathematical language what the part does in the argument, what the idea is, what background it needs and how far it is checked; every chapter has a short introduction too. A first reader can start from the [reading path](#/path): the smallest set of concepts needed to follow the main line, in reading order.

Every section is a concept page generated from the concept registry: a header (title, layer, part, kind, status, summary), fixed sections, its place in the manuscript, and on the right the outline, dependencies, dependents, sources and Lean entries. Concepts without a written page are shown as outline pages marked “to be written”; the table of contents gives for each chapter the number of sections written and the total.

The five steps and the four load-bearing points follow the structure of the main-line paper. The main-line paper was drafted by AI, has not been reviewed, and leaves seven internal packages unread; it is not a human-reviewed complete proof.

## Sources

- Main-line paper: J. Adriazola, *An End-to-End Reconstruction of the Alpöge–Claude Route to the Riemann Hypothesis*, 2026-11-21, CC BY 4.0; §1.1–1.3 (results, outline of the argument, status and the seven internal packages), §2 (window criterion, Theorem 2.4, Corollary 2.5), §3, §4.1, §5, §7, §8 (the parts proved in the text), §4.5–4.7 (the parts reconstructed from Lean), §6 (interface statements R1–R6), §10–11 (status of each result and the reconstruction boundary); repository <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>, commit `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`; the site hosts an unchanged copy ([read](#/paper/paper-adriazola-route)).
- Companion guides: M. Rubinstein et al., *The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function* (working draft, 2026-11-21) §I.9 (comparison with the 20 steps of the announcement); M. Jaswal, *The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]* (Zenodo, 2026-11-21) Table 1; the others under “Reconstructions and guides” in the [papers](#/papers).
- Other attempts: A. M. Masullo, *The Music of the Primes* (940 pages, 2026-11-20); footnote 2 on page 2 of the announcement (the text of about 250,000 pages).
- The MIT verification record (Andrew Sutherland, <https://math.mit.edu/~drew/grh/>), its state of 2026-11-22 16:20 UTC.
- Machine equivalence of the GRH statement: community repository issue #34 (<https://github.com/leanprover-community/riemann-hypothesis/issues/34>).
- Our review report (2026-11-22, unpublished) and the comparator check in `lean/` of this repository.
