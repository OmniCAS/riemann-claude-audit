## Definition

The lattices of the route are all modules over the ring of integers of a number field \(K\), with a Hermitian metric at every infinite place. The route records these metrics as matrices, called frames, and places the lattice in a Euclidean space, called a realisation. Slopes, heights and the slope inequality are then all computed through the realisation ([[normalised-slopes]]).

Let \(K\) be a number field of degree \(n_K\), \(P\) its set of infinite places, and fix for every \(v\in P\) an embedding \(\sigma_v\colon K\to\mathbb C\) (one of the two conjugate embeddings of a complex place). The fields \(K\) used by the route are all totally complex, CM fields for instance ([[cm-fields]]), so every \(v\) is complex and \(n_K=2|P|\). Let \(V\) be an \(n\)-dimensional \(K\)-vector space with a fixed basis \(b_1,\dots,b_n\); for \(x=\sum_ix_ib_i\) write \(\operatorname{vec}_v(x)=\bigl(\sigma_v(x_1),\dots,\sigma_v(x_n)\bigr)\in\mathbb C^n\).

Definition 1. A **frame** of \(V\) (relative to the basis \(b\)) is a family \(X=(X_v)_{v\in P}\) of invertible complex matrices \(X_v\in\mathrm{GL}_n(\mathbb C)\). It defines the norm at \(v\)
\[
\|x\|_v=\bigl|X_v^{-1}\operatorname{vec}_v(x)\bigr|,
\]
where the right side is the standard Hermitian norm of \(\mathbb C^n\).

Every Hermitian inner product on \(V\otimes_{\sigma_v}\mathbb C\cong\mathbb C^n\) arises in this way: \(\langle u,w\rangle=u^*(X_vX_v^*)^{-1}w\); the columns of \(X_v\) form an orthonormal basis for this inner product, and \(X_v\) is determined up to right multiplication by a unitary matrix.

Definition 2. Let \(h\) be a Hermitian form on \(V\) (relative to complex conjugation on \(K\)) and \(G_v=\bigl(\sigma_v(h(b_i,b_j))\bigr)_{i,j}\). One says that \(X_v\) is a frame for \(h\) at \(v\) if \(X_v^*G_vX_v=\operatorname{diag}(\varepsilon_1,\dots,\varepsilon_n)\) with \(\varepsilon_i=\pm1\). When \(h\) is positive definite at \(v\), every \(\varepsilon_i=1\) and \(\|x\|_v^2=\sigma_v(h(x,x))\); in general \(\|\cdot\|_v\) is a majorant of \(h\): \(|\sigma_v(h(x,x))|\le\|x\|_v^2\).

Definition 3. The **realisation** of a frame \(X\) is the additive map
\[
\rho_X\colon V\to\bigoplus_{v\in P}\mathbb C^n\cong\mathbb R^{2n|P|},\qquad x\mapsto\bigl(X_v^{-1}\operatorname{vec}_v(x)\bigr)_{v\in P},
\]
with real and imaginary parts as coordinates. Thus \(\|\rho_X(x)\|^2=\sum_{v\in P}\|x\|_v^2\), each complex place counted once.

Proposition 1. Let \(K\) be totally complex and \(L\subset V\) a finitely generated \(\mathcal O_K\)-submodule whose \(K\)-span has dimension \(r\). Then \(\rho_X(L)\) is a discrete subgroup of rank \(n_Kr\) of \(\mathbb R^{2n|P|}\), that is, a Euclidean lattice ([[euclidean-lattice]]). Replacing each \(X_v\) by \(c_vX_v\) (\(c_v>0\)) divides the norm at \(v\) by \(c_v\) and multiplies the covolume by \(\prod_vc_v^{-2r}\).

Sketch of proof. Take a basis \(e_1,\dots,e_r\subset L\) of the span of \(L\); then \(\sum\mathcal O_Ke_i\subset L\subset\frac1D\sum\mathcal O_Ke_i\) for some positive integer \(D\). By Minkowski's theorem the image of \(\mathcal O_K\to\mathbb C^{P}\), \(\alpha\mapsto(\sigma_v(\alpha))_v\), is a lattice of full rank in \(\mathbb R^{n_K}\), so the image of \(\sum\mathcal O_Ke_i\) is a lattice of full rank assembled from \(r\) such lattices by an invertible real linear map, and the image of \(L\) lies between it and its \(\frac1D\)-multiple. Under rescaling, at each \(v\) there are \(2r\) real directions multiplied by \(c_v^{-1}\).

## Examples

\(K=\mathbb Q(i)\), \(V=K\), \(b_1=1\), \(X=(1)\): \(\rho_X(\mathbb Z[i])=\mathbb Z^2\subset\mathbb R^2\), of covolume 1. Changing the frame to \((c)\) changes the covolume to \(c^{-2}\).

\(K=\mathbb Q(\sqrt{-5})\), \(\mathcal O_K=\mathbb Z[\sqrt{-5}]\): \(\rho(\mathcal O_K)\) has the basis \((1,0)\), \((0,\sqrt5)\) and covolume \(\sqrt5=2^{-1}\sqrt{|d_K|}\), \(d_K=-20\). In general, with the standard frame, \(\rho(\mathcal O_K)\) has covolume \(2^{-|P|}\sqrt{|d_K|}\). The image of the prime ideal \(\mathfrak p=(2,1+\sqrt{-5})\) has the basis \((2,0)\), \((1,\sqrt5)\) and covolume \(2\sqrt5=N\mathfrak p\cdot\sqrt5\).

\(K=\mathbb Q(i)\), \(V=K^2\), \(h\) with Gram matrix \(G=\begin{pmatrix}2&1\\1&1\end{pmatrix}\). The Cholesky factorisation is \(G=R^*R\) with \(R=\begin{pmatrix}\sqrt2&1/\sqrt2\\0&1/\sqrt2\end{pmatrix}\); take \(X=R^{-1}=\begin{pmatrix}1/\sqrt2&-1/\sqrt2\\0&\sqrt2\end{pmatrix}\). Then \(X^*GX=I\) and \(\|x\|^2=2|x_1|^2+2\operatorname{Re}(\bar x_1x_2)+|x_2|^2\). If instead \(h=\operatorname{diag}(1,-1)\), then \(X=I\) is a frame with \(\varepsilon=(1,-1)\), and \(\|x\|^2=|x_1|^2+|x_2|^2\) is a majorant of the indefinite form \(|x_1|^2-|x_2|^2\).

## Role in this problem

A frame is the matrix form, in a chosen basis, of the metric of a Hermitian vector bundle ([[hermitian-vector-bundles]]); writing metrics as matrices makes lattices, maps and their norms objects that can be computed place by place. In [the accounting of the chain](#/book/part-chain), the lattice \(N_u\) of each word \(u\), the target lattice \(R^\vee\) and the period pairings \(B_u\colon N_u\to R^\vee\) all carry such frames; the slopes and heights of the route are given by the realisation ([[normalised-slopes]]), and the slope inequality is proved on the realisation and then made into a form averaged over the places by rescaling the frame at each place separately ([[bost-type-slope-inequality]]). The chapter on [integral structures and records](#/book/w-records) constructs these lattices and frames at every scale.

## Sources

- Neukirch 1999 (Minkowski theory, the covolume of \(\mathcal O_K\)); bost-1996 (Hermitian vector bundles over number fields).
- alpoge-lean-archive: `src/Formalism/HermitianLattices/StatementMaj.lean` (`IsFrame`, `fcoord`, `normAt`, `majAt`, `realize`); `src/Formalism/HarderNarasimhan/StatementPl.lean` (`PlLat`, `RescaleCovol`, `HtGram`).
