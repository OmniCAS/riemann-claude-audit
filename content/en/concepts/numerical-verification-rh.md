## Statement

At finite height the numerical question is whether every nontrivial zero in a specified range lies on the critical line. A rigorous computation has verified that
\[
0<\operatorname{Im}\rho\le 3\cdot10^{12}
 \quad\Longrightarrow\quad \operatorname{Re}\rho=\tfrac12
\]
for every nontrivial zero \(\rho\). Conjugation gives the corresponding negative height range. This concerns each zero up to a fixed height. The preceding section gives a proportion as \(T\to\infty\).

## Proof

Rigorous verification requires two counts. First evaluate the [[hardy-z-function|real-valued function]] \(Z(t)\) at a sequence of heights with error bounds. If two endpoint value intervals are strictly on opposite sides of zero, there is at least one zero between them. Using subintervals with disjoint interiors makes each sign change contribute separately to the lower bound. Interval arithmetic can account for both truncation and rounding errors in the function values.

The second count covers the whole critical strip and uses the [[zero-counting-riemann-von-mangoldt|argument principle]], with multiplicities included. At a height \(T\) that is not a zero ordinate,
\[
N(T)=1+\frac{\vartheta(T)}\pi+S(T),
\]
where \(\vartheta\) is the phase making \(Z\) real, and \(S(T)\) is the continuously chosen argument of \(\zeta\) along the prescribed path, divided by \(\pi\). The path runs from \(2\) to \(2+iT\), then horizontally to \(1/2+iT\). On its vertical segment, \(|\zeta(2+it)-1|\le\zeta(2)-1<1\), so the argument stays in \((-\pi/2,\pi/2)\). Along the horizontal segment, one can enclose the function values over short intervals. If each enclosure avoids the origin, the argument can be continued along the path without losing track of full turns. Tracking the argument point by point is expensive at large heights. Integral bounds for \(S\) offer another approach. An omitted zero leaves a persistent integer discrepancy in the list. Integrating the discrepancy over a suitable checking interval and comparing with the integral bounds can certify that the count is complete. The two ends of the checking interval must also be controlled. Verification is complete when the lower bound from disjoint sign-change intervals equals the strip count. Then the strip has no remaining zeros to account for, and each sign-change interval contains exactly one simple zero.

## Examples

Take \(T=1000\). Here \(\vartheta(T)\approx2034.54643\), giving \(1+\vartheta(T)/\pi\approx648.61624\). For example, on the horizontal segment a mesh of spacing \(10^{-4}\) and a summation formula with five correction terms give an approximate minimum real part of \(0.35633\). Summing to \(5000\) bounds the analytic remainder by \(10^{-12}\). For rigorous checking, enclose the mesh values with outward rounding and use \(|\zeta'|\le3000\) between mesh points. Over half a step the real part can drop by at most \(0.15\). The derivative bound follows from the Cauchy estimate at radius \(0.1\), using the same summation formula to obtain \(|\zeta|<300\) on the disks. This allows the argument to be followed in the right half-plane. The continuous argument along the path in the zero-counting formula is about \(1.20561\) radians at its endpoint. Thus \(S(T)\approx0.38376\), and the two quantities add to a total of \(649\). Up to height \(1000\), one can find \(649\) disjoint sign-change intervals on the critical line. The counts agree. For certification, the argument calculation needs a bound following the continuous branch along the path. The principal argument of the endpoint value alone leaves an integer ambiguity.

![The real-valued function on the critical line and its sign changes](figures/hardy-z.svg)

*The plot shows sign changes on the critical line. See the [computation](#/computations?at=zeta-zeros-1000) for the first zero ordinates and the count up to height \(1000\).*

## Role in this problem

A finite-height verification accounts for every zero in its range by matching the line count to the count across the strip. A uniform argument is still required for higher ordinates. The [[zf-statement|zero-free goal]] of [the proof route](#/book/part-statement) has no height restriction in the right half-plane, and the [[rh-from-right-half-plane|functional-equation reflection]] handles the left half of the strip.

## Sources

- Turing 1953, *Some calculations of the Riemann zeta-function*, for certification of a zero list using bounds on the integral of the argument.
- Edwards 1974 for zero counting, the real-valued function, and early numerical methods. Davenport 2000 for Euler–Maclaurin summation.
- Platt and Trudgian 2021, *The Riemann hypothesis is true up to \(3\cdot10^{12}\)*, for rigorous interval arithmetic and the verified height.
