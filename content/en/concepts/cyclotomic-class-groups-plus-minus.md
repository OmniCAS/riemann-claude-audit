## Content

Let \(E\) be an abelian CM field ([[cm-fields]]), \(J\) complex conjugation, \(p\) an odd prime and \(A_E\) the \(p\)-part of the class group of \(E\). \(J\) is an involution of \(A_E\) and \(2\) is invertible in \(\mathbb Z_p\), so
\[
A_E=A_E^+\oplus A_E^-,\qquad A_E^\pm=\tfrac{1\pm J}2A_E ,
\]
the **plus part** and the **minus part**. Let \(E=\mathbb Q(\zeta_p)\), \(\Delta=\operatorname{Gal}(E/\mathbb Q)\) and \(\omega\) the Teichmüller character; \(|\Delta|=p-1\) is prime to \(p\), so \(A=\bigoplus_{i\bmod p-1}A(\omega^i)\) with \(A(\omega^i)=\varepsilon_iA\), \(\varepsilon_i=\frac1{p-1}\sum_{a}\omega^i(a)\sigma_a^{-1}\). \(J=\sigma_{-1}\) acts on \(A(\omega^i)\) by \((-1)^i\), so \(A^+\) consists of the components with even \(i\) and \(A^-\) of those with odd \(i\).

Proposition 1 (the plus part is the class group of the real subfield). \(A_E^+\cong A_{E^+}\), with \(E^+\) the maximal real subfield.

Theorem 2 (Stickelberger). Let \(G=\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\) and \(\theta_N=\sum_{a\bmod N,\ (a,N)=1}\bigl\{\tfrac aN\bigr\}\sigma_a^{-1}\in\mathbb Q[G]\). If \(\beta\in\mathbb Z[G]\) satisfies \(\beta\theta_N\in\mathbb Z[G]\), then \(\beta\theta_N\) annihilates the class group of \(\mathbb Q(\zeta_N)\).

Theorem 3 (Herbrand–Ribet). Let \(i\) be odd with \(3\le i\le p-2\). Then \(A(\omega^i)\ne0\) if and only if \(p\mid B_{p-i}\). (“Only if” is Herbrand's theorem, “if” is Ribet's.)

Theorem 4 (orders from the main conjecture). For odd \(i\ne1\), \(\#A(\omega^i)=\#\mathbb Z_p/B_{1,\omega^{-i}}\mathbb Z_p\) (Mazur–Wiles).

Theorem 5 (reflection theorem, Leopoldt). For even \(i\), \(\operatorname{rk}_pA(\omega^i)\le\operatorname{rk}_pA(\omega^{1-i})\le1+\operatorname{rk}_pA(\omega^i)\). In particular \(A^+\ne0\) implies \(A^-\ne0\), that is, \(p\) is irregular.

## Proof

Proposition 1. Let \(i\colon A_{E^+}\to A_E\) be extension of ideals and \(N\colon A_E\to A_{E^+}\) the norm. \(N\circ i=2\), so \(i\) is injective on \(p\)-parts; \(i\circ N=1+J\), which is multiplication by \(2\) on \(A_E^+\), so \(A_E^+\) lies in the image of \(i\), and the image of \(i\) is fixed by \(J\). Hence \(i\colon A_{E^+}\to A_E^+\) is an isomorphism.

Herbrand's direction from Theorem 2. Take \(N=p\) and \(\beta=c-\sigma_c\) with \(c\) prime to \(p\); then \(\beta\theta_p\in\mathbb Z[G]\) annihilates \(A\). On \(A(\omega^i)\), \(\sigma_a\) acts by \(\omega^i(a)\), so \(\theta_p\) acts by \(\sum_a\{a/p\}\omega^{-i}(a)=B_{1,\omega^{-i}}\) and \(\beta\) by \(c-\omega^i(c)\). For \(i\ne1\) one can choose \(c\) with \(c-\omega^i(c)\) a \(p\)-adic unit, so \(B_{1,\omega^{-i}}\) (which is \(p\)-integral) annihilates \(A(\omega^i)\). By the Kummer congruences, \(B_{1,\omega^{-i}}\equiv B_{p-i}/(p-i)\pmod p\); if \(p\nmid B_{p-i}\), it is a unit and \(A(\omega^i)=0\). For Theorem 2, Ribet's direction, and Theorems 4 and 5 see the sources.

## Examples

\(p=37\): the class number of \(\mathbb Q(\zeta_{37})\) is \(37\) and that of its real subfield is \(1\). By Theorem 3 the only non-zero component is \(A(\omega^5)\) (\(37\mid B_{32}\), \(37-5=32\)), which lies in the minus part; the plus part is zero. By Theorem 5, if an even component \(A(\omega^i)\) (\(2\le i\le p-3\)) is non-zero, then \(A(\omega^{1-i})\ne0\), and by Theorem 3 (\(1-i\equiv p-i\)) \(p\mid B_i\); so regular primes satisfy Vandiver's conjecture, and non-zero components of the plus part can only occur at the indices of irregular pairs \((p,i)\).

## Role in this problem

The main line applies the same splitting to Galois cocycles: cocycles over a CM field in a Tate twist \(O/\ell^\nu(-e)\) split under complex conjugation into even and odd classes ([[even-odd-classes]]), and the odd classes are the twisted analogue of the minus part here. The odd classes are controlled by an annihilation result of Stickelberger type: Stickelberger's factorisation of Gauss sums (only for Gauss sums over prime fields) gives a family of units of Jacobi type, and through Kolyvagin's derivative classes and the reciprocity law one explicit integer \(4X^2\) kills each odd character component, with \(X\) built from generalised Bernoulli numbers, and \(4\varphi(N)\cdot4X^2\) kills the odd classes ([[odd-class-bound]], [[bernoulli-numbers]]). This is an analogue of Theorem 2, and it takes the place of Theorem 4: the main line needs only an explicit upper bound for the length at finite level, not an equality of characteristic ideals. The even classes are the analogue of the plus part; the main line does not bound their orders but avoids them with auxiliary places in triangles ([[triangle-primes]]), and only odd classes appear in the bound for denominators ([[denominator-bound]]). Theorems 3 and 5 are not used.

## Sources

- Washington 1997 (plus and minus parts, Stickelberger's theorem, Herbrand's theorem, the reflection theorem, the class number of \(\mathbb Q(\zeta_{37})\)); Stickelberger 1890; Herbrand 1932; Ribet 1976; Mazur–Wiles 1984; Leopoldt 1958; Greither 1992 (bounds at finite level).
- Lean (commit `72fead10`): `Lib/Cyclotomic/Stickelberger.lean` (`New.OddPart.stickelberger`: the orders of Gauss sums at a place above \(p\); `New.OddPart.exists_isJacobiFamily`: the family of units of Jacobi type); `Lib/Cyclotomic/Kolyvagin/ReciprocityComponentBounds.lean` (`New.OddPart.nsmul_component_eq_zero`: \(4X^2\) kills the odd component); `Lib/Cyclotomic/OddSha.lean` (`New.OddPart.nsmul_shaOdd_eq_zero_of_isStickelbergerBound`: \(4\varphi(N)\cdot4X^2\) kills the odd classes; `New.exists_length_shaOdd_le`); `New/Congruences/FirstOrder/EvenClasses.lean` (`New.Selmer.evenClasses`).
- Liu, *The Rhythm of Primes*, Appendix B.25, Theorem B.41, p. 484; §39.1, p. 379.
