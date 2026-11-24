## Content

Let \(\chi\) be a Dirichlet character. A **mollifier** is a truncation of \(1/L(s,\chi)=\sum\mu(n)\chi(n)n^{-s}\),
\[
M_Y(s,\chi)=\sum_{d\le Y}\mu(d)\chi(d)d^{-s}.
\]
Multiplied by a truncation of \(L(s,\chi)\), it gives a Dirichlet series equal to \(1\) at \(n=1\), zero for \(1<n\le Y\), with the remaining coefficients only at \(n>Y\).

Proposition 1 (the mollifier identity). Let \(1\le Y\le N\). Then
\[
\Bigl(\sum_{n\le N}\chi(n)n^{-s}\Bigr)M_Y(s,\chi)=1+\sum_{Y<n\le YN}a(n)\chi(n)n^{-s},\qquad a(n)=\sum_{\substack{d\mid n,\ d\le Y\\ n/d\le N}}\mu(d),
\]
and \(|a(n)|\le\tau(n)\), the number of divisors of \(n\).

Proposition 2 (the divisor bound). For every \(\delta>0\) there is \(C_\delta\) with \(\tau(n)\le C_\delta n^\delta\) for all \(n\ge1\). One may take
\[
C_\delta=\prod_{p<2^{1/\delta}}\ \max_{a\ge0}\frac{a+1}{p^{a\delta}} .
\]

Proposition 3 (zero detection). Let \(\chi\) be primitive of conductor \(f\ge2\), \(L(\rho,\chi)=0\) and \(\operatorname{Re}\rho=\beta>\sigma_0>\tfrac12\). Then
\[
\Bigl|\sum_{Y<n\le YN}a(n)\chi(n)n^{-\rho}\Bigr|\ge1-f\Bigl(1+\frac{|\rho|}\beta\Bigr)N^{-\beta}\sum_{d\le Y}d^{-\beta} .
\]
When \(N\) is large enough relative to \(f\), \(1+|\rho|\) and \(Y\) (for example \(f,|\rho|+1\le Q\), \(Y=Q^4\), \(N\ge Q^8\), \(\beta>0.99\)), the right side is at least \(\tfrac12\). Splitting \((Y,YN]\) into \(J\) dyadic intervals \((U,2U]\), the sum over at least one of them has absolute value at least \(1/(2J)\).

So "\(L(s,\chi)\) has a zero at \(\rho\)" becomes "some Dirichlet polynomial of moderate length is not small at \(\rho\)", and the latter can be counted for many characters at once. This is the starting point of Montgomery's method for zero density ([[zero-density-estimates]]).

## Proof

Proposition 1. In the product, the coefficient of \(n^{-s}\) is \(\chi(n)\) times the sum of \(\mu(d)\) over \(d\mid n\) with \(d\le Y\) and \(n/d\le N\), since \(\chi\) is completely multiplicative. For \(n\le Y\) every divisor \(d\) of \(n\) has \(d\le Y\) and \(n/d\le n\le Y\le N\), so \(a(n)=\sum_{d\mid n}\mu(d)\), which is \(1\) for \(n=1\) and \(0\) for \(n>1\). The product has \(n\le YN\). Finally \(|a(n)|\) is at most the number of divisors of \(n\).

Proposition 2. \(\tau(n)n^{-\delta}=\prod_{p^a\Vert n}(a+1)p^{-a\delta}\). If \(p\ge2^{1/\delta}\), then \(p^{a\delta}\ge2^a\ge a+1\) and the factor is at most \(1\); each of the finitely many other primes contributes at most the maximum over \(a\), which is finite because \((a+1)p^{-a\delta}\to0\).

Proposition 3. For \(f\ge2\) the character is non-principal and \(\sum\chi(n)n^{-s}\) converges to \(L(s,\chi)\) on \(\operatorname{Re}s>0\), so \(\sum_{n\le N}\chi(n)n^{-\rho}=-\sum_{n>N}\chi(n)n^{-\rho}\). The partial sums \(A(t)=\sum_{n\le t}\chi(n)\) satisfy \(|A(t)|\le f\), and summation by parts gives
\[
\Bigl|\sum_{n>N}\chi(n)n^{-\rho}\Bigr|=\Bigl|-A(N)N^{-\rho}+\rho\int_N^\infty A(t)t^{-\rho-1}\,dt\Bigr|\le fN^{-\beta}\Bigl(1+\frac{|\rho|}\beta\Bigr).
\]
Take \(s=\rho\) in Proposition 1: the first factor on the left is minus this tail, and \(|M_Y(\rho,\chi)|\le\sum_{d\le Y}d^{-\beta}\); rearranging gives the claim.

## Example

\(\chi=1\), \(Y=2\), \(N=3\):
\[
(1+2^{-s}+3^{-s})(1-2^{-s})=1+3^{-s}-4^{-s}-6^{-s}.
\]
By the formula, \(a(2)=\mu(1)+\mu(2)=0\); \(a(3)=\mu(1)=1\) (\(d=3>Y\)); \(a(4)=\mu(2)=-1\) (for \(d=1\), \(4/1>N\)); \(a(6)=\mu(2)=-1\); \(a(5)=0\). This agrees with the direct expansion, and the coefficients with \(1<n\le Y\) vanish.

The divisor bound with \(\delta=\tfrac14\): the maxima at \(p=2,3,5,7,11,13\) are \(6/2^{5/4}\approx2.523\), \(4/3^{3/4}\approx1.755\), \(3/5^{1/2}\approx1.342\), \(2/7^{1/4}\approx1.230\), \(2/11^{1/4}\approx1.098\) and \(2/13^{1/4}\approx1.053\), with product \(C_{1/4}\approx8.447\). It is attained at \(n=2^5\cdot3^3\cdot5^2\cdot7\cdot11\cdot13=21{,}621{,}600\): \(\tau(n)=576\) and \(n^{1/4}\approx68.19\).

## Role in this problem

[[zero-density-box]] uses exactly these three facts: with \(\sigma_0=1-\tfrac1{400}\), \(Y=\lceil Q\rceil^4\), \(N=2^J\) and \(J=8(\lfloor\log_2\lceil Q\rceil\rfloor+1)\), Proposition 3 turns each zero in the box into a large value on some dyadic interval; Proposition 2 with \(\delta=\tfrac1{200}\) gives \(\sum_{U<n\le2U}(|a(n)|n^{-\sigma_0})^2\le CU^{-197/200}\); and the number of large values is counted by the Halász–Montgomery inequality of [[large-sieve]]. The result is that at most \(CQ^{1/4}\) primitive characters of conductor at most \(Q\) have a zero in the box, which bounds the number of "bad" candidates among the auxiliary primes. The same mollifier coefficients \(a(n)\) appear in the Lean proof of Theorem 1 of [[dev-pnt-relative-error]]: the zero-density estimate with a logarithmic loss there also turns zeros into large values on dyadic intervals, and estimates the coefficients through the mean of the square of the divisor function, \(\sum_{n\le x}\tau(n)^2\le x(1+\log x)^3\).

## Sources

- Montgomery 1971 (mollifiers and zero detection, the chapters on zero density); Iwaniec–Kowalski 2004; Hardy–Wright 2008 (the bound for the divisor function).
- paper-rubinstein-zeta §III.1, the remark after (Q3): in Lean the zero-density estimate is proved by a mollifier and the Halász–Montgomery inequality.
- alpoge-lean-archive: `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean` (`mco`, `blk`, `MollId`, `Detect`, `CoeffSq`, `pY`, `pJ`, `pN`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean` (`zero_density_box`, which uses `Formalism.FX.divisor_weight_bound`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDensDiv.lean` (`divisor_square_bound`) and `PNTDensBlock.lean` (`dyadic_block_count`).
