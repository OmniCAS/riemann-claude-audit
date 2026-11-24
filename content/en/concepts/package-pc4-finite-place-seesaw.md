## Content

### Mathematical content

The seesaw identities along the chain are obtained by induction from a double-step identity: at each double step \(j\to j+2\), the integral against a column reading of the product of two vacuum vectors translated by the Weil representation at the finite places equals the Bessel period of step \(j+2\) times the constant
\[
c_V(j)=\kappa(j,\sigma)\,\mathrm{sc}_j\,\mathrm{sc}_{j+1}\,c_Q(j)\,c_G(j)\,c_T(j),\qquad c_Q(j)=\prod_{q\in Q}\bigl(\operatorname{idx}_q(j+1)\operatorname{idx}_q(j+2)\bigr)^{-1}
\]
(the factors are explained in [[seesaw-along-chain]]). This package is the local harmonic analysis at finite places behind these constants:

1. the local double-step identity at a split place, in the linear (Schrödinger) model of the Weil representation of \(\mathrm{GL}_a\times\mathrm{GL}_b\);
2. the laws at the level places and the unramified places;
3. the class data on which these laws are stated;
4. several small producers: units, Weil data, bottom and anchor.

The mechanism is known: the linear model, root exchange, mixed models, and Fubini over the places.

### How far it has been read

Everything above the package has a written reconstruction: the double-step value with its six exact identities, the formula for \(c_V(j)\), the cancellation of the level scalars \(a\) and \(a^{-1}\), the reduction of the law at a twisted place to one split place, root exchange by type, and the fact that \(c(\mathbf t)/c(\mathbf t_0)\) is a root of unity. The local proof bodies are unread, in five groups: the twist layer at split places (which contains the earliest unread declaration), the laws off and at the level, a group of hidden small producers, the next layer of class data, and units and anchors. The book read the statement of the earliest unread declaration: for a standard additive character and a double step at a split place, it asserts the existence of a representation and of a linear map with several properties between spaces of Schwartz–Bruhat functions, which is the local double-step identity in the linear model; its proof has not been read. If root exchange matches a published result, one leaf can stop at a published statement.

## Evidence and scope

The reconstruction rates its size as medium and its risk as low: the declarations listed in the first group take about 3,000 lines, and their namespaces at most 391 files and 53,166 lines. The file holding the earliest unread declaration has 145 lines (counted by the book).

## Role in this problem

The double-step constants \(c_V(j)\) enter the seesaw identities along the chain ([[seesaw-along-chain]]), from there the transport of relations between periods and the [[bessel-identity]], and then the divisibility link condition and the frame theorem ([[divisibility-link-condition]], [[frame-theorem]]). The seesaw identities along the chain have no known reference (item 3 of [[ten-no-reference-statements]]), and this package is their unread part at the finite places. The other packages are on [[internal-packages-overview]].

## Sources

- paper-adriazola-route §1.3 (the fourth package), §4.7 (the double-step value \(c_V(j)\), the six exact identities, the cancellation at level places, root exchange, the unit property of \(c(\mathbf t)\)), §11, table (the row on the seesaw identities).
- The reconstruction's repository: `RECONSTRUCTION_STATUS.md` §3 PC-4; `audit/Post_Closure_Internal_Residuals.md` PC-4 (what is read, the five groups R-1 to R-5, size, downstream uses).
- Archive (alpoge-lean-archive): `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SplitPlaceDoubleStepTrilinearFormProperties.lean`, line 88, `GlobalTheory.TriStep.tri`.
