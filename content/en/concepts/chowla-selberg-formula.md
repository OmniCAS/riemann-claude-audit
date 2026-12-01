## Statement

Let \(-D<0\) be a fundamental discriminant, \(K=\mathbb Q(\sqrt{-D})\), \(h\) its class number, \(w\) the number of roots of unity in \(K\) (\(w=6\) for \(D=3\), \(w=4\) for \(D=4\), \(w=2\) otherwise) and \(\chi=\chi_{-D}=\bigl(\frac{-D}\cdot\bigr)\) the Kronecker character of \(K\) ([[quadratic-character-field]]), a primitive odd character modulo \(D\). Let \(Q=(a,b,c)\) run over the \(h\) reduced primitive positive definite forms of discriminant \(b^2-4ac=-D\) ([[dirichlet-unit-theorem]]), and put
\[
\tau_Q=\frac{-b+i\sqrt D}{2a},\qquad y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt D}{2a},
\]
with \(\eta(\tau)=e^{\pi i\tau/12}\prod_{n\ge1}(1-e^{2\pi in\tau})\) the Dedekind eta function.

Theorem (Chowla–Selberg). 
\[
\prod_Qy_Q\,|\eta(\tau_Q)|^4=(4\pi\sqrt D)^{-h}\prod_{m=1}^{D-1}\Gamma\Bigl(\frac mD\Bigr)^{w\chi(m)/2}.\qquad\text{(CS)}
\]
Since \(\Delta=(2\pi)^{12}\eta^{24}\), this says equivalently that \(\prod_Qy_Q^6|\Delta(\tau_Q)|=(2\pi)^{12h}(4\pi\sqrt D)^{-6h}\prod_m\Gamma(m/D)^{3w\chi(m)}\).

The proof combines two evaluations of the constant term of \(\zeta_K(s)=\zeta(s)L(s,\chi)\) at \(s=1\), and gives on the way the two identities
\[
\frac1h\sum_Q\log\bigl(4\pi y_Q|\eta(\tau_Q)|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt D}-\frac{L'}L(1,\chi),\qquad\text{(KLF)}
\]
\[
\frac{L'}L(1,\chi)=\gamma+\log2\pi-\frac w{2h}\sum_{m=1}^{D-1}\chi(m)\log\Gamma\Bigl(\frac mD\Bigr).\qquad\text{(L)}
\]
(KLF) is Kronecker's limit formula averaged over the ideal classes; (L) comes from Lerch's formula and the functional equation.

Corollary (periods). Let \(\mathcal C\) be an elliptic curve over \(\overline{\mathbb Q}\) with complex multiplication by \(\mathcal O_K\) ([[complex-multiplication]]) and \(\omega\) a non-zero invariant differential defined over \(\overline{\mathbb Q}\). Every non-zero period \(\int_\gamma\omega\) is an algebraic multiple of
\[
\Omega_K^{\mathrm{CS}}=\sqrt\pi\,\prod_{m=1}^{D-1}\Gamma\Bigl(\frac mD\Bigr)^{w\chi(m)/4h}.
\]

## Proof

Step 1, the class mean (KLF). A reduced form satisfies \(ax^2-bxy+cy^2=a|x+y\tau_Q|^2\) and \(ay_Q=\frac{\sqrt D}2\); the forms correspond to the ideal classes, and the non-zero values of the form of a class count each integral ideal of the inverse class \(w\) times. Hence
\[
\zeta_K(s)=\frac1w\sum_Q\ \sum_{(x,y)\ne(0,0)}\bigl(ax^2-bxy+cy^2\bigr)^{-s}=\frac1w\Bigl(\frac2{\sqrt D}\Bigr)^{s}\sum_QE(\tau_Q,s),\qquad E(\tau,s)=\sum_{(m,n)\ne(0,0)}\frac{(\operatorname{Im}\tau)^s}{|m\tau+n|^{2s}} .
\]
Kronecker's first limit formula gives \(E(\tau,s)=\frac\pi{s-1}+2\pi\bigl(\gamma-\log2-\log(\sqrt{\operatorname{Im}\tau}\,|\eta(\tau)|^2)\bigr)+O(s-1)\), and \(\zeta(s)L(s,\chi)=\frac{L(1,\chi)}{s-1}+\gamma L(1,\chi)+L'(1,\chi)+O(s-1)\). The residues give the class number formula \(L(1,\chi)=\frac{2\pi h}{w\sqrt D}\). Next compare the constant terms. Since \(\bigl(\frac2{\sqrt D}\bigr)^s=\frac2{\sqrt D}\bigl(1+(s-1)\log\frac2{\sqrt D}+\cdots\bigr)\), the constant term on the left is \(\frac1w\frac2{\sqrt D}\bigl(h\pi\log\frac2{\sqrt D}+2\pi\sum_Q(\gamma-\log2-\log(\sqrt{y_Q}|\eta(\tau_Q)|^2))\bigr)\); dividing by \(L(1,\chi)=\frac1w\frac2{\sqrt D}h\pi\), the number \(w\) disappears and
\[
\log\frac2{\sqrt D}+2\gamma-2\log2-\frac1h\sum_Q\log\bigl(y_Q|\eta(\tau_Q)|^4\bigr)=\gamma+\frac{L'}L(1,\chi).
\]
Adding \(\log4\pi\) to both sides and rearranging gives (KLF).

Step 2, Lerch's formula and (L). For \(a>0\) let \(\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}\) be the Hurwitz zeta function ([[hurwitz-zeta]]).

Lemma (Lerch). \(\partial_s\zeta(s,a)\big|_{s=0}=\log\Gamma(a)-\tfrac12\log2\pi\).

Proof. For \(\operatorname{Re}s>1\), differentiating term by term, \(\partial_a\zeta(s,a)=-s\,\zeta(s+1,a)\); both sides are analytic in \(s\neq0,1\), so the identity holds there. Differentiate in \(s\): \(\partial_a\partial_s\zeta(s,a)=-\zeta(s+1,a)-s\,\partial_s\zeta(s+1,a)\). Near \(s=0\), \(\zeta(s+1,a)=\frac1s-\psi(a)+O(s)\) with \(\psi=\Gamma'/\Gamma\), hence \(\partial_s\zeta(s+1,a)=-\frac1{s^2}+O(1)\), and the right side tends to \(-\frac1s+\psi(a)+\frac1s=\psi(a)\). So \(\partial_a\bigl(\partial_s\zeta(0,a)-\log\Gamma(a)\bigr)=0\) on \((0,\infty)\); at \(a=1\) the bracket is \(\zeta'(0)=-\tfrac12\log2\pi\). ∎

Since \(\chi\) has period \(D\), \(L(s,\chi)=D^{-s}\sum_{m=1}^{D-1}\chi(m)\zeta(s,\frac mD)\). With \(\zeta(0,a)=\tfrac12-a\), \(\sum_m\chi(m)=0\) and the lemma,
\[
L(0,\chi)=-\frac1D\sum_{m=1}^{D-1}m\chi(m),\qquad L'(0,\chi)=-\log D\cdot L(0,\chi)+\sum_{m=1}^{D-1}\chi(m)\log\Gamma\Bigl(\frac mD\Bigr).
\]
The completed function \(\Lambda(s)=(D/\pi)^{(s+1)/2}\Gamma(\frac{s+1}2)L(s,\chi)\) satisfies \(\Lambda(1-s)=\Lambda(s)\), because \(\chi\) is odd, real and primitive, so its root number is \(1\) ([[functional-equation-dirichlet]]). At \(s=1\), \(\Lambda(0)=\Lambda(1)\) gives \(L(0,\chi)=\frac{\sqrt D}\pi L(1,\chi)=\frac{2h}w\) by Step 1; this is the classical formula \(h=-\frac w{2D}\sum_mm\chi(m)\). The logarithmic derivative of \(\Lambda\) is odd about \(s=\tfrac12\); evaluated at \(s=1\), with \(\psi(1)=-\gamma\) and \(\psi(\tfrac12)=-\gamma-2\log2\), it gives
\[
\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}D-\frac{L'}L(0,\chi).
\]
Inserting \(\frac{L'}L(0,\chi)=-\log D+\frac w{2h}\sum_m\chi(m)\log\Gamma(\frac mD)\) gives (L).

Step 3. Subtract (L) from (KLF): \(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=-\tfrac12\log D+\frac w{2h}\sum_m\chi(m)\log\Gamma(\frac mD)\). Multiply by \(h\) and exponentiate; this is (CS). ∎

The corollary needs one more input: for a CM curve over \(\overline{\mathbb Q}\) the Weierstrass discriminant \(\Delta(L)\) of the period lattice \(L\) of \(\omega\) is algebraic and non-zero, and the numbers \(y_Q^6\Delta(\tau_Q)\) of the different classes differ by algebraic factors, because the \(h\) curves \(\mathbb C/\mathfrak a\) are isogenous over \(\overline{\mathbb Q}\); equivalently, the ratios \(\Delta(\mathfrak a)/\Delta(\mathfrak b)\) of the discriminants of the ideal lattices are algebraic ([[complex-multiplication]]). So \(|\int_\gamma\omega|^{12}\) is an algebraic multiple of the geometric mean over the classes of \(|\Delta(\tau_Q)|\,y_Q^6\), and (CS) evaluates that mean. The details are in the sources.

## Examples

\(D=4\): \(h=1\), \(w=4\), \(\tau=i\), \(\chi(1)=1\), \(\chi(3)=-1\). (CS) reads \(|\eta(i)|^4=(8\pi)^{-1}\Gamma(\frac14)^2\Gamma(\frac34)^{-2}\), and with \(\Gamma(\frac14)\Gamma(\frac34)=\pi\sqrt2\) this is \(|\eta(i)|^4=\Gamma(\frac14)^4/(16\pi^3)\), so \(4\pi|\eta(i)|^4=\Gamma(\frac14)^4/(4\pi^2)\). The curve \(y^2=x^3-x\) has CM by \(\mathbb Z[i]\), and its real period \(2\int_1^\infty dx/\sqrt{x^3-x}=5.2441151\) equals \(\Gamma(\frac14)^2/\sqrt{2\pi}=\sqrt\pi\,\Gamma(\frac14)\Gamma(\frac34)^{-1}=\Omega_{\mathbb Q(i)}^{\mathrm{CS}}\) exactly, as the corollary predicts up to an algebraic factor.

\(D=3\): \(h=1\), \(w=6\), \(\tau=\frac{-1+i\sqrt3}2\), and (CS) gives \(|\eta(\tau)|^4=\sqrt3\,\Gamma(\frac13)^6/(16\pi^4)\).

\(D=15\), the smallest case with \(h>1\) and \(D\) not prime: the reduced forms are \((1,1,4)\) and \((2,1,2)\), \(\chi_{-15}(m)=1\) for \(m=1,2,4,8\) and \(-1\) for \(m=7,11,13,14\). Both sides of (CS) equal \(0.0895307\) (to the digits shown); here \(w=2\), so the Gamma factor is \(\prod_m\Gamma(\frac m{15})^{\chi(m)}\).

These and twelve further cases, among them \(D=8,20,24,56,84\) and \(420\) (\(h=8\)), were computed with 40 digits: in every case the two sides of (CS), the two sides of (KLF) and of (L), and the two class number formulas agree to within \(10^{-37}\) ([the computations](#/computations?at=chowla-selberg)).

## Role in this problem

The formula expresses the transcendental part of the periods of CM elliptic curves through values of \(\Gamma\) at rational points. The main line uses only its logarithmic form (KLF), not the evaluation (L) by values of \(\Gamma\), and proves it only for \(D=d\) with \(d\equiv7\pmod8\) prime (so \(w=2\) and \(2\) splits in \(K\)); Kronecker's limit formula in it is proved only for real \(s\to1^+\). It is read as a statement on areas of CM lattices: if the CM lattice \(\mathcal E_0\) has lattice \(\Omega_0\mathcal O_K\), there is a number \(u\), a unit at every \(p\)-adic place, such that for every automorphism \(\sigma\) over \(K\)
\[
\operatorname{area}(\mathcal E_0^\sigma)\,|\sigma(u)|^2=\pi e^{c_K}\,\frac{2\pi}{\sqrt d},\qquad c_K=\gamma-\operatorname{Re}\frac{L'}L(1,\chi).
\]
The conjugate lattices run through the ideal classes ([[main-theorem-cm]]), and the integrality of isogenies gives \(u\), whose conjugates scale all conjugate lattices at once to the mean area given by (KLF). Hence the squared modulus of the scale of the Taylor series of theta functions is \(\Omega^{-1}\) with \(\Omega=e^{c_K}\cdot2\pi/\operatorname{rd}_E\) ([[cm-mean-period]], [[tight-frames]]), and a derivative of order \(j\) is charged the size \(\log j!+j\log(M/\Omega)\). The term \(\frac{L'}L(1,\chi)\) of \(\Omega\) also occurs in the constant \(c_1\) of the prime remainder \(R_1\): \(\log(M/\Omega)=1+c_1+\log(M\operatorname{rd}_E/2\pi)\), so it cancels in the main amount ([[total-remainder]]).

## Sources

- Chowla–Selberg 1967, §12 (the class sum and its expression by values of \(\Gamma\)); Whittaker–Watson 1927 (the Hurwitz zeta function and Lerch's formula for its derivative at \(0\)); Siegel 1961, Lang 1987 (Kronecker's limit formula); Weil 1976 (in the language of Eisenstein series); Gross 1978, Schappacher 1988 (periods of CM abelian varieties, the corollary); Davenport 2000 (the functional equation and the sign of the quadratic Gauss sum).
- Lean (commit `72fead10`): `Lib/CM/KroneckerLimit.lean` (`New.kronecker_limit`: real \(s\to1^+\)); `Lib/CM/ChowlaSelberg.lean` (`New.CMLattice.sum_kronecker_terms`: Kronecker's limit formula summed over the classes; `New.CMLattice.chowla_selberg`); `Lib/General/NumberTheory/ImaginaryQuadraticField.lean` (`New.chowlaSelbergConst`: \(c_K\)); `New/Derivatives/Vacuum/Scale.lean` (`New.Parameters.norm_jetScale_sq`).
- Liu, *The Rhythm of Primes*, Appendix B.9, Theorem B.21, p. 466; §13.2, Proposition 13.1, p. 60.
- Numerical values: computed with mpmath to 40 digits; the method is in [the computations](#/computations?at=chowla-selberg).
