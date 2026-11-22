## Content

**The method.** Let \(f\) be meromorphic on a neighbourhood of the strip \(a\le\operatorname{Re}s\le c\), integrable on both vertical lines, and suppose there are heights \(T_k\to\infty\) such that the horizontal segments \([a\pm iT_k,\ c\pm iT_k]\) contain no poles and \(\int|f|\to0\) along them. The residue theorem on the rectangle \([a,c]\times[-T_k,T_k]\), with \(k\to\infty\), gives
\[
\frac1{2\pi i}\int_{(c)}f(s)\,ds=\sum_{a<\operatorname{Re}\rho<c}\operatorname*{Res}_{s=\rho}f+\frac1{2\pi i}\int_{(a)}f(s)\,ds ,
\]
where, if there are infinitely many poles, the sum is truncated at \(|\operatorname{Im}\rho|<T_k\) before taking the limit. The left side is the quantity under study (usually from [[perron-formula|Perron's formula]]), the sum of residues is the main term, and the remaining vertical integral is the error, or is moved further left.

**Computing residues.** At a pole of order \(m\), \(\operatorname*{Res}_\rho f=\frac1{(m-1)!}\lim_{s\to\rho}\frac{d^{m-1}}{ds^{m-1}}\bigl((s-\rho)^mf(s)\bigr)\); in practice one multiplies the Laurent expansions of the factors and reads off the coefficient of \((s-\rho)^{-1}\). When the integrand is \(F(s)x^s\cdot(\text{kernel})\), \(x^s=x^\rho e^{(s-\rho)\log x}=x^\rho\bigl(1+(s-\rho)\log x+\dots\bigr)\): a simple pole gives \(x^\rho\) times a constant, a double pole an extra \(\log x\).

## Intuition

Each singularity \(\rho\) contributes a term of size about \(x^{\operatorname{Re}\rho}\); moving the line of integration to \(\operatorname{Re}s=a\) trades the integral for “the sum over the singularities crossed plus an integral of size \(O(x^a)\)”. So where the function has its singularities determines how the partial sums of its coefficients grow: the rightmost singularity gives the main term, the zeros give oscillating secondary terms. The order of a pole shows up as a logarithmic factor, and the sign of the residue decides the sign of the term.

## Examples

**\(S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\).** By the smoothed form of Perron's formula, for \(c>1\),
\[
S_\zeta(x)=\frac1{2\pi i}\int_{(c)}\Bigl(-\frac{\zeta'}{\zeta}(s)\Bigr)\frac{x^s}{s(s-1)}\,ds .
\]
The integrand has a double pole at \(s=1\) (the pole of \(-\zeta'/\zeta\) on top of \(1/(s-1)\)), a simple pole at \(s=0\), and a pole at each zero of \(\zeta\).

- **\(s=1\).** \(-\tfrac{\zeta'}{\zeta}(s)=\tfrac1{s-1}-\gamma+O(s-1)\), \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\), \(x^s=x\bigl(1+(s-1)\log x+O((s-1)^2)\bigr)\). Multiplying,
\[
\frac{x}{(s-1)^2}\bigl(1-\gamma(s-1)\bigr)\bigl(1-(s-1)\bigr)\bigl(1+(s-1)\log x\bigr)+O(1),
\]
and the coefficient of \((s-1)^{-1}\) is \(x(\log x-1-\gamma)\). So the residue is \(x\log x-(1+\gamma)x\), exactly what \(G\) subtracts from \(S_\zeta\): \(G(x)=S_\zeta(x)-x\log x+(1+\gamma)x\) ([[smoothed-chebyshev-functions]]; the same expansion appears in the form of Mellin transforms on [[euler-mascheroni-constant]]).
- **\(s=0\).** The residue is \(-\tfrac{\zeta'}{\zeta}(0)\cdot\tfrac1{0-1}=\tfrac{\zeta'(0)}{\zeta(0)}=\log2\pi\), since \(\zeta(0)=-\tfrac12\) and \(\zeta'(0)=-\tfrac12\log2\pi\).
- **At a zero \(\rho\) of order \(m\).** The residue of \(-\zeta'/\zeta\) at \(\rho\) is \(-m\) ([[identity-theorem-isolated-zeros]]), so the term is \(-m\,x^\rho/(\rho(\rho-1))=m\,x^\rho/(\rho(1-\rho))\); a trivial zero \(-2k\) gives \(-x^{-2k}/(2k(2k+1))\).

Moving the line all the way left (choosing the heights \(T_k\) between zeros and controlling \(\zeta'/\zeta\) on the left by the functional equation) gives the [[explicit-formula]] for \(G\):
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)} ,
\]
with zeros counted with multiplicity. Since \(\sum_\rho|\rho|^{-2}<\infty\), the series converges absolutely; this is what the ramp weight buys. Numerically \(G(10^4)\approx1.749\), which differs from \(\log2\pi\approx1.838\) only by the oscillating terms of the zeros; more values are in the Computations section.

## Role in this problem

- **The normalisation of \(G\).** The terms subtracted in Part I's definitions of \(G\) and \(G_\chi\) are the residue at \(s=1\) computed above; after the subtraction the Mellin transform is analytic at \(s=1\) and its only poles in \(\operatorname{Re}s>0\) are at zeros ([[mellin-transform-chebyshev]]). The archive's `Formalism.Gz` is exactly \(S_\zeta(x)-x\log x+(1+\gamma)x\) {{status:code-review}}.
- **The criterion does not move the line.** The [[windowed-landau-criterion]] neither moves the line of integration past zeros nor uses the explicit formula {{status:paper}}. It expands the Mellin transform at a real point, subtracts the principal part \(R/(s-\rho)\) of the pole nearest to that point, and controls the rest with [[cauchy-estimates]]: a local version of the residue calculus. If the nearest pole is real, what matters is the sign of its residue ([[positive-residue-real-zeros]]). The field `pole` of the archive's pole data `Deduction.PoleData` asks exactly that near every pole \(\rho\), \(\Phi(s)=c/(s-\rho)+h(s)\) with \(c\neq0\) and \(h\) analytic, and that \(c\) be a positive real number when \(\rho\) is real {{status:code-review}}.
- **The explicit formula only as heuristic.** The equivalence of RH with \(G(x)=O(x^{1/2+\varepsilon})\) comes from the explicit formula above ([[chebyshev-normalisation-heuristic]]); the argument itself needs only the direction “an upper bound gives a zero-free region”.

## Common pitfalls

- **The horizontal segments must avoid zeros.** There are zeros at all heights; the \(T_k\) must be chosen far enough from zeros, or the horizontal integrals cannot be estimated.
- **The order of the sum over zeros.** In the explicit formula for \(\psi(x)\), \(\sum_\rho x^\rho/\rho\) converges only conditionally and must be truncated symmetrically at \(|\operatorname{Im}\rho|<T\); only for \(G\) can it be summed in any order.
- **The residue of a product is not the product of residues.** At a double pole the Laurent expansions must be multiplied to the next term; dropping \(-\gamma\) or \(-1\) gives a wrong constant in place of \(1+\gamma\).
- **Crossing \(\operatorname{Re}s=0\) needs growth bounds.** On \(\operatorname{Re}s<0\), \(\zeta\) grows like \(|t|^{1/2-\sigma}\), and only the functional equation gives this bound.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*, 3rd ed.): the explicit formula for \(\psi(x)\) and the estimates for moving the line.
- Ahlfors 1979 (L. V. Ahlfors, *Complex Analysis*, 3rd ed., McGraw-Hill): the residue theorem.
- Titchmarsh 1986 (*The Theory of the Riemann Zeta-Function*, 2nd ed.): \(\zeta'(0)/\zeta(0)=\log2\pi\).
- Zeta-case guide (paper-rubinstein-zeta) §I.1 (values of \(G(x)\)).
- Main-line paper (paper-adriazola-route) §2.1 (definition and Mellin transform of \(G\)), proof of Theorem 2.4 in §2.3 (subtracting the principal part of the nearest pole), §2.6 (explicit formula and numerics).
- Archive: `src/Formalism/StatementOC.lean` (`Formalism.Gz`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean` (`Deduction.PoleData`).
