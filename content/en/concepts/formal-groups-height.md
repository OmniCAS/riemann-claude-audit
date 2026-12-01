## Content

### Formal groups and logarithms

Let \(R\) be a commutative ring. A (one-dimensional commutative) **formal group law** over \(R\) is a power series \(F(X,Y)=X+Y+(\text{terms of degree}\ge2)\in R[\![X,Y]\!]\) with \(F(X,F(Y,Z))=F(F(X,Y),Z)\) and \(F(X,Y)=F(Y,X)\). A homomorphism \(f\colon F\to G\) is an \(f\in XR[\![X]\!]\) with \(f(F(X,Y))=G(f(X),f(Y))\); \([n]_F\) is multiplication by \(n\). If \(R\) is a \(\mathbb Q\)-algebra there is a unique **logarithm** \(\log_F(X)=X+\cdots\) with \(\log_F(F(X,Y))=\log_FX+\log_FY\), the integral of the invariant differential \(dX/\partial_YF(X,0)\); its compositional inverse is the **exponential** \(\exp_F\). For example the multiplicative group \(\widehat{\mathbb G}_m\colon F=X+Y+XY\) has \(\log_F=\log(1+X)\) and \(\exp_F(z)=e^z-1\).

An elliptic curve \(y^2=x^3+Ax+B\) gives a formal group \(\widehat E\) near the origin: the parameter is \(t=-x/y\), and \(w=-1/y\) satisfies \(w=t^3+Atw^2+Bw^3\), a power series in \(t\) with integer coefficients; the group law is written in \(t\) ([[elliptic-curves]]). The invariant differential \(dz=dx/(2y)=(1+\cdots)\,dt\) gives the logarithm \(z=\log(t)\). The exponential \(t(z)\) satisfies the system
\[
t'=1-2Atw-3Bw^2,\qquad w'=3t^2+Aw^2,\qquad t(0)=w(0)=0,
\]
so the derivatives \(T_a=t^{(a)}(0)\) are integers; over \(\mathbb C\), \(t(z)=-2\wp(z)/\wp'(z)\).

### Height

Let \(R\) be a complete local ring with residue field of characteristic \(p\). If \([p]_F(X)\equiv g(X^{p^h})\pmod{\mathfrak m_R}\) with \(g'(0)\ne0\), then \(h\) is the **height** of \(F\). For \(\widehat{\mathbb G}_m\), \([p](X)=(1+X)^p-1\equiv X^p\), height \(1\). The formal group of an elliptic curve with good reduction has height \(1\) when the reduction is ordinary and height \(2\) when it is supersingular: the degree \(p^2\) of \([p]\) is the inseparable degree \(p^h\) times \(\#\tilde E[p](\bar{\mathbb F}_p)=p^{2-h}\).

### Lubin–Tate groups

Let \(\mathcal O\) be the ring of integers of a non-archimedean local field, \(\pi\) a uniformiser, and \(q\) the size of the residue field. A formal group \(F\) with a ring homomorphism \(\mathcal O\to\operatorname{End}(F)\) such that \([a]'(0)=a\) is a formal \(\mathcal O\)-module. For \(f\equiv\pi X\) (modulo degree two) with \(f\equiv X^q\pmod\pi\) there is a unique formal \(\mathcal O\)-module \(F_f\) with \([\pi]=f\): this is the **Lubin–Tate group**. Two with the same uniformiser are isomorphic over \(\mathcal O\); two with different uniformisers are isomorphic over the ring of integers of the completed maximal unramified extension. The functional-equation lemma gives a concrete Lubin–Tate \(\mathcal O\)-module: its logarithm is \(\ell(X)=\sum_{j\ge0}X^{q^j}/\pi^j\).

With \(\mathcal O=\mathbb Z_{p^2}\), \(\pi=p\), \(q=p^2\) this gives the **model logarithm**
\[
\ell(X)=\sum_{j\ge0}\frac{X^{p^{2j}}}{p^j}=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots,
\]
with rational coefficients. The formal group it defines is over \(\mathbb Z_p\) and has height \(2\); \(\alpha\in\mathbb Z_{p^2}\) acts by \([\alpha](X)=\ell^{-1}(\alpha\ell(X))\), and for a Teichmüller element \(\zeta\) (\(\zeta^{p^2-1}=1\)), \([\zeta](X)=\zeta X\).

### CM curves at an inert prime

Let \(W\) be the ring of integers of the completed maximal unramified extension of \(\mathbb Q_p\).

Theorem 1. Let \(\mathcal C\) have CM by the integers of \(K=\mathbb Q(\sqrt{-d})\), let \(p\) be an odd prime inert in \(K\), and let \(\mathcal C\) have a model with good reduction over \(W\) (for \(p\ge5\) this is the good model of Corollary (d) of [[main-theorem-cm]]; the proof does not need \(p\ge5\), and the examples below also use \(p=3\)). Then (a) \(\widehat{\mathcal C}\) has height \(2\); (b) there is \(\varepsilon\in W^\times\) such that \(\exp_{\mathcal C}(\varepsilon\,\ell(X))\) has all its coefficients in \(W\), that is, \(\widehat{\mathcal C}\) is isomorphic over \(W\) to the formal group of the model logarithm; (c) this isomorphism is compatible with the action of \(\mathcal O_K\) (with \(\mathcal O_K\to W\) given by the action of \(\mathcal O_K\) on the tangent space), and complex conjugation of \(K\) corresponds to the Frobenius of \(\mathbb Z_{p^2}\): \(\bar\zeta=\zeta^p\).

Proposition 2 (the inverse of the height-two logarithm). Let \(g=\ell^{-1}=\sum_{a\ge1}g_az^a\). Then \(g_a\ne0\) only if \(a\equiv1\pmod{p^2-1}\), and
\[
v_p(g_a)\ge-\frac{a-1}{p^2-1},
\]
with equality exactly when \(a\) is a power of \(p^2\).

Corollary 3 (the valuation of derivatives). Let \(U\in W[\![X]\!]\) and \(h(z)=U(g(z))=\sum_ah_az^a\). Then for \(a\ge1\)
\[
v_p(a!\,h_a)\ge\frac{a-s_p(a)}{p-1}-\frac{a-1}{p^2-1}=\frac{ap}{p^2-1}+\frac1{p^2-1}-\frac{s_p(a)}{p-1},
\]
where \(s_p(a)\) is the sum of the base-\(p\) digits of \(a\). By Theorem 1(b) the exponential of the CM curve is \(t(z)=F(g(z/\varepsilon))\) with \(F=\exp_{\mathcal C}(\varepsilon\ell)\) integral, so \(T_a=t^{(a)}(0)\) satisfies the same lower bound. The main term is \(ap/(p^2-1)=a\gamma_p\) with \(\gamma_p=\tfrac p{p^2-1}\), and the loss \(s_p(a)/(p-1)\) is at most \(\log_pa+1\).

Height one is entirely different: the logarithm looks like \(\sum_jX^{p^j}/p^j\), the coefficient of degree \(a\) of the inverse series only has valuation at least \(-(a-1)/(p-1)\), and after multiplication by \(a!\) what remains is \((1-s_p(a))/(p-1)\le0\), no gain; for \(\widehat{\mathbb G}_m\), \(a!\cdot\frac1{a!}=1\).

## Proof

Theorem 1. (a) is Proposition 2 of [[complex-multiplication]]. (b) \(\mathcal O_K\otimes\mathbb Z_p=\mathbb Z_{p^2}\subset W\) acts on \(\widehat{\mathcal C}\), which makes it a formal \(\mathbb Z_{p^2}\)-module; its height over \(\mathbb Z_p\) is \(2\), so its height as a \(\mathbb Z_{p^2}\)-module is \(1\), and it is a Lubin–Tate group. By Lubin–Tate theory, formal \(\mathbb Z_{p^2}\)-modules of \(\mathbb Z_{p^2}\)-height \(1\) over \(W\) are unique up to isomorphism: there is only one over the residue field \(\bar{\mathbb F}_p\), and its deformation space is a point. So there is an isomorphism \(f\) over \(W\) from the model group to \(\widehat{\mathcal C}\); \(\log_{\mathcal C}\circ f\) is the logarithm of the model group times \(\varepsilon=f'(0)\), that is, \(f=\exp_{\mathcal C}(\varepsilon\ell)\). (c) is Proposition 2(b) of [[complex-multiplication]].

Proposition 2. Since \(\ell(\zeta X)=\zeta\ell(X)\), \(g(\zeta z)=\zeta g(z)\); taking \(\zeta\) a primitive root of unity of order \(p^2-1\) gives the first assertion. Choose \(\varpi\) with \(\varpi^{p^2-1}=p\), so \(v_p(\varpi)=\tfrac1{p^2-1}\), and put
\[
L(Y)=\frac{\ell(\varpi Y)}\varpi=\sum_{j\ge0}p^{e_j}Y^{p^{2j}},\qquad e_j=\frac{p^{2j}-1}{p^2-1}-j=(1+p^2+\cdots+p^{2j-2})-j\ge0 .
\]
Since \(e_0=e_1=0\), \(L(Y)=Y+Y^{p^2}+p^{p^2-1}Y^{p^4}+\cdots\) has integer coefficients and linear term \(Y\). Its inverse \(E(V)\), determined degree by degree by \(E=V-\sum_{j\ge1}p^{e_j}E^{p^{2j}}\), has integer coefficients too. Since \(\ell(X)=z\iff L(X/\varpi)=z/\varpi\), \(g(z)=\varpi E(z/\varpi)\), so \(g_a=E_a\varpi^{1-a}\) and
\[
v_p(g_a)=v_p(E_a)-\frac{a-1}{p^2-1}\ge-\frac{a-1}{p^2-1}.
\]
Equality: modulo \(p\), \(L\equiv Y+Y^{p^2}\) (for \(j\ge2\), \(e_j\ge1\)). In characteristic \(p\), \((A+B)^{p^2}=A^{p^2}+B^{p^2}\), so substituting \(\sum_k(-1)^kV^{p^{2k}}\) into \(Y+Y^{p^2}\) gives \(V\), and this series is \(E\) modulo \(p\). Hence \(E_a\) is a \(p\)-adic unit exactly when \(a\) is a power of \(p^2\).

Corollary 3. \(h_a=\sum_kU_k[z^a]g(z)^k\), and \([z^a]g^k\) is a sum of products \(g_{a_1}\cdots g_{a_k}\) with \(a_1+\cdots+a_k=a\), each of valuation at least \(-\sum_i(a_i-1)/(p^2-1)=-(a-k)/(p^2-1)\ge-(a-1)/(p^2-1)\). By the ultrametric inequality \(v_p(h_a)\ge-(a-1)/(p^2-1)\); add Legendre's formula \(v_p(a!)=(a-s_p(a))/(p-1)\) and use \(\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}\). ∎

## Examples

For \(p=3\) the first terms of the inverse series are \(g_1=1\), \(g_9=-\tfrac13\), \(g_{17}=1\), \(g_{25}=-\tfrac{13}3\); \(g_{81}=70625246302/3^{10}\). Up to \(a\le1201\), equality in Proposition 2 holds exactly at \(a=1,9,81,729\).

The curve \(y^2=x^3-x\) (\(K=\mathbb Q(i)\)): \(T_5=48\), \(T_9=48384=2^8\cdot3^3\cdot7\). At \(p=3\), \(a=9\) the lower bound of Corollary 3 is \(\tfrac{9-1}2-1=3\), attained exactly. At \(a=101\), \(v_3(T_{101})=37\) against the lower bound \(35.5\) and the main term \(a\gamma_3=37.9\); \(v_7(T_{101})=14\) and \(v_{11}(T_{101})=9\) against the main terms \(14.7\) and \(9.3\). At the split primes \(5,13,17\) none of the non-zero \(T_a\) (\(a\le601\)) is divisible. For contrast, the exponent of \(3\) in the derivatives of the \(\sigma\) function of the same curve is only \(13\) at \(a=101\). Here \(\sigma=t\,e^{-\phi(t)}\), and the correction \(e^{-\phi}\) is not integral at a supersingular prime; the theta function of the main line is likewise written at non-split primes as an integral power series times an explicit exponential factor ([[exponent-on-one-curve]]). The full check, with \(y^2=x^3+1\) and ten inert primes, is in [the computations](#/computations?at=formal-group-valuation).

## Role in this problem

The main line uses the content of this page at non-split primes \(p\), in a slightly different form ([[exponent-on-one-curve]]). Let \(q_p=p^2\) (\(p\) inert) and let \(T\) be the part of the parameter \(y\) of the CM curve in the degrees \(\equiv1\pmod{q_p-1}\); it is again a formal parameter, and \(\mathcal O[\![y]\!]=\mathcal O[\![T]\!]\) (\(\mathcal O\) the valuation ring of \(\mathbb C_p\)). Multiplication by \(\pi_p\) reads \(T(\pi_pz)=g(T)\) with \(g=\pi_pz+b_1z^{q_p}+\cdots\) supported in the degrees \(1+i(q_p-1)\) and \(b_1\) a unit: this is Theorem 1(a) together with the Lubin–Tate structure; the height bound is proved from "the inseparable degree of the reduction of \(\pi_p\) is at most its degree", and the isomorphism of Theorem 1(b) is not used. Taking \(\varpi^{q_p-1}=-\pi_p/b_1\), \(|\varpi|=p^{-1/(p^2-1)}\), the series \(Y=T(\varpi z)/\varpi\) is integral, with \(Y-Y^{q_p}\equiv z\) and \(Y\equiv\sum_jz^{q_p^j}\) modulo \(\pi_p\); this is the same computation as that of \(L\) and \(E\) in the proof of Proposition 2. It follows that \(\theta(\varpi z)=W\exp(c_\varpi\Xi)\) with \(W\) and \(\Xi\) integral power series, \(\Xi\) being modulo \(\pi_p\) a combination of the \((z^{p^e}z)^{p^j}\) with \(e\) odd, whose coefficients with \(j=0\) and \(e\) odd are units.

The count in several variables extends Corollary 3 to derivatives of products of theta functions along products of minors: the main term of the valuation is the order of the derivative times
\[
\gamma_p=\frac1{p-1}-\frac1{p^2-1}=\frac p{p^2-1}=\sum_{e\ \text{odd}}p^{-e},
\]
and the loss is only logarithmic ([[derivative-count]]). Only odd powers of \(p\) occur in \(\gamma_p\), and this matches the weight \(\Lambda(p^e)(1-\chi_K(p^e))\) of the prime sums: for inert \(p\), \(1-\chi_K(p^e)\) is \(2\) for odd \(e\) and \(0\) for even \(e\). At order \(y\) and place \(\sigma\), the part at \(p\) of the prime sum divided by \(2\log p\) is \(\sum_{e\ \text{odd}}(y/p^e-\kappa(-p^e\sigma))_+\), at most \(y\gamma_p\); it fixes the divisibility by \(p\) asked of the composite lift ([[local-prime-sum-gain]]).

## Sources

- Lubin–Tate 1965 (Lubin–Tate groups and their uniqueness); Lubin–Tate 1966 (formal modules: the deformation space of a formal module of height \(h\) has dimension \(h-1\), a point when the \(\mathcal O\)-height is \(1\)); Hazewinkel 1978 (the functional equation lemma, logarithms of formal groups); Honda 1970 (logarithms and isomorphism classes of formal groups); Silverman 2009 (the formal group of an elliptic curve, height and supersingularity); Legendre 1808.
- Lean (commit `72fead10`): `Lib/CM/FormalGroup/InseparableDegree.lean` (`New.CMLattice.insepDegree_piPrime_le`: the inseparable degree of the reduction); `Lib/CM/FormalGroup/FormalParameter.lean` (`New.CMLattice.exists_rescale_piPrime_formalParam_eq`, `New.CMLattice.isUnit_coeff_primeNorm_of_rescale_formalParam_eq`, `New.CMLattice.exists_scaled_formalParam`); `Lib/CM/FormalGroup/IntegralParameter.lean` (`New.exists_seriesToCp_eq_of_rescale_eq`: \(Y-Y^{q}\equiv z\)); `Lib/CM/FormalGroup/PrimeNotation.lean` (`New.gammaPrime`, `New.hasSum_gammaPrime`); `New/Derivatives/FormalGroup/Exponent.lean` (`New.CMLattice.exists_exponent_tsum`); `New/Derivatives/Divisibility/Count.lean` (`New.Parameters.norm_jet_minorProd_le_of_hasNormalForm`).
- Liu, *The Rhythm of Primes*, §11.1, Definition 11.1 and Lemma 11.2, p. 46; §11.2, Theorem 11.3 (v), p. 47; Theorem 11.8, p. 50; §12, Theorem 12.12, p. 57; Appendix B.9, p. 466.
- Computation: [the computations](#/computations?at=formal-group-valuation) (`scripts/computations/formal_group_valuation.py`, exact integer and rational arithmetic): the inverse series to degree \(1201\), the two curves to degree \(601\), and the exponents of \(3\) in the derivatives of \(\sigma\).
