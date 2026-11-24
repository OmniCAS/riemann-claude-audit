## Content

Fix a length \(Z\ge1\) and coefficients \(c_n\) (\(n\le Z\)), let the quadratic character \(n\mapsto(\tfrac nq)\) vary with the prime \(q\), and consider
\[
S_q=\sum_{n\le Z}c_n\Bigl(\frac nq\Bigr),\qquad q\in P ,
\]
where \(P\) is a finite set of primes, each larger than \(Z\). For a fixed squarefree \(s>1\) the sign \((\tfrac sq)\) is equidistributed between \(\pm1\) as \(q\) runs over the primes (this is the prime number theorem in progressions for \(q\mapsto(\tfrac qs)\), transported by [[quadratic-reciprocity]]), and different \(s\) behave independently. So the \((\tfrac nq)\) behave like a family of independent random signs, and the average of the square keeps only the "diagonal": the terms with \(nn'\) a perfect square. This is the principle of the mean square over a **family of quadratic twists**.

Proposition 1 (mean square with exceptional classes). Let \(\eta\ge0\) and let \(E\) be a finite set of squarefree integers \(s>1\). If \(\bigl|\sum_{q\in P}(\tfrac sq)\bigr|\le\eta|P|\) for every squarefree \(1<s\le Z^2\) not in \(E\), then
\[
\sum_{q\in P}|S_q|^2\le|P|\Bigl(\sum_{nn'=\square}|c_nc_{n'}|+\sum_{s\in E}\ \sum_{nn'/s=\square}|c_nc_{n'}|+\eta\Bigl(\sum_n|c_n|\Bigr)^2\Bigr).
\]

Proposition 2 (coefficients on prime powers). Let \(3\le y\le Z\), \(|\kappa(n)|\le1\) and \(c_n=\Lambda(n)\kappa(n)\min(1,y/n)\). There is an absolute constant \(C\) with
\[
\sum_{nn'=\square}|c_nc_{n'}|\le Cy\log y,\qquad\sum_{n\le Z}|c_n|\le y(\log Z+C),
\]
and \(\sum_{nn'/s=\square}|c_nc_{n'}|\le Cy\) for a single \(s>1\).

Together they say: as long as \(\eta(\log Z)^2\le1/y\) and the exceptional class \(E\) contributes \(O(y\log y)\), the mean square is \(O(y\log y)\cdot|P|\). When \(E\) has boundedly many elements this follows from the last part of Proposition 2; in the route \(E\) can have many elements, and a "neutral weight" argument is used there (the proof of Theorem 1 of [[mean-square-prime-family]]). By Chebyshev's inequality, the \(q\) with \(|S_q|>\lambda\sqrt{y\log y}\) form at most a proportion \(C/\lambda^2\) of \(P\). The square-root cancellation here comes from the average over \(q\), not from any information on the zeros of one \(L\)-function.

The exceptional classes have two sources. First, if all primes of \(P\) lie in one class modulo \(8\), then \((\tfrac2q)\) takes the same value for every \(q\), and the \(s\) containing an odd power of \(2\) do not cancel; the same holds for the other prime factors of a modulus \(m_0\). Second, if a real character has an exceptional zero ([[exceptional-zero-landau-page]]), one corresponding \(s\) may fail to cancel; the Landau–Page theorem allows at most one such \(s\).

## Proof

Proposition 1. Expand the square: \(\sum_q|S_q|^2=\sum_{n,n'}c_n\overline{c_{n'}}\sum_q(\tfrac{nn'}q)\). Write \(nn'=sr^2\) with \(s\) squarefree; then \(s\le Z^2\), and \(q>Z\) does not divide \(nn'\), so \((\tfrac{nn'}q)=(\tfrac sq)\). The inner sum is \(|P|\) for \(s=1\), at most \(|P|\) in absolute value for \(s\in E\), and at most \(\eta|P|\) otherwise.

Proposition 2. Here \(n,n'\) are prime powers. Put \(\sigma(p)=\sum_{j\ge1}|c_{p^j}|\): the terms with \(p^j\le y\) add up to at most \(\log y\), and those with \(p^j>y\) form a geometric series of ratio at most \(\tfrac12\), adding up to at most \(2\log p\); for \(p>y\) the whole sum is at most \(2y\log p/p\le2\log y\). So \(\sigma(p)\le3\log y\), and \(\sigma(p)\le2y\log p/p\) for \(p>y\). The product \(nn'\) is a square exactly when \(n,n'\) are powers of the same prime with exponents of the same parity, or both are even powers. The first kind contributes at most \(\sum_p\sigma(p)^2\), which is \(O(y\log y)\) by Chebyshev's bound \(\pi(y)\ll y/\log y\) and \(\sum_{p>y}(\log p)^2/p^2\ll\log y/y\); the second at most \((\sum_{n=\square}|c_n|)^2=O(y)\), since the sum over even prime powers is \(O(\sqrt y)\). The second bound is Mertens' estimate \(\sum_{n\le Z}\Lambda(n)/n\le\log Z+C\). For a single \(s\), \(nn'/s\) being a square forces \(s\) to be a prime or a product of two primes, and the corresponding sum is at most \(O(\sqrt y\log y)+O(\log^2y)\).

## Example

Take \(Z=y=10\) and \(c_n=\Lambda(n)\); the non-zero terms are \(n=2,3,4,5,7,8,9\). By the classification above the diagonal sum is
\[
D=\underbrace{(2\log2)^2+(\log2)^2}_{p=2}+\underbrace{2(\log3)^2}_{p=3}+(\log5)^2+(\log7)^2+\underbrace{2\log2\log3}_{n,n'\in\{4,9\}}\approx12.716 .
\]
If every \(q\in P\) has \(q\equiv3\pmod8\), then \((\tfrac2q)=-1\) always and \(s=2\) is an exceptional class: the pairs with \(nn'/2\) a square are \(n\in\{2,8\}\), \(n'\in\{4,9\}\) and their swaps, contributing \(-2\cdot(2\log2)(\log2+\log3)\approx-4.968\). The predicted mean is \(12.716-4.968\approx7.748\). Computed directly over all \(19{,}342\) primes \(q\equiv3\pmod8\) in \((10^4,10^6]\), the mean of \(|S_q|^2\) is \(7.743\).

The same holds at greater length. For the \(1000\) smallest primes \(q\equiv3\pmod8\) above \(10^{10}\), with \(Z=10^5\) and \(c_n=\Lambda(n)\min(1,y/n)\), the ratio of the mean of \(|S_q(y)|^2\) to the diagonal sum lies between \(0.96\) and \(1.01\) for \(y\in[10^2,10^4]\), and the diagonal sum itself is about \(2.2\) to \(2.6\) times \(y\log y\) (the tail \(y\sum_{n>y}\Lambda(n)^2/n^2\) contributes a second \(y\log y\)). See [the computations](#/computations?at=aux-pairs).

## Role in this problem

The choice of the auxiliary primes \(q,d\) rests entirely on this principle: in an enormous set of primes, almost every candidate gives square-root cancellation in the prime sums of the twisted characters \(\xi(\tfrac\cdot q)\) ([[mean-square-prime-family]]). The hypothesis of Proposition 1, that \(\sum_{q\in P}(\tfrac sq)\) is small outside one exceptional class, is turned by quadratic reciprocity into the prime number theorem in progressions and the Landau–Page theorem ([[jacobi-sums-over-primes]]). Classically there is a dedicated large sieve inequality for mean squares over families of quadratic characters; the route uses neither it nor the large sieve inequality (Theorem 3 of [[large-sieve]]).

## Sources

- Heath-Brown 1995 (a large sieve inequality for quadratic characters).
- paper-adriazola-route §1 equation (1.4), §8.4 Proposition 8.4 (the mean square with exceptional classes) and Lemma 8.5 (the coefficients; the proof gives the constant 72, not the 81 of the statement).
- paper-rubinstein-zeta §III.1, Step 2 of the proof of Theorem III.1.1 and remarks (1), (3) after it.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/meanSqK.lean` (`meanSqK`); `Development/AutomorphicArithmetic/MeanSquareBounds/SPsqLe.lean`, `RRLe.lean`, `SumCNLe.lean` (the bounds for the coefficients).
