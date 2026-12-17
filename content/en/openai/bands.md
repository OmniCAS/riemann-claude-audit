## Why all dilations must share one set of bands

Here is a misleading sample. Fix \(X,s\) and collect \(sp/X\) for every prime in a bounded window into a set \(E\). This finite set has logarithmic length \(|E|_{\log}=\int_E dv/v\) equal to zero, yet it captures all those primes. Allow a fresh \(E\) for each \(s\) and an apparent excess loses its meaning. The condition that matters is to **choose the bands once, then let the dilation vary continuously**.

With \(F_C=\mathbf 1_C/|C|\) from the [previous chapter](#/openai/zeros) and \(d=[K:\mathbb Q]\), write the weighted sum over unramified primes as

\[
S_C(X,s;E)=\sum_{\substack{p\ \text{unramified}\\ sp/X\in E}}
 \frac{p-1}{p^2}\log p\,F_C(\mathrm{Frob}_p).
\]

[Lemma 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1686-L1706) says that if ERH fails, we can choose a Galois counterexample \(K/\mathbb Q\) and \(0<\delta<10^{-3}\). There are arbitrarily large primes \(q\) splitting completely in \(K\) with a principal prime above them, [obtained via the Hilbert class field](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1772-L1778). Fix such a \(q\) and set

\[
a=\tfrac12-\delta,\quad \xi=\delta/1000,\quad b=\log q,\quad
m=q^{\lfloor a\log X/\log q\rfloor}\asymp X^a.
\]

One can fix a conjugacy class \(C\) and, for each sufficiently large \(X\), select bands satisfying [Definition 3.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1649) such that

\[
\inf_{s\in\mathcal H} S_C(X,s;L^\circ)
\ge \frac{b}{d}+D,\qquad D=m^{-1+\xi}.
\]

Both \(L^\circ\subset L\) and \(\mathcal H\) lie in \([m^{-\xi},m^\xi]\). On the logarithmic axis, \(\log L\) selects a representative of each class modulo \(b\), allowing overlaps at endpoints. Trimming endpoint neighborhoods gives \(\log L^\circ\) at a loss of length at most \(m^{-3}\). Each band has at most polynomially many intervals, with inverse polynomial lower bounds on lengths, gaps and the distance of the core from the complement of \(L\). In addition, \(\log\mathcal H\) has \(\asymp\log m\) intervals whose lengths and gaps lie between fixed positive constants.

## Finding a dominant term without assuming a rightmost zero

The counterexample supplies \(\rho_*=\beta_*+i\gamma_*\). Take \(10\delta<\beta_*-1/2\) and write \(T=\log X\), \(t=T-\log s\), \(w=t/T\). [Lemma 3.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L1928) starts by convolving the interval indicator with a Gaussian whose variance grows with \(T\),

\[
W=\mathbf 1_{[0,b]}*\mathcal N(0,cT),\qquad
\widehat W(z)=\frac{e^{bz}-1}{z}e^{cTz^2/2}.
\]

The value at \(z=0\) is \(b\) by continuity. At \(z=\rho-1\), the interval factor never vanishes because \(\Re z<0\). For a nonzero residue, the modulus of this term in the explicit formula equals a constant times \(e^{T f_\rho(w)}\), where

\[
f_\rho(w)=(\beta-1)w+
\frac c2\big((1-\beta)^2-\gamma^2\big).
\]

The key term is \(-c\gamma^2/2\). Even zeros farther to the right are suppressed at great height. Take \(c>0\) small enough to retain \(f_{\rho_*}(1)>-1/2+9\delta\). The functions \(f_\rho(1)\) are affine in \(c\). Excluding at most countably many values of \(c\) avoids ties except for conjugates. Only finitely many zeros can compete, so [a fixed gap separates the maximum from the other terms](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1930-L1955). Throughout some fixed neighborhood of \(w=1\), the maximizing \(\rho_0\) still satisfies \(f_{\rho_0}(w)\ge-1/2+8\delta\). This zero may differ from the initial \(\rho_*\).

## Making the leading term positive and estimating the errors

For real \(\rho_0\), choose a class with positive residue. Alternating unit intervals and unit gaps within the allowed logarithmic window suffices in this case. Otherwise choose the identity class. Adding the conjugate terms gives a factor \(\cos(\theta_T-\gamma_0\log s)\), where \(\gamma_0=\Im\rho_0\). Keep complete intervals on which the cosine is at least \(1/2\). As an illustration, center a peak at zero and take a hypothetical frequency \(\gamma_0=2\). On the \(\log s\) axis there is a usable interval of width \(\pi/3\) every \(\pi\) units. The available window has length \(\asymp\log m\), which explains [the many intervals of dilations](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1957-L1975).

Truncate the Gaussian at \(\pm(\xi/3)\log m\), renormalize and convolve with the original interval to get \(W_0\). We also require \(\xi^2a^2/(18c)>3\) when choosing \(c\), making the truncation error \(O(X^{-1})\). The [other errors](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1977-L2003) can be checked individually.

- The contour shift for the initial weight costs \(O(X^{-0.9})\). The other zeros are exponentially small relative to the leading term.
- Truncation leaves only \(Xm^{-2\xi}\le p^\nu\le Xm^{2\xi}\). Removing \(\nu\ge2\) costs \(O(X^{-1/2}m^\xi\log^2 X)\).
- The remaining first powers avoid the finitely many ramified primes. Replacing \(1/p\) by \(1/p-1/p^2\) costs \(O(X^{-1}m^{2\xi}\log X)\).

The leading term is at least a positive constant times \(X^{-1/2+8\delta}\). After these losses the sum weighting each prime by \(W_0(\log(sp/X))\) still exceeds \(b/d\) by at least \(E_X=X^{-1/2+7\delta}\). Since \(D/E_X\asymp X^{-6\delta+a\xi}\to0\), there is room to replace the weight by a set.

## One random choice for infinitely many dilations

Translates of an interval of length \(b\) tile the real line and the truncated Gaussian has unit mass. Hence \(\sum_{k\in\mathbb Z}W_0(v+kb)=1\). Regard these values as probabilities for choosing representatives \(v+kb\). If one orbit had just two nonzero weights \(1/4,3/4\), choosing exactly one representative with these probabilities would recover the weights as expectations of the inclusion indicators.

[The random selection](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2005-L2045) cuts the circle modulo \(b\) into cells of length about \(m^{-8}\), perturbs the cuts independently, then independently chooses a lift for each whole cell using its midpoint weights conditional on the cuts. Trim \(m^{-12}\) from each end for a total loss \(O_b(m^{-4})\). During testing, double the trim. The random cuts make the probability that a given sample lies too near a boundary \(O(m^{-12}/m^{-8})=O(m^{-4})\).

The inclusion events for all primes need not be independent. Partition the range of \(\log p\) into \(O_b(\log m)\) groups of span at most \(b/2\). Projection to the circle preserves distances within a group. Distinct primes are separated by at least \((Xm^{2\xi})^{-1}\), much larger than the mesh, so their events depend on disjoint random variables. Apply [Hoeffding’s inequality within groups, then a union bound](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2047-L2097). For a fixed \(s\), the probability of a downward deviation of more than \(D\) from the expectation is at most

\[
O_b(\log m)\exp\!\left(-\frac{c_1 X}{m^2\log^5 m}\right),\qquad c_1>0.
\]

The exponent can be checked by hand. Let \(w_p=(p-1)p^{-2}\log p\,F_C(\mathrm{Frob}_p)\). Bounding the sum by one over all integers gives \(\sum_p w_p=O(\log^2 m)\). Each term is at most \(O(m^{2\xi}\log m/X)\). Their product bounds \(\sum_p w_p^2\). A total shortfall of \(D\) implies a shortfall of at least \(D/M\) in one group, where \(M=O_b(\log m)\) is the group count. Substitution in the exponent \(2(D/M)^2/\sum_p w_p^2\) cancels the two factors of \(m^{2\xi}\).

The expectation itself also needs checking. For each sample, the inclusion probability differs from \(W_0\) by \(O(m^{-4})\), including the midpoint approximation error controlled by the uniform Lipschitz bound. Multiplying by the total weight bounds the loss in expectation by \(O(m^{-4}\log^2 m)=o(D)\).

Since \(X/m^2\asymp X^{2\delta}\), this bound tends to zero even after multiplication by any fixed power of \(m\). Thus one choice of \(L\) works at every point of a finite mesh of spacing at most \(m^{-13}\) on \(\log\mathcal H\). Restoring the single trim gives each counted prime \(m^{-12}\) of room to move, enough for every nearby dilation. This step only needs nonnegative weights. It requires no independence between dilations.

## Two checks on the scale of the excess

If all strip zeros for this field are on the line, the [converse in Theorem 3.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2100-L2128) takes a smooth average over a dilation interval of fixed positive logarithmic length. In the prescribed ranges, even for a rough boundary of \(E\), the infimum is at most \(b/d+O(X^{-1/2}m^\xi)\) when \(|E|_{\log}\le b\). The error divided by \(D\) is \(O(m/\sqrt X)=o(1)\), ruling out such a persistent excess.

Why can the set have a rough boundary? Put \(u=\log s\) and average against a smooth probability density over the allowed \(u\). Put \(v=u+\log p-\log X\) and interchange summation and integration. This leaves an integral over \(\log E\). For fixed \(v\) the density in \(u\) supplies all the smoothness needed for the explicit formula. The infimum is bounded above by this average.

Going forward, multiply the prime sum by multiplicity \(m\). The main term \(mb/d\) matches the [logarithmic size bound for the algebraic integer representatives](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2130-L2166), and the surplus \(mD=m^\xi\) dominates the \(o(\log m)\) allowance. The [arithmetic upper and geometric lower bounds](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3032) both use the band geometry. Only the upper bound needs the extra prime contribution.
