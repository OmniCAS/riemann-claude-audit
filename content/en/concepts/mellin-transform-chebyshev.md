## Statement

Proposition. Let \(\chi\) be a non-principal Dirichlet character, and \(G\), \(\widehat G_\chi\), \(G_\chi\) the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]]. For \(\operatorname{Re}s>1\) the following integrals converge absolutely, and
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=F(s):=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1},
\]
\[
\int_1^\infty \widehat G_\chi(x)\,x^{-s-1}\,dx=F_\chi(s):=-\frac{L'}{L}(s,\chi)\,\frac1{s(s-1)}+\frac{L'}{L}(1,\chi)\,\frac1{s-1},
\]
\[
\int_1^\infty G_\chi(x)\,x^{-s-1}\,dx=\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr).
\]
\(F\) and \(F_\chi\) are meromorphic on \(\mathbb C\) and holomorphic at \(s=1\). In the half-plane \(\operatorname{Re}s>0\), the poles of \(F\) are exactly the zeros of \(\zeta\), and the poles of \(F_\chi\) exactly the zeros of \(L(s,\chi)\); they are simple, and at a zero \(\rho\) of order \(m\) the residue is
\[
\operatorname*{Res}_{s=\rho}F=-\frac{m}{\rho(\rho-1)}=\frac{m}{\rho(1-\rho)}\neq0,
\]
and the residue of \(F_\chi\) at a zero of \(L(s,\chi)\) of order \(m\) is given by the same formula. Accordingly, the poles of the transform of \(G_\chi\) in \(\operatorname{Re}s>0\) are the zeros of \(L(s,\chi)\) and of \(L(s,\bar\chi)\), that is, the zeros \(\rho\) of \(L(s,\chi)\) and their conjugates \(\bar\rho\); the residue at \(\rho\) is \(\bigl(m_\chi(\rho)+m_{\bar\chi}(\rho)\bigr)/\bigl(2\rho(1-\rho)\bigr)\), where \(m_\chi(\rho)\) is the order of vanishing of \(L(s,\chi)\) at \(\rho\) (zero if \(\rho\) is not a zero).

The two formulas can be written uniformly as
\[
F_\chi(s)=-\frac{\dfrac{g'}{g}(s)-s\,\dfrac{g'}{g}(1)+k\,(1-s)}{s(s-1)},
\]
with \(g(s)=L(s,\chi)\), \(k=0\) for a non-principal character, and with the entire function \(g(s)=(s-1)\zeta(s)\) (\(g(1)=1\), \(g'(1)=\gamma\)), \(k=1\) for \(\zeta\). The numerator vanishes at \(s=1\), which makes the holomorphy at \(s=1\) visible at once.

## Proof

Step 1, single terms. For \(\operatorname{Re}s>1\) and \(n\ge1\),
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac{n^{1-s}}{n(s-1)}-\frac{n^{-s}}s=\frac{n^{-s}}{s(s-1)},
\]
and \(\int_1^\infty x\log x\cdot x^{-s-1}\,dx=\frac1{(s-1)^2}\), \(\int_1^\infty x\cdot x^{-s-1}\,dx=\frac1{s-1}\).

Step 2, interchanging sum and integral. Write \(\sum_{n\le x}\Lambda(n)\chi(n)(x/n-1)=\sum_{n\ge1}\Lambda(n)\chi(n)(x/n-1)_+\), and let \(\sigma=\operatorname{Re}s>1\). By Step 1,
\[
\sum_n\Lambda(n)\int_1^\infty\Bigl(\frac xn-1\Bigr)_+x^{-\sigma-1}\,dx=\frac1{\sigma(\sigma-1)}\sum_n\Lambda(n)n^{-\sigma}<\infty,
\]
so Fubini's theorem allows integrating term by term, which gives \(\frac1{s(s-1)}\sum_n\Lambda(n)\chi(n)n^{-s}=-\frac{L'}{L}(s,\chi)\frac1{s(s-1)}\) ([[log-derivative-l]]). Adding the integrals of the linear term and of the term \(x\log x\) gives \(F\) and \(F_\chi\). The formula for \(G_\chi\) follows from \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\).

Step 3, meromorphy and \(s=1\). \(\zeta\) and \(L(s,\chi)\) are meromorphic on \(\mathbb C\) ([[analytic-continuation]]), hence so are \(F\) and \(F_\chi\). Near \(s=1\), \(\zeta(s)=\frac1{s-1}+\gamma+O(s-1)\) gives \(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\), while \(\frac1{s(s-1)}=\frac1{s-1}-1+O(s-1)\). Multiplying,
\[
-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1),
\]
and the two remaining terms cancel exactly this principal part. For a non-principal character, \(L(1,\chi)\neq0\), \(-\frac{L'}{L}(s,\chi)\) is holomorphic at \(s=1\), and the principal part of the first term at \(s=1\) is \(-\frac{L'}{L}(1,\chi)\frac1{s-1}\), which the second term cancels.

Step 4, poles in \(\operatorname{Re}s>0\). The only pole of \(\frac1{s(s-1)}\) in \(\operatorname{Re}s>0\) is \(s=1\), already treated. The other poles come from \(-g'/g\), that is, from the zeros of \(g\). At a zero \(\rho\) of order \(m\), \(\frac{g'}{g}(s)=\frac m{s-\rho}+(\text{holomorphic})\), and \(\rho\neq0,1\), so \(F_\chi\) has a simple pole at \(\rho\) with residue \(-m/(\rho(\rho-1))\neq0\). The transform of \(G_\chi\) is the average of two such functions; the zeros of \(L(s,\bar\chi)\) are the conjugates of the zeros of \(L(s,\chi)\) ([[smoothed-chebyshev-functions]], Proposition 1(c)), and the two residues can only add up, never cancel, because the orders are non-negative.

## Examples

A numerical check. At \(s=2\), \(\frac{\zeta'}{\zeta}(2)\approx-0.569961\), so \(F(2)=-\tfrac12\frac{\zeta'}{\zeta}(2)-1+(1+\gamma)\approx0.862196\). On the other hand, on \([n,n+1)\) we have \(G(x)=x\,A(n)-\psi(n)-x\log x+(1+\gamma)x\) with \(A(n)=\sum_{m\le n}\Lambda(m)/m\), so \(\int_n^{n+1}G(x)x^{-3}\,dx\) has a closed form. Summing over \(n<2\cdot10^6\) gives \(\int_1^{2\cdot10^6}G(x)x^{-3}\,dx\approx0.8621962\), which differs from \(F(2)\) by about \(4.4\times10^{-13}\). At \(s=\tfrac32\), \(F(\tfrac32)\approx1.161412\), and the truncated integral differs from it by about \(7.4\times10^{-10}\). Both differences match the size of the tail \(\int_{2\cdot10^6}^\infty G(x)x^{-s-1}\,dx\).

Residues. At the first zero \(\rho_1=\tfrac12+14.134725\,i\) of \(\zeta\), \(\rho_1(1-\rho_1)=\tfrac14+14.134725^2\approx200.04\), and the residue is about \(0.0049990\), a positive real number: zeros on the critical line satisfy \(\rho(1-\rho)=|\rho|^2\). For \(\chi_{-4}\), the first zero of \(L(s,\chi_{-4})\) is \(\tfrac12+6.020949\,i\); \(\chi_{-4}\) is real, so \(m_\chi=m_{\bar\chi}\), and the residue of the transform of \(G_{\chi_{-4}}\) there is \(1/(\tfrac14+6.020949^2)\approx0.02740\). A hypothetical real zero \(\beta\in(0,1)\) has the positive residue \(m/(\beta(1-\beta))\); this sign will be decisive later.

## Role in this problem

The proposition turns the question "how large is \(G\)" into the question "where does \(F\) have poles": zeros become simple poles with explicit residues, and the subtracted main terms ensure that \(s=1\) is not a pole. [[chebyshev-normalisation-heuristic]] uses it to show that \(G(x)=O(x^\theta)\) excludes zeros in \(\operatorname{Re}s>\theta\); [[windowed-landau-criterion|the windowed Landau criterion]] uses it to turn a positive combination \(G+\sum_iw_iG_{\chi_i}\) into a function satisfying the hypotheses of [[windowed-landau-pole-data|the theorem on one-sided bounds on windows]]: the poles are simple and the residues at real poles are positive. The proof route uses only this Mellin identity and the location and residues of the poles, not the explicit formula. The window theorem needs only the integral representation on \(\operatorname{Re}s>2\), where the crude bound \(|G_\chi(x)|\le Cx^2\) already gives absolute convergence.

## Sources

- Titchmarsh 1986: the Laurent expansion of \(\zeta\) at \(s=1\); Davenport 2000: the partial fractions of \(L'/L\) and the residues at zeros.
- paper-adriazola-route §2.1, (2.3)–(2.5).
- paper-rubinstein-zeta §I.1, (I.3).
- paper-kramer-unpacking §§2.1–2.2, §2.5.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/MellinRamp.lean` (`mellin_ramp`), `mellinGchiOfNeOne.lean` (`mellin_Gchi_of_ne_one`), `mellinGchiModOne.lean` (`mellin_Gchi_modOne`), `poleData.lean` (`poleData_abstract`, the uniform form; `poleData_char`).
- Numerical values: \(\zeta'/\zeta\) from mpmath; the truncated integrals summed interval by interval in closed form over the prime powers up to \(2\cdot10^6\), with 30-digit precision.
