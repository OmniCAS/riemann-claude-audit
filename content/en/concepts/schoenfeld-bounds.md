## Statement

The [[rh-and-prime-error|prime-counting error bounds]] admit explicit constants. If the Riemann Hypothesis holds, then
\[
\begin{aligned}
|\psi(x)-x|&<\frac{\sqrt x\log^2x}{8\pi} &&(x\ge 73.2),\\
|\theta(x)-x|&<\frac{\sqrt x\log^2x}{8\pi} &&(x\ge 599),\\
|\pi(x)-\operatorname{li}(x)|&<\frac{\sqrt x\log x}{8\pi} &&(x\ge 2657).
\end{aligned}
\]
The prime sums are right-continuous at jumps, and \(\operatorname{li}\) has the principal-value normalization. Any one of the three inequalities, if it holds throughout its stated range, implies the Riemann Hypothesis. For the second bound, restoring higher prime powers gives the asymptotic error bound for \(\psi\). For the third, first apply partial summation to \(\pi\).

## Proof

An explicit constant requires simultaneous control of the low zeros, the high zeros, and the truncation error. Integrate \(\psi\) first so that the zero terms in the [[explicit-formula|explicit formula]] acquire a denominator \(\rho(\rho+1)\). The resulting zero sum is absolutely convergent. Put \(F(x)=\int_1^x\psi(t)\,dt\). As \(\psi\) is nondecreasing, backward and forward difference quotients of \(F\) bound \(\psi(x)\) from below and above. The main term gives \(x-h/2\) and \(x+h/2\), respectively, for a step of length \(h\).

Under the Riemann Hypothesis each low zero contributes at most \(\sqrt{x+h}/|\rho|\) to the difference quotient in absolute value. Differentiating \(t^{\rho+1}\) cancels the factor \(\rho+1\). For zeros above \(x/h\), estimate the two endpoints directly and keep both denominator factors. The two-sided sum \(\sum_{|\operatorname{Im}\rho|\le T}|\rho|^{-1}\), counting multiplicities, has leading term \(\log^2 T/(2\pi)\). With \(h\) on a scale close to \(\sqrt x\), the logarithm of the truncation height has leading term \(\tfrac12\log x\), which accounts for the coefficient \(1/(8\pi)\). To obtain the strict inequalities at the stated thresholds, one needs explicit remainders in the zero count, a choice of step, and finite checks below the range of the analytic estimates. The bound for \(\theta\) also requires estimates for higher prime powers, and the bound for \(\pi\) retains the integral from partial summation. The sources give the full estimates.

For the high zeros, the estimate is \(\sum_{|\operatorname{Im}\rho|>T}|\rho(\rho+1)|^{-1}=O((\log T)/T)\). Their contribution to the difference quotient is consequently \(O(x^{3/2}\log T/(hT))\). For \(T=x/h\) this is on the scale \(\sqrt x\log T\). It is lower order in the leading-term calculation. The strict bound also requires its coefficient and the remainder from the low zeros.

## Examples

There are \(25\) primes up to \(100\). The higher prime powers in this range are \(4,8,16,32,64,9,27,81,25,49\). Adding the logarithms of their bases to \(\theta(100)\) gives
\[
\psi(100)=\theta(100)+5\log2+3\log3+\log5+\log7\approx94.0453.
\]
The absolute error is about \(5.9547\) and the bound is about \(8.4382\).

At a jump, the inequality can behave differently on the two sides. Adding logarithms of primes up to \(598\) gives \(\theta(598)\approx556.5859\). As \(x\) approaches \(599\) from below, the absolute error tends to \(42.4141\), whereas the bound tends to \(39.8282\). At \(599\) the jump adds \(\log599\approx6.3953\), reducing the error to about \(36.0189\). See the [computation](#/computations?at=psi-bound) for a larger range of values of \(\psi\).

For the third inequality, sieving up to \(x=10^4\) gives \(1229\) primes. The principal value is \(\operatorname{li}(10^4)\approx1246.1372\), so the absolute error is about \(17.1372\) and the explicit bound is about \(36.6468\). Just below \(2657\), one has \(\pi(x)=383\) and \(\operatorname{li}(2657)\approx399.59682\). The limiting error from the left is \(16.59682\), against a bound of \(16.17168\). Including the prime \(2657\) reduces the error to \(15.59682\). The normalization of \(\operatorname{li}\) matters here. Starting the integral at \(2\) changes the value by about \(1.0452\), enough to affect checks near the threshold.

## Role in this problem

An explicit bound makes the prime error criterion testable at individual points. A single violation in the stated range would disprove the Riemann Hypothesis. The thresholds matter, since at a small integer the size of a jump can exceed the allowed error. A check on a finite interval certifies that interval alone. [the proof route](#/book/part-statement) starts from a [[window-inequality|bound for smoothed prime sums on windows]] and uses the [[windowed-landau-criterion|window criterion]] to exclude zeros. The three inequalities here apply once the Riemann Hypothesis is available as a premise.

## Sources

- Schoenfeld 1976, *Sharper bounds for the Chebyshev functions \(\theta(x)\) and \(\psi(x)\). II*, for the explicit bounds and their thresholds.
- Ingham 1932 and Davenport 2000 for the integrated explicit formula, sums over zeros, and prime counting.
