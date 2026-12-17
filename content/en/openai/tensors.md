## What can the prime 2 see in a matrix with a unit entry?

Consider two integer matrices

\[
A=\begin{pmatrix}1&0\\0&1\end{pmatrix},
\qquad
B=\begin{pmatrix}1&0\\0&2\end{pmatrix}.
\]

Both have rank 2 over the rationals. The maximum \(2\)-adic absolute value of an entry is 1 in each. Yet modulo 2, \(A\) still has two independent directions and \(B\) only one. Can a real-valued function take account of the number of independent directions and detect this difference even before reduction?

Here is the calculation we will work towards. Place the row and column indices one unit apart and take \(\lambda=1\). The [functionals of Section 4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2167-L2215) give \(B\) geometric value \(\log 2\) and local value \(\log(3/2)\) at 2. Their difference \(\log(4/3)\) measures how divisibility constrains the second direction. All logarithms below are natural.

## Assigning positions determines which operations can be performed together

Write a matrix as \(\sum_{ij}a_{ij}e_i\otimes e_j\). With the two indices at distinct points, we may apply a separate linear map at each, producing \(UAV^{\mathsf T}\). Rank cannot increase. With the indices at the same point we may apply one linear map to the entire vector space of matrices. Such a map can even send a rank-one matrix to the identity. Position changes the available operations.

A [placed tensor](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2189-L2242) applies this rule to more indices. Group the factors at each point by tensor product, then apply one linear map per point. If these maps take \(T\) to \(U\), write \(U\le T\). This is a tensor restriction. A local map here acts at a single point in the plane. A finite place later refers to an absolute value on the field of coefficients. Giving each point of a finite set \(S\) a copy of the same label with \(r\) possible values gives

\[
 D_S(r)=\sum_{j=1}^{r}\bigotimes_{x\in S}e_j.
\]

At two points this is the identity matrix. At more points the same \(j\) appears in every factor. The geometric functional \(H\) cannot increase under restriction. It satisfies \(H(T\otimes U)=H(T)+H(U)\) and is invariant under nonzero scalar multiplication. The zero tensor has value \(-\infty\) and the unit has value 0. Extracting a nonzero coefficient gives \(H(T)\ge0\) for nonzero \(T\). When all indices coincide, one can recover the entire tensor from that coefficient, so \(H(T)=0\).

For example, suppose the origin holds a pair of digits \((i,j)\) and two other points hold \(i\) and \(j\) respectively. The tensor is

\[
 \sum_{i,j} e_{ij}\otimes e_i\otimes e_j.
\]

Bringing the last two points together permits the map \(e_i\otimes e_j\mapsto e_{i+j}\) there. While separated, neither point can determine the sum from its own index. The origin can of course compute the sum. The question is how much the functional must increase to supply that sum at a specified location.

## From distance to the tensor spectrum

What measures the extent of several points? The support function of a compact set \(S\) measures how far it reaches in each unit direction. Write \(P_\theta=(\cos\theta,\sin\theta)\) and adopt the normalization

\[
 h_S(P)=\max_{x\in S}x\cdot P,\qquad
 W(S)=\frac12\int_0^{2\pi}h_S(P_\theta)\,d\theta.
\]

The factor \(1/2\) matters. For \([0,L]\) on the horizontal axis the support function is \(L\max(\cos\theta,0)\), giving \(W=L\). Translation adds a linear term whose integral vanishes. Thus \(W\) of two points is exactly their distance.

Fix \(S\) with \(w=W(S)>0\). For a direct sum, the summands get disjoint coordinate blocks at every point. The [direct-sum rule and spectral points](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2250-L2341) are related by

\[
 H\!\left(\bigoplus_j T_j\right)
 =w\log\sum_j\exp\big(H(T_j)/w\big).
\]

Consequently \(\Phi_S(T)=\exp(H(T)/w)\) adds on direct sums, multiplies on tensor products, preserves the restriction order, and preserves zero and one. This is a point in Strassen's asymptotic spectrum. The tensor \(D_S(r)\) is a direct sum of \(r\) units, so \(H(D_S(r))=w\log r\). At two points a matrix of rank \(r>0\) and the identity of size \(r\) restrict to each other. Hence \(H=w\log r\). At three or more points ordinary row and column reduction no longer gives a general normal form. The spectral description still applies.

Here is another use of the formula. To move a factor of dimension \(r\) from \(x\) to \(y\), take the product with an identity matrix of size \(r\) between the two points and contract the two indices at \(x\). Product additivity and restriction monotonicity bound the increase by \(|x-y|\log r\). Reversing the move gives the same bound on the absolute difference.

## Recomputing the matrix at one prime

For a finite place \(v\mid p\) of a number field \(F\), normalize \(|p|_v=1/p\). A [local functional](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2280-L2327) \(\mathcal P\) guarantees monotonicity for maps at each point with entries integral at \(v\). It also satisfies

\[
 \mathcal P(cT)=\mathcal P(T)+\lambda\log |c|_v,\qquad c\ne0.
\]

This explains why dividing the second row of \(B\) by 2 is problematic. The number \(1/2\) is not integral at 2. View \(B\) as a direct sum of scalars 1 and 2. The local functional obeys the same direct-sum rule. With \(w=\lambda=1\) we get

\[
 \mathcal P_2(B)=\log\big(e^0+e^{-\log 2}\big)
 =\log(3/2).
\]

At each odd prime both scalars are units and the result is \(\log 2\). These calculations work for every admissible functional. Replacing the lower-right entry by \(2^a\) gives local value \(\log(1+2^{-a})\) at 2. Although the rank modulo 2 is the same for every positive integer \(a\), the local value can distinguish different depths of divisibility.

## How Theorem 4.2 combines constraints across places

Write \(F_v(T)\) for the norm of the coefficient array, using the maximum absolute value at finite places and the Euclidean norm at infinity. For \(v\) over a rational place \(v_0\), the weight is \(n_v=[F_v:\mathbb Q_{v_0}]/[F:\mathbb Q]\).

[Theorem 4.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2401) first chooses **one** \(H\) over \(\overline{\mathbb Q}\). For any number field \(F\), any \(\lambda>0\) and any finite place \(v\), consider the local functionals satisfying the following for every nonzero tensor \(U\) over that field

\[
 \mathcal P(U)\le H(U)+\lambda\log F_v(U).
\]

Such functionals exist. Let \(B_v(T)\) be the supremum of their values at \(T\). For a nonzero integral tensor, the comparison theorem gives

\[
 0\le \sum_{v\nmid\infty} n_v\big(H(T)-B_v(T)\big)
 \le\lambda\sum_{v\mid\infty}n_v\log F_v(T).
\]

Every summand on the left is nonnegative. A positive lower bound for one summand requires an upper bound on every admissible \(\mathcal P(T)\) at that place. For \(B\) over \(F=\mathbb Q\), the left side is \(\log(4/3)\) and the right side is \(\log\sqrt5\), as one can verify directly.

Why choose \(H\) first? Later we will use \(H\) to select a nearly optimal tensor before adjoining algebraic roots for different primes. Changing \(H\) with the field would undermine the original choice. [Theorem A.1 of the companion paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L386-L422) gives comparison over a totally imaginary number field. Family 384 [uses compactness to choose \(H\) simultaneously](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2403-L2477). Any finite list of conditions involves only finitely many algebraic numbers. Adjoin them and \(i\) to the rationals. The movement bound confines each functional value to a compact interval, and the conditions are closed. Thus compatibility for every finite list gives a simultaneous choice.

## How Lemma 4.3 retains geometry over the residue field

Fix one \(v\) and a compatible \(\mathcal P\). Lift a nonzero residue tensor \(U\) to an integral tensor \(T\). Scale all positions towards the origin by \(a\), writing \(\mathcal P_a(T)\) for the resulting value. At least one entry is a unit, so \(\mathcal P_0(T)=0\). [Lemma 4.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2542) uses the right derivative at the origin

\[
 J(U)=\lim_{a\downarrow0}\frac{\mathcal P_a(T)}a.
\]

Convexity gives \(J(U)\le\mathcal P_1(T)\). The difference of any two distinct lifts has strictly negative local value when all positions coincide at the origin. The direct-sum rule and the bound for folding coordinate blocks together then show that the values on the two lifts differ by \(o(a)\). The derivative is independent of the lift. For \(T\) integral at \(v\),

\[
 J(\bar T)\le\mathcal P(T)\le H(T).
\]

For \(B\) at 2 these numbers are \(0,\log(3/2),\log 2\) respectively. If 0 and 2 are the **names of basis vectors**, they remain distinct after reducing the coefficients. Reducing the names modulo 2 as well would identify them.

## Which difference do we need to estimate?

Choose \(J\) at a principal prime \((\alpha)\) above the fixed split prime \(q\). The original tensor \(T\) records each assignment at the origin. Append copies of auxiliary signals modulo \(\alpha\), then one label for the exact value of each of \(n\) outputs, producing \(T^+\). If the \(i\)-th auxiliary signal is available at every vertex of a polytope \(K_i\), copying its residue to \(V_i\) increases the value by at most

\[
 (\log q)\big(W(K_i\cup\{V_i\})-W(K_i)\big).
\]

[Lemma 6.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3109-L3121) guarantees this bound even in the presence of other related signals. For example, let \(q=3\) and suppose a signal is available at coordinates 0 and 2 on the horizontal axis. A copy at 3 adds at most \((3-2)\log 3\). A copy at 1 leaves the convex hull unchanged and adds at most zero. Contracting the new factor against the all-ones vector recovers the old tensor, so the latter increment is exactly zero.

Write \(\mathcal B_{\rm low}\) for the sum of the allowances. The quantity compared in [Section 5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739) is

\[
 e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.
\]

Counting possible output values alone will not control this difference. The next chapter shows how [powers and pressure](#/openai/pressure) bring many prime constraints to bear on it simultaneously.
