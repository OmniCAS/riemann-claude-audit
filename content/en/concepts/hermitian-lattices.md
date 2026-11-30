## Definition

Let \(E/F\) be a CM extension with complex conjugation \(c\) ([[cm-fields]]), \(V\) an \(n\)-dimensional \(E\)-vector space and \(h\colon V\times V\to E\) a non-degenerate Hermitian form: \(E\)-linear in the first variable, with \(h(y,x)=c(h(x,y))\) ([[hermitian-spaces]]). A **Hermitian lattice** in \(V\) is a finitely generated \(\mathcal O_E\)-submodule \(L\) spanning \(V\). Its **dual** is
\[
L^\sharp=\{x\in V:\ h(x,L)\subset\mathcal O_E\}.
\]
\(L\) is **integral** if \(h(L,L)\subset\mathcal O_E\), that is \(L\subset L^\sharp\), and **unimodular** (or self-dual) if \(L=L^\sharp\). These conditions are local: replacing \(L\) by its localisation at each prime \(\mathfrak p\), the definitions carry over, and \(L\) is unimodular if and only if it is unimodular at every \(\mathfrak p\). Lattices that are locally isometric at every \(\mathfrak p\) form a **genus** ([[genus-and-class]]). With the trace form \(\operatorname{Tr}_{E/\mathbb Q}h\) instead, the dual becomes \(\mathfrak D_E^{-1}L^\sharp\), with an extra inverse different ([[discriminant-different]]).

Suppose \(h\) is totally positive definite: \(\sigma(h(x,x))>0\) for every embedding \(\sigma\colon E\to\mathbb C\) and every \(x\neq0\). Then \(h_\sigma(x\otimes a,y\otimes b)=a\bar b\,\sigma(h(x,y))\) is a positive definite Hermitian form on \(V\otimes_{E,\sigma}\mathbb C\), with \(\|x\|_\sigma^2=\sigma(h(x,x))\). So \(\overline L=(L,(\|\cdot\|_\sigma)_\sigma)\) is a Hermitian vector bundle over \(\mathcal O_E\), with an Arakelov degree and slopes ([[arakelov-degree]], [[bost-slope-inequality]]).

Proposition. Let \(h\) be totally positive definite and \(L\) a Hermitian lattice of rank \(n\).

(a) \(\widehat{\deg}\,\overline L=-\tfrac12\log[L^\sharp:L]\), where \([L^\sharp:L]=\#\bigl(L^\sharp/(L\cap L^\sharp)\bigr)/\#\bigl(L/(L\cap L^\sharp)\bigr)\) is the generalised index. If \(L\) has a basis \(e_1,\dots,e_n\) with Gram matrix \(H=(h(e_i,e_j))\), then \([L^\sharp:L]=|N_{E/\mathbb Q}(\det H)|\).

(b) If \(L\) is integral, every non-zero \(\mathcal O_E\)-submodule of \(L\) has degree \(\le0\), so \(\widehat\mu_{\max}(\overline L)\le0\).

(c) If \(L\) is unimodular, then \(\widehat{\deg}\,\overline L=0\) and \(\overline L\) is a semistable Hermitian vector bundle of slope \(0\).

## Proof

(a): Suppose first that \(L\) is free. By definition \(\widehat{\deg}\,\overline L=-\sum_\sigma\log\|e_1\wedge\dots\wedge e_n\|_\sigma=-\tfrac12\sum_\sigma\log\det\sigma(H)=-\tfrac12\log|N_{E/\mathbb Q}(\det H)|\). The basis dual to the \(e_i\) under \(h\) is a basis of \(L^\sharp\), and the change of coordinates from \(L^\sharp\) to \(L\) is given by the transpose of \(H\), so \([L^\sharp:L]=|N_{E/\mathbb Q}(\det H)|\). In general, take an \(E\)-basis \(s_i\) inside \(L\) and \(S=\bigoplus\mathcal O_Es_i\subset L\). Duality reverses inclusions and preserves indices, \([S^\sharp:L^\sharp]=[L:S]\), so \([L^\sharp:L]=[S^\sharp:S]/[L:S]^2\). On the other hand \(\widehat{\deg}\,\overline L=\log[L:S]-\tfrac12\log[S^\sharp:S]\), and the two agree.

(b): Let \(M\subset L\) be a non-zero submodule. On the subspace \(M_E\) it spans, \(h\) is still totally positive definite, and \(h(M,M)\subset\mathcal O_E\), so \(M\) lies in its dual inside \(M_E\). By (a), \(\widehat{\deg}\,\overline M=-\tfrac12\log[M^\sharp:M]\le0\).

(c): By (a), \(\widehat{\deg}\,\overline L=0\); by (b), \(\widehat\mu_{\max}(\overline L)\le0=\widehat\mu(\overline L)\). ∎

## Example

\(E=\mathbb Q(i)\), \(V=E^2\), \(h(x,y)=x_1\bar y_1+x_2\bar y_2\). The standard lattice \(L=\mathbb Z[i]^2\) is unimodular, of degree \(0\). Let
\[
L'=\{(a,b)\in\mathbb Z[i]^2:\ a\equiv b\pmod{1+i}\},
\]
of index \(2\) in \(L\), with basis \((1,1)\), \((0,1+i)\) and Gram matrix \(H=\begin{pmatrix}2&1-i\\1+i&2\end{pmatrix}\); \(\det H=4-2=2\) and \(N_{E/\mathbb Q}(2)=4\). So \([L'^\sharp:L']=4\), \(\widehat{\deg}\,\overline{L'}=-\log2\), and the normalised slope is \(\widehat\mu(\overline{L'})=-\tfrac{\log2}{2\cdot2}\approx-0.1733\). In fact \(h(L',L')\subset(1+i)\) and \(L'^\sharp=(1+i)^{-1}L'\). Viewing \(\mathbb C^2\) as \(\mathbb R^4\), \(L\) becomes \(\mathbb Z^4\), and \(a\equiv b\pmod{1+i}\) exactly when the four real coordinates have even sum: \(L'\) is the lattice \(D_4\), with \(24\) shortest vectors of length \(\sqrt2\) and covolume \(2\); its slope as a Euclidean lattice is \(-\tfrac14\log2\), the same as \(\widehat\mu\) above. The agreement is not a general fact. Let \(M\) be a Hermitian lattice of rank \(r\) over \(E\), and \(n_E=[E:\mathbb Q]\). By (e) of [[arakelov-degree]], the restriction of scalars \(\pi_*\overline M\) has degree \(\widehat{\deg}\,\overline M-\tfrac r2\log|d_E|\). The squared norm of \(\pi_*\overline M\) is \(\sum_\sigma\|x\|_\sigma^2\), which counts each complex place twice, so the realisation that takes each complex place once is \(\pi_*\overline M\) scaled by \(1/\sqrt2\): the covolume of this Euclidean lattice of rank \(rn_E\) is multiplied by \(2^{-rn_E/2}\), and its degree grows by \(\tfrac{rn_E}2\log2\). Dividing by \(rn_E\), its slope is \(\widehat\mu(\overline M)-\frac{\log|d_E|}{2n_E}+\tfrac12\log2\). For \(E=\mathbb Q(i)\), \(|d_E|=4=2^{n_E}\) and the last two terms cancel. \(L'\) is integral, as in (b): a rank-one submodule \(\mathbb Z[i]x\) has \(h(x,x)\in2\mathbb Z\), degree at most \(-\tfrac12\log4=-\log2\) and slope at most \(-\tfrac12\log2\), which is less than \(\widehat\mu(\overline{L'})\); so \(\overline{L'}\) is semistable.

## Role in this problem

The Hermitian spaces of the main line are all over \(E/E^+\). Each is given by a Hermitian matrix \(J\) and a "point" \(x\in\mathrm{GL}_n(\mathbb A_E)\) with \(x^{\mathsf H}Jx=1\) at the finite places; so the lattice \(E^n\cap x_f\hat{\mathcal O}_E^n\) is locally isometric at every finite place to the standard lattice \(\mathcal O_E^n\) (with the form \(\sum_iz_i\bar w_i\)), is unimodular, and lies in the genus of the standard lattice. \(X_j\), \(Y_j\), \(W_j\), \(V_j\) are all such spaces; \(Y_0\) is \(X_0\) plus \(\varrho\) hyperbolic planes and a line of norm \(-N\), and its lattice is still unimodular at the finite places ([[spaces-x-y-w-v]]). Algebraic modular forms are functions on the finitely many classes of lattices in this genus ([[algebraic-modular-forms]], [[genus-and-class]]). Forms of Proposition (b) occur twice: in a definite space the Hermitian norm of a non-zero vector of an integral lattice is a totally positive non-zero algebraic integer, so the first minimum is \(1\), which gives \(n\) linearly independent short vectors of the lattice, a basis of \(E^n\), not necessarily of the lattice ([[successive-minima]], [[short-forms-span]]); in the estimate of the remaining terms of Theorem B, the Euclidean lattice formed by tuples of vectors of the lattice of a class has integral inner products and covolume at least \(1\) ([[euclidean-lattice]]). The proof of Theorem 1 (b) of [[gram-determinant-squeeze]], with index \(0\) and a rational Gram matrix, is the argument of (b): submodules of an integral Hermitian lattice have non-positive degree ([[arakelov-degree]]).

## Sources

- Shimura 1964; Jacobowitz 1962 (Hermitian lattices, duals, unimodular lattices and the local classification); Conway–Sloane 1999 (the lattice \(D_4\)); Bost 1996 (degrees of Hermitian vector bundles).
- Lean, compared at commit `72fead10`: `New.Space`, `New.Space.baseLattice` and `New.stdLevel` (a Hermitian space with a point, its lattice, and the stabiliser of the standard lattice, in `Lib/Adelic/Unitary/Defs.lean`); `New.Space.isIntegral_form`, `New.Space.one_le_firstMinimum` (in `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`); `New.Data.spaceY`, `New.Data.spaceY_gram_eq` and `New.Data.spaceW` (in `New/UpperBound/Objects/Rows.lean`; the unimodularity of the lattice at the finite places is proved in the construction of `New.Data.spaceY`); `New.StdClasses` (the classes \(\Gamma\backslash G_f/K\) at a level \(K\); at the level `New.stdLevel` they are the classes in the genus of the standard lattice; in `Lib/Adelic/AutomorphicForms/PAdicGauge.lean`); `New.Filling.columnLattice` (in `New/Spanning/RemainingTerms/ColumnLattice.lean`).
- Liu, *The Rhythm of Primes*, §15.5, Definition 15.7, p. 86; §20.1, Proposition 20.1, p. 137; §27.2, Lemma 27.7, p. 198.
