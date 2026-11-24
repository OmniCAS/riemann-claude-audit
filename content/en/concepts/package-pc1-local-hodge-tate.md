## Content

### Mathematical content

The covolume bound needs the lower bound for mean slopes to be uniform in the level ([[cusp-form-covolume-bound]]). The uniformity comes from an exact identity at good primes \(p\). At an embedding \(\tau\), write \(\mathrm{Lie}_\tau\) and \(\omega_\tau\) for the \(\tau\)-parts of the Lie algebra and the cotangent space of the universal abelian scheme, \(W_\tau\) for the Hodge–Tate lattice, \(\omega^{\mathrm{HT}}_\tau\) for the image of the Hodge–Tate map, and \(w=\zeta_p-1\) (so that \(w^{p-1}\) is a unit times \(p\)). The integral Hodge–Tate sequence gives the sandwich \(\mathrm{Lie}_\tau\subseteq W_\tau\subseteq w^{-1}\mathrm{Lie}_\tau\) ([[abelian-varieties]]), and the identity reduces to two lattice relations at one prime,
\[
\mathrm{ck}_k(\mathrm{Lie}_\tau,W_\tau)+\mathrm{ck}_k(\omega_\tau,\omega^{\mathrm{HT}}_\tau)=h_\tau-\frac{\lambda_\tau}{p-1},\qquad p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau},
\]
where \(\mathrm{ck}_k\) and \(\lambda_\tau\) are as in [[cusp-form-covolume-bound]] and \(\mathrm{Fr}\) is the Frobenius on embeddings.

Proposition (the solution on an orbit). Let \(k\ge1\) and let \(\tau\) run over a finite orbit of \(\mathrm{Fr}\). Then the second relation has the unique solution
\[
h_\tau=\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+1}\tau}.
\]

Proof. The orbit is finite, so \(\lambda\) takes finitely many values on it and the series converges absolutely; define \(h_\tau\) by it. Existence: shifting the index of summation by one, \[p^kh_\tau=\sum_{n\ge0}p^{-kn}\lambda_{\mathrm{Fr}^{n+1}\tau}=\lambda_{\mathrm{Fr}\tau}+\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+2}\tau}=\lambda_{\mathrm{Fr}\tau}+h_{\mathrm{Fr}\tau}.\] Uniqueness: if \(d\) is the difference of two solutions, then \(p^kd_\tau=d_{\mathrm{Fr}\tau}\); going once around an orbit of length \(r\) gives \(p^{kr}d_\tau=d_\tau\), and \(k\ge1\) gives \(d_\tau=0\). \(\square\)

The package is everything below the two relations: (a) the test-point facts satisfied by the lattice family of the \(p\)-torsion group scheme \(G[p]\), namely \(\ker H_\tau=(\zeta_p-1)^{-1}\mathrm{Lie}_\tau\), \(\operatorname{im}H_\tau=\omega_\tau\) and the Frobenius step on the coordinates of the \(\mathbb F\)-vector space scheme; (b) the construction of that lattice family; (c) the calculus of Chern characters on models over a discrete valuation ring; (d) change of model; (e) the trivial flag and the sandwich. The mechanism is known: Raynaud's description of \(\mathbb F\)-vector space schemes together with Fargues's integral Hodge–Tate sequence. If (a) matches these two published results, that part becomes an internal proof of published theorems.

### How far it has been read

The two lattice relations, the argument from them to the exact identity, and the solution above have written reconstructions; everything above the package (the links of the good origin, the link between two levels, the change-of-model formula for power sums, the main proposition of the Hodge–Tate part and so on) has been read. The proof bodies inside the package have not. The book read the statement of the earliest unread declaration: it is a theorem whose hypotheses are five named statements, namely Fargues's integral Hodge–Tate sequence, quotients by finite flat group schemes, Zarhin's trick, a statement on Hodge–Tate data and a statement on ordinary curves, and whose conclusion is the test-point facts above; the book has not read its proof.

## Evidence and scope

This is the largest of the seven packages. The reconstruction estimates the import closure of its proof directory at no more than 779 files and 50,664 lines; the file holding the earliest unread declaration has 137 lines (counted by the book). The reconstruction rates its risk as moderate.

## Role in this problem

It supports the uniformity in the level of the mean-slope bound in [[cusp-form-covolume-bound]]; through the covolume bound it enters the clause on the slope of the target lattice in the divisibility link condition [[divisibility-link-condition]], that is, the size side of (A4). In the whole route the covolume bound is the step that rests most on arithmetic geometry not yet reduced to published theorems, and this package is the largest unread part of it. The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the first package), §4.6 (the sandwich and the two lattice relations, the exact identity), §11, table (the row on the exact identity at good primes).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-1; `audit/Post_Closure_Internal_Residuals.md` PC-1 (the list (a)–(e), size, mechanism and downstream uses).
- Archive (alpoge-lean-archive): `Development/AutomorphicSpectrum/Proofs/GeometryProofs/OrdinaryCurveHodgePrime.lean`, line 54, `testFacts` (hypotheses `FarguesHodgeTate`, `QuotientByFiniteFlatStatement`, `ZarhinStatement`, `HodgeTateDatumStatement`, `OrdinaryCurveStatement`).
- Raynaud 1974 (\(\mathbb F\)-vector space schemes); Fargues's integral Hodge–Tate sequence as cited in paper-adriazola-route §4.6.
