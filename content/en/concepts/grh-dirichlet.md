## Statement

The [[riemann-hypothesis|Riemann Hypothesis]] concerns the zeros of a single function. To distinguish primes in different residue classes, one needs a family of functions. Given a modulus \(q\ge1\), take a [[dirichlet-character|Dirichlet character]] \(\chi\) modulo \(q\). Its [[dirichlet-l-function|Dirichlet \(L\)-function]] is given on \(\operatorname{Re}s>1\) by
\[
L(s,\chi)=\sum_{n\ge1}\frac{\chi(n)}{n^s}
=\prod_p(1-\chi(p)p^{-s})^{-1}.
\]
A prime dividing the modulus has Euler factor \(1\). For \(q=1\), the sole character takes the value \(1\) at every positive integer, and the formula gives the Riemann zeta function.

The **generalised Riemann hypothesis** (GRH) asserts that for every \(q\ge1\) and every primitive character \(\chi\) modulo \(q\), each zero \(\rho\) of \(L(s,\chi)\) in \(0<\operatorname{Re}s<1\) satisfies \(\operatorname{Re}\rho=\tfrac12\). A primitive character cannot be induced from a smaller modulus. The smallest inducing modulus is the [[primitive-character-conductor|conductor]]. Zeros in the open strip are called non-trivial zeros. For primitive characters the trivial zeros outside the strip are determined by the gamma factor in the completion. For imprimitive characters the omitted Euler factors can also give zeros on the imaginary axis.

There are two equivalent formulations. The first allows arbitrary Dirichlet characters and still requires every zero in the open strip to lie on the critical line. The second requires every \(L(s,\chi)\) to be nonzero at all its regular points in \(\operatorname{Re}s>\tfrac12\). For principal characters the pole at \(s=1\) is excluded.

## Proof

Suppose the character \(\chi\) modulo \(q\) is induced by the primitive character \(\chi^*\) modulo \(f\). Then
\[
L(s,\chi)=L(s,\chi^*)\prod_{\substack{p\mid q\\ p\nmid f}}(1-\chi^*(p)p^{-s}).
\]
In \(\operatorname{Re}s>0\), the term subtracted from \(1\) has modulus \(p^{-\operatorname{Re}s}<1\). These factors leave the zeros in the open critical strip and their multiplicities unchanged. This proves the equivalence of the formulations for primitive and arbitrary characters.

Next use the [[functional-equation-dirichlet|functional equation]] to compare the two sides of the critical line. The gamma factor has neither poles nor zeros in the open strip, so the completed and uncompleted primitive functions have the same zeros there. The functional equation sends a zero at \((\chi,\rho)\) to one at \((\bar\chi,1-\rho)\). Conjugation then gives \(L(1-\bar\rho,\chi)=0\). Non-vanishing in the right half of the strip therefore excludes zeros in the left half. Conversely, the critical-line formulation excludes zeros in the right half of the strip. The [[l-nonvanishing-re-one|non-vanishing]] on \(\operatorname{Re}s=1\) at regular points and the Euler product to its right are unconditional. This gives the half-plane formulation.

## Examples

Take the non-principal character \(\chi\) modulo \(3\), with \(\chi(1)=1\) and \(\chi(2)=-1\). On inducing it to modulus \(15\), the new function acquires a factor \(1+5^{-s}\). Solving \(5^{-s}=-1\) gives
\[
s=\frac{(2k+1)\pi i}{\log 5},\qquad k\in\mathbb Z.
\]
The two nearest points to the origin are approximately \(\pm1.952i\), both with real part \(0\). The original function is analytic there, so the induced function does have zeros at these points, outside the open strip covered by the hypothesis.

Now take a hypothetical zero \(\rho=\tfrac35+10i\) in the strip. Reflection gives a zero \(1-\bar\rho=\tfrac25+10i\) of the same function. For a complex character the conjugate zero at \(\tfrac35-10i\) belongs to the conjugate character. Thus symmetry about the critical line applies to a single function, while conjugation can exchange two functions.

## Role in this problem

In the explicit formula for a [[twisted-chebyshev|twisted prime sum]], a zero with real part \(\beta\) contributes an oscillation involving \(x^\beta\). GRH fixes this exponent at \(\tfrac12\). Character orthogonality then gives a square-root type error in the [[pnt-arithmetic-progressions|prime number theorem for progressions]]. This needs control of a family of functions; the ordinary Riemann Hypothesis addresses the member of modulus \(1\).

The theorem that the main line claims is GRH for Dirichlet \(L\)-functions in the half-plane form, for every character of every modulus ((S2) of [[endgame-reduction]]); by the argument of the proof above it derives from it the critical-line form (S3) for all characters, (S4) for primitive ones, and the Riemann Hypothesis (S1). The half-plane form itself is reduced by the [[one-sided-criterion]] to an upper bound for one sum over primes, the [[one-sided-bound]]; establishing that bound is the substantive task in the main line.

## Sources

Davenport 2000 (*Multiplicative Number Theory*). Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*). Iwaniec–Kowalski 2004 (*Analytic Number Theory*). Lean, commit `72fead10`: `DirichletLNonvanishingRightOfHalf`, `DirichletLZerosOnLine` and `PrimitiveDirichletLZerosOnLine` in `Statements.lean` (the half-plane form and the two critical-line forms above); `New.zeros_on_line` in `New/Main.lean` (the argument for the equivalence).
