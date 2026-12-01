## Statement

[[dirichlet-theorem-primes-ap|Dirichlet's theorem]] gives no counting asymptotic. Fix a positive integer \(q\) and an integer \(a\) coprime to it. Write \(\pi(x;q,a)\) for the number of primes up to \(x\) congruent to \(a\bmod q\), and put
\[
\psi(x;q,a)=\sum_{\substack{n\le x\\ n\equiv a\bmod q}}\Lambda(n),\qquad
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n),
\]
where \(\Lambda(p^m)=\log p\) for prime powers and vanishes on the other positive integers. The **prime number theorem in arithmetic progressions** states that as \(x\) tends to infinity,
\[
\psi(x;q,a)\sim\frac{x}{\varphi(q)},\qquad
\pi(x;q,a)\sim\frac{\operatorname{Li}(x)}{\varphi(q)},\qquad
\operatorname{Li}(x)=\int_2^x\frac{dt}{\log t}.
\]
Here the modulus is fixed. If [[grh-dirichlet|GRH]] holds for all Dirichlet characters, then uniformly for \(x\ge2\) and \(1\le q\le x\) one has
\[
\psi(x;q,a)=\frac{x}{\varphi(q)}+O\!\left(\sqrt{x}\log^2x\right)
\]
with an absolute implied constant.

## Proof

In the half-plane of absolute convergence, \(-L'(s,\chi)/L(s,\chi)\) has Dirichlet coefficients \(\Lambda(n)\chi(n)\). The linear combination with coefficients \(\overline{\chi(a)}/\varphi(q)\) has coefficients \(\Lambda(n)\) in the specified class and zero elsewhere. The principal function has a simple pole at \(1\), so its negative logarithmic derivative has residue \(1\) there. For non-principal characters the functions are nonzero on the whole line \(\operatorname{Re}s=1\), so their logarithmic derivatives are analytic there. Subtracting \(1/(\varphi(q)(s-1))\) makes the combination locally analytic along that boundary. Since its Dirichlet coefficients are nonnegative, the analytic Tauberian theorem gives the first asymptotic. Prime powers of exponent at least two contribute \(O(\sqrt x\log^2x)\). Removing them and using partial summation gives the second asymptotic.

Under GRH the truncated [[explicit-formula|explicit formula]] gives the uniform error. Each zero term for a primitive function involves \(x^\rho/\rho\), with numerator of modulus \(\sqrt x\). Counting zeros in unit height intervals and summing \(1/|\rho|\) up to a height comparable to \(x\) gives a total of \(O(\sqrt x\log^2(qx))\), with the truncation error within the same bound. Inducing to a larger modulus changes only the powers of primes dividing that modulus, each such prime contributing at most \(\log x\). Finally, the absolute values of the coefficients in the orthogonality formula sum to \(1\), so there is no extra factor of \(\varphi(q)\) in the error.

The square-root assertion for all fixed moduli also has a converse. If every invertible class has error \(O_q(\sqrt x\log^2x)\), multiply by \(\chi(a)\) and sum over \(a\) to get the corresponding twisted error. The Mellin integral
\[
s\int_1^\infty
\bigl(\psi(x,\chi)-\mathbf1_{\chi=\chi_0}x\bigr)x^{-s-1}\,dx
\]
is holomorphic for \(\operatorname{Re}s>\tfrac12\). On the half-plane of absolute convergence it equals the negative logarithmic derivative minus \(\mathbf1_{\chi=\chi_0}s/(s-1)\). Thus the poles arising from zeros are absent in this half-plane. The functional equation brings one back to GRH.

## Examples

Take \(q=4\) and \(x=16\). The class \(1\) contains the primes \(5,13\) and the prime power \(9\). The class \(3\) contains just the primes \(3,7,11\). Thus
\[
\psi(16;4,1)=\log195\approx5.273,\qquad
\psi(16;4,3)=\log231\approx5.442.
\]
The non-principal character has \(\psi(16,\chi)=\log(65/77)\approx-0.169\). This includes the contribution \(\log3\) from the prime power \(9\). The ordinary counts differ by one prime, while the weighted difference is small. The asymptotic main term is \(16/2=8\) in both classes, so at this scale there is still a visible error.

To compare precision across moduli, divide the error by the main term. Even under GRH the uniform absolute error does not guarantee a prime in every invertible class for \(q\le x\). It gives a relative asymptotic directly only when \(x/\varphi(q)\) is sufficiently large compared with \(\sqrt x\log^2x\).

## Role in this problem

As the modulus varies, non-vanishing on the boundary gives no size for the error; the [[zero-free-region-dirichlet|zero-free region]] gives it. The main line uses the theorem with an error term in two places, each time for moduli at which no exceptional zero can arise. For a fixed modulus, in a smoothed form: for every \(B\), \(|R_q(y)|\le(\log y)^{-B}\) for large \(y\), applied to the characters modulo \(q\) and \(qd\); it makes the remainder at the second cut-off \(x_1\) negligible (Theorem 4 of [[one-sided-bound]]). For the moduli \(M_0^k\le W^A\), powers of one fixed multiple \(M_0\) of \(4\): for every window \([U,U+W]\) with \(W\le U\le W^A\) there is a prime \(p\equiv1\pmod{M_0^k}\) with \(\log p\) in it (Theorem 3 of [[existence-of-data]]).

## Sources

Davenport 2000. Montgomery–Vaughan 2007. For Tauberian theorems and truncated explicit formulas, see Iwaniec–Kowalski 2004. Lean, commit `72fead10`: `New.eventually_abs_primeRemainder_le` in `New/Reduction/Zeros/PrimeNumberTheorem.lean`, through `New.eventually_abs_le_inv_pow_of_transform` in `Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`; `New.exists_prime_modEq_one_log_mem` in `Lib/Analytic/Primes.lean`.
