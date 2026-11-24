## Content

### Mathematical content

The covolume bound ([[cusp-form-covolume-bound]]) argues on unitary Shimura varieties of deep level and needs a family of integral models compatible with the level. This package supplies them and assembles the covolume statements attached to them. It has three parts:

1. the existence of a cutoff tower of integral models, and the qualitative axioms the tower satisfies (links, proportionality, limits, nefness at each level, equality of volumes and so on);
2. the transfer of lattice points from the tower to the components of a deep cover;
3. several covolume statements beside the mean-slope bound: the span of theta series at minimal level, a non-vanishing level determinant, and the Bergman constant behind the bound \(\log\beta\le4000z^3\).

The last part contains a constant not yet checked: a supremum constant must satisfy \(\log\mathrm{supConst}\le250f^2r^2L\). The reconstruction checked the arithmetic that leads from it to \(4000\): \(250\cdot\tfrac{25}2=3125\le4000\). All these constants are removed in the end by the limit in which the cutoff parameter tends to infinity, so the risk is to existence, not to the size of the constants.

### How far it has been read

The top of the package, the two statements on the twisted automorphism and the Hodge comparison, has a written reconstruction; two slope statements are read up to two small algebraic sub-lemmas. The producers of the tower and the leaves of the covolume statements (one covolume statement alone has twenty-four producers) have not been read. The book read the statement of the earliest unread declaration: with four named inputs as hypotheses, it asserts for a global model the existence of a root tower with a good origin on it, together with the properties of the tower; its proof has not been read. The mechanism is known, and the reconstruction stops at published theorems on Hodge bundles, toroidal compactifications and slope bounds of Bost's type.

## Evidence and scope

The reconstruction rates its size as medium and its risk as low to moderate. The file holding the earliest unread declaration has 146 lines (counted by the book); among the leaves the reconstruction lists, the one on the supremum constant has 361 lines.

## Role in this problem

The axioms of the tower are used by the mean-slope bound; the fields of the covolume bound other than the height come from here, and they bound the slope term of the target lattice in (A4) ([[cusp-form-covolume-bound]], [[divisibility-link-condition]]). The announcement's item on "computation of covolumes, theta series' index", read by names, has part of its first two items in this package ([[announcement-comparison]]). Together with PC-1 it is all that is unread in the covolume bound ([[package-pc1-local-hodge-tate]], [[internal-packages-overview]]).

## Sources

- paper-adriazola-route §1.3 (the second package), §4.6 (the assembly of tower and covolume), §11, table (the row on the tower and covolume assembly: the slope of \(R^\vee\) in (A4)).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-2; `audit/Post_Closure_Internal_Residuals.md` PC-2 (the top level read, the producers of the tower, the covolume leaves, the open constant `SupModel.comp_bound`).
- Archive (alpoge-lean-archive): `Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean`, line 77, `exists_good_tower`.
