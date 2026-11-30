## Statement

Let \(F\subset\mathbb C\) be a number field that complex conjugation maps to itself and on which complex conjugation commutes with every embedding \(\sigma\colon F\to\mathbb C\); for instance a totally real field, or a CM field such as \(K(\zeta)\). Let \(G\in M_N(\mathbb Z)\) be a symmetric positive definite matrix, and \(\langle v,w\rangle={}^t\bar v\,G\,w\) on \(\mathbb C^N\). For a family \(v=(v_1,\dots,v_n)\) in \(\mathbb C^N\) put
\[
\operatorname{Gram}(v)=\det\bigl(\langle v_i,v_k\rangle\bigr)_{1\le i,k\le n}.
\]
For \(v_i\in F^N\) and an embedding \(\sigma\), \(\sigma v_i\) is the vector obtained by applying \(\sigma\) to the coordinates. For a prime ideal \(\mathfrak p\) of \(F\) above the prime \(\ell\), let \(\mathcal O_{\mathfrak p}\subset F\) be the ring of elements of non-negative \(\mathfrak p\)-adic valuation, and normalise \(|z|_{\mathfrak p}=\ell^{-v_{\mathfrak p}(z)/e_{\mathfrak p}}\), so that \(|\ell|_{\mathfrak p}=\ell^{-1}\); here \(e_{\mathfrak p}\) and \(f_{\mathfrak p}\) are the ramification index and the residue degree.

**Definition**. Let \(v_1,\dots,v_n\in F^N\).

- The family has **covolume at most \(c\)** if \(\operatorname{Gram}(\sigma v)\le e^c\) for every embedding \(\sigma\colon F\to\mathbb C\).
- The family has **index at most \(\delta\)** if there are real numbers \(\delta_\ell\ge0\), one for each prime \(\ell\), with \(\sum_\ell\delta_\ell\log\ell\le\delta\), and for every prime ideal \(\mathfrak p\mid\ell\) a matrix \(u\in M_n(\mathcal O_{\mathfrak p})\) with \(|\det u|_{\mathfrak p}\ge\ell^{-\delta_\ell}\) such that the vectors \(\sum_ku_{ik}v_k\) have coordinates in \(\mathcal O_{\mathfrak p}\).

The covolume measures the family at the archimedean places, through the Gram determinant of every conjugate; the index measures how far it is from having integral coordinates. A family with coordinates in the ring of integers of \(F\) has index at most \(0\). This page follows the naming of the code: “covolume at most \(c\)” means that the Gram determinant of every conjugate is at most \(e^c\), so \(c\) bounds the logarithm of the squared covolume; on [[bost-slope-inequality]], \(\operatorname{covol}\) is the square root of the Gram determinant.

**Theorem 1** (a Gram determinant from both sides). Let \(v_1,\dots,v_n\in F^N\) be linearly independent.

(a) If \(\langle\sigma v_i,\sigma v_i\rangle\le e^\beta\) for every \(i\) and every embedding \(\sigma\), then the family has covolume at most \(n\beta\).

(b) If the family has covolume at most \(c\) and index at most \(\delta\), then \(c+2\delta\ge0\).

**Corollary 2** (divisibility against size for a family). Let \(v_1,\dots,v_n\in F^N\) be linearly independent with \(\langle\sigma v_i,\sigma v_i\rangle\le e^\beta\) for every \(i\) and \(\sigma\), and let \(Q\ge1\) be an integer such that the family \(v_1/Q,\dots,v_n/Q\) has index at most \(\delta\). Then
\[
\log Q\le\frac\beta2+\frac\delta n .
\]

The upper bound (a) comes from the sizes of the vectors, the lower bound (b) from their integrality. Corollary 2 is Chebyshev's principle for a family: the logarithm of a common divisor \(Q\) of short vectors is at most the bound \(\beta/2\) for the logarithm of their length plus the index \(\delta/n\) per vector. For \(n=1\), \(F=\mathbb Q\) and \(G=(1)\) it says that an integer \(Q\) dividing a non-zero integer \(v\) satisfies \(\log Q\le\log|v|\).

## Proof

**Lemma 3** (Hadamard). For a positive semidefinite hermitian matrix \(A\), \(\det A\le\prod_ia_{ii}\).

*Proof.* If \(\det A=0\) there is nothing to prove. Otherwise \(A\) is positive definite and \(a_{ii}>0\). With \(D=\operatorname{diag}(a_{ii}^{-1/2})\), the matrix \(B=DAD\) is positive definite with diagonal entries \(1\); its eigenvalues \(\lambda_j>0\) have sum \(\operatorname{tr}B=n\), so \(\det B=\prod\lambda_j\le\bigl(\tfrac1n\sum\lambda_j\bigr)^n=1\), and \(\det A=\det B\prod_ia_{ii}\). \(\blacksquare\)

**Lemma 4** (product formula). For \(z\in F^\times\),
\[
\sum_{\sigma\colon F\to\mathbb C}\log|\sigma z|+\sum_{\mathfrak p}e_{\mathfrak p}f_{\mathfrak p}\log|z|_{\mathfrak p}=0 ,
\]
the second sum running over the prime ideals of \(F\), with only finitely many non-zero terms.

*Proof.* The first sum is \(\log|N_{F/\mathbb Q}(z)|\). For a prime \(\ell\), \(\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}\log|z|_{\mathfrak p}=-\sum_{\mathfrak p\mid\ell}f_{\mathfrak p}v_{\mathfrak p}(z)\log\ell\), and \(\sum_{\mathfrak p\mid\ell}f_{\mathfrak p}v_{\mathfrak p}(z)\) is the exponent of \(\ell\) in the norm of the fractional ideal \(z\mathcal O_F\), which is \(|N_{F/\mathbb Q}(z)|\). So the identity is \(\log|q|=\sum_\ell v_\ell(q)\log\ell\) for the rational number \(q=N_{F/\mathbb Q}(z)\). \(\blacksquare\)

**Lemma 5** (conjugates and valuations of a Gram determinant). Let \(v_1,\dots,v_n\in F^N\) and \(\Delta=\operatorname{Gram}(v)\).

(a) \(\sigma(\Delta)=\operatorname{Gram}(\sigma v)\) for every embedding \(\sigma\).

(b) Let \(\mathfrak p\) be a prime ideal and \(\bar{\mathfrak p}\) its complex conjugate. If \(u\in M_n(\mathcal O_{\mathfrak p})\) carries \(v\) to vectors with coordinates in \(\mathcal O_{\mathfrak p}\) and \(u'\in M_n(\mathcal O_{\bar{\mathfrak p}})\) carries \(v\) to vectors with coordinates in \(\mathcal O_{\bar{\mathfrak p}}\), then \(|\overline{\det u'}|_{\mathfrak p}\,|\Delta|_{\mathfrak p}\,|\det u|_{\mathfrak p}\le1\).

*Proof.* (a) Since \(\sigma(\bar z)=\overline{\sigma(z)}\) for \(z\in F\) and \(G\) is rational, \(\sigma\langle v_i,v_k\rangle={}^t\overline{\sigma v_i}\,G\,\sigma v_k=\langle\sigma v_i,\sigma v_k\rangle\), and \(\sigma\) commutes with determinants. (b) Put \(w_i=\sum_ku_{ik}v_k\) and \(w'_i=\sum_ku'_{ik}v_k\). Complex conjugation maps \(\mathcal O_{\bar{\mathfrak p}}\) onto \(\mathcal O_{\mathfrak p}\), so \(\overline{w'_i}\) and \(w_k\) have coordinates in \(\mathcal O_{\mathfrak p}\), and so has \(\langle w'_i,w_k\rangle={}^t\overline{w'_i}\,G\,w_k\), because \(G\) is integral. The matrix \(\bigl(\langle w'_i,w_k\rangle\bigr)\) is \(\bar u'\bigl(\langle v_i,v_k\rangle\bigr){}^tu\), so its determinant \(\overline{\det u'}\,\Delta\,\det u\) lies in \(\mathcal O_{\mathfrak p}\). \(\blacksquare\)

*Proof of Theorem 1.* (a) For each \(\sigma\), \(\bigl(\langle\sigma v_i,\sigma v_k\rangle\bigr)\) is the Gram matrix of a family for the positive definite form \(G\), hence positive semidefinite, and Lemma 3 gives \(\operatorname{Gram}(\sigma v)\le\prod_i\langle\sigma v_i,\sigma v_i\rangle\le e^{n\beta}\).

(b) Let \(\Delta=\operatorname{Gram}(v)\). For each \(\sigma\), the vectors \(\sigma v_i\) are linearly independent over \(\sigma(F)\), hence over \(\mathbb C\), and \(G\) is positive definite, so \(\operatorname{Gram}(\sigma v)>0\); by Lemma 5 (a), \(\Delta\ne0\) and \(\log|\sigma\Delta|\le c\). Let \(\mathfrak p\) lie over \(\ell\). The conjugate \(\bar{\mathfrak p}\) also lies over \(\ell\), so the index provides \(u\) at \(\mathfrak p\) and \(u'\) at \(\bar{\mathfrak p}\) with \(|\det u|_{\mathfrak p}\ge\ell^{-\delta_\ell}\) and \(|\overline{\det u'}|_{\mathfrak p}=|\det u'|_{\bar{\mathfrak p}}\ge\ell^{-\delta_\ell}\). Lemma 5 (b) gives \(|\Delta|_{\mathfrak p}\le\ell^{2\delta_\ell}\). Since \(\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}=[F:\mathbb Q]\), Lemma 4 gives
\[
0=\sum_\sigma\log|\sigma\Delta|+\sum_\ell\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}\log|\Delta|_{\mathfrak p}\le[F:\mathbb Q]\Bigl(c+2\sum_\ell\delta_\ell\log\ell\Bigr)\le[F:\mathbb Q]\,(c+2\delta) .\qquad\blacksquare
\]

*Proof of Corollary 2.* The vectors \(w_i=v_i/Q\) satisfy \(\langle\sigma w_i,\sigma w_i\rangle\le e^{\beta-2\log Q}\), so by (a) they have covolume at most \(n(\beta-2\log Q)\), and (b) gives \(n(\beta-2\log Q)+2\delta\ge0\). \(\blacksquare\)

The factor \(2\) in front of the index has an elementary source: a change of the family by a matrix multiplies the Gram determinant by two determinants, \(\det u\) and \(\overline{\det u'}\). The formal statements are formulated for vectors with complex coordinates: prime ideals are replaced by the isomorphisms \(\iota\colon\mathbb C\to\overline{\mathbb Q}_\ell\), embeddings by the automorphisms of \(\mathbb C\), and the norm of the Gram determinant by a height of the family of numbers it defines ([[height-of-family]], [[product-formula]]). An automorphism of \(\mathbb C\) need not commute with complex conjugation, so the analogue of Lemma 5 (a) pairs \(\sigma\) with \(z\mapsto\overline{\sigma(\bar z)}\) and uses the Cauchy–Schwarz inequality in the exterior power. The proofs follow the same three steps.

## Examples

*One vector: the lemniscate.* The lemniscate sine \(\operatorname{sl}\) is the solution of \(\operatorname{sl}''=-2\operatorname{sl}^3\) with \(\operatorname{sl}(0)=0\), \(\operatorname{sl}'(0)=1\); it satisfies \(\operatorname{sl}'^2=1-\operatorname{sl}^4\) and inverts \(t\mapsto\int_0^t du/\sqrt{1-u^4}\). The curve \(y^2=1-x^4\) has complex multiplication by \(\mathbb Z[i]\), and the primes inert in \(\mathbb Q(i)\) are the primes \(p\equiv3\pmod4\) ([[complex-multiplication]]). Put \(A_n=\operatorname{sl}^{(n)}(0)\).

**Proposition 6**. (a) \(A_n\in\mathbb Z\); \(A_n=0\) if \(n\not\equiv1\pmod4\), and \((-1)^{(n-1)/4}A_n>0\) if \(n\equiv1\pmod4\). The first values are \(A_1=1\), \(A_5=-12\), \(A_9=3024\), \(A_{13}=-4390848\).

(b) For every odd prime \(p\) and every \(a\ge1\), \(A_{a+p-1}\equiv A_pA_a\pmod p\); moreover \(A_p\equiv0\pmod p\) if \(p\equiv3\pmod4\), and \(A_p\equiv(-1)^{(p-1)/4}\binom{(p-1)/2}{(p-1)/4}\not\equiv0\pmod p\) if \(p\equiv1\pmod4\). In particular \(p\mid A_n\) for every prime \(p\equiv3\pmod4\) and every \(n\ge p\).

*Proof.* (a) Let \(\mathcal D\) be the derivation of \(\mathbb Z[x,y]\) with \(\mathcal Dx=y\) and \(\mathcal Dy=-2x^3\). Substituting \(x=\operatorname{sl}\), \(y=\operatorname{sl}'\) turns \(\mathcal D\) into \(d/dz\), so \(A_n\) is the value of \(\mathcal D^nx\) at \((0,1)\), an integer. Give \(x\) the weight \(1\) and \(y\) the weight \(0\) in \(\mathbb Z/4\); then \(\mathcal D\) lowers the weight by \(1\), because \(\mathcal D(x^ay^b)=ax^{a-1}y^{b+1}-2bx^{a+3}y^{b-1}\) and \(a+3\equiv a-1\). So \(\mathcal D^nx\) has weight \(1-n\), and at \((0,1)\) only the monomials \(y^b\), of weight \(0\), survive; hence \(A_n=0\) unless \(n\equiv1\pmod4\). Writing \(\operatorname{sl}=z+\alpha z^5+\beta z^9+\gamma z^{13}+\cdots\) and comparing the coefficients of \(z^3,z^7,z^{11}\) in \(\operatorname{sl}''=-2\operatorname{sl}^3\) gives \(20\alpha=-2\), \(72\beta=-6\alpha\), \(156\gamma=-6(\beta+\alpha^2)\), so \(\alpha=-\tfrac1{10}\), \(\beta=\tfrac1{120}\), \(\gamma=-\tfrac{11}{15600}\), and \(A_n=n!\) times the coefficient of \(z^n\). The sign: put \(g(t)=e^{-\pi i/4}\operatorname{sl}(e^{\pi i/4}t)\). Then \(g''=2g^3\), \(g(0)=0\), \(g'(0)=1\), and the coefficient \(g_n=e^{\pi i(n-1)/4}A_n/n!\) of \(t^n\) in \(g\) is \((-1)^kA_n/n!\) for \(n=4k+1\). Comparing the coefficients of \(t^{4k-1}\) in \(g''=2g^3\) gives \((4k+1)4k\,g_{4k+1}=2\sum g_{i}g_{j}g_{l}\), the sum over \(i+j+l=4k-1\); by induction on \(k\) the terms on the right are non-negative, and one of them is the positive term \(g_1^2g_{4k-3}\), so \(g_{4k+1}>0\).

(b) Let \(Y=(1-x^4)^{1/2}\in\mathbb F_p[\![x]\!]\), with constant term \(1\), and \(D=Y\,d/dx\), so that \(Dx=Y\) and \(DY=YY'=-2x^3\). The ring homomorphism \(\mathbb Z[x,y]\to\mathbb F_p[\![x]\!]\), \(x\mapsto x\), \(y\mapsto Y\), carries \(\mathcal D\) to \(D\), as both agree on \(x\) and \(y\); hence \(A_n\equiv(D^nx)(0)\pmod p\).

Since \(\binom pi\equiv0\) for \(0<i<p\), Leibniz's rule shows that \(D^p\) is a derivation. A computation gives \(D(Yx^k)=kx^{k-1}-(k+2)x^{k+3}\), hence \(D^2(Yx^k)=Y\bigl(k(k-1)x^{k-2}-(k+2)(k+3)x^{k+2}\bigr)\); starting from \(Dx=Y\), induction gives \(D^{2r+1}x=YP_r(x)\) with \(\deg P_r\le2r\). So \(D^px=YP\) with \(\deg P\le p-1\). Applying \(D^p\) to \(Y^2=1-x^4\) gives \(2Y\,D^pY=-4x^3\,YP\), so \(D^pY=-2x^3P\). As \(D\) and \(D^p\) commute, \(D(YP)=D^p(Dx)=D^pY\); since \(D(YP)=-2x^3P+(1-x^4)P'\), this gives \((1-x^4)P'=0\), so \(P'=0\), and with \(\deg P\le p-1\) the polynomial \(P\) is a constant \(\kappa\). The derivations \(D^p\) and \(\kappa D\) agree on \(x\) and \(Y\), hence on \(\mathbb F_p[x,Y]\). Evaluating at \(0\), where \(Y=1\), gives \(\kappa\equiv A_p\) and \(A_{a+p-1}\equiv\bigl(D^{a-1}D^px\bigr)(0)=\kappa A_a\).

To compute \(\kappa\), write \(Y^{-1}=\sum_jb_jx^j\) and \(\Phi=\sum_{j=0}^{p-2}b_jx^{j+1}/(j+1)\in\mathbb F_p[x]\). Then \(D\Phi=Y\bigl(Y^{-1}-\sum_{j\ge p-1}b_jx^j\bigr)=1-b_{p-1}x^{p-1}+O(x^p)\). Each application of \(D\) lowers the order of vanishing at \(0\) by at most one, and \(D^{p-1}(x^{p-1})\) has the value \((p-1)!\) at \(0\); so \((D^p\Phi)(0)=-b_{p-1}(p-1)!\equiv b_{p-1}\) by Wilson's theorem, while \(D^p\Phi=\kappa D\Phi\) has the value \(\kappa\) at \(0\). Finally \(Y^{-1}=\sum_r\binom{2r}r4^{-r}x^{4r}\), so \(b_{p-1}=0\) if \(p\equiv3\pmod4\); for \(p=4r+1\), \(b_{p-1}=\binom{2r}r4^{-r}=(-1)^r\binom{-1/2}r\equiv(-1)^r\binom{2r}r\pmod p\), because \(-\tfrac12\equiv2r\), and this is not divisible by \(p\) since \(2r<p\). For \(p\equiv3\pmod4\) and \(n\ge p\), take \(a=n-p+1\). \(\blacksquare\)

By hand: \(A_5=-2^2\cdot3\), \(A_9=2^4\cdot3^3\cdot7\), \(A_{13}=-2^6\cdot3^4\cdot7\cdot11^2\). The primes \(p\equiv3\pmod4\) up to \(n\) divide \(A_n\), as (b) says. For \(p=5\), (b) predicts \(A_5\equiv-\binom21=-2\), \(A_9\equiv A_5^2\equiv4\) and \(A_{13}\equiv A_5A_9\equiv2\pmod5\), which the values confirm; for \(p=13\) it predicts \(A_{13}\equiv-\binom63\equiv6\pmod{13}\), again in agreement. A prime \(p\equiv1\pmod4\) can divide some \(A_n\) (the remainder of \(n\) modulo \(p-1\) decides), but it does so sporadically; the inert primes divide systematically, and to a high power:

**Theorem 7** (stated, not proved here). For every prime \(p\equiv3\pmod4\) and every \(a\ge1\), \(p^{\lfloor ap/(p^2-1)\rfloor}\) divides \(A_a\).

The exponent comes from supersingular reduction. For odd \(p\), the addition law of \(\operatorname{sl}\) is a formal group over the \(p\)-integral rationals with exponential \(\operatorname{sl}\), and for \(p\equiv3\pmod4\) its height is \(2\). Heuristically, the factor \(a!\) in \(A_a\) contributes about \(\tfrac a{p-1}\) to the valuation, the \(a\)-th coefficient of the exponential of a formal group of height \(2\) loses about \(\tfrac a{p^2-1}\), and the difference is \(\tfrac{ap}{p^2-1}\) ([[formal-groups-height]]). This book has not checked a proof of the exact form with the floor. The case \(\lfloor ap/(p^2-1)\rfloor=1\) is Proposition 6 (b), since that floor is at least \(1\) exactly when \(a\ge p\). The values above agree with it: \(\lfloor13\cdot3/8\rfloor=4\) and \(\lfloor13\cdot7/48\rfloor=1\) are the exponents of \(3\) and \(7\) in \(A_{13}\), and \(\lfloor13\cdot11/120\rfloor=1\) is below the exponent \(2\) of \(11\). Moreover
\[
\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
contains only odd powers of \(p\): these are exactly the prime powers on which the weight \(1-\chi_{-4}(p^h)\) is \(2\) and not \(0\). For \(\mathbb Q(i)\) this is the weight \(1-\chi_d(n)\) of the prime remainder ([[one-sided-criterion]]).

*What one vector gives.* Grant Theorem 7. Take \(a\equiv1\pmod4\), and let \(P_a=\prod_{p\equiv3\,(4)}p^{\lfloor ap/(p^2-1)\rfloor}\). By Proposition 6 (a), \(A_a\ne0\), so the single vector \(v_1=A_a\) is linearly independent. Apply Corollary 2 with \(F=\mathbb Q\), \(N=n=1\), \(G=(1)\), \(v_1=A_a\) and \(Q=P_a\): the number \(A_a/P_a\) is an integer, so the index is \(0\), and \(\log P_a\le\log|A_a|\). The function \(\operatorname{sl}\) is holomorphic on the disc \(|z|<\varpi/\sqrt2\), where \(\varpi=2\int_0^1dt/\sqrt{1-t^4}=2.622\ldots\) (its poles nearest to \(0\) are \((\pm1\pm i)\varpi/2\)), so Cauchy's estimate on the circle \(|z|=1\) gives \(\log|A_a|\le\log a!+O(1)\). Since \(\lfloor ap/(p^2-1)\rfloor\ge a/p-1\) and \(\theta(a)<a\log4\), for \(a\equiv1\pmod4\)
\[
\sum_{\substack{p\le a\\ p\equiv3\,(4)}}\frac{\log p}p\le\log a+O(1).
\]
The left side does not decrease with \(a\), and every \(a\ge1\) has an \(a'\equiv1\pmod4\) with \(a\le a'\le a+3\), so this holds for all \(a\ge1\). The truth is \(\tfrac12\log a+O(1)\), by Mertens's theorem for primes in progressions, a consequence of \(L(1,\chi_{-4})\ne0\) ([[mertens-estimates]], [[dirichlet-theorem-primes-ap]]). One vector loses half of the main term: \(\log|A_a|\) is about \(a\log a\), while the inert primes account for about \(\tfrac a2\log a\), and the rest of \(A_a\) is a cofactor made of other primes, about which "a non-zero integer is at least \(1\)" says nothing. Measured in the Gaussian norm \(\|\sum c_jz^j\|^2=\sum|c_j|^2j!\), the one-term vector \(\tfrac{A_a}{a!}z^a\) has squared length \(A_a^2/a!\), whose logarithm agrees with \(2\log P_a\) to leading order, \(a\log a\); but \(A_a^2/a!\) is not an integer, and no inequality follows for a single derivative.

## Role in this problem

The main inequality is Theorem 1 applied to the lifts of target forms, with one change on each side ([[main-inequality]]).

- *Upper bound.* Theorem A gives a spanning set of integral source forms whose images in the target have lifts of squared norm at most \(\exp(h-m\,\mathrm{rem}+fa\log^4b)\) at every conjugate, where \(h\) is the main amount; by (a), a family of \(n\) of them has covolume at most \(n(h-m\,\mathrm{rem}+fa\log^4b)\) ([[hadamard-inequality]]). The remainder enters because divisibility at the non-split primes below \(x_1\) has been divided out, as \(Q\) is in Corollary 2.
- *Lower bound.* Part (b) gives only \(c+2\delta\ge0\): in the lemniscate model, "the cofactor is at least \(1\)". Theorem C replaces \(0\) by \(D(h-3fa\log^4b)\), where \(D\) is the dimension of the target. The product formula is applied to the Gram determinant of the lifts of a basis \(w\) of the target, and at each prime \(\ell\) the valuation is read through a chain \(\Theta_{\xi_\ell}\) twisted by a character allowed at \(\ell\); since \(\operatorname{Gram}(\Theta_\xi w)=Z(\xi)\operatorname{Gram}(w)\), the untwisted determinant is \(Z(1)/Z(\xi_\ell)\) times the twisted one, and the height of \(Z(1)/Z(\xi_\ell)\) is about \(-Dh\) ([[twist-for-each-prime]]).

With \(h\) on both sides, the main amount cancels and the remainder is left. The analogy between \(h\) and the logarithm of the cofactor in the lemniscate model is only an analogy: the main amount is an explicit sum of sizes less guaranteed divisibilities ([[main-amount]]), and it is never evaluated.

## Sources

- Lean, compared at commit `72fead10`: `New.TwistedLattice.CovolumeLe` and `New.TwistedLattice.IndexLe` (the definitions, for complex coordinates and prime places; `CovolumeLe y c` says that the Gram determinant has absolute value at most \(e^c\)); `New.TwistedLattice.covolumeLe_of_normSqAt_le` (Theorem 1 (a)); `New.TwistedLattice.CovolumeLe.norm_map_det_gram_le` (Lemma 5 (a) for automorphisms of \(\mathbb C\)); `New.TwistedLattice.norm_det_mul_det_gram_le_one` and `New.TwistedLattice.heightLe_pow_mul_det_gram` (Lemma 5 (b) and the bound \(2\delta\)); `New.log_product_formula`, `New.HeightLe.nonneg_of_one` and `New.HeightLe.neg_le_of_norm_map_le` (Lemma 4 and the conclusion); `New.TwistedLattice.covolume_add_index_nonneg` (the version with a twist for each prime. With the trivial twist at every prime and no completing vectors, the ratio \(Z(1)/Z(\xi_\iota)\) is \(1\) and its conclusion is Theorem 1 (b); this further needs the trivial twist to be allowed at every prime (hypothesis `hθ`), \(y\) to be a basis of \(V\) (`h_card`), and every \(\Theta_\xi\) to be injective (`h_inj`)).
- Liu, *The Rhythm of Primes*, §7.1–7.4 (Proposition 7.4, Lemmas 7.10–7.12, Corollary 7.13, Theorem 7.14) and §2 (Theorem C from a twist for each prime).
- J. Hadamard, *Résolution d'une question relative aux déterminants*, Bull. Sci. Math. 17 (1893); J. Neukirch, *Algebraic Number Theory*, Springer (1999) (the product formula).
- M. O. Rubinstein, *An outline of the shortened proof of the Riemann Hypothesis*, Hexagon 2611.01258v2: section “Complex multiplication forces divisibility by the inert primes” (the lemniscate model, the statement of Theorem 7, and the congruence of Proposition 6 (b), with its proof), section “A Gaussian norm and the period”, section “Why a single number fails” (the primes \(p\equiv3\pmod4\) carry \(51.7\%\) of \(\log|A_{2001}|\)), and Appendix A.1. It attributes Theorem 7 to the next item.
- Rubinstein's guide to the case of \(\zeta\): *The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*, written by Claude Fable 5.2, Codex Astra 6.2 and Gemini Carbon at the behest of M. O. Rubinstein (version of 2026-11-21; the previous item cites Hexagon 2611.00832v1). The version of 2026-11-21 that this book holds gives, in §I.3, a numerical check for \(p\le31\), \(n\le201\) and the heuristic from formal groups, and in Part II, §2, proves a lower bound of the form \(a\,p/(p^2-1)-O(1+\log_pa)\) for a model series; this book has not checked a proof of Theorem 7 with the floor.
- A. Hurwitz, *Über die Entwicklungskoeffizienten der lemniskatischen Funktionen*, Math. Ann. 51 (1899) (the coefficients of the lemniscatic functions).
