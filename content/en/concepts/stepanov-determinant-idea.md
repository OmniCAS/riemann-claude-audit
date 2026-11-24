## Content

A non-zero integer has absolute value at least \(1\). Together with divisibility, this trivial remark gives an upper bound for a sum over primes: if a non-zero integer \(\Delta\) is divisible by \(p^{e_p}\) for every prime \(p\) in a set \(S\), then \(\prod_{p\in S}p^{e_p}\) divides \(\Delta\), and so
\[
\sum_{p\in S}e_p\log p\le\log|\Delta| .
\]
Divisibility is a statement about each prime separately, size is a statement about real numbers; the inequality connects the two, and it always bounds the primes from above, which is the direction the previous section needs ([[divisibility-versus-size]]). Often \(\Delta\) is the determinant of an integer matrix, and "non-zero" comes from the invertibility of the matrix. This is the arithmetic version of "the number of zeros does not exceed the number of poles" over a finite field, except that each prime is counted once: multiplicity one.

Chebyshev took \(\Delta=\binom{2n}n\): every prime in \((n,2n]\) divides \((2n)!\) and not \((n!)^2\), and \(\binom{2n}n\le4^n\), so \(\sum_{n<p\le2n}\log p\le2n\log2\) ([[chebyshev-erdos-divisibility]]). For \(\Delta=n!\) both sides of the inequality can be computed exactly. By Legendre's formula the exponent of \(p\) in \(n!\) is \(\sum_{i\ge1}\lfloor n/p^i\rfloor\), so
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor .
\]
Without the floors the right side would be \(n\sum_{r\le n}\Lambda(r)/r=\sum_{r\le n}\Lambda(r)(n/r-1)+\psi(n)\), which is \(G(n)+\psi(n)\) up to the main terms. The floors cost \(\sum_{r\le n}\Lambda(r)\{n/r\}\). By Stirling's formula \(\log n!=n\log n-n+O(\log n)\) and by \(\sum_{r\le n}\Lambda(r)/r=\log n-\gamma+o(1)\), a consequence of the prime number theorem, this cost is \((1-\gamma+o(1))\,n\): as large as \(\psi(n)\) itself, so that all information about \(\psi(n)-n\) drowns in the fractional parts. This is why Chebyshev's method gives \(c_1n\le\psi(n)\le c_2n\) and no more.

To get past this obstacle, a better "integer" \(\Delta\) should satisfy three conditions:

(W1) the exponent of \(p^h\) in \(\Delta\) is a smooth function of \(p^h\), such as the ramp \((x/p^h-1)_+\), with no floors, or with a negligible cost of rounding;

(W2) \(\log|\Delta|\) is known with an error smaller than its linear term by a factor of about \(x^{-1/2}\), where \(x\) is the scale at which the primes are tested;

(W3) the primes that occur are all primes, or a set of primes that can be related to all primes.

The object the route claims to construct satisfies all three, but it is not an integer: it is a family of linear maps between lattices. The next section treats (W1): complex-multiplication curves give smooth exponents of divisibility at inert primes, and summing them over the primes produces exactly \(G\) and its twists, while (W3) comes from averaging over characters ([[invariant-derivation-cm-idea]]). The section after it replaces numbers by lattices; the inequality above becomes Bost's slope inequality, and the precision in the size that (W2) asks for comes from there ([[bost-slope-idea]]). What is still missing is amplification: an argument with multiplicity one gives only constant precision; how multiplicity is won is the subject of [[iterated-lifts-multiplicity-idea]].

## Examples

For \(n=10\): \(\binom{20}{10}=184756=2^2\cdot11\cdot13\cdot17\cdot19\). The product of the primes in \((10,20]\) is \(46189\), and \(\log46189=10.74\) does not exceed \(\log184756=12.13\), which in turn does not exceed \(20\log2=13.86\). By Kummer's rule on carries, \(3\), \(5\) and \(7\) do not divide \(\binom{20}{10}\): adding \(10\) to itself produces no carry in these bases.

The cost of the floors can be computed directly:

| \(n\) | \(\sum_{r\le n}\Lambda(r)\{n/r\}\) | \(\psi(n)-n\) | cost \(/n\) |
|---|---|---|---|
| \(10\) | \(1.84\) | \(-2.17\) | \(0.184\) |
| \(10^2\) | \(34.8\) | \(-5.95\) | \(0.348\) |
| \(10^3\) | \(416.6\) | \(-3.32\) | \(0.417\) |
| \(10^4\) | \(4237.5\) | \(13.40\) | \(0.424\) |
| \(10^5\) | \(42327.0\) | \(51.56\) | \(0.423\) |

The last column tends to \(1-\gamma=0.4228\). For \(n=10\) and \(n=100\) the quantity one wants to see, \(\psi(n)-n\), is of the same order as the cost of the floors (a factor of about six at \(n=100\)); from \(n=10^3\) on it is two to three orders of magnitude smaller.

## Role in this problem

The two pieces of classical mathematics of this section are developed in the chapter [Chebyshev's divisibility argument and integer determinants](#/book/o-chebyshev), and their model over finite fields in the chapter [Stepanov's method over finite fields](#/book/o-stepanov). On the route, "a non-zero integer is at least \(1\)" is replaced by the slope inequality for injective maps between lattices ([slopes of lattices and Bost's slope inequality](#/book/o-slopes)), and the inequalities (A1)–(A7) of the accounting chapter are its form for a family of lattices ([[seven-inequalities]]).

## Sources

- Chebyshev 1852; Legendre 1808 (the exponent of a prime in \(n!\)); Davenport 2000 (Chebyshev's estimates).
- paper-rubinstein-zeta §I.2 (the inequalities (I.6), (I.7) and (W1)–(W3)).
- paper-adriazola-route §3.3 (primes from an integer determinant, Proposition 3.4).
- alpoge-remark, items 1 and 4 of the timeline ("Stepanov determinant"); paper-rubinstein-zeta §I.9 and paper-jaswal-zenodo Table 3 for the correspondence of these items.
- Numerics computed exactly in Python.
