## Statement

### What it is

This is a 67-page manuscript in English, an end-to-end written reconstruction of the route. Its last commit is of 2026-11-21 21:14 UTC and it is released under CC BY 4.0; this book hosts a copy and adopts its names and numbering. The author had several AI models read the archive, and one of them drafted the whole text; the author says the manuscript “still needs a lot of work” and did not compile the archive; the manuscript has not been externally reviewed. It covers all five steps and all four load-bearing points and is the most complete of the existing reconstructions.

The manuscript divides its work into two kinds and marks the origin of every result: “proved here”, “classical”, “reconstruction of a theorem of the archive”, “computation”. The analytic frame is proved in the text from classical theorems {{status:reconstruction}}. The geometric core, the internal theorems of the archive between the frame and the published theorems the archive quotes, was reconstructed by reading the Lean proofs one by one, down to classical statements or named published theorems.

### The five results

Let \(G\), \(G_\chi\) be the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]]. Section 1.1 of the manuscript lists five results proved in the text.

| Result | Content | Location |
|---|---|---|
| Result 1 | One-sided bounds on windows: if a positive combination \(G+\sum w_iG_{\chi_i}\) is at most \(Cx^\theta\) on \([Y,Y^\lambda]\) for arbitrarily large \(Y\), then \(\zeta\) and every \(L(s,\chi_i)\) have no zeros with \(\operatorname{Re}s>\theta\) | §2, Theorem 2.4, Corollary 2.5 |
| Result 2 | Accounting of the chain: seven inequalities between slopes, heights and sizes of the lattices of a chain of \(m\) lifts imply an upper bound for a sum over primes, with errors for one sample of the three shapes \(x\ell/m\), \(mx^{c\varepsilon}\), \(x\ell m/k\) | §4.1, Proposition 4.1 |
| Result 3 | The sum over inert primes: for a prime \(d\equiv3\pmod4\) and the quadratic character modulo \(d\), the truncated sum over inert primes equals a main term plus \(w(G-G_\chi)(a/w)\) exactly | §5.1, Proposition 5.1 |
| Result 4 | From the excess to a bound at a point: the averaged excess of the sum over primes above its main term controls a positive combination \(\sum c_\psi\operatorname{Re}G_\psi(x)\) | §7, Theorem 7.2 |
| Result 5 | The auxiliary primes: on large windows, almost all candidate primes \(q\), \(d\) make the twisted characters satisfy square-root bounds and zero-free regions | §8, Theorems 8.10, 8.12 |

Together these five are the analytic frame: Result 1 reduces RH and GRH for a family of Dirichlet L-functions to a one-sided bound on windows, Results 2 and 3 identify the quantity that the lattices of the chain control, and Results 4 and 5 lead from that quantity back to the window inequality.

### Interface statements and internal packages

The geometric core enters the frame through six statements of §6, transcribed verbatim from the archive: R1 (`LinkMu`, slopes and gains of the lattices of the chain), R2 (`WordFacts`, integrality and height bound of the period pairing), R3 (the sizes of the quantities, among them \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)), R4 (`VWin` and `LinkN`, the \(\text{Ш}\) window bound and the local terms at the twisted places), R5 (`HostExW`, existence of the host field and the auxiliary data), R6 (`ChebyshevInequalityOnWindows`, the one-sided inequality on windows); §7 adds a seventh, R7 (`ThinScales`, `ValuesAtX`). They are theorems of the archive, and the manuscript does not prove them in its text. In §10 the manuscript points out that the frame proved in the text and the core reconstructed from the archive meet at statements of the archive: the transcriptions of R1 to R5 name objects through the archive's definitions. So the interface statements are still Lean translated into mathematical language, not yet a list of theorems that can be reviewed apart from the code.

The other sections: §3 gives Stepanov's proof in Bombieri's form, the slope inequality for lattices over the integers and Chebyshev's lower bound from the determinant of the Hilbert matrix; §4.2–4.4 set up one lift and run two tests; §4.5–4.7 reconstruct the gain at inert primes, the archimedean side and the records; §5.2 is about valuations at inert primes; §9 constructs the field of R5 and derives the sizes; §10 states the status of each result; §11 is the table of the reconstruction boundary. Section 1.3 lists seven internal packages whose mechanisms are known but whose proof bodies have not been read completely: the local Hodge–Tate and finite flat package, the global tower and covolume package, the Wach-module package shared by Theorems B and C, the finite-place seesaw package, the lattice-counting package, the record-construction package, and small leaves ([[internal-packages-overview]]).

## Examples

Proposition 3.4 is a result “proved here”: for every \(n\ge1\), \(n\,\psi(2n-1)\ge\log\bigl(1/\det H_n\bigr)\), where \(H_n=\bigl(1/(i+j+1)\bigr)_{0\le i,j<n}\) is the Hilbert matrix and \(\psi(N)=\log\operatorname{lcm}(1,\dots,N)\). Proof: with \(d=\operatorname{lcm}(1,\dots,2n-1)\), \(d\,H_n\) is an integer matrix with non-zero determinant, so the integer \(d^n\det H_n\) is at least 1. For \(n=3\):
\[
\det H_3=\frac1{2160},\qquad d=\operatorname{lcm}(1,\dots,5)=60,\qquad d^3\det H_3=\frac{216000}{2160}=100 .
\]
Hence \(3\psi(5)=3\log60\approx12.28\ge\log2160\approx7.68\). A reader can check a result of this kind completely.

The valuation estimate of §4.5 is a “reconstruction of a theorem of the archive”: at an inert prime \(p\) and weight \(\alpha\), the main term is the credit \(\alpha p/(p^2-1)=\sum_{i\ \text{odd}}\alpha/p^i\) ([[valuation-estimate-inert]]). For \(p=3\), for example, the credit per unit of weight is \(3/8\). What a reader can check here is only the arithmetic “the credit matches the term in the inert-prime identity”; the estimate itself is read off the Lean text, and the manuscript gives no proof that can be checked independently.

The manuscript also runs two tests, which answer “which naive approaches fail”. First (§4.2): raising the auxiliary polynomial of the Hilbert determinant to the \(m\)-th power gives Selberg integrals \(I_{n,m}\); for \(m=1,2,4,8\) the resulting Chebyshev-type lower bounds all approach \(\log2\) from below, and a higher power gives a slightly smaller constant, because a power raises the degree in the same proportion as the order of vanishing. So a lift must raise the order of vanishing at a cost lower than that of raising the degree. Second (§4.4): at the CM point \(\tau=i\), the derivative of order \(2r\) of \(E_4\) gives an integer \(C_r\) (computed exactly for \(r\le110\)); an inert prime \(p\) divides \(C_r\) at a rate of about \(2n/(p^2-1)\) with \(n=2r\), and split primes do not divide it. This rate is far below the order \(a/p\) per prime that the accounting needs, so one derivative at a single CM point does not give the required gain ([[iterated-lifts-multiplicity-idea]], [[invariant-derivation-cm-idea]]).

## Evidence and scope

### The boundary table

Each row of the table of §11 is a component of the argument, with its role, its status, the internal package that remains, and the “external boundary”, the published mathematics at which the reconstruction stops. The window criterion, the Stepanov model and the slope inequality, the accounting, the inert sum, the excess and the assembly are “proved here”; the auxiliary primes and the host field are “proved here from (C1)–(C8)”, where (C7) is quoted from the archive and the combinatorial condition `BadOK` was read but not proved in the text {{status:reconstruction}}. The gain at inert primes, the loss, the height and CM period, the effective Hilbert–Samuel inequality, the frame theorem, the automorphy part of `VWin`, the torsion bound and the Wach realisation are “reconstructed”; the exact identity at good primes, the tower and covolumes, the discrete-series counting, Theorems B and C, the seesaw identities, the integrality of theta series and the records are “reconstructed above a package”. Every published statement on the external boundary still needs a comparison with its source in both directions, and the term behind each of the 54 `Fact` instances of the archive still has to be located.

### Limitations

The whole text was drafted by AI and nobody has reviewed it; seven internal packages have not been read completely; the literature boundary has not been checked; (C7) is the weakest of the quoted inputs, and the manuscript did not find in the literature the relative form it needs. The manuscript quotes the wording of the community's joint statement that the formal proof has been “certified” correct, but does not mention that as of 2026-11-22 16:20 UTC the MIT verification record still listed the official kernel's check of the full export and the full `lake comparator` run as running ([The state of the checks](#/verification-status)).

## Role in this problem

The groups of this book correspond roughly to the sections of the manuscript as follows: [the analytic frame](#/book/part-statement) to §2, where the manuscript does not treat the endgame separately and this book relies on its own certification ([[endgame-reduction]]); [the origins of the idea](#/book/part-origins) to §3; [the accounting of the chain](#/book/part-chain) to §4.1–4.4 and §5.1; [divisibility at the finite places](#/book/part-inert) to §4.5 and §5.2; [the archimedean side](#/book/part-archimedean) and [Tate–Shafarevich groups and Galois representations](#/book/part-galois) to §4.6; [seesaw identities and integral structures](#/book/part-seesaw) to §4.7; [auxiliary primes and host fields](#/book/part-host) to §8 and §9; [the assembly](#/book/part-assembly) to §6 and §7; [the formalised classical theorems](#/book/part-literature) to the column “external boundary” of §11; the appendix [The internal packages not yet read](#/book/ap-packages) to §1.3. The positions of the four load-bearing points are in [[argument-architecture]], the check status step by step in [[status-by-step]].

This book uses the manuscript as a skeleton without following it: at every step the code, this manuscript and the other reconstructions are compared side by side, discrepancies are written out, and the code decides ([[accounts-discrepancies]]). The other texts each cover a part: a guide that treats only \(\zeta\) is the standard account of the analytic part and separates “proved” from “quoted from Lean” most clearly; a step-by-step code map gives the files and lines of each step and lists ten statements without a known reference; a long exposition treats the subject by theme in mathematical order; an attribution note answers where the ideas come from; an architecture guide gives a bird's-eye view of the structure. The book also uses its own notation (ZF), \((\mathrm{ZF}\ast)\), (LG), \((\mathrm{LLC}^{-})\), (V) for the deep statement and the three arithmetic inputs.

## Common pitfalls

- Taking it for a reviewed proof. It is an AI-drafted, unreviewed reconstruction; there is at present no human-reviewed complete proof ([[no-human-proof]]).
- Taking it for the long text mentioned in the announcement. The announcement says that there is an AI-generated text of more than 250,000 pages, which the author has not released ([[unpublished-long-text]]); this manuscript was written by a third party and has nothing to do with it.
- Reading “reconstructed” as “verified”. A reconstruction is an account read off the Lean text, not a kernel check, and nobody has compared it independently with the code.
- Inferring a short proof from a short text. The abstract estimates human review as a task of fewer than 70 pages, but the estimate concerns the reconstructed part; the seven internal packages and the literature boundary are outside that page count.

## Sources

- End-to-end reconstruction (paper-adriazola-route): abstract (how it was written, “still needs a lot of work”, the estimate of fewer than 70 pages, the wording of the joint statement); §1 (the two kinds of work and the marking of results, the archive not compiled), §1.1 (Results 1–5), §1.3 (the seven internal packages); §2 Theorem 2.4, Corollary 2.5; §3 Theorem 3.1, Theorem 3.3, Proposition 3.4; §4.1 Proposition 4.1; §4.2 and §4.4 (the two tests); §4.5–4.7 (reconstructions); §5 Proposition 5.1; §6 (R1–R6); §7 Theorem 7.2 and R7; §8 Theorems 8.10, 8.12; §9; §10 (status of the results, (C7), how the frame and the core meet); §11 Table 1 (reconstruction boundary, the 54 `Fact` instances); acknowledgements.
- Joint statement: community blog (blog-lean-joint-statement); checks still running: MIT verification record (verify-mit-sutherland), state of 2026-11-22 16:20 UTC.
- The other texts: paper-rubinstein-zeta (guide to the case of \(\zeta\)), paper-jaswal-zenodo (code map), paper-kramer-unpacking (long exposition), paper-zhang-ihes (attribution note), paper-naskrecki-guide (architecture guide).
- Comparison of the candidate texts and reasons for the choice: this project's independent research report (2026-11-22, unpublished).
- The unreleased long text: announcement (alpoge-remark), p. 2, footnote.
