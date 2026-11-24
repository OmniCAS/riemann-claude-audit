## Content

### Mathematical content

The loss at the twisted places is bounded by the link condition (LN) ([[loss-at-twisted-places]]). On arcs where the Hodge jumps are interlaced, the exponents of (LN) come from two local lifting theorems, called Theorem \(B\) and Theorem \(C\) by the reconstruction: they lift a universal cocycle to integral crystalline lattices and bound the cost of the lift. The two theorems share one layer of Wach-module computation ([[wach-modules]]); that layer is this package, counted once. It consists of:

1. Berger's membership criterion along an arc with its level maps: when a vector belongs to the Wach module of a given level;
2. the truncation of Frobenius images, with its expansion by levels;
3. the annihilating polynomials of a generator \(\gamma\) of the cyclotomic group;
4. three fields of a generic lifting package (used by both theorems as the same declaration), and the cases and interior tools above them.

The mechanism is fully known: the theory of Wach modules, Berger's level maps, truncation, \(\gamma\)-polynomials treated with the lifting-the-exponent lemma, Lagrange interpolation, Newton polygons and the Herr complex.

### How far it has been read

The relay of Theorem \(B\) (its \(\gamma\)-equation, truncation, saturation, transport and uniqueness), the eight interior lemmas of Theorem \(C\) with their supplier, and the constants have written reconstructions: the constant \(40\,\mathrm{Sg}\) in general, \(\sigma\le3\,\mathrm{Sg}\) for \(\ell\ge11\) (maximal ratio \(2.46\)), and the constant \(32\) at \(\ell=11\) (leading term \(31.108\), maximal ratio \(0.9718\)). Several proof bodies in the shared layer are unread, and one unread body contains a constant \(8\). The book read the statements of the two earliest unread declarations (the level criterion on the side of Theorem \(B\), the exponent criterion on the side of Theorem \(C\)), not their proofs.

## Example

The lifting-the-exponent lemma is the basic tool of item 3: for an odd prime \(\ell\) and \(u\equiv1\pmod\ell\), \(v_\ell(u^k-1)=v_\ell(u-1)+v_\ell(k)\). Take \(\ell=3\), \(u=4\): \(4^3-1=63=3^2\cdot7\), exponent \(2=1+1\); \(4^9-1=262143=3^3\cdot9709\), and the digit sum of \(9709\) is \(25\), not divisible by \(3\), so the exponent is \(3=1+2\). The total cost of descending along the cyclotomic generator, \(\sum_{k\le H}v_\ell(u^k-1)\), adds up such terms ([[wach-modules]], [computations](#/computations?at=cyclotomic-descent)).

## Role in this problem

Theorems \(B\) and \(C\) bound the exponents of (LN) on interlaced arcs, and (LN) is one of the two bounds of the interface statement R4; through the defect bound it enters the divisibility link condition, so that the loss of integrality at the twisted places is controlled by lengths of \(\text{Ш}\) ([[loss-at-twisted-places]], [[sha-window-bound-v]]). The reconstruction rates its size as medium and large in lines, at least about ten thousand lines on the side of Theorem \(B\) by file counts, with one file of 2,688 lines, and its risk as low to moderate. The files holding the two earliest unread declarations have 183 and 69 lines (counted by the book). The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the third package), §4.6 (the universal cocycle, the Wach realization, Theorems \(B\) and \(C\) and their constants), §11, table (the row on Theorems \(B\) and \(C\)).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-3; `audit/Post_Closure_Internal_Residuals.md` PC-3 (the shared layer S1–S4, the parts belonging to one theorem only, size, constants).
- Archive (alpoge-lean-archive): `Formalism/SharpRestriction/LevelLetterCocycles/SecCritAll.lean`, line 168, `secCrit_all`; `Formalism/SharpRestriction/LevelLetterCocycles/QuotientImageDivisibility/IsAdicCompleteOfLe.lean`, line 60, `expCrit_D'`.
- The literature behind the mechanism (the theory of Wach modules of Wach and Berger, the Herr complex, Benois and Bloch–Kato) as listed by the reconstruction (`RECONSTRUCTION_STATUS.md` §3 PC-3 and paper-adriazola-route §11, table); the book has not checked the precise references.
