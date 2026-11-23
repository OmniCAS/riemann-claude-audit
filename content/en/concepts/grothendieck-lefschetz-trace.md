## Statement

Geometric Frobenius on [[etale-cohomology-basics|cohomology]] can be used to count fixed points. Let \(X\) be separated and of finite type over \(\mathbb F_q\), let \(\bar X\) be its geometric fibre, and let \(F\) be geometric Frobenius. Choose a prime \(\ell\) distinct from the characteristic. For every integer \(r\ge1\),
\[
\#X(\mathbb F_{q^r})
=\sum_i(-1)^i\operatorname{Tr}\bigl(F^r\mid
H_c^i(\bar X,\mathbb Q_\ell)\bigr).
\]
This is the constant-coefficient **Frobenius trace formula**. With a constructible \(\ell\)-adic sheaf \(\mathcal F\) one obtains a weighted version. On the right use compactly supported cohomology with coefficients in \(\mathcal F\). On the left weight each point by the trace of its geometric Frobenius on the stalk. One weight per point puts character sums into the same formula.

## Proof

For smooth proper \(X\), the formula comes from intersecting a graph with the diagonal. Over \(\mathbb F_{q^r}\), take the corresponding coordinate Frobenius map. Its graph meets the diagonal at the rational points. Its differential is zero, so the intersection is transverse and each point has multiplicity one. Decompose the diagonal class via the product formula into the cohomology groups and their duals. The graph induces the corresponding pullback. In each degree, pairing with the diagonal sums over a basis and its dual, giving the trace of that operator. Interchanging graded factors supplies the sign \((-1)^i\).

The general theorem uses compactly supported cohomology and local terms recording the action on the stalks at fixed points. Its exact sequences let one add the alternating traces for an open set and its closed complement, reflecting the additivity of the point count. When treating an affine open this way, the points at infinity need not be restored in the formula.

## Examples

For the cubic \(E/\mathbb F_5\), first cohomology has dimension \(2\). The traces in degree zero and top degree are \(1\) and \(5\), so \(N_1=4\) gives first-cohomology trace \(2\). By duality the product of the two eigenvalues on first cohomology is \(5\). Calling them \(\alpha,\beta\), one obtains
\[
\operatorname{Tr}(F^3\mid H^1)
=\alpha^3+\beta^3
=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)=8-30=-22.
\]
Thus \(N_3=1+125-(-22)=148\). Only the trace and determinant were needed, with no enumeration over \(\mathbb F_{125}\). By the closed-point formula there are \((148-4)/3=48\) points of degree three.

The weighted formula has a direct example over \(\mathbb F_5^\times\). At each point take the trace in the sign representation of the square-root cover \(y\mapsto y^2\). The stalk action is \(1\) or \(-1\) according as Frobenius fixes or exchanges the two roots. The weights at \(1,2,3,4\) are \(1,-1,-1,1\), and sum to zero. Equivalently, decompose the point count of the cover using the trivial and sign representations. The covering space is itself the multiplicative group, with four rational points. The trivial representation already contributes four, so the sign part contributes zero in total. Such decompositions are the starting point for geometric estimates of more general character sums.

Different weight functions on the same base can each give an alternating trace. The sign representation here picks out one term in the decomposition of the point count of the cover.

## Role in this problem

Over finite fields the trace formula converts geometric point counts into spectral data for a linear operator. The [[windowed-landau-criterion|windowed criterion]] in the [analytic framework](#/book/part-statement) of the proof route also starts from a relation between counts and zeros, using the explicit formula over the integers. The [[function-field-analogy|finite-field analogy]] in the [part on the sources of the argument](#/book/part-origins) explains why a counting error can detect spectral position.

## Sources

Grothendieck 1977 (*Cohomologie \(\ell\)-adique et fonctions \(L\)*, SGA 5). Milne 1980 (*Étale Cohomology*). Deligne 1977 (SGA \(4\frac12\)).
