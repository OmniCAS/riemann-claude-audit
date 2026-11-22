## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\) and \(e(x)=e^{2\pi ix}\). The **Gauss sum** of \(\chi\) is

\[
\tau(\chi)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac aN\right),
\qquad\text{and more generally}\qquad
\tau(\chi,b)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac{ab}N\right)\quad(b\in\mathbb Z).
\]

It pairs the multiplicative character \(\chi\) with the additive character \(a\mapsto e(a/N)\).

**Properties.**

1. If \(\gcd(b,N)=1\), the substitution \(a\mapsto ab^{-1}\) gives \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\).
2. If \(\chi\) is **primitive**, then \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\) for **all** \(b\): for \(\gcd(b,N)>1\) both sides are 0. That the left side vanishes is exactly where primitivity is needed.
3. If \(\chi\) is primitive, then \(|\tau(\chi)|=\sqrt N\). Proof: by property 2, \(\sum_{b\bmod N}|\tau(\chi,b)|^2=\varphi(N)|\tau(\chi)|^2\); on the other hand, expanding the square and summing over \(b\) leaves only the terms with \(a=a'\), so the left side is \(N\sum_a|\chi(a)|^2=N\varphi(N)\).
4. \(\overline{\tau(\chi)}=\chi(-1)\,\tau(\bar\chi)\); hence for primitive \(\chi\), \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\).
5. **The imprimitive case**: if \(\chi\) is induced by the primitive character \(\chi^*\) modulo \(N^*\), then \(\tau(\chi)=\mu(N/N^*)\,\chi^*(N/N^*)\,\tau(\chi^*)\). So the Gauss sum of an imprimitive character can be 0, and its absolute value need not be \(\sqrt N\).
6. **Quadratic Gauss sums**: for an odd prime \(p\), \(\tau\bigl((\cdot/p)\bigr)^2=(-1/p)\,p\); Gauss determined the sign: \(\tau=\sqrt p\) for \(p\equiv1\pmod4\) and \(\tau=i\sqrt p\) for \(p\equiv3\pmod4\). Hence \(\sqrt{(-1/p)p}\in\mathbb Q(\zeta_p)\): every quadratic field lies in a cyclotomic field.

**Root number.** For a primitive character of parity index \(\mathfrak a\), \(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\) is the root number; by property 3, \(|\varepsilon(\chi)|=1\). It is the constant in the [[functional-equation-dirichlet|functional equation]].

## Intuition

Property 2 can be read as the finite Fourier expansion of \(\chi\): \(\chi(n)\,\tau(\bar\chi)=\sum_a\bar\chi(a)e(an/N)\), `i.e`. the discrete Fourier transform of a primitive character is its own conjugate times \(\tau(\bar\chi)/N\). So wherever one applies Poisson summation to \(\chi\) (the functional equation), the Gauss sum appears as the “cost of the Fourier transform”. \(|\tau(\chi)|=\sqrt N\) is square-root cancellation in a sum of \(\varphi(N)\) unit complex numbers, the simplest and completely exact instance of the “square-root size” phenomenon.

## Examples

**Modulo 5** (\(\zeta=e^{2\pi i/5}\); the character table is in [[dirichlet-character]]).

- \(\chi_2=(\cdot/5)\): \(\tau=\zeta-\zeta^2-\zeta^3+\zeta^4=2\cos72^\circ-2\cos144^\circ=0.618034+1.618034=2.236068=\sqrt5\). Even character, \(\varepsilon=1\), as property 6 says (\(5\equiv1\pmod4\)).
- \(\chi_1\) (\(\chi_1(2)=i\), odd): \(\tau=\zeta+i\zeta^2-i\zeta^3-\zeta^4=(\zeta-\zeta^4)+i(\zeta^2-\zeta^3)=2i\sin72^\circ-2\sin144^\circ\approx-1.175571+1.902113\,i\). \(|\tau|^2=1.381966+3.618034=5\). The root number \(\varepsilon(\chi_1)=\tau/(i\sqrt5)\approx0.850651+0.525731\,i\) has argument about \(31.72^\circ\); it is not \(\pm1\).

**Modulo 3.** \(\tau(\chi_{-3})=e^{2\pi i/3}-e^{4\pi i/3}=i\sqrt3\); odd character, \(\varepsilon=1\) (\(3\equiv3\pmod4\)).

**The quadratic Gauss sum modulo 7.** The squares modulo 7 are \(1,2,4\), the non-squares \(3,5,6=7-4,7-2,7-1\), and \(\zeta_7^a-\zeta_7^{-a}=2i\sin\tfrac{2\pi a}7\), so
\[
\tau\bigl((\cdot/7)\bigr)=2i\Bigl(\sin\tfrac{2\pi}7+\sin\tfrac{4\pi}7-\sin\tfrac{\pi}7\Bigr)=2i\,(0.781831+0.974928-0.433884)=2.645751\,i=i\sqrt7 ,
\]
in agreement with property 6 (\(7\equiv3\pmod4\)); hence \(\sqrt{-7}\in\mathbb Q(\zeta_7)\).

**Imprimitive.** Let \(\chi\) modulo 25 be induced by \((\cdot/5)\). Writing \(a=b+5k\) (\(b=1,\dots,4\), \(k=0,\dots,4\)), \(\chi(a)=(b/5)\), so
\[
\tau(\chi)=\sum_{b=1}^4\Bigl(\frac b5\Bigr)e\!\left(\frac b{25}\right)\sum_{k=0}^4e\!\left(\frac k5\right)=0 ,
\]
in agreement with property 5 (\(\chi^*(25/5)=\chi^*(5)=0\)). The trivial character modulo 5: \(\tau(\mathbf 1_5)=\zeta+\zeta^2+\zeta^3+\zeta^4=-1\) (property 5: \(\mu(5)=-1\)).

A numerical check of \(|\tau(\chi)|^2=q\) for all primitive characters of modulus at most 30 is in the [Computations section](#/computations?at=functional-equations).

## Role in this problem

- **The root number in the endgame.** Mathlib defines the root number as `rootNumber χ = gaussSum χ stdAddChar / I ^ a / N ^ (1/2)`; it appears on the right side of the functional equation `IsPrimitive.completedLFunction_one_sub` ([[functional-equation-dirichlet]]). This site's certified `RHAudit.prim_reflect` uses this identity only in the direction “the right side vanishes, so the left side vanishes”; neither the value of the root number nor its being non-zero or of absolute value 1 is used {{status:certified}}.
- **Host fields.** Property 6 says \(\mathbb Q(\sqrt{-d})\subset\mathbb Q(\zeta_d)\) (\(d\equiv3\pmod4\)); this is how the host field \(E\subset\mathbb Q(\zeta_N)\) places the quadratic characters \((\cdot/q)\), \((\cdot/d)\) inside a cyclotomic field ([[host-field-existence]], [[cyclotomic-fields]]). §9.4 of the main-line paper lists “the Galois theory of cyclotomic fields with quadratic Gauss sums” among the classical facts on which the host construction depends {{status:unverified}}.
- **Part VI.** Cyclotomic units and Gauss sums form Euler systems, which bound character components of class groups of cyclotomic fields ([[gauss-sum-euler-system]]).
- **The analogy of Part II.** That Gauss sums and [[jacobi-sum|Jacobi sums]] over finite fields have absolute value \(\sqrt p\) is the simplest case of the Riemann hypothesis for curves ([[weil-bound-character-sums]]).

## Common pitfalls

- **\(|\tau(\chi)|=\sqrt N\) holds only for primitive characters**; see the examples modulo 25 and of the trivial character above.
- **The root number is in general not \(\pm1\).** For real primitive characters it is 1 (Gauss's sign theorem); for complex characters it is a general complex number of absolute value 1.
- **Mathlib's `gaussSum` is a general definition** (a multiplicative and an additive character on a finite commutative ring), and results such as `gaussSum_mul_gaussSum_eq_card` require the domain to be a finite field; in the pinned Mathlib version this site did not find \(|\tau(\chi)|=\sqrt N\) for primitive characters of composite modulus.
- **The absolute value is known, the argument is not.** Apart from the quadratic case, the argument of \(\tau(\chi)\) has in general no closed form; for instance, how the arguments of cubic Gauss sums are distributed is a question raised by Kummer and only partly answered. The functional equation needs only that \(\varepsilon(\chi)\) exists, not its value.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Gauss sums, \(|\tau(\chi)|=\sqrt N\) for primitive characters, and the sign of quadratic Gauss sums.
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): the Gauss sum of an imprimitive character.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/GaussSum.lean` (`gaussSum`, `gaussSum_mul_gaussSum_eq_card`, `gaussSum_sq`); `Mathlib/NumberTheory/DirichletCharacter/GaussSum.lean` (`gaussSum_mulShift_of_isPrimitive`, `gaussSum_eq_zero_of_isPrimitive_of_not_isPrimitive`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`rootNumber`).
- Main-line paper (paper-adriazola-route) §9.4.
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.prim_reflect`).
