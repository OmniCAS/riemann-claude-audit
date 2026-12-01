The proof of the one-sided bound is a comparison of divisibility with size. The first comparison of this kind is Chebyshev's: a binomial coefficient is divisible by many primes and yet not too large, and this bounds a prime sum. This page explains the principle, why one integer gives only constants, and how the proof replaces one integer by the Gram determinant of many vectors: bounded from above by the sizes of the vectors and from below by their integrality.

## Two pieces of information about one integer

If a non-zero integer \(v\) is divisible by an integer \(Q\ge1\), then \(\log Q\le\log|v|\). This one sentence uses two pieces of information about \(v\): its divisibility at each prime, and its size in the real numbers.

**Theorem (Chebyshev).** (a) The product of the primes in \((n,2n]\) divides \(\binom{2n}n\), and \(\binom{2n}n<4^n\), so \(\theta(2n)-\theta(n)<n\log4\). (b) For the Hilbert matrix \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\), \(d_{2n-1}^{\,n}\det H_n\) is a positive integer and \(\det H_n\le4^{-(n-1)^2}\); hence \(\psi(x)\ge(x-5)\log2\) ([[chebyshev-erdos-divisibility]]) {{status:classical}}.

The direction of (a) is exactly what the one-sided criterion needs: forced divisibility together with an upper bound for the size gives an upper bound for a prime sum. (b) has the shape of the lower bound: a family of vectors with integer coordinates and integral inner products has a Gram determinant that is a non-zero integer, hence at least \(1\).

## The numbers

For \(n=10\), \(\binom{20}{10}=184756=2^2\cdot11\cdot13\cdot17\cdot19\); the four primes of \((10,20]\) divide it, and \(\theta(20)-\theta(10)=\log46189=10.74<10\log4=13.86\). For the Hilbert determinant, with \(N=2n-1\):

| \(n\) | \(N\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

The last column tends to \(\log2=0.6931\), while \(\psi(N)/N\) tends to \(1\): the determinant gives the right order of magnitude and the wrong constant. See [the computations](#/computations?at=chebyshev-hilbert).

## Where it stalls

The loss comes from the floors. Legendre's formula gives \(\log\binom{2n}n=\sum_{r\le2n}\Lambda(r)\,u(n/r)\), where \(u(t)=\lfloor2t\rfloor-2\lfloor t\rfloor\) takes only the values \(0\) and \(1\): it is \(1\) throughout \((n,2n]\) and jumps about below \(n\). A floor is taken at every prime power, and the resulting uncertainty is of the same order as the \(\psi\) to be estimated, so such combinations never give the constant \(1\) {{status:classical}}.

The proof of the one-sided bound avoids this loss in two ways. First, it measures divisibility by *ramps*: at a place \(\tau\), the divisibility of a derivative of order \(y\), summed over the primes with weight \(\log p\), is the prime sum
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda(\nu)\bigl(1-\chi_d(\nu)\bigr)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+ ,
\]
which has no floors ([[total-remainder]]). The exponent asked of each prime \(\ell\) is rounded only once, and the total loss from rounding is at most \(\sum\log\ell\) over the non-split primes (that is, the inert primes and \(d\)) below \(x_1\) and the level \(N\), which is at most \(b\), while the errors of the whole argument are measured in the unit \(fa\log^3b\), \(a=xb\) ([[chebyshev-erdos-divisibility]], “The loss from the floors”) {{status:classical}}. Second, it does not use one integer but many vectors.

## Divisibility against size for a family of vectors

Let \(F\) be a number field on which complex conjugation commutes with every embedding, and \(v_1,\dots,v_n\in F^N\) linearly independent. The family has **covolume at most \(c\)** if the Gram determinant of every conjugate is at most \(e^c\); it has **index at most \(\delta\)** if above every prime \(\ell\) an integral matrix whose determinant has \(\ell\)-adic valuation at most \(\delta_\ell\) makes the family integral, with \(\sum_\ell\delta_\ell\log\ell\le\delta\).

**Theorem (a Gram determinant from both sides).** (a) If every \(v_i\) has squared length at most \(e^\beta\) at every conjugate, the covolume is at most \(n\beta\) (Hadamard). (b) If the covolume is at most \(c\) and the index at most \(\delta\), then \(c+2\delta\ge0\) (the product formula) ([[gram-determinant-squeeze]]) {{status:proof}}.

Together: if the \(v_i/Q\) have index at most \(\delta\), then \(\log Q\le\beta/2+\delta/n\). This is Chebyshev's principle for a family of vectors: short vectors cannot have a large common factor. For \(n=1\) and \(F=\mathbb Q\) it is the sentence at the top of this page.

A single vector is not enough. The derivatives \(A_n=\operatorname{sl}^{(n)}(0)\) of the lemniscate sine are integers, divisible by \(p^{\lfloor np/(p^2-1)\rfloor}\) for every prime \(p\equiv3\pmod4\) ([[gram-determinant-squeeze]], Theorem 7, stated only) {{status:statement}}; granting this, the sentence at the top applied to them gives only \(\sum_{p\le a,\,p\equiv3\,(4)}\log p/p\le\log a+O(1)\), while the truth is \(\tfrac12\log a+O(1)\): \(\log|A_a|\) is about \(a\log a\), only half of it comes from these primes, and the remaining cofactor contributes nothing to the inequality. The proof therefore uses a whole family of vectors in a space of dimension \(D\), and replaces the \(0\) of (b) by the main amount \(D\,h\): this is Theorem C; see [Three theorems: what cancels, and one half](#/ideas-cancellation).

## Sources

- P. L. Chebyshev 1852; P. Erdős 1932; A.-M. Legendre 1808; D. Hilbert 1894 (the determinant of the Hilbert matrix); for detailed sources and proofs see [[chebyshev-erdos-divisibility]].
- Ramps, rounding once, and the total loss from rounding: Lean `New.Data.localPrimeSum`, `New.Data.gainExponent`, `New.Data.sum_log_smallNonsplitPrimes_union_le` (commit `72fead10`); see the section “The loss from the floors” of [[chebyshev-erdos-divisibility]].
- A Gram determinant from both sides: Lean `New.TwistedLattice.covolumeLe_of_normSqAt_le`, `New.TwistedLattice.covolume_add_index_nonneg`, `New.log_product_formula` (commit `72fead10`); Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §7 (Theorem 7.14, p. 28).
- The lemniscate example and “why a single number fails”: Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), sections “Chebyshev's principle” and “Why a single number fails”; proofs on [[gram-determinant-squeeze]].
- Numbers: [the computations](#/computations?at=chebyshev-hilbert).
