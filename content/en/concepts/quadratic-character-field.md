## Definition

A **fundamental discriminant** is an integer \(D\neq1\) such that either \(D\equiv1\pmod4\) and \(D\) is squarefree, or \(D=4m\) with \(m\equiv2,3\pmod4\) squarefree. These are exactly the discriminants of the [[quadratic-fields|quadratic fields]] \(K=\mathbb Q(\sqrt D)\). The **Kronecker symbol** \(\chi_D(n)=(D/n)\) is the completely multiplicative function of \(n\) defined on primes by
\[
\chi_D(p)=\Bigl(\frac Dp\Bigr)\ \ (p\ \text{an odd prime; Legendre symbol}),\qquad
\chi_D(2)=\begin{cases}0,&D\ \text{even},\\ 1,&D\equiv\pm1\pmod8,\\ -1,&D\equiv\pm3\pmod8.\end{cases}
\]

**Theorem (classical).**

1. \(\chi_D\) is a real primitive [[dirichlet-character|Dirichlet character]] of conductor \(|D|\), and \(\chi_D(-1)=\operatorname{sign}D\). Conversely, every non-trivial real primitive character is \(\chi_D\) for exactly one fundamental discriminant \(D\).
2. **Splitting law**: a prime \(p\) splits, is inert, or ramifies in \(K\) according as \(\chi_D(p)=1,-1,0\) ([[prime-splitting-ramification]]). Equivalently, \(\zeta_K(s)=\zeta(s)L(s,\chi_D)\).
3. **[[class-number-formula-dirichlet|Class number formula]]**: for \(D<0\), \(L(1,\chi_D)=\dfrac{2\pi h}{w\sqrt{|D|}}\); for \(D>0\), \(L(1,\chi_D)=\dfrac{2h\log\varepsilon_D}{\sqrt D}\). Here \(h\) is the class number, \(w\) the number of roots of unity and \(\varepsilon_D>1\) the fundamental unit.

**The special case of Part III.** Let \(d\equiv3\pmod4\) be prime. Then \(-d\) is a fundamental discriminant, and \(\chi_{-d}(n)=(n/d)\) for all \(n\): for odd \(n\) by Jacobi reciprocity, for \(n=2\) by the supplementary law for \((2/d)\) (both sides are 1 if \(d\equiv7\pmod8\) and \(-1\) if \(d\equiv3\pmod8\)). This character is odd. An odd prime \(p\neq d\) is inert in \(\mathbb Q(\sqrt{-d})\) if and only if \((p/d)=-1\).

## Intuition

\(\operatorname{Gal}(K/\mathbb Q)=\{\pm1\}\), and the Frobenius element of a prime \(p\nmid D\) is \(\chi_D(p)\): it is trivial when \(p\) splits and the non-trivial element when \(p\) is inert. The deep point is that this sign depends only on \(p\bmod|D|\), `i.e`. that it is a Dirichlet character; this is quadratic reciprocity, the simplest case of the Kronecker–Weber theorem ([[legendre-jacobi-symbol]], [[abelian-fields-and-characters]]). Since \(\chi_D\) is real, \(L(s,\chi_D)\) is real on the real axis, and whether it has a real zero in \((0,1)\) is a question that classical methods cannot settle ([[exceptional-zero-landau-page]]).

The class number formula says that \(L(1,\chi_D)\) records the arithmetic of \(K\): if it is small, the class number is small or (for real quadratic fields) the fundamental unit is small. The question of Siegel zeros asks whether \(L(1,\chi_D)\) can be smaller than \(|D|^{-\varepsilon}\); Siegel's theorem says that for each \(\varepsilon>0\) this happens only finitely often, but the constant cannot be computed effectively ([[siegel-theorem]]).

## Examples

**\(K=\mathbb Q(\sqrt{-7})\), \(D=-7\).** \(\chi_{-7}(n)=(n/7)\) takes the values \(1,1,-1,1,-1,-1\) at \(n=1,\dots,6\). The ring of integers is \(\mathbb Z[\alpha]\) with \(\alpha=\tfrac{1+\sqrt{-7}}2\), minimal polynomial \(x^2-x+2\).

- \(p=2\): \(\chi_{-7}(2)=1\) (\(-7\equiv1\pmod8\)), split: \(2=\alpha\bar\alpha\), \(N(\alpha)=\tfrac{1+7}4=2\).
- \(p=3\): \((3/7)=-1\), inert: \(x^2-x+2\) takes the values \(2,2,1\) modulo 3 at \(x=0,1,2\), so it has no root.
- \(p=11\): \((11/7)=(4/7)=1\), split: \(11=(2+\sqrt{-7})(2-\sqrt{-7})\).
- \(p=7\): ramified, \(7=-(\sqrt{-7})^2\).
- Parity: \(\chi_{-7}(-1)=\chi_{-7}(6)=-1\), consistent with \(D<0\).
- Special values: \(L(0,\chi_{-7})=-\tfrac17\sum_{a=1}^6a\chi_{-7}(a)=-\tfrac17(1+2-3+4-5-6)=1\); the class number formula with \(h=1,\ w=2\) gives \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.18741\) (numerical summation gives \(1.187410\)), and \(\tfrac{L'}{L}(1,\chi_{-7})\approx0.01564\).

**\(K=\mathbb Q(\sqrt5)\), \(D=5\).** Since \(5\equiv1\pmod4\), reciprocity gives \((5/p)=(p/5)\), so \(\chi_5(n)=(n/5)\); it is even, consistent with \(D>0\). \(\chi_5(2)=-1\) (\(5\equiv5\pmod8\)): 2 is inert, and \(x^2-x-1\) has no root modulo 2. \(\chi_5(11)=(11/5)=(1/5)=1\): 11 splits, \(11=\tfrac{7+\sqrt5}2\cdot\tfrac{7-\sqrt5}2\). The fundamental unit is \(\varepsilon_5=\tfrac{1+\sqrt5}2\), the class number is 1, and the class number formula gives \(L(1,\chi_5)=2\log\varepsilon_5/\sqrt5\approx0.430409\).

**The coefficients in the inert-prime identity.** For \(d=7\), the value of \(1-\chi(p^i)\) at a prime power is 2 when \(p\) is inert and \(i\) is odd (`e.g`. \(1-\chi(3)=2\)), 0 when \(i\) is even (\(1-\chi(9)=0\)), 1 when \(p=7\), and 0 when \(p\) splits.

## Role in this problem

- **The inert-prime identity (Result 3).** Let \(d>3\) be a prime \(\equiv3\pmod4\) and \(\chi\) the quadratic character modulo \(d\). The truncated terms of odd powers at the inert primes (weight \(2\log p\)), plus the term at \(d\), equal exactly \(a\bigl(\log\tfrac aw-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)+w(G-G_\chi)(\tfrac aw)\); the proof uses only the table of coefficients above ([[inert-prime-identity]]) {{status:paper}}. For \(\tfrac{L'}{L}(1,\chi_{-d})\) to make sense one needs \(L(1,\chi_{-d})\neq0\) ([[l-nonvanishing-re-one]]); §5.1 of the main-line paper checks both sides numerically for \(d=7\).
- **The \(d\) of a host.** The prime \(d\equiv7\pmod{16}\) of the host data gives the imaginary quadratic field \(\mathbb Q(\sqrt{-d})\), and the divisibility gained along the chain lives at its inert primes ([[host]]) {{status:paper}}.
- **How the archive writes it.** The archive defines its own Kronecker symbol: `kronSym D n = jacobiSym D (n / 2 ^ n.factorization 2) * kron2 D ^ n.factorization 2`, where `kron2 D` is the \(\chi_D(2)\) above, and puts `chDir d = kron (-(d : ℤ))` (`Formalism/PeriodIntegrals/ClassNumImQ.lean`) {{status:code-review}}. It also states \(\zeta_K=\zeta\cdot L(s,\chi)\) as the proposition `SqfZetaFactor.Statement`: for squarefree \(d\equiv3\pmod4\), a character modulo \(d\) with \(\chi(k)=(k/d)\), and a quadratic field \(K\) containing \(\sqrt{-d}\), `dedekindZeta K s = riemannZeta s * LFunction χ s` on \(\operatorname{Re}s>1\) {{status:code-review}}.
- **Real characters and exceptional zeros.** The choice of auxiliary primes in Part VIII has to cope with possible exceptional zeros of real characters ([[exceptional-zero-landau-page]], [[siegel-theorem]], [[real-box-thin-scale]]).

## Common pitfalls

- **The modulus of \(\chi_D\) is \(|D|\), not the squarefree part of \(|D|\).** For instance the character of \(\mathbb Q(i)\) is \(\chi_{-4}\) modulo 4, and that of \(\mathbb Q(\sqrt3)\) has modulus 12 (the example in [[primitive-character-conductor]]).
- **\((p/d)\) versus \((-d/p)\).** They agree for odd primes \(p\neq d\) when \(d\equiv3\pmod4\); for \(d\equiv1\pmod4\) the discriminant of \(\mathbb Q(\sqrt{-d})\) is \(-4d\) and the character is different.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): the Kronecker symbol, real primitive characters and the class number formula.
- Ireland–Rosen 1990 (*A Classical Introduction to Modern Number Theory*): splitting of primes in quadratic fields.
- Main-line paper (paper-adriazola-route) Result 3, §5.1 Proposition 5.1 (the inert-prime identity and the numerical check for \(d=7\)).
- Archive: `src/Formalism/PeriodIntegrals/ClassNumImQ.lean` (`kron2`, `kronSym`, `kron`, `chDir`, `Induces`); `src/GroundTheory/HeightsAndTheta/Heights/QuadraticFields/SqfZetaFactor.lean` (`SqfZetaFactor.Statement`).
