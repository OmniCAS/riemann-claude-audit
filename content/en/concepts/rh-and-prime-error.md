## Statement

Write \(\psi(x)=\sum_{n\le x}\Lambda(n)\), and let \(\theta\) be the other [[chebyshev-functions|Chebyshev function]] and \(\pi(x)\) the prime-counting function. Write \(\operatorname{li}(x)\) for the principal value of \(\int_0^x dt/\log t\). The [[riemann-hypothesis|Riemann Hypothesis]] is equivalent to each of the following estimates.

- \(\psi(x)=x+O(\sqrt x\log^2x)\).
- \(\psi(x)=x+O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\).
- \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\).

All the estimates are as \(x\to\infty\).

A one-sided estimate also constrains the zeros. Suppose \(0<a<1\) and there is a \(C>0\) such that \(\psi(x)-x\le Cx^a\) for all sufficiently large \(x\). Then \(\zeta(s)\) has no zeros in \(\operatorname{Re}s>a\). The same conclusion holds under the lower bound \(\psi(x)-x\ge -Cx^a\).

More generally, let \(\Theta\) be the supremum of the real parts of the nontrivial zeros. Symmetry gives \(1/2\le\Theta\le1\). One has \(\psi(x)-x=O(x^\Theta\log^2x)\), and for any real \(b<\Theta\) the error cannot be \(O(x^b)\). Thus \(\Theta\) is the infimum of the admissible error exponents, whether or not a zero attains it.

## Proof

At a half-integer \(x\ge 5/2\), take the truncation height \(T\) in the [[explicit-formula|explicit formula]] comparable to \(x\). This gives
\[
\psi(x)-x=-\sum_{|\operatorname{Im}\rho|\le T}\frac{x^\rho}{\rho}+O(\log^2 x),
\]
where zeros are counted with multiplicity. Under the Riemann Hypothesis each numerator has modulus \(\sqrt x\). The [[zero-counting-riemann-von-mangoldt|zero-counting formula]] gives \(O(\log(k+2))\) zeros with ordinates in \([k,k+1]\). Summing over unit intervals yields \(\sum_{|\operatorname{Im}\rho|\le T}|\rho|^{-1}=O(\log^2 T)\), proving the claimed bound at half-integers. The values of \(\psi\) at \(x\) and \(\lfloor x\rfloor+1/2\) agree, and their main terms differ by at most \(1/2\). Finally, absorbing the two logarithms yields the bound with \(\varepsilon\).

The converse uses the [[mellin-transform|Mellin transform]] of the prime sum. For \(\operatorname{Re}s>1\),
\[
\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx
=-\frac{\zeta'(s)}{s\zeta(s)}-\frac1{s-1}.
\]
The bound with \(\varepsilon\) makes the left side holomorphic on \(\operatorname{Re}s>1/2\). On each compact subset one can choose \(\varepsilon\) small enough for uniform convergence. The right side has residue \(-m/\rho\) at a nontrivial zero \(\rho\) of multiplicity \(m\). Thus the right half of the strip contains no zeros. The [[functional-equation-zeta|functional equation]] gives the same conclusion for the left half.

Grouping higher prime powers gives \(\psi(x)-\theta(x)=O(\sqrt x\log^2x)\), for instance by applying \(\theta(y)\le y\log y\) at each exponent. Partial summation expresses \(\pi(x)\) as \(\theta(x)/\log x+\int_2^x\theta(t)/(t\log^2t)\,dt\). The main term \(t\) gives \(\operatorname{li}(x)\) up to a constant, and the error gives \(O(\sqrt x\log x)\). In the opposite direction, partial summation recovers \(\theta\) from \(\pi\). It multiplies the endpoint error by \(\log x\), and the integral contributes \(O(\sqrt x\log x)\). Restoring the higher prime powers yields the bound for \(\psi\).

For the one-sided result, take whichever of \(Cx^a-(\psi(x)-x)\) and \(Cx^a+(\psi(x)-x)\) is eventually nonnegative. Removing an initial finite interval changes its transform by an entire function. The [[landau-nonnegative-coefficients|convergence theorem for nonnegative functions]] says that a finite abscissa of convergence is a real singularity of the transform. The poles on the right of the displayed identity cancel at \(s=1\), and \(\zeta\) has no real zeros in \((0,1)\). Indeed, for \(0<s<1\), the identity \((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) has a positive right side by pairing terms, and the coefficient on the left is nonzero. The transform therefore has no real singularity to the right of \(a\). Its abscissa of convergence is at most \(a\), which excludes poles arising from zeros anywhere in the half-plane.

Replacing \(\sqrt x\) by \(x^\Theta\) in the truncated formula gives the general upper bound. If the error were \(O(x^b)\), the same integral identity would extend the transform to \(\operatorname{Re}s>b\), contradicting the presence of a zero there. The argument uses the residue of a single pole. Selecting a large oscillatory term in the explicit formula would leave open cancellation with other terms.

## Examples

At \(x=16\), the primes \(2,3,5,7,11,13\) contribute \(4\log2,2\log3,\log5,\log7,\log11,\log13\), respectively. Thus \(\psi(16)=\log720720\approx13.488\) and the error is about \(-2.512\). Higher prime powers alone contribute \(3\log2+\log3=\log24\approx3.178\), so \(\theta(16)-16\approx-5.690\). Even at this small scale the difference between the two prime sums is comparable to the error itself.

![The Chebyshev error and the conditional bound](figures/chebyshev-psi.svg)

*The plot compares the error from summing over prime powers with the explicit bound in the next section. See the [computation](#/computations?at=psi-bound).*

## Role in this problem

Error bounds for primes give both consequences of the Riemann Hypothesis and a converse criterion. The key to the converse is that zeros leave poles in an integral transform, so there is no need to pick out individual zeros from an oscillating sum; the paragraph of the proof on the one-sided criterion shows that a bound on one side, together with a treatment of real zeros, already suffices.

This is the starting point of the proof explained in this book, which is a variant of that one-sided argument ([[one-sided-criterion]]). The prime sum is replaced by the ramp sum that counts only the primes not split in \(\mathbb Q(\sqrt{-d})\) (that is, the inert primes and \(d\)) in the class \(1\) modulo \(q_0\), and the error term by the prime remainder \(R_{q_0}\); the bound to prove is \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\), which corresponds to \(x^{1/2+\varepsilon}\) here, the remainder carrying one more division by \(x\). Nor are real zeros handled by the absence of zeros of \(\zeta\) in \((0,1)\): the residues at real zeros of the \(L(s,\psi)\) have the right sign anyway, and the zeros of the twists \(L(s,\psi\chi_d)\) are avoided by choosing \(d\) after the point in question ([[choice-of-d]]).

## Sources

- Titchmarsh 1986 and Ingham 1932 for prime errors and zero locations.
- Davenport 2000 for the truncated explicit formula and partial summation.
- Landau 1905 for the singularity at the abscissa of convergence of the transform of a nonnegative function. Montgomery–Vaughan 2007, §15.1, for the classical form of the one-sided criterion.
- Liu, *The Rhythm of Primes*, §5 (Theorems 5.6–5.7, pp. 20–21).
