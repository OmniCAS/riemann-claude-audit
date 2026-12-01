## Definition

For \(0<a\le1\) and \(\operatorname{Re}s>1\), the **Hurwitz zeta function** is
\[
\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}.
\]
For \(a=1\) it is \(\zeta(s)\). It continues to a meromorphic function on \(\mathbb C\) whose only pole is a simple pole at \(s=1\) with residue 1; its values at the non-positive integers are given by the Bernoulli polynomials \(B_k(x)\):
\[
\zeta(-k,a)=-\frac{B_{k+1}(a)}{k+1}\quad(k\ge0),\qquad\text{in particular}\quad\zeta(0,a)=\tfrac12-a .
\]

### Proof of the continuation

For \(\operatorname{Re}s>1\), summing \(\Gamma(s)(n+a)^{-s}=\int_0^\infty t^{s-1}e^{-(n+a)t}\,dt\) over \(n\) gives
\[
\Gamma(s)\,\zeta(s,a)=\int_0^\infty t^{s-1}\,\frac{e^{(1-a)t}}{e^t-1}\,dt .
\]
The integral over \((1,\infty)\) converges for every \(s\) and is entire. On \((0,1)\), integrate term by term using the generating function of the Bernoulli polynomials, \(\dfrac{te^{xt}}{e^t-1}=\sum_{n\ge0}B_n(x)\dfrac{t^n}{n!}\) with \(x=1-a\) (the series converges for \(|t|<2\pi\)):
\[
\int_0^1t^{s-1}\frac{e^{(1-a)t}}{e^t-1}\,dt=\sum_{n\ge0}\frac{B_n(1-a)}{n!\,(s+n-1)} .
\]
So \(\Gamma(s)\zeta(s,a)\) is meromorphic on \(\mathbb C\), with at most a simple pole at \(s=1-n\) (\(n\ge0\)), of residue \(B_n(1-a)/n!\); when \(B_n(1-a)=0\) there is no pole. Now multiply by the entire function \(1/\Gamma(s)\). The case \(n=0\) gives the simple pole at \(s=1\) with residue \(B_0/\Gamma(1)=1\). For \(n\ge1\), \(1/\Gamma\) has a simple zero at \(1-n\) which cancels the at most simple pole, so \(\zeta(s,a)\) is holomorphic at \(1-n\), and its value is the ratio of the two residues: the residue of \(\Gamma\) at \(1-n\) is \((-1)^{n-1}/(n-1)!\), hence
\[
\zeta(1-n,a)=\frac{B_n(1-a)/n!}{(-1)^{n-1}/(n-1)!}=(-1)^{n-1}\frac{B_n(1-a)}n=-\frac{B_n(a)}n ,
\]
using \(B_n(1-x)=(-1)^nB_n(x)\) in the last step. When the residue is zero, the formula gives the value 0 and remains correct.

### The decomposition of Dirichlet \(L\)-functions

Let \(\chi\) be a [[dirichlet-character]] modulo \(N\). Grouping \(n\) by residue classes modulo \(N\), \(n=a+mN\) with \(1\le a\le N\) and \(m\ge0\), we get for \(\operatorname{Re}s>1\)
\[
L(s,\chi)=\sum_{a=1}^{N}\chi(a)\sum_{m\ge0}(a+mN)^{-s}=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr).
\]
The right side is a linear combination of finitely many meromorphic functions, so \(L(s,\chi)\) continues to \(\mathbb C\). Each term has residue \(N^{-1}\chi(a)\) at \(s=1\), and the total residue is \(N^{-1}\sum_{a=1}^N\chi(a)\): it equals \(\varphi(N)/N\) for the principal character and 0 for a non-principal one, in which case \(L(s,\chi)\) is entire ([[dirichlet-l-function]]). More precisely, \(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) with \(\psi=\Gamma'/\Gamma\) (for \(a=1\) the constant term is \(-\psi(1)=\gamma\)). So for a non-principal character
\[
L(1,\chi)=-\frac1N\sum_{a=1}^{N}\chi(a)\,\psi\Bigl(\frac aN\Bigr).
\]

For real \(a\) the coefficients of the series are real, and the argument of [[analytic-continuation]] gives \(\zeta(\bar s,a)=\overline{\zeta(s,a)}\). Substituting into the decomposition and using \(\overline{\chi(a)}=\bar\chi(a)\),
\[
L(\bar s,\bar\chi)=\overline{L(s,\chi)} ,
\]
with \(s\neq1\) when \(\chi\) is principal. So \(\rho\) is a zero of \(L(s,\chi)\) if and only if \(\bar\rho\) is a zero of \(L(s,\bar\chi)\); the zeros of a real character are symmetric about the real axis.

## Intuition

A Dirichlet character only sees \(n\bmod N\), so \(L(s,\chi)\) is a sum of "zeta functions of residue classes" weighted by \(\chi\), and the Hurwitz zeta function is the zeta function of one residue class: \(\sum n^{-s}\) over the progression \(a,a+N,a+2N,\dots\), which after scaling by \(N\) becomes \(\sum_m(m+a/N)^{-s}\). Each residue class contributes a pole with the same residue, and the weighted sum for a non-principal character makes these poles cancel.

The functional equation of a single Hurwitz zeta function does not return to itself. Hurwitz's formula relates \(\zeta(1-s,a)\) to the periodic zeta function \(F(s,a)=\sum_{n\ge1}e^{2\pi ina}n^{-s}\):
\[
\zeta(1-s,a)=\frac{\Gamma(s)}{(2\pi)^s}\Bigl(e^{-\pi is/2}F(s,a)+e^{\pi is/2}F(s,-a)\Bigr).
\]
In terms of theta functions, Poisson summation turns the theta function of the shifted lattice \(a+\mathbb Z\) into a series with phases \(e^{2\pi ina}\): the shift becomes a phase. For a primitive character \(\chi\), summing these phases with weights \(\chi\) gives the Gauss sum times \(\bar\chi\), and this yields the standard functional equation relating \(L(1-s,\chi)\) to \(L(s,\bar\chi)\) ([[functional-equation-dirichlet]]); this step uses primitivity.

A Hurwitz zeta function has in general no Euler product, and its zeros obey no law of the kind of the Riemann Hypothesis. Davenport and Heilbronn proved that if \(a\) is a rational number in \((0,1)\) other than \(\tfrac12\), or a transcendental number, then \(\zeta(s,a)\) has infinitely many zeros in \(\operatorname{Re}s>1\). The two exceptions \(a=1\) and \(a=\tfrac12\) both reduce to \(\zeta\): \(\zeta(s,1)=\zeta(s)\), and \(\zeta(s,\tfrac12)=(2^s-1)\zeta(s)\), whose zeros are those of \(\zeta\) together with the points \(2\pi ik/\log2\) on the imaginary axis. By contrast, the weighted combination \(L(s,\chi)\) has an Euler product, and the generalised Riemann Hypothesis asserts that its non-trivial zeros all lie on the critical line.

## Examples

Take \(a=\tfrac12\): \(\sum_{n\ge0}(n+\tfrac12)^{-s}=2^s\sum_{n\ge0}(2n+1)^{-s}=2^s(1-2^{-s})\zeta(s)\), that is, \(\zeta(s,\tfrac12)=(2^s-1)\zeta(s)\). At \(s=0\): the left side is \(\tfrac12-\tfrac12=0\) and the right side \((1-1)\zeta(0)=0\). At \(s=-1\): the right side is \((\tfrac12-1)\cdot(-\tfrac1{12})=\tfrac1{24}\); the left side is \(-B_2(\tfrac12)/2\), where \(B_2(x)=x^2-x+\tfrac16\) and \(B_2(\tfrac12)=-\tfrac1{12}\), which also gives \(\tfrac1{24}\).

The non-principal character \(\chi_4\) modulo 4 has \(\chi_4(1)=1\) and \(\chi_4(3)=-1\), so
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
Both Hurwitz zeta functions have residue 1 at \(s=1\), and the pole disappears in the difference. By the formula above and the reflection formula \(\psi(1-x)-\psi(x)=\pi\cot\pi x\),
\[
L(1,\chi_4)=-\tfrac14\bigl(\psi(\tfrac14)-\psi(\tfrac34)\bigr)=\tfrac14\,\pi\cot\tfrac\pi4=\frac\pi4 ,
\]
which is \(1-\tfrac13+\tfrac15-\cdots=\tfrac\pi4\). At \(s=0\): \(\zeta(0,\tfrac14)-\zeta(0,\tfrac34)=\tfrac14-(-\tfrac14)=\tfrac12\), so \(L(0,\chi_4)=\tfrac12\). At \(s=2\) the right side is numerically Catalan's constant \(0.9159656\ldots=1-\tfrac19+\tfrac1{25}-\cdots\).

## Role in this problem

The decomposition above gives the continuation of every Dirichlet \(L\)-function, imprimitive ones included, and a closed formula for \(L(1,\chi)\). The generalised Riemann Hypothesis is about the zeros of exactly these continuations.

The final statements of the Lean proof explained in this book are stated for all Dirichlet characters, primitive or not, and their \(L(s,\chi)\) is the continuation defined by this decomposition ([[endgame-reduction]]). The main line also uses the theta functions behind the continuation of the Hurwitz zeta function: the theta series of \(\chi\) is a combination of them at the points \(a/q\), and its transformation under \(u\mapsto1/u\) comes from Poisson summation. [[choice-of-d]] uses this formula to fold the part of \(\int|\theta_\chi(u)|\,du/u\) over \(u<q^{-1/2}\) onto \(u>q^{-1/2}\) ([[dirichlet-theta-series]]).

## Sources

- Apostol 1976 (T. M. Apostol, *Introduction to Analytic Number Theory*): the continuation of the Hurwitz zeta function, \(\zeta(-k,a)\) and Hurwitz's formula.
- Davenport 2000: the decomposition of \(L(s,\chi)\) into Hurwitz zeta functions; the functional equation for primitive characters.
- Davenport–Heilbronn 1936 (H. Davenport, H. Heilbronn, J. London Math. Soc. 11): for rational \(a\neq\tfrac12,1\) and for transcendental \(a\), \(\zeta(s,a)\) has infinitely many zeros in \(\operatorname{Re}s>1\).
- Liu, *The Rhythm of Primes*, Lemma B.10 (p. 461).
- Lean, commit `72fead10`: `New.hasMellin_thetaSeries_char`, `New.norm_thetaSeries_inv` (`Lib/Analytic/DirichletTheta.lean`, using Mathlib's `HurwitzZeta.evenKernel_functional_equation` and `HurwitzZeta.oddKernel_functional_equation`); Mathlib's `DirichletCharacter.LFunction` is defined through Hurwitz zeta functions.
- The value of Catalan's constant and \(L(2,\chi_4)\): computed with mpmath.
