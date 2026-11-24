## Content

### Mathematical content

The theta kernels at CM points are classical theta series on cosets of lattices, and the route needs their coefficients to be integral up to a denominator independent of the level ([[cm-point-theta-kernels]]). This package is the part of that integrality result not yet read as mathematics:

1. two marking theorems for theta series with level structure: the dual marking of a self-dual Hermitian lattice, and the lift of marked points through level covers of the moduli space;
2. seven producers of the integrality exponent;
3. a few leaves on the Galois side behind them.

The mechanism is known: elementary lattice algebra, together with the existence of level structures on PEL moduli spaces.

The text of the reconstruction calls this item "small leaves" and groups with it the small leaves from several places that involve no new mechanism; its status files sort those small leaves into SL-1 to SL-5 ([[internal-packages-overview]]), and the seventh package then consists of the three items above. This page follows the status files. Where route pages cite "internal package PC-7" of §1.3 for small leaves of the rank-four automorphy argument or of the patching lemmas, they mean the seventh item of the text, which the status files call SL-2 and SL-4.

### How far it has been read

The descent of integral forms, the identification of the kernel at CM points, the first marking theorem and the assembly of the bound for the integrality exponent have written reconstructions; the assembly gives a constant \(c=v_K+c_f+c_a+c_3\) independent of the level. The two marking theorems, the seven producers and the leaves on the Galois side have not been read. The book read the statement of the earliest unread declaration (the dual marking): for a self-dual lattice \(L\), a marking of it and a primitive root of unity \(\zeta\) of the order of the level, it asserts that a map \(\delta\) satisfying the duality condition exists, and that the image of every such \(\delta\) together with a level multiple of \(L\) contains \(L\); its proof has not been read.

## Evidence and scope

The reconstruction rates its size as small to medium and its risk as low to moderate. The file holding the earliest unread declaration has 364 lines (counted by the book).

## Role in this problem

The bound for the integrality exponent gives the integral crystalline lattices used at the twisted places, and through them it enters the link condition (LN), the loss at the twisted places ([[loss-at-twisted-places]]); the theta kernels at CM points themselves are on [[cm-point-theta-kernels]]. It is the smallest of the seven packages; the reconstruction rates its risk as low to moderate. The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the seventh item, "small leaves"), §4.7 (theta kernels at CM points, the descent of integral forms, the markings), §11, table (the row on the integrality of theta series).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-7 and SL-1…SL-5; `audit/Post_Closure_Internal_Residuals.md` PC-7 (what is read, the two marking theorems, the seven producers, downstream uses).
- Archive (alpoge-lean-archive): `Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean`, line 317, `dual_marking`.
