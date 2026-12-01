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

The main line uses Hecke characters in three places. First, the Weil data of \(E\) need a splitting character: a unitary Hecke character \(\upsilon\) of \(E\) with \(\upsilon(\bar x)=\upsilon(x)^{-1}\), equal to \(\prod_v\Phi_v(x)/|\Phi_v(x)|\) on the ideles whose finite part is a unit, and restricting to \(\eta_{E/E^+}\) on \(E^+\). It is a character of type \(A_0\) in Weil's sense; \(\chi_{\mathrm f}=\upsilon|\cdot|^{-1/2}\) is algebraic on \(E^\times\), and its value at \(\alpha\) fixes the vacuum root \(s_0\) ([[weil-data-e]]). Existence is proved only when \(E\) contains a primitive root of unity of order \(5040\) and every root of unity is \(\delta/\bar\delta\) for a unit \(\delta\) with \(\prod_v\Phi_v(\delta)=1\), which holds for the field \(E\) of the main line. Second, the twists and the characters of given weight are automorphic characters of \(\mathrm U(1)\), that is, characters of \(\mathrm U(1)(\mathbb A_E)\) trivial on the rational points; for a given weight \(e\) and tame part \(\psi\) such a character exists as soon as the formula \(\prod_v u_v^{e(v)}\prod_w\psi_w(u)\) is \(1\) on the integral elements of \(\mathrm U(1)(E)\) (the roots of unity), and there are finitely many ([[chosen-places]], [[sizes-of-data]]). Third, \(L\)-values: Theorem C involves Hecke \(L\)-values of characters of \(\mathrm U(1)\); they are squared norms of theta lifts from \(\mathrm U(1)\), and the heights of the ratios of twisted to untwisted values control the cost of each lift ([[character-lift-hecke-l]], [[twisted-value-heights]], [[critical-pairs]]); the constant of the exchange identity also contains partial \(L\)-values ([[exchange-identity]]). The theorem is used in a weak form: the \(L\)-functions are treated only at real \(s\), continued to \(s=1\), and shown non-zero on \([1,\infty)\) when \(\psi^2\ne1\); the functional equation is proved only for a class of tamely ramified characters, comparing absolute values at real arguments. Part (c) is not used.

## Sources

- Neukirch 1999 (Hecke characters, Hecke \(L\)-series and their functional equation); Tate 1967 (the idelic proof, in Cassels–Fröhlich 1967); Weil 1956 (characters of type \(A_0\)).
- Washington 1997 (\(L(1-k,\chi)=-B_{k,\chi}/k\), the factorisation of the Dedekind zeta function of an abelian field); Siegel 1970 (rationality of values of \(L\)-functions of totally real fields at negative integers).
- Lean (commit `72fead10`): `Lib/ClassField/Global/CMSplittingCharacters.lean` (`New.nonempty_splittingChar`: existence of a splitting character); `Lib/Weil/Construction/FiniteMultiplier.lean` (`New.chiFin`); `Lib/ClassField/HeckeCharacter/AlgebraicValues.lean` (`New.WeilData.chiFinAlgebraic`, `New.WeilData.norm_map_chiFin`); `Lib/ClassField/HeckeCharacter/Basic.lean` (`New.AutChar`, `New.AutChar.exists_hasWeight_of_prod_eq_one`, `New.AutChar.finite_setOf_hasWeight`); `Lib/ClassField/HeckeL/ContinuationAtOne.lean` (`New.IsHeckeOfType.exists_analyticAt_one_eulerProd`, `New.IsHeckeOfType.eulerProd_ne_zero`); `Lib/SiegelWeil/Tower/FunctionalEquation.lean` (the functional equation at real arguments); `New/Derivatives/Field/WeilData.lean` (`New.Parameters.instWeilDataE`).
- Liu, *The Rhythm of Primes*, Appendix B.8, Theorems B.18–B.19, p. 464; §10.3, Proposition 10.10, p. 43; §10.4, Proposition 10.14, p. 45.
