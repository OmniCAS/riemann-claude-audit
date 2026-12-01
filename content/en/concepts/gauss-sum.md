## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\) and write \(e(x)=e^{2\pi ix}\). The **Gauss sum** of \(\chi\) is
\[
\tau(\chi)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac aN\right);
\]
more generally, for an integer \(b\) put \(\tau(\chi,b)=\sum_{a\bmod N}\chi(a)\,e(ab/N)\). It pairs the multiplicative character \(\chi\) with the additive character \(a\mapsto e(ab/N)\).

If \(\gcd(b,N)=1\), the substitution \(a\mapsto ab^{-1}\) gives \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\). If \(\chi\) is [[primitive-character-conductor|primitive]], this identity holds for all \(b\): suppose \(\gcd(b,N)>1\) and put \(d=N/\gcd(b,N)<N\); since \(\chi\) does not factor through \(d\), there is \(c\equiv1\pmod d\) prime to \(N\) with \(\chi(c)\neq1\). Then \(e(acb/N)=e(ab/N)\), and the substitution \(a\mapsto ac\) gives \(\tau(\chi,b)=\chi(c)\tau(\chi,b)\), so \(\tau(\chi,b)=0=\bar\chi(b)\tau(\chi)\).

In the language of Fourier transforms: for a function \(g\) modulo \(N\), take \(\hat g(b)=\sum_{a\bmod N}g(a)e(ab/N)\) (positive sign in the exponent, no normalisation); the inversion formula is \(g(a)=N^{-1}\sum_{b\bmod N}\hat g(b)e(-ab/N)\). The result above says that the transform of a primitive character is a multiple of its conjugate:
\[
\hat\chi=\tau(\chi)\,\bar\chi .
\]
Applied to \(\bar\chi\), it gives the expansion of \(\chi\) in additive characters, \(\chi(n)\,\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\), which is the form used in the proof of the functional equation ([[functional-equation-dirichlet]]).

A primitive \(\chi\) satisfies \(|\tau(\chi)|=\sqrt N\). Proof: on the one hand \(\sum_{b\bmod N}|\tau(\chi,b)|^2=\varphi(N)|\tau(\chi)|^2\), since the terms with \(\gcd(b,N)>1\) vanish; on the other hand, expanding the square and summing over \(b\) leaves only the terms with \(a=a'\), so the left-hand side equals \(N\sum_a|\chi(a)|^2=N\varphi(N)\). Moreover \(\overline{e(a/N)}=e(-a/N)\) gives \(\overline{\tau(\chi)}=\chi(-1)\tau(\bar\chi)\), so for primitive \(\chi\), \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\).

For a primitive character with parity index \(\mathfrak a\) ([[character-parity]]),
\[
\varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N}
\]
is called the **root number** of \(\chi\); it has absolute value \(1\) and is the constant in the functional equation.

The imprimitive case: if \(\chi\) is induced by the primitive character \(\chi^*\) modulo \(N^*\), then \(\tau(\chi)=\mu(N/N^*)\,\chi^*(N/N^*)\,\tau(\chi^*)\). So the Gauss sum of an imprimitive character can vanish, and its absolute value need not be \(\sqrt N\).

The quadratic case was settled completely by Gauss. For an odd prime \(p\) put \(p^*=(-1/p)\,p\); then \(\tau\bigl((\cdot/p)\bigr)^2=p^*\), and \(\tau\bigl((\cdot/p)\bigr)=\sqrt p\) for \(p\equiv1\pmod4\), \(\tau\bigl((\cdot/p)\bigr)=i\sqrt p\) for \(p\equiv3\pmod4\). More generally, for every fundamental discriminant \(D\) ([[quadratic-character-field]]), \(\tau(\chi_D)=\sqrt D\) if \(D>0\) and \(\tau(\chi_D)=i\sqrt{|D|}\) if \(D<0\); that is, every real primitive character has root number \(1\).

## Intuition

\(|\tau(\chi)|=\sqrt N\) says that a sum of \(\varphi(N)\) complex numbers of absolute value \(1\) has exactly square-root size: the cancellation is neither complete nor biased. This is the simplest, and completely exact, instance of square-root cancellation in character sums. Over finite fields the same phenomenon generalises to the Weil bound for character sums, which comes from the Riemann Hypothesis for curves over finite fields ([[weil-bound-character-sums]]).

The quadratic Gauss sum gives \(\sqrt{p^*}\in\mathbb Q(\zeta_p)\). Together with \(\sqrt{-1}=\zeta_4\), \(\sqrt2=\zeta_8+\zeta_8^{-1}\), \(\sqrt{-2}=\zeta_8+\zeta_8^3\), and the fact that every fundamental discriminant is a product of some of \(-4\), \(\pm8\) and the \(p^*\), this yields \(\mathbb Q(\sqrt D)\subset\mathbb Q(\zeta_{|D|})\): every quadratic field is contained in a cyclotomic field ([[cyclotomic-fields]]).

## Examples

Modulus \(5\) (\(\zeta=e^{2\pi i/5}\); character table in [[dirichlet-character]]). For \(\chi_2=(\cdot/5)\),
\[
\tau(\chi_2)=\zeta-\zeta^2-\zeta^3+\zeta^4=2\cos72^\circ-2\cos144^\circ=0.618034+1.618034=\sqrt5 .
\]
It is even and \(\varepsilon(\chi_2)=1\), in accordance with the case \(5\equiv1\pmod4\). For the odd character \(\chi_1\) (\(\chi_1(2)=i\)),
\[
\tau(\chi_1)=(\zeta-\zeta^4)+i(\zeta^2-\zeta^3)=2i\sin72^\circ-2\sin144^\circ\approx-1.175571+1.902113\,i,
\]
and \(|\tau(\chi_1)|^2=1.381966+3.618034=5\). The root number is \(\varepsilon(\chi_1)=\tau(\chi_1)/(i\sqrt5)\approx0.850651+0.525731\,i\), with argument about \(31.72^\circ\); it is not \(\pm1\).

Modulus \(3\): \(\tau(\chi_{-3})=e^{2\pi i/3}-e^{4\pi i/3}=i\sqrt3\), an odd character with \(\varepsilon=1\). Modulus \(4\): \(\tau(\chi_{-4})=i-(-i)=2i\), \(\varepsilon=1\). The primitive real character modulo \(12\) (discriminant \(12\)): direct summation gives \(\tau=2\sqrt3=\sqrt{12}\).

The quadratic Gauss sum modulo \(7\). The squares modulo \(7\) are \(1,2,4\) and the non-squares are \(3,5,6\), that is, \(-4,-2,-1\); since \(\zeta_7^a-\zeta_7^{-a}=2i\sin\tfrac{2\pi a}7\),
\[
\tau\bigl((\cdot/7)\bigr)=2i\Bigl(\sin\tfrac{2\pi}7+\sin\tfrac{4\pi}7-\sin\tfrac{\pi}7\Bigr)=2i\,(0.781831+0.974928-0.433884)=2.645751\,i=i\sqrt7 ,
\]
in accordance with the case \(7\equiv3\pmod4\); hence \(\sqrt{-7}\in\mathbb Q(\zeta_7)\).

The imprimitive case. Let \(\chi\) modulo \(25\) be induced by \((\cdot/5)\). Writing \(a=b+5k\) (\(b=1,\dots,4\), \(k=0,\dots,4\)), we have \(\chi(a)=(b/5)\) and
\[
\tau(\chi)=\sum_{b=1}^4\Bigl(\frac b5\Bigr)e\!\left(\frac b{25}\right)\sum_{k=0}^4e\!\left(\frac k5\right)=0 ,
\]
in accordance with the formula, since \(\chi^*(25/5)=(5/5)=0\). The principal character modulo \(5\): \(\tau(\mathbf 1_5)=\zeta+\zeta^2+\zeta^3+\zeta^4=-1=\mu(5)\).

For all primitive characters of modulus at most \(30\), a numerical check of \(|\tau(\chi)|^2=N\) is in the [computations](#/computations?at=functional-equations).

## Role in this problem

The main line uses four facts of this page. The modulus \(|\tau(\chi)|=\sqrt N\) of a primitive character is the input of the [[polya-vinogradov|Pólya–Vinogradov inequality]], the only bound for character sums in the [[choice-of-d]], and, through \(\hat\chi=\tau(\chi)\bar\chi\), of the transformation of theta series, which bounds the completed \(L\)-functions of the twists on \(\operatorname{Re}s=\tfrac12\) in the same proof ([[dirichlet-theta-series]]); only the modulus is needed there, not the root number. The functional equation with its root number \(\varepsilon(\chi)\) is used only in the passage from the half-plane to the critical line, which asks nothing of \(\varepsilon(\chi)\) beyond being finite ([[endgame-reduction]]). For a prime \(d\equiv3\pmod4\) the quadratic Gauss sum gives \(\sqrt{-d}=\sum_{a\bmod d}\chi_d(a)\zeta_d^a\), so \(K=\mathbb Q(\sqrt{-d})\subset\mathbb Q(\zeta_d)\); hence the field \(E=K(\zeta_{q_1})\) embeds into \(\mathbb Q(\zeta_{q_1d})\) and is abelian over \(\mathbb Q\), and the cyclotomic polynomial of order \(q_1\) is irreducible over \(K\) (Proposition 6 of [[sizes-of-data]]). Finally, Gauss sums over \(\mathbb F_p\) enter the congruence part of Theorem C. The quotients \(g(\chi)^c/g(\chi^c)\) are \(p\)-units, that is, units at every place not above \(p\); their Galois action is known, and Stickelberger's theorem gives their order at a place above \(p\). From them an Euler system of Gauss sums is built ([[euler-systems]]), which bounds, by one explicit integer for every prime \(\ell\), the length of a module of odd cocycles with values in the Tate twists \(\mathcal O/\ell^n(-e)\), where \(\mathcal O\) is the ring of integers of a finite extension of \(\mathbb Q_\ell\). This module is a model of the odd part of the Tate–Shafarevich group \(\text{Ш}^1\) of a CM field with these coefficients; no comparison between the two is proved ([[odd-class-bound]]).

## Common pitfalls

\(|\tau(\chi)|=\sqrt N\) holds only for primitive characters; see the examples modulo \(25\) and of the principal character above. The root number is in general not \(\pm1\): real primitive characters have root number \(1\), which is Gauss's theorem on the sign of the quadratic Gauss sum and is not trivial; complex characters have root numbers that are general complex numbers of absolute value \(1\). Apart from the quadratic case, the argument of \(\tau(\chi)\) has in general no closed form; for instance, the distribution of the arguments of cubic Gauss sums is only partly understood.

## Sources

- Davenport 2000: Gauss sums, \(|\tau(\chi)|=\sqrt N\) for primitive characters, the sign of the quadratic Gauss sum.
- Montgomery–Vaughan 2007: the Gauss sum of an imprimitive character.
- Ireland–Rosen 1990: quadratic Gauss sums and the embedding of quadratic fields in cyclotomic fields.
- Washington 1997: Gauss sums and cyclotomic fields.
- Lean, commit `72fead10`: `New.norm_gaussSum_of_isPrimitive` in `Lib/Analytic/PolyaVinogradov.lean`; `New.norm_thetaSeries_inv` in `Lib/Analytic/DirichletTheta.lean`; `New.QuadField.embOfPrimitiveRoot` in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`, used for `New.Parameters.irreducible_cyclotomic` and `New.Parameters.toCycloField` in `New/Reduction/Data/FieldsAndPlaces.lean`; `Lib/Cyclotomic/Stickelberger.lean` (a weak form of Stickelberger's factorisation: the orders at a place above \(p\), `New.OddPart.stickelberger`, and the family of quotients, `New.OddPart.exists_isJacobiFamily`), used in `Lib/Cyclotomic/OddSha.lean`, whose `New.exists_length_shaOdd_le` bounds the length of the module of odd cocycles `New.Selmer.shaOdd`; its header says that no comparison with \(\text{Ш}^1\) is proved.
