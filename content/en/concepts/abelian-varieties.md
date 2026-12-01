## Content

An **abelian variety** over a field \(k\) is a connected smooth proper group variety; it is commutative and projective. Over \(\mathbb C\) it is a complex torus \(\mathbb C^g/\Lambda\) admitting a **Riemann form**, a positive definite Hermitian form \(H\) with \(\operatorname{Im}H(\Lambda,\Lambda)\subset\mathbb Z\); the choice of one is a polarisation, principal when \(\operatorname{Im}H\) is unimodular on \(\Lambda\). For \(n\) invertible in \(k\) the \(n\)-torsion is \(A[n](\bar k)\cong(\mathbb Z/n)^{2g}\), and the Tate module \(T_\ell A=\varprojlim A[\ell^m]\cong\mathbb Z_\ell^{2g}\) carries the action of the Galois group. Elliptic curves are the case \(g=1\) ([[elliptic-curves]]).

### Abelian schemes

An **abelian scheme** \(A\to S\) is a smooth proper group scheme with geometrically connected fibres. Its cotangent sheaf along the zero section \(\omega_{A/S}\) is locally free of rank \(g\); \(\det\omega_{A/S}\) is the **Hodge bundle**. The relative de Rham cohomology \(H^1_{\mathrm{dR}}(A/S)\) is locally free of rank \(2g\), commutes with base change, and has the Hodge filtration
\[
0\to\omega_{A/S}\to H^1_{\mathrm{dR}}(A/S)\to\operatorname{Lie}(A^\vee/S)\to0 .
\]

### Complex multiplication

Let \(E\) be a CM field of degree \(2g\) and \(\Phi\) a CM type, a set of \(g\) embeddings \(E\to\mathbb C\) containing one from each complex-conjugate pair. For a fractional ideal \(\mathfrak a\), \(\mathbb C^g/\Phi(\mathfrak a)\) is an abelian variety with \(\mathcal O_E\) acting through \(\Phi\). By the theory of Shimura and Taniyama, an abelian variety with complex multiplication by \(\mathcal O_E\) is defined over a number field, has potentially good reduction everywhere, and the Galois group acts on its torsion through an algebraic Hecke character of the reflex field; for \(g=1\) this is the main theorem of complex multiplication ([[main-theorem-cm]], [[cm-hecke-characters]]).

### Deformations

Let \(S_0\subset S\) be a closed immersion defined by an ideal with nilpotent divided powers, for instance \(\operatorname{Spec}W_n(k)\subset\operatorname{Spec}W_{n+1}(k)\) for \(p\ge3\). By the theorem of Grothendieck and Messing, lifting an abelian scheme \(A_0/S_0\) to \(S\) is equivalent to lifting the Hodge filtration \(\omega_{A_0}\) to a direct summand of the value \(\mathbb D(A_0)_S\) of its Dieudonné crystal on \(S\). By the theorem of Serre and Tate, deforming \(A_0\) is equivalent to deforming its \(p\)-divisible group.

### Crystalline comparison

If \(A\) has good reduction \(A_0\) over the ring of integers of a \(p\)-adic field with residue field \(k\), the representation \(V_pA\) is crystalline, and \(D_{\mathrm{cris}}\) of \(H^1_{\text{ét}}(A_{\bar K},\mathbb Q_p)\) is \(H^1_{\mathrm{cris}}(A_0/W(k))[1/p]\), with its Frobenius, and with the Hodge filtration after extending scalars to the field. Integrally, the Hodge–Tate maps of the \(p\)-divisible group give a sequence \(0\to\operatorname{Lie}(A)\otimes\mathcal O_{\mathbb C_p}(1)\to T_pA\otimes\mathcal O_{\mathbb C_p}\to\omega_{A^\vee}\otimes\mathcal O_{\mathbb C_p}\to0\) that is exact up to modules killed by \(p^{1/(p-1)}\).

## Example

The curve \(y^2=x^3-x\) has complex multiplication by \(\mathbb Z[i]\) through \([i](x,y)=(-x,iy)\). Its de Rham cohomology has the basis \(\omega=dx/y\), \(\eta=x\,dx/y\), and
\[
[i]^*\omega=\frac{d(-x)}{iy}=i\,\omega,\qquad [i]^*\eta=\frac{(-x)\,d(-x)}{iy}=-i\,\eta .
\]
So \(H^1_{\mathrm{dR}}\) splits into the two eigenlines of \(\mathbb Z[i]\), and the Hodge filtration \(\omega_E=\mathbb C\omega\) is the line on which \(i\) acts by the identity embedding: the CM type is visible on the Hodge filtration, and \(\eta\) maps onto \(\operatorname{Lie}(E^\vee)=H^1(E,\mathcal O)\). The real period of \(\omega\) is \(2\int_1^\infty dx/\sqrt{x^3-x}=\Gamma(\frac14)^2/\sqrt{2\pi}=5.2441\), in accordance with the Chowla–Selberg formula ([[chowla-selberg-formula]]). The curve has good reduction away from \(2\); at the primes \(p\equiv3\pmod4\), which are inert in \(\mathbb Q(i)\), the reduction is supersingular ([[complex-multiplication]]).

## Role in this problem

The main line uses abelian varieties in the geometric part of the construction of the Galois representations of eigenforms on definite unitary groups ([[shimura-in-lib]], [[galois-reps-definite-unitary]]): abelian varieties of PEL type with an action of \(\mathcal O_E\) and signature \((1,n-1)\), their complex uniformisation (the Appell–Humbert theorem and theta functions), good reduction along valuation rings of \(\mathbb C\) (after Serre–Tate in the CM case), finite flatness of quasi-finite surjective homomorphisms of abelian schemes, and a family of abelian schemes over the closure of the theta-null points. No moduli functor is represented; Mumford's theta-null embedding takes its place, and the integral model of Kuga–Sato type is built on this family ([[kuga-sato-varieties]], [[shimura-varieties]]). Of deformation theory only a bound for a tangent space is used ([[lit-grothendieck-deformation]]). The crystalline comparison above occurs in the form of the \(p\)-adic comparison theorems for proper smooth varieties ([[padic-comparison-in-lib]]); the integral Hodge–Tate sequence is not used.

## Sources

- Mumford 1970 (abelian varieties, Riemann forms, torsion points); Milne 1986 (abelian varieties); Shimura–Taniyama 1961, Shimura 1998 (complex multiplication of abelian varieties); Serre–Tate 1968 (good reduction); Grothendieck 1974, Messing 1972 (deformations of \(p\)-divisible groups and crystals); Katz 1981 (the Serre–Tate theorem); Fontaine–Messing 1987, Faltings 1989 (crystalline comparison); Fargues (the integral Hodge–Tate sequence); Bosch–Lütkebohmert–Raynaud 1990 (Néron models).
- Lean (commit `72fead10`): `Lib/Shimura/IntegralModel/TowerExistence.lean` (`New.Variety.exists_model`: an integral model of Kuga–Sato type for signature \((1,n-1)\), with level covers and the congruence relation); `Lib/Shimura/Eigenspace.lean` (`New.Variety.Model.exists_galois_rep`: the Galois representation cut out by a system of Hecke eigenvalues); `Lib/Shimura/CongruenceRelation/EichlerShimura.lean` (`New.Variety.ellAdicCohom.congruence_relation`); `Lib/Shimura/Uniformisation/AppellHumbert.lean` (the Appell–Humbert theorem); `Lib/Shimura/GoodReduction/MultiplicativeNorm.lean` (good reduction of PEL abelian varieties); `Lib/Shimura/AbelianScheme/IsogenyFlatness.lean` (finite flatness).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 and the account of its sources, p. 480.
- Numerical values: direct computation.
