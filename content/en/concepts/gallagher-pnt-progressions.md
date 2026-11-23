## Statement

A least-prime bound needs only positive prime weight somewhere in a prescribed range. Obtaining many candidate primes in one progression requires comparing the error with the actual main term. Let \(q\) be a positive multiple of \(8\) and \(\gcd(a,q)=1\). Induce any exceptional character of conductor dividing \(q\) to modulus \(q\) and denote it by \(\chi_E\), with real zero \(\beta_E\). A candidate consists of a real non-principal character and a real zero with \(1-1/(8\log q)<\beta_E<1\). If there are candidates, the estimate below holds with one fixed choice of the pair. Define
\[
M(x;q,a)=\frac{\operatorname{Li}(x)-\chi_E(a)\operatorname{Li}(x^{\beta_E})}{\varphi(q)},
\]
omitting the subtracted term if there is no exception. A relative form of the prime number theorem for large moduli gives effective absolute constants \(C,c>0\) such that uniformly for \(\log x\ge C\log q\log(\log q+2)\),
\[
\pi(x;q,a)=M(x;q,a)
\left(1+O\!\left(e^{-c\log x/\log q}+e^{-c\sqrt{\log x}}\right)\right).
\]
This is a convenient relaxed range. The threshold for the exception and the effective constants are chosen together.

## Proof

The main term of the weighted count comes from residues. The pole gives \(x/\varphi(q)\), and the exceptional zero gives \(-\chi_E(a)x^{\beta_E}/(\beta_E\varphi(q))\). The relative form needs the extra saving from an exception in the estimate for the remaining zeros. Log-free density estimates count zeros across the family of characters, and the sum is split according to distance from \(1\). In the exceptional case, repulsion reduces the weight of those zeros enough to compare their contribution with the reduced main term. Combining conductor and truncation height in the ordinary zero-free region gives the decay scale \(\log x/(\log q+\sqrt{\log x})\), corresponding to the two exponentials in the statement. On removing higher powers and applying partial summation, the exceptional main term involves \(\operatorname{Li}(x^{\beta_E})\), because
\[
\frac{d}{dx}\operatorname{Li}(x^{\beta_E})
=\frac{x^{\beta_E-1}}{\log x}.
\]
The lower end of the partial summation needs separate control, for which the relaxed range leaves room.

For the interval \((X,2X]\), apply the prime number theorem at its endpoints and take the difference. In the difficult case \(\chi_E(a)=1\) the difference of the main terms is exactly
\[
\frac1{\varphi(q)}\int_X^{2X}
\frac{1-\exp(-(1-\beta_E)\log t)}{\log t}\,dt .
\]
The integrand is nonnegative. If \((1-\beta_E)\log X\) is small, the linear approximation to the numerator cancels the denominator, giving about \((1-\beta_E)X/\varphi(q)\). When \((1-\beta_E)\log X\) is large, the numerator is nearly one and the scale is the usual \(X/(\varphi(q)\log X)\). A relative estimate has to work at both scales.

## Examples

Take hypothetical values \(\beta_E=0.9999\) and \(x=e^{1000}\). In the weighted count, the magnitude of the exceptional term relative to the original main term is
\[
\frac{x^{\beta_E-1}}{\beta_E}
=\frac{e^{-0.1}}{0.9999}\approx0.90493.
\]
The class with \(\chi_E(a)=1\) retains about \(0.09507\) times the original main term, whereas the class with \(\chi_E(a)=-1\) has about \(1.90493\) times that term. An error of a tenth of \(x/\varphi(q)\) could swamp the whole reduced main term in the first class. The numbers illustrate why the choice of scale for the error matters.

The example's two main terms sum to \(2x/\varphi(q)\), but their difference is about \(1.81\) times the ordinary single-class term. When summing several classes with character signs, one has to retain the signed correction before determining what cancels. The bias comes from the zero and is independent of the chosen representatives of the classes.

## Role in this problem

The relative estimate incorporates exceptional bias into the main term. The [part on host fields and auxiliary primes](#/book/part-host) of the proof route uses it to [[counting-primes-progression|count candidates subject to combined congruences]] and to track exceptional terms in quadratic character averages. Under [[grh-dirichlet|GRH]] there would be no real zero near \(1\). The unconditional input here allows for one. The chapter began with a conjecture about individual functions and ends with a prime count for varying moduli. Over finite fields, the setting of the next chapter, the corresponding square-root bound is a theorem.

## Sources

Gallagher 1970 (*A large sieve density estimate near \(\sigma=1\)*, Theorem 7). Iwaniec–Kowalski 2004. For the relative form used in the proof route and its partial summation, see paper-adriazola-route §8.1. The version stated here uses the ranges given in the proof route, which differ from those of the original theorem.
