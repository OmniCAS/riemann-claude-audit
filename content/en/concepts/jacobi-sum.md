## Definition

Let \(\mathbb F_q\) be a finite field and \(\chi_1,\chi_2\) characters of the multiplicative group \(\mathbb F_q^\times\), with the convention that every character (including the trivial character \(\mathbf 1\)) takes the value \(0\) at \(0\). The **Jacobi sum** of \(\chi_1,\chi_2\) is
\[
J(\chi_1,\chi_2)=\sum_{a\in\mathbb F_q}\chi_1(a)\,\chi_2(1-a).
\]
For \(q=p\) prime, the characters of \(\mathbb F_p^\times\) are the [[dirichlet-character|Dirichlet characters]] modulo \(p\).

Below, \(\chi\) denotes a non-trivial character. Direct computation gives \(J(\mathbf 1,\mathbf 1)=q-2\) and \(J(\mathbf 1,\chi)=\sum_{a\neq0,1}\chi(1-a)=-1\). Moreover, for \(a\neq0,1\) we have \(\chi(a)\bar\chi(1-a)=\chi\bigl(a/(1-a)\bigr)\), and \(a/(1-a)\) runs exactly through \(\mathbb F_q^\times\setminus\{-1\}\), so \(J(\chi,\bar\chi)=-\chi(-1)\).

The main result is the relation between Jacobi sums and [[gauss-sum|Gauss sums]]. Choose a non-trivial additive character \(\psi\) of \(\mathbb F_q\) (for \(q=p\), take \(\psi(x)=e^{2\pi ix/p}\)) and put \(\tau(\chi)=\sum_{a\in\mathbb F_q}\chi(a)\psi(a)\); for non-trivial \(\chi\), \(|\tau(\chi)|=\sqrt q\), with the same proof as modulo \(p\). If \(\chi_1,\chi_2,\chi_1\chi_2\) are all non-trivial, then
\[
J(\chi_1,\chi_2)=\frac{\tau(\chi_1)\,\tau(\chi_2)}{\tau(\chi_1\chi_2)},\qquad |J(\chi_1,\chi_2)|=\sqrt q .
\]

## Proof

Expand \(\tau(\chi_1)\tau(\chi_2)=\sum_{a,b}\chi_1(a)\chi_2(b)\psi(a+b)\) and group the terms by \(c=a+b\). The terms with \(c=0\) give \(\chi_2(-1)\sum_a(\chi_1\chi_2)(a)=0\), because \(\chi_1\chi_2\) is non-trivial. For \(c\neq0\), the substitution \(a=cx\), \(b=c(1-x)\) shows that the group sums to \((\chi_1\chi_2)(c)\psi(c)J(\chi_1,\chi_2)\). Summing over \(c\) gives \(\tau(\chi_1)\tau(\chi_2)=J(\chi_1,\chi_2)\,\tau(\chi_1\chi_2)\). All three Gauss sums have absolute value \(\sqrt q\), so \(|J|=\sqrt q\).

## Intuition

Jacobi sums count points on curves. Let \(q\) be odd and \(\eta\) the quadratic character of \(\mathbb F_q^\times\); then \(\#\{x:x^2=a\}=1+\eta(a)\) for every \(a\in\mathbb F_q\). Hence
\[
\#\{(x,y)\in\mathbb F_q^2:\ x^2+y^2=1\}=\sum_{a+b=1}\bigl(1+\eta(a)\bigr)\bigl(1+\eta(b)\bigr)=q+J(\eta,\eta)=q-\eta(-1).
\]
In the same way, if \(m\) and \(n\) divide \(q-1\), the number of points of the curve \(x^m+y^n=1\) is \(q\) plus a sum of Jacobi sums \(J(\chi_1,\chi_2)\) with \(\chi_1^m=\chi_2^n=\mathbf 1\) and \(\chi_1,\chi_2\) non-trivial. Each term has absolute value \(\sqrt q\) (when \(\chi_1\chi_2\) is non-trivial) or \(1\), so the number of points differs from \(q\) by at most \((m-1)(n-1)\sqrt q\). This is an upper bound: the terms may cancel, and the total deviation can be much smaller than \(\sqrt q\).

This is exactly the form taken by the Riemann Hypothesis for curves over finite fields on Fermat curves: the number of points is \(q\) plus a sum of Frobenius eigenvalues, and for Fermat curves these eigenvalues are Jacobi sums, of absolute value \(\sqrt q\) ([[hasse-weil-bound]], [[weil-conjectures]]). For such curves the Riemann Hypothesis follows directly from the algebraic identity above.

## Examples

\(p=5\), \(\chi=\chi_1\) (\(\chi_1(2)=i\); character table in [[dirichlet-character]]). The terms with \(a=0,1\) vanish, so
\[
J(\chi,\chi)=\chi(2)\chi(4)+\chi(3)\chi(3)+\chi(4)\chi(2)=-i+(-1)+(-i)=-1-2i .
\]
Then \(|J|^2=1+4=5\), so \(5=1^2+2^2\): for \(p\equiv1\pmod4\), Jacobi sums give a construction of \(p\) as a sum of two squares. Checking with Gauss sums: \(\tau(\chi)\approx-1.175571+1.902113i\), \(\tau(\chi)^2=\sqrt5\,(-1-2i)\), and \(\tau(\chi^2)=\tau\bigl((\cdot/5)\bigr)=\sqrt5\), so the quotient is exactly \(-1-2i\). Also \(J(\chi,\bar\chi)=-\chi(-1)=-\chi(4)=1\).

Counting: for \(p=5\), \(\eta(-1)=\eta(4)=1\), so \(x^2+y^2=1\) has \(5-1=4\) solutions, namely \((\pm1,0)\) and \((0,\pm1)\); for \(x=\pm2\), \(y^2=1-4\equiv2\) is not a square.

\(p=7\), a cubic character. Put \(\chi(3)=\omega=e^{2\pi i/3}\) (the \(\psi\) of the example in [[character-order-subgroup]]). Direct summation gives \(J(\chi,\chi)=-1-3\omega=\tfrac12-\tfrac{3\sqrt3}2i\) and \(|J|^2=\tfrac14+\tfrac{27}4=7\). Writing \(J=\tfrac{L+3\sqrt3\,Mi}2\) we get \(L=1\), \(M=-1\), and \(4\cdot7=28=L^2+27M^2\): an instance of Gauss's theorem that a prime \(p\equiv1\pmod3\) satisfies \(4p=L^2+27M^2\). The number of points of \(x^3+y^3=1\) over \(\mathbb F_7\): as above, \(\#\{x:x^3=a\}=1+\chi(a)+\bar\chi(a)\), and
\[
N=p+J(\chi,\chi)+J(\bar\chi,\bar\chi)+2J(\chi,\bar\chi)=7+2\operatorname{Re}J(\chi,\chi)-2\chi(-1)=7+1-2=6 .
\]
Counting directly: the cubes modulo \(7\) are \(0,1,6\), so only \(x^3+y^3=0+1\) or \(1+0\) is possible, with \(3\) solutions each, \(6\) in all.

## Role in this problem

Jacobi sums are the simplest case of the Riemann Hypothesis over finite fields proved by an identity: for Fermat curves the Frobenius eigenvalues are Jacobi sums, and \(|J|=\sqrt q\) is the critical-line statement ([[hasse-weil-bound]]). The model that the main line takes from finite fields is a different one, [[stepanov-method|Stepanov's method]], which proves the square-root bound for \(y^2=f(x)\) by counting the zeros of one auxiliary polynomial. Jacobi sums themselves occur in the main line only as products: for a character \(\chi\) of \(\mathbb F_p^\times\) with \(\chi^k\ne\mathbf 1\) for \(1\le k\le c\),
\[
\frac{g(\chi)^c}{g(\chi^c)}=J(\chi,\chi)\,J(\chi,\chi^2)\cdots J(\chi,\chi^{c-1}),
\]
and these quotients are \(p\)-units, whose order at a place above \(p\) Stickelberger's theorem gives ([[gauss-sum]]). In the congruence part of Theorem C they are the input of an explicit bound for the length of a module of odd cocycles with values in Tate twists, a model of the odd part of a Tate–Shafarevich group ([[odd-class-bound]]).

## Common pitfalls

There are two conventions for the value of the trivial character at \(0\). Here the trivial character is \(0\) at \(0\), so \(J(\mathbf 1,\mathbf 1)=q-2\); with the convention \(\mathbf 1(0)=1\) the formulas change accordingly. \(|J(\chi_1,\chi_2)|=\sqrt q\) requires \(\chi_1\chi_2\) to be non-trivial; for \(\chi_2=\bar\chi_1\), \(|J|=1\).

## Sources

- Ireland–Rosen 1990: Jacobi sums, their relation to Gauss sums, counting solutions of equations over finite fields, \(4p=L^2+27M^2\).
- Lean, commit `72fead10`: `Lib/Cyclotomic/Stickelberger.lean` (the family built from the quotients \(g(\chi)^c/g(\chi^c)\) of Gauss sums, `New.OddPart.exists_isJacobiFamily`), used in `Lib/Cyclotomic/OddSha.lean`. The product formula above follows by multiplying \(J(\chi_1,\chi_2)=g(\chi_1)g(\chi_2)/g(\chi_1\chi_2)\) over the factors.
