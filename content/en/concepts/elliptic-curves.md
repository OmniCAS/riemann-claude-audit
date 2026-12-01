## Content

Let \(k\) be a field. An **elliptic curve** over \(k\) is a smooth projective curve \(E\) of genus \(1\) together with a point \(O\in E(k)\). By the Riemann–Roch theorem ([[riemann-roch-curves]]) the spaces \(L(2O)\) and \(L(3O)\) have dimensions \(2\) and \(3\); with suitable \(x\in L(2O)\), \(y\in L(3O)\), \(E\) is isomorphic to a Weierstrass curve. When \(\operatorname{char}k\ne2,3\) it can be written
\[
y^2=4x^3-g_2x-g_3,\qquad \Delta=g_2^3-27g_3^2\neq0,
\]
and \(O\) is the only point at infinity of the projective closure. Declaring that three points \(P,Q,R\) are collinear (with multiplicity) exactly when \(P+Q+R=O\) gives \(E(k)\) the structure of an abelian group with zero \(O\). The **\(j\)-invariant** \(j(E)=1728\,g_2^3/\Delta\) determines the isomorphism class of \(E\) over \(\bar k\). A non-constant morphism sending \(O\) to \(O\) is an **isogeny**; it is automatically a homomorphism, and the isogenies together with the zero map form the endomorphism ring \(\operatorname{End}(E)\). Over a finite field \(\mathbb F_q\), Hasse's theorem gives \(|\#E(\mathbb F_q)-q-1|\le2\sqrt q\) ([[hasse-weil-bound]]).

### Over the complex numbers

Let \(\Lambda\subset\mathbb C\) be a lattice and \(G_{2k}(\Lambda)=\sum_{\omega\in\Lambda\setminus0}\omega^{-2k}\) (\(k\ge2\)). The Weierstrass function
\[
\wp(z)=\frac1{z^2}+\sum_{\omega\in\Lambda\setminus0}\Bigl(\frac1{(z-\omega)^2}-\frac1{\omega^2}\Bigr)
\]
is meromorphic with period lattice \(\Lambda\), has double poles at the lattice points only, and satisfies
\[
\wp'(z)^2=4\wp(z)^3-g_2\wp(z)-g_3,\qquad g_2=60\,G_4(\Lambda),\quad g_3=140\,G_6(\Lambda).
\]

Theorem (uniformisation). \(z\mapsto(\wp(z),\wp'(z))\) is an isomorphism of complex Lie groups \(\mathbb C/\Lambda\cong E_\Lambda(\mathbb C)\), where \(E_\Lambda\) is the curve with coefficients \(g_2(\Lambda),g_3(\Lambda)\). Every elliptic curve over \(\mathbb C\) is isomorphic to some \(E_\Lambda\), and \(E_\Lambda\cong E_{\Lambda'}\) if and only if \(\Lambda'=\alpha\Lambda\) with \(\alpha\in\mathbb C^\times\).

So the isomorphism classes correspond to \(\mathrm{SL}_2(\mathbb Z)\backslash\mathfrak H\) (\(\Lambda\) is homothetic to \(\mathbb Z+\mathbb Z\tau\)), and \(j(\tau)\) is a modular function on the upper half-plane \(\mathfrak H\) ([[modular-forms]]). An isogeny \(\mathbb C/\Lambda\to\mathbb C/\Lambda'\) is a multiplication \(z\mapsto\alpha z\) with \(\alpha\Lambda\subset\Lambda'\), so \(\operatorname{End}(E_\Lambda)=\{\alpha\in\mathbb C:\alpha\Lambda\subset\Lambda\}\). It is either \(\mathbb Z\) or an order in an imaginary quadratic field; in the second case \(E\) has **complex multiplication** ([[complex-multiplication]]).

### The sigma function and theta functions

The Weierstrass sigma function
\[
\sigma(z)=z\prod_{\omega\in\Lambda\setminus0}\Bigl(1-\frac z\omega\Bigr)\exp\Bigl(\frac z\omega+\frac{z^2}{2\omega^2}\Bigr)
\]
is entire, has a simple zero at each point of \(\Lambda\), and \(\wp=-(\log\sigma)''\). It is not periodic: \(\sigma(z+\omega)=\pm e^{\eta(\omega)(z+\omega/2)}\sigma(z)\), where \(\eta\colon\Lambda\to\mathbb C\) is additive (the quasi-periods). Let \(A\) be the area of \(\mathbb C/\Lambda\) and \(s_2=\lim_{s\to0^+}\sum_{\omega\ne0}\omega^{-2}|\omega|^{-2s}\). The **normalised sigma function**
\[
\vartheta(z)=e^{-s_2z^2/2}\,\sigma(z)
\]
satisfies \(\vartheta(z+\omega)=\pm\exp\bigl(\tfrac{\pi}{A}\,\bar\omega\,(z+\tfrac\omega2)\bigr)\vartheta(z)\), so \(|\vartheta(z)|^2e^{-\pi|z|^2/A}\) is \(\Lambda\)-periodic. In other words, \(\vartheta\) is a holomorphic section of the line bundle on \(\mathbb C/\Lambda\) with divisor \(O\), written in the trivialisation near the origin, and \(e^{-\pi|z|^2/A}\) is a metric on that bundle. Such functions are called theta functions ([[theta-series]]); their growth is Gaussian, \(|\vartheta(z)|\le Ce^{\pi|z|^2/(2A)}\).

## Examples

Take \(E\colon y^2=4x^3-4x\), obtained from \(y^2=x^3-x\) by the substitution \(y\mapsto y/2\). Here \(g_2=4\), \(g_3=0\), \(\Delta=64\), \(j=1728\).

Its lattice is \(\varpi\,\mathbb Z[i]\), where \(\varpi=\Gamma(\tfrac14)^2/(2\sqrt{2\pi})\approx2.622058\) is the lemniscate constant. Indeed, multiplication by \(i\) preserves \(\mathbb Z[i]\) and turns \(\omega^{-6}\) into \(-\omega^{-6}\), so \(G_6(\mathbb Z[i])=0\); numerically \(g_2(\mathbb Z[i])=60\,G_4(\mathbb Z[i])\approx189.0727\), and since \(g_2\) is homogeneous of degree \(-4\), \(g_2(\varpi\mathbb Z[i])=\varpi^{-4}\cdot189.0727=4\). Multiplication by \(i\) also gives the automorphism \((x,y)\mapsto(-x,iy)\), so \(\operatorname{End}(E)=\mathbb Z[i]\): \(E\) has complex multiplication.

Reduce at an odd prime \(p\) and count the points of \(y^2=x^3-x\) over \(\mathbb F_p\), including the point at infinity. For \(p\equiv3\pmod4\), \(\#E(\mathbb F_p)=p+1\): \(p=3,7,11,19,23\) give \(4,8,12,20,24\). For \(p\equiv1\pmod4\) write \(p=a^2+b^2\) with \(a\) odd; then \(a_p=p+1-\#E(\mathbb F_p)=\pm2a\): \(p=5,13,17,29\) give \(\#E=8,8,16,40\) and \(a_p=-2,6,2,-10\), all within \(|a_p|\le2\sqrt p\). So \(a_p=0\) happens exactly at the primes inert in \(\mathbb Q(i)\). This is a special case of Deuring's theorem: a curve with complex multiplication reduces to a supersingular curve at the primes (of good reduction) that are inert in the CM field.

Since \(\mathbb Z[i]\) is invariant under multiplication by \(i\), \(s_2=0\), \(\vartheta=\sigma\), and \(\sigma(iz)=i\sigma(z)\), so the Taylor expansion of \(\sigma\) contains only the powers \(z^{4m+1}\). Computed exactly from Weierstrass's recursion for the coefficients of \(\sigma\), the numbers \(\sigma^{(n)}(0)\) for this curve are integers; for \(n=1,5,9,13,17,21\) they are \(1,-2,-36,552,5136,5146848\).

## Role in this problem

The main line fixes **CM lattices** over \(K=\mathbb Q(\sqrt{-d})\) (\(d\equiv7\pmod8\) prime): a lattice \(\Lambda\) with complex multiplication by \(\mathcal O_K\), with a point \(t\) of order two such that \(\beta t,\bar\beta t\notin\Lambda\) (\(\beta=\tfrac{1+\sqrt{-d}}2\)), scaled so that \(\wp''(t)=2\), together with a square root \(a_1\) of \(12\wp(t)\). The normalised \(\sigma\) function above, translated to \(t\) (times the exponential factor that keeps it a theta function) and normalised to \(1\) at \(0\), is the theta function \(\theta\) of the main line: it is even, its zeros are exactly the points of \(t+\Lambda\), and it is a theta function for the Hermitian form \(H(l,z)=\pi\bar lz/A\). The coordinates \(x=\wp(z+t)-\wp(t)\) and \(y=\tfrac12(\wp'(z+t)-a_1x)\) satisfy \(y^2+a_1xy=x^3+x\), and the discriminant \(a_1^4-64\) of this model is a unit at every prime ([[complex-multiplication]]). At a non-split prime \(p\), \(\theta(\pi_pz)=\theta(z)^{q_p}(1+\pi_pH)\) with \(H\) an integral power series in \(y\) ([[frobenius-congruence-theta]]); the vanishing \(a_p=0\) of \(y^2=x^3-x\) at \(p\equiv3\pmod4\) above is the same phenomenon seen on point counts. The theta functions of Hermitian spaces are written as products of the functions \(\theta\) of CM lattices, and the size side uses the Gaussian growth of \(\theta\) and the area of the CM lattice ([[integral-vacuum]], [[jets]]).

The derivatives of a single \(\sigma\) function do not give the divisibility that is needed. For the curve above, the exponent of \(3\) in \(\sigma^{(101)}(0)\) is \(13\), and in \(\sigma^{(241)}(0)\) it is \(28\); at an inert prime \(p\), the main term of the valuation of a derivative of order \(a\) is \(a\gamma_p=ap/(p^2-1)\), which for \(p=3\) and \(a=101,241\) is \(37.9\) and \(90.4\) ([[formal-groups-height]]). The divisibility of the main line comes from the shape of \(\theta\) after \(z\mapsto\varpi z\): an integral power series times an explicit exponential factor ([[exponent-on-one-curve]], [[derivative-count]]).

## Sources

- Silverman 2009 (Weierstrass equations, the group law, Hasse's theorem, \(\mathbb C/\Lambda\) and the \(\wp\) function); Silverman 1994 (complex multiplication); Lang 1987 (the \(\sigma\) function and quasi-periods); Deuring 1941 (CM curves are supersingular at inert primes).
- Bannai–Kobayashi 2010 (the normalised theta function \(e^{-s_2z^2/2}\sigma(z)\) and its quasi-periodicity).
- Computation: [the computations](#/computations?at=formal-group-valuation) (`scripts/computations/formal_group_valuation.py`), the derivatives of \(\sigma\) for \(y^2=x^3-x\) up to order \(241\) and their exponents of \(3\).
- Lean (commit `72fead10`): `Lib/CM/Sigma/Basic.lean` (the \(\sigma\) and theta functions of a lattice, addition and duplication formulas, uniformisation); `Lib/CM/Sigma/ThetaSections.lean` (`New.CMLattice.weierstrass_equation`: \(y^2+a_1xy=x^3+x\)); `Lib/CM/GoodReduction.lean` (`New.CMLattice.norm_disc_eq_one`: \(a_1^4-64\) is a unit); `New/Derivatives/FormalGroup/FrobeniusCongruence.lean` (`New.CMLattice.exists_rescale_theta_eq_pow_mul_one_add_smul`: the Frobenius congruence).
- Liu, *The Rhythm of Primes*, §11.2, Theorem 11.3, pp. 46–47; §11.3, Theorem 11.4, p. 47; Appendix B.9, p. 465.
- Numerical values: the coefficients of \(\sigma\) by Weierstrass's recursion in exact arithmetic; \(g_2(\mathbb Z[i])\) from the \(q\)-expansion of \(E_4(i)\); \(\#E(\mathbb F_p)\) by enumeration.
