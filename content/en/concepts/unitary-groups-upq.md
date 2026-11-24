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

The signatures of the route. For \(1\le j\le m\) the Hermitian space \(W_j\) of the seesaw has rank \(r=k+m-1\) over the host field and signature \((k+j-1,\,m-j)\) at every real place of the totally real subfield ([[seesaw-along-chain]]); the base space of the chain has the same rank and signature \((k+\frac m2-1,\,\frac m2)\), that of \(W_{m/2}\). With \(f\) real places the symmetric domain of \(W_j\) is a product of \(f\) copies of \(\mathcal D_{k+j-1,m-j}\), of dimension \(f(k+j-1)(m-j)\). For the smallest rank vector \(k=6\), \(m=2\) of [[words-and-codes]] this gives \(\mathrm U(6,1)\) at every real place at level \(1\) and for the base space, a domain of dimension \(6f\), and the compact \(\mathrm U(7)\) at level \(2\). For \(k=8\), \(m=4\) the levels \(1,2,3\) give \(\mathrm U(8,3)\), \(\mathrm U(9,2)\), \(\mathrm U(10,1)\), the base space \(\mathrm U(9,2)\), and level \(4\) the compact \(\mathrm U(11)\).

## Role in this problem

The chain of lifts runs between definite unitary groups, compact at every real place ([[definite-unitary-groups]]). The archimedean side brings in groups that are indefinite at the real places: the spaces of the seesaw, the group in \(r=k+m-1\) variables on which the Poincaré series of [[near-orthogonality-theorem-s]] live, and the unitary Shimura varieties of dimension \(fpq\) that carry the lattices of forms of [[cusp-form-covolume-bound]] ([[shimura-varieties]]). Because \(\mathrm U(p,q)\) has a compact Cartan subgroup, it has discrete series ([[discrete-series]]), and these are the archimedean components of the forms the route uses.

## Sources

- Knapp 2002 (real reductive groups, the Cartan decomposition); Helgason 1978 (Hermitian symmetric spaces and their bounded realisations); Harris–Taylor 2001 (unitary groups of signature \((1,n-1)\) and their Shimura varieties).
- paper-jaswal-zenodo §4.6 (the signatures \((k+j-1,m-j)\) of the seesaw spaces); paper-rubinstein-zeta §III.8 (the unitary group in \(k+m-1\) variables of the Bessel periods).
