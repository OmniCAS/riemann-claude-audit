## Statement

The coefficients of the theta lifts lie a priori in a large number field: to evaluate at CM points and to mark cosets by level structures one has to enlarge the coefficient field until it contains the relevant CM values and roots of unity. The lattices of the accounting, however, are defined over the coefficient field \(\mathbb L\) ([[seven-inequalities]]). This page treats two purely algebraic matters: how integral forms descend from the large field to the small one, and how local lattices chosen separately at each prime are glued into one global lattice. Both have complete proofs.

### The formal statement

In the route the descent statement reads as follows. Let \(\ell\) be a prime, \(C\) a cover of the tower of level prime to \(\ell\) whose coefficient field \(K\) is unramified at the set \(S\) of prime ideals above \(\ell\), and \(k\) the base coefficient field. Then every form \(\varphi\) on the cover that is integral at \(S\) and invariant under the base level \(K_f\) can be written as
\[
\varphi=\sum_{a}x_a\,\psi_a ,
\]
where \(x_a\in K\) is integral at \(S\) and \(\psi_a\) is a form on the base, integral at the prime ideals below \(S\). This is a theorem of the formal statements; its proof has not been compared line by line with the argument below.

### The algebraic core

Theorem 1 (integral descent). Let \(k\subset K\) be number fields, \(\ell\) a prime, \(R\) the localisation of the ring of integers of \(k\) at all prime ideals above \(\ell\) (denominators prime to \(\ell\)), and \(R_K\) the integral closure of \(R\) in \(K\). Let \(X\) be a set with an action of a group \(\Gamma\), and \(V\subset k^X\) a \(\Gamma\)-stable \(k\)-subspace. Then every \(\varphi\in V\otimes_kK\subset K^X\) with \(\varphi(\gamma x)=\varphi(x)\) and all values in \(R_K\) can be written as
\[
\varphi=\sum_{a=1}^dx_a\psi_a,\qquad x_a\in R_K,\quad \psi_a\in V,\quad \psi_a(X)\subset R,\quad \psi_a\circ\gamma=\psi_a ,
\]
where \(d=[K:k]\) and \(x_1,\dots,x_d\) is an \(R\)-basis of \(R_K\), independent of \(\varphi\).

Corollary (Galois descent). If \(K/k\) is Galois and \(\varphi\) is invariant under the action of the Galois group on values, then \(\varphi\in V\) and \(\varphi(X)\subset R\).

Lemma 2 (gluing local lattices). Let \(\mathcal O\) be a Dedekind domain with fraction field \(k\), \(V\) a finite-dimensional \(k\)-vector space and \(L_0\subset V\) a lattice. For every maximal ideal \(\mathfrak p\) of \(\mathcal O\) let an \(\mathcal O_{\mathfrak p}\)-lattice \(L_{\mathfrak p}\) in \(V\) be given, with \(L_{\mathfrak p}=(L_0)_{\mathfrak p}\) for all but finitely many \(\mathfrak p\). Then
\[
L=\{v\in V:\ v\in L_{\mathfrak p}\ \text{for all}\ \mathfrak p\}
\]
is a lattice in \(V\), and for every \(\mathfrak p\) its localisation at \(\mathfrak p\) is exactly \(L_{\mathfrak p}\).

## Proof

Theorem 1. \(R\) is a Dedekind domain with finitely many maximal ideals, hence a principal ideal domain; \(R_K\) is a finitely generated torsion-free \(R\)-module, hence free of rank \(d\). Take a basis \(x_1,\dots,x_d\); it is also a \(k\)-basis of \(K\). For each \(x\in X\) write \(\varphi(x)\in R_K\) uniquely as \(\sum_a\psi_a(x)x_a\) with \(\psi_a(x)\in R\). Uniqueness and \(\varphi(\gamma x)=\varphi(x)\) give \(\psi_a(\gamma x)=\psi_a(x)\). It remains to see that \(\psi_a\in V\): write \(\varphi=\sum_bv_b\otimes y_b\) (\(v_b\in V\), \(y_b\in K\)) and \(y_b=\sum_ac_{ba}x_a\) (\(c_{ba}\in k\)); then \(\varphi=\sum_a\bigl(\sum_bc_{ba}v_b\bigr)x_a\), and by uniqueness of the coefficients \(\psi_a=\sum_bc_{ba}v_b\in V\). ∎

Corollary. With \(\sigma\in\operatorname{Gal}(K/k)\) acting on values, \(\varphi^\sigma=\varphi\) means that every value \(\varphi(x)\) lies in the fixed field of the Galois group, that is in \(k\); it also lies in \(R_K\), and \(R_K\cap k=R\) since \(R\) is integrally closed, so \(\varphi(X)\subset R\). Now take a \(k\)-basis \(x_1=1,x_2,\dots,x_d\) of \(K\) containing \(1\). The last step of the proof of Theorem 1 uses only a \(k\)-basis and gives \(\varphi=\sum_a\psi_ax_a\) with \(\psi_a\in V\); since the values of \(\varphi\) lie in \(k\), uniqueness of coordinates gives \(\psi_a=0\) for \(a\ge2\), so \(\varphi=\psi_1\in V\). ∎

Lemma 2. Choose a non-zero \(d\in\mathcal O\) with \(dL_0\subset L_{\mathfrak p}\subset d^{-1}L_0\) for all \(\mathfrak p\) (only finitely many \(\mathfrak p\) need attention; take the product of the denominators needed there). Then \(dL_0\subset L\subset d^{-1}L_0\), so \(L\) is a lattice. At the \(\mathfrak p\) not dividing \(d\) both localisations equal \((L_0)_{\mathfrak p}\), so \(L_{\mathfrak p}=(L_0)_{\mathfrak p}\). By the Chinese remainder theorem
\[
d^{-1}L_0/dL_0\cong\bigoplus_{\mathfrak p\mid d}\bigl(d^{-1}L_0/dL_0\bigr)_{\mathfrak p},
\]
and \(L/dL_0\) is the submodule made of the components \(L_{\mathfrak p}/(dL_0)_{\mathfrak p}\); so at each \(\mathfrak p\mid d\) the localisation of \(L\) is exactly \(L_{\mathfrak p}\). ∎

## Examples

The choice of basis matters. Take \(k=\mathbb Q\), \(K=\mathbb Q(\sqrt5)\) and \(\ell=2\) (\(2\) is inert in \(K\), hence unramified). An \(R\)-basis of \(R_K\) is \(\{1,\omega\}\) with \(\omega=\tfrac{1+\sqrt5}2\). Let \(\varphi\) take the value \(\omega\) at a point: in the basis \(\{1,\omega\}\) its coordinates are \((0,1)\), both integral. In the other \(\mathbb Q\)-basis \(\{1,\sqrt5\}\) of \(K\) they are \((\tfrac12,\tfrac12)\), not integral at \(2\). So the \(x_a\) of Theorem 1 must be a basis of the integral closure, not merely of the field; the index of \(\mathbb Z[\sqrt5]\) in \(\mathcal O_K\) is exactly \(2\).

Gluing local lattices. In \(\mathbb Q^2\) take \(L_2=\tfrac12\mathbb Z_2\oplus\mathbb Z_2\), \(L_3=\mathbb Z_3\oplus\tfrac13\mathbb Z_3\) and \(L_p=\mathbb Z_p^2\) otherwise. Lemma 2 gives \(L=\tfrac12\mathbb Z\oplus\tfrac13\mathbb Z\), of covolume \(\tfrac16\): the choices at the two primes do not interfere, and they contribute \(\log2\) and \(\log3\) to the Arakelov degree ([[arakelov-degree]]).

## Role in this problem

The lattices and pairings of the records must be defined over \(\mathbb L\) for their slopes to make sense; Theorem 1 descends the integrality proved on the large cover ([[cm-point-theta-kernels]]) to \(\mathbb L\), and the descent does not change integrality. Lemma 2 is why "the places are independent" in the accounting: the divisibility holds at different places in different bases, the lattice can be enlarged at each place separately and then glued, and the increments of the slope add over the places (Lemma 1 of [[seven-inequalities]]). The target lattice \(R\) is glued from its local images in exactly this way.

### Gluing integral structures across Hecke characters

The idea of gluing integral structures across Hecke characters to obtain a "gcd", that is, an extra averaging (see the sources), corresponds in the formal statements to this: the lattices of the chain at different intermediate twisting characters live a priori in different spaces, the compatibility of the Bessel periods under a change of the intermediate twists places them in one rational space, and there they are glued by Lemma 2. Two conditions govern how lattice elements enter the common space: one asks that the twist at the place \(w\) be that of the matrix form, that lattice elements be integral combinations of generators of a lattice \(\widetilde M\), and that the matrix pairing have the period as its embedded value; the other asks that an integral combination of generators of \(\widetilde M\) lying in the common space be in the integral span of the intersection of \(\widetilde M\) with that space. Whether these two conditions are discharged on the final route has not been determined {{status:unverified}}; a related tie (the period of the divisibility side equals the column pairing) has been traced to a proof from the construction ([[bessel-identity]]). Relating this gluing to the near-orthogonality of the column spaces ([[near-orthogonality-theorem-s]]) is an interpretation.

## Sources

- paper-adriazola-route §4.7 (integral forms on a cover of the tower descend to the base, by Galois descent of coefficients and orthonormal integral bases of unramified extensions).
- paper-rubinstein-zeta Part II §6.8 (gluing over \(\mathbb Q\), with the example \(\tfrac12\mathbb Z\oplus\tfrac13\mathbb Z\)), §III.6 (gluing over a number field, Lemma L2(i); whether the conditions Tied, CutUp and the field l1b are discharged on the final route was not determined), §III.7 (a descent lemma for integral forms).
- alpoge-remark page 4, items 15 and 16 of the timeline (gluing an integral structure across Hecke characters; near-orthogonality of the columns of the integral structure).
- O'Meara 1963 (the local–global correspondence for lattices over Dedekind domains); Neukirch 1999 (localisation and integral closure of Dedekind domains).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/IntegralSeries.lean` (`DescIntAt`, `SerInt`); `Development/AbelianVarietyTheory/BlockTheory/NonGaloisCusps/TwistSeries.lean` (the tower-cover form of `DescIntAt`); `Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/UnramifiedDescentIntegralFormsTowerCover.lean` (`descIntAt_of_laws`); `Formalism/QuotientMetricDivisors/LatticeGlueUnique.lean` (`glueLat`) and `Formalism/QuotientMetricDivisors/FinalW.lean` (`latticeGlue`); `Formalism/LocalToGlobal/GroupLattices/ServJointF.lean` (`ColBrF`, `ColBrF.Tied`, `val2AllAtRF`); `Formalism/LocalToGlobal/GroupLattices/JointServices.lean` (`CutUp`).
- Numerics: the examples are computed directly.
