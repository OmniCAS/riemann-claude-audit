## Definition

A **Hecke character** of a number field \(K\) is a continuous homomorphism \(\chi\colon C_K=\mathbb A_K^\times/K^\times\to\mathbb C^\times\) on the idele class group ([[adeles-ideles]]); it is unitary if its values lie on the unit circle. It factors as a product of local components \(\chi=\prod_v\chi_v\), and at almost all finite places \(\chi_v\) is trivial on \(\mathcal O_v^\times\) (unramified). The **conductor** of \(\chi\) is \(\mathfrak f=\prod\mathfrak p^{a_{\mathfrak p}}\), with \(a_{\mathfrak p}\) the least \(a\) such that \(\chi_{\mathfrak p}\) is trivial on \(1+\mathfrak p^{a}\). For \(\mathfrak p\nmid\mathfrak f\) put \(\chi(\mathfrak p)=\chi_{\mathfrak p}(\varpi_{\mathfrak p})\), and extend multiplicatively to ideals prime to \(\mathfrak f\). The Hecke characters of finite order are exactly the characters of ray class groups.

The **Hecke \(L\)-function** of a unitary \(\chi\) is
\[
L(s,\chi)=\prod_{\mathfrak p\nmid\mathfrak f}\bigl(1-\chi(\mathfrak p)N(\mathfrak p)^{-s}\bigr)^{-1},\qquad\operatorname{Re}s>1 .
\]
For \(\chi=1\) it is the **Dedekind zeta function** \(\zeta_K(s)=\sum_{\mathfrak a}N(\mathfrak a)^{-s}\).

Theorem (Hecke). With the Gamma factors at the infinite places and \((|d_K|N\mathfrak f)^{s/2}\) added, \(\Lambda(s,\chi)\) continues to a meromorphic function on \(\mathbb C\), with poles only when \(\chi=|\cdot|^{it}\), and satisfies \(\Lambda(s,\chi)=W(\chi)\Lambda(1-s,\bar\chi)\) with \(|W(\chi)|=1\).

Proposition. (a) For \(K=\mathbb Q\), Hecke characters of finite order correspond bijectively to primitive [[dirichlet-character|Dirichlet characters]], and \(\chi(p)\) is the value of the Dirichlet character at \(p\). (b) For a quadratic extension of number fields \(E/F\), the quadratic character \(\eta_{E/F}\) of class field theory is a Hecke character of \(F\) ([[global-class-field-theory]]), and \(\zeta_E(s)=\zeta_F(s)L(s,\eta_{E/F})\); for an abelian field \(E/\mathbb Q\), \(\zeta_E\) is the product of the Dirichlet \(L\)-functions of the characters of \(\operatorname{Gal}(E/\mathbb Q)\) ([[cyclotomic-fields]]). (c) (Siegel–Klingen) Let \(F\) be totally real, \(\chi\) a Hecke character of finite order and \(k\ge1\), with \(\chi_v(-1)=(-1)^k\) at every real place. Then \(L(1-k,\chi)\) is a non-zero number in \(\mathbb Q(\chi)\).

## Proof

For the theorem see the sources: it can be proved with the transformation formula of theta functions, or with Poisson summation on the adeles. (a): by \(C_{\mathbb Q}\cong\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\), a character of finite order is trivial on \(\mathbb R_{>0}\) and factors through some \((\mathbb Z/N)^\times\). (b): compare the Euler factors at \(\mathfrak p\). If \(\mathfrak p\) splits in \(E\) the left side has \((1-N\mathfrak p^{-s})^{-2}\), if it is inert \((1-N\mathfrak p^{-2s})^{-1}=(1-N\mathfrak p^{-s})^{-1}(1+N\mathfrak p^{-s})^{-1}\), if it ramifies \((1-N\mathfrak p^{-s})^{-1}\); these correspond to \(\eta(\mathfrak p)=1,-1,0\). For (c) see the sources. ∎

## Example

\(E=\mathbb Q(\zeta_{12})=\mathbb Q(\sqrt{-1},\sqrt{-3})\), \(F=\mathbb Q(\sqrt3)\), \(\eta=\eta_{E/F}\). By (b),
\[
\zeta_E=\zeta\,L(s,\chi_{-4})L(s,\chi_{-3})L(s,\chi_{12}),\qquad\zeta_F=\zeta\,L(s,\chi_{12}),\qquad L_F(s,\eta)=L(s,\chi_{-4})L(s,\chi_{-3}).
\]
Checking one Euler factor: \((12/5)=-1\), so \(5\) is inert in \(F\) with \(N\mathfrak p=25\); \(5\) has order \(2\) modulo \(12\), so \(\mathfrak p\) splits in \(E\) and the factor on the left is \((1-25^{-s})^{-1}\); on the right it is \((1-5^{-s})^{-1}(1+5^{-s})^{-1}\), since \(\chi_{-4}(5)=1\) and \(\chi_{-3}(5)=-1\). The values at negative integers follow from \(L(1-k,\chi)=-B_{k,\chi}/k\) ([[dirichlet-l-function]]):
\[
L_F(0,\eta)=\tfrac12\cdot\tfrac13=\tfrac16,\quad\zeta_F(-1)=\bigl(-\tfrac1{12}\bigr)(-2)=\tfrac16,\quad L_F(-2,\eta)=\bigl(-\tfrac12\bigr)\bigl(-\tfrac29\bigr)=\tfrac19,\quad\zeta_F(-3)=\tfrac1{120}\cdot46=\tfrac{23}{60}.
\]
\(\eta\) is odd at both real places of \(F\), so (c) applies to \(L_F(1-k,\eta)\) for odd \(k\) and to \(\zeta_F(1-k)\) for even \(k\), in agreement with the rational numbers above. These values enter the example on [[siegel-mass-formula]].

## Role in this problem

The Weil representation of a unitary dual pair needs splitting characters: Hecke characters \(\chi\) of \(E\) whose restriction to \(\mathbb A_F^\times\) is a power of \(\eta_{E/F}\) ([[metaplectic-splitting-unitary]], [[weil-representation]]); the twists of the route's records record such characters place by place, and the periods in the seesaw identities do not depend on the characters chosen ([[seesaw-bessel-idea]]). The Galois action on a CM elliptic curve is given by an algebraic Hecke character of \(\mathbb Q(\sqrt{-d})\) ([[algebraic-hecke-characters]]). The numbers in the mass formula are the \(L_F(1-j,\eta^j)\) ([[siegel-mass-formula]]). The Dedekind zeta function of the host field is a product of Dirichlet \(L\)-functions, and the route makes statements only about these factors; the Riemann Hypothesis for general Hecke \(L\)-functions is not among the statements the route claims ([[extended-riemann-hypothesis]]).

## Sources

- Neukirch 1999 (Hecke characters, Hecke \(L\)-series and their functional equation); Tate 1967 (the adelic proof, in Cassels–Fröhlich 1967).
- Washington 1997 (\(L(1-k,\chi)=-B_{k,\chi}/k\), the factorisation of Dedekind zeta functions of abelian fields); Siegel 1970 (rationality of the values of \(L\)-functions of totally real fields at negative integers).
