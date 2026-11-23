## Statement

[[zero-density-estimates|Density estimates]] bound the number of zeros on the right. A proportion theorem counts zeros on the critical line itself. Let \(N_0(T)\) count zeros of \(\zeta\) on \(\operatorname{Re}s=1/2\) with \(0<\operatorname{Im}s\le T\), and let \(N(T)\) count all nontrivial zeros in the same height range, both with multiplicity. The known bound is
\[
\liminf_{T\to\infty}\frac{N_0(T)}{N(T)}>\frac5{12}.
\]
In other words, some fixed \(\delta>0\) gives \(N_0(T)\ge(5/12+\delta)N(T)\) for all sufficiently large \(T\). The Riemann Hypothesis would give \(N_0(T)=N(T)\) for every \(T\).

## Proof

The lower bound comes from expressing the count on the line in terms of the argument and zeros of an auxiliary function. The [[functional-equation-zeta|functional equation]] makes \(\zeta\) real on the critical line after multiplication by a suitable phase. Differentiating the functional equation gives an auxiliary combination of \(\zeta\) and its derivatives. With the completion factor included, its real part on the line recovers the completed function there. A simple combination illustrates the idea. Both \(\xi(1/2+it)\) and its derivative with respect to \(t\) are real, so \(\xi'(1/2+it)\) is purely imaginary. For real \(c\), \(\xi(s)+c\xi'(s)\) has the stated real part. The proof tunes the derivatives and their coefficients to make the moment estimates effective. When the argument of the auxiliary function passes a direction with zero real part, it gives a zero on the line. In the argument-principle calculation, zeros of the auxiliary function to the right reduce the resulting lower bound. The problem becomes one of bounding the number of auxiliary zeros in a rectangle.

Next multiply the auxiliary function by a short Dirichlet polynomial called a **mollifier**, with coefficients approximating those of a reciprocal series. A logarithmic integral formula on the rectangle gives an upper bound for the auxiliary zero count. The square mean of the product in turn bounds the average logarithm. Expanding the square gives diagonal terms with matching indices and oscillating off-diagonal terms. A longer mollifier with several coefficient pieces can bring the product closer to a constant on average, and requires sharper estimates for the off-diagonal terms. The mean-value calculation and parameter choices give the bound above \(5/12\).

## Examples

The [[hardy-z-function|real-valued function on the critical line]] \(Z(t)\) takes values approximately
\[
-0.10563,\qquad0.71994,\qquad0.02508,\qquad-0.98392
\]
at \(t=14,15,21,22\), respectively. These values can be computed by summing with a remainder bound for \(\zeta(1/2+it)\) and then applying the phase factor. The first two heights and the last two heights give opposite signs at their endpoints. Hence each of \((14,15)\) and \((21,22)\) contains at least one critical-line zero of odd multiplicity. At a zero of multiplicity \(m\), the first nonzero Taylor term is a constant times \((t-\gamma)^m\), which changes sign precisely when \(m\) is odd. This count may miss paired sign changes or even-multiplicity zeros, so it gives a lower bound. Completeness requires the total count in the strip. The proportion argument instead estimates the auxiliary function's total change of argument over an entire range of heights.

## Role in this problem

Density estimates control zeros at a fixed positive distance from the critical line. Proportion theorems give direct information about how many lie exactly on it. The next section matches the line count to the strip count over a finite height range. The [[rh-from-right-half-plane|final deduction]] in [the proof route](#/book/part-statement) excludes zeros in the right half of the strip and uses the functional equation to exclude those in the left half.

## Sources

- Hardy 1914 for infinitely many zeros on the critical line.
- Levinson 1974 and Conrey 1989 for the critical-line count and mollifier methods.
- Pratt, Robles, Zaharescu, and Zeindler 2020, *More than five-twelfths of the zeros of \(\zeta\) are on the critical line*, for the proportion, mean-value estimates, and parameter choices.
