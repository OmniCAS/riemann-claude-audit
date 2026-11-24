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

Dimensions in the route. For \(1\le j\le m\) the seesaw space \(W_j\) has signature \((k+j-1,\,m-j)\) at every real place, so its Shimura variety has dimension \(f(k+j-1)(m-j)\), and for \(j<m\) it is not compact. For the smallest rank vector \(k=6\), \(m=2\) this is \(6f\) at level \(1\); at the sizes of the route, \(k\approx x^{9/2}\), \(m\approx x^{1/2}\) and \(f=2n\approx2x^{2+8\varepsilon}\), the dimension at level \(1\) is about \(x^7\).

## Role in this problem

The lattices of forms on the archimedean side, the intermediate lattices \(M_j\) and the target lattice of the chain, are lattices of integral automorphic forms on unitary Shimura varieties of deep level, made Hermitian by the Petersson metric. Their slopes are bounded through arithmetic intersection theory on integral models ([[arithmetic-hilbert-samuel]], [[cusp-form-covolume-bound]]): the effective Hilbert–Samuel inequality on good deep covers, and the mean volume slopes on a tower of integral models indexed by a prime cut-off. The unitary spaces of the route are indefinite at every real place and have rank at least \(3\), so their Shimura varieties are not compact, and toroidal compactifications and seminegativity are among the named covolume inputs; how the code builds its integral toroidal models has not been traced. The theta kernels of the chain are evaluated at CM points of such varieties ([[cm-point-theta-kernels]]).

## Sources

- Deligne 1971, 1979 (Shimura data and canonical models); Landherr 1936 and Serre 1973 (Hermitian and quadratic forms over number fields, the Hasse–Minkowski theorem); Milne 2005 (an introduction to Shimura varieties); Baily–Borel 1966; Kottwitz 1992 (PEL-type varieties and their integral models); Harris–Taylor 2001 (unitary Shimura varieties); Ash–Mumford–Rapoport–Tai 1975; Mumford 1977 (extension of automorphic bundles); Faltings–Chai 1990; Lan 2013.
- paper-adriazola-route §4.6 (the tower of integral models indexed by the cut-off, good deep covers); paper-jaswal-zenodo §4.6 (integral toroidal models at deep level), §6 (the covolume inputs, among them toroidal compactifications and seminegativity).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/DataSpaces.lean` (`Spaces`, the fields `W_sigval` and `baseSpace_signature_eq`: the signature at every embedding); `Formalism/LocalRingCardinality/Params.lean` (`sigW`, `sigY0`); `Development/AbelianVarietyTheory/BlockTheory/CMModuli/HostConjugateIdeal.lean` (`Datum`, with one signature \((p,q)\) for all embeddings of the CM type).
