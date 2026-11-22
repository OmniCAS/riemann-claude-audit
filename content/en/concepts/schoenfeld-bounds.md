## Statement

**Theorem (Schoenfeld 1976, conditional on RH).** If RH holds, then
\[
|\psi(x)-x|<\frac1{8\pi}\sqrt x\log^2x\quad(x\ge73.2),\qquad
|\theta(x)-x|<\frac1{8\pi}\sqrt x\log^2x\quad(x\ge599),
\]
\[
|\pi(x)-\operatorname{li}(x)|<\frac1{8\pi}\sqrt x\log x\quad(x\ge2657).
\]
Here \(\psi,\theta\) are Chebyshev's functions ([[chebyshev-functions]]) and \(\operatorname{li}(x)=\int_0^x dt/\log t\) (principal value).

**Conversely.** Each of the three implies RH: it implies \(\psi(x)=x+O(x^{1/2+\varepsilon})\) (the third through partial summation), and (2) of [[rh-and-prime-error]] gives RH. So each is an equivalent form of RH, written with elementary objects only and with an explicit constant.

**Structure of the proof.** With RH, explicit zero counting and the truncated explicit formula, the zero sum is estimated in ranges of height, giving the inequality for large \(x\); the finite range below the threshold is computed directly. The constant \(1/(8\pi)\) and the thresholds are explicit, and the proof uses RH only as a hypothesis: any proof of RH yields the same constants.

## Intuition

Under RH, each zero contributes a term of size \(\sqrt x/|\rho|\) to the explicit formula, and the zeros have density about \(\tfrac1{2\pi}\log\tfrac T{2\pi}\); adding them up to a height \(T\approx\sqrt x\) gives the order \(\sqrt x\log^2x\), and \(1/(8\pi)\) is the constant that survives this computation. The threshold for \(\theta\) is larger because \(\theta(x)-x\) carries, compared with \(\psi(x)-x\), an extra offset of about \(-\sqrt x\) (the missing squares of primes), which is relatively large for small \(x\).

The two constants have the same origin. The constant \(2+\gamma-\log4\pi\) for \(G\) is the exact value of \(\sum_\rho1/|\rho|^2\), since after smoothing the zero sum converges absolutely; the zero sum for \(\psi\) converges only conditionally and must be truncated at some height, and the constant \(1/(8\pi)\) comes from the main term of \(\sum_{|\operatorname{Im}\rho|\le T}1/|\rho|\approx\tfrac1{2\pi}\log^2T\), at the price of the extra \(\log^2x\). The reason for the thresholds is also clear: for small \(x\), \(\sqrt x\log^2x/(8\pi)\) is only a few units, while a single jump of \(\psi\) or \(\theta\) is as large as \(\log x\).

## Examples

**\(x=100\).** \(\psi(100)\approx94.045\), so \(|\psi(100)-100|\approx5.955\); the bound is \(\tfrac1{8\pi}\cdot10\cdot\log^2100\approx\tfrac{212.08}{25.133}\approx8.44\). It holds.

**\(x=10^4\).** \(\pi(10^4)=1229\) and \(\operatorname{li}(10^4)\approx1246.14\), a difference of \(-17.14\); the bound is \(\tfrac1{8\pi}\cdot100\cdot\log10^4\approx36.65\).

**Where the thresholds come from** (a direct computation, not a proof). Checking every integer \(x\le2\cdot10^4\) and the right end of every interval between integers:
- the inequality for \(\psi\) fails for the last time just below \(x=59\), so it holds from \(59\) on, and Schoenfeld's \(73.2\) is a conservative threshold;
- the inequality for \(\theta\) fails for the last time just below \(x=599\);
- the inequality for \(\pi\) (\(x\le10^4\)) fails for the last time just below \(x=2657\).

The last two thresholds are sharp, as can be checked by hand: \(\theta(598)\approx556.59\), so as \(x\) tends to \(599\), \(|\theta(x)-x|\to42.41\), more than the bound \(\tfrac1{8\pi}\sqrt{599}\log^2599\approx39.83\); \(599\) is prime, \(\theta\) jumps there by \(\log599\approx6.40\), the difference drops to \(36.02\), and in the computed range it does not exceed the bound again. Likewise \(\pi(2656)=383\) and \(\operatorname{li}(2657)\approx399.60\), a difference of \(16.60\), more than the bound \(16.17\); \(2657\) is prime, \(\pi\) jumps to \(384\), and the difference drops to \(15.60\). At \(x=10^6\), \(|\psi(x)-x|\approx413\) while the bound is about \(7594\): for large \(x\) the actual error is far inside the bound.

## Role in this problem

- **Not part of the argument.** The route neither proves nor uses these bounds; Part I proves the zero-free region implied by a one-sided upper bound for \(G_\Lambda\) on windows ([[windowed-landau-criterion]]) {{status:paper}}.
- **As a test of the statement.** In the discussion it was pointed out that the explicit constants implied by RH do not depend on how RH is proved, so Schoenfeld's \(1/(8\pi)\) can be taken as it is; it was also suggested to use \(|\psi(x)-x|<\tfrac1{8\pi}\sqrt x\log^2x\) as a test of the final statement: it obviously implies RH, is a well-known consequence of RH, and \(\zeta\) does not appear in it. This is an independent check of the faithfulness of the statement ([[statement-faithfulness]], [[mathlib-riemann-hypothesis]]). We have not looked for such a derivation in the archive {{status:unverified}}.
- **Comparison with the computation.** For the smoothed function \(G\), RH gives \(|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2})\), with a constant of about \(0.0462\) and no logarithmic factor. The computations section computes it up to \(10^7\); the maximum is only \(49\%\) of the bound ([computation](#/computations?at=g-function-bound)).

## Common pitfalls

- **This is a conditional result.** Schoenfeld's bounds assume RH; unconditionally one only knows bounds like \(\psi(x)-x=O\bigl(x\exp(-c(\log x)^{3/5}(\log\log x)^{-1/5})\bigr)\).
- **The threshold cannot be dropped.** For small \(x\) the inequalities really fail (for \(\theta\) before \(599\), for \(\pi\) before \(2657\)), so the statement needs its threshold; a weaker constant (the discussion also mentions the form without \(1/(8\pi)\)) lowers the threshold but cannot remove it: just below \(x=2\), \(\psi(x)=0\) and \(|\psi(x)-x|\approx2\), while \(\sqrt x\log^2x\approx0.68\).
- **Do not confuse it with the bound for \(G\).** The bound for \(\psi\) has \(\log^2x\), the bound for \(G\) does not, because after smoothing the zero sum converges absolutely ([[smoothed-prime-sums]]).

## Sources

- Schoenfeld 1976 (L. Schoenfeld, Sharper bounds for the Chebyshev functions \(\theta(x)\) and \(\psi(x)\). II, Math. Comp. 30): the three bounds and thresholds.
- Ingham 1932 (*The Distribution of Prime Numbers*): deriving the error term under RH.
- zulip-main: the discussion of “the constants implied by RH do not depend on the proof” and of Schoenfeld's bound as a test of the statement.
