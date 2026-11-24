## Content

Estimates of Chebyshev type all come from one argument: find a positive integer (or a positive rational number times a known denominator) that is divisible by many primes and whose size can be computed. A positive integer is at least the product of the distinct primes dividing it; a non-zero integer has absolute value at least 1. The next section, [[divisibility-versus-size]], states this principle in general; this section gives its four most classical instances. Write \(d_N=\operatorname{lcm}(1,\dots,N)\), so that \(\log d_N=\psi(N)\) ([[chebyshev-functions]]).

Theorem 1. For every integer \(n\ge1\):

(a) (Chebyshev, Erdős) \(\theta(2n)-\theta(n)\le\log\binom{2n}n\le n\log4\); and \(\theta(x)\le x\log4\) for \(x\ge1\).

(b) (Chebyshev) \(\psi(2n)\ge\log\binom{2n}n\ge n\log4-\log(2n+1)\).

(c) (Gelfond–Schnirelmann, Nair) \((2n+1)\binom{2n}n\) divides \(d_{2n+1}\), and \(\psi(2n+1)\ge n\log4\).

(d) (The Hilbert matrix) Let \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\). Then \(1/\det H_n\) is an integer,
\[
\frac1{\det H_n}=\prod_{k=0}^{n-1}(2k+1)\binom{2k}k^2,\qquad n\,\psi(2n-1)\ge\log\frac1{\det H_n}\ge(n-1)(2n-1)\log2 ,
\]
and hence \(\psi(N)\ge(N-2)\log2\) for odd \(N\). More precisely, \(\log(1/\det H_n)=2n^2\log2-n\log2\pi+\tfrac14\log n+O(1)\), so \(\psi(2n-1)\ge2n\log2-\log2\pi+O(\tfrac{\log n}n)\).

The constant of the upper bound is \(\log4\approx1.386\), that of the lower bounds \(\log2\approx0.693\); the prime number theorem says the truth is 1 ([[prime-number-theorem]]). Why the method stops at constant precision is explained in the next section.

## Proof

(a) The primes in \((n,2n]\) divide \((2n)!\) and not \((n!)^2\), hence divide \(\binom{2n}n\); and \(\binom{2n}n\) is one of the terms of \(\sum_k\binom{2n}k=4^n\). The induction for \(\theta(x)\) uses \(\binom{2m+1}m\le4^m\); see Proposition 2 of [[chebyshev-functions]].

(b) By Legendre's formula, the exponent of \(p\) in \(\binom{2n}n\) is \(\sum_{i\ge1}\bigl(\lfloor2n/p^i\rfloor-2\lfloor n/p^i\rfloor\bigr)\); each term is 0 or 1, and 0 when \(p^i>2n\). So this exponent is at most the exponent of \(p\) in \(d_{2n}\), and \(\binom{2n}n\) divides \(d_{2n}\). Also \(\binom{2n}n\) is the largest of \(2n+1\) numbers with sum \(4^n\).

(c) Let \(I_n=\int_0^1x^n(1-x)^n\,dx\). By the Beta integral, \(I_n=\frac{(n!)^2}{(2n+1)!}=\frac1{(2n+1)\binom{2n}n}\). On the other hand \(x^n(1-x)^n=\sum_kc_kx^k\) has integer coefficients and \(k\le2n\), so \(I_n=\sum_kc_k/(k+1)\) times \(d_{2n+1}\) is an integer; it is positive, so \(d_{2n+1}I_n\) is a positive integer, which is the divisibility. From \(x(1-x)\le\tfrac14\) we get \(I_n\le4^{-n}\), so \(d_{2n+1}\ge1/I_n\ge4^n\).

(d) \(H_n\) is the Gram matrix of \(1,x,\dots,x^{n-1}\) in \(L^2(0,1)\), so it is positive definite and \(\det H_n>0\). Let \(d=d_{2n-1}\); the entries \(d/(i+j+1)\) of \(dH_n\) are integers, so \(d^n\det H_n\) is a positive integer, at least 1, and taking logarithms gives \(n\,\psi(2n-1)\ge\log(1/\det H_n)\). The determinant is computed by Cauchy's formula
\[
\det\Bigl(\frac1{a_i+b_j}\Bigr)=\frac{\prod_{i<j}(a_j-a_i)(b_j-b_i)}{\prod_{i,j}(a_i+b_j)} ;
\]
as rational functions of \(a,b\) both sides have the same denominator, the numerators vanish when \(a_i=a_j\) or \(b_i=b_j\), and comparing degrees and leading coefficients finishes the proof. With \(a_i=i\), \(b_j=j+1\) this gives \(\det H_n=c_n^4/c_{2n}\), \(c_n=\prod_{k<n}k!\), and so
\[
\frac{\det H_{n+1}}{\det H_n}=\frac{(n!)^4}{(2n)!\,(2n+1)!}=\frac1{(2n+1)\binom{2n}n^2},
\]
which is the product formula. Using \(\binom{2k}k\ge4^k/(2\sqrt k)\) for \(k\ge1\) (by induction on \(k\): the ratio of consecutive terms \(\tfrac{2(2k+1)}{k+1}\) is at least \(2\sqrt{k/(k+1)}\cdot2\), that is \((2k+1)^2\ge4k(k+1)\)), the logarithm of the \(k\)-th factor is at least \(4k\log2+\log\tfrac{2k+1}{4k}\ge(4k-1)\log2\), and summing over \(1\le k<n\) gives \((n-1)(2n-1)\log2\). The asymptotic formula comes from Stirling's formula \(\log\binom{2k}k=2k\log2-\tfrac12\log(\pi k)-\tfrac1{8k}+O(k^{-2})\) and \(\log(2k+1)=\log2k+\tfrac1{2k}+O(k^{-2})\): the logarithm of the \(k\)-th factor is \(4k\log2+\log\tfrac2\pi+\tfrac1{4k}+O(k^{-2})\). Summing over \(1\le k<n\), the first two terms give \(2n^2\log2-n\log2\pi+O(1)\), the term \(\tfrac1{4k}\) gives \(\tfrac14\log n+O(1)\), and the rest converges. Numerically, \(\log(1/\det H_n)-(2n^2\log2-n\log2\pi+\tfrac14\log n)\) is about \(0.4385\) at \(n=10,100,500\). For the lower bound \(\psi(2n-1)\ge2n\log2-\log2\pi+O(\tfrac{\log n}n)\) alone, an error \(O(\log n)\) suffices.

## Examples

\(n=3\):
\[
H_3=\begin{pmatrix}1&\tfrac12&\tfrac13\\[2pt]\tfrac12&\tfrac13&\tfrac14\\[2pt]\tfrac13&\tfrac14&\tfrac15\end{pmatrix},\qquad \det H_3=\frac1{2160}=\frac1{1\cdot(3\cdot4)\cdot(5\cdot36)} .
\]
\(d_5=60\), the entries of \(60H_3\) are \(60,30,20;30,20,15;20,15,12\), and its determinant is \(60^3/2160=100\), indeed a positive integer. The inequality says \(3\psi(5)=3\log60\approx12.28\ge\log2160\approx7.68\).

For \(n=5\), in (c) \(I_5=\tfrac1{11\cdot252}=\tfrac1{2772}\), \(d_{11}=27720\), \(d_{11}I_5=10\), and \(d_{11}=27720\ge4^5=1024\). In (d) \(1/\det H_5=266716800000\) and \(d_9^5\det H_5=381024\).

The two sides as \(n\) grows:

| \(n\) | \(N=2n-1\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

\(\log(1/\det H_n)/(nN)\) tends to \(\log2=0.6931\), while \(\psi(N)/N\) tends to 1.

![The logarithm of the Hilbert determinant as the size grows](figures/hilbert-det.svg)

*Figure: \(-\log\det H_n/n^2\) for \(n\le400\), tending to \(\log4\): the lattice of polynomials with integer coefficients, with the norm of \(L^2(0,1)\), has covolume of the order of \(4^{-n^2/2}\). See [the computations](#/computations?at=chebyshev-hilbert).*

## Role in this problem

(a) is an upper bound, (b)–(d) are lower bounds. The route needs upper bounds for sums over primes, because [[windowed-landau-criterion]] needs only a one-sided bound on windows; Chebyshev's upper bound \(\psi(u)\le c_0u\) itself appears as a classical input in [the auxiliary primes and the host fields](#/book/part-host). The importance of (d) lies in its shape: a lattice (integer polynomials with the norm of \(L^2(0,1)\)), an evaluation map whose denominators have a sum over primes as logarithm, and an integer determinant that gives an inequality in one direction. [[bost-slope-inequality]] rereads this proof as a slope inequality, and the maps of lattices in the route generalise it. Raising polynomials to a power does not improve the constant ([[function-field-analogy]]); the whole route can be read as Chebyshev's argument run with a better "integer" ([[stepanov-determinant-idea]]).

## Sources

- Chebyshev 1852; Erdős 1932 (\(\binom{2m+1}m\le4^m\) and the upper bound for \(\theta(x)\)); Legendre 1808.
- The method of Gelfond and Schnirelmann; Nair 1982, *On Chebyshev-type inequalities for primes*, Amer. Math. Monthly 89 (the integral \(\int_0^1x^n(1-x)^n\,dx\)).
- Hilbert 1894 (the determinant of the Hilbert matrix); Cauchy 1841 (Cauchy's determinant); Montgomery 1994, *Ten Lectures on the Interface between Analytic Number Theory and Harmonic Analysis* (the integer Chebyshev problem: this method does not reach the constant 1).
- paper-adriazola-route §3.3 (Proposition 3.4 and Figure 3); paper-rubinstein-zeta §I.2 ((I.5), (I.6)).
- The numbers are computed exactly in Python (the product formula for \(1/\det H_n\) is checked against elimination over the rationals for \(n\le8\)).
