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

Proposition (successive minima and degrees of sublattices). For \(1\le k\le n\) let \(D_k\) be the supremum of the degrees \(\widehat{\deg}=-\log\operatorname{covol}\) of the sublattices of rank \(k\) of \(\overline E\) ([[covolume-gram-determinant]]). It is attained: the covolume of a sublattice \(F\) of rank \(k\) is the length \(\|f_1\wedge\dots\wedge f_k\|\) of a non-zero vector of the lattice \(\bigwedge^kE\), and the lengths of the non-zero vectors of a lattice form a discrete set. Then
\[
-\log\lambda_1-\dots-\log\lambda_k\;\le\;D_k\;\le\;-\log\lambda_1-\dots-\log\lambda_k+\log\frac{2^k}{\operatorname{vol}(B_k)} .
\]
The constant on the right is \(0\) for \(k=1\), so \(D_1=-\log\lambda_1\), and \(\log(4/\pi)\approx0.2416\) for \(k=2\).

## Proof

Left side of the second theorem: \(v_i/\lambda_i\in C\), so by convexity and symmetry the cross-polytope with vertices \(\pm v_i/\lambda_i\) lies in \(C\). Its volume is \(\frac{2^n}{n!}|\det(v_1,\dots,v_n)|/(\lambda_1\cdots\lambda_n)\), and since the \(v_i\) span a sublattice of finite index, \(|\det(v_1,\dots,v_n)|\ge\operatorname{covol}(\Lambda)\). The proof of the right side is longer; see the textbooks listed in the sources.

The proposition: let \(F\) be the sublattice spanned by \(v_1,\dots,v_k\) (it need not be saturated). By Hadamard's inequality ([[covolume-gram-determinant]]), \(\operatorname{covol}(\overline F)\le\prod_{i\le k}\|v_i\|=\prod_{i\le k}\lambda_i\), that is \(\widehat{\deg}\,\overline F\ge-\sum_{i\le k}\log\lambda_i\), which is the left inequality. The right one: let \(F\) be any sublattice of rank \(k\). Apply the right side of the second theorem to \(F\) (with the unit ball \(B_k\) of \(F_{\mathbb R}\)) and note that \(\lambda_i(\overline F)\ge\lambda_i(\overline E)\): \(\operatorname{covol}(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline F)\ge2^{-k}\operatorname{vol}(B_k)\prod_{i\le k}\lambda_i(\overline E)\); take \(-\log\). ∎

## Examples

\(\Lambda=\mathbb Z^5+\mathbb Z\cdot\tfrac12(1,1,1,1,1)\subset\mathbb R^5\), \(C\) the unit ball, \(\operatorname{covol}(\Lambda)=\tfrac12\). A lattice point outside \(\mathbb Z^5\) has all coordinates half-odd, so its length is at least \(\tfrac{\sqrt5}2>1\); hence \(\lambda_1=\dots=\lambda_5=1\), attained by \(e_1,\dots,e_5\). But \(e_1,\dots,e_5\) span only the sublattice \(\mathbb Z^5\) of index \(2\): vectors attaining the successive minima need not form a basis of the lattice. The second theorem: \(\lambda_1\cdots\lambda_5\operatorname{vol}(B_5)=\tfrac{8\pi^2}{15}\approx5.2638\), which indeed lies between \(\tfrac{2^5}{5!}\cdot\tfrac12\approx0.1333\) and \(2^5\cdot\tfrac12=16\).

The rank-two lattice with Gram matrix \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\): its shortest vectors are \(\pm(e_1-e_2)\), of length \(\sqrt{0.2}\approx0.4472\), and the shortest vector independent of it is \(e_1\); so \(\lambda_1\approx0.4472\), \(\lambda_2=1\), \(-\log\lambda_1\approx0.8047\), \(-\log\lambda_2=0\). Here \(D_1=-\log\lambda_1\approx0.8047\) and \(D_2=\widehat{\deg}\,\overline E=-\tfrac12\log0.19\approx0.8304\); the proposition gives \(0.8047\le0.8304\le0.8047+0.2416\).

## Role in this problem

The main line uses successive minima in two forms. First, the first minimum and short vectors: for a Hermitian space over \(E\) with a point, the first minimum of the lattice (cut off at \(1\)) defines a height on the adelic unitary group, against which moderate growth and rapid decay of automorphic forms are measured; in a definite space the lattice is integral, the Hermitian norm of a non-zero vector is a non-zero algebraic integer, the first minimum equals \(1\), and the transference theorem then gives \(n\) linearly independent short vectors of the lattice, a basis of \(E^n\), not necessarily of the lattice ([[dual-lattice]], [[short-forms-span]]). Second, the right side of Minkowski's second theorem in adelic form: the lattice defined by an element \(y\) of \(\mathrm{GL}_n(\mathbb A_E)\) contains a basis of \(E^n\) such that \(|\det y|\) times the product of the \(2f\)-th powers of the lengths is bounded in terms of \(f\), \(n\) and the discriminant; the proof takes successive minima and applies the first theorem to a box without non-zero lattice points. Siegel's lemma over number fields is derived from it and used for the remaining terms of Theorem B ([[siegel-lemma-number-fields]], [[remaining-terms-bound]]).

## Sources

- Cassels 1959 (successive minima, Minkowski's second theorem); Borek 2005 (comparison of successive minima and slopes); Bost 2020.
- Lean, compared at commit `72fead10`: `New.Core.minkowski_second_theorem` (the right side only, in adelic form, in `Lib/Adelic/Reduction/MinkowskiTheorems.lean`), used for `New.Filling.siegel_lemma` (in `New/Spanning/RemainingTerms/SiegelLemma.lean`); `New.Space.firstMinimum`, `New.Space.height`, `New.Space.one_le_firstMinimum`, `New.Space.firstMinimum_move_eq_one` and `New.Space.exists_short_basis` (in `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`).
- Liu, *The Rhythm of Primes*, §20.1, Proposition 20.1, p. 137; §27.1, Proposition 27.3, p. 195; Appendix B, Theorem B.26, p. 469.
