## Content

Given a sequence of complex numbers \((a_n)_{n\ge1}\), a series of the form
\[
D(s)=\sum_{n\ge1}a_n\,n^{-s},\qquad n^{-s}=e^{-s\log n},\quad s=\sigma+it,
\]
is called a **Dirichlet series**. The Riemann zeta function and all Dirichlet \(L\)-functions start from such series.

### The half-planes of convergence

Since \(|a_nn^{-s}|=|a_n|\,n^{-\sigma}\), whether the series converges absolutely at \(s\) depends only on \(\sigma=\operatorname{Re}s\). Hence there is \(\sigma_a\in[-\infty,+\infty]\), the **abscissa of absolute convergence**, such that the series converges absolutely for \(\operatorname{Re}s>\sigma_a\) and not absolutely for \(\operatorname{Re}s<\sigma_a\).

Ordinary convergence is also bounded by a half-plane, but this needs an argument, and on the boundary line convergence may depend on \(t\). Suppose the series converges at \(s_0=\sigma_0+it_0\) and put \(R(u)=\sum_{n>u}a_nn^{-s_0}\), which tends to 0 as \(u\to\infty\). For \(\operatorname{Re}s>\sigma_0\), partial summation gives
\[
\sum_{M<n\le N}a_nn^{-s}=R(M)M^{s_0-s}-R(N)N^{s_0-s}-(s-s_0)\int_M^NR(u)\,u^{s_0-s-1}\,du ,
\]
and if \(|R(u)|\le\varepsilon\) for \(u\ge M\), the right side is at most \(\varepsilon\bigl(2+|s-s_0|/(\sigma-\sigma_0)\bigr)\). So the series converges at every point with \(\operatorname{Re}s>\sigma_0\), uniformly in every sector \(|\arg(s-s_0)|\le\theta<\tfrac\pi2\). This gives the **abscissa of convergence** \(\sigma_c\): the series converges for \(\operatorname{Re}s>\sigma_c\) and diverges for \(\operatorname{Re}s<\sigma_c\). If the series converges at \(s_0\), its terms are bounded, so it converges absolutely for \(\operatorname{Re}s>\sigma_0+1\); hence
\[
\sigma_c\le\sigma_a\le\sigma_c+1 .
\]
Every compact subset of the half-plane \(\operatorname{Re}s>\sigma_c\) lies in such a sector, so \(D\) is holomorphic there and may be differentiated term by term: \(D'(s)=-\sum_na_n\log n\,n^{-s}\).

The function determines the coefficients. Suppose the series converges somewhere (that is, \(\sigma_c<+\infty\)) and \(D(\sigma)=0\) for a sequence of real \(\sigma\) tending to \(+\infty\). If some coefficient is non-zero, let \(m\) be the least index with \(a_m\neq0\); then \(m^\sigma D(\sigma)=a_m+\sum_{n>m}a_n(m/n)^\sigma\to a_m\), a contradiction. So all \(a_n=0\).

### Products and Dirichlet convolution

In the half-plane where both series converge absolutely, regrouping \((dm)^{-s}=d^{-s}m^{-s}\) by \(n=dm\) gives
\[
D_a(s)\,D_b(s)=D_{a*b}(s),\qquad (a*b)(n)=\sum_{d\mid n}a(d)\,b(n/d).
\]
The operation \(a*b\) is **Dirichlet convolution**; its identity is \(\delta(n)=[n=1]\). Three basic examples follow, where \(\chi\) is a non-principal [[dirichlet-character|Dirichlet character]] and \(\Lambda\) is the [[von-mangoldt-function]]:

| Coefficients | Series | \(\sigma_c\) | \(\sigma_a\) |
|---|---|---|---|
| \(a_n=1\) | \(\zeta(s)\) | 1 | 1 |
| \(a_n=\chi(n)\) | \(L(s,\chi)\) | 0 | 1 |
| \(a_n=\Lambda(n)\) | \(-\zeta'(s)/\zeta(s)\) | 1 | 1 |

In the second row the partial sums \(\sum_{n\le x}\chi(n)\) are bounded, and partial summation gives convergence for \(\sigma>0\), while \(\sum_n|\chi(n)|n^{-\sigma}\) diverges for \(\sigma\le1\). The third row is the logarithmic derivative of the [[euler-product]].

### From the function back to the coefficients

For \(c>\max(0,\sigma_a)\) and \(x>0\) not an integer, [[perron-formula]] gives
\[
\sum_{n\le x}a_n=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D(s)\,\frac{x^s}{s}\,ds ,
\]
where the integral converges only conditionally (as a limit of symmetric truncations). With the kernel \(1/(s(s-1))\) instead, and \(c>\max(1,\sigma_a)\),
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D(s)\,\frac{x^s}{s(s-1)}\,ds ;
\]
now the integral converges absolutely, and the left side is a sum with the "ramp" weight \((x/n-1)_+\).

## Intuition

Dirichlet series do for multiplication what power series do for addition: multiplying power series convolves the coefficients additively, \(\sum_{i+j=n}\), and multiplying Dirichlet series convolves them multiplicatively, \(\sum_{dm=n}\). The series of a multiplicative function therefore factors as a product over primes, and the fundamental theorem of arithmetic becomes an identity between functions.

Put \(u=\log n\), so that \(n^{-s}=e^{-su}\). Let \(A(u)=\sum_{\log n\le u}a_n\), the step function that jumps by \(a_n\) at \(u=\log n\); then \(D(s)=\int_0^\infty e^{-su}\,dA(u)\) is the Laplace–Stieltjes transform of \(A\), and for \(\operatorname{Re}s>\max(0,\sigma_c)\) the ordinary [[laplace-transform]] \(\int_0^\infty A(u)e^{-su}\,du\) equals \(D(s)/s\). The real part \(\sigma\) is a rate of decay and the imaginary part \(t\) a frequency, which is why the regions of convergence are half-planes rather than discs.

Unlike for power series, the boundary of convergence may carry no singularity at all: \(L(s,\chi)\) has abscissa of convergence 0 and is nevertheless entire. Non-negative coefficients change this: if \(a_n\ge0\) and \(\sigma_c\) is finite, then the real point \(\sigma_c\) is a singularity, which is [[landau-nonnegative-coefficients]].

## Examples

For the non-principal character \(\chi_4\) modulo 4 (\(\chi_4(n)=1,-1,0\) for \(n\equiv1\), \(n\equiv3\) and even \(n\)), the series at \(s=\tfrac12\), \(1-\tfrac1{\sqrt3}+\tfrac1{\sqrt5}-\tfrac1{\sqrt7}+\cdots\), has alternating terms decreasing to 0 and so converges; but \(\sum_{n\ \text{odd}}n^{-1/2}\) diverges, so the convergence is not absolute. This is \(\sigma_c=0<1=\sigma_a\). At \(s=1\) the series converges to \(\pi/4\).

From \((1*1)(n)=\sum_{d\mid n}1=d(n)\) we get \(\zeta(s)^2=\sum_nd(n)n^{-s}\), where \(d(n)\) is the number of divisors. For \(n=12\) the factorisations \(12=dm\) are \((1,12),(2,6),(3,4),(4,3),(6,2),(12,1)\), so \(d(12)=6\). Likewise, among the divisors \(1,2,3,4,6,12\) of 12 only \(2,3,4\) are prime powers, so
\[
\sum_{d\mid12}\Lambda(d)=\log2+\log3+\log2=\log12 .
\]
In general \(\Lambda*1=\log\), which as series reads \(\zeta(s)\cdot\bigl(-\zeta'(s)/\zeta(s)\bigr)=-\zeta'(s)=\sum_n\log n\,n^{-s}\).

The Mellin transform of the ramp weight can be computed directly. For \(n\ge1\) and \(\operatorname{Re}s>1\),
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}{s}=\frac{n^{-s}}{s(s-1)} .
\]
Conversely, \(\frac1{2\pi i}\int_{(c)}y^s\frac{ds}{s(s-1)}=(y-1)_+\) for \(c>1\) and \(y>0\). For \(y>1\) shift the line to the left: the residue at \(s=1\) is \(y\) and at \(s=0\) it is \(-1\), in total \(y-1\). For \(y<1\) shift to the right: \(|y^s|\to0\) and there are no poles, so the integral is 0. The ramp is continuous at \(y=1\), which is its advantage over the step function of Perron's formula.

## Role in this problem

\(\zeta(s)\) and \(L(s,\chi)\) are given by absolutely convergent Dirichlet series only for \(\operatorname{Re}s>1\). The zeros that the Riemann Hypothesis is about all lie where the series of \(\zeta\) diverges, and the values there are defined by [[analytic-continuation]]; for a non-principal character the series of \(L(s,\chi)\) converges conditionally in the critical strip, but the location of the zeros cannot be read off from it either. The main use of the series in this problem is the logarithmic derivative: \(-\zeta'/\zeta=\sum_n\Lambda(n)n^{-s}\) puts the primes into the coefficients and turns zeros into poles, and the [[explicit-formula]] comes from this.

The main line starts from an identity of this kind. Let \(d\) be an odd prime not dividing \(q\) and \(\chi_d\) the Legendre symbol modulo \(d\); put \(\lambda_q(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\) for \(n\equiv1\pmod q\) and \(\lambda_q(n)=0\) otherwise. By orthogonality of characters, \(\lambda_q(n)=\varphi(q)^{-1}\sum_{\psi\bmod q}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)\), and by \(-\frac{L'}{L}(s,\chi)=\sum\chi(n)\Lambda(n)n^{-s}\) ([[log-derivative-l]]), for \(\operatorname{Re}s>1\)
\[
\sum_{n\ge1}\lambda_q(n)n^{-s}=\frac{s}{\varphi(q)(s-1)}+G_q(s),
\]
where \(G_q\) is the mean, over the characters \(\psi\) modulo \(q\), of the differences between the logarithmic derivatives of the twists \(L(s,\psi\chi_d)\) and of the \(L(s,\psi)\) (with \(L(s,\psi)\) replaced by \((s-1)L(s,\psi)\) for the principal character), minus \(1/\varphi(q)\) ([[one-sided-criterion]], Lemma 4). The left side makes sense only for \(\operatorname{Re}s>1\); the right side is meromorphic on \(\mathbb C\), and its poles record the zeros of these \(L\)-functions. The one-sided criterion reads off from a bound on the side of the primes that these poles do not exist.

## Sources

- Davenport 2000: the \(L\)-series of characters and their convergence.
- Montgomery–Vaughan 2007: abscissae of convergence of Dirichlet series, uniqueness, Dirichlet convolution and Perron's formula.
- landau-1905: a Dirichlet series with non-negative coefficients has a singularity at the real abscissa of convergence.
- Liu, *The Rhythm of Primes*, Definition 4.1 and Lemma 4.4 (pp. 15–16).
- Lean, commit `72fead10`: `New.LSeries_lambdaKResidueClass_eq_add_logDerivMean` (`New/Reduction/Zeros/PrimeError.lean`); Mathlib's `LSeries`.
