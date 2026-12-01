## Definition

A **real reductive group** is here the group \(G\) of real points of a connected reductive algebraic group over \(\mathbb R\). It has a **Cartan involution** \(\theta\), an involutive automorphism whose fixed group \(K\) is a maximal compact subgroup; the Lie algebra splits into the \(\pm1\)-eigenspaces \(\mathfrak g_0=\mathfrak k_0\oplus\mathfrak p_0\) of \(d\theta\), and \((k,X)\mapsto k\exp X\) is a diffeomorphism \(K\times\mathfrak p_0\to G\), the **Cartan decomposition**. For \(\mathrm{GL}_n(\mathbb R)\), \(\theta(g)=(g^{\mathsf T})^{-1}\), \(K=\mathrm O(n)\), \(\mathfrak p_0\) is the space of symmetric matrices, and the Cartan decomposition is the polar decomposition of a matrix.

Let \(p,q\ge0\), \(n=p+q\) and \(J=\operatorname{diag}(1_p,-1_q)\). The **unitary group of signature \((p,q)\)** is
\[
\mathrm U(p,q)=\{g\in\mathrm{GL}_n(\mathbb C):\ g^*Jg=J\},
\]
the group of the Hermitian form \(\langle z,w\rangle=\sum_{i\le p}z_i\bar w_i-\sum_{i>p}z_i\bar w_i\); every non-degenerate Hermitian form on \(\mathbb C^n\) with \(p\) positive and \(q\) negative directions gives an isomorphic group. Its Lie algebra is \(\{X:X^*J+JX=0\}\), and \(\theta(g)=JgJ\) is a Cartan involution, with
\[
K=\mathrm U(p)\times\mathrm U(q),\qquad \mathfrak p_0=\Bigl\{\begin{pmatrix}0&B\\B^*&0\end{pmatrix}:\ B\in M_{p\times q}(\mathbb C)\Bigr\},\qquad \dim_{\mathbb R}\mathfrak p_0=2pq .
\]
The diagonal unitary matrices form a maximal torus \(T\cong\mathrm U(1)^n\) of \(G\) contained in \(K\): \(\mathrm U(p,q)\) has a compact Cartan subgroup, and \(\operatorname{rank}G=\operatorname{rank}K=n\).

Proposition. \(G\) acts on the bounded domain \(\mathcal D_{p,q}=\{Z\in M_{p\times q}(\mathbb C):1_q-Z^*Z>0\}\) by \(\begin{pmatrix}A&B\\C&D\end{pmatrix}Z=(AZ+B)(CZ+D)^{-1}\); the action is transitive, the stabiliser of \(Z=0\) is \(K\), and \(G/K\cong\mathcal D_{p,q}\) is a Hermitian symmetric domain of complex dimension \(pq\). For \(q=0\) (or \(p=0\)) the group is compact and the domain is a point.

## Example

\(\mathrm U(1,1)\): \(\mathcal D_{1,1}\) is the unit disc, and the Cayley transform \(z\mapsto i\frac{1+z}{1-z}\) carries it to the upper half-plane, intertwining \(\mathrm{SU}(1,1)\) with \(\mathrm{SL}_2(\mathbb R)\). So holomorphic modular forms are the simplest automorphic forms on a unitary group of signature \((1,1)\).

The signatures of the main line. Let \(f\) be the number of infinite places of the CM field \(E\) and \(k=r+1-m\). For \(1\le j\le m\) the hermitian space \(W_j\) over \(E\), of rank \(r=k+m-1\), has signature \((k+j-1,\,m-j)\) at every infinite place; \(Y_0\) also has rank \(r\) and is made of the definite space \(X_0\) (of rank \(k\)), \(\varrho=\tfrac m2-1\) hyperbolic planes and a line of norm \(-N\), so its signature is \((k+\frac m2-1,\,\frac m2)\), that of \(W_{m/2}\); and \(W_m\) is definite ([[spaces-x-y-w-v]]). The symmetric domain of \(W_j\) is a product of \(f\) copies of \(\mathcal D_{k+j-1,m-j}\), of complex dimension \(f(k+j-1)(m-j)\). As an illustration (in the main line \(m\) and \(r\) are large): for \(k=6\), \(m=2\), \(W_1\) and \(Y_0\) are \(\mathrm U(6,1)\) at every infinite place, a domain of dimension \(6f\), and \(W_2\) is the compact \(\mathrm U(7)\); for \(k=8\), \(m=4\), \(W_1,W_2,W_3\) are \(\mathrm U(8,3)\), \(\mathrm U(9,2)\), \(\mathrm U(10,1)\), \(Y_0\) is \(\mathrm U(9,2)\), and \(W_4\) is the compact \(\mathrm U(11)\).

## Role in this problem

All spaces of the main line are over the CM field \(E\), and each has the same signature at every infinite place. \(X_j\), \(V_j\), \(W_m\), \(Y_{m-1}\) and \(Y_m\) are definite: their unitary groups are compact at every infinite place, and their forms are algebraic modular forms ([[definite-unitary-groups]]). The indefinite ones are the \(Y_j\) with \(j\le m-2\), among them \(Y_0\), and the \(W_j\) with \(j<m\). The target forms live on \(\mathrm U(Y_0)\), and their components at the infinite places are the discrete series of the target parameter ([[target-forms]], [[discrete-series]]). \(W_j\) and \(Y_0\) have the same rank and differ only in their signatures at the infinite places; comparing the simple trace formulas on the two sides, every Hecke eigensystem has the same multiplicity in the good forms on both, so the dimension of the target can be counted on the definite space \(W_m\) ([[equal-multiplicities]]). For \(j<m\) the single lift \(W_j\to V_j\) is a theta lift from an indefinite group to a definite one ([[descent-pairs]], [[single-lift]]). \(\mathrm U(p,q)\) has a compact Cartan subgroup, hence discrete series, and these are the archimedean components of these forms; the Cartan decomposition of the rank-one unitary group and polar coordinates on \(\mathbb C^\kappa\) are used to estimate the Bessel functions at the real places ([[bessel-systems]]).

## Sources

- Knapp 2002 (real reductive groups, the Cartan decomposition); Helgason 1978 (Hermitian symmetric spaces and their bounded realisations).
- Lean (commit `72fead10`): `New/UpperBound/Objects/Rows.lean` (`New.Data.spaceY`, `New.Data.spaceW`, `New.Data.spaceY_gram_eq`, `New.Data.negCount_signsW`: \(W_j\) has exactly \(m-j\) minus signs); `New/UpperBound/Objects/Parameters.lean` (`New.Data.negCount_gridSigns`: \(Y_j\) has \(\lfloor(m-j)/2\rfloor\) minus signs); `New/Spanning/Multiplicities/EqualMultiplicities.lean` (`New.Data.finrank_goodForms_inf_eigenPart_eq`); `Lib/DiscreteSeries/Bruhat/ComplexPlace.lean` (the Cartan decomposition of the rank-one unitary group and polar coordinates).
- Liu, *The Rhythm of Primes*, §15, Definition 15.9 and Proposition 15.12, pp. 87–89; §23, Theorem 23.2, p. 161.
