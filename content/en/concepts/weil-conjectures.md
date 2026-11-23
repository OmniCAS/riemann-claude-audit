## Statement

In higher dimension there are more cohomological degrees than the three for curves. Let \(X\) be a smooth, projective, geometrically connected variety of dimension \(d\ge1\) over \(\mathbb F_q\). Set \(N_r=\#X(\mathbb F_{q^r})\) and \(Z(X,T)=\exp(\sum_{r\ge1}N_rT^r/r)\). The **zeta conjectures over finite fields** are now theorems, consisting of the following related assertions.

Rationality and factorisation give
\[
Z(X,T)=\prod_{i=0}^{2d}P_i(T)^{(-1)^{i+1}},\qquad
P_0(T)=1-T,\qquad P_{2d}(T)=1-q^dT,
\]
where the \(P_i\) have integer coefficients and constant term \(1\). Put \(b_i=\deg P_i\) and \(\chi_X=\sum_i(-1)^i b_i\). The functional equation is
\[
Z\!\left(X,\frac1{q^dT}\right)
=\pm q^{d\chi_X/2}T^{\chi_X}Z(X,T).
\]
Every inverse root of \(P_i\) is an algebraic integer with absolute value \(q^{i/2}\) under every complex embedding. It is said to have weight \(i\). Finally, if \(X\) lifts smoothly and projectively to characteristic zero with a complex fibre, then \(b_i\) is the \(i\)-th Betti number of that fibre.

## Proof

The [[grothendieck-lefschetz-trace|trace formula]] of the preceding section turns rationality into linear algebra. For \(V_i=H^i(\bar X,\mathbb Q_\ell)\), the identity
\[
-\log\det(1-TF\mid V_i)=
\sum_{r\ge1}\operatorname{Tr}(F^r\mid V_i)\frac{T^r}{r}
\]
follows by expanding one term per eigenvalue over the algebraic closure. Substituting in the trace formula gives the factorisation with \(P_i(T)=\det(1-TF\mid V_i)\). Duality pairs degree \(i\) with degree \(2d-i\) into the top degree, on which Frobenius is \(q^d\). Thus the paired eigenvalues are \(\alpha\) and \(q^d/\alpha\). Substituting these pairs into the product gives the functional equation. Smooth proper base change and comparison with the complex fibre give the Betti-number statement.

The absolute values require more geometry. Hyperplane sections and duality first reduce the new eigenvalues to middle cohomology. A pencil of hyperplanes then realises the relevant part using the varying cohomology of a family of lower-dimensional sections, with control of the monodromy around singular fibres and of an invariant pairing. Tensor powers and weighted trace formulas turn growth bounds for the eigenvalues into estimates for Euler products. Taking increasingly high powers removes auxiliary constants, and duality upgrades the upper bounds to equalities. Since different weights have different complex moduli, the integral zeta function data determine the individual factors by weight. For a curve only degree one needs the absolute-value argument, already given by intersection theory.

Purity has a direct counting consequence. For \(d\ge1\), remove the top-degree term \(q^{dr}\) from the point count. The remaining terms are at most
\[
\sum_{i=0}^{2d-1} b_iq^{ir/2}
\]
in absolute value. Thus the largest possible error scale is \(q^{(d-1/2)r}\). If the highest degrees below the top vanish, the error improves further. The actual weights present determine the precision of the point count.

## Examples

Take \(X=\mathbb P^1\times\mathbb P^1\) over \(\mathbb F_5\). Its coordinates can be chosen independently. Thus \(N_r=(5^r+1)^2=25^r+2\cdot5^r+1\), and
\[
Z(X,T)=\frac1{(1-T)(1-5T)^2(1-25T)} .
\]
The inverse roots of weights \(0,2,4\) are \(1,5,25\), with \(5\) occurring twice. The classes of the two fibres give the two directions in second cohomology, so \(\chi_X=1+2+1=4\). Replacing \(T\) by \(1/(25T)\) in the four denominator factors gives the multiplier \(5^4T^4\) on the zeta function. Direct counting also gives \(N_1=36\) and \(N_2=676\).

## Role in this problem

The critical-line theorem over finite fields comes from a weighted spectrum constructed geometrically. It is a successful model for the spectral idea in [the chapter on historical approaches](#/book/p-approaches). The [part on the sources of the argument](#/book/part-origins) in the proof route draws on the balance between dimension and order of vanishing in the [[stepanov-method|auxiliary-function method]]. The next section keeps the angles of the Frobenius eigenvalues and asks how they are distributed across a family.

## Sources

Weil 1949 (*Numbers of solutions of equations in finite fields*). Dwork 1960 for rationality. Grothendieck 1977 (SGA 5, trace formula and cohomological factorisation). Deligne 1974 (*La conjecture de Weil. I*, for purity) and Deligne 1980 (*La conjecture de Weil. II*, for the extension to weights).
