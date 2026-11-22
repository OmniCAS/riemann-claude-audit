## Statement

**Theorem.** \(\zeta(-2n)=0\) for every integer \(n\ge1\), and these zeros are simple. On \(\operatorname{Re}s<0\), \(\zeta\) has no other zeros. At the remaining non-positive integers \(\zeta\) does not vanish: \(\zeta(0)=-\tfrac12\) and \(\zeta(1-2n)=-\dfrac{B_{2n}}{2n}\neq0\) for \(n\ge1\). The points \(-2,-4,-6,\dots\) are called the **trivial zeros**.

**Proof.** Use the [[completed-zeta|completed zeta function]] \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\), so that \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) for \(s\neq0\).

- At \(s=-2n\) with \(n\ge1\): \(\Lambda(-2n)=\Lambda(1+2n)=\Gamma_{\mathbb R}(1+2n)\zeta(1+2n)\) is finite and non-zero (real part \(1+2n>1\), [[euler-product|Euler product]]), while \(\Gamma_{\mathbb R}\) has a simple pole at \(-2n\); so \(\zeta\) has a simple zero at \(-2n\).
- On \(\operatorname{Re}s<0\) with \(s\neq-2n\): \(\Gamma_{\mathbb R}(s)\) is finite, and \(\Lambda(s)=\Lambda(1-s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\neq0\) (real part of \(1-s\) greater than 1), so \(\zeta(s)\neq0\).

**In terms of Bernoulli numbers.** \(\zeta(-k)=(-1)^k\dfrac{B_{k+1}}{k+1}\) for \(k\ge0\), with \(B_1=-\tfrac12\). Since \(B_3=B_5=\dots=0\), even \(k\ge2\) give zeros, and odd \(k\) give \(-B_{k+1}/(k+1)\neq0\) ([[bernoulli-numbers]]).

**How Mathlib writes it.** `riemannZeta_neg_two_mul_nat_add_one (n : ℕ) : riemannZeta (-2 * (n + 1)) = 0`. The natural number \(n\) starts at 0, so \(-2(n+1)\) runs through \(-2,-4,\dots\); the condition `¬∃ n : ℕ, s = -2 * (n + 1)` in the final statement (S1) uses the same form ([[mathlib-riemann-hypothesis]]).

## Intuition

The trivial zeros come from the archimedean factor: \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) has poles at \(-2n\) while \(\Lambda\) is finite there, so \(\zeta=\Lambda/\Gamma_{\mathbb R}\) must vanish. Put differently: \(1/\Gamma_{\mathbb R}\) is entire with zeros at \(0,-2,-4,\dots\); \(\zeta=\Lambda\cdot(1/\Gamma_{\mathbb R})\) inherits the zeros \(-2,-4,\dots\), while at 0 the pole of \(\Lambda\) exactly cancels the zero of \(1/\Gamma_{\mathbb R}\). They have nothing to do with primes, and their positions are fixed entirely by the Gamma function; hence "trivial". For an odd Dirichlet character the Gamma factor becomes \(\Gamma_{\mathbb R}(s+1)\), with poles at \(-1,-3,\dots\), and the trivial zeros move to the negative odd integers: the value of the character at \(-1\) determines the archimedean factor, and the archimedean factor determines where the trivial zeros are.

Their contribution to prime sums is also negligible. The explicit formula for \(\psi\) is
\[
\psi(x)=x-\sum_\rho\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr)\qquad(x>1\ \text{not a prime power}),
\]
whose last term is exactly the closed form of the sum over the trivial zeros, \(-\sum_{k\ge1}x^{-2k}/(-2k)\). In the explicit formula for the smoothed Chebyshev function, the trivial zero \(-2k\) contributes \(-\dfrac{x^{-2k}}{2k(2k+1)}\), and the total is \(O(x^{-2})\); a nontrivial zero contributes \(x^\rho/(\rho(1-\rho))\), of size about \(x^{\operatorname{Re}\rho}\) ([[explicit-formula]]).

## Examples

**\(\zeta(-2)\) and \(\zeta(-3)\).** \(B_3=0\), so \(\zeta(-2)=(+1)\cdot0/3=0\). \(B_4=-\tfrac1{30}\), so \(\zeta(-3)=(-1)^3B_4/4=\tfrac1{120}\neq0\). The functional equation \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\) at \(s=3\) shows the same: \(\cos(3\pi/2)=0\) and the other factors are finite and non-zero, so \(\zeta(-2)=0\) ([[functional-equation-zeta]]).

**The zeros are simple.** The classical formula \(\zeta'(-2n)=(-1)^n\dfrac{(2n)!}{2(2\pi)^{2n}}\zeta(2n+1)\) gives for \(n=1\)
\[
\zeta'(-2)=-\frac{2}{2\cdot4\pi^2}\,\zeta(3)=-\frac{\zeta(3)}{4\pi^2}\approx-\frac{1.2020569}{39.4784}\approx-0.0304485\neq0 .
\]

**Signs on the negative real axis.** From Bernoulli numbers, \(\zeta(-1)=-\tfrac1{12}\), \(\zeta(-3)=\tfrac1{120}\), \(\zeta(-5)=-B_6/6=-\tfrac1{252}\): \(\zeta\) changes sign between consecutive trivial zeros, as simple zeros require. By the derivative formula above, \(\zeta'(-4)=\tfrac{4!}{2(2\pi)^4}\zeta(5)\approx0.00798>0\), so the signs of the slopes alternate too. Further left, \(|\zeta(1-2n)|=|B_{2n}|/(2n)\) grows factorially (\(\zeta(-11)=\tfrac{691}{32760}\approx0.021\), \(\zeta(-13)=-\tfrac1{12}\)), and the oscillation grows.

**The contribution to the explicit formulas.** In the formula for \(\psi\), the total contribution of the trivial zeros at \(x=10\) is \(-\tfrac12\log(1-10^{-2})\approx0.00503\); in the formula for \(G\), the term for \(k=1\) is \(-\tfrac{x^{-2}}{6}\), which is \(-0.00167\) at \(x=10\), while \(G(10)\approx1.86\) ([[smoothed-chebyshev-functions]]).

**\(s=0\) is not a zero.** \(\zeta(0)=-\tfrac12\): \(\Gamma_{\mathbb R}\) has a pole at 0 too, but so does \(\Lambda\) (residue \(-1\)), and the quotient is \(-\tfrac12\).

## Role in this problem

- **The exclusion in (S1).** Mathlib's `RiemannHypothesis` must exclude the trivial zeros, or it would be false because \(\zeta(-2)=0\). In the endgame `rh_of_right`, a zero \(t=2k+1\) of the cosine factor corresponds to \(s=-2k\): the case \(k>0\) is exactly a trivial zero, excluded by this condition, and the case \(k=0\) is excluded by \(\zeta(0)=-\tfrac12\). This site has checked this deduction with the comparator {{status:certified}} ([[rh-from-right-half-plane]]).
- **The second route.** The archive's `Claim.zeta` uses `Complex.Gammaℝ_eq_zero_iff`: \(\Gamma_{\mathbb R}(s)=0\) gives \(s=-2n\); \(n=0\) contradicts \(s\neq0\), and for \(n=m+1\), \(s=-2(m+1)\) is a trivial zero, contradicting the hypothesis {{status:code-review}}.
- **Trivial zeros of Dirichlet L-functions.** They depend on the parity of the character: even characters vanish at \(-2,-4,\dots\) (non-trivial even primitive characters also at 0), odd characters at \(-1,-3,\dots\) ([[dirichlet-l-function]]). (S3) and (S4) are stated only for \(0<\operatorname{Re}s<1\), so they need not be excluded one by one.

## Common pitfalls

- **\(s=0\) is not excluded, but it is not a zero.** The condition `¬∃ n : ℕ, s = -2 * (n + 1)` does not cover 0; this is harmless, since \(\zeta(0)=-\tfrac12\).
- **"Trivial zeros" do not include the negative odd integers.** \(\zeta(-1)=-\tfrac1{12}\) and \(\zeta(-3)=\tfrac1{120}\) are non-zero.
- **Mathlib's proof uses conventional values, and the conclusion is still true.** Mathlib defines \(\zeta\) pointwise as \(\Lambda(s)/\Gamma_{\mathbb R}(s)\) (for \(s\neq0\)), and `Gammaℝ (-2n) = 0` is a conventional value at a pole; so the proof of `riemannZeta_neg_two_mul_nat_add_one` is just "the denominator is 0, and \(x/0=0\)" (`hurwitzZetaEven_neg_two_mul_nat_add_one`). This value is the true value of \(\zeta\) because Mathlib separately proves that `riemannZeta` is differentiable at every \(s\neq1\): the function is continuous at \(-2n\) and its limit there is 0. The conventional value happens to give the right answer; this does not generalise to "conventional values are always right" (consider \(s=1\)).
- **All trivial zeros are simple.** Their order is fixed by the simple poles of \(\Gamma_{\mathbb R}\).
- **Different remainders in the explicit formulas are not a contradiction.** For \(G\) the trivial zeros give a remainder \(O(x^{-2})\); for a non-trivial even character \(\chi\), \(L(s,\chi)\) also vanishes at \(s=0\), the pole of the Mellin transform of \(G_\chi\) at 0 becomes a double pole, and a term \(\log y\) appears in the remainder. The reconstructions write \(O(x^{-2})\) and \(O(\log y)\) respectively, each correct for its own function; the argument itself uses only the Mellin identity, not the remainder.
- **Trivial zeros have no mirror partners.** The functional equation maps \(-2n\) to \(1+2n\), where \(\zeta\) does not vanish; the trivial zeros have no symmetric partner because they are a feature of \(\Gamma_{\mathbb R}\), not of \(\Lambda\).

## Sources

- Titchmarsh 1986: the trivial zeros and the functional equation.
- Washington 1997 (*Introduction to Cyclotomic Fields*): \(\zeta(1-n)=-B_n/n\).
- Davenport 2000: the explicit formula for \(\psi\) with the term \(-\tfrac12\log(1-x^{-2})\).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta_neg_two_mul_nat_add_one`, `riemannZeta_zero`, `RiemannHypothesis`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (`HurwitzZeta.hurwitzZetaEven`, `HurwitzZeta.hurwitzZetaEven_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean` (`riemannZeta_neg_nat_eq_bernoulli`); `Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` (`Complex.Gammaℝ_eq_zero_iff`).
- repo-community-issue34: the development's statement for primitive characters is equivalent to an independently written GRH statement, the functional equation supplying the case \(\operatorname{Re}s\le0\).
- This repository, `paper/parts/01-analytic/05-chebyshev.tex` (the terms of the trivial zeros in the explicit formula for \(G\)).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.rh_of_right`). Archive: `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean` (`Claim.zeta`).
