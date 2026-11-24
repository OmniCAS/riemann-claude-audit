## Content

The open questions are listed by kind in the guide [open questions](#/open-questions). This page adds two things the guide does not spell out: how large the quantities forced by the route are, and which conditions they must satisfy together; and what it would take for each question to count as answered.

### Quantitative points to check

The route is asymptotic: every conclusion holds only for a large enough scale \(x\), and "large enough" is far beyond any computation. So what has to be checked is not numbers but whether the conditions can be met by one set of parameters at once, and whether the constants are chosen before \(x\). The key quantities are these {{status:unverified}}.

| Quantity | Size | From |
|---|---|---|
| chain length and ranks | \(m\approx x^{1/2}\); the constant \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) of near-orthogonality forces \(k\gtrsim m^5fx^\varepsilon\), hence \(n\gtrsim x^2\) and \(k\gtrsim x^{9/2}\) | [[near-orthogonality-theorem-s]], [[rank-scale-relation]] |
| degree of the host | \([E:\mathbb Q]=4c\cdot2^e\le8c\,x^{2+8\varepsilon}\) | [[sha-window-bound-v]] |
| cutoff of the twists | \(t=\lfloor x^{401}\rfloor\) | [[sha-window-bound-v]] |
| budget for \(\text{Ш}\) | the left side is at least the sum of the minus parts over \(\mathbb Q\), about \(t^2\log t\approx x^{802}\); the bound is \(\sqrt{\exp(x^\varepsilon)}\). With \(\varepsilon=\tfrac1{53}\), the polynomial bound for the minus parts falls below the bound only from \(\log x\approx741.6\) on | [[sha-window-bound-v]], [[sha-budget]] |
| plus parts | \((N_Et)^C=\exp(O(x^{\varepsilon/4}))\), not a polynomial in \(x\) | [[plus-part-bound-p]] |
| cost window | forces the node parameter \(\theta<\tfrac14x^{-4-8\varepsilon}\) | [[weight-cost-conditions]] |
| exponent of the window theorem | for instance, with \(J\approx1.65\times10^{16}\), ensuring that the window starts at \(Y\ge10^{100}\) needs \(X>10^{1.65\times10^{18}}\) | [[window-theorem-w]] |
| range of \(\varepsilon\) | \(0<\varepsilon<\tfrac1{52}\) in the construction, \(\varepsilon\le\min(\varepsilon_0,\tfrac1{53})\) in the kits; final exponent \(\tfrac12+9\varepsilon\) | [[window-inequality]], [[kits-and-family-assembly]] |
| constants of the records | must satisfy \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\) and \(\log\operatorname{rd}_E\le L/C_\ell\) together; this compatibility check is not done | [[internal-packages-overview]] |

The direction of the relations between these quantities has been checked against the code on the individual pages: the \(\text{Ш}\) budget \(\sqrt b\) needs only to be \(\le b\) when it enters the defect bound, with a large margin; the definition of closed conditions requires the constants to be chosen before the scale, and is stable under subclasses and conjunctions ([[closed-conditions]]). What nobody has done yet is one overall check: writing all the conditions out in the order of their quantifiers and confirming that they hold together for one set of constants and all large \(x\).

### What it would take to answer each question

| Question | What it needs | Current state |
|---|---|---|
| the official kernel on the complete export, the full `lake comparator` run | the runs finish and their results are recorded | running ([[official-kernel-pending]]) |
| verification of the community's port | rebuilding, exporting and running the comparator on the v4.36 version | nothing on record ([[lean-module-system]]) |
| the book's own reproduction of the third-party checks | running the configuration written for the whole archive in an isolated Linux environment, with about 170 GB of memory or more | written, not run ([[full-development-config]]) |
| dependency cone and dead code | the data exist; it remains to tell "used" from "needed" and to fix the scope of reading by the dominator tree | third-party data ([[dependency-cone-data]]) |
| the seven internal packages | reading the proof bodies of each package down to classical statements or named published theorems, and finishing the two checks of constants | unread ([[internal-packages-overview]]) |
| the literature boundary | comparing each published theorem quoted by the archive with its source in both directions, and finding the term behind each of the 54 `Fact` instances on the route | not done ([[weakened-elements]]) |
| the four load-bearing points | a conventional mathematical proof of each of (A)–(D), compared with the formal proof | (A) has a written proof whose quoted forms are still to be compared with the sources; (B), (C), (D) have only partial reconstructions ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-c-identification]], [[load-bearing-d-sha-plus]]) |
| the ten statements without a reference | a proof of each, submitted for refereeing; deciding whether each is new or a variant of known results | item 1 has a written proof, the others do not ([[ten-no-reference-statements]]) |
| the strength of the axioms needed | once the argument is understood, deciding whether universes can be removed | no settled answer ([[universes-zfc-strength]]) |
| a complete written proof | after all the above, a paper that can be refereed | does not exist ([[no-human-proof]]) |

The suggested order is in the guide: mechanical checks first, then the dependency cone, then reading the internal packages and comparing with the literature, and finally conventional proofs of the load-bearing points and of the ten statements.

## Evidence and scope

The quantities in the table come from the route pages, which derive them from the code; "nothing on record", "unread" and "not done" describe what the book knew as of 2026-11-22 to 24. This page does not judge the answer to any question.

## Role in this problem

This page turns the status labels of the whole book into a list of what remains: on the axis of machine checking, two runs and one reproduction; on the axis of written proof, the seven packages, the literature boundary, the four load-bearing points and the ten statements ([the conventions for statuses](#/book/g-reading)). Until these are done, the route is a claimed proof: its final theorems have been checked by several parties with independent kernels, and its mathematics has not yet been completely understood by anyone.

## Sources

- The guide [open questions](#/open-questions) and its sources.
- The derivations of the quantities: the pages linked in the table and their Sources; the computation of \(\log x\approx741.6\) is the computation sha-bernoulli.
- Internal packages and checks of constants: paper-adriazola-route §1.3, §11; the reconstruction's `RECONSTRUCTION_STATUS.md` §§3–4, §6 (the three remaining tasks and the 54 `Fact` instances).
- State of the machine checks: verify-mit-sutherland (status at 2026-11-22 16:20 UTC); repo-community-pr66 and the repository's README.
