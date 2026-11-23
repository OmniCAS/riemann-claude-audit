## Statement

Let \(C\) be a smooth, projective, geometrically connected curve of genus \(g\) over \(\mathbb F_q\). For each integer \(r\ge1\),
\[
\left|\#C(\mathbb F_{q^r})-(q^r+1)\right|\le2gq^{r/2}.
\]
This is the **square-root bound** for point counts on curves. It is equivalent to all inverse roots \(\alpha_j\) of the [[zeta-function-of-curve|zeta function]] numerator having modulus \(\sqrt q\). In the variable \(T=q^{-s}\) the modulus condition becomes \(\operatorname{Re}s=\tfrac12\).

## Proof

A geometric proof takes place on the surface \(C\times C\) over the algebraic closure. Set \(Q=q^r\). Use the two fibres \(H=C\times\{P\}\) and \(V=\{P\}\times C\), the diagonal \(\Delta\), and the graph \(\Gamma\) of \(Q\)-power Frobenius. The intersection number of graph and diagonal is \(\#C(\mathbb F_Q)\). The local multiplicity is one because Frobenius has zero differential and the identity has identity differential.

The fibres have self-intersection zero and intersect each other once. The intersections of \(\Gamma\) with \(H,V\) are \(Q,1\), respectively. The normal bundle of \(\Gamma\) is the Frobenius pullback of the tangent bundle of \(C\), so \(\Gamma^2=Q(2-2g)\), while \(\Delta^2=2-2g\). Put \(D=\Gamma-H-QV\) and \(E_0=\Delta-H-V\). Both classes are orthogonal to the fibres and satisfy
\[
D^2=-2gQ,\qquad E_0^2=-2g,\qquad D\cdot E_0=\#C(\mathbb F_Q)-Q-1.
\]
By the index theorem for surfaces the intersection form is negative semidefinite orthogonally to the ample class \(H+V\). Cauchy–Schwarz for the negative of that form gives the bound.

These intersections also explain the main term. Decompose the graph as \(H+QV\) plus its orthogonal part \(D\), and the diagonal as \(H+V\) plus \(E_0\). The cross terms vanish, and the two fibre parts intersect in \(Q+1\). Thus the main term comes from the fibres and the entire error from the orthogonal parts. Since \(D^2\) grows linearly in \(Q\) while \(E_0^2\) is fixed, taking the square root of their product introduces \(\sqrt Q\). In genus zero both squares vanish, giving exactly \(Q+1\) points over every extension.

If all inverse roots have modulus \(\sqrt q\), the triangle inequality gives the point bound at once. Conversely, the bound makes \(\sum_{r\ge1}(\sum_j\alpha_j^r)T^r\) analytic for \(|T|<q^{-1/2}\). This function is \(\sum_j\alpha_j T/(1-\alpha_j T)\). Repeated inverse roots add to the coefficient of the same pole and cannot cancel it. Hence \(|\alpha_j|\le\sqrt q\), and pairing \(\alpha\) with \(q/\alpha\) by the functional equation gives the opposite inequality.

A different upper bound comes from an auxiliary function. Suppose the field size \(Q\) is square and \(O\) is a rational point of the curve. Set \(M=\sqrt Q\), choose a basis \(u_i\) of \(L(aO)\) with distinct pole orders, and consider \(F=\sum_i u_i^M v_i^Q\) for \(v_i\in L(nO)\). When \(aM<Q\), distinct summands have distinct pole orders modulo \(Q\), so this space has dimension equal to the product of the two dimensions. At a rational point \(v_i^Q\) has the same value as \(v_i\). Require the smaller-pole function \(\sum_i u_i^M v_i\) to vanish identically. If the dimension exceeds the number of conditions, this leaves a nonzero \(F\). Since \(F\) is an \(M\)-th power, it vanishes to order at least \(M\) at every rational point other than \(O\). Comparing zeros and poles gives \(N-1\le a+nQ/M\).

With \(n=M+2g\) and \(a=\lfloor gM/(g+1)\rfloor+g+1\), the dimension formula gives the required surplus and \(a<M\) if \(M>(g+1)^2\). Thus \(N\le Q+(2g+1)\sqrt Q\). This step gives a one-sided estimate over large square fields. To obtain the full square-root bound from it, one uses covers for a lower bound and then rationality of the zeta function to recover the exact moduli of the inverse roots.

## Examples

For \(E:y^2=x^3+x\) over \(\mathbb F_5\) the count is \(N_1=4\), so the inverse roots sum to \(5+1-4=2\). Their product is \(5\) by the functional equation. The roots are \(1+2i,1-2i\), both of modulus \(\sqrt5\). The sum of their squares is \(2^2-2\cdot5=-6\), so
\[
N_2=25+1-(-6)=32,\qquad |N_2-26|=6\le10.
\]
The closed-point formula then gives \((32-4)/2=14\) points of degree two on \(E\). Further point counts appear in the [computations](#/computations?at=hasse-weil).

The calculation also shows what happens under a twist. Replace the equation over \(\mathbb F_5\) by \(y^2=2(x^3+x)\). Since \(2\) is a nonsquare, the two nonzero nonsquare values become squares and the three zero values are unchanged. Including the point at infinity gives \(8\) points and changes the first deviation from \(-2\) to \(2\). Over \(\mathbb F_{25}\), the element \(2\) has a square root and the two curves are isomorphic, both with \(32\) points. The first and second powers of the inverse roots thus reflect the sign change and its disappearance on squaring.

The two counts over the base field both lie in \([6-2\sqrt5,6+2\sqrt5]\). Twisting can change the sign of the error while preserving the square-root bound.

## Role in this problem

Over the integers the explicit formula also gives a counting error in terms of zeros, whereas the count on the curve over every extension comes from one finite set of inverse roots. In the [part on the sources of the argument](#/book/part-origins) in the proof route, the [[stepanov-method|auxiliary-function method]] gives a different approach starting from the point count. High-order vanishing at rational points is forced and balanced against the dimension cost and pole bound. That balance motivates the construction borrowed for the integer problem.

## Sources

Hasse 1936. Weil 1948. Hartshorne 1977 (*Algebraic Geometry*, for the index theorem for surfaces). Bombieri 1974 (*Counting points on curves over finite fields*).
