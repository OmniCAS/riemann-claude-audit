## Content

### Mathematical content

The data of the accounting are called records: the lattices, heights and local terms at each scale, whose fields the interface statements R1 and R2 read ([[kits-and-family-assembly]], [[master-hypothesis-list]]). This package is the part of the construction of the records not yet read as mathematics:

1. the slope bound for the target lattice \(R\),
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v ,
\]
obtained through denominators of \(\zeta\)-values and toric periods, made of sixteen leaves (this inequality is also the half of [[cusp-form-covolume-bound]] about the target lattice);
2. the core lemmas that build the stages of the record;
3. the entries of two groups of openness conditions;
4. small leaves of the non-vacuity route.

Only item 1 has a bespoke ingredient; the rest is assembly over named statements whose wiring is known.

### How far it has been read

The lemmas on the size of the host, the assembly of the host and the non-vacuity route have written reconstructions; the call site of the non-vacuity route was also checked, and it leads through an existence chain from a zero-free region up to the final theorem. The sixteen leaves of item 1, the core lemmas of the stages and the entries of the openness conditions have not been read. The book read the statement of the earliest unread declaration: with the sixteen leaves as hypotheses, it derives the slope bound for the target lattice; its proof has not been read. One check of compatibility of constants is open: the family constants must satisfy \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\), \(\log\operatorname{rd}_E\le L/C_\ell\) and the other conditions on the records together ([[internal-packages-overview]]).

## Evidence and scope

The reconstruction rates its size as medium, its mechanism as known at the level of statements, and its risk as moderate. The file holding the earliest unread declaration has 403 lines (counted by the book).

## Role in this problem

It gives the existence of the records, hence the lattices, heights and local terms that R1 and R2 read; the slope bound for the target enters the divisibility link condition and is one of the hypotheses of the frame theorem ([[divisibility-link-condition]], [[frame-theorem]]). The existence of tied data on windows, in the chapter on the interface, uses these records ([[top-condition]]). Other steps of the construction of the records (the descent of integral forms, the separation of functionals) are on [[descent-integral-forms]] and [[separation-of-functionals]]. The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the sixth package and the check of constants), §4.7 (the construction of the records), §9 (the inputs of the existence statement), §11, table (the row on the records and non-vacuity).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-6, §4; `audit/Post_Closure_Internal_Residuals.md` PC-6 (what is read, the sixteen leaves of the slope bound, the core lemmas, the non-vacuity leaves and the check of the call site).
- Archive (alpoge-lean-archive): `Development/AbelianVarietyTheory/Definitions/Divisors/TwistedPlaceChoiceLiesOverPair.lean`, line 345, `fun0Fit_of_leaves`.
