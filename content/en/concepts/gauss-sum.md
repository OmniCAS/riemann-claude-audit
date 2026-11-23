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

The root number appears in the [[functional-equation-dirichlet|functional equation]] of a primitive character. The endgame of the proof route uses the functional equation only to send zeros of \(L(s,\psi)\) to zeros of \(L(1-s,\bar\psi)\); this step uses only that one side vanishes when the other does, and not the value of the root number ([[critical-line-primitive]]).

The later parts of the route work in subfields of cyclotomic fields. The host field lies in a cyclotomic field \(\mathbb Q(\zeta_N)\), and the quadratic characters \((\cdot/q)\) and \((\cdot/d)\) correspond, through quadratic Gauss sums, to quadratic subfields of it ([[host-field-existence]], [[cyclotomic-fields]]). On the Galois side, the Euler system of cyclotomic units and Gauss sums bounds the character components of class groups ([[gauss-sum-euler-system]]).

## Common pitfalls

\(|\tau(\chi)|=\sqrt N\) holds only for primitive characters; see the examples modulo \(25\) and of the principal character above. The root number is in general not \(\pm1\): real primitive characters have root number \(1\), which is Gauss's theorem on the sign of the quadratic Gauss sum and is not trivial; complex characters have root numbers that are general complex numbers of absolute value \(1\). Apart from the quadratic case, the argument of \(\tau(\chi)\) has in general no closed form; for instance, the distribution of the arguments of cubic Gauss sums is only partly understood.

## Sources

- Davenport 2000: Gauss sums, \(|\tau(\chi)|=\sqrt N\) for primitive characters, the sign of the quadratic Gauss sum.
- Montgomery–Vaughan 2007: the Gauss sum of an imprimitive character.
- Ireland–Rosen 1990: quadratic Gauss sums and the embedding of quadratic fields in cyclotomic fields.
- Washington 1997: Gauss sums and cyclotomic fields.
