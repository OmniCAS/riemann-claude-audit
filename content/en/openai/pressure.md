## The labels have unit coefficients. Where do primes enter?

Under the prime excess hypothesis, [Theorem 5.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L2987) asserts that every family satisfying the height, angular budget and multiplicity tests obeys

\[
 J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n).
\]

Here \(n\) counts outputs. Even when \(n\) grows with the parameters, the error per output must tend to zero. The difficulty is that the exact label \(e_{27}\) has just one nonzero coefficient, namely 1. Taking its \(3\)-adic valuation tells us nothing about the number of factors of 3 in 27.

The paper temporarily represents values by **powers appearing in coefficients**. Expand a translation by hand

\[
 (z+Y)^3=z^3+3z^2Y+3zY^2+Y^3.
\]

Taking the coefficient of \(Y^1\) uses \(z\) twice. If \(z=27\), its coefficient has \(3\)-adic valuation 7, with 6 from \(z^2\) and 1 from the binomial coefficient. This example illustrates how to identify the exponent. The full argument must also handle the case where \(z\) is itself a unit and only some combination is divisible by the prime.

## Using pressure to count powers in a nearly optimal tensor

Place the coefficient index \(d\) of \(Y\) on the negative horizontal axis and the power index \(a\) on the positive one, a distance \(w>0\) apart. With an equivalent sign convention, the translation matrix in [Example 7.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3747-L3815) is

\[
 [Y^d](z+Y)^a=\binom ad z^{a-d}\quad(0\le d\le a).
\]

Take \(N\) copies and fix totals \(A=\sum a_i\) and \(D=\sum d_i\), retaining the separate indices for every distribution of the totals across copies. This gives a finite tensor \(U_{N,A,D}\) called a sector. In the absence of a marker variable, [Definition 7.1 and the repetition argument](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3654-L3726) give pressure as

\[
 R_H=\sup_{N,A,D}
 \frac{H(U_{N,A,D})+bA-b'D}{N}.
\]

Here \(b<b'\) is required. Take \(N=2\) and \(A=D=L\). Each copy must have \(a_i=d_i\), so the degree indices form an identity matrix of size \(L+1\). This sector has rate \(\big(w\log(L+1)+(b-b')L\big)/2\). For \(b\ge b'\) these sectors alone make the supremum infinite.

For a fixed sector, raising both \(b,b'\) by \(u\) increases the rate by \(u(A-D)/N\). Each sector gives a line, and the upper envelope is convex. On an open interval where pressure is finite, at a differentiability point of the envelope, comparison from both sides recovers the average exponent in nearly optimal sectors. For \(z=0\) every nonzero sector has \(A=D\). This baseline pressure is unaffected by the shift.

For example, suppose two candidate sectors have shifted rates \(2\) and \(1+3u\). For \(u<1/3\) the optimal sector uses zero powers per copy. For \(u>1/3\) it uses three. At the crossing both sectors are optimal and the one-sided derivatives differ. This model illustrates why the argument later perturbs the intercepts to work at a differentiability point.

### Why track degrees separately by direction?

A prime may constrain only some directions. The [masks of Section 7](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4313-L4392) use \(z=(z+Y)-Y\) to assign separate read profiles to the two terms. If the terms are available up to \(f(s),g(s)\) at horizontal coordinate \(s\), together they give \(W(s)=\min(f(s),g(s))\). Here \(W\) denotes a piecewise linear profile, distinct from the mean width in the [tensor chapter](#/openai/tensors). One increasing and one decreasing line give a peak, with its positive part selecting a band of frequencies.

Why does the allowance for residue copies contain \(\log q\)? The [radial integrals of Section 8](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4594-L4679) use \(P=r\theta\) with measure \(d\mu(\theta)\,dr/r^2\), where \(\mu\) is half arc length. A placement increment scales linearly in \(r\) along each ray, leaving \(dr/r\). When the unit direction \(\theta\) has horizontal component \(\theta_1>0\), put \(s=r\theta_1\). The [band conditions](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2758-L2768) allow \(S_i\) to be a union of disconnected intervals. Along this ray,

\[
 \int_{r\theta_1\in S_i}\frac{dr}{r}
 =\int_{S_i}\frac{ds}{s}=\log q.
\]

For instance, \(S_i=[1,q]\) gives the radial range \([r_0,qr_0]\) with \(r_0=1/\theta_1\). For \(\theta_1\le0\), the point \(V_i\) lies on the positive horizontal axis and \(K_i\) contains the origin, so \((V_i\cdot\theta-h_{K_i}(\theta))_+=0\). These directions contribute no increment.

[Section 12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6263-L6306) covers the bands for low signals with narrow peaks, with total increment at most \(\mathcal B_{\rm low}+o(n)\).

In the actual proof, let the existing read reach \(g_0\) and the new mask reach \(f_0\), with \(f_0(0)<g_0(0)\). Under its read hypotheses [Theorem 7.12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4372-L4382) gives

\[
 0\le R_{\rm new}-R_{\rm old}-R_{\rm dummy}
 \le \int (f_0-g_0)_+\,d\nu.
\]

When the existing read covers the entire new profile, the increment vanishes after subtracting the zero-input baseline. This lets us charge only the additional coverage.

## What does one Frobenius congruence contribute?

Let \(R_v\) be the valuation ring at \(v\). At an unramified place with arithmetic Frobenius \(h^{-1}\), any integral \(x\) satisfies \(h(x)^p\equiv x\pmod{pR_v}\). [Section 9](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5005-L5016) requires divisibility by \(p\) even after extending the field. Vanishing in the residue field may no longer suffice. The paper uses a tag for one certified unit of multiplicity. If \(x\) has a read on profile \(M(P)\), [Definition 9.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5030-L5060) assigns \(h(x)\) one tag with profile \(M(pP)/p\).

The coefficient attached to this unit is \(d_p=(p-1)/p^2\). To see its origin, take \(\pi^{p-1}=-p\) and normalize \(v_p(p)=1\). In the [power series transformation in Section 9](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5266-L5306), the Artin–Hasse exponential factors out of \(\exp(\pi(Z-Z^p))\). The remaining correction factor for \(j\ge2\) is \(\exp(-(\pi Z)^{p^j}/p^j)\). Its coefficient of \(Z^{up^j}\) has valuation at least

\[
 u\left(\frac{p^j-1}{p-1}-j\right)
 \ge up^j d_p.
\]

The first bound uses \(v_p(u!)\le u/(p-1)\). At \(j=2\) the quantity in parentheses equals \(p-1\), giving the required slope after division by \(p^2\). Together with the other factor bounds, [Theorem 9.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5071-L5114) allows a score reduction of \(\lambda d_p\log p\) per power per tag, with an error in the pressure comparison that vanishes as the scale grows. Its hypotheses include a strict gap between the certificate profile and the mask, and \(m<p\). The comparison holds for every compatible local functional.

### How do several tags add up?

The momentum \(P\) of a product can arise from many splittings \(P_1+P_2\). One needs a lower bound for every allowed splitting. At \(P_1=P_2=0\) only the maximum of the two multiplicities is guaranteed. For example, suppose each of three factors has possible horizontal coordinates at most \(2/5\) and supplies one tag on \([1/5,2/5]\). At total horizontal coordinate 1 each term must be at least \(1-2(2/5)=1/5\). All three tags count. See [Definition 5.1 and Example 5.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2820-L2902) for the general rule.

[Definition 5.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2903-L2932) requires every \(h(y)\) to pass tag \(m\) at horizontal coordinate 1 in every virtual spectral algebra satisfying the initial constraints. How does a universal assertion become a finite procedure? [Theorem 10.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5501-L5566) argues by contradiction. If finite certificate programs of arbitrarily small cost cannot cover the compact target, a limit of their failures gives an algebra violating the universal assertion. After [the rescaling in Lemma 12.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6348-L6381), one certificate profile lies strictly above \(3s/4\) across the relevant target band.

## How Theorem 11.2 amplifies a small prime excess

Now fix all the finite data. At scale \(t\), rescale intercepts by \(1/t\) and write \(k\) for the total exponent of \(z\) used, divided by \(tN\). Subtract the baseline pressures with zero input, take limits as \(t\to\infty\) along one common ultrafilter, then differentiate with respect to the new facet intercepts. Bars indicate these limits. No interchange of limits and derivatives is assumed.

Write \(B\) for the pressure increment and \(b_i\) for its partial derivative in the intercept of facet \(i\). [Two-sided comparison at a differentiability point](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5960-L6017) gives \(b_i\ge0\) and \(\sum_i b_i=\bar k\) across the facets of each sensor. Let \(n_i(v)\) count its available tags at \(v\mid p\) and \(n_v\) be the normalized local degree. Set

\[
 \gamma_i=\sum_v n_v n_i(v)d_p\log p.
\]

The [activation inequality](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6020-L6068) applies the local constraints to the same nearly optimal sector and gives

\[
 \sum_i b_i\gamma_i\le
 \sum_{\text{all sensors}}
 \left(\bar k h_z+\bar k\log\frac{e\overline{D_f}}{\bar k}\right).
\]

Here \(h_z\) bounds the logarithmic size across all embeddings and \(D_f\) is the total tap degree in the first clause divided by \(tN\). The logarithmic term comes from binomial coefficients and is zero at \(\bar k=0\). For a single new sensor with no previous ones, if every active facet satisfies \(\gamma_i\ge h_z+r\), then

\[
 \bar k\le e\,\overline{D_f}\,e^{-r}.
\]

The positive surplus yields exponential decay. With previous sensors, [Corollary 11.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6161-L6226) also accounts for their total cost \(U\) on the right. The key estimate for any \(R\) and \(D>0\) is

\[
 k\log(eD/k)\le Rk+De^{-R}.
\]

Subtract \(Rk\) from the left and differentiate. The maximum occurs at \(k=De^{-R}\). Choosing \(R=r/2\) spends half the surplus on the linear term, leaving a remainder that decays exponentially in \(r\). For \(n\) new sensors at scale \(S\), with peaks \(O(S)\) and \(\overline{D_f}\le2/S\), one gets \(B\ll(SU+ne^{-r/2})/r\).

For the [first group of high sensors](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6437-L6474), multiplying the prime sum by the multiplicity \(m\) gives at least \(m(\log q)/d+m^\xi\). Output height is at most \(m(\log q)/d+o(\log m)\), so take \(r=m^\xi/2\). The low signals' angular budget controls \(SU\), giving \(B=o(n)\). The [next two stages](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6479-L6558) use earlier reads and completely split primes to obtain new surpluses, eventually covering all dilation classes for another large prime \(\ell\).

## Recovering exact values at the end

Reducing outputs modulo \(q\) immediately would merge exact values. The [interpolation in Section 12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6559-L6676) first works in characteristic zero with \(b=m^3\) copies at once. Write \(w=h(y)\), with \(M\le e^{O(m)}\) possible values. Give each copy an independent variable \(z_j\), sharing one interpolation index \(c\) across all copies. For \(0\le e_j<M\),

\[
 [c^{\sum_j e_j}]\prod_{j=1}^b(z_j+cw_j)^{e_j}
 =\prod_{j=1}^b w_j^{e_j}.
\]

Use \(bM+1\) distinct values of \(c\) to extract the leading coefficient, then another Vandermonde map to recover labels for the exact values. The independent variables range over a finite box in integral basis coordinates. The large prime \(\ell\) distinguishes all values in that box. The auxiliary system is recovered along with the outputs, allowing its pressure to cancel. The common index costs \(O(m)\) just once, or \(O(m^{-2})\) per copy.

[Now reduce coefficients](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6677-L6693), append the low residue labels and discard the auxiliary sensors. This gives the inequality at the start. The next step is a [digit construction](#/openai/digits) giving a lower bound growing in the opposite direction for the same \(H,J\).
