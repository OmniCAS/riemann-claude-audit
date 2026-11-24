## Definition

Let \(E/F\) be a CM extension, \((V,h)\) a Hermitian space over \(E\) and \(L\subset V\) a Hermitian lattice ([[hermitian-lattices]]). For a finite place \(v\) of \(F\) write \(L_v=L\otimes_{\mathcal O_F}\mathcal O_{F_v}\). Two lattices \(L,M\) lie in the same **genus** if for every finite place \(v\) there is \(g_v\in U(V)(F_v)\) with \(g_vL_v=M_v\), and in the same **class** if there is \(g\in U(V)(F)\) with \(gL=M\). The **automorphism group** of \(L\) is \(\mathrm{Aut}(L)=\{g\in U(V)(F):gL=L\}\). The number of classes in the genus is the **class number** of \(L\). Lattices of one genus are integral, or unimodular, together. \(U(V)\) is a rational variety, so by weak approximation \(U(V)(F)\) is dense in each \(U(V)(F_v)\); since \(\operatorname{Stab}(L_v)\) is open, for each \(v\) the \(g_v\) of the definition can be taken to be a global isometry \(g\in U(V)(F)\) (depending on \(v\)). So two lattices lie in one genus if and only if at every localisation they differ by a global isometry.

Proposition. (a) Let \(K_L=\prod_v\operatorname{Stab}(L_v)\subset U(V)(\mathbb A_{F,f})\), an open compact subgroup. The map \(g\mapsto gL\), \((gL)_v=g_vL_v\), induces a bijection
\[
U(V)(F)\backslash U(V)(\mathbb A_{F,f})/K_L\ \xrightarrow{\ \sim\ }\ \{\text{classes in the genus of}\ L\},
\]
and \(U(V)(F)\cap gK_Lg^{-1}=\mathrm{Aut}(gL)\).

(b) If \(V\) is totally definite, \(\mathrm{Aut}(L)\) is finite and the genus of \(L\) has finitely many classes.

## Proof

(a): A lattice is determined by its localisations, \(L=V\cap\bigcap_vL_v\); conversely a family \((M_v)\) of local lattices equal to \(L_v\) for almost all \(v\) comes from a unique lattice. So \(gL\) is a lattice, and by definition it lies in the genus of \(L\). If \(M\) lies in the genus, choose \(g_v\) with \(g_vL_v=M_v\); for almost all \(v\), \(M_v=L_v\) and one may take \(g_v\in\operatorname{Stab}(L_v)\), so \(g=(g_v)\in U(V)(\mathbb A_{F,f})\) and \(gL=M\). Moreover \(gL=g'L\) if and only if \(g^{-1}g'\in K_L\), and \(gL\) and \(\gamma gL\) are in the same class; the equality of stabilisers is read off from the definitions.

(b): Multiplying \(h\) by a positive integer changes neither the unitary group nor automorphism groups, genera and classes, so we may assume \(L\) integral. When \(V\) is totally definite, \(\operatorname{Tr}_{E/\mathbb Q}h(x,x)\) is then a positive definite integral quadratic form on \(L\), and \(\mathrm{Aut}(L)\) preserves it and \(L\), so it is finite. Finiteness of the class number is Minkowski reduction: every lattice of the genus contains \(n\) linearly independent vectors whose Hermitian products are bounded, uniformly, at every embedding ([[successive-minima]]); there are only finitely many integral bounded Gram matrices, and the lattice lies between the sublattice spanned by these vectors and its dual, which leaves finitely many choices. ∎

## Example

\(E=\mathbb Q(i)\), \(L=\mathbb Z[i]^n\), \(h=\sum x_k\bar y_k\). The vectors with \(h(x,x)=1\) are exactly the \(4n\) vectors with one coordinate a unit \(\pm1,\pm i\) and the others \(0\); \(\mathrm{Aut}(L)\) permutes them, so \(\mathrm{Aut}(L)\) is the group of monomial matrices with non-zero entries in \(\{\pm1,\pm i\}\), of order \(4^nn!\).

For \(n\le4\) the genus of \(L\) has one class. Let \(M\) be in the genus and \(B=\operatorname{Re}h\). Since \(\operatorname{Re}h(x,iy)=\operatorname{Im}h(x,y)\), the \(\mathbb Z\)-dual of \(M\) for \(B\) is \(M^\sharp=M\), so \((M,B)\) is a positive definite unimodular \(\mathbb Z\)-lattice of rank \(2n\le8\); it is locally isometric to \(L\) at \(2\) and so contains vectors with \(B(x,x)\) odd. The only odd unimodular positive definite lattices of rank at most \(8\) are the \(\mathbb Z^{2n}\). Multiplication by \(i\) is an orthogonal map \(J\) of \(\mathbb Z^{2n}\) with \(J^2=-1\): a signed permutation matrix pairing the coordinates, and all such \(J\) are conjugate in \(\mathrm O(\mathbb Z^{2n})\). Since \(h(x,y)=B(x,y)+iB(x,Jy)\) is determined by \(B\) and \(J\), \(M\cong L\).

## Role in this problem

By (a), the class set of a totally definite unitary group is the set of classes in a genus of lattices, and the stabiliser of a class is the automorphism group of the lattice. A one-step operator of the route sums over the classes \(L_1,\dots,L_c\) of a genus with weights \(1/|\mathrm{Aut}(L_i)|\), with kernels given by theta functions of the lattice pairs \((L_i,L')\) ([[column-chain]], [[iterated-theta-lifts]]). For self-dual lattices the argument of (b) gives an explicit bound: every self-dual lattice has \(n\) linearly independent vectors whose Hermitian products are at most \(B=[E:\mathbb Q]\,n^2\,\mathrm{rd}_E^{\,2}\) at every embedding, and hence the number of classes is at most \(\bigl((1+2B)\,nB\bigr)^{[E:\mathbb Q]n^2}\); this count bounds the mass ([[siegel-mass-formula]]). The classes of a genus can be reached step by step through neighbouring lattices, which is the source of Hecke operators ([[automorphic-forms-definite-unitary]]).

## Sources

- Shimura 1964 (genera and classes of Hermitian lattices); O'Meara 1963 (genera, classes and finiteness of the class number for lattices of quadratic forms); Conway–Sloane 1999 (odd unimodular lattices of rank at most \(8\)).
- alpoge-lean-archive: `src/Formalism/HermitianLattices/StatementLat.lean` (`SameGenus`, `genus`, `IsomAct`, `GenusBasic`, `ClassSetFinite`); `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsBoundedBasis.lean` (`exists_bounded_basis`); `src/Development/AbelianVarietyTheory/Proofs/CuspFormEvaluations/ExistsFinsetSelfDualClassesHerm.lean` (`ClassCount.exists_finset_classes`: the bound on the number of classes).
