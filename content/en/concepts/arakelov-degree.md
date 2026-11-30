## Definition

Let \(\overline E\) be a Hermitian vector bundle of rank \(r\) over a number field \(K\) ([[hermitian-lattices]]). Choose \(s_1,\dots,s_r\in E\) forming a \(K\)-basis of \(E_K=E\otimes K\). The **Arakelov degree** of \(\overline E\) is
\[
\widehat{\deg}\,\overline E=\log\#\bigl(E/(\mathcal O_Ks_1+\dots+\mathcal O_Ks_r)\bigr)-\sum_{\sigma\colon K\to\mathbb C}\log\|s_1\wedge\dots\wedge s_r\|_\sigma ,
\]
where the norm on \(\Lambda^rE_\sigma\) is induced by \(\|\cdot\|_\sigma\), that is, \(\|s_1\wedge\dots\wedge s_r\|_\sigma^2\) is the Gram determinant of the \(s_i\) for \(\|\cdot\|_\sigma\). The sum runs over all \(n_K\) embeddings, so a complex place is counted twice. The **normalised degree** is \(\widehat{\deg}\,\overline E/n_K\); it is invariant under base change. Slopes are in [[bost-slope-inequality]].

Proposition. (a) \(\widehat{\deg}\,\overline E\) does not depend on the choice of the \(s_i\), and \(\widehat{\deg}\,\overline E=\widehat{\deg}\,\det\overline E\).

(b) For \(K=\mathbb Q\), \(\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E)\) ([[covolume-gram-determinant]]).

(c) (Additivity) If \(F\subset E\) is saturated, with the metrics of the sub-bundle and the quotient bundle, then \(\widehat{\deg}\,\overline E=\widehat{\deg}\,\overline F+\widehat{\deg}\,\overline{E/F}\).

(d) (Modification at finite places) If \(F\subset E\) has the same rank and the restricted metrics, then \(\widehat{\deg}\,\overline F=\widehat{\deg}\,\overline E-\log\#(E/F)\). For a fractional ideal \(\mathfrak a\), with \(\mathfrak aE\subset E_K\) carrying the same metrics, \(\widehat{\deg}\,\overline{\mathfrak aE}=\widehat{\deg}\,\overline E-r\log N(\mathfrak a)\). In particular \(\widehat{\deg}\,\overline{\mathfrak p^{-k}E}=\widehat{\deg}\,\overline E+rk\log N(\mathfrak p)\).

(e) (Scaling, duality, restriction of scalars) Replacing \(\|\cdot\|_\sigma\) by \(e^{-t_\sigma}\|\cdot\|_\sigma\) (with \(t_{\bar\sigma}=t_\sigma\)) raises the degree by \(r\sum_\sigma t_\sigma\); \(\widehat{\deg}\,\overline{E^\vee}=-\widehat{\deg}\,\overline E\); and \(\widehat{\deg}\,\pi_*\overline E=\widehat{\deg}\,\overline E-\tfrac r2\log|d_K|\).

## Proof

(a): Let \(s'=sA\) with \(A\in\mathrm{GL}_r(K)\). Suppose first that \(A\) has entries in \(\mathcal O_K\). Then \(\bigoplus\mathcal O_Ks'_i\) has index \(|N_{K/\mathbb Q}(\det A)|\) in \(\bigoplus\mathcal O_Ks_i\), so the first term grows by \(\log|N_{K/\mathbb Q}(\det A)|\); and \(s'_1\wedge\dots\wedge s'_r=\det A\cdot s_1\wedge\dots\wedge s_r\), so the second term grows by \(\sum_\sigma\log|\sigma(\det A)|\), which is also \(\log|N_{K/\mathbb Q}(\det A)|\). The two cancel. For general \(A\), take a non-zero integer \(m\) such that \(mA^{-1}\) has entries in \(\mathcal O_K\); then \(ms\) lies in both \(\bigoplus\mathcal O_Ks_i\) and \(\bigoplus\mathcal O_Ks'_i\), and comparing \(s\) and \(s'\) with \(ms\) reduces to the case of integral matrices. This cancellation is the product formula. The second sentence is immediate from the definition.

(b): Take the \(s_i\) to be a basis of \(E\); the first term is \(0\) and the second is \(\log\operatorname{covol}\).

(c): Take a \(K\)-basis \(s_1,\dots,s_k\) inside \(F\) and \(t_{k+1},\dots,t_r\in E\) whose images form a basis of \((E/F)_K\). Since \(F=E\cap F_K\), the index splits as the product of the indices for \(F\) and for \(E/F\); at each \(\sigma\), as in [[covolume-gram-determinant]], \(\|s\wedge t\|_\sigma=\|s\|_\sigma\|\bar t\|_\sigma\).

(d): Take the \(s_i\) in \(F\) in the definition; the second term is unchanged and the first changes by \(\log\#(E/F)\). For an integral ideal \(\mathfrak a\), \(\#(E/\mathfrak aE)=N(\mathfrak a)^r\) (locally \(E\) is free); a fractional ideal is a quotient of two integral ones.

(e): The first two statements are direct computations from the definition. For the last one, take a \(K\)-basis \(s_1,\dots,s_r\) inside \(E\), \(S=\bigoplus\mathcal O_Ks_i\), and an integral basis \(\omega_1,\dots,\omega_n\) of \(\mathcal O_K\). The \(\omega_js_i\) form a \(\mathbb Z\)-basis of \(S\), and \(\langle\omega_js_i,\omega_ls_k\rangle=\sum_\sigma\sigma(\omega_j)\overline{\sigma(\omega_l)}\,h_\sigma(s_i,s_k)\) (the sum is real by the invariance under conjugation). So the Gram matrix is \(C^{\mathsf T}D\bar C\), where \(C=(\sigma(\omega_j))_{\sigma,j}\otimes I_r\) and \(D\) is block diagonal with blocks \((h_\sigma(s_i,s_k))_{i,k}\). Since \(|\det(\sigma(\omega_j))|^2=|d_K|\) ([[discriminant-different]]),
\[
\operatorname{covol}(\pi_*\overline S)^2=|\det C|^2\det D=|d_K|^r\prod_\sigma\|s_1\wedge\dots\wedge s_r\|_\sigma^2 .
\]
Moreover \(\operatorname{covol}(\pi_*\overline E)=\operatorname{covol}(\pi_*\overline S)/\#(E/S)\) (index formula); take \(-\log\) and compare with the definition of the degree. ∎

## Examples

\(\overline{\mathcal O}_K\): with \(s=1\) the degree is \(0\). The ideal \(\mathfrak a=(2+i)\) of \(\mathbb Z[i]\): with \(s=2+i\) the index is \(1\) and \(\sum_\sigma\log|\sigma(2+i)|=2\log\sqrt5\), so \(\widehat{\deg}\,\overline{\mathfrak a}=-\log5=-\log N(\mathfrak a)\).

A line bundle that is not principal: \(\mathfrak p_2=(2,1+\sqrt{-5})\) in \(\mathbb Z[\sqrt{-5}]\) ([[ring-of-integers]]). With \(s=2\): \(\#(\mathfrak p_2/2\mathcal O_K)=4/2=2\) and \(\sum_\sigma\log|\sigma(2)|=2\log2\), so the degree is \(\log2-2\log2=-\log2\). With \(s=1+\sqrt{-5}\): \(\#(\mathfrak p_2/(1+\sqrt{-5}))=6/2=3\) and \(\sum_\sigma\log|\sigma(s)|=\log6\), so the degree is \(\log3-\log6=-\log2\). Both choices give the same value \(-\log N(\mathfrak p_2)\), in agreement with (a) and (d).

Restriction of scalars: for \(K=\mathbb Q(\sqrt{-7})\), \(\pi_*\overline{\mathcal O}_K\) has covolume \(\sqrt7\) and degree \(-\tfrac12\log7=0-\tfrac12\log|d_K|\). The lattice \(D_4\) of [[hermitian-lattices]] is a sublattice of index \(2\) in \(\mathbb Z[i]^2\), so by (d) its degree is \(0-\log2\).

## Role in this problem

The main line does not use the Arakelov degree by name; it uses two bounds instead, named as in [[gram-determinant-squeeze]]. The covolume bound \(c\) is an upper bound for the logarithm of the Gram determinant of a family at every conjugate, that is, for the logarithm of the squared covolume. The index bound \(\delta\) is an upper bound for \(\sum_\ell\delta_\ell\log\ell\), where \(\delta_\ell\ge0\) and at every prime ideal above \(\ell\) some matrix that makes the family integral has determinant of absolute value at least \(\ell^{-\delta_\ell}\). Both are only bounds, not equal to the quantities they bound. They are related to the degree as follows. Let \(F\) be a number field such that complex conjugation commutes with every embedding of \(F\), let \(G\) be a positive definite integral symmetric matrix, let \(v_1,\dots,v_n\in F^N\) be linearly independent, and let \(\overline S\) be \(S=\bigoplus_i\mathcal O_Fv_i\) with \(\|x\|_\sigma^2={}^t\overline{\sigma x}\,G\,\sigma x\). By definition \(\widehat{\deg}\,\overline S=-\tfrac12\sum_\sigma\log\operatorname{Gram}(\sigma v)\). The proof of Theorem 1 (b) there gives \(\sum_\sigma\log\operatorname{Gram}(\sigma v)\ge-2[F:\mathbb Q]\,\delta\), that is,
\[
\frac{\widehat{\deg}\,\overline S}{[F:\mathbb Q]}\le\delta ,
\]
the normalised degree is at most \(\delta\); with \(\operatorname{Gram}(\sigma v)\le e^c\) this is \(c+2\delta\ge0\). For \(\delta=0\) it says that submodules of an integral Hermitian lattice have non-positive degree (Proposition (b) of [[hermitian-lattices]]). The main line does not write it as a degree because at each prime \(\ell\) it reads integrality through another twist, and the twisted and untwisted maps do not give metrics on one and the same module ([[twist-for-each-prime]]).

## Sources

- Bost 1996; Gaudron 2008; Bost 2020 (the Arakelov degree, additivity, duality and restriction of scalars); Neukirch 1999 (metrised modules and their degrees).
- The code of the main line has no Arakelov degree; what is compared above is `New.TwistedLattice.CovolumeLe`, `New.TwistedLattice.IndexLe` (whose `e l` is the \(\delta_\ell\) above) and `New.TwistedLattice.covolume_add_index_nonneg` (in `New/Reduction/Lattices/TwistedLattice.lean`, commit `72fead10`).
- Liu, *The Rhythm of Primes*, §7.3, Definition 7.8 and Corollary 7.13, pp. 26–27; Theorem 7.14 (`New.TwistedLattice.covolume_add_index_nonneg`), p. 28.
