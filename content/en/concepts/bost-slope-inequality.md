## Statement

The **slope inequality** says: if a lattice maps injectively into another lattice by a map of small norm, the degree of the first is controlled by the slopes of the second. Over a number field this inequality is the step "the number of zeros does not exceed the number of poles" of Stepanov's proof ([[bombieri-stepanov]]). It is stated first over \(\mathbb Z\), where the proof takes a few lines.

A Euclidean lattice \(\bar E=(E,\|\cdot\|)\) is a free \(\mathbb Z\)-module of rank \(n\ge1\) with a Euclidean norm on \(E\otimes\mathbb R\) ([[euclidean-lattice]]); \(\widehat\deg\,\bar E=-\log\operatorname{covol}(\bar E)\) and \(\widehat\mu=\widehat\deg/n\). Sublattices carry the restricted norm and free quotients the quotient norm; by Gram–Schmidt orthogonalisation the degree is additive in \(0\to E'\to E\to E/E'\to0\). \(\widehat\mu_{\max}(\bar E)\) is the supremum of the slopes of non-zero sublattices ([[arakelov-slope]]).

Lemma 1. \(\widehat\mu_{\max}(\bar E)\) is finite.

Theorem 1 (the slope inequality over \(\mathbb Z\)). Let \(\varphi\colon E\to F\) be an injective map of Euclidean lattices, \(n=\operatorname{rk}E\), \(\|\varphi\|\) the operator norm of \(\varphi\otimes\mathbb R\), and \(\|\Lambda^n\varphi\|=\operatorname{covol}(\varphi(E))/\operatorname{covol}(\bar E)\), where \(\varphi(E)\) carries the norm of \(\bar F\).

(i) \(\widehat\deg\,\bar E\le n\,\widehat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\);

(ii) \(\widehat\deg\,\bar E\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\);

(iii) let \(F=F_0\supset F_1\supset\cdots\supset F_J\) be sublattices with every \(F_i/F_{i+1}\) free and \(\varphi^{-1}(F_J)=0\). Put \(E_i=\varphi^{-1}(F_i)\), let \(\varphi_i\colon E_i/E_{i+1}\to F_i/F_{i+1}\) be the induced maps, and give the quotients the quotient norms. Then
\[
\widehat\deg\,\bar E\le\sum_{i:\,E_i\neq E_{i+1}}\operatorname{rk}(E_i/E_{i+1})\Bigl(\widehat\mu_{\max}\bigl(\overline{F_i/F_{i+1}}\bigr)+\log\|\varphi_i\|\Bigr).
\]

Corollary 2 (divisibility against size). Let \(T\colon L\to M\) be an injective map of Euclidean lattices of the same rank with \(T(L)\subset D\cdot M\) for a positive integer \(D\). Then \(\log D\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L)\). If \(T(L)\subset p^{e_p}M\) for every prime \(p\) of a set, then \(\sum_pe_p\log p\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L)\).

Over the ring of integers of a number field \(K\), lattices become Hermitian vector bundles ([[hermitian-vector-bundles]]), degrees are normalised by \([K:\mathbb Q]\), and every place contributes to the height of a map:
\[
h(\varphi)=\frac1{[K:\mathbb Q]}\sum_vn_v\log\|\varphi\|_v ;
\]
at a finite place \(v\), \(\|\varphi\|_v\) is the operator norm between the \(v\)-adic norms defined by the two lattices (\(|\pi_v|_v=(\#k_v)^{-1}\), \(n_v=1\)); \(n_v=1\) at a real place and \(n_v=2\) at a complex place ([[height-of-linear-map]]).

Theorem 3 (Bost). Let \(\bar E,\bar F\) be Hermitian vector bundles over \(\mathcal O_K\) and \(\varphi\colon E_K\to F_K\) an injective \(K\)-linear map. Then
\[
\widehat\mu_{\max}(\bar E)\le\widehat\mu_{\max}(\bar F)+h(\varphi),
\]
and the filtered form (iii) holds with \(h(\varphi_i)\) in place of \(\log\|\varphi_i\|\).

## Proof

Lemma 1: a sublattice \(E'\) of rank \(k\) with basis \(v_1,\dots,v_k\) gives a non-zero element \(v_1\wedge\cdots\wedge v_k\) of the lattice \(\Lambda^kE\) in the Euclidean space \(\Lambda^k(E\otimes\mathbb R)\); its norm, which is \(\operatorname{covol}(E')\), is at least the length \(m_k>0\) of a shortest non-zero vector of that lattice. So \(\widehat\mu(\bar E')\le-\tfrac1k\log m_k\), and \(k\) takes only the values \(1,\dots,n\).

Theorem 1: \(\varphi(E)\) is a sublattice of \(F\) of rank \(n\), so \(-\log\operatorname{covol}(\varphi(E))\le n\,\widehat\mu_{\max}(\bar F)\) by definition, and the left side equals \(\widehat\deg\,\bar E-\log\|\Lambda^n\varphi\|\); this is (i). \(\|\Lambda^n\varphi\|\) is the product of the \(n\) singular values of \(\varphi\otimes\mathbb R\), each at most \(\|\varphi\|\), which gives (ii). For (iii), each \(\varphi_i\) is injective by the definition of \(E_{i+1}\), so \(E_i/E_{i+1}\) is free and \(E_J=0\); the degree is additive along \(E=E_0\supset\cdots\supset E_J=0\), and (ii) is applied to each \(\varphi_i\).

Corollary 2: \(D^{-1}T\) still maps \(L\) injectively into \(M\), with norm \(D^{-1}\|T\|\); apply (ii) to it and divide by the rank. Divisibility by coprime prime powers combines into divisibility by their product.

Key steps of Theorem 3. Take a saturated submodule \(E'\subset E\) of rank \(s\) with \(\widehat\mu(\bar E')=\widehat\mu_{\max}(\bar E)\), and let \(F'=F\cap\varphi(E'_K)\), a saturated submodule of \(F\) of the same rank as \(E'\). Then \(\Lambda^s\varphi\) is a non-zero rational section of the Hermitian line bundle \(\bar M=(\det\bar E')^\vee\otimes\det\bar F'\), that is, a non-zero element of \(M_K\); in general it does not lie in \(M\), since \(\varphi\) is only \(K\)-linear. For any non-zero rational section \(\sigma\), the normalised degree is \(-\frac1{[K:\mathbb Q]}\sum_vn_v\log\|\sigma\|_v\), the sum running over all places, with \(\|\sigma\|_v\) at a finite place defined by the lattice \(M\); by the product formula the right side does not depend on the choice of \(\sigma\). When \(\sigma\in M\), the finite places together give \(\log\#(M/\mathcal O_K\sigma)\). At every place \(\|\Lambda^s\varphi\|_v\le\|\varphi\|_v^s\) (singular values at the archimedean places, the ultrametric Hadamard inequality at the finite ones). Hence
\[
\widehat\deg_n\bar F'-\widehat\deg_n\bar E'=\widehat\deg_n\bar M\ge-s\,h(\varphi),
\]
and dividing by \(s\) gives \(\widehat\mu(\bar F')\ge\widehat\mu_{\max}(\bar E)-h(\varphi)\), while \(\widehat\mu(\bar F')\le\widehat\mu_{\max}(\bar F)\). The filtered form follows as in (iii).

## Examples

The Hilbert determinant ([[chebyshev-erdos-divisibility]]) is an instance of Theorem 1. Let \(E\) be the polynomials of degree less than \(n\) with integer coefficients, with the norm of \(L^2(0,1)\); in the basis \(1,x,\dots,x^{n-1}\) the Gram matrix is \(H_n\), so \(\widehat\deg\,\bar E=-\tfrac12\log\det H_n\). Let \(d=\operatorname{lcm}(1,\dots,2n-1)\) and \(\varphi(P)=\bigl(d\int_0^1x^jP(x)\,dx\bigr)_{j<n}\in\mathbb Z^n\), whose matrix is \(dH_n\). Every sublattice of \(\mathbb Z^n\) has a positive integral Gram determinant, so \(\widehat\mu_{\max}(\mathbb Z^n)=0\). Then (i) says \(-\tfrac12\log\det H_n\le n\log d+\tfrac12\log\det H_n\), that is \(d^n\det H_n\ge1\). For \(n=3\): \(\widehat\deg\,\bar E=\tfrac12\log2160=3.839\) and \(\log\|\Lambda^3\varphi\|=\log100+3.839=8.444\). Part (ii) uses \(\|\varphi\|=60\sqrt{\lambda_{\max}(H_3)}=71.20\), with right side \(3\log71.20=12.80\); in general (ii) gives only half the constant of (i), because \(\|\varphi\|^n\) is much larger than \(\|\Lambda^n\varphi\|\).

Two lattices of rank 2: \(\bar E=\bigl(\mathbb Z^2,\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)\bigr)\) has shortest vectors of length \(\sqrt2\) and \(\widehat\mu(\bar E)=-\tfrac14\log3=-0.2747\), larger than the slopes \(\le-\tfrac12\log2=-0.3466\) of its rank-one sublattices, so \(\bar E\) is semistable and \(\widehat\mu_{\max}(\bar E)=-0.2747\). \(\bar F=(\mathbb Z^2,\operatorname{diag}(1,4))\) has \(\widehat\mu_{\max}(\bar F)=0\), attained by \(\mathbb Ze_1\). The identity map \(\bar E\to\bar F\) has norm \(1.6937\), the square root of the largest eigenvalue \(\tfrac{10+\sqrt{52}}6\) of \(A^{-1}B\), and the inequality \(-0.2747\le0+\log1.6937=0.5269\) holds with margin \(0.8016\). A systematic check on random small lattices is in [the computations](#/computations?at=bost-slopes).

## Role in this problem

Corollary 2 is [[divisibility-versus-size]] for lattices: divisibility raises the slope of the source ([[slope-modification-finite-places]]), and the slope inequality holds it below the slope of the target plus the height of the map. Compared with Stepanov's proof: the lattice \(E\) is the auxiliary space, a large degree meaning many short vectors; \(\varphi\) evaluates the auxiliary function at the points of interest; the filtration in (iii) is by order of vanishing, \(\varphi_i\) records the Taylor coefficients of order \(i\), and (iii) is the count of zeros with multiplicity. In transcendence theory \(\|\varphi_i\|\) shrinks with \(i\) by a Schwarz lemma, which is the form multiplicity takes over a number field ([[bost-method-transcendence]]). The route uses the inequality again and again on the lattices of a chain of theta lifts, in the form averaged over places and written in normalised slopes, [[bost-type-slope-inequality]], from which it obtains [[frame-theorem]] and inequality (A3) of the accounting ([[seven-inequalities]], [[bost-slope-idea]]).

## Sources

- bost-1996 (the slope inequality and the slope method in transcendence); Bost 2001, *Algebraic leaves of algebraic foliations over number fields*, Publ. Math. IHÉS 93; Stuhler 1976; Grayson 1984.
- paper-adriazola-route §3.2 (Lemma 3.2, Theorem 3.3) and §3.3 (Proposition 3.4); paper-rubinstein-zeta (I.32) in §I.7; paper-jaswal-zenodo §4.1.
- alpoge-lean-archive: `src/Formalism/LatticeSlopes/Statement.lean` (`SlopeInequality`, form (ii) over \(\mathbb Z\) divided by the rank); `src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean` (`slope_inequality_general`).
- The numbers are computed in Python (the largest eigenvalue \(1.40832\) of \(H_3\) by power iteration).
