## Content

The finite-field analogue of counting primes in progressions is counting the points of a curve over each finite extension of the base field. Let \(q\) be a prime power and \(\mathbb F_q\) the field with \(q\) elements. A **curve** here is a smooth, projective, geometrically connected one-dimensional variety \(C\) over \(\mathbb F_q\). Smoothness gives local parameters and well-defined orders of zeros and poles. Projectivity includes the points at infinity of an affine equation. Geometric connectedness means the curve stays connected over the algebraic closure. For a smooth curve this also implies geometric irreducibility.

Write \(C(\mathbb F_{q^r})\) for the set of points over \(\mathbb F_{q^r}\) and \(N_r\) for its size. Over the algebraic closure, raising coordinates to the \(q\)-th power gives the Frobenius map. Its \(r\)-th iterate fixes exactly \(C(\mathbb F_{q^r})\), because the roots of \(u^{q^r}=u\) are the elements of that field. Every geometric point is defined over a finite extension, so every orbit is finite. An orbit of length \(d\) is a closed point \(P\) of degree \(d\), with residue field isomorphic to \(\mathbb F_{q^d}\). It contributes \(d\) geometric points to \(N_r\) exactly when \(d\mid r\). Thus, if \(B_d\) counts closed points of degree \(d\), then
\[
N_r=\sum_{d\mid r}dB_d .
\]
Fixed points and orbits give two ways to organise the same count. The zeta function packages the fixed-point counts into a generating function, while each factor of its Euler product corresponds to an orbit.

The curve has an integer invariant \(g\), its **genus**, equal to the dimension of the space of global regular differentials. The projective line has genus \(0\), and a smooth projective plane cubic has genus \(1\). In the [[riemann-roch-curves|dimension formula for curves]], \(g\) measures the loss of dimension when prescribed poles are allowed. In point counting it controls the coefficient of the error bound.

The orbit formula can be used in reverse. First \(B_1=N_1\), then \(B_2=(N_2-N_1)/2\). In general, subtract from \(N_r\) the points contributed by orbits of lengths properly dividing \(r\), then divide by \(r\). For instance, in the extension of degree four the old closed points contribute \(B_1+2B_2\). The points of degree three do not appear. New geometric points can come in groups, so \(N_r-N_1\) alone does not count the closed points of degree \(r\).

## Examples

Over \(\mathbb F_5\), take the plane cubic \(E\) with affine equation \(y^2=x^3+x\). The polynomial \(x^3+x=x(x^2+1)\) has distinct roots \(0,2,3\). A singular affine point would have \(y=0\) at a repeated root, so there is none. The projective equation is \(Y^2Z=X^3+XZ^2\). Setting \(Z=0\) gives just \(O=[0:1:0]\), where the derivative with respect to \(Z\) is \(1\). Hence \(E\) is smooth of genus \(1\). At \(x=0,1,2,3,4\) the right side is \(0,2,0,0,3\), respectively. Neither nonzero value is a square in \(\mathbb F_5\), so \(N_1=3+1=4\).

One closed point of degree \(2\) is also easy to see. Let \(u^2=2\) in \(\mathbb F_{25}\). Then \(u^5=4u=-u\), and Frobenius exchanges the points \((1,u)\) and \((1,-u)\). Together they form one closed point, contributing zero to \(N_1\) and \(2\) to \(N_2\).

## Role in this problem

Closed points are the primes of the function-field Euler product, and the deviation in \(N_r\) is a sum of powers of finitely many complex numbers; this makes the square-root estimate over finite fields a statement about zeros ([[zeta-function-of-curve]], [[hasse-weil-bound]]). The main line does not use curves over finite fields. They are the setting of [[stepanov-method|Stepanov's method]], which bounds the number of points of \(y^2=f(x)\) by an auxiliary polynomial vanishing to high order at each of them; the chapter on [size against divisibility](#/book/g-size) treats it as the model of the argument for the one-sided bound.

## Sources

Hartshorne 1977 (*Algebraic Geometry*). Stichtenoth 2009 (*Algebraic Function Fields and Codes*). Silverman 2009 (*The Arithmetic of Elliptic Curves*).
