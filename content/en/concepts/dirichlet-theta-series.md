## Statement

Fix a parity \(j\in\{0,1\}\) and put \(w(z)=z^je^{-\pi z^2}\). For a sequence \(c\colon\mathbb N\to\mathbb C\) with \(|c(n)|\le1\) define the **theta series**
\[
\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)\,w(nu)\qquad(u>0),
\]
and for \(\operatorname{Re}s>0\) the Mellin transform of the weight,
\[
\Gamma_j(s)=\int_0^\infty w(z)\,z^s\,\frac{dz}z .
\]
A Dirichlet character \(\chi\) has parity \(j\) if \(\chi(-1)=(-1)^j\) ([[character-parity]]); \(\theta_\chi\) is the theta series with \(c=\chi\). Write \(e(x)=e^{2\pi ix}\).

**Theorem 1.** Let \(\chi\) be a non-principal Dirichlet character modulo \(q\), of parity \(j\).

1. (Riemann's formula.) For \(\operatorname{Re}s>0\) the integral below converges absolutely, and
\[
\int_0^\infty\theta_\chi(u)\,u^{s-1/2}\,\frac{du}u=\Gamma_j(s)\,L(s,\chi),\qquad\Gamma_j(s)=\tfrac12\,\pi^{-(s+j)/2}\,\Gamma\bigl(\tfrac{s+j}2\bigr).
\]
2. (Transformation.) If \(\chi\) is primitive, then \(|\theta_\chi(1/(qt))|=|\theta_\chi(t)|\) for every \(t>0\).
3. (Fold.) If \(\chi\) is primitive, then
\[
\int_0^\infty|\theta_\chi(u)|\,\frac{du}u=2\int_{q^{-1/2}}^\infty|\theta_\chi(u)|\,\frac{du}u .
\]

Part 2 is the functional equation of the theta series taken in absolute value, so no root number appears. Part 1 is Riemann's integral representation of \(\Gamma_j(s)L(s,\chi)\), half the completed L-function \(\Gamma_{\mathbb R}(s+j)L(s,\chi)\) with \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) ([[completed-dirichlet-l-function]]), here only in the half-plane \(\operatorname{Re}s>0\).

## The trivial bound and the formula for \(\operatorname{Re}s>1\)

**Lemma 2.** For \(t\ge0\), \(|w(t)|\le3e^{-2t}\). Consequently, if \(|c(n)|\le1\) for all \(n\) and \(t>0\), then
\[
\sum_{n\ge1}|c(n)\,w(nt)|\le\frac{3e^{-t}}t,\qquad|\theta_c(t)|\le\frac{3e^{-t}}{\sqrt t}.
\]

*Proof.* Since \(t^j\le1+t\le e^t\) and \(\pi t^2\ge3t^2\ge3t-1\) (because \(3t^2-3t+1=3(t-\tfrac12)^2+\tfrac14\)), we get \(|w(t)|\le e^{t-\pi t^2}\le e^{1-2t}\le3e^{-2t}\). With \(r=e^{-2t}\) the sum is at most \(3\sum_{n\ge1}r^n=3r/(1-r)\). From \(t+1\le e^t\) and \(e^{-t}\le1\) we get \(t+e^{-t}\le e^t\), that is \(te^{-t}\le1-r\); so \(3r/(1-r)\le3r/(te^{-t})=3e^{-t}/t\). Multiply by \(t^{1/2}\) for \(\theta_c\). \(\blacksquare\)

**Lemma 3.** Let \(|c(n)|\le1\) for all \(n\). For \(\operatorname{Re}s>0\), \(\Gamma_j(s)=\tfrac12\pi^{-(s+j)/2}\Gamma(\tfrac{s+j}2)\). For \(\operatorname{Re}s>1\),
\[
\int_0^\infty\theta_c(u)\,u^{s-1/2}\,\frac{du}u=\Gamma_j(s)\sum_{n\ge1}c(n)n^{-s}.
\]
In particular, for a Dirichlet character \(\chi\) and \(c(n)=\chi(n)\mu(n)\), with \(\mu\) the Möbius function, the right side is \(\Gamma_j(s)/L(s,\chi)\).

*Proof.* The substitution \(z=(y/\pi)^{1/2}\) gives \(\int_0^\infty z^{s+j}e^{-\pi z^2}\frac{dz}z=\tfrac12\int_0^\infty(y/\pi)^{(s+j)/2}e^{-y}\frac{dy}y=\tfrac12\pi^{-(s+j)/2}\Gamma(\tfrac{s+j}2)\). The integrand on the left is \(u^{s-1}\sum_nc(n)w(nu)\), and \(\int_0^\infty w(nu)u^{s-1}du=n^{-s}\Gamma_j(s)\). For \(\sigma=\operatorname{Re}s>1\), \(\sum_n|c(n)|n^{-\sigma}\int_0^\infty|w(z)|z^{\sigma-1}dz<\infty\), so sum and integral may be exchanged. For \(c=\chi\mu\), the Euler product gives \(L(s,\chi)\sum_n\chi(n)\mu(n)n^{-s}=1\) for \(\operatorname{Re}s>1\) ([[dirichlet-l-function]]). \(\blacksquare\)

## Poisson summation

**Lemma 4.** For \(t>0\) and real \(a\),
\[
\sum_{n\in\mathbb Z}e(an)\,w(n/t)=i^j\,t\sum_{n\in\mathbb Z}w\bigl((n+a)t\bigr),
\]
both series converging absolutely.

*Proof.* With \(\hat f(\xi)=\int_{\mathbb R}f(x)e(-x\xi)\,dx\), the Gaussian \(g(x)=e^{-\pi x^2}\) satisfies \(\hat g=g\). Since \(xe^{-\pi x^2}=-\frac1{2\pi}g'(x)\) and \(\widehat{g'}(\xi)=2\pi i\xi\,\hat g(\xi)\), the Fourier transform of \(w\) is \((-i)^jw\). The function \(F(x)=w((x+a)t)\) is a Schwartz function with \(\hat F(k)=e(ka)\,t^{-1}(-i)^jw(k/t)\). Poisson summation \(\sum_nF(n)=\sum_k\hat F(k)\) gives \(\sum_nw((n+a)t)=(-i)^jt^{-1}\sum_ke(ka)w(k/t)\); multiply by \(i^jt\). \(\blacksquare\)

**Lemma 5.** Let \(\chi\) be a non-principal character modulo \(q\) of parity \(j\), primitive or not, and put \(\check\chi(n)=q^{-1}\sum_{a\bmod q}\chi(a)\,e(an/q)\). Then for \(t>0\)
\[
\sum_{n\ge1}\check\chi(n)\,w\Bigl(\frac n{qt}\Bigr)=i^j\,t\sum_{n\ge1}\chi(n)\,w(nt),
\]
and \(|\check\chi(n)|\le1\) for all \(n\).

*Proof.* Group the integers by their class \(a\) modulo \(q\): \(\sum_{n\in\mathbb Z}\chi(n)w(nt)=\sum_a\chi(a)S_a\) with \(S_a=\sum_{m\in\mathbb Z}w((m+a/q)\,qt)\). Lemma 4, with \(qt\) for \(t\) and \(a/q\) for \(a\), gives \(\sum_{n\in\mathbb Z}e(an/q)w(n/(qt))=i^jqt\,S_a\). Multiply by \(\chi(a)/q\) and sum over \(a\):
\[
\sum_{n\in\mathbb Z}\check\chi(n)\,w\Bigl(\frac n{qt}\Bigr)=i^jt\sum_{n\in\mathbb Z}\chi(n)\,w(nt).
\]
Both \(\chi\) and \(\check\chi\) have parity \(j\) (substitute \(a\mapsto-a\) in \(\check\chi(-n)\)), and so does \(w\); so both summands are even functions of \(n\). At \(n=0\), \(\chi(0)=0\) because \(q\ge2\), and \(\check\chi(0)=q^{-1}\sum_a\chi(a)=0\) by orthogonality ([[character-orthogonality]]). Hence each sum over \(\mathbb Z\) is twice the sum over \(n\ge1\). Finally \(|\check\chi(n)|\) is an average of numbers of absolute value at most \(1\). \(\blacksquare\)

**Corollary 6.** Let \(\chi\) be a non-principal character modulo \(q\) of parity \(j\). Then \(\bigl|\sum_{n\ge1}\chi(n)w(nt)\bigr|\le3eq\,e^{-t}\) for all \(t>0\).

*Proof.* For \(t\ge1\), Lemma 2 gives at most \(3e^{-t}/t\le3eq\,e^{-t}\). For \(0<t<1\), Lemma 5 and Lemma 2 applied to \(\check\chi\) at the point \(1/(qt)\) give \(t\,\bigl|\sum\chi(n)w(nt)\bigr|\le3e^{-1/(qt)}\,qt\le3e^{1-t}\,qt\), since \(-1/(qt)<0<1-t\). Divide by \(t\). \(\blacksquare\)

## Proof of Theorem 1

*Part 1.* Put \(g(u)=\sum_{n\ge1}\chi(n)w(nu)\), so that the integrand is \(g(u)u^{s-1}\). By Corollary 6, \(|g(u)|\le De^{-u}\) with \(D=3eq\); hence the integral \(G(s)=\int_0^\infty g(u)u^{s-1}du\) converges absolutely and locally uniformly on \(\operatorname{Re}s>0\), and \(G\) is holomorphic there. The function \(\Gamma_j(s)L(s,\chi)\) is also holomorphic on \(\operatorname{Re}s>0\), since \(L(s,\chi)\) is entire for non-principal \(\chi\). By Lemma 3 the two agree for \(\operatorname{Re}s>1\), so they agree on \(\operatorname{Re}s>0\) by the identity theorem.

*Part 2.* For primitive \(\chi\), Lemma 2 of [[polya-vinogradov]] gives \(q\check\chi(n)=\overline\chi(n)\,\tau(\chi)\) with \(|\tau(\chi)|=\sqrt q\). Since \(w\) is real, Lemma 5 becomes
\[
\frac{\tau(\chi)}q\;\overline{g\bigl(1/(qt)\bigr)}=i^j\,t\,g(t),\qquad\text{so}\qquad q^{-1/2}\,\bigl|g\bigl(1/(qt)\bigr)\bigr|=t\,|g(t)| .
\]
Therefore \(|\theta_\chi(1/(qt))|=(qt)^{-1/2}|g(1/(qt))|=(qt)^{-1/2}q^{1/2}t\,|g(t)|=t^{1/2}|g(t)|=|\theta_\chi(t)|\).

*Part 3.* The integral converges: it is the absolute integral of Part 1 at \(s=\tfrac12\). Let \(r=q^{-1/2}\). The map \(u\mapsto1/(qu)\) is a decreasing bijection of \((0,r)\) onto \((r,\infty)\), it preserves the measure \(du/u\), and by Part 2 it preserves \(|\theta_\chi|\). Hence \(\int_0^r|\theta_\chi|\,du/u=\int_r^\infty|\theta_\chi|\,du/u\). \(\blacksquare\)

## Examples

Take the odd character \(\chi_{-4}\) modulo \(4\), so \(j=1\) and \(\theta(u)=u^{1/2}\sum_n\chi_{-4}(n)\,nu\,e^{-\pi n^2u^2}\). Its Gauss sum is \(\tau=e(1/4)-e(3/4)=2i\), so \(q\check\chi=2i\,\chi\), and Lemma 5 with \(i^j=i\) gives the transformation without absolute values: \(\theta(1/(4t))=\theta(t)\). At \(t=1\) one term suffices, \(\theta(1)=e^{-\pi}-3e^{-9\pi}+\dots=0.0432139\). At \(t=\tfrac14\) the series converges slowly,
\[
\theta(\tfrac14)=\tfrac18\bigl(e^{-\pi/16}-3e^{-9\pi/16}+5e^{-25\pi/16}-7e^{-49\pi/16}+\dots\bigr)=0.1027156-0.0640574+0.0046136-0.0000580+\dots,
\]
and four terms give \(0.0432138\), the same value. The fixed point of \(u\mapsto1/(4u)\) is \(u=q^{-1/2}=\tfrac12\), where \(\theta(\tfrac12)=0.1602954\).

At \(s=1\), Part 1 reads \(\int_0^\infty\theta(u)\,u^{1/2}\,du/u=\Gamma_1(1)L(1,\chi_{-4})\). Here \(\Gamma_1(1)=\tfrac12\pi^{-1}\Gamma(1)=1/(2\pi)\) and \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\dots=\pi/4\), so the value is \(\tfrac18\). Integrating term by term gives \(\sum_n\chi_{-4}(n)\,n\int_0^\infty ue^{-\pi n^2u^2}du=\frac1{2\pi}\sum_n\chi_{-4}(n)/n\), the same number, but the series converges only conditionally; Part 1 justifies the exchange. A numerical quadrature, using \(\theta(u)=\theta(1/(4u))\) for \(u<\tfrac12\), gives \(0.12500000\).

## Role in this problem

All three parts are used in Steps 1 and 2 of the proof of the [[choice-of-d]], which show that a zero of a twist forces a theta integral to be large; the count of bad primes that follows supplies the prime \(d\) of the [[one-sided-criterion]]. For a primitive twist \(\chi\) of conductor \(q\le T^2\), Part 1 on the line \(\operatorname{Re}s=\tfrac12\) and Part 3 bound \(|\Gamma_j(s)L(s,\chi)|\) by twice the integral of \(|\theta_\chi(u)|\,du/u\) over \(u>1/T\), so only the theta series at \(u\ge1/T\), that is with effective length \(n\lesssim T\), enter; Lemma 3 with \(c=\chi\mu\) represents \(\Gamma_j/L\) by the theta series of \(\chi\mu\), whose truncation at \(u>1/T\) serves as a mollifier ([[mollifier-method]]); and Lemma 2 gives the bounds on the line \(\operatorname{Re}s=2\). The functional equation is needed here only in absolute value, which is the form proved; the full functional equation of \(L(s,\chi)\), with its root number, is used only in the passage to the critical line ([[endgame-reduction]]).

## Sources

- Lean, compared at commit `72fead10`, file `Lib/Analytic/DirichletTheta.lean`: `New.gaussianMonomial`, `New.gaussianTheta`, `New.thetaSeries`, `New.gaussianMellin` (the definitions of \(w\), the sum, \(\theta_c\), \(\Gamma_j\)); `New.norm_gaussianMonomial_le`, `New.summable_and_norm_gaussianTheta_le`, `New.norm_thetaSeries_le` (Lemma 2); `New.gaussianMellin_eq`, `New.mellin_gaussianTheta`, `New.mellin_thetaSeries`, `New.mellin_thetaSeries_moebius` (Lemma 3); `New.poisson_summation_gaussianMonomial` (Lemma 4, proved from the functional equations of Mathlib's even and odd theta kernels); `New.gaussianTheta_poisson_summation` (Lemma 5); `New.norm_gaussianTheta_char_le` (Corollary 6); `New.mellin_gaussianTheta_char`, `New.hasMellin_thetaSeries_char` (Part 1); `New.norm_thetaSeries_inv` (Part 2); `New.integral_norm_thetaSeries_div` (Part 3). The code writes \(\Gamma_j(s)\) as half of Mathlib's \(\Gamma_{\mathbb R}(s+j)=\pi^{-(s+j)/2}\Gamma(\frac{s+j}2)\).
- Used in: `Lib/Analytic/QuadraticTwist.lean` (`New.norm_mul_mollifier_sub_le`, `New.norm_gaussianMellin_mul_LFunction_le`, `New.three_lines_bound_of_LFunction_eq_zero`, `New.exists_pos_le_norm_gaussianMellin`).
- Liu, *The Rhythm of Primes*, Appendix B, §B.5 and Lemma B.10 (p. 461); the proofs above follow it.
- Davenport 2000, Chapter 9 (the theta series of a primitive character and its transformation formula); Montgomery–Vaughan 2007, Chapter 10.
