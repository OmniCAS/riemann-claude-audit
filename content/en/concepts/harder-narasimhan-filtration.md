## Statement

Theorem (Harder–Narasimhan filtration). Let \(\overline E\neq0\) be a Hermitian vector bundle over a number field \(K\) ([[hermitian-vector-bundles]]). There is a unique filtration by saturated submodules
\[
0=E_0\subsetneq E_1\subsetneq\dots\subsetneq E_s=E
\]
such that every successive quotient \(\overline{E_i/E_{i-1}}\) (with the subquotient metrics) is semistable and the slopes strictly decrease:
\[
\widehat\mu(\overline{E_1/E_0})>\widehat\mu(\overline{E_2/E_1})>\dots>\widehat\mu(\overline{E_s/E_{s-1}}).
\]
The first slope is \(\widehat\mu_{\max}(\overline E)\) and the last is \(\widehat\mu_{\min}(\overline E)\) ([[arakelov-slope]]); \(E_1\) is the largest submodule of slope \(\widehat\mu_{\max}\). Equivalently, for each real \(\theta\) let \(E_\theta\) be the sum of all non-zero submodules \(F\) with \(\widehat\mu_{\min}(\overline F)\ge\theta\); as \(\theta\) varies, \(E_\theta\) runs exactly through the terms of the filtration.

Repeating the slope of each successive quotient according to its rank as an \(\mathcal O_K\)-module gives the decreasing **slope sequence** \(\mu_1\ge\dots\ge\mu_r\), with \(r=\operatorname{rk}_{\mathcal O_K}E\) terms whose sum is the normalised degree \(\widehat{\deg}\,\overline E/n_K\). (For the realised Euclidean lattice, of \(\mathbb Z\)-rank \(n_Kr\), the slope sequence has \(n_Kr\) terms and sums to the degree of the realisation; the two conventions should not be mixed.) The **Harder–Narasimhan polygon** \(P\colon[0,r]\to\mathbb R\) is the broken line through the points \(\bigl(\operatorname{rk}E_i,\widehat{\deg}\,\overline{E_i}/n_K\bigr)\), with slope \(\mu_j\) on the \(j\)-th segment. It is concave, \(P(r)=\mu_1+\dots+\mu_r=\widehat{\deg}\,\overline E/n_K\), and every non-zero submodule satisfies
\[
\widehat{\deg}\,\overline F/n_K\le P(\operatorname{rk}F):
\]
\(P\) is the upper boundary of the convex hull of the points \((\operatorname{rk}F,\widehat{\deg}\,\overline F/n_K)\).

Lemma (supermodularity). For submodules \(A,B\subset E\),
\[
\widehat{\deg}\,\overline A+\widehat{\deg}\,\overline B\le\widehat{\deg}\,\overline{A+B}+\widehat{\deg}\,\overline{A\cap B}.
\]

## Proof

The lemma: put \(U=B_K\). Then \((A+B)\cap U\) is a saturated submodule of \(A+B\), and \(A\cap U\) a saturated submodule of \(A\). The natural map \(A/(A\cap U)\to(A+B)/((A+B)\cap U)\) is an isomorphism of modules: it is onto because \(B\subset U\), and injective because its kernel is \(A\cap U\). At each \(\sigma\), the quotient norm on the source is the distance to \((A\cap U)_\sigma\), that on the target the distance to the larger subspace \(U_\sigma\cap(A+B)_\sigma\); so the isomorphism does not increase norms, and the degree does not decrease. By additivity ((c) of [[arakelov-degree]]),
\[
\widehat{\deg}\,\overline{A+B}-\widehat{\deg}\,\overline{(A+B)\cap U}\ \ge\ \widehat{\deg}\,\overline A-\widehat{\deg}\,\overline{A\cap U}.
\]
\(B\) has finite index in \((A+B)\cap U\), and \(A\cap B\) in \(A\cap U\); and \(x\mapsto x+B\) gives \(A\cap U/A\cap B\cong((A+B)\cap U)/B\), so the two indices are equal. By (d) of [[arakelov-degree]] both correction terms are the logarithm of this index, and substituting gives the lemma.

Existence: let \(m=\widehat\mu_{\max}(\overline E)\), which is attained ((a) of [[arakelov-slope]]). If \(\widehat\mu(\overline A)=\widehat\mu(\overline B)=m\), the lemma and \(\widehat{\deg}\,\overline{A\cap B}\le mn_K\operatorname{rk}(A\cap B)\) give
\[
\widehat{\deg}\,\overline{A+B}\ge mn_K\bigl(\operatorname{rk}A+\operatorname{rk}B-\operatorname{rk}(A\cap B)\bigr)=mn_K\operatorname{rk}(A+B),
\]
so \(\widehat\mu(\overline{A+B})=m\). Sums of submodules of slope \(m\) again have slope \(m\), so there is a largest one, \(E_1\); it is saturated (saturation does not lower the degree) and semistable. If \(F\supsetneq E_1\) had \(\widehat\mu(\overline{F/E_1})\ge m\), additivity would give \(\widehat\mu(\overline F)\ge m\), contradicting the maximality of \(E_1\); so \(\widehat\mu_{\max}(\overline{E/E_1})<m\). Induction on \(\overline{E/E_1}\) gives a filtration with strictly decreasing slopes. Uniqueness: for any such filtration, an estimate layer by layer shows that every submodule has slope at most the first slope, and that every submodule of that slope lies in the first term; so the first term is \(E_1\), and induction finishes. The polygon inequality follows from the same layer-by-layer estimate. ∎

## Examples

The rank-two lattice with Gram matrix \(\begin{pmatrix}1&0.9\\0.9&1\end{pmatrix}\) (\(K=\mathbb Q\)), with \(\widehat{\deg}=-\log\sqrt{0.19}\approx0.8304\). A rank-one sublattice \(\mathbb Zv\) has slope \(-\log\|v\|\): \(v=e_1-e_2\) gives \(0.8047\), \(v=e_1\) gives \(0\), \(v=2e_1-e_2\) gives \(-0.1682\), \(v=e_1+e_2\) gives \(-0.6675\). The largest is \(0.8047>\tfrac12\cdot0.8304\), so the lattice is not semistable; its filtration is \(0\subset\mathbb Z(e_1-e_2)\subset E\), and the quotient has slope \(0.8304-0.8047\approx0.0256\). The polygon passes through \((0,0)\), \((1,0.8047)\), \((2,0.8304)\), and the points \((1,0)\), \((1,-0.1682)\), … of the other sublattices lie below it.

The orthogonal sum \(E=\mathbb Ze_1\oplus\mathbb Z\tfrac12e_2\oplus\mathbb Z\tfrac12e_3\subset\mathbb R^3\). \(E_1=\mathbb Z\tfrac12e_2\oplus\mathbb Z\tfrac12e_3\) is a scaled square lattice, semistable of slope \(\log2\), and the quotient \(E/E_1\cong\mathbb Ze_1\) has slope \(0\). The slope sequence is \((\log2,\log2,0)\), with sum \(2\log2=-\log\tfrac14=\widehat{\deg}\,\overline E\).

The counterpart on curves: on the projective line, \(\mathcal O(2)^2\oplus\mathcal O(-1)\) has the filtration \(\mathcal O(2)^2\subset\mathcal E\) with slopes \(2>-1\), the same shape as the lattice above.

## Role in this problem

The route proves five properties of Harder–Narasimhan theory in its normalisation: supermodularity, the characterisations of the maximal and minimal slopes, saturation and maximality of the steps \(E_\theta\), monotonicity and sum of the slope sequence, and duality ([[normalised-slopes]]). The frame theorem applies them directly: Markov's inequality for the slope sequences of the sources \(N_u\), weighted by rank, bounds by the spread \(u_*\) the share of rank with slope below the mean minus \(\tau\); by the slope inequality, the images of the rest lie in the step of the target \(R^\vee\) of slope at least \(s-\tau\); then one integrates over \(\tau\) ([[frame-theorem]]). The filtered form of Bost's slope inequality also follows from a layer-by-layer estimate ([[bost-slope-inequality]]). The comparison of the slope sequence with successive minima is in [[successive-minima]].

## Sources

- Harder–Narasimhan 1975 (vector bundles on curves); Stuhler 1976; Grayson 1984 (the filtration and the polygon for lattices); Bost 1996; Bost 2020.
- alpoge-lean-archive: `src/Formalism/HarderNarasimhan/Statement.lean` (`DegSupermod`, `MuChar`, `hnStep`, `HNStep`, `HNSlopes`, `HNExtreme`, `HNSum`, `Duality`, `Example`); `src/Formalism/HarderNarasimhan/DegSupermodZ.lean` (`DegSupermodZ`).
