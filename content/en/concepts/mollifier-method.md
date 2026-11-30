## Content

Let \(\chi\) be a Dirichlet character. A **mollifier** is a truncation of \(1/L(s,\chi)=\sum\mu(n)\chi(n)n^{-s}\),
\[
M_Y(s,\chi)=\sum_{d\le Y}\mu(d)\chi(d)d^{-s}.
\]
Multiplied by a truncation of \(L(s,\chi)\), it gives a Dirichlet series equal to \(1\) at \(n=1\), zero for \(1<n\le Y\), with the remaining coefficients only at \(n>Y\).

**Proposition 1 (the mollifier identity).** Let \(1\le Y\le N\). Then
\[
\Bigl(\sum_{n\le N}\chi(n)n^{-s}\Bigr)M_Y(s,\chi)=1+\sum_{Y<n\le YN}a(n)\chi(n)n^{-s},\qquad a(n)=\sum_{\substack{d\mid n,\ d\le Y\\ n/d\le N}}\mu(d),
\]
and \(|a(n)|\le\tau(n)\), the number of divisors of \(n\).

**Proposition 2 (the divisor bound).** For every \(\delta>0\) there is \(C_\delta\) with \(\tau(n)\le C_\delta n^\delta\) for all \(n\ge1\). One may take
\[
C_\delta=\prod_{p<2^{1/\delta}}\ \max_{a\ge0}\frac{a+1}{p^{a\delta}} .
\]

**Proposition 3 (zero detection).** Let \(\chi\) be a non-principal character modulo \(f\ge2\), \(L(\rho,\chi)=0\) and \(\operatorname{Re}\rho=\beta>\tfrac12\). Then
\[
\Bigl|\sum_{Y<n\le YN}a(n)\chi(n)n^{-\rho}\Bigr|\ge1-f\Bigl(1+\frac{|\rho|}\beta\Bigr)N^{-\beta}\sum_{d\le Y}d^{-\beta} .
\]
When \(N\) is large relative to \(f\), \(1+|\rho|\) and \(Y\), the right side is at least \(\tfrac12\); since \(\beta>\tfrac12\), \(N\ge(4f(1+|\rho|)Y)^2\) suffices. Splitting \((Y,YN]\) into \(J\) dyadic intervals \((U,2U]\), the sum over at least one of them has absolute value at least \(1/(2J)\).

So "\(L(s,\chi)\) has a zero at \(\rho\)" becomes "some Dirichlet polynomial of moderate length is not small at \(\rho\)", and the latter can be counted for many characters at once. This is the starting point of the zero-density method by large values of Dirichlet polynomials ([[zero-density-estimates]]).

## Proof

*Proof of Proposition 1.* In the product, the coefficient of \(n^{-s}\) is \(\chi(n)\) times the sum of \(\mu(d)\) over \(d\mid n\) with \(d\le Y\) and \(n/d\le N\), since \(\chi\) is completely multiplicative. For \(n\le Y\) every divisor \(d\) of \(n\) has \(d\le Y\) and \(n/d\le n\le Y\le N\), so \(a(n)=\sum_{d\mid n}\mu(d)\), which is \(1\) for \(n=1\) and \(0\) for \(n>1\). The product has \(n\le YN\). Finally \(|a(n)|\) is at most the number of divisors of \(n\).

*Proof of Proposition 2.* \(\tau(n)n^{-\delta}=\prod_{p^a\Vert n}(a+1)p^{-a\delta}\). If \(p\ge2^{1/\delta}\), then \(p^{a\delta}\ge2^a\ge a+1\) and the factor is at most \(1\); each of the finitely many other primes contributes at most the maximum over \(a\), which is finite because \((a+1)p^{-a\delta}\to0\).

*Proof of Proposition 3.* As \(\chi\) is non-principal, \(\sum\chi(n)n^{-s}\) converges to \(L(s,\chi)\) on \(\operatorname{Re}s>0\), so \(\sum_{n\le N}\chi(n)n^{-\rho}=-\sum_{n>N}\chi(n)n^{-\rho}\). The partial sums \(A(t)=\sum_{n\le t}\chi(n)\) satisfy \(|A(t)|\le f\), since the sum of \(\chi\) over a full period vanishes, and summation by parts gives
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

The route uses the mollifier once, in a smoothed form, in Step 2 of the proof of the [[choice-of-d]]: there it shows that a zero of a twist \(L(s,\psi\chi_d)\) in a box to the right of \(\operatorname{Re}s=\tfrac12\) forces a theta integral to be large, and the resulting count of bad primes gives the prime \(d\) that the [[one-sided-criterion]] needs. For a primitive character \(\chi\) of parity \(j\) and a parameter \(T\ge1\), the Dirichlet polynomial \(M_Y\) is replaced by the theta series of \(\chi\mu\) ([[dirichlet-theta-series]]) cut at \(u>1/T\):
\[
\mathcal M(s)=\int_{1/T}^\infty\theta_{\chi\mu}(u)\,u^{s-1/2}\,\frac{du}u=\sum_{n\ge1}\mu(n)\chi(n)\,n^{-s}\int_{n/T}^\infty w(z)\,z^s\,\frac{dz}z,\qquad w(z)=z^je^{-\pi z^2}.
\]
The \(n\)-th coefficient is close to \(\Gamma_j(s)\mu(n)\chi(n)\) for \(n\) much smaller than \(T\) and decays like \(e^{-\pi n^2/T^2}\) beyond, so \(\mathcal M\) is a mollifier of length about \(T\) with a smooth cut-off, an approximation to \(\Gamma_j(s)/L(s,\chi)\). Proposition 1 becomes the identity \(\Gamma_jL\mathcal M-\Gamma_j^2=\Gamma_jL\,(\mathcal M-\Gamma_j/L)\), in which \(\Gamma_j/L-\mathcal M\) is the same integral over \(u<1/T\), at most \(3/T\) on the line \(\operatorname{Re}s=2\). Proposition 3 is replaced by the three-lines theorem: at a zero \(\rho\) of \(L(s,\chi)\) the function \(\Gamma_jL\mathcal M-\Gamma_j^2\) equals \(-\Gamma_j(\rho)^2\), which is not small, while on \(\operatorname{Re}s=\tfrac12\) it is bounded by the integrals of \(|\theta_\chi|\) and \(|\theta_{\chi\mu}|\) over \(u>1/T\); so a zero forces these integrals to be large. Their sum over the family of twists is then bounded by a mean square ([[quadratic-twist-families]]), not by large values of Dirichlet polynomials. Proposition 2 is not used; the only bound for the number of divisors in that proof is \(\tau(r)\le2\sqrt r\), in the [[polya-vinogradov]].

## Sources

- Montgomery 1971 (mollifiers and zero detection; the zero-density method that starts from Proposition 3); Iwaniec–Kowalski 2004; Hardy–Wright 2008 (the bound for the divisor function).
- Used in: `Lib/Analytic/QuadraticTwist.lean` at commit `72fead10`: `New.mollifier` (the smoothed mollifier \(\mathcal M\)), `New.thetaTailIntegral`, `New.mollifier_differentiableOn_and_bounded`, `New.norm_mul_mollifier_sub_le` (the bound \(9/T\) for \(\Gamma_jL\mathcal M-\Gamma_j^2\) on \(\operatorname{Re}s=2\)), `New.norm_mollifier_le`, `New.three_lines_bound_of_LFunction_eq_zero`, `New.eventually_rpow_lt_thetaTailIntegral`.
- Liu, *The Rhythm of Primes*, Appendix B, §B.6, Lemma B.11 and Proposition B.12 (p. 462).
