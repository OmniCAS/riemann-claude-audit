## Definition

This page is about how Galois representations occur in the cohomology of algebraic varieties: Kuga–Sato varieties carry them, Hecke correspondences cut out the eigenpieces, and the Eichler–Shimura congruence relation links Frobenius with Hecke eigenvalues. It adds the holomorphic Lefschetz formula, which computes traces of correspondences by fixed points.

### Kuga–Sato varieties

Let \(N\ge5\), \(Y=Y_1(N)\) the modular curve and \(\pi\colon\mathcal E\to Y\) the universal elliptic curve. For \(k\ge2\), the \((k-2)\)-fold fibre product \(\mathcal E^{k-2}\) has a canonical smooth compactification \(W_k\) over the compactified curve \(X\), the **Kuga–Sato variety**, a smooth projective variety of dimension \(k-1\). The group \(\mu_2^{k-2}\rtimes S_{k-2}\) acts on \(W_k\); with \(\epsilon\) the character that is the identity on \(\mu_2\) and the sign on \(S_{k-2}\),
\[
\epsilon\,H^{k-1}_{\mathrm{et}}(W_{k,\bar{\mathbb Q}},\mathbb Q_\ell)\cong H^1_{\mathrm{par}}\bigl(X_{\bar{\mathbb Q}},\operatorname{Sym}^{k-2}R^1\pi_*\mathbb Q_\ell\bigr),
\]
the right side being parabolic cohomology, on which Hecke operators act. So the cohomology of a local system of non-trivial weight becomes a piece of the constant-coefficient cohomology of a smooth projective variety, to which the Weil conjectures apply. More generally, on a Shimura variety of PEL type (for instance a unitary Shimura variety, [[shimura-varieties]]), fibre powers of the universal abelian scheme \(A\to S\), with suitable projectors, realise the local systems of every algebraic weight ([[abelian-varieties]]).

### Hecke correspondences and eigenpieces

A **Hecke correspondence** is a pair of finite étale maps \(S\xleftarrow{\,s\,}S_g\xrightarrow{\,t\,}S\); it gives the operator \(T_g=s_*t^*\) on cohomology. The correspondence is defined over the base field, so \(T_g\) commutes with the Galois action. For a system of Hecke eigenvalues \(\theta\), the **eigenpiece** is the intersection of generalised eigenspaces
\[
H[\theta]=\bigcap_g\bigcup_{m\ge1}\ker\bigl(T_g-\theta(g)\bigr)^m
\]
is a Galois-stable subspace, and its semisimplification carries (several copies of) the Galois representation of the eigensystem.

### The Eichler–Shimura congruence relation

Theorem (Eichler–Shimura). Let \(p\nmid N\). On the reduction of \(X_0(N)\) modulo \(p\), as correspondences, \(T_p=F+F^{\mathrm t}\), where \(F\) is the Frobenius and \(F^{\mathrm t}\) its transpose (the Verschiebung); for \(X_1(N)\) the diamond operator \(\langle p\rangle\) multiplies \(F^{\mathrm t}\). Hence on the eigenpiece of a weight-\(2\) newform \(f\), the geometric Frobenius \(\operatorname{Frob}_p\) satisfies \(X^2-a_pX+\psi(p)p=0\). The generalisation to higher-dimensional Shimura varieties is the congruence relation: at primes of good reduction, Frobenius is killed by the Hecke polynomial; this was proved by Faltings–Chai in the Siegel case and by Bültel–Wedhorn and Koskivirta in some unitary cases.

### The holomorphic Lefschetz formula

Theorem (Atiyah–Bott). Let \(X\) be a compact complex manifold and \(f\colon X\to X\) holomorphic with all fixed points \(x\) non-degenerate (\(\det(1-df_x)\ne0\), \(df_x\) acting on the holomorphic tangent space). Then
\[
\sum_q(-1)^q\operatorname{tr}\bigl(f^*\mid H^q(X,\mathcal O_X)\bigr)=\sum_{f(x)=x}\frac1{\det(1-df_x)} .
\]
With coefficients in a holomorphic vector bundle \(E\) and a lift \(\varphi\colon f^*E\to E\), each term on the right is multiplied by \(\operatorname{tr}\varphi_x\).

## Examples

The holomorphic Lefschetz formula. \(X=\mathbb P^1\), \(f(z)=\lambda z\), \(\lambda\ne0,1\). The fixed points are \(0\) and \(\infty\); at \(0\), \(df=\lambda\); at \(\infty\), in the coordinate \(w=1/z\), \(df=\lambda^{-1}\). The right side is
\[
\frac1{1-\lambda}+\frac1{1-\lambda^{-1}}=\frac1{1-\lambda}-\frac{\lambda}{1-\lambda}=1,
\]
and the left side is \(\operatorname{tr}(f^*\mid H^0(\mathcal O))=1\), since \(H^1(\mathbb P^1,\mathcal O)=0\).

An example of weight \(4\). \(S_4(\Gamma_0(5))\) is one-dimensional, spanned by \(f=\eta(\tau)^4\eta(5\tau)^4=q-4q^2+2q^3+8q^4-5q^5-8q^6+6q^7+\cdots\). \(\rho_f\) occurs in the \(\epsilon\)-part of \(H^3\) of the three-dimensional Kuga–Sato variety over \(X_1(5)\); at \(p=2\) the characteristic polynomial of the geometric Frobenius \(\operatorname{Frob}_2\) on this piece is \(X^2+4X+8\), whose determinant \(8=2^3\) is the \(p^{k-1}\) of weight \(4\), and \(|a_2|=4\le2\cdot2^{3/2}\approx5.66\). An example of weight \(2\) (the elliptic curve of conductor \(11\)) is on [[galois-reps-automorphic]].

## Role in this problem

The construction of the Galois representations of eigenforms on definite unitary groups in the main line uses exactly the mechanism of this page ([[galois-reps-definite-unitary]], [[shimura-in-lib]]): an integral model of Kuga–Sato type on fibre powers of a family of PEL abelian schemes of signature \((1,n-1)\), with level covers; Hecke elements placed in the group ring and acting by correspondences; and the congruence relation at good split places, which the Eichler–Shimura argument turns into a relation between Frobenius and Hecke operators on \(\ell\)-adic cohomology, with smooth proper reduction making inertia act trivially ([[congruence-relation]]). The representation is a quotient of the total cohomology cut out by a system of Hecke eigenvalues, not an isotypic part; neither its dimension nor semisimplicity is stated, only good reduction, annihilation by the Hecke polynomial and the occurrence of given Hodge–Tate weights. A fixed point formula in Hodge cohomology (half of the Woods Hole formula) is used to compute traces of correspondences ([[woods-hole-fixed-point]]).

## Sources

- Kuga–Sato varieties and Galois representations of modular forms of higher weight: Deligne 1969 (Bourbaki report, Thm 4.9); Scholl 1990 (Invent. Math., motives of Kuga–Sato varieties).
- The Eichler–Shimura relation: Shimura 1971; Diamond–Shurman 2005. Generalisations of the congruence relation: Faltings–Chai 1990; Wedhorn 2000; Bültel–Wedhorn 2006; Koskivirta 2014; Harris–Taylor 2001 (ch. III, VII).
- The holomorphic Lefschetz formula: Atiyah–Bott 1967, 1968 (Ann. of Math.).
- Lean (commit `72fead10`): `Lib/Shimura/IntegralModel/TowerExistence.lean` (`New.Variety.exists_model`: an integral model of Kuga–Sato type for signature \((1,n-1)\), with level covers and the congruence relation); `Lib/Shimura/Eigenspace.lean` (`New.Variety.Model.exists_galois_rep`: the Galois representation cut out by a system of Hecke eigenvalues); `Lib/Shimura/CongruenceRelation/EichlerShimura.lean` (`New.Variety.ellAdicCohom.congruence_relation`); `Lib/Shimura/HeckeTower/HeckeData.lean` (Hecke elements in group rings and counts of fixed points); `Lib/Cohomology/WoodsHole.lean` (`New.Variety.ellAdicCohom.woods_hole`).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 and the account of its sources, p. 480.
