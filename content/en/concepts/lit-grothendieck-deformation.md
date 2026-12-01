## Statement

Abelian varieties and abelian schemes have the following basic properties: the number of torsion points, de Rham cohomology, deformation theory along divided-power thickenings, and sections of principal polarisations ([[abelian-varieties]]). Let \(R\to R_0\) be surjective with kernel \(I\) carrying nilpotent divided powers, \(A_0\) an abelian scheme of relative dimension \(g\) over \(R_0\), \(H^1_{\mathrm{dR}}\) the first de Rham cohomology and \(\operatorname{Fil}\) the Hodge filtration.

**Theorem 1.** Let \(k\) be algebraically closed, \(A/k\) an abelian variety of dimension \(g\), and \(n\) invertible in \(k\). Then \(\#A[n](k)=n^{2g}\).

**Theorem 2** (de Rham cohomology of abelian schemes). \(H^1_{\mathrm{dR}}(A/R)\) is locally free of rank \(2g\) and compatible with base change; \(\operatorname{Fil}\) is a direct summand of rank \(g\), and the sequence \(0\to\omega_{A/R}\to H^1_{\mathrm{dR}}(A/R)\to\operatorname{Lie}(A^\vee/R)\to0\) is exact; there is crystalline rigidity along nilpotent divided-power thickenings; and the pairing given by a polarisation makes \(\operatorname{Fil}\) isotropic.

**Theorem 3** (Grothendieck, Messing). For every lift \(A'\) of \(A_0\), the crystalline isomorphism \(H^1_{\mathrm{dR}}(A'/R)\cong H^1_{\mathrm{cris}}(A_0/R)\) is bijective. For every direct summand \(F\) of it lifting \(\operatorname{Fil}(A_0)\) there is a lift \(A\) of \(A_0\) whose Hodge filtration corresponds to \(F\) under the crystalline isomorphism; this gives a bijection between lifts and admissible lifts of the Hodge filtration. A homomorphism \(f_0\colon A_0\to B_0\) that preserves the chosen filtrations lifts uniquely. The Grothendieck–Messing theorem for \(p\)-divisible groups also requires \(p\) to be nilpotent in \(R\); for abelian schemes, through the universal vector extension, nilpotent divided powers suffice.

**Theorem 4.** Let \(k\) be algebraically closed and \((A,L)\) a principally polarised abelian variety. Then \(\dim H^0(A,L)=1\). More generally over \(\mathbb C\), for \(A=V/\Lambda\) and \(L\) with Riemann form \(E\), \((\dim H^0(A,L))^2=[\Lambda^\vee:\Lambda]\) (Frobenius), where \(\Lambda^\vee\) is the dual lattice of \(\Lambda\) with respect to \(E\).

### The form used

The main line does not use Theorems 2 and 3. Theorem 1 occurs in the form of complex uniformisation: if \(V/L\cong A(O)\) is a uniformisation of a commutative group scheme over a valuation ring \(O\) of \(\mathbb C\), then \(A(O)\) has exactly \(m^{2\dim V}\) points killed by \(m\ne0\). Theorem 4 occurs as Frobenius's dimension formula, without a symplectic basis: for Appell–Humbert data with positive Riemann form, the square of the dimension of the space of theta functions equals the index of the lattice in its dual, and the twisted translations by the dual lattice act irreducibly. Of deformation theory only a bound for a tangent space is used: a first-order deformation of a PEL object with an action of \(\mathcal O_E\) has at most \(n-1\) parameters, proved from Drinfeld's lifting lemma and a count of \(w\)-torsion points.

## Example

\(g=1\), \(E\colon y^2=x^3-x\) over \(\mathbb C\), \(n=2\). The points of order \(2\) are the points with \(y=0\), namely \((0,0),(1,0),(-1,0)\); with the origin \(O\) there are \(4=2^{2\cdot1}\), which is Theorem 1.

The principal polarisation of \(E\) corresponds to the line bundle \(L=\mathcal O(O)\). \(H^0(E,\mathcal O(O))\) consists of the functions with at most a simple pole at \(O\), and these are only the constants (an elliptic curve has no function with a single simple pole), so its dimension is \(1\), which is Theorem 4. Compare \(\mathcal O(2O)\): \(H^0\) is spanned by \(1,x\), of dimension \(2=\deg\), as Riemann–Roch says.

## Role in this problem

These forms are used in the geometric construction of the Galois representations of eigenforms on definite unitary groups ([[shimura-in-lib]], [[galois-reps-definite-unitary]]): Frobenius's dimension formula and the count of torsion points for theta functions and the theta-null embedding, and the tangent bound to show that the closure of the theta-null points is smooth; the integral model of Kuga–Sato type is built on it ([[kuga-sato-varieties]]). De Rham cohomology of abelian schemes and Grothendieck–Messing theory are not used.

## Sources

- Grothendieck 1970 (Actes ICM, deformation theory); Messing 1972 (LNM 264); Mazur–Messing 1974 (LNM 370, the universal vector extension); Mumford 1970 (abelian varieties); Katz 1981 (LNM 868, Serre–Tate local moduli and Drinfeld's lemma); Frobenius 1884 (the dimension of spaces of theta functions); Birkenhake–Lange 2004 (3.2.7, 4.1.5, 6.4).
- Lean (commit `72fead10`): `Lib/Shimura/Uniformisation/HolomorphicFamilies.lean` (`New.Uniformisation.card_torsion`: the number of torsion points); `Lib/Shimura/ComplexTheta/DimensionFormula.lean` (`New.IsAppellHumbert.finrank_sq_eq_relIndex`: Frobenius's dimension formula); `Lib/Shimura/Deformation/TangentBound.lean` (`New.Variety.finrank_tangent_le_card_index_sub_one`: the tangent bound).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 and the account of its sources, p. 480.
