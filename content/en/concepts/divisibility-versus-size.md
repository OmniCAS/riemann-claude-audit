## Content

The four proofs of the previous section all use one inequality. It has three forms: for integers, for algebraic integers in a number field, and for maps between lattices.

Proposition 1 (integers). Let \(\Delta\) be a non-zero integer, and suppose that \(p^{e_p}\) divides \(\Delta\) for every \(p\) in a set of primes. Then
\[
\sum_pe_p\log p\le\log|\Delta| .
\]
Proof: \(\prod_pp^{e_p}\) divides \(\Delta\), and a non-zero integer has absolute value at least that of any of its positive divisors.

Proposition 2 (number fields). Let \(K\) be a number field of degree \(n_K\), \(\alpha\in\mathcal O_K\) non-zero, and \(v_{\mathfrak p}(\alpha)\ge e_{\mathfrak p}\) for a set of prime ideals \(\mathfrak p\). Then
\[
\sum_{\mathfrak p}e_{\mathfrak p}\log N\mathfrak p\le\log|N_{K/\mathbb Q}(\alpha)|=\sum_{\sigma\colon K\to\mathbb C}\log|\sigma(\alpha)|\le n_K\log\max_\sigma|\sigma(\alpha)| .
\]
Proof: the ideal \((\alpha)\) is \(\prod\mathfrak p^{v_{\mathfrak p}(\alpha)}\), and its norm \(|N_{K/\mathbb Q}(\alpha)|\) is a positive integer equal to \(\prod N\mathfrak p^{v_{\mathfrak p}(\alpha)}\), which is at least \(\prod N\mathfrak p^{e_{\mathfrak p}}\). In terms of the product formula \(\sum_vn_v\log|\alpha|_v=0\): the valuations at finite places are negative contributions, and the absolute values at the archimedean places must make up for them, so a non-zero algebraic integer that is highly divisible at finite places cannot be small at every archimedean place.

Proposition 3 (lattices). Let \(T\colon L\to M\) be an injective map of Euclidean lattices of the same rank, and \(D\) a positive integer with \(T(L)\subset D\cdot M\). Then
\[
\log D\le\log\|T\|+\widehat\mu_{\max}(M)-\widehat\mu(L),
\]
where \(\widehat\mu=\widehat\deg/\operatorname{rk}\) is the slope and \(\widehat\mu_{\max}\) the largest slope of a sublattice ([[arakelov-slope]]). For \(L=M=\mathbb Z\) and \(T\) multiplication by \(\Delta\) this is Proposition 1. The proof compares volumes; see [[bost-slope-inequality]]. Over a number field, divisibility at finite places enters the height of the map.

All three inequalities go in one direction only: they bound divisibility from above, and with it sums over primes.

### Why only constant precision

For \(\Delta=n!\), both sides of Proposition 1 can be written exactly. By Legendre's formula \(v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor\),
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor .
\]
The left side is \(n\log n-n+O(\log n)\). Without the floors, the right side would be \(n\sum_{r\le n}\Lambda(r)/r\), which up to main terms is the smoothed sum \(G(n)\) plus \(\psi(n)\) ([[smoothed-chebyshev-functions]]). The cost of the floors, \(\sum_{r\le n}\Lambda(r)\{n/r\}\), lies between \(0\) and \(\psi(n)\), and by the prime number theorem equals \((1-\gamma+o(1))n\): as large as the term \(-n\). So this identity determines \(\psi(n)\) only to within a quantity of size \(n\), and all information about \(\psi(n)-n\) is lost in the fractional parts; this is why Chebyshev's method gives \(c_1n\le\psi(n)\le c_2n\) and no more. To get past this obstacle, when the primes are tested at the scale \(x\), the "integer" \(\Delta\) needs smooth exponents, a size known to within \(x^{-1/2}\) times its linear term, and a set of primes related to all primes; these three conditions are in [[stepanov-determinant-idea]].

## Examples

In Proposition 1 the small non-zero integer is the point. Take the minimal polynomial \(P(X)=X^2-2\) of \(\sqrt2\). For a fraction \(p/q\), \(q^2P(p/q)=p^2-2q^2\) is a non-zero integer, so \(|p^2-2q^2|\ge1\); and \(|P(p/q)|=|\tfrac pq-\sqrt2|\,|\tfrac pq+\sqrt2|\), so whenever \(|\tfrac pq-\sqrt2|\le1\),
\[
\Bigl|\sqrt2-\frac pq\Bigr|\ge\frac1{(2\sqrt2+1)\,q^2} .
\]
This is Liouville's theorem for \(d=2\). Take \(p/q=99/70\): \(99^2-2\cdot70^2=9801-9800=1\), an integer as small as a non-zero integer can be; \(|\sqrt2-\tfrac{99}{70}|\approx7.22\times10^{-5}\), against the lower bound \(1/(3.828\cdot4900)\approx5.33\times10^{-5}\).

An example of Proposition 2: in \(\mathbb Z[i]\), \(7+i=-i(1+i)(2+i)^2\), so \(7+i\) is divisible by \((1+i)\) and \((2+i)^2\), and \(\log2+2\log5=\log50=\log N(7+i)\), with equality; \(\max_\sigma|\sigma(7+i)|=\sqrt{50}\) and \(n_K\log\sqrt{50}=\log50\), again with equality. If only some of the prime factors are used, the inequality is strict.

## Role in this problem

The upper bounds in the route all have this form: on the side of divisibility, exponents at inert primes; on the side of size, heights and covolumes of lattices. In [the accounting of the chain](#/book/part-chain), inequality (A1) says that the sum over inert primes is at most the total divisibility of the chain of lifts at the finite places, (A3) is an averaged form of Proposition 3 for a family of maps of lattices, and (A4) bounds the side of size ([[seven-inequalities]], [[frame-theorem]]); the product formula forces the gain at finite places below the archimedean size. In transcendence theory Siegel's auxiliary-function method is the same comparison: build a polynomial with integer coefficients vanishing at many points; the non-zero algebraic number it produces is highly divisible and yet cannot be small ([[bost-method-transcendence]]). Such an argument amounts to Stepanov's method with vanishing of order one ([[stepanov-method]]); the route claims to raise the order of vanishing to \(m\) along a chain of theta lifts.

## Sources

- Legendre 1808; Liouville 1844; Chebyshev 1852.
- Neukirch 1999, *Algebraic Number Theory* (the product formula and norms of ideals).
- paper-rubinstein-zeta §I.2 ((I.6), (I.7) and (W1)–(W3)) and (I.32) in §I.7; paper-adriazola-route §3.2–§3.3.
