## Statement

The exceptional zero gap can absorb the additional term in the prime number theorem provided the modulus grows slowly enough. Given \(A>0\), there is \(c_A>0\) such that uniformly for \(x\ge3\), \(1\le q\le(\log x)^A\), and \(\gcd(a,q)=1\),
\[
\psi(x;q,a)=\frac{x}{\varphi(q)}
+O_A\!\left(xe^{-c_A\sqrt{\log x}}\right).
\]
For \(\pi(x;q,a)\), the main term is \(\operatorname{Li}(x)/\varphi(q)\) and the error has the same form, with \(c_A\) reduced if necessary. In particular, either error is \(O_{A,B}(x/(\log x)^B)\) for any \(B>0\). Uniformity means the constants are independent of the chosen modulus and class. The constants in the general theorem are ineffective.

## Proof

Use the truncated explicit formula at height \(T=\exp(\sqrt{\log x})\). For the permitted moduli, \(\log(q(T+2))\ll_A\sqrt{\log x}\). Apart from a possible exception, the zeros up to this height therefore have real part at most \(1-c/\sqrt{\log x}\), for some \(c>0\) depending on \(A\). For zeros near the left edge at low height one can use reflection to control the denominator, or combine the terms coming from near the origin before estimating. Local zero counts give logarithmic powers that can be absorbed by decreasing the constant in the exponential. The truncation error has the required exponential decay as well. This gives an effective estimate with the exceptional term \(-\overline{\chi_E(a)}x^{\beta_E}/(\beta_E\varphi(q))\) temporarily retained. Here the character is induced to modulus \(q\) and its conductor is at most \(q\).

Apply the [[siegel-theorem|real zero gap]] with \(\varepsilon=1/(4A)\). Then \(1-\beta_E\gg_A(\log x)^{-1/4}\), hence
\[
x^{\beta_E}=x\exp(-(1-\beta_E)\log x)
\le x\exp(-c'_A(\log x)^{3/4}).
\]
Since \(\beta_E>\tfrac12\), the denominator causes no difficulty. The term can therefore be absorbed at the cost of effectiveness. To pass to ordinary prime counts, remove the higher prime powers and use partial summation. For integration variables below \(\sqrt x\) a trivial estimate suffices. Above \(\sqrt x\) one can apply the weighted theorem with a slightly larger modulus exponent, since \(q\le(\log x)^A\le(2\log t)^A\). This gives the version for \(\pi\).

Dividing the error by the main term introduces a factor \(\varphi(q)\). Since \(\varphi(q)\le q\le(\log x)^A\), exponential decay still outweighs this factor. The theorem therefore also gives a uniform relative asymptotic in the permitted range. Keeping \(A\) fixed matters. For \(q=x^\theta\) with fixed \(\theta>0\), the exceptional gap estimate used here gives a lower bound of size \(x^{-\theta\varepsilon}\). Multiplying that lower bound by \(\log x\) still gives a quantity tending to zero, so this argument can no longer absorb the exceptional contribution. This is why the prime number theorem at larger moduli retains that term.

## Examples

Take \(A=2\) and \(x=e^{100}\). The modulus limit is \(10^4\). At \(q=10^4\) one has \(\varphi(q)=10^4(1-1/2)(1-1/5)=4000\), so each invertible class has main term \(e^{100}/4000\). The proof takes \(\varepsilon=1/8\), giving \(q^{-\varepsilon}=10^{-1/2}\). In the comparison of \(x^{\beta_E}\) with \(x\), the decay exponent is at least \(c'_A\,100^{3/4}\approx31.62c'_A\). The calculation shows how the bound scales with the logarithm, with the unknown constant still present.

Keep this modulus fixed and raise \(\log x\) from \(100\) to \(200\). The exponent scale in the classical error increases from \(10\) to \(10\sqrt2\). For the same putative exceptional zero, the exponent \((1-\beta_E)\log x\) doubles. The theorem brings these two sources of decay into one bound that also applies uniformly to the other permitted moduli and classes.

## Role in this problem

This gives uniform distribution without [[grh-dirichlet|GRH]] for moduli up to a power of \(\log x\), where the error relative to the main term tends to zero. It is the form in which Theorem 3 of [[existence-of-data]], primes in logarithmic windows, is proved there, with the modulus \(M_0^k\le W^A\le(\log Y)^A\). The Lean proof goes another way: the real characters modulo \(M_0^k\) come from the fixed modulus \(M_0^2\), so the zero-free region gives a disc about \(s=1\) without zeros, uniformly in \(k\), and Newman's contour argument on its boundary yields the prime. The prime number theorem for the remainder \(R_q\) in Theorem 4 of [[one-sided-bound]] is the case of a single fixed modulus.

## Sources

Siegel 1935. Walfisz 1936. Davenport 2000. Montgomery–Vaughan 2007. Lean, commit `72fead10`: `New.exists_prime_modEq_one_log_mem` in `Lib/Analytic/Primes.lean` (the primes in windows, by Newman's method); `New.eventually_abs_primeRemainder_le` in `New/Reduction/Zeros/PrimeNumberTheorem.lean`.
