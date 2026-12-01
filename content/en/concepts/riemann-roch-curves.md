## Statement

Closed points ([[curves-over-finite-fields]]) have degrees and can be used to prescribe poles. Let \(D=\sum_P n_P P\) be a divisor on the smooth projective geometrically connected curve \(C\), with integral coefficients and finite support over the closed points. Put \(\deg D=\sum_P n_P[\kappa(P):\mathbb F_q]\) and
\[
L(D)=\{0\}\cup\{f\in\mathbb F_q(C)^\times:\operatorname{div}(f)+D\ge0\},\qquad
\ell(D)=\dim_{\mathbb F_q}L(D).
\]
Positive \(n_P\) allows poles up to that order, while negative \(n_P\) demands vanishing. A principal divisor \(\operatorname{div}(f)\) has degree zero, so \(L(D)=0\) if \(\deg D<0\).

The **Riemann–Roch theorem** says that for a canonical divisor \(K_C\), the divisor of a nonzero rational differential, and genus \(g\), one has
\[
\ell(D)-\ell(K_C-D)=\deg D+1-g.
\]
The canonical degree is \(2g-2\). Thus \(\ell(D)=\deg D+1-g\) whenever \(\deg D>2g-2\). At lower degrees, \(\ell(K_C-D)\) retains information about the curve and the particular divisor class.

## Proof

Line-bundle cohomology gives two calculations. Write \(\chi(D)=h^0(D)-h^1(D)\) for the Euler characteristic of \(\mathcal O_C(D)\), where \(h^i(D)\) is the dimension of its \(i\)-th cohomology. For a closed point \(P\), the quotient \(\mathcal O_C(D+P)/\mathcal O_C(D)\) is supported at \(P\) and is one-dimensional over its residue field. The cohomology exact sequence gives \(\chi(D+P)-\chi(D)=\deg P\). Adding or subtracting points one at a time yields \(\chi(D)=\deg D+\chi(0)\).

Duality for curves pairs the first cohomology of \(\mathcal O_C(D)\) with the global sections of \(\mathcal O_C(K_C-D)\), so \(h^1(D)=\ell(K_C-D)\). Geometric connectedness gives \(h^0(0)=1\), and duality gives \(h^1(0)=g\). Thus \(\chi(0)=1-g\), proving the formula. Taking \(D=K_C\) and using \(\ell(K_C)=g\) and \(\ell(0)=1\) gives \(\deg K_C=2g-2\).

The local parameter also explains the degree increment. Let \(t\) be a parameter at the closed point \(P\). Raising the allowed pole order from \(n_P\) to \(n_P+1\) introduces the coefficient of \(t^{-n_P-1}\), which lies in \(\kappa(P)\). Thus \(L(D+P)/L(D)\) injects into \(\kappa(P)\) and the dimension can increase by at most \(\deg P\). In low degrees the map need not be surjective, since a prescribed principal part need not come from a global function. Once both degrees are high enough, the dimension formula shows that every new coefficient can be realised.

## Examples

For the cubic \(E\) of [[curves-over-finite-fields]], let \(O\) be the point at infinity. Since \(g=1\), one has \(\ell(mO)=m\) for every positive integer \(m\). In the chart \(Y=1\), set \(u=X/Y\) and \(v=Z/Y\). The equation is \(v=u^3+uv^2\). Here \(u\) is a local parameter and \(v\) vanishes to order \(3\), so the affine functions \(x=u/v\) and \(y=1/v\) have pole orders \(2\) and \(3\). The distinct orders make \(1,x,y\) independent, so they are a basis of \(L(3O)\). The space \(L(O)\) contains only constants, even though a simple pole is allowed in its definition.

Allowing poles of order up to seven on the same curve gives
\[
L(7O)=\operatorname{span}_{\mathbb F_5}\{1,x,y,x^2,xy,x^3,x^2y\}.
\]
The pole orders are \(0,2,3,4,5,6,7\), respectively, so the term with the highest pole order certifies independence. There are already seven functions, equal to the dimension, and no decomposition of arbitrary rational functions is needed to show they span. On the projective line, functions with a pole only at infinity of order at most \(7\) are polynomials of degree at most \(7\), a space of dimension \(8\). For the same pole budget, the difference in dimension is the difference in genus.

For a different rational point \(P\ne O\) on the same curve, \(\ell(O-P)=0\). Only constants lie in \(L(O)\), and demanding vanishing at \(P\) leaves just zero. Two divisors of the same degree can therefore yield different dimensions.

## Role in this problem

The dimension formula turns counts of effective divisors of large degree into counts in finite-dimensional vector spaces, which gives the rationality of the [[zeta-function-of-curve|zeta function of a curve]]. In Bombieri's form of [[stepanov-method|Stepanov's method]] for a general curve, Riemann–Roch spaces replace the polynomials of bounded degree, and the dimension formula supplies the non-zero auxiliary function. The main line does not use it; Stepanov's bound for \(y^2=f(x)\), its model of size against divisibility, needs only polynomials over \(\mathbb F_p\).

## Sources

Hartshorne 1977 (*Algebraic Geometry*). Stichtenoth 2009 (*Algebraic Function Fields and Codes*). Bombieri 1974 (*Counting points on curves over finite fields*).
