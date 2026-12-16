## Statement

**December 2026.** Family 384 also needs to turn oscillations from zeros into simultaneous deviations at several scales. [Number-field guide](#/openai/proof)

An **explicit formula** is an identity that writes a sum over primes exactly as a sum over the zeros of \(\zeta\). Below, \(\rho\) runs over the non-trivial zeros of \(\zeta\), counted with multiplicity, and \(\psi_0(x)=\tfrac12\bigl(\psi(x^+)+\psi(x^-)\bigr)\) is the [[chebyshev-functions|Chebyshev function]] with the average of the left and right limits taken at the jumps.

Theorem 1 (Riemann–von Mangoldt). For \(x>1\),
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr).
\]
The sum over zeros converges only conditionally and must be taken as a limit of symmetric truncations \(|\operatorname{Im}\rho|<T\). The constant \(\log2\pi\) is \(\zeta'(0)/\zeta(0)\) ([[log-derivative-l]]); the last term equals \(\sum_{k\ge1}x^{-2k}/(2k)\), the sum of the terms \(-x^\rho/\rho\) of the trivial zeros \(\rho=-2k\) ([[trivial-zeros]]). So Theorem 1 can be read in one sentence: \(\psi_0(x)\) equals \(x\) minus the sum of \(x^\rho/\rho\) over all zeros of \(\zeta\), minus \(\zeta'(0)/\zeta(0)\).

Theorem 2 (truncated form). For \(x\ge2\) and \(T\ge2\),
\[
\psi(x)=x-\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho+O\Bigl(\frac xT\log^2(xT)+\log x\Bigr),
\]
with an absolute implied constant.

Theorem 3 (smoothed form). For \(x\ge1\), the smoothed Chebyshev function \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) ([[smoothed-prime-sums]]) satisfies
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
with an absolutely convergent sum over zeros.

For a primitive character \(\chi\) modulo \(q>1\), \(\psi(x,\chi)\) ([[twisted-chebyshev]]) has a formula of the same shape, with the sum running over the non-trivial zeros of \(L(s,\chi)\). The main term \(x\) is absent, because \(L(s,\chi)\) has no pole at \(s=1\); the terms from \(s=0\) and from the trivial zeros change with the parity of \(\chi\) ([[character-parity]]). For an even character, \(s=0\) is a zero of \(L(s,\chi)\), which combines with the pole of the kernel \(1/s\) into a double pole and produces an extra term \(-\log x\). For the same reason, in the formula for \(G_\chi\) everything except the sum over zeros is \(O(\log x)\), rather than a constant plus \(O(x^{-2})\).

## Proof

First Theorem 3. The ramp sum \(S(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\) is continuous, and its Mellin transform \(-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}\) ([[smoothed-prime-sums]]) is \(O(|s|^{-2})\) on \(\operatorname{Re}s=2\), so by Mellin inversion ([[mellin-transform]]), for every \(x>0\),
\[
S(x)=\frac1{2\pi i}\int_{(2)}-\frac{\zeta'}{\zeta}(s)\frac{x^s}{s(s-1)}\,ds ,
\]
with an absolutely convergent integral. Move the line of integration to \(\operatorname{Re}s=-(2K+1)\), with \(K\) a positive integer ([[contour-shift-residues]]). Put the horizontal sides at a sequence of heights \(T_j\to\infty\), each at distance at least \(c_0/\log T_j\) from all ordinates of zeros (\(c_0>0\) a constant). By the partial fractions from the [[hadamard-product|Hadamard product]] and the count of zeros ([[zero-counting-riemann-von-mangoldt]]), \(\zeta'/\zeta=O(\log^2T_j)\) on the parts \(-1\le\sigma\le2\) of these horizontal segments; for \(\sigma\le-1\), away from the trivial zeros, the functional equation ([[functional-equation-zeta]]) gives \(\zeta'/\zeta(s)=O(\log(|s|+2))\). The kernel contributes a factor \(T_j^{-2}\), so the integrals over the horizontal segments tend to 0. On the left vertical line \(|x^s|=x^{-2K-1}\), and again by the functional equation this integral is \(O(x^{-2K-1}K^{-1}\log K)\), which tends to 0 as \(K\to\infty\) for \(x\ge1\). Hence \(S(x)\) is the sum of all the residues:

1. at \(s=1\), multiplying \(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\) by \(\frac{x^s}{s(s-1)}=x\bigl(\frac1{s-1}+\log x-1+O(s-1)\bigr)\), the double pole has residue \(x\log x-(1+\gamma)x\);
2. at \(s=0\), the kernel \(\frac1{s(s-1)}\) has residue \(-1\), giving \(\frac{\zeta'}{\zeta}(0)=\log2\pi\);
3. at a zero \(\rho\) of order \(m\), the residue is \(-m\frac{x^\rho}{\rho(\rho-1)}=\frac{m\,x^\rho}{\rho(1-\rho)}\);
4. at a trivial zero \(-2k\), the residue is \(-\frac{x^{-2k}}{2k(2k+1)}\).

Since \(|\rho(1-\rho)|\gg|\rho|^2\) and \(\sum_\rho|\rho|^{-2}<\infty\), the sum of the zero terms converges absolutely and does not depend on the choice of rectangles. Subtracting the first item gives Theorem 3.

Theorems 1 and 2 follow the same path with the kernel \(\frac1s\). The vertical integral no longer converges absolutely, and one uses the truncated form of [[perron-formula]]: with \(a=1+1/\log x\), the difference between \(\psi(x)\) and \(\frac1{2\pi i}\int_{a-iT}^{a+iT}-\frac{\zeta'}{\zeta}(s)\frac{x^s}{s}\,ds\) is \(O\bigl(\frac xT\log^2(xT)+\log x\bigr)\). The residues are found as above: \(x\) at \(s=1\), \(-\log2\pi\) at \(s=0\), \(-m\,x^\rho/\rho\) at \(\rho\), and \(x^{-2k}/(2k)\) at \(-2k\); the horizontal segments contribute \(O\bigl(\frac xT\log^2T\bigr)\). This gives Theorem 2, and letting \(T\to\infty\) gives Theorem 1; at a jump the Perron integral converges to the average of the left and right limits, which is why the left side is \(\psi_0\).

## Intuition

The explicit formula is an exact identity "prime side equals zero side". The main term \(x\) comes from the pole of \(\zeta\) at \(s=1\); each zero \(\rho=\beta+i\gamma_\rho\) contributes a term \(x^\beta e^{i\gamma_\rho\log x}/\rho\), of amplitude \(x^\beta/|\rho|\), oscillating as a function of \(\log x\) with frequency \(\gamma_\rho\). The further to the right the zeros, the larger the error; the Riemann Hypothesis says that all amplitudes are of the order \(\sqrt x/|\rho|\). The jumps of \(\psi\) at prime powers are built from the superposition of infinitely many such waves, which is why the sum over zeros can only converge conditionally, as for the Fourier series of a step function.

The benefit of the smoothed form is the factor \(\frac1{\rho(1-\rho)}\): the amplitudes of the waves decay like \(\gamma_\rho^{-2}\), and the sum is a continuous function. Under the Riemann Hypothesis \(\rho(1-\rho)=|\rho|^2=\tfrac14+\gamma_\rho^2>0\), and \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\) ([[hadamard-product]]), so
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}).
\]
More concretely, write \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\). A pair of conjugate zeros \(\tfrac12\pm i\gamma_\rho\) contributes exactly \(2\sqrt x\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\), with no phase, so
\[
R(x)=\frac{G(x)-\log2\pi+T(x)}{\sqrt x}=\sum_{\gamma_\rho>0}\frac{2\cos(\gamma_\rho\log x)}{\tfrac14+\gamma_\rho^2}
\]
is an almost periodic function of \(\log x\) whose frequencies are the ordinates of the zeros. Its maximum \(c=2+\gamma-\log4\pi\) is attained at \(x=1\). For any finitely many zeros, Dirichlet's simultaneous approximation theorem gives arbitrarily large \(x\) at which those cosines are all close to 1, so \(R(x)\) comes arbitrarily close to \(c\) infinitely often; but the \(\log x\) that the theorem guarantees grows exponentially with the number of zeros to be aligned.

## Examples

At \(x=1\), Theorem 3 is an identity that can be checked by hand. The left side is \(G(1)=1+\gamma\). On the right, using \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\) and \(\sum_{k\ge1}\frac1{2k(2k+1)}=\sum_{k\ge1}\bigl(\frac1{2k}-\frac1{2k+1}\bigr)=1-\log2\),
\[
\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma ,
\]
since \(\log2\pi-\log4\pi+\log2=0\).

At \(x=10^6\), the first zero \(\rho_1=\tfrac12+14.134725\,i\) gives \(\tfrac14+14.134725^2\approx200.04\). Together with its conjugate it contributes \(2\sqrt x\cos(14.134725\log x)/200.04\); with \(\log10^6\approx13.8155\) the cosine is about \(0.878\) and the term about \(8.78\). With this pair alone the right side is \(\log2\pi+8.78\approx10.61\); with the first 100 pairs it is \(11.045\), with the first 1000 pairs \(11.036\), while adding up the definition directly gives \(G(10^6)\approx11.040\).

Theorem 1 converges much more slowly. Take \(x=34.5\), away from prime powers (the neighbouring prime powers are 32 and 37); then \(\psi(34.5)=\log\operatorname{lcm}(1,\dots,34)\approx32.604\). The right side of Theorem 1 with only the first 10, 100, 1000 pairs of zeros (truncation heights about 50, 237, 1419) gives \(32.130\), \(32.484\), \(32.614\): the zero terms decay only like \(1/|\rho|\).

![The normalised smoothed Chebyshev function and the bound under the Riemann Hypothesis](figures/g-normalised.svg)

*Figure: \(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\) for \(10\le x\le10^7\) (logarithmic horizontal axis); the dashed lines are the bound \(\pm(2+\gamma-\log4\pi)\) under the Riemann Hypothesis. On \(2\le x\le10^7\) the maximum is \(R(3100)\approx0.01867\) (40% of the bound) and the minimum is \(R(319439)\approx-0.02268\) (49% of the bound). See the [computations](#/computations?at=g-function-bound).*

## Role in this problem

The explicit formula is the precise form of "the zeros control the primes". Take \(T=\sqrt x\) in Theorem 2: if the Riemann Hypothesis holds, then \(\sum_{|\operatorname{Im}\rho|<T}|x^\rho/\rho|\ll\sqrt x\log^2T\), and so \(\psi(x)=x+O(\sqrt x\log^2x)\); conversely, an error bound of this kind leaves \(-\zeta'/\zeta\) without poles on \(\operatorname{Re}s>\tfrac12\) apart from \(s=1\). So the Riemann Hypothesis is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]). The form with explicit constants is \(|\psi(x)-x|<\sqrt x\log^2x/(8\pi)\) for \(x\ge73.2\) ([[schoenfeld-bounds]]), checked numerically up to \(10^7\) in the [computations](#/computations?at=psi-bound). Unconditionally, inserting the [[zero-free-region-zeta|zero-free region of \(\zeta\)]] into Theorem 2 gives the [[prime-number-theorem|prime number theorem]] with an error term; the formulas for characters give the [[pnt-arithmetic-progressions|prime number theorem in arithmetic progressions]] and tie [[grh-dirichlet]] to the error in \(\psi(x,\chi)\). The next section, [[guinand-weil-explicit-formula|the Guinand–Weil explicit formula]], extends the test function to a whole class.

The [[windowed-landau-criterion|windowed Landau criterion]] of the proof route does not use the explicit formula, only the Mellin transform of \(G\): where its poles are and what their residues are ([[mellin-transform-chebyshev]]). Theorem 3 explains the exponent \(\tfrac12\) in the target: under the Riemann Hypothesis \(G=O(\sqrt x)\), and under the generalized Riemann Hypothesis \(G_\chi=O(\sqrt x)\) ([[chebyshev-normalisation-heuristic]]), so the bound \(G_\Lambda(x)\le x^{1/2+\varepsilon}\) on windows is as strong as the generalized Riemann Hypothesis for the characters involved ([[window-inequality]]). In the choice of the auxiliary primes ([the chapters on host fields and auxiliary primes](#/book/part-host)), the truncated explicit formula for \(\psi(u,\chi)\) is one of the classical inputs: if \(L(s,\chi)\) has no zeros in the box \(\operatorname{Re}s>1-\delta\), \(|\operatorname{Im}s|\le Q\), every zero term below a truncation height \(T\le Q\) is at most \(u^{1-\delta}/|\rho|\), so that, apart from the truncation error \(\frac uT\log^2(qu)\), \(\psi(u,\chi)\) is smaller than \(u\) by a power. In the formalization, the truncated explicit formulas for \(\psi\) and \(\psi(x,\chi)\) appear as statements quoted from the literature ([the formalized literature](#/book/part-literature)).

## Common pitfalls

The constant terms of the two formulas have opposite signs: \(-\log2\pi\) in the formula for \(\psi\), \(+\log2\pi\) in the formula for \(G\); the difference comes from the residue \(-1\) of the kernel \(\frac1{s(s-1)}\) at \(s=0\). The contribution \(-\tfrac12\log(1-x^{-2})\) of the trivial zeros in Theorem 1 is positive. The sum over zeros in Theorem 1 must be summed in pairs, symmetrically; rearranging it can change its value. Finally, one step of the assembly in the proof route carries the name "explicit formula", but it is a one-line rewriting with none of the analytic content of the explicit formula ([[fourier-dictionary]]).

## Sources

- Riemann 1859 (an explicit formula for the number of primes); von Mangoldt 1895 (proof of the explicit formula for \(\psi\)).
- Davenport 2000: the explicit formulas for \(\psi\) and \(\psi(x,\chi)\), their truncated forms and their proofs.
- Ingham 1932; Montgomery–Vaughan 2007: smoothed forms and the value of \(\sum_\rho1/(\rho(1-\rho))\).
- paper-adriazola-route §2.1, (2.3)–(2.5); §2.6 (the explicit formula for \(G\) and Figure 1); §8.1, (C4); Lemma 8.1.
- Numerical values: the first 2000 zeros computed with mpmath, \(G\) and \(\psi\) by sieving and adding up directly.
