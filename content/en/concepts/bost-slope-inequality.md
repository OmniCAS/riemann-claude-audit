## Statement

This page treats related work. The proof of the one-sided bound does not use it.

A **Euclidean lattice** \(\bar E=(E,\|\cdot\|)\) is a free \(\mathbb Z\)-module \(E\) of finite rank with a Euclidean norm on \(E_{\mathbb R}=E\otimes\mathbb R\) ([[euclidean-lattice]]). Its **covolume** \(\operatorname{covol}(\bar E)\) is the volume of \(E_{\mathbb R}/E\), the square root of the Gram determinant of a basis; its **degree** is \(\widehat\deg\,\bar E=-\log\operatorname{covol}(\bar E)\), and its **slope** is \(\widehat\mu(\bar E)=\widehat\deg\,\bar E/\operatorname{rk}E\). A non-zero submodule carries the restricted norm, and \(\widehat\mu_{\max}(\bar E)\) is the supremum of the slopes of the non-zero submodules of \(E\). For a homomorphism \(\varphi\colon E\to F\) of Euclidean lattices, \(\|\varphi\|\) is the operator norm of \(\varphi_{\mathbb R}\); if \(\varphi\) is injective and \(n=\operatorname{rk}E\), put \(\|\Lambda^n\varphi\|=\operatorname{covol}(\varphi(E))/\operatorname{covol}(\bar E)\), where \(\varphi(E)\) carries the norm of \(\bar F\).

**Theorem 1** (the slope inequality over \(\mathbb Z\)). Let \(\varphi\colon E\to F\) be an injective homomorphism of Euclidean lattices, and \(n=\operatorname{rk}E\).

(a) \(\widehat\deg\,\bar E\le n\,\widehat\mu_{\max}(\bar F)+\log\|\Lambda^n\varphi\|\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|\bigr)\).

(b) If moreover \(\varphi(E)\subset D\cdot F\) for an integer \(D\ge1\), then \(\widehat\deg\,\bar E\le n\bigl(\widehat\mu_{\max}(\bar F)+\log\|\varphi\|-\log D\bigr)\).

**Theorem 2** (Laurent's estimate for interpolation determinants). Let \(0<r\le R\), let \(f_1,\dots,f_L\) be holomorphic on a neighbourhood of the disc \(|z|\le R\), and let \(\zeta_1,\dots,\zeta_L\) satisfy \(|\zeta_j|\le r\). Then
\[
\bigl|\det\bigl(f_i(\zeta_j)\bigr)_{1\le i,j\le L}\bigr|\le\Bigl(\frac rR\Bigr)^{L(L-1)/2}L!\prod_{i=1}^L|f_i|_R ,\qquad|f|_R=\max_{|z|=R}|f(z)| .
\]

Both are halves of a comparison of size with divisibility. In Theorem 1 the arithmetic sits in \(\widehat\mu_{\max}(\bar F)\), and divisibility of the map lowers the bound for the degree of the source, as in (b). Theorem 2 is the analytic half for a determinant of values: it is small when the points are close together compared with the radius on which the functions are bounded. If the entries are algebraic integers and the determinant is not zero, the product formula bounds it from below, and the two bounds together contradict each other when the parameters are chosen well; this is Laurent's method of interpolation determinants.

## Proof

**Lemma 3**. \(\widehat\mu_{\max}(\bar F)\) is finite.

*Proof.* Let \(F'\subset F\) be a submodule of rank \(k\) with basis \(v_1,\dots,v_k\). Then \(v_1\wedge\cdots\wedge v_k\) is a non-zero element of the lattice \(\Lambda^kF\) in the Euclidean space \(\Lambda^kF_{\mathbb R}\), and its norm is \(\operatorname{covol}(F')\). So \(\operatorname{covol}(F')\ge m_k\), the least norm of a non-zero vector of \(\Lambda^kF\), and \(\widehat\mu(F')\le-\tfrac1k\log m_k\). Here \(k\) takes finitely many values. \(\blacksquare\)

*Proof of Theorem 1.* (a) \(\varphi(E)\) is a submodule of \(F\) of rank \(n\), so \(\widehat\deg\,\varphi(E)\le n\,\widehat\mu_{\max}(\bar F)\) by the definition of \(\widehat\mu_{\max}\), and \(\widehat\deg\,\varphi(E)=-\log\operatorname{covol}(\varphi(E))=\widehat\deg\,\bar E-\log\|\Lambda^n\varphi\|\). In orthonormal bases of \(E_{\mathbb R}\) and \(\varphi(E)_{\mathbb R}\), \(\|\Lambda^n\varphi\|\) is the absolute value of the determinant of \(\varphi_{\mathbb R}\), the product of its \(n\) singular values, each at most \(\|\varphi\|\). (b) The map \(D^{-1}\varphi\) still sends \(E\) injectively into \(F\), and its norm is \(\|\varphi\|/D\); apply (a) to it. \(\blacksquare\)

*Proof of Theorem 2.* For \(|z|\le R/r\) put \(\Delta(z)=\det\bigl(f_i(z\zeta_j)\bigr)\); it is holomorphic on a neighbourhood of this disc, since \(|z\zeta_j|\le R\). Write \(f_i(w)=\sum_ka_{ik}w^k\) near \(0\). By multilinearity in the columns, near \(0\)
\[
\Delta(z)=\sum_{k_1,\dots,k_L\ge0}\det\bigl(a_{i,k_j}\bigr)_{i,j}\prod_j(z\zeta_j)^{k_j},
\]
and a term with two equal \(k_j\) vanishes, because its matrix has two equal columns. So every non-zero term has degree \(k_1+\cdots+k_L\ge0+1+\cdots+(L-1)=\tfrac{L(L-1)}2\) in \(z\), and \(\Delta(z)/z^{L(L-1)/2}\) is holomorphic on the disc. By the maximum principle,
\[
|\Delta(1)|\le\Bigl(\frac rR\Bigr)^{L(L-1)/2}\max_{|z|=R/r}|\Delta(z)| .
\]
For \(|z|=R/r\) all points \(z\zeta_j\) lie in \(|w|\le R\), where \(|f_i(w)|\le|f_i|_R\) by the maximum principle, and the determinant is a sum of \(L!\) products, so \(|\Delta(z)|\le L!\prod_i|f_i|_R\). Finally \(\Delta(1)=\det\bigl(f_i(\zeta_j)\bigr)\). \(\blacksquare\)

## Over number fields

Over the ring of integers \(\mathcal O_K\) of a number field \(K\), lattices are replaced by hermitian vector bundles \(\bar E\) ([[hermitian-vector-bundles]]), with degrees normalised by \([K:\mathbb Q]\), and the logarithm of the norm by the **height** of a \(K\)-linear map \(\varphi\colon E_K\to F_K\),
\[
h(\varphi)=\frac1{[K:\mathbb Q]}\Bigl(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}+\sum_{\sigma\colon K\to\mathbb C}\log\|\varphi_\sigma\|\Bigr),
\]
where \(\|\varphi\|_{\mathfrak p}\) is the operator norm for the \(\mathfrak p\)-adic norms defined by the two lattices, normalised so that a uniformiser has norm \(N\mathfrak p^{-1}\). Bost's slope inequality says: if \(\varphi\) is injective, then \(\widehat\mu(\bar E)\le\widehat\mu_{\max}(\bar F)+h(\varphi)\). Its proof follows that of Theorem 1 with \(\Lambda^n\varphi\) in place of the covolume ratio: \(\varphi\) is only \(K\)-linear, and the product formula computes the degree of a hermitian line bundle from any non-zero rational section. It is not given here. Divisibility at a prime \(\mathfrak p\) makes \(\|\varphi\|_{\mathfrak p}<1\) and so lowers \(h(\varphi)\), as \(D\) does in Theorem 1 (b).

The slope method in transcendence uses a filtered form. The auxiliary space \(E\) consists of polynomials of bounded degree, filtered by the order of vanishing at a point, and \(\varphi\) records the Taylor coefficients there; on each step of the filtration the archimedean norm of \(\varphi\) is small by a Schwarz lemma, which plays the part of Theorem 2, and the slope inequality compares the degree of \(E\) with these norms. The slope method is known for needing no zero estimate: it only asks that \(\varphi\) be injective on the whole filtration, that is, that an element vanishing to infinite order be zero. In Bost's period theorem the Taylor coefficients are taken in the directions of a formal subgroup, and the auxiliary sections on the Zariski closure of this formal subgroup; the formal subgroup is Zariski dense in it, so a section vanishing to infinite order along it is zero. Laurent's method replaces the auxiliary polynomial by the determinant of Theorem 2, built from the same functions and points, and needs a zero estimate to make it non-zero.

## Examples

*The Hilbert matrix as a slope inequality.* Let \(E\) be the polynomials of degree less than \(n\) with integer coefficients, with the norm of \(L^2(0,1)\); in the basis \(1,x,\dots,x^{n-1}\) its Gram matrix is the Hilbert matrix \(H_n\), so \(\widehat\deg\,\bar E=-\tfrac12\log\det H_n\). Let \(d=\operatorname{lcm}(1,\dots,2n-1)\) and \(\varphi(P)=\bigl(d\int_0^1x^jP(x)\,dx\bigr)_{j<n}\in\mathbb Z^n\), with the standard norm on \(\mathbb Z^n\); the matrix of \(\varphi\) is \(dH_n\). Every non-zero submodule of \(\mathbb Z^n\) has a Gram determinant that is a positive integer, so \(\widehat\mu_{\max}(\mathbb Z^n)=0\), attained by \(\mathbb Ze_1\). Here \(\|\Lambda^n\varphi\|=d^n\det H_n/(\det H_n)^{1/2}\), and the first inequality of Theorem 1 (a) says \(-\tfrac12\log\det H_n\le n\log d+\tfrac12\log\det H_n\), that is \(d^n\det H_n\ge1\): the integrality step of [[chebyshev-erdos-divisibility]]. For \(n=3\), \(\widehat\deg\,\bar E=\tfrac12\log2160=3.839\) and \(\log\|\Lambda^3\varphi\|=\log100+3.839=8.444\). The second inequality uses \(\|\varphi\|=60\,\lambda_{\max}(H_3)^{1/2}=71.20\), where \(\lambda_{\max}(H_3)=1.40832\), and its right side is \(3\log71.20=12.80\): replacing \(\|\Lambda^n\varphi\|\) by \(\|\varphi\|^n\) loses a factor that grows with \(n\).

*Theorem 2 for monomials.* For \(f_i=z^{i-1}\) the determinant is the Vandermonde determinant \(\prod_{i<j}(\zeta_j-\zeta_i)\), and Theorem 2 gives \(\bigl|\prod_{i<j}(\zeta_j-\zeta_i)\bigr|\le L!\,r^{L(L-1)/2}\), whatever \(R\). For \(L=2\) this is \(|\zeta_2-\zeta_1|\le2r\), with equality for \(\zeta_2=-\zeta_1\), \(|\zeta_1|=r\).

## Role in this problem

The relation of this page to the proof of the one-sided bound is one of shape. The lower bound of that proof, Theorem C, is a size-against-divisibility inequality for a Gram determinant, in the tradition of interpolation determinants and of slope inequalities. For integral vectors the lower bound is integrality itself: if \(v_1,\dots,v_n\in\mathbb Z^N\) are linearly independent and \(G\) is an integral positive definite form, then \(\operatorname{Gram}(v)\) is a positive integer, so at least \(1\) ([[gram-determinant-squeeze]]). Theorem 1 has content only when \(\varphi\) is not an isometric inclusion, as in the example of the Hilbert matrix; for an isometric inclusion the first inequality of (a) is the definition of \(\widehat\mu_{\max}\). Three things differ. The upper bound comes from Hadamard's inequality applied to vectors that are known to be short, not from a Schwarz lemma. The integral structure at each prime \(\ell\) is read through a different map, a twist allowed at \(\ell\), which a single hermitian vector bundle does not have ([[twist-for-each-prime]]). And there is no zero estimate: the determinant is non-zero because the lifts of linearly independent target forms are linearly independent.

## Sources

- J.-B. Bost, *Périodes et isogénies des variétés abéliennes sur les corps de nombres*, Séminaire Bourbaki 1994/95, Astérisque 237 (1996) (the slope inequality and the slope method for periods and isogenies; in the period theorem injectivity comes from the Zariski density of the formal subgroup, without a zero estimate); J.-B. Bost, *Algebraic leaves of algebraic foliations over number fields*, Publ. Math. IHÉS 93 (2001) (the slope method, filtered form).
- M. Laurent, *Linear forms in two logarithms and interpolation determinants*, Acta Arith. 66 (1994) (interpolation determinants and the estimate of Theorem 2); M. Waldschmidt, *Diophantine Approximation on Linear Algebraic Groups*, Grundlehren 326, Springer (2000) (interpolation determinants, Schwarz lemmas and zero estimates).
- É. Gaudron, *Pentes des fibrés vectoriels adéliques sur un corps global*, Rend. Sem. Mat. Univ. Padova 119 (2008); E. Bombieri and W. Gubler, *Heights in Diophantine Geometry*, Cambridge University Press (2006), ch. 1 (heights and the product formula).
- The heads of the files on twisted lattices and on heights name Bost 2001, Laurent 1994, Gaudron and Bombieri–Gubler as related work (sections “Relation to the literature” of `New/Reduction/Lattices/TwistedLattice.lean` and `New/Reduction/Lattices/Heights.lean`, commit `72fead10`); Liu, *The Rhythm of Primes*, introduction to §7.
- The value \(\lambda_{\max}(H_3)=1.40832\) is computed numerically.
