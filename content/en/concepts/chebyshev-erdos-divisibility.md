## Statement

Write \(\psi(x)=\sum_{n\le x}\Lambda(n)\) and \(\theta(x)=\sum_{p\le x}\log p\) ([[chebyshev-functions]]), and \(d_N=\operatorname{lcm}(1,\dots,N)\), so that \(\log d_N=\psi(N)\). The **Hilbert matrix** \(H_n=\bigl(\tfrac1{i+j+1}\bigr)_{0\le i,j<n}\) is the Gram matrix of \(1,x,\dots,x^{n-1}\) for the inner product \(\langle f,g\rangle=\int_0^1f(x)g(x)\,dx\).

**Theorem 1** (Chebyshev's bounds by divisibility).

(a) For every integer \(n\ge1\), the product of the primes in \((n,2n]\) divides \(\binom{2n}n\), and \(\binom{2n}n<4^n\). Hence \(\theta(2n)-\theta(n)<n\log4\). Moreover \(\theta(x)<x\log4\) for every real \(x\ge1\).

(b) For every integer \(n\ge1\), \(d_{2n-1}^{\,n}\det H_n\) is a positive integer, and \(\det H_n\le4^{-(n-1)^2}\). Hence
\[
\psi(2n-1)\ge\frac{(n-1)^2}n\log4 ,
\]
and \(\psi(x)\ge(x-5)\log2\) for every real \(x\ge1\).

Both parts compare a divisibility with a size. In (a) a single integer is divisible by many primes and is not large, which bounds a sum over primes from above. In (b) an integer determinant is at least \(1\) because it is a non-zero integer, and its size is computed from the other side, which bounds the denominators \(d_{2n-1}\), and so a sum over primes, from below. The constants are \(\log4\approx1.386\) and \(\log2\approx0.693\) per unit of length, where the prime number theorem gives \(1\) ([[prime-number-theorem]]).

## Proof

(a) A prime \(p\in(n,2n]\) divides \((2n)!\) and does not divide \((n!)^2\), so it divides \(\binom{2n}n\). The number \(\binom{2n}n\) is one of the positive terms of \(\sum_k\binom{2n}k=4^n\), so \(\binom{2n}n<4^n\), and taking logarithms gives \(\theta(2n)-\theta(n)<n\log4\).

For the bound on \(\theta\) we show \(\theta(N)<N\log4\) for every integer \(N\ge1\) by induction; for real \(x\ge1\) then \(\theta(x)=\theta(\lfloor x\rfloor)<\lfloor x\rfloor\log4\le x\log4\). For \(N=1,2\) the claim is clear. For even \(N\ge4\), \(\theta(N)=\theta(N-1)\). For odd \(N=2m+1\ge3\), every prime \(p\in(m+1,2m+1]\) divides \(\binom{2m+1}m=\frac{(2m+1)!}{m!\,(m+1)!}\), and \(\binom{2m+1}m=\binom{2m+1}{m+1}\) are two terms of \(\sum_k\binom{2m+1}k=2^{2m+1}\), so \(\binom{2m+1}m\le4^m\). Hence
\[
\theta(2m+1)\le\theta(m+1)+\log\binom{2m+1}m<(m+1)\log4+m\log4=(2m+1)\log4 .
\]

(b) *Integrality.* Put \(d=d_{2n-1}\). The entries \(d/(i+j+1)\) of \(dH_n\) are integers, because \(1\le i+j+1\le2n-1\). So \(\det(dH_n)=d^n\det H_n\) is an integer. It is positive, because \(H_n\) is the Gram matrix of linearly independent functions. Hence \(d^n\det H_n\ge1\).

*Size.* Let \(e_k\) be the component of \(x^k\) orthogonal to the polynomials of degree less than \(k\). Gram–Schmidt orthogonalisation replaces \(1,x,\dots,x^{n-1}\) by \(e_0,\dots,e_{n-1}\) through a unitriangular matrix, which does not change the Gram determinant; so
\[
\det H_n=\prod_{k=0}^{n-1}\|e_k\|^2 ,\qquad \|e_k\|^2=\min\Bigl\{\int_0^1P^2:\ P\ \text{monic of degree }k\Bigr\}.
\]
The Chebyshev polynomial \(T_k\) satisfies \(T_k(\cos t)=\cos kt\), so \(|T_k|\le1\) on \([-1,1]\), and the recursion \(T_{k+1}=2yT_k-T_{k-1}\), \(T_0=1\), \(T_1=y\), shows that \(T_k\) has leading coefficient \(2^{k-1}\) for \(k\ge1\). Hence \(P_k(x)=2^{1-2k}T_k(2x-1)\) is monic of degree \(k\), with \(|P_k|\le2^{1-2k}\) on \([0,1]\), and \(\|e_k\|^2\le4^{1-2k}\) for \(k\ge1\), while \(\|e_0\|^2=1\). Therefore
\[
\det H_n\le\prod_{k=1}^{n-1}4^{1-2k}=4^{(n-1)-n(n-1)}=4^{-(n-1)^2}.
\]

*Comparison.* Taking logarithms in \(d^n\det H_n\ge1\) gives \(n\,\psi(2n-1)\ge-\log\det H_n\ge(n-1)^2\log4\). For real \(x\ge1\), let \(2n-1\) be the largest odd integer at most \(x\); then \(2n-1\ge x-2\), and since \((n-1)^2/n\ge n-2\),
\[
\psi(x)\ge\psi(2n-1)\ge(n-2)\log4=(2n-1-3)\log2\ge(x-5)\log2 .\qquad\blacksquare
\]

*The exact determinant.* Cauchy's determinant formula \(\det\bigl(\frac1{a_i+b_j}\bigr)=\prod_{i<j}(a_j-a_i)(b_j-b_i)\big/\prod_{i,j}(a_i+b_j)\) gives Hilbert's evaluation
\[
\frac1{\det H_n}=\prod_{k=0}^{n-1}(2k+1)\binom{2k}k^2 ,
\]
and Stirling's formula then gives \(\log(1/\det H_n)=2n^2\log2-n\log2\pi+\tfrac14\log n+O(1)\). So (b) can be sharpened to \(\psi(2n-1)\ge2n\log2-\log2\pi+O\bigl(\tfrac{\log n}n\bigr)\). Neither formula is proved on this page; the bound of (b) uses only the Chebyshev polynomials.

## The loss from the floors

**Proposition 2**. For every integer \(n\ge1\),
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor,\qquad \log\binom{2n}n=\sum_{r\le2n}\Lambda(r)\,u\Bigl(\frac nr\Bigr),\quad u(t)=\lfloor2t\rfloor-2\lfloor t\rfloor\in\{0,1\}.
\]
The loss \(L(n)=\sum_{r\le n}\Lambda(r)\{n/r\}\) caused by the floors in the first identity satisfies \(0\le L(n)\le\psi(n)\), and, by the prime number theorem, \(L(n)=(1-\gamma+o(1))\,n\).

*Proof.* Legendre's formula \(v_p(n!)=\sum_{i\ge1}\lfloor n/p^i\rfloor\) is the first identity, since \(\Lambda(p^i)=\log p\); the second follows by subtraction, and \(u(t)\) is \(1\) if the fractional part of \(t\) is at least \(\tfrac12\) and \(0\) otherwise. The bounds for \(L(n)\) hold because \(0\le\{n/r\}<1\). Finally \(L(n)=n\sum_{r\le n}\Lambda(r)/r-\log n!\); the prime number theorem in the form \(\sum_{r\le n}\Lambda(r)/r=\log n-\gamma+o(1)\) and Stirling's formula \(\log n!=n\log n-n+O(\log n)\) give \(L(n)=(1-\gamma)n+o(n)\). \(\blacksquare\)

In Theorem 1 (a) every prime power \(r\le2n\) carries the weight \(u(n/r)\), which is \(0\) or \(1\): the weight is \(1\) on all of \((n,2n]\) and jumps between \(0\) and \(1\) below \(n\). The size of \(\binom{2n}n\), \(n\log4-O(\log n)\), therefore bounds \(\psi(2n)-\psi(n)\) from above and \(\psi(2n)\) from below; from this size alone, nothing finer seems to follow.

Proposition 2 shows the source of the loss. For a fixed finite combination \(\sum_kc_k\log\bigl((a_kn)!\bigr)\) (\(a_k\) positive integers, \(c_k\) integers) whose size is estimated by Stirling's formula alone, the floor terms \(L(a_kn)\) in it are known only to lie in \([0,\psi(a_kn)]\). This uncertainty is of the order of the \(\psi\) being estimated, so each such combination gives constants different from \(1\). This is a heuristic, not a consequence of Proposition 2: all the \(\log n!\) together determine \(\Lambda\) exactly, since \(\log n!-\log(n-1)!=\log n=\sum_{r\mid n}\Lambda(r)\), and Möbius inversion gives \(\Lambda\). Such combinations can also push the constants arbitrarily close to \(1\): for every \(\varepsilon>0\) there is a combination giving \((1-\varepsilon)x\le\psi(x)\le(1+\varepsilon)x\) (\(x\) large), but the known proof uses the prime number theorem.

The proof of the one-sided bound avoids this loss in two ways. Its divisibility is measured by *ramps* \((y/\nu-\kappa)_+\), which are piecewise linear functions of the order \(y\), with no floor in them ([[total-remainder]]). The exponent asked of each prime \(\ell\) is rounded once, to an integer \(g_\ell\), and the total loss from rounding is at most \(\sum\log\ell\) over the non-split primes \(\ell<x_1\) and the level \(N\), which is at most \(b\), while the errors of the argument are measured in the unit \(fa\log^3b\) with \(a=xb\); so the rounding costs less than a fraction \(1/x\) of that unit ([[gain-normalisation]]). The other obstacle, that one integer is never made of the right primes to within a small error, is the subject of [[gram-determinant-squeeze]].

## Examples

\(n=10\) in (a): \(\binom{20}{10}=184756=2^2\cdot11\cdot13\cdot17\cdot19\). The four primes of \((10,20]\) divide it, and \(\theta(20)-\theta(10)=\log46189=10.74<10\log4=13.86\). In Proposition 2 the prime powers in \((10,20]\), namely \(11,13,16,17,19\), have weight \(1\); below \(10\) only \(r=4\) has \(\{10/r\}\ge\tfrac12\). The two powers of \(2\) give the factor \(2^2\).

\(n=3\) in (b):
\[
H_3=\begin{pmatrix}1&\tfrac12&\tfrac13\\[2pt]\tfrac12&\tfrac13&\tfrac14\\[2pt]\tfrac13&\tfrac14&\tfrac15\end{pmatrix},\qquad \det H_3=\frac1{2160}=\frac1{1\cdot(3\cdot2^2)\cdot(5\cdot6^2)} .
\]
Here \(d_5=60\), the matrix \(60H_3\) has entries \(60,30,20;\ 30,20,15;\ 20,15,12\), and its determinant is \(60^3/2160=100\), a positive integer. The size bound gives \(\det H_3\le4^{-4}=\tfrac1{256}\). For \(n=5\), \(1/\det H_5=266716800000\), \(d_9=2520\) and \(d_9^5\det H_5=381024\).

The two sides as \(n\) grows, with \(N=2n-1\):

| \(n\) | \(N\) | \(\psi(N)/N\) | \(\log(1/\det H_n)/(nN)\) |
|---|---|---|---|
| \(10\) | \(19\) | \(1.014\) | \(0.638\) |
| \(100\) | \(199\) | \(1.036\) | \(0.6875\) |
| \(500\) | \(999\) | \(0.998\) | \(0.6920\) |

The last column tends to \(\log2=0.6931\), and \(\psi(N)/N\) tends to \(1\): the determinant gives the right order of magnitude and the wrong constant.

![The logarithm of the Hilbert determinant as the size grows](figures/hilbert-det.svg)

*Figure: \(-\log\det H_n/n^2\) for \(n\le400\), tending to \(\log4\). See [the computations](#/computations?at=chebyshev-hilbert).*

## Role in this problem

Part (a) has the direction that the one-sided criterion needs: an upper bound for a sum over primes, obtained from forced divisibility and a bound for the size ([[one-sided-criterion]]). The proof of the one-sided bound runs this comparison with the divisibility of theta lifts at the non-split primes below \(x_1\) in place of \(\binom{2n}n\) ([[main-inequality]]). Part (b) has the shape of its lower bound: a Gram determinant of vectors with integral coordinates and an integral inner product is a non-zero integer, so at least \(1\); in the language of [[gram-determinant-squeeze]] it is Theorem 1 (b) there with \(F=\mathbb Q\), the coordinate vectors of \(\mathbb Q^n\) and the integral matrix \(G=d_{2n-1}H_n\).

## Sources

- P. L. Chebyshev, *Mémoire sur les nombres premiers*, J. Math. Pures Appl. 17 (1852); P. Erdős, *Beweis eines Satzes von Tschebyschef*, Acta Sci. Math. (Szeged) 5 (1932) (the bound \(\binom{2m+1}m\le4^m\) and the induction for \(\theta\)); A.-M. Legendre, *Essai sur la théorie des nombres*, 2nd ed. (1808) (the exponent of \(p\) in \(n!\)).
- H. G. Diamond and P. Erdős, *On sharp elementary prime number estimates*, L'Enseignement Math. 26 (1980) (combinations of Chebyshev type give the constants \(1\pm\varepsilon\), but the proof uses the prime number theorem).
- D. Hilbert, *Ein Beitrag zur Theorie des Legendre'schen Polynoms*, Acta Math. 18 (1894) (the determinant of the Hilbert matrix); A.-L. Cauchy, *Mémoire sur les fonctions alternées et sur les sommes alternées*, Exercices d'analyse et de physique mathématique 2 (1841) (Cauchy's determinant); M. Nair, *On Chebyshev-type inequalities for primes*, Amer. Math. Monthly 89 (1982), and I. E. Pritsker, *The Gelfond–Schnirelman method in prime number theory*, Canad. J. Math. 57 (2005) (the same lower bound from \(\int_0^1x^n(1-x)^n\,dx\) and its refinements); H. L. Montgomery, *Ten Lectures on the Interface between Analytic Number Theory and Harmonic Analysis*, CBMS Regional Conference Series in Math. 84 (1994) (the integer Chebyshev problem).
- M. O. Rubinstein, *An outline of the shortened proof of the Riemann Hypothesis*, Hexagon 2611.01258v2, section “Chebyshev's principle” (the binomial coefficient, the floors, and the ramps that replace them).
- Lean, for the last paragraph before the examples: `New.Data.localPrimeSum` (the ramps), `New.Data.gainExponent` (\(g_\ell=\lfloor\mathrm{gain}_\ell-\mathrm{err}_\ell\rfloor\)), `New.Data.sum_log_smallNonsplitPrimes_union_le` (the loss from rounding is at most \(b\)) and `New.Data.log_invGainFactor_le`, compared at commit `72fead10`.
- The numbers in the examples are exact; the table and the figure come from [the computations](#/computations?at=chebyshev-hilbert).
