## Content

### Euler's constant

Write \(H_N=\sum_{k\le N}1/k\). **Euler's constant** (the Euler–Mascheroni constant) is
\[
\gamma=\lim_{N\to\infty}\bigl(H_N-\log N\bigr)=0.5772156649\ldots
\]
The limit exists because
\[
H_N-\log(N+1)=\sum_{k=1}^{N}\Bigl(\frac1k-\log\Bigl(1+\frac1k\Bigr)\Bigr)=\sum_{k=1}^N\int_k^{k+1}\Bigl(\frac1k-\frac1x\Bigr)dx ,
\]
where each term is the area between the constant \(1/k\) and the curve \(1/x\) over \([k,k+1]\), which is positive and at most \(\tfrac1k-\tfrac1{k+1}\); so the series converges, and \(\log(N+1)-\log N\to0\). Another form uses the fractional part \(\{x\}\): from \(\int_1^N\lfloor x\rfloor x^{-2}\,dx=H_N-1\) we get \(\int_1^N\{x\}x^{-2}\,dx=\log N-H_N+1\), and letting \(N\to\infty\),
\[
\gamma=1-\int_1^\infty\{x\}\,x^{-2}\,dx .
\]
Whether \(\gamma\) is irrational is still unknown.

### The expansion of \(\zeta\) at \(s=1\)

For \(\operatorname{Re}s>0\), \(\zeta(s)=\tfrac{s}{s-1}-s\int_1^\infty\{x\}x^{-s-1}\,dx\) ([[riemann-zeta-function]]), and the integral on the right is holomorphic at \(s=1\), with value \(1-\gamma\) there. Hence
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad (s-1)\zeta(s)=1+\gamma(s-1)+O\bigl((s-1)^2\bigr),
\]
that is, \((s-1)\zeta(s)\) has a removable singularity at \(s=1\), with value 1 and derivative \(\gamma\). Taking the logarithmic derivative,
\[
-\frac{\zeta'(s)}{\zeta(s)}=\frac1{s-1}-\gamma+O(s-1).
\]
The same constant appears in the [[gamma-function]]: \(\Gamma'(1)=\int_0^\infty e^{-t}\log t\,dt=-\gamma\).

### In sums over primes

The constant \(-\gamma\) in the expansion of \(-\zeta'/\zeta\) corresponds to the constant term of a sum over primes. Mertens' estimate gives \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\) ([[mertens-estimates]]); improving \(O(1)\) to
\[
\sum_{n\le x}\frac{\Lambda(n)}n=\log x-\gamma+o(1)
\]
requires the [[prime-number-theorem]], and in fact this improvement is equivalent to it. On the other hand, Mertens' product formula \(\prod_{p\le x}(1-1/p)\sim e^{-\gamma}/\log x\) does not need the prime number theorem.

## Intuition

The term \((1+\gamma)x\) in the smoothed Chebyshev function
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x
\]
is determined by \(\gamma\), for the following reason. The Mellin transform of the ramp sum is \(-\tfrac{\zeta'}{\zeta}(s)\cdot\tfrac1{s(s-1)}\) ([[dirichlet-series]]). Multiplying the expansion above by \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\),
\[
-\frac{\zeta'}{\zeta}(s)\cdot\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1).
\]
Now \(\tfrac1{(s-1)^2}\) and \(\tfrac1{s-1}\) are the Mellin transforms of \(x\log x\) and \(x\) (\(\int_1^\infty x\log x\cdot x^{-s-1}dx=(s-1)^{-2}\)). So the main term of the ramp sum is \(x\log x-(1+\gamma)x\), which is exactly what \(G\) subtracts, and the Mellin transform of \(G\) has no pole at \(s=1\).

The derivative tells the same story. Away from the integers, \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\). By Mertens' estimate this derivative is bounded, so \(G\) is Lipschitz and \(|G(x)|\le Bx\); by the prime number theorem, \(G'(x)\to0\) as \(x\to\infty\). In other words, the linear term \(\gamma x\) removes exactly the linear growth of \(G\), and what remains is the oscillation caused by the zeros.

## Examples

The first three areas are \(1-\log2\approx0.30685\), \(\tfrac12-\log\tfrac32\approx0.09453\) and \(\tfrac13-\log\tfrac43\approx0.04565\), with sum \(0.44704\); the remaining terms add up to \(\gamma-0.44704\approx0.13018\). The \(k\)-th term is about \(\tfrac1{2k^2}-\tfrac1{3k^3}\), so the convergence is not fast.

\(H_{10}-\log10=2.928968-2.302585=0.626383\), larger than \(\gamma\) by about \(0.0492\), in agreement with \(H_N-\log N-\gamma\approx\tfrac1{2N}=0.05\).

The constant of the prime sum can be computed directly: \(\sum_{n\le10^6}\Lambda(n)/n-\log10^6\approx-0.577618\), which differs from \(-\gamma\approx-0.577216\) by about \(4\times10^{-4}\). Mertens' product: \(\prod_{p\le10}(1-\tfrac1p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac{48}{210}\approx0.2286\), against \(e^{-\gamma}/\log10\approx0.2438\); for \(p\le100\) the two numbers are \(0.12032\) and \(0.12192\), for \(p\le1000\) they are \(0.080965\) and \(0.081280\).

\(G(10)\) can be computed by hand. The prime powers \(n\le10\) are \(2,3,4,5,7,8,9\):
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=4\log2+\tfrac73\log3+\tfrac32\log2+\log5+\tfrac37\log7+\tfrac14\log2+\tfrac19\log3\approx9.1145 .
\]
The main term is \(10\log10-(1+\gamma)\cdot10\approx23.0259-15.7722=7.2537\), so \(G(10)\approx1.8608\). The constant term of the explicit formula is \(\log2\pi\approx1.8379\), only \(0.023\) away. Without the term \(\gamma x\), \(G(10)\) would be off by \(10\gamma\approx5.77\).

## Role in this problem

\(\gamma\) is the constant term of the Laurent expansion of \(\zeta\) at its pole, so it appears in every formula from which the principal part at \(s=1\) has been removed: the explicit formula, the constant \(B=-\tfrac\gamma2-1+\tfrac12\log4\pi\) in the Hadamard product ([[hadamard-product]]), the constant terms of sums over primes.

In the main line \(\gamma\) appears in the constant of the prime remainder \(R_1\). From \(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\), the ramp sum satisfies \(\sum_{n\le x}\Lambda(n)\bigl(\frac1n-\frac1x\bigr)=\log x-1-\gamma+o(1)\); for the Legendre symbol \(\chi_d\) modulo an odd prime \(d\), \(\sum_{n\le x}\Lambda(n)\chi_d(n)\bigl(\frac1n-\frac1x\bigr)\to-\frac{L'}{L}(1,\chi_d)\). Subtracting, the constant of the remainder for \(q=1\) is
\[
c_1=-1-\gamma+\frac{L'}{L}(1,\chi_d)
\]
([[one-sided-criterion]]). The same combination \(\gamma-\frac{L'}{L}(1,\chi_d)\) is the exponent in the period of a CM elliptic curve given by the Chowla–Selberg formula ([[chowla-selberg-formula]]), and it enters the period \(\Omega=\exp\bigl(\gamma-\frac{L'}{L}(1,\chi_d)\bigr)\frac{2\pi}{\mathrm{rd}_E}\) ([[sizes-of-data]]). Hence \(\log(M/\Omega)=1+c_1+\log(M\mathrm{rd}_E/2\pi)\): the size of a derivative and the expected value of the prime sum both contain \(c_1\), and in their difference \(c_1\), and with it \(\gamma\), cancels exactly ([[total-remainder]]).

## Sources

- Titchmarsh 1986: \(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\).
- Davenport 2000: Euler's constant and the behaviour of \(\zeta\) near 1.
- Montgomery–Vaughan 2007: Mertens' estimates and product formula; the constant term of \(\sum_{n\le x}\Lambda(n)/n\) and the prime number theorem.
- Liu, *The Rhythm of Primes*, §8.2 (p. 30), §13.2 (p. 60), Proposition 20.3 (p. 139), Theorem B.21 (p. 466).
- Lean, commit `72fead10`: `New.re_logDerivMean_one_eq_add_re_logDeriv`, `New.re_logDerivMean_one` (`New/Reduction/Zeros/PrimeError.lean`); `New.chowlaSelbergConst` (`Lib/General/NumberTheory/ImaginaryQuadraticField.lean`); `New.Parameters.bigOmega` (`New/Reduction/Data/FieldsAndPlaces.lean`); `New.Data.jetSize_sub_mainPrimeSum_le` (`New/UpperBound/Size/ArchimedeanSize.lean`); Mathlib's `Real.eulerMascheroniConstant`.
- The values of \(\sum\Lambda(n)/n\), Mertens' product and \(G(10)\): computed directly in Python.
