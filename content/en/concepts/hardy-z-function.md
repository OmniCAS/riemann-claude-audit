## Definition

For real \(t\), let \(\vartheta(t)\) be the argument of \(\pi^{-it/2}\Gamma(\tfrac14+\tfrac{it}2)\), with \(\vartheta(0)=0\) and varying continuously in \(t\); equivalently, \(\vartheta(t)=\operatorname{Im}\log\Gamma(\tfrac14+\tfrac{it}2)-\tfrac t2\log\pi\), with the branch of \(\log\Gamma\) that is real on the positive real axis. \(\vartheta\) is called the **Riemann–Siegel theta function**. **Hardy's function** is
\[
Z(t)=e^{i\vartheta(t)}\,\zeta(\tfrac12+it)\qquad(t\in\mathbb R).
\]

Proposition. (a) \(Z\) is a real-valued even function, real-analytic on \(\mathbb R\), and \(|Z(t)|=|\zeta(\tfrac12+it)|\). (b) The zeros of \(Z\) are exactly the imaginary parts \(\gamma\) of the zeros \(\tfrac12+i\gamma\) on the critical line, with the same multiplicities; \(Z\) changes sign at \(\gamma\) if and only if the multiplicity is odd. (c) \(\vartheta\) is odd, and as \(t\to\infty\),
\[
\vartheta(t)=\frac t2\log\frac t{2\pi}-\frac t2-\frac\pi8+\frac1{48t}+O(t^{-3}).
\]

## Proof

At \(s=\tfrac12+it\), \(\pi^{-s/2}\Gamma(s/2)=\pi^{-1/4}\,|\Gamma(\tfrac14+\tfrac{it}2)|\,e^{i\vartheta(t)}\). Substituting into \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) ([[completed-zeta]]) and using \(s(s-1)=-(t^2+\tfrac14)\) gives
\[
\xi(\tfrac12+it)=-\tfrac12\bigl(t^2+\tfrac14\bigr)\,\pi^{-1/4}\,\bigl|\Gamma(\tfrac14+\tfrac{it}2)\bigr|\,Z(t).
\]
The factor in front of \(Z\) is a negative real-analytic function of \(t\), because \(|\Gamma(\tfrac14+\tfrac{it}2)|^2=\Gamma(\tfrac14+\tfrac{it}2)\Gamma(\tfrac14-\tfrac{it}2)\) is a positive real-analytic function. By [[critical-strip-line]], \(\xi(\tfrac12+it)=\xi(\tfrac12-it)=\overline{\xi(\tfrac12+it)}\) is real, so \(Z(t)\) is real, and \(Z\) and \(t\mapsto\xi(\tfrac12+it)\) have the same zeros with the same multiplicities, which is (b). Since \(\Gamma(\bar z)=\overline{\Gamma(z)}\), \(\vartheta(-t)=-\vartheta(t)\); and since \(\zeta(\tfrac12-it)=\overline{\zeta(\tfrac12+it)}\), \(Z(-t)=\overline{Z(t)}=Z(t)\). Part (c) is Stirling's expansion of \(\log\Gamma\) ([[gamma-function]]) evaluated at \(z=\tfrac14+\tfrac{it}2\).

## Intuition

\(\zeta(\tfrac12+it)\) is a complex number, and a zero on the critical line is a moment at which a curve in the complex plane passes through the origin; neither the real nor the imaginary part alone shows it. The functional equation says that the argument of \(\zeta(\tfrac12+it)\) differs from \(-\vartheta(t)\) by an integer multiple of \(\pi\), and multiplying by \(e^{i\vartheta(t)}\) removes exactly this phase, leaving a real function. Finding zeros on the line thus becomes finding sign changes of a real function, which only requires determining the sign at two points, with an error smaller than the value of the function.

The basic formula for computing \(Z\) is the Riemann–Siegel formula: with \(a=\sqrt{t/2\pi}\), \(N=\lfloor a\rfloor\) and \(p=a-N\),
\[
Z(t)=2\sum_{n\le N}\frac{\cos(\vartheta(t)-t\log n)}{\sqrt n}+(-1)^{N-1}a^{-1/2}\,\frac{\cos2\pi(p^2-p-\frac1{16})}{\cos2\pi p}+O(t^{-3/4}).
\]
The main sum has only about \(\sqrt{t/2\pi}\) terms, which is what makes computations at large heights possible. Its first term is \(2\cos\vartheta(t)\), so at the Gram points \(g_n\), defined by \(\vartheta(g_n)=n\pi\), \((-1)^nZ(g_n)\) is usually positive (Gram's law); it does not always hold, and the first failure is at \(n=126\).

## Examples

At \(t=20\), (c) gives \(\vartheta(20)\approx10\log3.18310-10-0.392699+0.001042\approx1.18690\) (exact value \(1.186895\)). Here \(a\approx1.78412\) and \(N=1\), and the main sum is \(2\cos\vartheta(20)\approx0.7491\); in the correction term \(p\approx0.78412\), \(a^{-1/2}\approx0.74866\), the fraction is about \(0.53706\), and the correction is about \(0.4021\). The sum is \(1.1512\), while \(Z(20)\approx1.1478\); the difference is of the order of \(O(t^{-3/4})\).

The values of \(Z\) locate zeros on the critical line:
\[
Z(14)\approx-0.1056,\ Z(14.5)\approx0.2974;\quad Z(21)\approx0.0251,\ Z(21.5)\approx-0.5214;\quad Z(25)\approx-0.0149,\ Z(25.2)\approx0.2651 .
\]
So each of \((14,14.5)\), \((21,21.5)\) and \((25,25.2)\) contains a zero on the critical line. By [[zero-counting-riemann-von-mangoldt]], \(N(30)=3\), so these are the only non-trivial zeros with imaginary part up to \(30\); all three lie on the critical line and are simple. The signs here come from a floating-point computation; a rigorous verification has to give an error bound for every value. At the first Gram points \(g_{-1}\approx9.667\), \(g_0\approx17.846\), \(g_1\approx23.170\) and \(g_2\approx27.670\), the values are \(Z(g_{-1})\approx-1.532\), \(Z(g_0)\approx2.340\), \(Z(g_1)\approx-1.457\) and \(Z(g_2)\approx2.845\): the signs alternate, and each Gram interval contains exactly one zero.

![Hardy's function on 0 to 60](figures/hardy-z.svg)

*Figure: \(Z(t)\) for \(0\le t\le60\); the orange dots are the first ten zeros. The 649 zeros with imaginary part in \((0,1000]\) are all found as sign changes of \(Z\), in agreement with the total number of zeros in the strip; see [the computations page](#/computations?at=zeta-zeros-1000).*

## Role in this problem

Hardy's function is the basic tool for studying zeros on the critical line. In numerical verification of the [[riemann-hypothesis]], the sign changes of \(Z\) give a lower bound for the number of zeros on the line, [[zero-counting-riemann-von-mangoldt]] gives the total number of zeros in the strip, and when the two agree, all zeros up to that height lie on the line and are simple ([[numerical-verification-rh]]). The classical argument that there are infinitely many zeros on the critical line also uses it: on the one hand \(\int_T^{2T}|Z(t)|\,dt\ge\bigl|\int_T^{2T}\zeta(\tfrac12+it)\,dt\bigr|=T+O(T^{1/2})\); on the other hand the oscillation of \(e^{i\vartheta(t)}\) makes \(\int_T^{2T}Z(t)\,dt=O(T^c)\) for some constant \(c<1\). If \(Z\) did not change sign on \([T,2T]\), the two would have the same absolute value, so for \(T\) large every interval \([T,2T]\) contains a zero on the line. Comparing smoothed averages of \(Z\) and \(|Z|\) gives stronger results: the zeros on the line form a positive proportion of all zeros ([[critical-line-zeros-proportion]]).

The proof explained in this book does not look for zeros on the critical line; it excludes zeros in \(\operatorname{Re}s>\tfrac12\) and obtains the statements on the line from the functional equation ([[endgame-reduction]]), so it does not use Hardy's function.

## Sources

- Hardy (1914): infinitely many zeros on the critical line. Siegel (1932) published the Riemann–Siegel formula from Riemann's papers. Gram (1903): Gram points and early computations of zeros.
- Titchmarsh 1986; Edwards 1974: \(Z(t)\), the asymptotic expansion of \(\vartheta(t)\), the Riemann–Siegel formula and Hardy's theorem.
- The values of \(Z\), \(\vartheta\) and the Gram points: computed with mpmath.
