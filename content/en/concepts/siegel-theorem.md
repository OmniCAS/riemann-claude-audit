## Statement

Uniqueness across moduli excludes two simultaneous real zeros very close to \(1\). A second theorem bounds each candidate. For every \(\varepsilon>0\) there is \(c(\varepsilon)>0\) such that every primitive real non-principal character of conductor \(q\) satisfies
\[
L(1,\chi)\ge c(\varepsilon)q^{-\varepsilon}.
\]
Correspondingly, a real zero in \(0<\beta<1\) satisfies \(1-\beta\ge c'(\varepsilon)q^{-\varepsilon}\). The classical proof gives **ineffective constants**, whose existence it establishes without computing them from \(\varepsilon\). The two bounds can use different constants.

## Proof

The central step uses one putative zero very near \(1\) to bound the values for other characters. Fix such a character \(\chi_1\) and its zero \(\beta_1>\tfrac34\). For a different character \(\chi\) form
\[
F(s)=\zeta(s)L(s,\chi_1)L(s,\chi)L(s,\chi_1\chi).
\]
Its Euler factors give nonnegative coefficients \(a_n\) with \(a_1=1\). Indeed, the negative logarithmic derivative has nonnegative coefficients, so integrating and exponentiating preserves nonnegativity. Write \(\sum_n a_n n^{-\beta_1}e^{-n/X}\) as an integral with integrand \(\Gamma(w)F(w+\beta_1)X^w\), then shift to \(\operatorname{Re}(w+\beta_1)=\tfrac12\). The zero \(F(\beta_1)=0\) cancels the pole of \(\Gamma\) at \(w=0\). The only residue crossed is at \(w=1-\beta_1\).

Take \(X=(Aq_1q)^B\), with \(q_1\) the fixed conductor and \(A,B\) sufficiently large absolute constants. On the new line the conductor dependence is at most polynomial and the gamma factor decays exponentially with height. The new integral can therefore be made smaller than \(e^{-1/X}/2\) in absolute value. The original sum is at least \(e^{-1/X}\), so the residue is bounded below by an absolute positive constant. Substituting the three special values and using \(\Gamma(1-\beta_1)\ll(1-\beta_1)^{-1}\) and \(L(1,\chi_1\chi)\ll\log(2q_1q)\) gives \(L(1,\chi)\gg_{\chi_1}q^{-B(1-\beta_1)}/\log(2q_1q)\).

For a given \(\varepsilon\), if a zero sufficiently close to \(1\) exists, fix one with \(B(1-\beta_1)<\varepsilon/2\) and absorb the fixed character itself into the constant. If no such zero exists, the effective gap on the real line yields the desired lower bound by the logarithmic-derivative estimate. The proof supplies no procedure for deciding between the two cases. Finally, summing by periods gives \(|L'(\sigma,\chi)|\ll\log^2q\) in the classical narrow region. Integrating from \(\beta\) to \(1\) and absorbing the logarithms into a slightly larger exponent gives the zero gap. Zeros outside the narrow region already have a larger gap.

The estimate in the absence of a candidate can also be made explicit in outline. Put \(\sigma_0=1+1/\log q\). Bounding the Euler factors from below using \(\chi(p)\ge-1\) gives
\[
L(\sigma_0,\chi)\ge\frac{\zeta(2\sigma_0)}{\zeta(\sigma_0)}
\gg\frac1{\log q}.
\]
For characters without a real zero near \(1\), the logarithmic derivative is \(O(\log q)\) on \([1,\sigma_0]\), with a constant allowed to depend on the gap in use. Integration along this segment of length \(1/\log q\) changes the lower bound by only a bounded factor and transfers it from \(\sigma_0\) to \(1\).

There is also a weaker effective zero gap. A primitive real non-principal character corresponds to a quadratic field. Its class number is at least one, so the class number formula gives \(L(1,\chi)\gg q^{-1/2}\). The regulator in a real quadratic field has an absolute positive lower bound, and the number of roots of unity in an imaginary quadratic field is absolutely bounded. The constant is therefore effective. With the derivative bound above, this gives \(1-\beta\gg q^{-1/2}(\log q)^{-2}\) in the classical narrow region. Zeros outside it also satisfy this weaker estimate.

## Examples

For the non-principal character modulo \(4\), \(L(1,\chi)=\pi/4\). At \(\varepsilon=\tfrac14\) the ratio in the lower bound is
\[
4^{1/4}L(1,\chi)=\frac{\pi\sqrt2}{4}\approx1.111.
\]
This is the ratio for one modulus. The theorem says these ratios have a positive infimum over all conductors. For the zero gap one can likewise compare scales. If \(q=10^{12}\), the exponents \(\tfrac14\) and \(\tfrac18\) give \(q^{-\varepsilon}=10^{-3}\) and \(10^{-3/2}\approx0.03162\), each still multiplied by a different unknown constant.

Ineffectiveness concerns the constant that is uniform across conductors. For a specified character, non-vanishing and series evaluation with a controlled error give an effective lower bound for the value.

## Role in this problem

This lower bound lets the [[siegel-walfisz|uniform prime number theorem for moduli up to a power of \(\log x\)]] absorb the exceptional term, at the cost of effectiveness. The code does not use it. The book's proof of Theorem 3 of [[existence-of-data]] (primes in logarithmic windows) does use it, through the Siegel–Walfisz theorem; the code instead proves that theorem with Newman's contour method. There the real characters of the moduli \(M_0^k\) all come from the fixed modulus \(M_0^2\), and for them the non-vanishing of the finitely many \(L(s,\chi)\) at \(1\) already gives a zero-free disc about \(s=1\), uniformly in \(k\) ([[exceptional-zero-landau-page]]).

## Sources

Siegel 1935. Davenport 2000. Iwaniec–Kowalski 2004. The textbooks give a full proof of the lower bound for special values. Lean, commit `72fead10`: `New.eventually_norm_logDeriv_entireL_le_near_one` in `Lib/Analytic/Primes.lean` (the argument the code uses instead of Siegel's theorem); `New.exists_prime_modEq_one_log_mem` in the same file (Theorem 3 of [[existence-of-data]], by Newman's method).
