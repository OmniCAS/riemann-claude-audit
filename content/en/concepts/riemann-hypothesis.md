## Statement

**December 2026.** Family 384 studies the statement over all number fields. Specializing to the rationals recovers this assertion. [Number-field guide](#/openai/start)

The **Riemann Hypothesis** (RH) asserts that every non-trivial zero \(\rho\) of the [[riemann-zeta-function]] satisfies \(\operatorname{Re}\rho=\tfrac12\).

By Proposition 1 of [[critical-strip-line]] and the theorem of the previous section, the non-trivial zeros all lie in the open strip \(0<\operatorname{Re}s<1\), and the only zeros outside it are the trivial zeros \(-2,-4,-6,\dots\). So RH can also be written without mentioning the critical strip: for every \(s\in\mathbb C\), if \(\zeta(s)=0\) and \(s\notin\{-2,-4,-6,\dots\}\), then \(\operatorname{Re}s=\tfrac12\).

The conjecture dates from 1859 and is part of Hilbert's eighth problem and of the Clay Millennium Problems. In the classical literature it is an open problem; a Lean formalisation released in 2026 claims a proof, and the claim and its checks are the subject of [verification and code](#/book/part-event).

### Equivalent forms

The following statements are equivalent.

(i) RH.

(ii) \(\zeta(s)\neq0\) for every \(s\) with \(\operatorname{Re}s>\tfrac12\), \(s\neq1\).

(iii) Put \(\Xi(z)=\xi(\tfrac12+iz)\), where \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) ([[completed-zeta]]). \(\Xi\) is an even entire function of the complex variable \(z\), real on the real axis; all its zeros are real.

(iv) For every \(\varepsilon>0\), \(\psi(x)=\sum_{n\le x}\Lambda(n)=x+O_\varepsilon(x^{1/2+\varepsilon})\), where \(\Lambda\) is the [[von-mangoldt-function]].

(v) For every \(\varepsilon>0\), \(M(x)=\sum_{n\le x}\mu(n)=O_\varepsilon(x^{1/2+\varepsilon})\), where \(\mu\) is the Möbius function.

Under RH the error terms are more precise: \(\psi(x)=x+O(\sqrt x\log^2x)\) and \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\). Further equivalent forms (an inequality for sums of divisors, positivity of the Li coefficients, Weil's positivity criterion, the Nyman–Beurling approximation problem) are in the chapter [Equivalent forms and consequences](#/book/p-equivalents).

## Proof

(i)\(\Leftrightarrow\)(ii) follows from Proposition 2 of the section on the critical strip: the zeros \(\rho\) and \(1-\rho\) occur together, so the left half of the strip contains a zero if and only if the right half does.

(i)\(\Leftrightarrow\)(iii). \(\Xi\) is entire because \(\xi\) is. From \(\xi(1-s)=\xi(s)\) we get \(\Xi(-z)=\Xi(z)\); for real \(z\), \(\xi(\bar s)=\overline{\xi(s)}\) gives \(\overline{\Xi(z)}=\xi(\tfrac12-iz)=\Xi(z)\). By Proposition 1 of the section on the critical strip, the zeros of \(\xi\) are exactly the non-trivial zeros, so the zeros of \(\Xi\) are the points \(z=-i(\rho-\tfrac12)=\gamma-i(\beta-\tfrac12)\), and such a point is real if and only if \(\beta=\tfrac12\).

(iv)\(\Rightarrow\)(ii). For \(\operatorname{Re}s>1\), \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}=s\int_1^\infty\psi(x)x^{-s-1}dx\) gives
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1}.
\]
If \(\psi(x)-x=O(x^{1/2+\varepsilon})\), the left side converges absolutely and is holomorphic in \(\operatorname{Re}s>\tfrac12+\varepsilon\), so the right side has no pole there. But a zero \(\rho\) of \(\zeta\) of multiplicity \(m\) is a pole of the right side with residue \(-m/\rho\neq0\). So there are no zeros in \(\operatorname{Re}s>\tfrac12+\varepsilon\), and \(\varepsilon\) is arbitrary.

(ii)\(\Rightarrow\)(iv). The truncated [[explicit-formula]]: for \(x\ge2\) and \(2\le T\le x\),
\[
\psi(x)=x-\sum_{|\gamma|\le T}\frac{x^\rho}{\rho}+O\Bigl(\frac{x\log^2x}{T}+\log x\Bigr),
\]
the sum running over the non-trivial zeros with \(|\operatorname{Im}\rho|\le T\), counted with multiplicity. Under RH \(|x^\rho|=\sqrt x\), and by [[zero-counting-riemann-von-mangoldt]] there are \(O(\log k)\) zeros with height in \([k,k+1]\), so \(\sum_{|\gamma|\le T}1/|\rho|=O(\log^2T)\). Taking \(T=x\) gives \(\psi(x)-x=O(\sqrt x\log^2x)\).

(v)\(\Rightarrow\)(ii) is the same argument: \(1/\zeta(s)=\sum_n\mu(n)n^{-s}=s\int_1^\infty M(x)x^{-s-1}dx\), and if \(M(x)=O(x^{1/2+\varepsilon})\) the integral is holomorphic in \(\operatorname{Re}s>\tfrac12+\varepsilon\), so \(1/\zeta\) has no pole there. The converse uses the estimate \(1/\zeta(\sigma+it)\ll|t|^\varepsilon\) for \(\sigma\ge\tfrac12+\varepsilon\) under RH together with Perron's formula; we do not give the details.

## Intuition

The explicit formula writes the error in counting primes as a sum of contributions of the zeros. A pair of conjugate zeros \(\rho,\bar\rho\) contributes
\[
-2\operatorname{Re}\frac{x^\rho}{\rho}=-\frac{2x^\beta}{|\rho|}\cos(\gamma\log x-\arg\rho)
\]
to \(\psi(x)-x\): an oscillation in \(\log x\) with frequency \(\gamma\), whose amplitude grows like \(x^\beta\). So the order of growth of the error is governed by \(\Theta=\sup\operatorname{Re}\rho\): \(\psi(x)-x=O(x^{\Theta+\varepsilon})\) for every \(\varepsilon>0\), while \(O(x^\theta)\) fails for \(\theta<\Theta\). By the symmetry of the zeros about the critical line, \(\Theta\ge\tfrac12\). RH says \(\Theta=\tfrac12\): the error in the distribution of primes is as small as the symmetry allows. Another heuristic picture treats \(\mu(n)\) as random signs \(\pm1\); then \(M(x)\) behaves like a random walk of \(x\) steps, of typical size \(\sqrt x\), and form (v) says that the Möbius function cancels at least as well as in the random case, up to a factor \(x^\varepsilon\). This is an analogy, not an argument.

## Examples

Adding up prime powers directly gives \(\psi(100)\approx94.045\), an error \(\psi(100)-100\approx-5.95\), and \(\psi(10^4)\approx10013.40\), an error of about \(13.40\). Under RH there is an explicit bound: \(|\psi(x)-x|<\frac1{8\pi}\sqrt x\log^2x\) for \(x\ge73.2\) ([[schoenfeld-bounds]]). At \(x=100\) the right side is \(\frac{10\cdot(4.6052)^2}{8\pi}\approx8.44\), and at \(x=10^4\) it is \(\frac{100\cdot(9.2103)^2}{8\pi}\approx337.5\). These numbers are consistent with RH. A single \(x\ge73.2\) at which the error exceeded the bound would disprove RH; conversely, finitely many consistent values cannot prove it.

Partial sums of the Möbius function:
\[
\begin{array}{ccccccc}
x & 10 & 10^2 & 10^3 & 10^4 & 10^5 & 10^6\\
M(x) & -1 & 1 & 2 & -23 & -48 & 212\\
\sqrt x & 3.2 & 10 & 31.6 & 100 & 316 & 1000
\end{array}
\]
The partial sums stay below \(\sqrt x\), with no pattern in their signs.

The analogue over a finite field can be computed completely. Take the elliptic curve \(E:y^2=x^3+x+1\) over \(\mathbb F_5\). Substituting \(x=0,1,2,3,4\), the right side modulo \(5\) is \(1,3,1,1,4\); the non-zero squares modulo \(5\) are \(1\) and \(4\), so each \(1\) and \(4\) gives two values of \(y\) and \(3\) gives none. There are \(8\) affine points, and with the point at infinity \(N=9\). With \(a=5+1-N=-3\), the numerator of the zeta function of \(E\) is \(1-aT+5T^2=1+3T+5T^2\), whose roots \(T=\frac{-3\pm i\sqrt{11}}{10}\) have \(|T|^2=\frac{9+11}{100}=\frac15\). Writing \(T=5^{-s}\), this is exactly \(\operatorname{Re}s=\tfrac12\). The "Riemann Hypothesis" for the curve is equivalent to \(|N-q-1|\le2\sqrt q\), here \(3\le2\sqrt5\approx4.47\) ([[hasse-weil-bound]]).

Numerically, the 649 non-trivial zeros with imaginary part in \((0,1000]\) all lie on the critical line and are all simple; the method counts the sign changes of [[hardy-z-function]] and compares with the total number of zeros in the strip, see [the computations page](#/computations?at=zeta-zeros-1000).

## Role in this problem

RH is the hypothesis behind a large body of results in analytic number theory. It implies the [[lindelof-hypothesis]] \(\zeta(\tfrac12+it)\ll|t|^\varepsilon\), the bound \(p_{n+1}-p_n=O(\sqrt{p_n}\log p_n)\) for gaps between consecutive primes, and the improvement of the remainder \(S(T)\) in the zero-counting formula to \(O(\log T/\log\log T)\). The known unconditional results are far from it: the width of the zero-free region tends to zero with the height ([[zero-free-region-zeta]]), the proportion of zeros on the critical line is known to exceed two fifths ([[critical-line-zeros-proportion]]), and the zeros with imaginary part up to \(3\cdot10^{12}\) have been rigorously verified to lie on the line ([[numerical-verification-rh]]). The generalisation to Dirichlet L-functions is [[grh-dirichlet]]; the analogue for curves and varieties over finite fields is a theorem ([[weil-conjectures]]).

In the proof route, RH is the first final statement, in the form above that does not mention the critical strip ([[final-statement-rh]], [[mathlib-riemann-hypothesis]]). What the route sets out to prove is that for every primitive Dirichlet character \(\chi\), \(L(s,\chi)\) has no zero with \(\operatorname{Re}s>\tfrac12\) (with \(s=1\) excluded when \(\chi\) is the character modulo \(1\), that is, when \(L(s,\chi)=\zeta(s)\)); this is [[zf-statement]]. After extension to all characters ([[zf-statement]]), the character modulo \(1\) gives form (ii), and reflection gives RH ([[rh-from-right-half-plane]], [[endgame-reduction]]). The deep statement itself is reduced, through the [[windowed-landau-criterion]], to a one-sided inequality: a smoothed prime sum \(G(x)+\sum_iw_iG_{\chi_i}(x)\) is at most \(x^{1/2+C\varepsilon}\) on a sequence of windows \([Y,Y^\lambda]\) ([[main-theorem-analytic]], [[window-inequality]]). The combination always contains the term \(G\) belonging to \(\zeta\), so every application excludes zeros of \(\zeta\) as well. This direction is the argument (iv)\(\Rightarrow\)(ii) above, except that only an upper bound is needed, and only on windows. The window inequality is the subject of Parts III to IX of the proof route; the state of the checks of each step of the route is described in [verification and code](#/book/part-event).

## Common pitfalls

Numerical verification is not a proof. Counting primes offers a precedent: \(\pi(x)<\operatorname{li}(x)\) holds for every \(x\) for which it has been computed, yet \(\pi(x)-\operatorname{li}(x)\) changes sign infinitely often, the first change lying far beyond the computed range.

RH concerns only the position of the zeros; it does not assert that they are simple. Simplicity is a separate conjecture.

RH does not give \(\psi(x)-x=O(\sqrt x)\): unconditionally, \(\psi(x)-x\) exceeds \(c\sqrt x\log\log\log x\) infinitely often, and falls below its negative infinitely often.

## Sources

- The conjecture comes from Riemann's 1859 paper on the number of primes below a given magnitude. The official statement of the problem: Bombieri (2000, Clay Mathematics Institute).
- Titchmarsh 1986; Davenport 2000; Edwards 1974: equivalent forms, the truncated explicit formula, consequences of RH.
- von Koch (1901): \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\) under RH. Littlewood (1912): form (v); Littlewood (1914): the oscillations of \(\pi(x)-\operatorname{li}(x)\) and \(\psi(x)-x\). Cramér (1920): prime gaps under RH. Schoenfeld (1976): explicit bounds under RH.
- Known results: Conrey (1989, a proportion above two fifths); Platt–Trudgian (2021, verification up to height \(3\cdot10^{12}\)).
- paper-adriazola-route §1.1, Result 1, §2.4, Corollary 2.5 (the window criterion), §2.6 (the explicit formula for \(G\) and the numerical picture).
- The values of \(\psi\), \(M(x)\) and the point count of the elliptic curve: computed in Python; for the zeros up to height 1000 see the computations page.
