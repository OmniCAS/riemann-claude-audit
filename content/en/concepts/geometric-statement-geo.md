## Statement

The geometric statement (Geo) and the seed-form statement (Seed) are the first two stages of the construction of the weak local–global statement (LG) ([[lg-construction-architecture]]): (Geo) finds, in the cohomology of an algebraic variety, Galois representations attached to automorphic representations of definite unitary groups, with no control of the dimension; (Seed) cuts out the one of dimension exactly \(a\), at the price of holding only for forms of “lacunary weight”. The notation is that of [[kuga-sato-varieties]] and [[lg-construction-architecture]]: \(E\) is a CM field, \(U_a\) a definite unitary group and \(U\) an automorphic representation of it.

### Hecke towers

A **Hecke tower** over a field \(k\) is a \(k\)-scheme \(Z\) with a family of correspondences \(Z\xleftarrow{s_g}Y_g\xrightarrow{t_g}Z\) (\(g\in\Gamma\)). The tower is **nice** if \(Z\) is smooth and projective and every \(s_g\) is finite étale. \(T_g\) is the operator that the correspondence realises on the total \(\ell\)-adic cohomology of \(Z_{\bar k}\); when there is no such operator, the code sets \(T_g=0\). For an assignment of eigenvalues \(\theta\colon\Gamma\to\bar{\mathbb Q}_\ell\), the eigenpiece \(H[\theta]\) is the intersection of the generalised eigenspaces of the \(T_g\) for \(\theta(g)\). A representation \(\rho\) is a piece of \((H,\theta)\) if it is a graded piece of some action of the Galois group on \(H[\theta]\). The conventional value \(T_g=0\) and empty eigenpieces could make the statement empty, so “based on \(U\)” below also asks for a Hodge–Tate richness condition.

### (Geo)

Let \(a\) be odd and \(d>0\) an integer with \(\sqrt{-d}\in E\), such that \((E,\ell,d)\) satisfies the field condition of the code; let \(T\) be a finite set of non-split places; \(w_0,v'\) two places above \(\ell\) that are “apart” and have the same restriction to \(\mathbb Q(\sqrt{-d})\); and \(S\) a finite set of places. Let \(U\) be automorphic outside \(T\), of **elliptic type** at \(w_0\) (it contains a certain character of a torsion-free compact open subgroup, and every irreducible representation containing this character is cuspidal), spherical outside \(w_0\) and \(S\), with Satake parameters and lacunary weight at \(v'\). **(Geo)** asserts:

1. there is a continuous representation \(\rho\), of some dimension, **based on \(U\)**: it is a piece of an eigenpiece of a nice Hecke tower, and it is Hodge–Tate rich;
2. at every suitable split place \(w\nmid\ell\) where \(U\) has Satake parameters \(B\), some \(\rho\) based on \(U\) satisfies the Eichler–Shimura relation: \(\rho\) is unramified at \(w\) and \(\rho(\operatorname{Frob}_w^{-1})\) is killed by the polynomial whose roots are the arithmetic Satake parameters;
3. at every place \(w\) above \(\ell\) apart from \(w_0,v'\), with the same restriction to \(\mathbb Q(\sqrt{-d})\) as \(v'\) and with Satake parameters, some \(\rho\) based on \(U\) is crystalline at \(w\) with the Hodge–Tate jumps of \(U\) among its jumps; and some such \(\rho\) has crystalline Frobenius killed by the Satake polynomial.

### (Seed)

**Lacunary weight**: at some embedding \(\tau_0\) above \(v'\), the Hodge–Tate jumps \(j_0<j_1<\dots<j_{a-1}\) satisfy \(j_{i+1}-j_0>a\,(j_i-j_0)\); at embeddings not above \(w_0,v'\) the weight is that of the reference form \(U\). **(Seed)** asserts: for odd \(a\) and the data above there is a finite set \(Z_0\) of auxiliary split places away from \(\ell\) such that every \(U'\) that is automorphic outside \(T\), of elliptic type at \(w_0\), of lacunary weight relative to \(U\), spherical outside \(w_0\) and \(S\), with Satake parameters at \(v'\) and generic Satake parameters at \(Z_0\) (a fixed discriminant-type polynomial does not vanish), has an \(a\)-dimensional continuous semisimple representation \(r\): at almost all suitable split places the characteristic polynomial of Frobenius (on a dense open set of Frobenius elements) is given by the Satake parameters; at the places of a given finite set where the parameters are generic, the Frobenius eigenvalues are given by the Satake parameters; and at the places above \(\ell\) apart from \(w_0,v'\), \(r\) is crystalline and de Rham with crystalline Frobenius given by the Satake parameters.

### Mechanism

The \(\rho\) of (Geo) may have dimension larger than \(a\), and one only knows that Frobenius is killed by the Satake polynomial. The classical idea behind (Seed): generic Satake parameters at \(Z_0\) separate the Frobenius eigenvalues, and the lacunary Hodge–Tate jumps and the determinant character decide which constituent of \(\rho\) is the \(a\)-dimensional one. The proof of (Geo) takes the holomorphic Lefschetz formula as an input (the code proves this formula, for smooth projective complex manifolds), together with a step of Kodaira–Spencer type and three comparison steps above \(\ell\): crystallinity, Hodge–Tate jumps and crystalline Frobenius. The holomorphic Lefschetz formula is used here to link the Hecke eigenvalues of the definite unitary group with the traces of correspondences on the cohomology of the tower.

### Place in the route

(Seed), together with the congruence statement, gives the limit statement (Lim) in odd rank ([[limit-statement-lim]]), the source of all odd-rank cases of (LG). Nothing is asserted at the two auxiliary places \(w_0,v'\); they may vary, so as long as there are enough split places above \(\ell\), every given place \(w\) is covered by a pair of auxiliary places apart from it.

### How far it has been traced

The statements of (Geo) and (Seed) have been read, and the above is their content; both are theorems in the code, and the proof of (Geo) is assembled from the holomorphic Lefschetz formula and the steps above, whose proofs have not been read. The statements do not say which variety the nice Hecke tower is; whether it is a variety of Kuga–Sato type over a unitary Shimura variety can only be decided from the proof. No reconstruction writes out the proof of this stage.

## Examples

Lacunary weights. \(a=3\). The jumps \((0,4,13)\) are lacunary: \(j_1-j_0=4>3\cdot0\) and \(j_2-j_0=13>3\cdot4=12\). \((0,4,12)\) is not: \(12\not>12\). Lacunary jumps grow geometrically, leaving ever larger gaps between consecutive jumps.

The shape of the Eichler–Shimura relation. If the arithmetic Satake parameters of \(U\) at a split place \(w\) are \(\alpha_1,\alpha_2,\alpha_3\), condition 2 says that \(\rho(\operatorname{Frob}_w^{-1})\) satisfies \(\prod_i(X-\alpha_i)\). \(\rho\) may be larger than three-dimensional, for instance a direct sum of several copies of \(r\), or of \(r\) with other representations satisfying the same polynomial; the work of (Seed) is to extract from it the \(r\) of dimension exactly three with Frobenius characteristic polynomial \(\prod_i(X-\alpha_i)\).

## Role in this problem

This is the geometric source of the Galois representations of the route: no Igusa varieties and no endoscopic classification; the representations are cut out directly from the cohomology of a smooth projective scheme with Hecke correspondences. It is one of the stages of the load-bearing point (E) whose proof has not been read ([[load-bearing-e-galois-bc]]).

## Sources

- paper-jaswal-zenodo §5.3 (the geometric statement: for restricted data of odd rank it gives continuous semisimple auxiliary representations whose Frobenius is killed by the normalised Satake polynomial at almost all split places; they are twists of graded pieces of the Galois action on a common eigenspace of finite étale correspondences in \(\ell\)-adic cohomology).
- The holomorphic Lefschetz formula: Atiyah–Bott 1967, 1968. The Eichler–Shimura relation: Shimura 1971.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/HodgeTrAt.lean` (`GeoOne`, `IsPiece`, `PhiK`, `RepEx`, `ESStep`, `CrysStep`, `JumpStep`); `src/Development/AbelianVarietyTheory/Definitions/Divisors/IdTower.lean` (`HTower`, `hop`, `V`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/IsGrRefl.lean` (`Nice`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/ZetaCharacterDivisibility/InsideRefl.lean` (`VBase`, `HTRichEx`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/GeometricRealizationOfWeightOne.lean` (`geometric_realization_of_weight_one`, `steps_holds`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/WeightOneGeometricRealization.lean` (`geoOne_holds`, `weight_one_geometric_realization`); `src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWU4OfLimWU3.lean` (`SeedWU4`, `SeedFinOdd`: the statement of (Seed)); `src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWPhi.lean` (`GapJ`, `WtLac`: lacunary weights); `src/Development/AbelianVarietyTheory/Definitions/Divisors/GenOf.lean` (`TyEll`: elliptic type; `GenOf`: generic Satake parameters).
