Several reconstructions describe this route as Chebyshev's argument run with a far better “integer”. This page gives the classical argument: which primes divide an integer and how large it is, compared with each other, give an upper bound for a sum over primes. It then explains why the argument yields only constant precision, and which conditions a better “integer” has to meet.

## Two pieces of information about one integer

Let \(N=\binom{2n}n\). Every prime \(p\) with \(n<p\le2n\) divides \((2n)!\) but not \((n!)^2\), so it divides \(N\); on the other hand \(N\le(1+1)^{2n}=4^n\). A positive integer divisible by several distinct primes is at least their product, hence
\[
\theta(2n)-\theta(n)=\sum_{n<p\le2n}\log p\le\log\binom{2n}n\le n\log4 ,
\]
where \(\theta(x)=\sum_{p\le x}\log p\). A slight variant of the argument (with \(\binom{2m+1}m\)), repeated by halving, gives \(\theta(x)\le x\log4\approx1.386x\) for every \(x\ge1\) {{status:classical}} ([[chebyshev-erdos-divisibility]]).

The general principle is this: if a non-zero integer \(\Delta\) is divisible by \(p^{e_p}\) for every prime \(p\) in a set \(S\), then
\[
\sum_{p\in S}e_p\log p\le\log|\Delta| .
\]
For a non-zero algebraic integer it is the product formula \(\sum_v\log|\Delta|_v=0\): the more divisible it is at the finite places, the larger it must be at the archimedean places ([[divisibility-versus-size]]) {{status:classical}}. Divisibility is a statement about each prime separately, size is a statement about real numbers, and this inequality is the bridge between them. It always points the same way: it bounds primes from above, which is exactly the direction the one-sided criterion of [the first page](#/ideas-primes-zeros) needs. It is also the version over the integers of “as many zeros as poles” in Stepanov's method.

## The numbers

| \(n\) | \(\theta(2n)-\theta(n)\) | \(\log\binom{2n}n\) | \(n\log4\) | \((\theta(2n)-\theta(n))/n\) |
|---|---|---|---|---|
| 10 | 10.74 | 12.13 | 13.86 | 1.0740 |
| 100 | 104.84 | 135.75 | 138.63 | 1.0484 |
| 1000 | 983.59 | 1382.27 | 1386.29 | 0.9836 |
| \(10^4\) | 9909.32 | 13857.77 | 13862.94 | 0.9909 |
| \(10^5\) | 99833.58 | 138623.11 | 138629.44 | 0.9983 |
| \(10^6\) | 1000103.55 | 1386286.88 | 1386294.36 | 1.0001 |

The inequality holds everywhere but always loses a constant factor: by the prime number theorem the left side is about \(n\), while the bound is \(1.386n\); RH says that the error is \(O(\sqrt n\log^2n)\). The side of the size loses almost nothing: \(\log\binom{2n}n\) and \(n\log4\) differ only by \(O(\log n)\). The whole loss is on the side of divisibility: \(N\) is also divisible by many primes up to \(n\), whose exponents do not enter the left side. The data are in [the computations](#/computations?at=toy-finite-field).

## Where it stalls

The divisibility of \(N\) is known exactly; the problem is its shape. By Legendre's formula the exponent of \(p\) in \(n!\) is \(\sum_{h\ge1}\lfloor n/p^h\rfloor\), so
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor .
\]
By Stirling's formula the left side equals \(n\log n-n+O(\log n)\). Without the floor, the right side would be \(n\sum_{r\le n}\Lambda(r)/r=S(n)+\psi(n)\), where \(S(n)=\sum_{r\le n}\Lambda(r)(n/r-1)\) is exactly the body of the smoothed prime sum of [the first page](#/ideas-primes-zeros). But the floor is there: writing \(\lfloor n/r\rfloor=n/r-\{n/r\}\), the fractional parts contribute \(\sum_{r\le n}\Lambda(r)\{n/r\}\), which is of size \(n\), as large as the term \(-n\) on the left. All the information about \(\psi(n)-n\) is hidden in these fractional parts, and the identity cannot separate it. This is why Chebyshev's method gives only \(c_1n\le\psi(n)\le c_2n\) {{status:classical}}. Ratios of factorials behave the same way: the contribution \(\lfloor2n/p^h\rfloor-2\lfloor n/p^h\rfloor\) of \(p^h\) to \(\binom{2n}n\) takes only the values 0 and 1; it is a step function, never a smooth one.

The same principle gives lower bounds. The Hilbert matrix \(H_n=\bigl(1/(i+j+1)\bigr)_{0\le i,j<n}\) multiplied by \(\operatorname{lcm}(1,\dots,2n-1)\) is an integer matrix with non-zero determinant, so that determinant is at least 1; the closed form of \(\det H_n\) then gives \(\psi(N)\ge(\log2)N-O(1)\). An integer determinant gives an inequality in one direction, again with a constant worse than the 1 of the prime number theorem; as [the previous page](#/ideas-stepanov) said, raising the auxiliary polynomial to a power does not improve this constant.

![The logarithm of the Hilbert determinant as the order grows](figures/hilbert-det.svg)

*Figure: \(-\log\det H_n/n^2\) for \(n\le400\), tending to \(\log4\). \(1/\det H_n\) is an integer: the lattice \(\mathbb Z[x]_{<n}\) of integer polynomials has a tiny covolume in \(L^2[0,1]\), and integrality and size meet head on. See [the computations](#/computations?at=chebyshev-hilbert).*

## What a better “integer” has to satisfy

By the analysis above, a non-zero “integer” \(\Delta\) that makes the comparison precise to \(\sqrt x\) must meet at least three conditions:

1. the exponent of \(p^h\) in \(\Delta\) is a smooth function of \(p^h\), such as the ramp \((x/p^h-1)_+\), with no floor function, or with rounding whose effect is negligible;
2. \(\log|\Delta|\) is known with an error much smaller than its linear term, smaller by a factor of about \(x^{-1/2}\);
3. the primes that occur are all primes, or a set of primes that can be related to all primes.

No single integer meets all three. The route's claimed answer is this: derivatives of functions on an elliptic curve with complex multiplication are divisible at the inert primes \(p\) to the smooth exponent \(a/p+a/p^3+\cdots\); subtracting a weight \(w\) turns each term \(a/p^h\) into \((a/p^h-w)_+=w(x/p^h-1)_+\) with \(x=a/w\), exactly the ramp that \(G\) uses; and to control the size down to the linear term, the single number has to be replaced by maps between lattices built from theta series {{status:reconstruction}}. One reconstruction gives a toy model: divisibility \(D(a)=\sum_{n\le a}\Lambda(n)(1-\chi(n))(a/n-1)\) and size \(M(a)=a\bigl(\log a-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)\), both with main term \(a\log a\), and exactly
\[
D(a)-M(a)=G(a)-G_\chi(a).
\]
So “divisibility at most size” is here a one-sided bound for \(G-G_\chi\), and as soon as the twisted sum \(G_\chi\) is small it gives an upper bound for \(G\) {{status:reconstruction}}. These constructions are the subject of the page [New “integers”](#/ideas-cm-integers); the classical part is in the chapter [Chebyshev's divisibility argument and integer determinants](#/book/o-chebyshev), and the counterparts in the route are [[inert-prime-identity]] and [[balance-identity]].

## Sources

- Chebyshev 1852; P. Erdős 1932 (the form with the middle binomial coefficient); Legendre 1808 (the exponent of a prime in \(n!\)); the proof of \(\theta(x)<x\log4\) in Hardy–Wright (*An Introduction to the Theory of Numbers*).
- The form of the argument, why the floor function stops the method at constants, the three conditions on a better “integer”, and the description as Chebyshev's argument run with a far better integer: [the zeta-case guide](#/paper/paper-rubinstein-zeta) §I.0, §I.2 (inequalities (I.5)–(I.7) and conditions (W1)–(W3)), §I.3.
- The toy model \(D(a)\), \(M(a)\) and the identity \(D(a)-M(a)=G(a)-G_\chi(a)\): [the code-map guide](#/paper/paper-jaswal-zenodo) §1 (M. Jaswal), which calls it Chebyshev's argument with a period in place of a ratio of factorials.
- The lower bound from the Hilbert determinant and the check with Selberg integrals: main-line paper ([paper-adriazola-route](#/paper/paper-adriazola-route)) §3.3, Proposition 3.4, and §4.2, Proposition 4.3.
- The product formula as the core: [the architecture guide](#/paper/paper-naskrecki-guide) §4; [the long exposition](#/paper/paper-kramer-unpacking) §5.7; [the attribution note](#/paper/paper-zhang-ihes) §1.3.
- Numbers: our toy computation `scripts/computations/toy_finite_field.py`, part 4; the Hilbert determinant: `scripts/computations/chebyshev_hilbert.py`.
