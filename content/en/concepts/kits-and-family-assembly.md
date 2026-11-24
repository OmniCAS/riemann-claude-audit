## Content

The window inequality on families needs a **family**: data at every scale of a set of windows, with constants that do not change with the scale, and with the members at one scale covering all translates of the frame group ([[families-of-lattice-data]]). This page explains how such a family is assembled from single "points": first what a point is, then that points exist over every level, then how the points at one scale are collected into a kit, and finally how kits are put together into a family and a class is selected. The notation is that of [[families-of-lattice-data]], [[closed-conditions]] and [[rank-scale-relation]].

### Points

Let \(s\) be a scale. A **point** at \(s\) is a set of mathematical data from which a lattice datum (a record in the sense of [[tied-chain-condition]]) can be written down:

- a base: a CM host field, the coefficient field \(\mathbb L\) and the ranks, with a frame of the base, that is, Hermitian metrics at the infinite places;
- columns and rows at the levels of the chain: finite-dimensional spaces of automorphic forms on definite unitary groups, lattices in them and the lifts between them;
- a division datum, which ties the periods of the divisibility side to the column pairing of the records side;
- twist data: one Hecke character at each twist place;
- a ledger recording the scale, the top weights and all the numbers needed in the accounting.

The data satisfy a list of compatibility conditions: the scale of the ledger is \(s\), the top weights are the given \((a,b)\), the numbers lie in the prescribed ranges, the choices made are canonical, and the prescribed conditions hold at the twist places. For a property \(Q\) of points, the **family class defined by \(Q\)** consists of the families every member of which, at every scale, is a point satisfying \(Q\).

### Generating conditions

The existence of points follows from four generating conditions. Let \(K_P\) be a property of bases and frames.

- (Bas) The base condition: in large enough contexts there are preliminary bases and frames such that for any two given finite sets of algebraic numbers there is a base satisfying \(K_P\) whose coefficient fields contain these numbers; and \(K_P\) is preserved when the base is enlarged.
- (FG) First generation: for untwisted data (trivial twist data, with the forced primes included) there exist all the remaining data (columns, rows, division datum and so on) such that the whole set of data satisfies the property \(Q\).
- (EX) Exportability: every set of untwisted data satisfying \(Q\) gives a lattice datum that satisfies the export condition.
- (SG) Second generation: from a set of exportable untwisted data one can enlarge the base (avoiding given primes and containing given algebraic numbers) and choose twist data again, obtaining a set of data that satisfies \(Q\), satisfies the conditions at all twist places, and satisfies a second property \(Q'\).

### Existence of points over levels (EP)

Statement ((EP)). At every good scale and for every set of choices (preliminary data, top weights \(a,b\), an injective coding \(c\) of the words) there are positive integers \(d_u\) and \(D_*\) with
\[
c_s\,m\,L\le\log\Bigl(\bigl(D_*/d_u\bigr)^{1/(fk)}\,\Gamma_P^{-2/(fk)}\Bigr),
\]
and for every choice of level with these values there are a lattice datum over that level and its ledger which pass the checks of the record and the ledger and satisfy the conditions at the twist places, and every point read off from them that satisfies the conditions on scale, weights and values has the object property.

From (EP) and the existence of level primes one gets the **existence of objects**: at every large scale, for every host \(H\) (with the small prime \(q_0\) it determines: the least prime congruent to \(1\) modulo an integer given by the host and not dividing a norm given by the host), every pair of weights \((a,b)\) in the windows, every injective coding \(c\) of \(\lceil C_0\Gamma_P^2x^{C_H}\rceil\) words and every translate \(u_0<n\) of the frame group, there is a point coming from \((H,a,b,c,u_0)\) that satisfies the property \(Q\). Here \(\Gamma_P=\exp(C_\Gamma m^5fL)\), \(C_H\) is the parameter of the closed conditions ([[closed-conditions]]), and \(C_0=3\) in the code; so the number of words satisfies \(|W|\ge C_0\Gamma_P^2x^{C_H}\) ([[words-and-codes]]).

### Kits and families

A **kit** at a scale \(s\) is a family of points \(\{p_i\}_{i\in I}\) (\(I\) non-empty) such that: all have the scale \(s\); they share the ranks, the set of tops, the thick set, the auxiliary primes and the integer parameters of the host, and the data of defects and nodes; their sets of words correspond to each other through a common index set, corresponding words having the same code; and for every point and every \(u_0<n\) some point has base point \(u_0\). The last condition is the covering condition of a family (Definition 1 of [[families-of-lattice-data]]).

Theorem (kits, a theorem of the formal statements). Suppose the host has a supply on windows of exponent \(\lambda\) and objects exist. Then there is \(\varepsilon_0>0\) such that for every \(0<\varepsilon\le\varepsilon_0\) (with \(\varepsilon<\tfrac1{52}\)) constants can be chosen in turn so that at every large scale of a set of windows of exponent \(\lambda\) there is a kit each of whose points satisfies the property \(Q\) and the conditions of the choice.

Theorem (assembly of families and design, a theorem of the formal statements). Suppose Minkowski divisibility (MD) holds and kits as above exist. Then the family class assembled from the kits admits a design: for \(0<\varepsilon\le\min(\varepsilon_0,\tfrac1{53})\) and large enough standard constants there is a family with parameter \(\varepsilon\) whose number of words is \(\lceil C_0\Gamma_P^2x^{C_H}\rceil\) (with \(C_0=3\) and \(\Gamma_P=\exp(C_\Gamma m^5fL)\) as in the existence of objects) and which satisfies all the side conditions of a design choice — the density of the thick set, the bad tops, the bounds for the quadratic characters, the coding, tame and distinct local types, the divisibility by \(D_\Gamma\), \(C_{YL}\le9\) and so on (Definition 6 of [[closed-conditions]]).

Theorem (the selection of a class, "filling the list"). Suppose the Siegel mass ratio holds over CM fields, the tie of volumes implies the volume ratio in codimension \(1\), under (MD) the four generating conditions hold, linked bundles exist, and the row conditions hold. Then there are a family class \(\mathcal A\) and a selection \(\sigma\) such that under (MD) \(\mathcal A\) has a design, every family of \(\mathcal A\) satisfies its seven duties and the stability condition, \(\sigma\) is a selection, and the given row condition holds. This gives the three groups of components data, design and duties of the master list ((M1)–(M3) of [[master-hypothesis-list]]).

## Proof

The proofs of the three theorems are assemblies: they only choose constants and pass conditions along, and the mathematical content is in the statements they cite. Here is their structure, read in the formal statements as far as the statements and the calls {{status:code-review}}.

Kits. First take \(\varepsilon_0\) as the smaller of the thresholds for hosts and for objects; for a given \(\varepsilon\) take in turn the constants of the host and of the objects, then a standard constant \(C\), two large parameters \(c_D,c_h\), a threshold \(x_0\) and the set of windows. At each scale \(s\) of the windows: take a host \(H\) and top weights \((a,b)\) from the supply; take an injective coding \(c\) of the words (\(\lceil C_0\Gamma_P^2x^{C_H}\rceil\) of them), and check that the small prime \(q_0\) determined by the host is less than \(X'\); for each translate \(i<n\) of the frame group take, by the existence of objects, a point coming from \((H,a,b,c,i)\). These points are "the same" (their shared parameters agree) because they come from the same \((H,a,b,c)\); the words correspond through the coding; and the covering condition holds because \(i\) runs over all translates.

Families. The kits at the scales of the windows are used as index sets of a family core; the constants of the family were chosen before the scale, so they are the same for the whole family. Each side condition of the design is read off from the conditions of the choice at the points of the kits, and \(C_{YL}=9\) comes from fixing a numerical value.

The selection of a class. The row conditions and the generating conditions give lattice data with the required property; take the family class they define and the corresponding selection; the duties follow from the definition of the class; the design comes from (EP) through the existence of objects, the kits and the assembly of families.

Beyond these three, (EP) itself (building the stages from automorphic representations) and the proofs of the generating conditions belong to the internal package of the construction of the records, which has not been read ([[package-pc6-record-construction]]).

## Examples

The coding of the words gives a concrete threshold for "large enough". The words are coded injectively by binary strings of length \(k-2\) ([[words-and-codes]]), so \(|W|=\lceil3\Gamma_P^2x^{C_H}\rceil\le2^{k-2}\) is needed. Take the lower ends of the rank–scale relation: \(m=x^{1/2-\varepsilon/16}\), \(f=2n=2x^{2+8\varepsilon}\), \(L=x^\varepsilon\), \(k=x^{9/2+10\varepsilon}\) ([[rank-scale-relation]]). Then
\[
\log\Gamma_P=C_\Gamma m^5fL=2C_\Gamma\,x^{9/2+8.6875\varepsilon},
\]
and the main term of the condition \((k-2)\log2\ge2\log\Gamma_P+\log3+C_H\log x\) is \(x^{1.3125\varepsilon}\ge4C_\Gamma/\log2\approx5.77\,C_\Gamma\). For \(\varepsilon=\tfrac1{100}\) and \(C_\Gamma=1\) this needs \(x\ge5.77^{1/0.013125}\approx10^{58}\); at \(x=10^{60}\), \(x^{1.3125\varepsilon}=6.13\), just enough. The exponent \(\tfrac92+10\varepsilon\) of \(k\) in the rank–scale relation exceeds the exponent of \(\log\Gamma_P\) by \(1.3125\varepsilon\), and that is why a coding can exist at all.

The smallest example of the covering condition: frame group \(\mathbb Z/4\mathbb Z\), a kit with four points with base points \(0,1,2,3\), sharing the host, the top weights and the coding; at any point, the member that the balance identity needs for the translate \(u_0\) is the point with base point \(u_0\) (the map \(pt\) of [[tied-chain-condition]]).

## Role in this problem

This is the last step of the non-emptiness of the master list ([[master-hypothesis-list]]), and the place where the [[supply-theorem|supply of hosts]] meets the construction of the records: the supply given by the window bound for \(\text{Ш}\) determines the set of windows, the construction of the records gives the points, the kits put both together at each scale, and the family puts the kits together over the whole set of windows. The resulting family is exactly the family of the [[tied-chain-condition|tied-chain condition]]: the covering condition supplies the map \(pt\colon A\to I_x\), and the number of words \(|W|=\lceil C_0\Gamma_P^2x^{C_H}\rceil\) enters the frame theorem through \(\log|W|\) (term 5 of the total error in [[bookkeeping-lemma]]).

## Sources

- paper-adriazola-route §4.7 (the stages of the record are built by assemblies over named statements, eleven of which apply one published theorem each; the records are non-empty), §9 (the existence statement: scale and ranks, nodes, field and data, inputs).
- paper-jaswal-zenodo §4.5 (the element of the master list and the selection of a class).
- paper-rubinstein-zeta §III.3 (the construction of the set of tops and the thick set).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ValidForConstructedPointClassesEventuallyWorking.lean` (`BPt`, `RecExP`, `ObjCP`, `KitCPW`, `Link`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/DisjointExceptional.lean` (`Pt`, `PtProp`, `classOf`, `Kit`, `Pt.Same`); `Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/NotBaseCondFalse.lean` (`BaseCond`, `FirstG`, `ExportF`, `SecondG`, `HasCore`); `Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsLayeredDataOfGoodScaleContexts.lean` (`recExP_of_recAtG`); `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/ExistsObjectsOfAdmissibleTwistDatum.lean` (`objCP_and_of_recExP`, `objCP_of_recExP`); `Development/AutomorphicArithmetic/CharacterBoxes/KitS.lean` (`UpperTheory.Top.kitS`); `Development/AutomorphicArithmetic/CharacterBoxes/DesignS.lean` (`UpperTheory.Top.designS`; the number of words is written `⌈3 * GamL L ^ 2 * L.sc.x ^ C.P.CF⌉₊`, and the constant `CF` is the \(C_H\) of the text, see [[closed-conditions]]); `Development/AutomorphicArithmetic/CharacterBoxes/ObjCTrue.lean` (`recS`); `Development/AutomorphicArithmetic/CharacterBoxes/ClassSel.lean` (`UpperTheory.Top.classSel`); `Development/AutomorphicArithmetic/CharacterBoxes/ExS.lean` (`UpperTheory.Top.ExS`).
- Numerics: the threshold \(5.77^{1/0.013125}\) computed directly.
