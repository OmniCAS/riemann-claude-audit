## Statement

The **Lindelöf hypothesis** asserts that for every \(\varepsilon>0\) there is a constant \(C_\varepsilon>0\) such that, for every real \(t\),
\[
|\zeta(\tfrac12+it)|\le C_\varepsilon(1+|t|)^\varepsilon.
\]
The constant may depend on \(\varepsilon\). One can equivalently restrict to \(|t|\ge2\), since the function is bounded on compact intervals of the critical line. The [[riemann-hypothesis|Riemann Hypothesis]] implies this estimate.

The [[functional-equation-zeta|functional equation]] gives an unconditional starting point. On \(\operatorname{Re}s=1+\delta\), the absolutely convergent series gives a constant bound. On \(\operatorname{Re}s=-\delta\), the functional equation gives growth with exponent \(1/2+\delta\). Interpolation puts the critical line halfway between these boundaries and gives the convexity bound \(O_\varepsilon((1+|t|)^{1/4+\varepsilon})\) for every \(\varepsilon>0\).

## Proof

Assume the Riemann Hypothesis. In \(\operatorname{Re}s>1/2\), \(\operatorname{Im}s>1\), choose the holomorphic branch of \(\log\zeta(s)\) agreeing on the right with its absolutely convergent prime expansion. In disks centered at \(2+it\), the polynomial growth of \(\zeta\) bounds \(\operatorname{Re}\log\zeta=\log|\zeta|\) above by \(O(\log |t|)\). The disk estimate for an analytic function in terms of its real part gives the same bound for \(|\log\zeta|\) in a slightly smaller concentric disk. For any fixed \(0<\delta<1/2\), the radii can be chosen to reach \(\operatorname{Re}s=1/2+\delta/2\) without crossing the critical line.

On \(\operatorname{Re}s=2\), the logarithm is uniformly bounded. Interpolating \(\log\zeta\) itself across this strip gives \(O_\delta((\log |t|)^{1-\eta})\) on \(\operatorname{Re}s=1/2+\delta\), with \(\eta>0\) depending only on \(\delta\). For the interpolation one can use a rectangle of heights \(t/2\) and \(3t/2\). The harmonic measure of the horizontal sides at the intermediate point decays exponentially with \(t\). Exponentiating now gives \(|\zeta|\ll_{\delta,\varepsilon}|t|^\varepsilon\) on the desired line.

The functional equation gives \(O_{\delta,\varepsilon}(|t|^{\delta+\varepsilon})\) on the left boundary \(\operatorname{Re}s=1/2-\delta\). Interpolating \(\zeta\) between these boundaries gives exponent at most \(\delta/2+\varepsilon\) on the critical line. For any target exponent, choose \(\delta\) and then \(\varepsilon\) sufficiently small. Conjugation covers negative heights. The first interpolation is for the logarithm, to lower its growth below the first power of the logarithm of height. The second is for the function itself, to cross the critical line. A zero on that line prevents continuation of the logarithm through it, which is why the first pair of boundaries stays to the right.

The conjecture is also equivalent to bounds for all even moments. For every integer \(k\ge1\) and every \(\varepsilon>0\),
\[
\int_T^{2T}|\zeta(\tfrac12+it)|^{2k}\,dt\ll_{k,\varepsilon}T^{1+\varepsilon}.
\]
For this direction choose the pointwise exponent \(\varepsilon/(2k)\). The converse turns a moment bound into a pointwise bound. Polynomial growth and the Cauchy integral estimate give \(|\zeta'(\tfrac12+it)|\ll T^B\) for a fixed \(B\). If the modulus exceeds \(T^\eta\) at one height, it stays above \(T^\eta/2\) on an interval of length comparable to \(T^{-B}\). A sufficiently large \(k\) makes the contribution of this interval contradict the moment bound. At an endpoint one takes a one-sided interval. A single moment order only constrains peaks above a certain size. Having all orders rules out peaks of every positive power scale.

## Examples

Take \(\delta=1/8\). The conjectured bound would also give an arbitrarily small positive exponent on \(\operatorname{Re}s=5/8\), by interpolation between the critical line and \(\operatorname{Re}s=2\). One can first multiply by \((s-1)/(s+1)\) to remove the pole. On \(\operatorname{Re}s=3/8\), the factor from the functional equation has modulus asymptotic to \((|t|/(2\pi))^{1/8}\). At \(t=2\pi\cdot10^8\) this leading scale is exactly \(10\). The bound with an arbitrarily small positive exponent on the line therefore gives exponent \(1/8+\varepsilon\) on this line to its left.

## Role in this problem

Growth estimates control moments on the critical line, and these moments can in turn be used to study [[zero-density-estimates|zero density]] in the right half of the strip. The analytic part of [the proof route](#/book/part-statement) aims at a [[endgame-reduction|zero-free right half-plane]]. If that statement yields the Riemann Hypothesis, the critical-line growth estimate follows by the argument above.

## Sources

- Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for growth in the strip and consequences of the Riemann Hypothesis.
- Ivić 1985, *The Riemann Zeta-Function*, for convexity bounds and critical-line moments.
