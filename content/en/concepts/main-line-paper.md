## Statement

**What it is.** The main-line paper is a 67-page manuscript in English, titled as an end-to-end reconstruction of this route to the Riemann Hypothesis; its last commit is of 2026-11-21 21:14 UTC, it is released under CC BY 4.0, and this site hosts a copy and adopts its names and numbering. The author had several AI models read the archive, and one of them drafted the whole text; the author says the manuscript “still needs a lot of work”; it has not been externally reviewed; the author did not compile the archive. It is the only reconstruction that claims to cover all five steps of Dirichlet GRH and all four load-bearing points {{status:unverified}}.

**Two kinds of work.** The manuscript divides its content into two kinds and marks the origin of every result: “proved here”, “classical”, “reconstruction of a theorem of the archive”, “computation”.

- The *analytic frame* is proved in the text from classical theorems {{status:paper}}.
- The *geometric core* — the internal theorems of the archive between the frame and the published theorems the archive quotes — was reconstructed by reading the Lean proofs one by one, down to classical statements or named published theorems {{status:unverified}}.

**The five results (§1.1).** Let \(G\), \(G_\chi\) be the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]].

| Result | Content | Location |
|---|---|---|
| Result 1 | One-sided bounds on windows: if a positive combination \(G+\sum w_iG_{\chi_i}\) is at most \(Cx^\theta\) on \([Y,Y^\lambda]\) for arbitrarily large \(Y\), then \(\zeta\) and every \(L(s,\chi_i)\) have no zeros with \(\operatorname{Re}s>\theta\) | §2, Theorem 2.4, Corollary 2.5 |
| Result 2 | Accounting of the chain: seven inequalities between slopes, heights and sizes of the lattices of a chain of \(m\) lifts imply an upper bound for a sum over primes, with errors for one sample of the three shapes \(x\ell/m\), \(mx^{c\varepsilon}\), \(x\ell m/k\) | §4.1, Proposition 4.1 |
| Result 3 | The sum over inert primes: for a prime \(d\equiv3\pmod4\) and the quadratic character modulo \(d\), the truncated sum over inert primes equals a main term plus \(w(G-G_\chi)(a/w)\) exactly | §5.1, Proposition 5.1 |
| Result 4 | From the excess to a bound at a point: the averaged excess of the sum over primes above its main term controls a positive combination \(\sum c_\psi\operatorname{Re}G_\psi(x)\) | §7, Theorem 7.2 |
| Result 5 | The auxiliary primes: on large windows, almost all candidate primes \(q\), \(d\) make the twisted characters satisfy square-root bounds and zero-free regions | §8, Theorems 8.10, 8.12 |

Together these five are the analytic frame: Result 1 reduces RH and GRH for a family of Dirichlet L-functions to a one-sided bound on windows, Results 2 and 3 identify the quantity that the lattices of the chain control, and Results 4 and 5 lead from that quantity back to the window inequality {{status:paper}}.

**Interface statements (§6).** The geometric core enters the frame through six statements transcribed verbatim from the archive: R1 (`LinkMu`, slopes and gains of the lattices of the chain), R2 (`WordFacts`, integrality and height bound of the period pairing), R3 (the sizes of the quantities, among them \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)), R4 (`VWin` and `LinkN`, the \(\text{Ш}\) window bound and the local terms at the twisted places), R5 (`HostExW`, existence of the host field and the auxiliary data), R6 (`ChebyshevInequalityOnWindows`, the one-sided inequality on windows); §7 adds a seventh, R7. They are theorems of the archive, and the manuscript does not prove them in its text {{status:unverified}}.

**The other sections.** §3 gives Stepanov's proof in Bombieri's form (Theorem 3.1), the slope inequality for lattices over the integers (Theorem 3.3) and Chebyshev's lower bound from the determinant of the Hilbert matrix (Proposition 3.4); §4.2–4.4 set up one lift and run two tests of whether a lift can act as multiplicity; §4.5–4.7 reconstruct the gain at inert primes, the archimedean side and the records; §5.2 is about valuations at inert primes; §9 constructs the field of R5 and derives the sizes; §10 states the status of each result; §11 is the table of the reconstruction boundary.

**The seven internal packages (§1.3).** Seven packages whose mechanisms are known but whose proof bodies have not been read completely: the local Hodge–Tate and finite flat package, the global tower and covolume package, the Wach-module package shared by Theorems B and C, the finite-place seesaw package, the lattice-counting package, the record-construction package, and small leaves ([[internal-packages-overview]]) {{status:unverified}}.

## Intuition

The archive has 17 million lines with no comments and cannot be read; the other guides each cover one part. The value of the main-line paper is that it gives a complete route from the criterion to the conclusion and writes “what is proved in the text, what is only read off the Lean, what has not yet been read” into an explicit boundary table. This layering matches the status labels of this site: what the manuscript “proves here” is labelled {{status:paper}}, and “reconstructions of theorems of the archive” and unread parts are labelled {{status:unverified}}.

The manuscript itself points out a structural fact in §10: the frame proved in the text and the core reconstructed from the archive meet at statements of the archive — the transcriptions of R1 to R5 name objects through the archive's definitions — and not at a list of self-contained statements written independently of it. In other words, the interface statements are still Lean translated into mathematical language, not yet a list of theorems that can be reviewed apart from the code.

So this site uses it as a skeleton without following it: at every step the code, the main-line paper and the other reconstructions are compared side by side, discrepancies are written out, and the code decides. The site adopts its numbering — Results 1–5, interface statements R1–R7, classical inputs (C1)–(C8), internal packages PC-1 to PC-7 — and uses its own notation (ZF), \((\mathrm{ZF}\ast), (\mathrm{LG}), (\mathrm{LLC}^{-})\), (V) for the deep statement and the three arithmetic inputs.

**Tests and computations in the manuscript.** Besides proofs and reconstructions, the manuscript contains several computations; they help understanding but are not proofs:

\(- *A\) picture of the smoothed sum (§2.6).* \((G(x)-\log2\pi)/\sqrt x\) is plotted from the primes up to \(2\cdot10^6\); under RH it should stay within \(\pm0.0462\).
\(- *A\) power is not multiplicity (§4.2).* Raising the auxiliary polynomial of the Hilbert determinant to the \(m\)-th power gives Selberg integrals \(I_{n,m}\); for \(m=1,2,4,8\) the resulting Chebyshev-type lower bounds all approach \(\log2\) from below, and a higher power gives a slightly smaller constant. The reason is that a power raises the degree in the same proportion as the order of vanishing. This shows that a lift must raise the order of vanishing at a cost lower than that of raising the degree.
- *Taylor coefficients at a CM point (§4.4).* At the CM point \(\tau=i\), the derivative of order \(n=2r\) of \(E_4\) gives an integer \(C_r\) (computed exactly for \(r\le110\)); an inert prime \(p\) divides \(C_r\) at a rate of about \(2n/(p^2-1)\), and split primes do not divide it. This rate is far below the order \(a/p\) per prime that the accounting needs, so one derivative at a single CM point does not give the required gain. The manuscript says that it did not find this rate in the literature and presents it as an observation from the computation.

These tests answer “which naive approaches fail”, and thereby make more precise what a lift has to achieve ([[iterated-lifts-multiplicity-idea]], [[invariant-derivation-cm-idea]]).

## Examples

**A result “proved here”.** Proposition 3.4 says: for every \(n\ge1\), \(n\,\psi(2n-1)\ge\log\bigl(1/\det H_n\bigr)\), where \(H_n=\bigl(1/(i+j+1)\bigr)_{0\le i,j<n}\) is the Hilbert matrix and \(\psi(N)=\log\operatorname{lcm}(1,\dots,N)\). Proof: with \(d=\operatorname{lcm}(1,\dots,2n-1)\), \(d\,H_n\) is an integer matrix with non-zero determinant, so the integer \(d^n\det H_n\) is at least 1. For \(n=3\):
\[
\det H_3=\frac1{2160},\qquad d=\operatorname{lcm}(1,\dots,5)=60,\qquad d^3\det H_3=\frac{216000}{2160}=100 .
\]
Hence \(3\psi(5)=3\log60\approx12.28\ge\log2160\approx7.68\). A reader can check a result of this kind completely {{status:paper}}.

**A “reconstruction of a theorem of the archive”.** §4.5 of the manuscript writes out the archive's valuation estimate: at an inert prime \(p\) and weight \(\alpha\), the main term is the credit \(\alpha p/(p^2-1)=\sum_{i\ \text{odd}}\alpha/p^i\) ([[valuation-estimate-inert]]). For \(p=3\), for example, the credit per unit of weight is \(3/8\). What a reader can check here is only the arithmetic “the credit matches the term in the inert-prime identity”; the estimate itself is read off the Lean text, and the manuscript gives no proof that can be checked independently {{status:unverified}}.

## Evidence and scope

**The boundary table (§11) in brief.** Each row of the table is a component of the argument, with its role, its status, the internal package that remains, and the “external boundary” (the published mathematics at which the reconstruction stops). The window criterion, the Stepanov model and the slope inequality, the accounting, the inert sum and the assembly are “proved here”; the auxiliary primes and the host field are “proved here from (C1)–(C8)”, where (C7) is quoted from the archive and the combinatorial condition `BadOK` was read but not proved in the text {{status:paper}}. The gain at inert primes, the loss, the height and CM period, the effective Hilbert–Samuel inequality, the frame theorem, the automorphy part of `VWin`, the torsion bound and the Wach realisation are “reconstructed”; the exact identity at good primes, the tower and covolumes, the discrete-series counting, Theorems B and C, the seesaw identities, the integrality of theta series and the records are “reconstructed above a package” {{status:unverified}}. Every published statement on the external boundary still needs a comparison with its source in both directions, and the term behind each of the 54 `Fact` instances of the archive still has to be located {{status:unverified}}.

**Limitations to be stated up front.** The whole text was drafted by AI; nobody has reviewed it; seven internal packages have not been read completely; the literature boundary has not been checked; (C7) is the weakest of the quoted inputs, and the manuscript did not find in the literature the relative form it needs. The manuscript quotes the wording of the community's joint statement that the formal proof has been “certified” correct, but does not mention that as of 2026-11-22 16:20 UTC the MIT verification record still listed the official kernel's check of the full export and the full `lake comparator` run as running ([The state of the checks](#/verification-status)).

## Role in this problem

The parts of this book correspond roughly to the sections of the main-line paper as follows: the criterion of Part I to §2 (the main-line paper does not treat the endgame separately; for it we rely on our own certification); Part II to §3; Part III to §4.1–4.4 and §5; Part IV to §4.5 and §5.2; Parts V and VI to the archimedean and Galois-cohomological parts of §4.6; Part VII to §4.7; Part VIII to §8 and §9; Part IX to §6 and §7; Part X to the column “external boundary” of §11; the appendix on internal packages to §1.3. The positions of the four load-bearing points are in [[argument-architecture]], the check status by part in [[status-by-step]].

**Division of labour with the other reconstructions.** The main-line paper provides the route and the numbering; the others each cover a part: the zeta-case guide is the standard account of the analytic part (criterion, auxiliary primes), separates “proved” from “quoted from Lean” most clearly, and compares the twenty steps of the announcement one by one; the code-map guide gives the files and lines of each step and lists ten statements without a known reference, the best entry point to “where the new mathematics is”; the long exposition treats the subject by theme in mathematical order and serves as background; the attribution note answers “where do these ideas come from”; the architecture guide gives a bird's-eye view of the structure. Where the texts disagree — for example on whether the seesaw identity has a formal statement, whether the Behrend sets are on the route, or the exponent in step 2 of the announcement — this book writes the versions side by side and follows the one that names declarations checked against the exported constants ([[accounts-discrepancies]]).

## Common pitfalls

- **Taking it for a reviewed proof.** It is an AI-drafted, unreviewed reconstruction; there is at present no human-reviewed complete proof ([[no-human-proof]]).
- **Taking it for the long text mentioned in the announcement.** The announcement says that there is an AI-generated text of more than 250,000 pages, which the author has not released ([[unpublished-long-text]]); the main-line paper was written by a third party and has nothing to do with it. Also around the same time, an independent 940-page attempt at GRH appeared; it follows an entirely different route and is not a guide to this development.
- **Reading “reconstructed” as “verified”.** A reconstruction is an account read off the Lean text, not a kernel check, and nobody has compared it independently with the code.
- **Inferring a short proof from a short text.** The abstract estimates human review as a task of fewer than 70 pages, but the estimate concerns the reconstructed part; the seven internal packages and the literature boundary are outside that page count.
- **Mixing up the numbering.** “Results 1–5”, “R1–R7” and “PC-1 to PC-7” are the manuscript's numbering, which this book adopts; Parts I to X of this book are a different numbering.

## Sources

- Main-line paper (paper-adriazola-route): abstract (how it was written, the page estimate); §1 (the two kinds of work and the marking of results), §1.1 (Results 1–5), §1.2 (outline of the argument), §1.3 (the seven internal packages), §1.4 (organisation); §2 Theorem 2.4, Corollary 2.5; §3 Theorem 3.1, Theorem 3.3, Proposition 3.4; §4.1 Proposition 4.1; §4.2–4.4 (the two tests); §4.5–4.7 (reconstructions); §5 Proposition 5.1; §6 (R1–R6); §7 Theorem 7.2; §8 Theorems 8.10, 8.12; §9; §10 (status of the results, (C7), how the frame and the core meet); §11 Table 1 (reconstruction boundary); acknowledgements (how it was written).
- Joint statement: community blog (blog-lean-joint-statement); checks still running: MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC.
- Comparison of the candidate texts and reasons for the choice: this project's independent research report (2026-11-22, unpublished), first section and the appendix on the main-line paper.
- The independent attempt of the same days: paper-masullo-music, blog-vakil-masullo; the unreleased long text: announcement (alpoge-remark), p. 2, footnote.
