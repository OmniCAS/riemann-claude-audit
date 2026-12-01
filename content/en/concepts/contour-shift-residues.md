## Content

A [[perron-formula|vertical inversion integral]] starts on a line in the half-plane of absolute convergence. When the integrand continues meromorphically to the left, the residue theorem can move the line there. More precisely, let \(a<c\) and suppose \(f\) is meromorphic on an open neighbourhood of the closed strip \(a\le\operatorname{Re}s\le c\), with no poles on the two vertical boundaries. Choose \(T>0\) so that the horizontal edges at heights \(\pm T\) also avoid poles. Integrating up the right edge and down the left edge gives
\[
\frac{1}{2\pi i}\int_{c-iT}^{c+iT} f(s)\,ds
=\frac{1}{2\pi i}\int_{a-iT}^{a+iT} f(s)\,ds
+\sum_{\substack{a<\operatorname{Re}\rho<c\\|\operatorname{Im}\rho|<T}}
  \operatorname{Res}_{s=\rho}f(s)
+\frac{1}{2\pi i}\sum_{\pm}(\pm 1)
 \int_{a\pm iT}^{c\pm iT} f(s)\,ds .
\]
The sum is over distinct interior poles, with one residue for each pole.

If the integrals on both vertical lines converge and there is a sequence of heights tending to infinity on which the horizontal integrals tend to zero, take the limit along that sequence. The residue sum then has the same order of summation as the expanding rectangles. Absolute convergence of the sum, when available, permits arbitrary rearrangement. The finite-height identity is also useful, with the horizontal and left-edge integrals retained in the error.

## Examples

For the ramp sum \(S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\), the inversion integrand is
\[
f(s)=-\frac{\zeta'(s)}{\zeta(s)}\frac{x^s}{s(s-1)}.
\]
At \(s=1\), put \(w=s-1\). The negative logarithmic derivative has expansion \(w^{-1}-\gamma+O(w)\), and \(x^s/[s(s-1)]=x[w^{-1}+\log x-1+O(w)]\). The residue at the resulting double pole is \(x(\log x-1-\gamma)\). At \(x=4\) this is approximately \(-0.7637\), whereas the ramp sum is approximately \(1.0594\). The difference is about \(1.8230\), including the residue \(\zeta'(0)/\zeta(0)=\log(2\pi)\) at \(s=0\).

At a zero \(\rho\ne0,1\) of \(\zeta\) of order \(m\), the residue of \(f\) is \(mx^\rho/[\rho(1-\rho)]\). In particular, at \(x=4\) the first trivial zero \(s=-2\) contributes \(-4^{-2}/6=-1/96\), with sign opposite to that of the constant term at \(s=0\).

For the full [[explicit-formula|explicit formula]], first fix the left edge at a negative odd integer. Zero counts in unit intervals allow heights whose distance from every zero ordinate is at least \(c_0/\log T\) for some \(c_0>0\). Remove small intervals around the zero ordinates meeting a given unit interval. For sufficiently small \(c_0\), their total length is less than the length of that interval. The standard bound for the logarithmic derivative on these horizontal edges is \(O(\log^2 T)\), and the denominator is of order \(T^2\). The final section uses a [[borel-caratheodory|real-part estimate]] to derive a bound of this kind near the line \(\operatorname{Re}s=1\). The sum of the residues over non-trivial zeros, counted with multiplicity, converges absolutely by \(\sum_\rho|\rho|^{-2}<\infty\).

Choosing \(a=-2N-1\) keeps the left edge at least one unit from every trivial zero. The logarithmic derivative of the functional equation gives a bound of \(O(\log(2+N+|t|))\) on this line, and the denominator has modulus at least \((2N+1)^2+t^2\). After integration the factor \(x^{-2N-1}\) ensures that the contribution tends to zero as \(N\) tends to infinity.

Putting the terms together gives, for every \(x>1\),
\[
S_\zeta(x)=x(\log x-1-\gamma)+\log(2\pi)
+\sum_\rho \frac{x^\rho}{\rho(1-\rho)}
-\sum_{j\ge1}\frac{x^{-2j}}{2j(2j+1)}.
\]
Here \(\rho\) runs over the non-trivial zeros with multiplicity, and the last series comes from the trivial zeros at negative even integers. Since \(x>1\), the last series decays at least geometrically. At \(x=4\), subtracting the main term and \(\log(2\pi)\) from the directly calculated ramp sum gives about \(-0.01484\) for the two zero sums combined. For example, the second trivial zero contributes a further \(-4^{-4}/20=-1/5120\), and the subsequent trivial-zero terms are smaller still.

## Role in this problem

The code does not move contours. The residues it needs are local: Proposition 7 of [[one-sided-criterion]] reads off directly, at each point \(\rho\), the residue \(r_q(\rho)\) of the transform of the prime remainder, made of the orders of the zeros of the \(L\)-functions at \(\rho\); the way back from the transform to the remainder is a Tauberian theorem, proved with Cauchy's estimate on a disc ([[one-sided-bound]], Theorem 4). Its one contour integral is Newman's, on a circle about \(s=1\) inside a zero-free disc; it proves Theorem 3 of [[existence-of-data]], primes in logarithmic windows. The book's proof of that theorem does move contours: it uses the [[siegel-walfisz|Siegel–Walfisz theorem]], whose proof rests on the truncated [[explicit-formula]], obtained by moving the line of integration of Perron's formula to the left; there the same residues become oscillating terms of the prime sum.

## Sources

- Ahlfors 1979, *Complex Analysis*, for the residue theorem. Davenport 2000, *Multiplicative Number Theory*, Chapter 17, for the explicit formula and the logarithmic derivative bounds needed for the shift. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for zero counts and the values at the origin.
- Lean, commit `72fead10`: the code has one contour argument: `Lib/Analytic/Primes.lean` proves by Newman's method that there are primes \(p\equiv1\pmod{M_0^k}\) with \(\log p\) in a given interval (`New.exists_prime_modEq_one_log_mem`, Liu Theorem 8.11, p. 33); [[existence-of-data]] proves the same statement from the Siegel–Walfisz theorem instead. The Tauberian theorem: `New.eventually_abs_le_inv_pow_of_transform` (`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`, Liu Theorem 6.5, p. 23).
