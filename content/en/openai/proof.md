## How one more digit bears on a line of zeros

[Theorem 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L94-L122) of OpenAI's December 11, 2026 preprint claims that for every number field \(K\), if \(\zeta_K(\rho)=0\) and \(0<\Re\rho<1\), then \(\Re\rho=1/2\). Taking \(K=\mathbb Q\) gives the classical Riemann hypothesis. How do tensors enter the picture? Start with a smaller question. Once we know the low digits of an integer, how many possibilities can we distinguish by learning its exact value?

### A calculation with three rows

Take \(q=3\), \(m=3\) and \(y=27v\) with \(v=0,1,2\). Reading \(y\bmod 27\) gives zero three times. Reading the exact values gives \(0,27,54\). Write each value as a row \((1,y,y^2)\). The two readings give

\[
\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}
\quad\longrightarrow\quad
\begin{pmatrix}1&0&0\\1&27&729\\1&54&2916\end{pmatrix}.
\]

The Vandermonde determinant on the right is \(27\cdot54\cdot27\ne0\). The rank over the rationals rises from 1 to 3. Now introduce an independent digit \(b\) and reveal \(c=v-b\bmod 3\). Even knowing \(c=1\) leaves three possibilities, \((v,b)=(0,2),(1,0),(2,1)\). Revealing \(b\) as well would determine the extra digit completely.

[The paper turns this observation into a construction using powers](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L432-L517). In general take a prime \(q\) and \(m=q^u\). Since \(b^m\equiv b\pmod q\),

\[
q^m v=q^m(v-b^m)+(qb)^m.
\]

The first summand modulo \(q^{m+1}\) reveals only the residue of the difference. The second is already an \(m\)th power. The difficulty is that another prime \(p\) need not divide \(qb\). Can all \(m\) factors contribute at \(p\) while leaving an extra digit visible at \(q\)? Both estimates must tackle this question.

## An off-line zero gives a persistent excess of primes

Suppose a zero in the open strip lies off the line. Proposition 3.4 allows passage to a finite Galois extension \(K/\mathbb Q\) of degree \(d\). Group primes by their Frobenius conjugacy classes \(C\). For example, in \(\mathbb Q(i)\), odd primes congruent to 1 modulo 4 split and those congruent to 3 remain inert. Combining the classes might cancel a surplus against a deficit.

For unramified \(p\), let \(F_C\) take the value \(1/|C|\) on \(C\) and zero elsewhere. Its mean is \(1/d\) by the Chebotarev density theorem. Consider the weighted sum

\[
S_C(X,s;E)=\sum_{sp/X\in E}
  \frac{p-1}{p^2}\log p\, F_C(\mathrm{Frob}_p).
\]

Here \(s>0\) dilates the sampling window. If \(E\) has logarithmic length \(\int_E dt/t\) equal to \(\log q\), the expected main term is \((\log q)/d\). [Lemma 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1653-L1717) gives much more than one large sample. One can choose an arbitrarily large suitable prime \(q\), then keep it fixed. It splits completely in \(K\) and has a principal prime ideal above it. Put

\[
0<\delta<10^{-3},\qquad \xi=\delta/1000,\qquad
m=q^u\asymp X^{1/2-\delta}.
\]

At every sufficiently large \(X\) one can choose bands \(L,\mathcal H\) satisfying Definition 3.2. Trim small neighborhoods of the endpoints of \(L\) to obtain \(L^\circ\). With the same \(L^\circ\), every \(s\in\mathcal H\) satisfies

\[
S_C(X,s;L^\circ)\ge\frac{\log q}{d}+m^{-1+\xi}.
\]

Here \(C\) is the class of some \(h^{-1}\), giving the local congruence \(h(z)^p\equiv z\pmod v\). Section 3 uses the explicit formula to extract oscillations from zeros, applies Gaussian smoothing to suppress high frequencies, then selects common bands. If one could pick a new set for every \(s\), collecting just the sampled points would give a set of logarithmic length zero. The common choice rules this out and provides simultaneous prime estimates for different directions.

### Why there is a positive margin

[The smoothing step in Section 3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L2004) uses the functional equation to put one counterexample on the right, \(\rho_*=\beta_*+i\gamma_*\). Choose \(10\delta<\beta_*-1/2\). No rightmost zero is required. In the logarithmic coordinate \(t=\log(sp/X)\), truncating and renormalizing a Gaussian kernel, then convolving it with an interval of length \(\log q\), produces a nonnegative weight \(W_0\) satisfying

\[
\sum_{k\in\mathbb Z}W_0(t+k\log q)=1.
\]

Each orbit of translations receives unit mass. This suggests replacing the continuous weight by a set selecting one representative per orbit. The smoothed prime sum exceeds its main term by at least \(X^{-1/2+7\delta}\). The required \(m^{-1+\xi}\) is only of order \(X^{-1/2+\delta+(1/2-\delta)\xi}\). The strict gap in the exponents leaves room for losses in passing from a weight to a set and trimming small neighborhoods of endpoints.

## Where arithmetic tensor geometry enters

Encode the integer data by \(\sum_i e_i\otimes e_{w_i}\otimes e_{z_i}\), where \(e_x\) is a basis vector labeled by \(x\). A single joint index \((w_i,z_i)\) immediately determines the sum. When the indices sit at distinct points of a plane, each point allows a joint linear map only on factors at that point. Which data can be combined becomes a geometric question.

[Theorem 4.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2398) provides quantities that can be compared across number fields and places. For a nonzero integral tensor \(T\), adelic comparison gives

\[
0\le\sum_{v\nmid\infty}n_v\bigl(H(T)-B_v(T)\bigr)
\le\lambda\sum_{v\mid\infty}n_v\log F_v(T).
\]

Here \(H\) is a fixed geometric tensor functional, \(B_v\) the supremum of admissible local functional values, \(n_v\) the normalized local degree, and \(F_v\) at infinity the Euclidean norm of the coefficients. For the scalar \(p^a\), the finite contribution and the cost at infinity both equal \(\lambda a\log p\). For general tensors, claiming a saving at a finite place requires control of all admissible functionals there. [Reduction Lemma 4.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2504) also yields a functional \(J\) over \(\mathbb F_q\) with \(J(\bar T)\le H(T)\).

Adjoin two kinds of indices to obtain \(T^+\). One records residues of auxiliary signals. The other records the exact values of \(n\) outputs. **It is the coefficients that undergo reduction.** As labels, \(0,27,54\) still designate distinct basis vectors. Subtract the full allowance \(\mathcal B_{\rm low}\) for the auxiliary residues and define the [net increment per output](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739)

\[
e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.
\]

A gain from exact values alone will not suffice. The construction must also cover the loss under reduction and the unused portion of the residue allowance.

For a concrete comparison with matrix rank, work through the four-by-four determinant on the [arithmetic tensor geometry site](https://atg.lookeng.cn/?lang=en#/read/zeta-and-heights). Distinguish the multiplicity of local divisibility from the tensor factors recording exact outputs.

## How the two estimates meet

**Arithmetic upper bound.** The logarithmic size of each output under every embedding is at most \(m(\log q)/d+o(\log m)\). Multiplying the prime sum by the multiplicity \(m\) gives exactly the same main term and a surplus \(m^\xi\) that dominates the error. Conditions checked direction by direction certify this multiplicity. The paper calls each unit a tag. Theorem 9.2 converts congruences into estimates for powers. Theorem 10.1 converts directional tests into finite certificates. Theorem 11.2 and Section 12 translate constraints on powers back into a bound on the increment from labels.

[The single-power model of Section 2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1170-L1210) shows how strong the constraint is. Suppose the extra cost of a power of degree \(k>0\) in a polynomial translation must be covered by the binomial coefficient. With \(R=m^\xi/2\),

\[
kR\le\log\binom{\ell}{k}\le k\log(e\ell/k)
\quad\Longrightarrow\quad k/\ell\le e^{1-R}.
\]

The fraction of the degree available for this output tends to zero. The full proof must handle several directions and degrees simultaneously.

### From restrictions on powers back to restrictions on reading

One step still deserves scrutiny. All nonzero coefficients of the label tensor are 1, so inspecting them directly reveals no prime contributions. The [paper first considers polynomial translations](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1087-L1150). In \((Y+z)^\ell\) the coefficient of \(Y^{\ell-k}\) is \(\binom{\ell}{k}z^k\). Group tensor products of many translation matrices by total degrees. Add a reward linear in the degrees to each group's functional value, normalize by the number of copies, and take the supremum. This quantity is called pressure. Increasing the reward per power moves each group's score along a line with slope equal to its mean exponent. The upper envelope is convex. At a differentiability point its slope indicates how much of the degree nearly optimal groups devote to powers.

Local congruences yield a correction series whose coefficient of degree \(j\) has \(p\)-adic valuation at least \(j(p-1)/p^2\). This explains the weight in the prime sum. Finally, [interpolate in characteristic zero first](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1213-L1226), finding polynomials equal to 1 at one value and 0 at all the others. Then reduce the resulting label tensor. Reducing modulo 3 first would merge the three integers of our opening example beyond the reach of interpolation.

## The geometric construction and the contradiction

**Geometric lower bound.** Put \(A=\lfloor\sqrt{\log m}\rfloor\). An extra \(A\) digits cost only \(O(A\log q)=o(\log m)\) in logarithmic size. Sections 13 and 14 specify how to assemble digits and handle carries. Sections 17 through 20 construct the digits by filtering powers according to direction and applying integral corrections. The corrections must preserve both full multiplicity and the independent contribution of the extra digits. This uses only the geometry of the bands, without the prime excess.

**Why the square-root scale?** For roughly \(m\) digits operating at frequencies as low as \(1/m\), the inverse-frequency cost in (5.3) is already of order \(m^2\). Taking \(m\asymp X^{1/2-\delta}\) leaves room for the enlarged budget, since \(m^2=o(m^{2+50\xi})\) and \(m^{2+50\xi}=o(X)\). This calculation explains the parameter choice. Section 3 still has to prove the link between zeros and the excess of primes.

Finally, check the quantifiers in [Theorems 5.5 and 5.6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3050). Fix the same bands and the same pair \(H,J\). Under the prime excess assumption, the former controls **every** admissible family. The latter constructs **at least one** such family. Applying the former to the latter gives

\[
\frac{\Delta\log q}{100}A-o(A)\le e(T)\le o(1),
\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.
\]

The lower bound tends to positive infinity while the upper bound tends to zero. This contradicts the initial assumption. [The final argument](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11475) also derives the consequences for finite-order Hecke and Artin functions. The zeros and poles of Artin functions in the open strip are confined to the line. Poles on the line itself remain possible.
