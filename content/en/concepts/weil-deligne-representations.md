## Definition

Let \(F\) be a \(p\)-adic field, that is a finite extension of \(\mathbb Q_p\), with ring of integers \(\mathcal O_F\), uniformiser \(\varpi\) and residue field \(k\) of order \(q\); let \(G_F=\operatorname{Gal}(\bar F/F)\). Restriction to the residue field gives a surjection \(G_F\to\operatorname{Gal}(\bar k/k)\cong\hat{\mathbb Z}\), whose kernel is the **inertia group** \(I_F\). It contains a normal pro-\(p\) subgroup \(P_F\), the **wild inertia group**; the quotient \(I_F/P_F\) is the tame inertia. For \(m\) prime to \(p\), \(\sigma\mapsto\sigma(\varpi^{1/m})/\varpi^{1/m}\) gives \(I_F\to\mu_m(\bar k)\), and in the limit an isomorphism
\[
t\colon I_F/P_F\xrightarrow{\ \sim\ }\varprojlim_{p\nmid m}\mu_m(\bar k)\cong\prod_{\ell\ne p}\mathbb Z_\ell(1).
\]
If \(\phi\in G_F\) lifts the arithmetic Frobenius \(x\mapsto x^q\), then \(t(\phi\sigma\phi^{-1})=t(\sigma)^q\). A representation trivial on \(P_F\) is **tame**; one trivial on \(I_F\) is **unramified**.

The **Weil group** \(W_F\) is the subgroup of \(G_F\) of elements acting on \(\bar k\) as an integral power of Frobenius, with the topology for which \(I_F\), with its profinite topology, is an open subgroup. Write \(\Phi=\phi^{-1}\) for a geometric Frobenius, \(v\colon W_F\to\mathbb Z\) with \(v(\Phi)=1\), and \(|w|=q^{-v(w)}\). Local class field theory gives an isomorphism \(\operatorname{Art}_F\colon F^\times\cong W_F^{\mathrm{ab}}\); with the normalisation sending uniformisers to geometric Frobenius elements, \(|\operatorname{Art}_F(x)|=|x|_F\).

Definition. A **Weil–Deligne representation** (WD representation) is a triple \((V,r,N)\): \(V\) a finite-dimensional space over \(\mathbb C\) or \(\bar{\mathbb Q}_\ell\), \(r\colon W_F\to\mathrm{GL}(V)\) trivial on an open subgroup of \(I_F\), and \(N\in\operatorname{End}(V)\) with
\[
r(w)\,N\,r(w)^{-1}=|w|\,N\qquad(w\in W_F).
\]
\(N\) maps the \(\lambda\)-eigenspace of \(r(\Phi)\) into the \(q^{-1}\lambda\)-eigenspace, so it is nilpotent; it is the **monodromy operator**. The representation is **Frobenius-semisimple** if \(r(\Phi)\) is diagonalisable; replacing \(r(\Phi)\) by the semisimple part of its Jordan decomposition and keeping \(N\) gives the **Frobenius semisimplification** \((V,r,N)^{F\text{-ss}}\). The **special representation** \(\mathrm{Sp}(n)\) is \(V=\mathbb C^n\) with \(r(w)e_i=|w|^ie_i\) and \(Ne_i=e_{i+1}\) (\(0\le i<n\), \(e_n=0\)). Every indecomposable Frobenius-semisimple WD representation is isomorphic to \(\rho\otimes\mathrm{Sp}(n)\) with \(\rho\) an irreducible representation of \(W_F\). An irreducible WD representation always has \(N=0\), since \(\ker N\) is a non-zero subrepresentation.

Theorem (Grothendieck's \(\ell\)-adic monodromy theorem). Let \(\ell\ne p\), let \(\rho\colon G_F\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) be continuous, and let \(t_\ell\colon I_F\to\mathbb Z_\ell\) be the \(\ell\)-component of \(t\) (for a fixed generator of \(\mathbb Z_\ell(1)\)). There are an open subgroup \(I'\) of \(I_F\) and a unique nilpotent matrix \(N\) with \(\rho(\sigma)=\exp\bigl(t_\ell(\sigma)N\bigr)\) for all \(\sigma\in I'\). Put
\[
r(\Phi^m\sigma)=\rho(\Phi^m\sigma)\exp\bigl(-t_\ell(\sigma)N\bigr)\qquad(m\in\mathbb Z,\ \sigma\in I_F).
\]
Then \((\bar{\mathbb Q}_\ell^{\,n},r,N)\) is a WD representation, written \(\mathrm{WD}(\rho)\); its isomorphism class does not depend on the choices of \(\Phi\) and \(t_\ell\).

## Proof

\(\rho(G_F)\) is compact, and by the Baire category theorem it lies in \(\mathrm{GL}_n(\mathcal O_L)\) for a finite extension \(L/\mathbb Q_\ell\). Take the open subgroup \(H=1+\ell^2M_n(\mathcal O_L)\); it is a pro-\(\ell\) group on which \(\log\) and \(\exp\) are mutually inverse. Put \(I'=\rho^{-1}(H)\cap I_F\), an open subgroup. The image of the pro-\(p\) group \(P_F\cap I'\) in the pro-\(\ell\) group \(H\) is trivial, so \(\rho|_{I'}\) factors through the maximal abelian pro-\(\ell\) quotient of \(I'\), that is through \(t_\ell(I')=\ell^a\mathbb Z_\ell\). Choose \(\sigma_0\in I'\) with \(t_\ell(\sigma_0)=\ell^a\) and put \(N=\ell^{-a}\log\rho(\sigma_0)\). The maps \(\sigma\mapsto\rho(\sigma)\) and \(\sigma\mapsto\exp(t_\ell(\sigma)N)\) are continuous homomorphisms on \(\ell^a\mathbb Z_\ell\) that agree on a generator, hence everywhere. From \(t_\ell(\phi\sigma\phi^{-1})=q\,t_\ell(\sigma)\) we get \(\rho(\phi)N\rho(\phi)^{-1}=qN\), so the set of eigenvalues of \(N\) is stable under multiplication by \(q\) and consists of \(0\) alone. Finally \(r\) is trivial on \(I'\), and \(r(w)Nr(w)^{-1}=|w|N\) follows directly from the same relation. Another choice of \(\Phi\) or \(t_\ell\) changes the WD representation by a conjugation. ∎

## Examples

The cyclotomic character. For \(\ell\ne p\) the \(\ell\)-adic cyclotomic character \(\chi_\ell\) is unramified and the geometric Frobenius acts on \(\mu_{\ell^\infty}\) by \(\zeta\mapsto\zeta^{q^{-1}}\), so \(\mathrm{WD}(\chi_\ell)\) is the character \(w\mapsto|w|\), with \(N=0\).

The Tate curve. Let \(E/F\) have split multiplicative reduction. The Tate uniformisation gives an exact sequence \(0\to\mathbb Q_\ell(1)\to V_\ell E\to\mathbb Q_\ell\to0\), and inertia acts in a suitable basis by \(\begin{pmatrix}1&t_\ell(\sigma)\\0&1\end{pmatrix}\). So \(N\ne0\): it maps the basis vector \(e_0\) of the quotient \(\mathbb Q_\ell\) (eigenvalue \(1\) of \(r(\Phi)\)) to the basis vector \(e_1\) of the subspace \(\mathbb Q_\ell(1)\) (eigenvalue \(|\Phi|=q^{-1}\)), that is \(\mathrm{WD}(V_\ell E)\cong\mathrm{Sp}(2)\). The dual \(H^1(E_{\bar F},\mathbb Q_\ell)\) is \(\mathrm{Sp}(2)\otimes|\cdot|^{-1}\); its \(\ker N\) is spanned by \(e_0^*\), on which \(\Phi\) acts by \(1\), and the local factor \(\det(1-\Phi q^{-s}\mid\ker N)^{-1}=(1-q^{-s})^{-1}\) is exactly the \(L\)-factor at a prime of split multiplicative reduction. Here \(N\) records the degeneration of the reduction, which the Frobenius eigenvalues alone do not see.

Tame representations. If \(r\) is tame and \(\sigma\) is a topological generator of the tame inertia, then \(r(\sigma)\) is conjugate to \(r(\sigma)^q\), so the multiset of eigenvalues of \(r(\sigma)\) is stable under \(z\mapsto z^q\). On a tame irreducible representation of dimension \(n\) these eigenvalues form exactly one orbit \(z,z^q,\dots,z^{q^{n-1}}\) of length \(n\), with \(z^{q^n-1}=1\).

## Role in this problem

The main line builds no Weil–Deligne representation and does not use the monodromy theorem. Its local conditions are stated as “a polynomial kills an element”: at split places the Hecke polynomial kills geometric Frobenius; for a pro-\(p\) Iwahori eigenvector the polynomial \(\prod_i(X-\iota\xi_i(x))\) kills the elements of the decomposition group whose inverse is the \(q^k\)-th power on the residue field; for a labelled form a polynomial built from the tame characters of the label kills every element of inertia ([[galois-reps-definite-unitary]], [[lift-settings]]). Above \(\ell\), the Frobenius of the Weil–Deligne representation is replaced by a linear Frobenius operator over a period ring ([[de-rham-crystalline-semistable]]). What the main line does use from this page is the tame part: the map \(t\), the relation \(t(\phi\sigma\phi^{-1})=t(\sigma)^q\), and the fact that the inertial eigenvalues of a tame representation form Frobenius orbits. A label is a polynomial over the residue field, and at the chosen places it gives exactly such a tame inertial action: an inertial element multiplies a \((q^f-1)\)-th root of a uniformiser by a root of unity, and inertia acts through the tame characters named by the roots of the label, which the \(q\)-th power permutes ([[conjugate-self-dual]]).

## Sources

- Grothendieck's monodromy theorem: Serre–Tate 1968 (appendix); Weil–Deligne representations and Frobenius semisimplification: Deligne 1973; Tate 1979 (Corvallis proceedings); normalisations and \(\mathrm{Sp}(n)\): Taylor–Yoshida 2007.
- Normalisation of local class field theory: Tate 1979.
- Lean (commit `72fead10`): `Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean` (`New.GaloisRep.Attached.local_global_of_eigencharacter`); `Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean` (`New.GaloisRep.IsTameExponent`, `New.GaloisRep.IsLabelledAt`, `New.GaloisRep.Attached.isLabelledAt`: tame inertia acts through the roots of the label); `Lib/PadicHodge/Crystalline/Basic.lean` (`New.Period.linearFrob`: the linear Frobenius that replaces the Weil–Deligne representation).
- Liu, *The Rhythm of Primes*, Appendix B.23, Theorem B.36 (b), (c), p. 480; §37.1, p. 361.
