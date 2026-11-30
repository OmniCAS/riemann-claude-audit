## Statement

Prime places \(\iota\mid\ell\), the absolute values \(|\cdot|_\iota\), the conjugate prime place \(\bar\iota\), the valuation rings \(\mathcal O_\iota\) and heights \(h(y)\le c\) of families of numbers are as in Definitions 1 and 2 of [[product-formula]]; Lemma 3 there is the calculus of heights and Corollary 6 the form of the product formula used here. Inner products are linear in the second variable. For a family \(w_1,\dots,w_n\) in an inner product space, \(\operatorname{Gram}(w)=\det\bigl(\langle w_i,w_k\rangle\bigr)_{i,k}\).

**Definition 1.** Let \(V\) be a complex vector space and \(T\) a set with a distinguished element \(1\), whose elements are called **twists**. A **twisted lattice** \(L\) on \(V\) consists of

1. for each \(\xi\in T\), a complex inner product space \(V_\xi\) and a linear map \(\Theta_\xi\colon V\to V_\xi\);
2. for each prime \(\ell\), a subset of \(T\), whose elements are the twists **allowed** at \(\ell\);
3. for each \(\xi\in T\) and each prime place \(\iota\), an \(\mathcal O_\iota\)-submodule \(\Lambda_{\xi,\iota}\subseteq V_\xi\), whose elements are the vectors **integral** at \(\iota\), such that \(|\langle\varphi,\varphi'\rangle|_\iota\le1\) whenever \(\xi\) is allowed at the prime of \(\iota\), \(\varphi\in\Lambda_{\xi,\bar\iota}\) and \(\varphi'\in\Lambda_{\xi,\iota}\);
4. a finite set \(C\), a linear map \(\operatorname{coord}\colon V_1\to\mathbb C^C\) and a positive definite rational matrix \(\Gamma\in M_C(\mathbb Q)\) with \(\langle\varphi,\varphi'\rangle=\operatorname{coord}(\varphi)^*\,\Gamma\,\operatorname{coord}(\varphi')\) for \(\varphi,\varphi'\in V_1\).

A vector \(y\in V\) is **integral** at \(\iota\mid\ell\) if \(\Theta_\xi y\in\Lambda_{\xi,\iota}\) for every twist \(\xi\) allowed at \(\ell\); these vectors form an \(\mathcal O_\iota\)-submodule \(V^{\mathrm{int}}_\iota\). For an automorphism \(\sigma\) of \(\mathbb C\) and \(y\in V\), let \(\sigma\Theta_1y\in\mathbb C^C\) be the vector obtained by applying \(\sigma\) to each entry of \(\operatorname{coord}(\Theta_1y)\), and \(\|\Theta_1y\|_\sigma^2=(\sigma\Theta_1y)^*\,\Gamma\,(\sigma\Theta_1y)\). Since \(\Gamma\) is rational, these are the squared lengths of the Galois conjugates of \(\Theta_1y\) for the rational structure given by the coordinates.

**Definition 2.** Let \(y=(y_1,\dots,y_n)\) be a family in \(V\).

(i) The family has **index at most \(\delta\)** if there are reals \(\delta_\ell\ge0\), one for each prime \(\ell\), with \(\sum_{\ell\in U}\delta_\ell\log\ell\le\delta\) for every finite set \(U\) of primes, and for every prime place \(\iota\mid\ell\) a matrix \(u\in M_n(\mathcal O_\iota)\) with \(|\det u|_\iota\ge\ell^{-\delta_\ell}\) and \(\sum_ku_{ik}y_k\in V^{\mathrm{int}}_\iota\) for every \(i\).

(ii) The family has **covolume at most \(c\)** if for every automorphism \(\sigma\) of \(\mathbb C\),
\[
\Bigl|\det\bigl((\sigma\Theta_1y_i)^*\,\Gamma\,(\sigma\Theta_1y_k)\bigr)_{i,k}\Bigr|\le e^c .
\]

(iii) When \(V\) is a finite-dimensional inner product space, the **volume** of \(\xi\in T\) is \(Z(\xi)=\det(\Theta_\xi^*\Theta_\xi)\), the Gram determinant of the images under \(\Theta_\xi\) of an orthonormal basis of \(V\) (by Lemma 4 it does not depend on the basis).

The matrix \(u\) in (i) is the same for all twists allowed at \(\ell\): the index measures one integral structure, read through all allowed twists at once, while the covolume reads the trivial twist alone. As in [[gram-determinant-squeeze]], “covolume at most \(c\)” bounds the logarithm of the Gram determinant, the logarithm of the square of the usual covolume.

**Theorem 3** (a twist for each prime). Let \(L\) be a twisted lattice on a finite-dimensional complex inner product space \(V\), let \(n,n'\ge0\) and \(y_1,\dots,y_n,z_1,\dots,z_{n'}\in V\), let a twist \(\xi_\iota\in T\) be given for each prime place \(\iota\), let \(\gamma\colon T\to\mathbb C\), and let \(c,\delta,b_{\mathrm{short}},b_{\mathrm{den}},b_{\mathrm{vol}}\) be real numbers. Assume that

1. every \(\Theta_\xi\), \(\xi\in T\), is injective;
2. \(y_1,\dots,y_n,z_1,\dots,z_{n'}\) are linearly independent and \(\dim V=n+n'\), so that they form a basis of \(V\);
3. for every prime place \(\iota\), \(\xi_\iota\) is allowed at the prime of \(\iota\);
4. \(y\) has covolume at most \(c\);
5. \(y\) has index at most \(\delta\);
6. \(\gamma(\xi)\ne0\) for every \(\xi\in T\);
7. \(\gamma(\xi)\,\Theta_\xi z_i\in\Lambda_{\xi,\iota}\) for every \(i\), every prime place \(\iota\) and every \(\xi\) allowed at the prime of \(\iota\);
8. \(\|\Theta_1z_i\|_\sigma^2\le e^{b_{\mathrm{short}}}\) for every \(i\) and every automorphism \(\sigma\) of \(\mathbb C\);
9. the family \(\iota\mapsto|\gamma(\xi_\iota)|^{-2}\) has height at most \(b_{\mathrm{den}}\);
10. the family \(\iota\mapsto Z(1)/Z(\xi_\iota)\) has height at most \(b_{\mathrm{vol}}\).

Then
\[
c+2\delta+n'\bigl(b_{\mathrm{short}}+b_{\mathrm{den}}\bigr)+b_{\mathrm{vol}}\ge0 .
\]

Sizes are read through the untwisted \(\Theta_1\) alone, and the valuation at \(\iota\) through the twist \(\xi_\iota\), which may change with \(\iota\); different prime places over the same \(\ell\) may take different twists. Compared with Theorem 1 (b) of [[gram-determinant-squeeze]], the theorem adds four things: the coordinates are complex, and embeddings and prime ideals of a number field are replaced by automorphisms of \(\mathbb C\) and prime places; integrality is read through several maps \(\Theta_\xi\) at once; each prime place takes its own twist, at the price \(b_{\mathrm{vol}}\), the height of \(Z(1)/Z(\xi_\iota)\); and the family need not be a basis, the vectors \(z_i\) that complete it costing \(n'(b_{\mathrm{short}}+b_{\mathrm{den}})\). If the trivial twist is allowed at every prime and \(y\) is a basis of \(V\), then \(\xi_\iota=1\), \(n'=0\) and \(\gamma\equiv1\) give \(Z(1)/Z(1)=1\), of height at most \(0\), and the conclusion \(c+2\delta\ge0\), which is Theorem 1 (b) there; every \(\Theta_\xi\) must still be injective (assumption 1). When \(b_{\mathrm{vol}}\) is negative, the twists see divisibility that the untwisted integral structure does not, and the lower bound rises.

## Proof

**Lemma 4** (Gram determinants and volumes). Let \(V\) be an inner product space of dimension \(N\) and \(\Theta\colon V\to W\) a linear map to an inner product space.

(a) \(\operatorname{Gram}(\Theta e)\) is the same non-negative real number for all orthonormal bases \(e\) of \(V\), and it is positive if and only if \(\Theta\) is injective. More generally, the Gram determinant of a family is positive if and only if the family is linearly independent.

(b) For every family \(x_1,\dots,x_N\) in \(V\), \(\operatorname{Gram}(\Theta x)=\operatorname{Gram}(\Theta e)\cdot\operatorname{Gram}(x)\).

*Proof.* The Gram matrix \(G\) of a family \(w\) satisfies \(\lambda^*G\lambda=\bigl\|\sum_j\lambda_jw_j\bigr\|^2\), so it is positive semidefinite, and positive definite exactly when \(w\) is linearly independent; this is the last sentence of (a). Write \(x_k=\sum_jX_{jk}e_j\). The Gram matrix of \(\Theta x\) is \(X^*GX\), where \(G\) is that of \(\Theta e\), so \(\operatorname{Gram}(\Theta x)=|\det X|^2\operatorname{Gram}(\Theta e)\). With \(\Theta\) the identity this gives \(\operatorname{Gram}(x)=|\det X|^2\), hence (b); with \(x\) another orthonormal basis, \(X\) is unitary, which gives the first sentence of (a). Finally \(\Theta e\) is linearly independent if and only if \(\Theta\) is injective. \(\blacksquare\)

So \(Z(\xi)\) is well defined, \(Z(\xi)\ge0\), \(Z(\xi)\ne0\) when \(\Theta_\xi\) is injective, and \(\operatorname{Gram}(\Theta_\xi w)=Z(\xi)\operatorname{Gram}(w)\) for every basis \(w\) of \(V\).

**Lemma 5** (the covolume of a completed family). If \(y\) has covolume at most \(c\) and \(\|\Theta_1z_i\|_\sigma^2\le e^{\mu}\) for all \(i\) and \(\sigma\), then the family \((y,z)\) has covolume at most \(c+n'\mu\).

*Proof.* For each \(\sigma\), the matrix of Definition 2 (ii) for \((y,z)\) is the Gram matrix of the vectors \(\sigma\Theta_1y_i\), \(\sigma\Theta_1z_i\) for the positive definite form \(\Gamma\). Apply Corollary 2 (b) and then (a) of [[hadamard-inequality]]. \(\blacksquare\)

**Lemma 6** (conjugates of a Gram determinant). If \(y\) has covolume at most \(c\), then \(|\sigma(\operatorname{Gram}(\Theta_1y))|\le e^c\) for every automorphism \(\sigma\) of \(\mathbb C\).

*Proof.* Let \(\sigma'(z)=\overline{\sigma(\bar z)}\); it is again an automorphism of \(\mathbb C\), and \(\sigma(\bar z)=\overline{\sigma'(z)}\). Let \(\alpha=\operatorname{coord}(\Theta_1v)\) and \(\beta=\operatorname{coord}(\Theta_1w)\). As the entries of \(\Gamma\) are rational,
\[
\sigma\langle\Theta_1v,\Theta_1w\rangle=\sigma\Bigl(\sum_{j,k}\bar\alpha_j\Gamma_{jk}\beta_k\Bigr)=(\sigma'\alpha)^*\,\Gamma\,(\sigma\beta).
\]
So \(\sigma(\operatorname{Gram}(\Theta_1y))=\det\bigl((\sigma'\Theta_1y_i)^*\Gamma(\sigma\Theta_1y_k)\bigr)\). By Corollary 2 (c) of [[hadamard-inequality]], the square of its absolute value is at most the product of the two Gram determinants at \(\sigma'\) and at \(\sigma\), each at most \(e^c\) by Definition 2 (ii). \(\blacksquare\)

An automorphism of \(\mathbb C\) need not commute with complex conjugation, so the two conjugates \(\sigma'\) and \(\sigma\) are paired here; in [[gram-determinant-squeeze]] the embeddings of \(F\) commute with complex conjugation, \(\sigma'=\sigma\), and Lemma 5 (a) there is an equality.

**Lemma 7** (valuations of a twisted Gram determinant). Let \(\iota\mid\ell\) and let \(\xi\) be allowed at \(\ell\).

(a) Let \(\delta_\ell\ge0\), let \(u\in M_n(\mathcal O_\iota)\) carry \(y\) into \(V^{\mathrm{int}}_\iota\) with \(|\det u|_\iota\ge\ell^{-\delta_\ell}\), let \(u'\in M_n(\mathcal O_{\bar\iota})\) carry \(y\) into \(V^{\mathrm{int}}_{\bar\iota}\) with \(|\det u'|_{\bar\iota}\ge\ell^{-\delta_\ell}\), and let \(\gamma\in\mathbb C\) be such that \(\gamma\Theta_\xi z_i\in\Lambda_{\xi,\iota}\cap\Lambda_{\xi,\bar\iota}\) for \(i=1,\dots,n'\). Then
\[
\bigl|\,|\gamma|^{2n'}\operatorname{Gram}(\Theta_\xi(y,z))\bigr|_\iota\le\ell^{2\delta_\ell}.
\]

(b) Let \(y\) have index at most \(\delta\). For each prime place \(\iota\) let \(\xi_\iota\) be allowed at the prime of \(\iota\), and let \(\gamma_\iota\in\mathbb C\) be such that \(\gamma_\iota\Theta_{\xi_\iota}z_i\in\Lambda_{\xi_\iota,\iota}\cap\Lambda_{\xi_\iota,\bar\iota}\) for all \(i\). Then the family \(\iota\mapsto|\gamma_\iota|^{2n'}\operatorname{Gram}(\Theta_{\xi_\iota}(y,z))\) has height at most \(2\delta\).

*Proof.* (a) Write \(w=(y,z)\) and \(\varphi_k=\Theta_\xi w_k\). Let \(v\) be the block diagonal matrix with blocks \(u\) and \(\gamma\cdot1_{n'}\), and \(v'\) the one with blocks \(u'\) and \(\gamma\cdot1_{n'}\). Since \(\xi\) is allowed at \(\ell\), \(\Theta_\xi\) maps \(V^{\mathrm{int}}_\iota\) into \(\Lambda_{\xi,\iota}\); so \(v\) carries \(\varphi\) into \(\Lambda_{\xi,\iota}\), and likewise \(v'\) carries \(\varphi\) into \(\Lambda_{\xi,\bar\iota}\) (\(\bar\iota\) also lies over \(\ell\)). By condition 3 of Definition 1, the inner products \(\bigl\langle\sum_pv'_{ip}\varphi_p,\sum_qv_{kq}\varphi_q\bigr\rangle\) lie in \(\mathcal O_\iota\). Their matrix is \(\bar v'\,G\,{}^tv\) with \(G=(\langle\varphi_i,\varphi_k\rangle)\), so
\[
|\overline{\det v'}|_\iota\cdot|\operatorname{Gram}(\varphi)|_\iota\cdot|\det v|_\iota\le1 .
\]
Here \(|\overline{\det v'}|_\iota=|\det v'|_{\bar\iota}\ge\ell^{-\delta_\ell}|\gamma|_{\bar\iota}^{n'}\) and \(|\det v|_\iota\ge\ell^{-\delta_\ell}|\gamma|_\iota^{n'}\), while \(\bigl|\,|\gamma|^2\bigr|_\iota=|\bar\gamma|_\iota|\gamma|_\iota=|\gamma|_{\bar\iota}|\gamma|_\iota\). Multiplying gives the claim.

(b) Take the \(\delta_\ell\) of the index and the matrices \(u\), \(u'\) it provides at \(\iota\) and at \(\bar\iota\). As \(\iota\) and \(\bar\iota\) lie over the same prime and these matrices do not depend on the twist, both serve for the twist \(\xi_\iota\); by (a), the \(\iota\)-th number has \(|\cdot|_\iota\) at most \(e^{2\delta_\ell\log\ell}\). Apply Lemma 3 (d) of [[product-formula]] with \(H=1\) and \(e_\ell=2\delta_\ell\log\ell\). \(\blacksquare\)

*Proof of Theorem 3.* Write \(w=(y,z)\) and \(\operatorname{Gram}(\xi)=\operatorname{Gram}(\Theta_\xi w)\). By assumption 2 and Lemma 4, \(\operatorname{Gram}(\xi)=Z(\xi)\operatorname{Gram}(w)\) for every \(\xi\); by assumption 1, \(Z(\xi)\ne0\); by assumption 6, \(|\gamma(\xi)|\ne0\). So for every prime place \(\iota\),
\[
\operatorname{Gram}(1)=\Bigl(|\gamma(\xi_\iota)|^{2n'}\operatorname{Gram}(\xi_\iota)\Bigr)\cdot\Bigl(|\gamma(\xi_\iota)|^{-2}\Bigr)^{n'}\cdot\frac{Z(1)}{Z(\xi_\iota)} .
\]
As families indexed by \(\iota\), the three factors on the right have heights at most \(2\delta\) (Lemma 7 (b) with \(\gamma_\iota=\gamma(\xi_\iota)\); the integrality it needs is assumption 7 at \(\iota\) and at \(\bar\iota\) for \(\xi=\xi_\iota\), which is allowed at both by assumption 3; the index is assumption 5), \(n'b_{\mathrm{den}}\) (assumption 9 and Lemma 3 (b) of [[product-formula]]) and \(b_{\mathrm{vol}}\) (assumption 10). By Lemma 3 (b) again, the constant family \(\operatorname{Gram}(1)\) has height at most \(2\delta+n'b_{\mathrm{den}}+b_{\mathrm{vol}}\). By assumptions 1 and 2, \(\Theta_1w\) is linearly independent, so \(\operatorname{Gram}(1)\ne0\) by Lemma 4 (a). By assumptions 4 and 8 and Lemma 5, \(w\) has covolume at most \(c+n'b_{\mathrm{short}}\), so \(|\sigma(\operatorname{Gram}(1))|\le e^{c+n'b_{\mathrm{short}}}\) for every \(\sigma\) by Lemma 6. Corollary 6 of [[product-formula]] gives \(-(2\delta+n'b_{\mathrm{den}}+b_{\mathrm{vol}})\le c+n'b_{\mathrm{short}}\). \(\blacksquare\)

The factor \(2\) in front of the index comes from the two matrices of Lemma 7 (a): \(u\) at \(\iota\) and \(u'\) at \(\bar\iota\), both charged at the same \(\delta_\ell\).

## Calculus of the index

Lemma 8 is not used in the proof of Theorem 3. It is used for Theorem A (b) of [[main-inequality]] ([[proof-of-theorem-a]]): (c) turns the colength bound at each prime place into an index bound for the images of the integral source forms under one translate of the Poincaré map, and (b), with (a), sums over the set \(\Sigma\) of translates, which gives the factor \(|\Sigma|\).

**Lemma 8.** Let \(L\) be a twisted lattice on \(V\).

(a) If \(y\) has index at most \(\delta\) and \(y'\) has index at most \(\delta'\), the joined family \((y,y')\) has index at most \(\delta+\delta'\).

(b) Let \(\Sigma\) be a finite set, and for \(s\in\Sigma\) let \(A_s\subseteq V\) be a set every finite family of which has index at most \(\delta\). Then every finite family each member of which lies in some \(A_s\) has index at most \(|\Sigma|\,\delta\).

(c) Let \(\delta_\ell\ge0\) with \(\sum_{\ell\in U}\delta_\ell\log\ell\le\delta\) for every finite set \(U\) of primes. If for every prime place \(\iota\mid\ell\) the family \(y\) lies in an \(\mathcal O_\iota\)-submodule \(M\) in which the colength of \(V^{\mathrm{int}}_\iota\) divides \(\ell^j\) for some integer \(j\le\delta_\ell\) ([[colength]]), then \(y\) has index at most \(\delta\).

*Proof.* (a) Add the numbers \(\delta_\ell\) of the two families and put the two matrices in diagonal blocks; the determinant is the product. (b) The index does not depend on the numbering of the family. Sort the family into \(|\Sigma|\) parts by the first \(A_s\) containing each member; each part has index at most \(\delta\); apply (a). (c) The colength condition gives at each \(\iota\) a matrix \(u\in M_n(\mathcal O_\iota)\) with \(\det u\mid\ell^j\) carrying \(y\) into \(V^{\mathrm{int}}_\iota\); then \(|\det u|_\iota\ge|\ell^j|_\iota=\ell^{-j}\ge\ell^{-\delta_\ell}\). \(\blacksquare\)

## Examples

*A two-dimensional case over \(\mathbb Q(i)\).* Take \(V=\mathbb C^2\) with the standard inner product; \(T=\{1,\xi\}\), both twists allowed at every prime; \(V_1=V_\xi=\mathbb C^2\), \(\Theta_1\) the identity and \(\Theta_\xi(x_1,x_2)=\bigl(x_1,\,x_2/(2+i)\bigr)\); \(\Lambda_{1,\iota}=\Lambda_{\xi,\iota}=\mathcal O_\iota^2\) for all \(\iota\); \(C=\{1,2\}\), \(\operatorname{coord}\) the identity and \(\Gamma=1\). Condition 3 holds: for \(\varphi\in\mathcal O_{\bar\iota}^2\) and \(\varphi'\in\mathcal O_\iota^2\), \(\langle\varphi,\varphi'\rangle=\sum_j\bar\varphi_j\varphi'_j\) and \(|\bar\varphi_j|_\iota=|\varphi_j|_{\bar\iota}\le1\).

A vector \(y\) lies in \(V^{\mathrm{int}}_\iota\) if and only if \(y_1\in\mathcal O_\iota\) and \(y_2\in(2+i)\mathcal O_\iota\). For \(\ell\ne5\), \(2+i\) is a unit and \(V^{\mathrm{int}}_\iota=\mathcal O_\iota^2\). For \(\iota\mid5\), by the example in [[product-formula]], either \(2+i\) is a unit at \(\iota\) or \(|2+i|_\iota=1/5\); complex conjugation exchanges the two kinds of places, as \(\bar\iota(2+i)=\iota(2-i)\). The volumes are \(Z(1)=1\) and \(Z(\xi)=|2+i|^{-2}=1/5\), so \(Z(1)/Z(\xi)=5\). Take \(\xi_\iota=\xi\) for all \(\iota\); \(H=1/5\) shows that the constant family \(5\) has height at most \(-\log5\), so \(b_{\mathrm{vol}}=-\log5\).

Take \(y_1=(1,0)\), \(y_2=(0,2+i)\), \(n'=0\) and \(\gamma\equiv1\). Both are integral at every \(\iota\), so the index is at most \(0\). For an automorphism \(\sigma\) of \(\mathbb C\), \(\sigma(2+i)=2\pm i\), and the matrix of Definition 2 (ii) is \(\operatorname{diag}(1,5)\); so the covolume is at most \(\log5\) and no less. Theorem 3 gives \(c+0-\log5\ge0\), that is \(c\ge\log5\): equality holds. With the trivial twist alone (\(\xi_\iota=1\)) Theorem 3 gives only \(c\ge0\). The quantities of the proof are \(\operatorname{Gram}(\xi)=\det\operatorname{diag}(1,1)=1\) and \(\operatorname{Gram}(1)=5=\operatorname{Gram}(\xi)\cdot Z(1)/Z(\xi)\). Although \(2+i\) fails to be a unit at only one kind of place over \(5\), \(\operatorname{Gram}(1)=(2+i)(2-i)\) has absolute value \(1/5\) at every place over \(5\); Lemma 7 sees this at \(\iota\) through the integrality at \(\iota\) and at \(\bar\iota\).

For \(y'=(e_1,e_2)\): at the \(\iota\) with \(|2+i|_\iota=1/5\), \(e_2\) is not integral, and \(u=\operatorname{diag}(1,2+i)\) has \(|\det u|_\iota=1/5\). The number \(\delta_5\) is the same for all places over \(5\), so \(\delta_5=1\) and the index is at most \(\log5\); the covolume is at most \(0\). Theorem 3 gives \(0+2\log5-\log5\ge0\), with \(\log5\) to spare: \(\operatorname{Gram}(\Theta_\xi y')=1/5\) has absolute value \(5\) at \(\iota\mid5\), while Lemma 7 allows \(5^{2\delta_5}=25\); the loss is at only one of \(\iota\) and \(\bar\iota\), but \(\delta_\ell\) charges both.

If \(\xi\) is not allowed at \(5\) (and allowed elsewhere), then \(\xi_\iota=1\) is the only choice for \(\iota\mid5\), \(V^{\mathrm{int}}_\iota=\mathcal O_\iota^2\), and the family \(Z(1)/Z(\xi_\iota)\) is \(1\) over \(5\) and \(5\) elsewhere. The conditions for its height are those for the constant family \(1\), so \(b_{\mathrm{vol}}\ge0\) by Theorem 5 of [[product-formula]], and Theorem 3 gives only \(c\ge0\); now \(e_1,e_2\) are integral everywhere with covolume \(0\), so this bound cannot be improved. The divisibility sits at \(5\), and only a twist allowed at \(5\) can see it.

## Role in this problem

Theorem C ([[proof-of-theorem-c]]) is this theorem for the target forms ([[target-lattice]]): \(V\) is the space of target forms, of dimension \(D\); \(T\) is the set of \(m\)-fold twists, and \(\Theta_\xi\) is the chain of \(m\) theta lifts twisted by \(\xi\); \(\xi\) is allowed at \(\ell\) when the norm of the modulus of \(\xi\) is prime to \(\ell\), so the trivial twist is allowed everywhere; \(\Lambda_{\xi,\iota}\) consists of the forms integral at the embedding \(\mathbb C\to\mathbb C_\ell\) given by \(\iota\). The family \(y\) consists of \(n\ge(1-4/b^2)D\) linearly independent target forms; \(z\) consists of auxiliary forms completing it, with \(b_{\mathrm{short}}=2x_1^2b^2\); \(\gamma\) gives \(b_{\mathrm{den}}=b\); \(\xi_\iota\) is chosen for each prime place with modulus prime to \(\ell\), and \(b_{\mathrm{vol}}=D(b+E_0-h)\), where \(E_0=fa\log^4b\) and \(h\) is the main amount. These three bounds are the inputs of Theorem C: they are stated on [[proof-of-theorem-c]] and not proved in this book. Assumption 1, the injectivity of every \(\Theta_\xi\), is likewise stated on [[chain-norm-factorisation]] and not proved in this book ([[target-lattice]]). The completion costs \(n'(2x_1^2b^2+b)\le Db\), and \(b\le E_0\), so Theorem 3 gives \(c+2\delta\ge D(h-3E_0)\), which is Theorem C of [[main-inequality]]. The volume \(Z(\xi)\) is the volume of the chain, which factors into volumes of one-step lifts ([[chain-norm-factorisation]]); the height bound \(D(b+E_0-h)\) for \(Z(1)/Z(\xi_\iota)\) is obtained in the proof of Theorem C, with Hecke \(L\)-values and Galois representations.

## Sources

- Lean, compared at commit `72fead10`, file `New/Reduction/Lattices/TwistedLattice.lean`: `New.TwistedLattice` (Definition 1, with fields `Space`, `lift`, `IsAllowed`, `lattice`, `norm_inner_le_one`, `Coord`, `coord`, `gramMatrix`, `posDef_gramMatrix`, `inner_eq`) and `New.TwistedLattice.integralVectors`; `New.TwistedLattice.IndexLe` (using `New.PrimePadicIso.Carries`), `New.TwistedLattice.CovolumeLe`, `New.TwistedLattice.normSqAt`, `New.TwistedLattice.volume` (Definition 2; the code defines \(Z(\xi)\) as the square of the `normDet` of \(\Theta_\xi\), and `New.TwistedLattice.volume_eq_det_adjoint_comp` says that it equals \(\det(\Theta_\xi^*\Theta_\xi)\)); `New.det_gram_comp` (Lemma 4 (b), in `Lib/General/LinearAlgebra/GramDeterminant.lean`) and `New.TwistedLattice.volume_ne_zero`; `New.TwistedLattice.CovolumeLe.sumElim` (Lemma 5); `New.TwistedLattice.map_inner_lift_one` and `New.TwistedLattice.CovolumeLe.norm_map_det_gram_le` (Lemma 6); `New.TwistedLattice.norm_det_mul_det_gram_le_one`, `New.TwistedLattice.exists_matrix_elim_mem_lattice`, `New.TwistedLattice.norm_pow_mul_det_gram_le` (Lemma 7 (a)); `New.TwistedLattice.heightLe_pow_mul_det_gram` (Lemma 7 (b)); `New.TwistedLattice.covolume_add_index_nonneg` (Theorem 3); `New.TwistedLattice.IndexLe.sumElim`, `New.TwistedLattice.indexLe_card_mul`, `New.TwistedLattice.indexLe_of_colengthDvd` (Lemma 8, used in `New.Data.indexLe_of_mem_image_normalizedPoincare` and `New.Data.indexLe_normalizedPoincare`, in `New/Reduction/ShortAndEnough.lean`).
- The assumptions of Theorem 3 and their Lean names: 1 is `h_inj`; 2 is `h_indep` and `h_card`; 3 is `hθ` (\(\xi_\iota\) is `θ ι`); 4 is `hc`; 5 is `hδ`; 6 is `hγ_ne`; 7 is `hz_int`; 8 is `hz_short`; 9 is `hγ` (\(b_{\mathrm{den}}\) is `b_denom`); 10 is `hZ` (\(b_{\mathrm{vol}}\) is `b_volume`). The twists are indexed by prime places (`θ : PrimePadicIso → T`), not by primes; \(\gamma\) is a function of the twist.
- The application: `New.Data.integral_forms_long` (Theorem C, in `New/Determinant/Twist/LongForms.lean`), `New.Data.targetLattice` and `New.Data.volume_targetLattice` (in `New/Reduction/IntegralTargetForms.lean`), `New.Data.exists_span_isAuxiliaryForm_eq_top`, `New.Data.mul_completion_cost_le`, `New.Data.heightLe_chainDeterminant_one_div`; the \(Z(\xi)\) of the target lattice is `New.Data.chainDeterminant` (in `New/Determinant/Chain/NormOfChain.lean`).
- Liu, *The Rhythm of Primes*, §7.3, Definitions 7.7 and 7.8, equation (7.1), Lemmas 7.9–7.12 and Corollary 7.13, pp. 26–27; §7.4, Theorem 7.14, p. 28; the proofs above follow it. Rubinstein, *An outline of the shortened proof*, Step 8, “A Gram determinant”, and Step 14 (Theorem C; it says that the twist may depend on \(\iota\)).
- Related work (size against divisibility for determinants): J.-B. Bost, *Algebraic leaves of algebraic foliations over number fields*, Publ. Math. IHÉS 93 (2001); M. Laurent, *Linear forms in two logarithms and interpolation determinants*, Acta Arith. 66 (1994).
