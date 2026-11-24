## Statement

We keep the definition of "eligible" and the set \(P=P(m_0,a_0,U)\) of [[jacobi-sums-over-primes]]. Fix \(K\ge1\) and put \(Z=Y^{400K}\). For an odd prime \(q\), \(y\ge1\) and a function \(\kappa\) with \(|\kappa(n)|\le1\), put
\[
S(y,q,\kappa)=\sum_{n\le Z}\Lambda(n)\min\Bigl(1,\frac yn\Bigr)\kappa(n)\Bigl(\frac nq\Bigr).
\]

Theorem 1 (the mean square (MS)). There is an absolute constant \(C\) such that for \(0<\varepsilon\le1\), \(K\ge1\) and large \(Y\): for every eligible \((m_0,a_0,U)\) such that each prime factor of \(m_0\) is either at most \(Y^{\varepsilon/5}\) or larger than \(Z\), and for all \(y\in[Y,Y^K]\) and all \(|\kappa|\le1\),
\[
\sum_{q\in P}|S(y,q,\kappa)|^2\le Cy\log y\,|P| .
\]

Theorem 2 (almost all \(q\) on the whole window). Let \(\tau>0\). Under the conditions of Theorem 1, at most \(C_\tau Y^{-\tau}|P|\) primes \(q\in P\) have \(|S(y,q,\kappa)|>\tfrac12y^{1/2+\tau}\) for some \(y\in[Y,Y^K]\). In particular, for any \(\eta>0\) they form at most a proportion \(\eta\) of \(P\) once \(Y\) is large.

Theorem 1 gives square-root cancellation for most \(q\) at a single \(y\); Theorem 2 asks for it at all \(y\) of the window \([Y,Y^K]\) at once, and this step loses only a logarithm.

## Proof

Theorem 1. Write \(c_n=\Lambda(n)\min(1,y/n)\). Expanding the square,
\[
\sum_{q\in P}|S(y,q,\kappa)|^2\le\sum_{n,n'\le Z}c_nc_{n'}\Bigl|\sum_{q\in P}\Bigl(\frac{nn'}q\Bigr)\Bigr| .
\]
Every \(q\in P\) exceeds \(Z^2\ge nn'\), since \(\log q>\tfrac12\log U\ge\tfrac12Y^{\varepsilon/6}\) while \(\log Z^2=800K\log Y\). Let \(s\) be the product of the primes that occur in \(nn'\) to an odd power and do not divide \(m_0\). The primes of \(P\) lie in one class modulo \(m_0\) and \(8\mid m_0\), so quadratic reciprocity and its supplements give \((\tfrac{nn'}q)=\pm(\tfrac qs)\) with a sign independent of \(q\). Apply [[jacobi-sums-over-primes]] to \(s\le Z^2=Y^{800K}\) (with \(\ell=800K\), \(B=K+1\)): the inner sum is at most \(Y^{-K-1}|P|\) unless \(s=1\) or \(s=n^*\), when we bound it by \(|P|\).

Pairs with \(s=1\). Either \(n,n'\) are powers of the same prime with exponents of the same parity, or both are "neutral": even prime powers, or powers of a prime dividing \(m_0\). The sum of \(c_n\) over neutral \(n\) is at most \(C\sqrt y\): even powers contribute \(O(\sqrt y)\); the primes dividing \(m_0\) and at most \(Z\) are at most \(Y^{\varepsilon/5}\), there are at most \(Y^{\varepsilon/5}\) of them, and each contributes at most \(3\log y\), in all no more than \(\sqrt y\). By Proposition 2 of [[quadratic-twist-families]] these pairs contribute \(O(y\log y)|P|\).

Pairs with \(s=n^*\). For these, \(nn'\) is \(n^*\) times a product of primes dividing \(m_0\) times a square, and the middle factor can take many values (up to \(2^{\pi(z)}\) in the second stage), so Proposition 2 cannot be applied one \(s\) at a time. The same neutral-weight argument works instead. Write \(\sigma(p)=\sum_{j\ge1}c_{p^j}\); by the proof of Proposition 2 of [[quadratic-twist-families]], \(\sigma(p)\le3\log y\). \(n,n'\) are prime powers, so \(n^*\) is a prime \(p^*\) or a product of two primes \(p^*p'^*\). In the first case one of \(n,n'\) is an odd power of \(p^*\) and the other is neutral, or both are powers of \(p^*\); these pairs contribute at most \(2\sigma(p^*)\cdot C\sqrt y+\sigma(p^*)^2\). In the second case \(n,n'\) are odd powers of \(p^*\) and \(p'^*\), contributing at most \(2\sigma(p^*)\sigma(p'^*)\). Since \(\sigma(p)\le3\log y\), both cases give \(O(\sqrt y\log y)|P|\). The other pairs contribute at most \(Y^{-K-1}\bigl(\sum_nc_n\bigr)^2|P|\le Y^{-K-1}\bigl(y(\log Z+C)\bigr)^2|P|=O(y)|P|\), since \(y\le Y^K\).

Theorem 2. As a function of \(y\), \(S(y)=S(y,q,\kappa)\) is continuous and piecewise linear, with derivative
\[
S'(y)=\sum_{y<n\le Z}\frac{\Lambda(n)\kappa(n)}n\Bigl(\frac nq\Bigr),\qquad yS'(y)=S(y,q,\kappa\cdot\mathbf 1_{n>y}) .
\]
Theorem 1 is uniform in \(\kappa\), so it also gives \(\sum_q|S'(y)|^2\le C|P|\log y/y\). On a block \(I=[W,\min(2W,Y^K)]\) with \(W\ge Y\), \(S(y)=S(W)+\int_W^yS'\), and the Cauchy–Schwarz inequality gives \(|S(y)|^2\le2|S(W)|^2+2W\int_I|S'|^2\); hence
\[
\sum_{q\in P}\max_{y\in I}|S(y)|^2\le C'W\log W\,|P| .
\]
By Chebyshev's inequality, at most \(4C'W^{-2\tau}\log W\,|P|\le C_\tau''W^{-\tau}|P|\) primes \(q\) have \(|S|>\tfrac12W^{1/2+\tau}\) somewhere on \(I\). Sum over \(W=2^iY\): \(\sum_i(2^iY)^{-\tau}=Y^{-\tau}/(1-2^{-\tau})\). Finally, if \(|S(y)|>\tfrac12y^{1/2+\tau}\) with \(y\in I\), then \(\max_I|S|>\tfrac12W^{1/2+\tau}\).

## Example

For the \(1000\) smallest primes \(q\equiv3\pmod8\) above \(10^{10}\), with \(Z=10^5\) and \(\kappa=1\), \(S_q(y)\) was computed at \(21\) logarithmically spaced points of \([10^2,10^4]\). The ratio of the mean \(\frac1{|P|}\sum_q|S_q(y)|^2\) to the diagonal sum \(D(y)=\sum_{nn'=\square}c_nc_{n'}\) lies between \(0.96\) and \(1.01\), and \(D(y)/(y\log y)\) falls from \(2.61\) (\(y=100\)) to \(2.16\) (\(y=10^4\)). Let \(r_q=\max_y|S_q(y)|/\sqrt{D(y)}\). Then \(r_q>2\) for \(127\) primes \(q\), while at a single point at most \(50\) exceed \(2\sqrt{D(y)}\), where Chebyshev's inequality allows \(252\); \(r_q>3\) for \(3\) primes; and \(r_q>4\) for none, the largest \(r_q\) being about \(3.27\).

So the maximum over the \(21\) points costs only a bounded factor more than a single point, which is the mechanism of Theorem 2. For such small \(y\), \(y^\tau\) does not yet exceed \(\sqrt{\log y}\), so the threshold \(\tfrac12y^{1/2+\tau}\) of Theorem 2 itself cannot be tested here. See [the computations](#/computations?at=aux-pairs).

## Role in this problem

[[engine-theorem]] applies Theorem 2 with \(\kappa=\xi\) for each \(\xi\in\Xi\) and \(\tau=\varepsilon/2\): for all candidates \(q\) outside a proportion \(\eta\), the part of \(\widehat G_{\xi(\cdot/q)}\) truncated at \(Z\) is at most \(\tfrac12y^{1/2+\varepsilon/2}\) on the whole window \([Y,Y^K]\). The square root here is the mean-square size of a family of sums; before \(q\) is chosen, no information on the zeros of any single character is used.

## Sources

- paper-adriazola-route §8.4 Proposition 8.4 and Lemma 8.5, §8.5 Proposition 8.6 (from dyadic blocks to the whole window).
- paper-rubinstein-zeta §III.1, Step 2 of the proof of Theorem III.1.1 (equations (III.11)–(III.13)) and Step 3 (the device \(yS'(y)=S(y,q,\kappa_y)\), where the derivative is called \(D\)).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean` (`S`, `MeanSq`); `Development/AutomorphicArithmetic/MeanSquareBounds/meanSqK.lean` (`meanSqK`); `Development/AutomorphicArithmetic/MeanSquareBounds/BadShare.lean` (`bad_share`).
