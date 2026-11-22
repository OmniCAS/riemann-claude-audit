## Definition

Let \(p\) be a prime and \(\chi_1,\chi_2\) characters of \(\mathbb F_p^\times\) (`i.e`. [[dirichlet-character|Dirichlet characters]] modulo \(p\)), with the convention that every character, the trivial one included, is 0 at 0. The **Jacobi sum** is

\[
J(\chi_1,\chi_2)=\sum_{a\in\mathbb F_p}\chi_1(a)\,\chi_2(1-a).
\]

The same definition works over any finite field \(\mathbb F_q\). **Basic facts** (\(\chi\) denotes a non-trivial character):

1. \(J(\mathbf 1,\mathbf 1)=p-2\) and \(J(\mathbf 1,\chi)=-1\).
2. \(J(\chi,\bar\chi)=-\chi(-1)\): for \(a\neq0,1\), \(\chi(a)\bar\chi(1-a)=\chi\bigl(a/(1-a)\bigr)\), and \(a/(1-a)\) runs exactly over \(\mathbb F_p^\times\setminus\{-1\}\).
3. If \(\chi_1,\chi_2,\chi_1\chi_2\) are all non-trivial, then
\[
J(\chi_1,\chi_2)=\frac{\tau(\chi_1)\,\tau(\chi_2)}{\tau(\chi_1\chi_2)},\qquad |J(\chi_1,\chi_2)|=\sqrt p .
\]
Proof: \(\tau(\chi_1)\tau(\chi_2)=\sum_{a,b}\chi_1(a)\chi_2(b)e\bigl(\tfrac{a+b}p\bigr)\). Group by \(c=a+b\). The terms with \(c=0\) give \(\chi_2(-1)\sum_a(\chi_1\chi_2)(a)=0\); for \(c\neq0\) the substitution \(a=cx\) gives \((\chi_1\chi_2)(c)e(c/p)J(\chi_1,\chi_2)\), and summing over \(c\) gives \(J\cdot\tau(\chi_1\chi_2)\). The absolute value follows from \(|\tau|=\sqrt p\) for [[gauss-sum|Gauss sums]].

**Counting.** The number of solutions of \(x^2+y^2=1\) (and in general of \(ax^m+by^n=c\)) over \(\mathbb F_p\) can be written with Jacobi sums: with \(\eta\) the quadratic character, \(\#\{x:x^2=a\}=1+\eta(a)\), so
\[
\#\{(x,y):x^2+y^2=1\}=\sum_{a+b=1}\bigl(1+\eta(a)\bigr)\bigl(1+\eta(b)\bigr)=p+J(\eta,\eta)=p-\eta(-1).
\]

## Intuition

A Jacobi sum pairs two characters under “additive convolution”; it counts the points on the curve \(x^m+y^n=1\). \(|J|=\sqrt p\) says that the number of points deviates from \(p\) by a square-root amount: these are among the earliest cases of the Riemann hypothesis for curves over finite fields, proved by Gauss and Jacobi purely algebraically (through Gauss sums). Conversely, Weil's theorem for general curves writes the number of points as a sum of Frobenius eigenvalues, and for Fermat curves these eigenvalues are exactly Jacobi sums; this was one of the starting points of Weil's conjectures.

## Examples

**\(p=5\), \(\chi=\chi_1\)** (\(\chi(2)=i\); table in [[dirichlet-character]]):
\[
J(\chi,\chi)=\underbrace{\chi(2)\chi(4)}_{a=2}+\underbrace{\chi(3)\chi(3)}_{a=3}+\underbrace{\chi(4)\chi(2)}_{a=4}=-i+(-1)+(-i)=-1-2i .
\]
(The terms \(a=0,1\) vanish.) \(|J|^2=1+4=5\), so \(5=1^2+2^2\): Jacobi sums give a constructive proof that primes \(p\equiv1\pmod4\) are sums of two squares. Check with Gauss sums: \(\tau(\chi)^2=\sqrt5\,(-1-2i)\) (\(\tau(\chi)\approx-1.175571+1.902113i\)) and \(\tau(\chi^2)=\tau\bigl((\cdot/5)\bigr)=\sqrt5\); the ratio is indeed \(-1-2i\). As a by-product, the square of the root number is \(\varepsilon(\chi)^2=-\tau(\chi)^2/5=(1+2i)/\sqrt5\).

**Fact 2**: \(J(\chi,\bar\chi)=-\chi(-1)=-\chi(4)=1\).

**Counting**: for \(p=5\), \(\eta(-1)=\eta(4)=1\), so \(x^2+y^2=1\) has \(5-1=4\) solutions, namely \((\pm1,0),(0,\pm1)\); for \(x=\pm2\), \(y^2=1-4=2\) is not a square.

**\(p=7\), a cubic character.** Put \(\chi(3)=\omega=e^{2\pi i/3}\) (the \(\psi\) of the example in [[character-order-subgroup]]). Direct summation gives \(J(\chi,\chi)=-1-3\omega=\tfrac12-\tfrac{3\sqrt3}2i\), and \(|J|^2=1-3+9=7\). Hence \(4\cdot7=28=1^2+27\cdot1^2\): an instance of Gauss's theorem that \(p\equiv1\pmod3\) can be written as \(L^2+27M^2\). The number of points of the curve \(x^3+y^3=1\) over \(\mathbb F_7\): counting as above with \(\#\{x:x^3=a\}=1+\chi(a)+\bar\chi(a)\),
\[
N=p+2\operatorname{Re}J(\chi,\chi)-2\chi(-1)=7+1-2=6 .
\]
Directly: the cubes modulo 7 are \(0,1,6\), so only \(x^3+y^3=0+1\) or \(1+0\) is possible, with 3 solutions each, 6 in all.

## Role in this problem

- **The development's “Jacobi sums over primes” are not these.** When choosing the auxiliary pair of primes in Part VIII, the development and the main-line paper bound sums such as \(\sum_{q\in P}(n/q)(n'/q)\): \(q\) runs over a set of candidate primes (\(q\equiv3\pmod8\), in a prescribed interval) and the summand is a product of two [[legendre-jacobi-symbol|Legendre symbols]]. By reciprocity, \(q\mapsto(nn'/q)\) is a real Dirichlet character in \(q\), so this is a **sum of a character over primes**; its size is governed by the zeros of an L-function, and it is small except for at most one exception determined by the Landau–Page theorem ([[jacobi-sums-over-primes]], [[exceptional-zero-landau-page]]). Proposition 8.7 (§8.6) of the main-line paper calls these “sums of Legendre symbols over the candidates” {{status:paper}}. They have nothing to do with the \(J(\chi_1,\chi_2)\) of this page, which is a sum over all elements of one finite field whose size is fixed exactly by an algebraic identity.
- **The model of Part II.** Jacobi and Gauss sums over finite fields are the simplest instances of the Riemann hypothesis for curves, and Stepanov's method gives an elementary proof that does not depend on these identities ([[weil-bound-character-sums]], [[stepanov-method]]); the whole route starts from carrying this mechanism over to the integers.

## Common pitfalls

- **The convention for the trivial character at 0.** Here (as in Mathlib) the trivial character is 0 at 0 too, so \(J(\mathbf 1,\mathbf 1)=p-2\), not \(p\); some textbooks take \(\mathbf 1(0)=1\), and the formulas change accordingly.
- **Fact 3 requires \(\chi_1\chi_2\neq\mathbf 1\)**; for \(\chi_2=\bar\chi_1\), \(|J|=1\) by fact 2.

## Sources

- Ireland–Rosen 1990 (*A Classical Introduction to Modern Number Theory*): Jacobi sums, their relation to Gauss sums, and counting solutions of equations over finite fields.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/JacobiSum/Basic.lean` (`jacobiSum`, `jacobiSum_one_one`, `jacobiSum_one_nontrivial`, `jacobiSum_nontrivial_inv`, `jacobiSum_eq_gaussSum_mul_gaussSum_div_gaussSum`, `jacobiSum_mul_jacobiSum_inv`).
- Main-line paper (paper-adriazola-route) §8.6 Proposition 8.7 (sums of Legendre symbols over the candidates).
