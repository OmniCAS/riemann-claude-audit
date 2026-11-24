## Statement

Let \(\Lambda\subset\mathbb R^n\) be a lattice of full rank and \(C\) a compact convex body, symmetric about the origin, with the origin in its interior. The \(i\)-th **successive minimum** is
\[
\lambda_i(\Lambda,C)=\inf\{t>0:\ tC\ \text{contains}\ i\ \text{linearly independent vectors of}\ \Lambda\},\qquad1\le i\le n .
\]
Clearly \(\lambda_1\le\dots\le\lambda_n\). A bounded set contains only finitely many lattice points, so the infima are attained: there are linearly independent \(v_1,\dots,v_n\in\Lambda\) with \(v_i\in\lambda_iC\). For a Euclidean lattice \(\overline E\) and \(C\) the unit ball we write \(\lambda_i(\overline E)\); \(\lambda_1\) is the length of a shortest non-zero vector.

Theorem (Minkowski's second theorem).
\[
\frac{2^n}{n!}\operatorname{covol}(\Lambda)\;\le\;\lambda_1\cdots\lambda_n\operatorname{vol}(C)\;\le\;2^n\operatorname{covol}(\Lambda).
\]

The right-hand inequality strengthens the convex body theorem ([[minkowski-convex-body]]), which only gives \(\lambda_1^n\operatorname{vol}(C)\le2^n\operatorname{covol}(\Lambda)\). For a Euclidean lattice, taking logarithms,
\[
\sum_{i=1}^n\log\lambda_i(\overline E)=\log\operatorname{covol}(\overline E)+O(n\log n),
\]
with the error term between \(n\log2-\log n!-\log\operatorname{vol}(B_n)\) and \(n\log2-\log\operatorname{vol}(B_n)\).

Proposition (successive minima and slopes). Let \(\mu_1\ge\dots\ge\mu_n\) be the Harder–Narasimhan slopes of \(\overline E\), counted with multiplicity by rank ([[harder-narasimhan-filtration]]). Then for every \(k\),
\[
\mu_1+\dots+\mu_k\;\ge\;-\log\lambda_1-\dots-\log\lambda_k .
\]
The reverse inequality holds up to a constant depending only on \(n\): at every vertex \(k\) of the Harder–Narasimhan polygon, the left side is at most the right side plus \(\log\bigl(2^k/\operatorname{vol}(B_k)\bigr)\); this constant is \(0\) for \(k=1\) and \(\log(4/\pi)\approx0.2416\) for \(k=2\).

## Proof

Left side of the second theorem: \(v_i/\lambda_i\in C\), so by convexity and symmetry the cross-polytope with vertices \(\pm v_i/\lambda_i\) lies in \(C\). Its volume is \(\frac{2^n}{n!}|\det(v_1,\dots,v_n)|/(\lambda_1\cdots\lambda_n)\), and since the \(v_i\) span a sublattice of finite index, \(|\det(v_1,\dots,v_n)|\ge\operatorname{covol}(\Lambda)\). The proof of the right side is longer; see the textbooks listed in the sources.

The proposition: let \(F\) be the sublattice spanned by \(v_1,\dots,v_k\) (it need not be saturated). By Hadamard's inequality ([[covolume-gram-determinant]]), \(\operatorname{covol}(\overline F)\le\prod_{i\le k}\|v_i\|=\prod_{i\le k}\lambda_i\), that is \(\widehat{\deg}\,\overline F\ge-\sum_{i\le k}\log\lambda_i\); and the degree of a sublattice of rank \(k\) is at most the value \(\mu_1+\dots+\mu_k\) of the Harder–Narasimhan polygon at \(k\). In the reverse direction: at a vertex \(k\) the polygon equals the degree of a sublattice \(F\) of rank \(k\). Apply the right side of the second theorem to \(F\) (with the unit ball \(B_k\) of \(F_{\mathbb R}\)) and note that \(\lambda_i(\overline F)\ge\lambda_i(\overline E)\): \(\operatorname{covol}(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline E)\); take \(-\log\). ∎

## Examples

\(\Lambda=\mathbb Z^5+\mathbb Z\cdot\tfrac12(1,1,1,1,1)\subset\mathbb R^5\), \(C\) the unit ball, \(\operatorname{covol}(\Lambda)=\tfrac12\). A lattice point outside \(\mathbb Z^5\) has all coordinates half-odd, so its length is at least \(\tfrac{\sqrt5}2>1\); hence \(\lambda_1=\dots=\lambda_5=1\), attained by \(e_1,\dots,e_5\). But \(e_1,\dots,e_5\) span only the sublattice \(\mathbb Z^5\) of index \(2\): vectors attaining the successive minima need not form a basis of the lattice. The second theorem: \(\lambda_1\cdots\lambda_5\operatorname{vol}(B_5)=\tfrac{8\pi^2}{15}\approx5.2638\), which indeed lies between \(\tfrac{2^5}{5!}\cdot\tfrac12\approx0.1333\) and \(2^5\cdot\tfrac12=16\).

The rank-two lattice with Gram matrix \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\): its shortest vectors are \(\pm(e_1-e_2)\), of length \(\sqrt{0.2}\approx0.4472\), and the shortest vector independent of it is \(e_1\); so \(\lambda_1\approx0.4472\), \(\lambda_2=1\), \(-\log\lambda_1\approx0.8047\), \(-\log\lambda_2=0\). Its Harder–Narasimhan slopes are \(0.8047\) and \(0.0256\) (see the example of [[harder-narasimhan-filtration]]): \(\mu_1=-\log\lambda_1\) and \(\mu_1+\mu_2\approx0.8304\ge0.8047\), as the proposition says.

## Role in this problem

Successive minima are the classical counterpart of the Harder–Narasimhan slopes: slopes are defined through degrees (covolumes), successive minima through short vectors, and the proposition says that they differ by an amount depending only on the rank. The archimedean side needs the short vectors themselves. For example, to bound the mass of the genus of the standard Hermitian lattice, the route uses successive minima and the transference theorem for dual lattices ([[dual-lattice]]) to find in every self-dual Hermitian lattice \(n\) linearly independent short vectors (an \(E\)-basis of \(V\), not necessarily a basis of the lattice): over the number field \(E\), all embeddings of their pairwise Hermitian products are at most \(2[E:\mathbb Q]\,n^2\,\mathrm{rd}_E^{\,2}\) ([[siegel-mass-formula]], [[hermitian-lattices]]). The right side of the second theorem is proved in the route's lattice library. In transcendence theory the same role is played by Siegel's lemma ([[bost-method-transcendence]]).

## Sources

- Cassels 1959 (successive minima, Minkowski's second theorem); Borek 2005 (comparison of successive minima and slopes); Bost 2020.
- alpoge-lean-archive: `src/Formalism/SuccessiveMinima/StatementMink.lean` (`succMin`, `MinkowskiIIUpper`, `MinkowskiIILower`), `src/Formalism/SuccessiveMinima/MinkowskiIIUpper.lean` (`minkowskiIIUpper`); `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsBoundedBasis.lean` (`exists_bounded_basis`, `mass_le`).
