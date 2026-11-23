## Content

The inverse roots of the numerator for a curve can already be recovered from point counts. To extend this procedure to higher-dimensional varieties, one needs vector spaces carrying those numbers. There is no complex manifold topology available directly for a variety over a finite field. **Étale cohomology** defines covers and local sections using algebraic maps. An étale map is locally of finite presentation, flat and unramified. Locally it behaves like an unramified covering. For \(X\), the maps \(U\to X\) of this type form the objects of the small étale site, with jointly surjective families as coverings. Étale cohomology is obtained by taking the right derived functors of global sections of sheaves on the small étale site.

In characteristic \(p\), choose a prime \(\ell\ne p\). Take cohomology with the constant sheaves \(\mathbb Z/\ell^n\mathbb Z\), pass to the inverse limit over \(n\), then tensor with \(\mathbb Q_\ell\) to obtain finite-dimensional \(\ell\)-adic cohomology. For a non-proper variety the point-count formula uses cohomology with compact support, written \(H_c^i\). One can define it by embedding the variety in a proper one, extending the coefficient sheaf by zero along the open embedding, then taking cohomology. For a proper variety the two versions agree.

If \(X\) is defined over \(\mathbb F_q\), the Galois group acts on the cohomology of \(\bar X=X\times_{\mathbb F_q}\overline{\mathbb F}_q\). The inverse of the Galois element \(u\mapsto u^q\) is called geometric Frobenius and is written \(F\). It acts linearly on each \(H_c^i\). For curves the inverse roots already recovered from point counts occur in first cohomology, as the trace formula in the next section explains. The choice \(\ell\ne p\) matters. For instance, the \(\ell^n\)-power map on the multiplicative group is a finite étale cover, whereas the \(p\)-power map has zero differential in characteristic \(p\).

## Examples

Take \(\mathbb P^1\) over \(\overline{\mathbb F}_5\) and \(\ell=2\). It is connected, so \(H^0\) has dimension \(1\) and Frobenius trace \(1\). To compute \(H^1\), use the exact sequence given by taking \(2^n\)-th powers in the multiplicative group. Over the algebraic closure constants have \(2^n\)-th roots, and \(\operatorname{Pic}(\mathbb P^1)\cong\mathbb Z\) has no \(2^n\)-torsion. The long exact sequence gives \(H^1=0\). Duality gives \(H^2=\mathbb Q_2(-1)\). On the dual space \(\mathbb Q_2(1)\), geometric Frobenius acts by \(5^{-1}\), so its trace on \(H^2\) is \(5\). The alternating traces are \(1,0,5\) and sum to \(6\).

Removing \(0\) and infinity from \(\mathbb P^1\) gives the multiplicative group \(\mathbb G_m\). In degree zero the compact-support exact sequence gives the diagonal map from \(\mathbb Q_2\) to \(\mathbb Q_2^2\), restricting constants to the two boundary points. Its cokernel is the one-dimensional \(H_c^1(\mathbb G_m)\), on which Frobenius acts trivially. The boundary points have no positive-degree cohomology, so the top \(H_c^2\) is still \(\mathbb Q_2(-1)\), and \(H_c^0\) vanishes. The alternating trace is now \(0-1+5=4\), the number of nonzero field elements. Removing the two points took away one dimension in degree zero and added one in odd degree.

Removing only infinity instead gives the affine line. The restriction in degree zero is the identity, with zero cokernel. Only top compactly supported cohomology remains, and its trace is the size of the base field.

## Role in this problem

Cohomology supplies a geometric mechanism for a finite-dimensional spectrum, explaining the integral multiplicities and the role of weights in zero statements for curves and higher-dimensional varieties. In [the proof route](#/book/part-statement), the [[stepanov-method|finite-field auxiliary-function model]] uses function spaces and orders of vanishing. The [Galois cohomology](#/book/part-galois) used for local and global conditions over number fields concerns different coefficients and questions from the point-count formula here.

## Sources

Artin–Grothendieck–Verdier 1972–1973 (*Théorie des topos et cohomologie étale des schémas*). Milne 1980 (*Étale Cohomology*).
