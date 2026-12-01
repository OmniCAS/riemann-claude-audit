## Definition

An integer \(D\neq1\) is called a **fundamental discriminant** if either \(D\equiv1\pmod4\) and \(D\) is squarefree, or \(D=4m\) with \(m\equiv2,3\pmod4\) squarefree. These are exactly the discriminants of the [[quadratic-fields|quadratic fields]] \(K=\mathbb Q(\sqrt D)\). For such \(D\), the **Kronecker symbol** \(\chi_D(n)=(D/n)\) is the completely multiplicative function on the integers determined by
\[
\chi_D(p)=\Bigl(\frac Dp\Bigr)\ (p\ \text{an odd prime; Legendre symbol}),\qquad
\chi_D(2)=\begin{cases}0,&D\ \text{even},\\ 1,&D\equiv\pm1\pmod8,\\ -1,&D\equiv\pm3\pmod8,\end{cases}
\]
together with \(\chi_D(-1)=\operatorname{sgn}D\) and \(\chi_D(0)=0\). Substituting \(n=\pm\prod p^{e_p}\) into complete multiplicativity gives \(\chi_D(n)\). On positive odd \(n\) it is the [[legendre-jacobi-symbol|Jacobi symbol]] \((D/n)\).

Let \(D\) be a fundamental discriminant and \(K=\mathbb Q(\sqrt D)\). The following four classical results hold for \(\chi_D\).

1. \(\chi_D\) is a real primitive [[dirichlet-character|Dirichlet character]] of conductor \(|D|\), with \(\chi_D(-1)=\operatorname{sgn}D\). Conversely, every non-principal real primitive character is \(\chi_D\) for exactly one fundamental discriminant \(D\).
2. A prime \(p\) splits, is inert or ramifies in \(K\) according as \(\chi_D(p)=1,-1,0\) ([[prime-splitting-ramification]]).
3. For \(\operatorname{Re}s>1\), the Dedekind zeta function of \(K\) satisfies \(\zeta_K(s)=\zeta(s)L(s,\chi_D)\).
4. Let \(h\) be the class number of \(K\), \(w\) the number of roots of unity in \(K\), and, for \(D>0\), \(\varepsilon_D>1\) the fundamental unit. Then
\[
L(1,\chi_D)=\frac{2\pi h}{w\sqrt{|D|}}\quad(D<0),\qquad L(1,\chi_D)=\frac{2h\log\varepsilon_D}{\sqrt D}\quad(D>0).
\]

Item 3 follows from item 2 by comparing Euler factors. The factor of the right-hand side at a prime \(p\) is \((1-p^{-s})^{-1}(1-\chi_D(p)p^{-s})^{-1}\). If \(p\) splits, there are two prime ideals of norm \(p\) above \(p\), and the factor of \(\zeta_K\) is \((1-p^{-s})^{-2}\); if \(p\) is inert, there is one prime ideal of norm \(p^2\), and the factor is \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\); if \(p\) ramifies, there is one prime ideal of norm \(p\), and the factor is \((1-p^{-s})^{-1}\). In the three cases this agrees with the right-hand side for \(\chi_D(p)=1,-1,0\) respectively.

## Intuition

The Galois group of \(K/\mathbb Q\) is \(\{\pm1\}\), and the Frobenius element of a prime \(p\nmid D\) is \(\chi_D(p)\): it is trivial when \(p\) splits and the non-trivial element when \(p\) is inert. The deep point is that this sign depends only on \(p\bmod|D|\), that is, it is a Dirichlet character. This is quadratic reciprocity, and it is the simplest case of the Kronecker–Weber theorem ([[cyclotomic-fields]]).

The class number formula shows that \(L(1,\chi_D)\) records the arithmetic of \(K\): if it is small, the class number is small, or (for real quadratic fields) the fundamental unit is small. The size of \(L(1,\chi_D)\) is in turn tied to real zeros near \(1\). If \(L(\beta,\chi_D)=0\) for a real \(\beta\) close to \(1\), the mean value theorem gives \(L(1,\chi_D)=(1-\beta)L'(\sigma,\chi_D)\) with \(\beta<\sigma<1\), and \(|L'(\sigma,\chi_D)|\ll\log^2|D|\) for \(1-1/\log|D|\le\sigma\le1\). So the closer the zero is to \(1\), the smaller \(L(1,\chi_D)\) is. Two kinds of lower bound are known. For \(D<0\), \(h\ge1\) and \(w\le6\) give the effective bound \(L(1,\chi_D)\ge\pi/(3\sqrt{|D|})\). Siegel's theorem gives, for every \(\varepsilon>0\), a constant \(c(\varepsilon)>0\) with \(L(1,\chi_D)>c(\varepsilon)|D|^{-\varepsilon}\), and correspondingly real zeros satisfy \(\beta<1-c'(\varepsilon)|D|^{-\varepsilon}\); but the constant \(c(\varepsilon)\) cannot be computed effectively ([[siegel-theorem]]). Whether real zeros can really come this close to \(1\) is the problem of the [[exceptional-zero-landau-page|exceptional zero]].

## Examples

\(K=\mathbb Q(\sqrt{-7})\), \(D=-7\). By reciprocity \(\chi_{-7}(n)=(n/7)\), which takes the values \(1,1,-1,1,-1,-1\) at \(n=1,\dots,6\). The ring of integers is \(\mathbb Z[\alpha]\) with \(\alpha=\tfrac{1+\sqrt{-7}}2\), whose minimal polynomial is \(x^2-x+2\). The prime \(2\): \(-7\equiv1\pmod8\), so \(\chi_{-7}(2)=1\), and \(2\) splits as \(\alpha\bar\alpha\), the norm of \(\alpha\) being \(\tfrac{1+7}4=2\). The prime \(3\): \((3/7)=-1\), and \(3\) is inert; \(x^2-x+2\) takes the values \(2,2,1\) modulo \(3\) at \(x=0,1,2\) and has no root. The prime \(11\): \((11/7)=(4/7)=1\), and \(11=(2+\sqrt{-7})(2-\sqrt{-7})\). The prime \(7\) ramifies: \(7=-(\sqrt{-7})^2\). Also \(\chi_{-7}(-1)=\chi_{-7}(6)=-1\), in accordance with \(D<0\). The class number is \(h=1\) and \(w=2\), so the class number formula gives \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.187410\). The number \(\tfrac{L'}{L}(1,\chi_{-7})\approx0.015636\) is computed from the Laurent expansion of the Hurwitz zeta function at \(s=1\); see the [computations](#/computations?at=class-number-formula). For \(d=7\) and \(q=1\) the constant of the prime remainder is \(c_1=\tfrac{L'}{L}(1,\chi_{-7})-\gamma-1\approx-1.561580\) ([[one-sided-criterion]]).

\(K=\mathbb Q(\sqrt5)\), \(D=5\). Since \(5\equiv1\pmod4\), reciprocity gives \((5/p)=(p/5)\), so \(\chi_5(n)=(n/5)\); it is even, in accordance with \(D>0\). As \(5\equiv5\pmod8\), \(\chi_5(2)=-1\) and \(2\) is inert: \(x^2-x-1\) has no root modulo \(2\). \(\chi_5(11)=(11/5)=1\), and \(11\) splits: \(11=\tfrac{7+\sqrt5}2\cdot\tfrac{7-\sqrt5}2\). The fundamental unit is \(\varepsilon_5=\tfrac{1+\sqrt5}2\) and the class number is \(1\), so the class number formula gives \(L(1,\chi_5)=2\log\varepsilon_5/\sqrt5\approx0.430409\).

## Role in this problem

The main line works in \(K=\mathbb Q(\sqrt{-d})\), \(d\) a prime \(\equiv7\pmod8\). Then \(-d\) is a fundamental discriminant, and \(\chi_{-d}(n)=(n/d)\) for all integers \(n\): at odd primes by reciprocity, at \(2\) because both sides are \(1\), and at \(-1\) because both are \(-1\). Item 2 decides the weight \(\lambda_q(n)=\Lambda(n)(1-\chi_d(n))\) of the prime remainder: \(1-\chi_d(p^i)\) is \(2\) at odd powers of inert primes, \(0\) at even powers of inert primes and at all powers of split primes, and \(1\) at the powers of \(d\) ([[one-sided-criterion]]). The inert primes are the primes at which elliptic curves with complex multiplication by \(K\) have supersingular reduction, which is where the divisibility of the construction comes from ([[argument-architecture]]). Item 3 is proved in the code for these fields, together with the oddness of the class number. Since \(L(1,\chi_d)\ne0\) ([[l-nonvanishing-re-one]]), \(\tfrac{L'}{L}(1,\chi_d)\) is finite; it enters the constant of the prime remainder, \(c_1=\tfrac{L'}{L}(1,\chi_d)-\gamma-1\) for \(q=1\), and the period \(\Omega=\exp\bigl(\gamma-\tfrac{L'}{L}(1,\chi_d)\bigr)\cdot2\pi/\mathrm{rd}_E\) of the CM curves ([[sizes-of-data]]).

## Common pitfalls

The modulus of \(\chi_D\) is \(|D|\), not the squarefree part of \(|D|\). For instance the character of \(\mathbb Q(i)\) is \(\chi_{-4}\) modulo \(4\), and the character of \(\mathbb Q(\sqrt3)\) has modulus \(12\) (see the example in [[primitive-character-conductor]]). Likewise, for \(d\equiv1\pmod4\) the discriminant of \(\mathbb Q(\sqrt{-d})\) is \(-4d\), and its character is not \((\cdot/d)\).

## Sources

- Davenport 2000: the Kronecker symbol, real primitive characters and the class number formula; Siegel's theorem.
- Ireland–Rosen 1990: decomposition of primes in quadratic fields.
- Lean, commit `72fead10`: `New.chiK` (the Legendre symbol as the character of \(K\)), `New.QuadField.q_eq_iff_chiK_ne_neg_one` and `New.QuadField.span_eq_or_exists_span_eq_mul` (item 2 for \(p\ne d\)), `New.chowlaSelbergConst` (\(\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\)) in `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`; `New.QuadField.eulerProd_one_eq_zeta_mul` (item 3 for real \(s>1\)) and `New.QuadField.classGroup_sq_bijective` (odd class number) in `Lib/CM/ChowlaSelberg.lean`; `New.re_logDerivMean_one` in `New/Reduction/Zeros/PrimeError.lean` (\(c_1\)).
