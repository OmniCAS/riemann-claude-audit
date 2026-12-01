## Content

A **Shimura datum** \((G,X)\) consists of a reductive group \(G\) over \(\mathbb Q\) and a \(G(\mathbb R)\)-conjugacy class \(X\) of homomorphisms \(h\colon\operatorname{Res}_{\mathbb C/\mathbb R}\mathbb G_m\to G_{\mathbb R}\) satisfying Deligne's axioms: the adjoint action of \(h\) on the Lie algebra has Hodge types \((-1,1),(0,0),(1,-1)\) only, \(\operatorname{Ad}h(i)\) is a Cartan involution of the adjoint group, and the adjoint group has no compact factor over \(\mathbb Q\). Then \(X\) is a finite union of Hermitian symmetric domains. For an open compact subgroup \(K\subset G(\mathbb A_f)\),
\[
\operatorname{Sh}_K(G,X)(\mathbb C)=G(\mathbb Q)\backslash\bigl(X\times G(\mathbb A_f)/K\bigr)
\]
is a finite union of quotients \(\Gamma\backslash X^+\) by arithmetic groups; it is a quasi-projective variety (Baily–Borel) with a canonical model over the reflex field (Shimura, Deligne). The **Shimura variety** is this system of varieties with the Hecke correspondences between the levels \(K\).

### The Siegel moduli space

For \(G=\mathrm{GSp}_{2g}\) and \(X\) the Siegel double half-space, \(\operatorname{Sh}_K\) is the moduli space \(\mathcal A_{g,n}\) of principally polarised abelian varieties of dimension \(g\) with level-\(n\) structure ([[abelian-varieties]]), of dimension \(g(g+1)/2\). The Hodge bundle \(\omega=\det e^*\Omega^1_{\mathcal A/\mathcal A_{g,n}}\) is ample on the Baily–Borel compactification, and Siegel modular forms of weight \(k\) are its sections of \(\omega^{\otimes k}\).

### Unitary Shimura varieties

Let \(E/F\) be a CM extension of a totally real field of degree \(f\) and \(V\) a Hermitian \(E\)-space of dimension \(n\), of signature \((p_v,q_v)\) at the real place \(v\) of \(F\). The unitary similitude group of \(V\) gives a Shimura datum with \(X\cong\prod_v\mathcal D_{p_v,q_v}\) ([[unitary-groups-upq]]); \(\operatorname{Sh}_K\) has dimension \(\sum_vp_vq_v\) and is a moduli space of abelian varieties with an action of \(\mathcal O_E\), a polarisation, a level structure and a signature condition. It has smooth integral models at primes where \(K\) is hyperspecial (Kottwitz). Two cases matter. If \(V\) has signature \((p,q)\) at one real place and is definite at the others, and \(F\neq\mathbb Q\), the group is anisotropic over \(\mathbb Q\) and \(\operatorname{Sh}_K\) is projective. If \(V\) has the same signature \((p,q)\) with \(p,q\ge1\) at every real place, \(\operatorname{Sh}_K\) has dimension \(fpq\); when moreover \(n\ge3\), \(V\) is isotropic, because \(h(x,x)\) is a quadratic form over \(F\) of dimension \(2n\ge6\), isotropic at every finite place and indefinite at every real place, hence isotropic by the Hasse–Minkowski theorem; then \(\operatorname{Sh}_K\) is not compact.

### Toroidal compactifications

A non-compact \(\operatorname{Sh}_K\) has smooth projective toroidal compactifications \(\operatorname{Sh}_K^\Sigma\), one for each admissible collection \(\Sigma\) of cone decompositions, with boundary a divisor with normal crossings (Ash–Mumford–Rapoport–Tai); the automorphic vector bundles extend canonically (Mumford). Integral toroidal compactifications exist for \(\mathcal A_{g,n}\) over \(\mathbb Z[1/n]\) (Faltings–Chai) and for PEL-type varieties at good primes (Lan).

## Example

The modular curve. For \(G=\mathrm{GL}_2\) and \(K=\mathrm{GL}_2(\widehat{\mathbb Z})\), \(\operatorname{Sh}_K(\mathbb C)=\mathrm{SL}_2(\mathbb Z)\backslash\mathbb H\), the case \(g=1\) of the Siegel space. Its sections of \(\omega^{\otimes k}\) are the modular forms of weight \(k\); \(\Delta\) is a section of \(\omega^{\otimes12}\) without zeros on \(\mathrm{SL}_2(\mathbb Z)\backslash\mathbb H\) and with a simple zero at the cusp of the compactification.

The case of the main line. To construct the Galois representations of eigenforms on definite unitary groups, the main line takes a CM field \(E\) strictly containing \(K_0=\mathbb Q(\sqrt{-d})\) and the Shimura datum of the unitary similitude group of signature \((1,n-1)\) at one base real place \(v_0\) and definite at the other real places. By the formula above its Shimura variety has dimension \(1\cdot(n-1)=n-1\); since \(E^+\neq\mathbb Q\) and the group is definite at the other real places, it is anisotropic over \(\mathbb Q\) and the variety is projective. For \(n=2\) it is a compact Shimura curve.

## Role in this problem

The main line uses only one kind of unitary Shimura variety, the case of signature \((1,n-1)\) in the example above, as the geometric source of the Galois representations of eigenforms on definite unitary groups ([[shimura-in-lib]], [[galois-reps-definite-unitary]]). It represents no moduli functor and uses neither canonical models nor toroidal compactifications: the base is the closure of the theta-null points of PEL abelian varieties, smooth and projective over a localisation of \(\mathcal O_E\), and over it an integral model of Kuga–Sato type is built from a family of abelian schemes and level covers, with the congruence relation at good split places ([[kuga-sato-varieties]], [[congruence-relation]]). The eigensystems of the definite unitary group are transferred to the cohomology of this variety through an inner form that differs only at real places, by comparing two simple trace formulas, without passing to \(\mathrm{GL}_n\) ([[simple-trace-formula]]). The other parts of the main line (\(\mathrm U(p,q)\) in Theorem B) treat symmetric domains and automorphic forms analytically and use no Shimura varieties ([[unitary-groups-upq]]).

## Sources

- Deligne 1971, 1979 (Shimura data and canonical models); Landherr 1936, Serre 1973 (Hermitian and quadratic forms over number fields, the Hasse–Minkowski theorem); Milne 2005 (introduction to Shimura varieties); Baily–Borel 1966; Kottwitz 1992 (varieties of PEL type and their integral models); Harris–Taylor 2001 (unitary Shimura varieties); Ash–Mumford–Rapoport–Tai 1975; Mumford 1977 (extension of automorphic bundles); Faltings–Chai 1990; Lan 2013.
- Lean (commit `72fead10`): `Lib/Shimura/IntegralModel/TowerExistence.lean` (`New.Variety.exists_model`: an integral model of Kuga–Sato type for signature \((1,n-1)\), with level covers and the congruence relation); `Lib/Shimura/Eigenspace.lean` (`New.Variety.Model.exists_galois_rep`: the Galois representation cut out by a system of Hecke eigenvalues); `Lib/Shimura/CongruenceRelation/EichlerShimura.lean` (`New.Variety.ellAdicCohom.congruence_relation`); `Lib/Shimura/Transfer/WeightOccurs.lean` (transfer of eigensystems between unitary inner forms differing at a real place).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 and the account of its sources, p. 480.
