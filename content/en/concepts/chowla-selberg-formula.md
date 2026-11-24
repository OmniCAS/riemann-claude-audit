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

Step 1, the class mean (KLF). This is the computation in the proof of Proposition 2 on [[main-term-cancellation]], which is written there for a prime \(d\) with \(w=2\); nothing in it depends on that choice. A reduced form satisfies \(ax^2-bxy+cy^2=a|x+y\tau_Q|^2\) and \(ay_Q=\frac{\sqrt D}2\); the forms correspond to the ideal classes, and the non-zero values of the form of a class count each integral ideal of the inverse class \(w\) times. Hence
\[
\zeta_K(s)=\frac1w\sum_Q\ \sum_{(x,y)\ne(0,0)}\bigl(ax^2-bxy+cy^2\bigr)^{-s}=\frac1w\Bigl(\frac2{\sqrt D}\Bigr)^{s}\sum_QE(\tau_Q,s),\qquad E(\tau,s)=\sum_{(m,n)\ne(0,0)}\frac{(\operatorname{Im}\tau)^s}{|m\tau+n|^{2s}} .
\]
Kronecker's first limit formula gives \(E(\tau,s)=\frac\pi{s-1}+2\pi\bigl(\gamma-\log2-\log(\sqrt{\operatorname{Im}\tau}\,|\eta(\tau)|^2)\bigr)+O(s-1)\), and \(\zeta(s)L(s,\chi)=\frac{L(1,\chi)}{s-1}+\gamma L(1,\chi)+L'(1,\chi)+O(s-1)\). The residues give the class number formula \(L(1,\chi)=\frac{2\pi h}{w\sqrt D}\). The constant terms carry the same factor \(\frac1w\frac2{\sqrt D}\), so after division by \(L(1,\chi)\) the number \(w\) disappears and the comparison is word for word the one on [[main-term-cancellation]]: it gives (KLF).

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

The formula expresses the transcendental part of the periods of CM elliptic curves through values of \(\Gamma\) at rational points. Its logarithmic form (KLF) contains \(-\frac{L'}L(1,\chi)\), and this is the form the proof route uses: the constant \(\log\Omega\) of the size side is the class mean of (KLF), corrected by the root discriminant of the host field ([[cm-mean-period]]), and its term \(\frac{L'}L(1,\chi)\) cancels against the same term in the [[inert-prime-identity]] ([[main-term-cancellation]]). The code proves the class mean (KLF) for the discriminants of the route; the evaluation (L) by values of \(\Gamma\) is classical and not needed by the route.

## Sources

- Chowla–Selberg 1967, §12 (the class sum and its expression by values of \(\Gamma\)); Whittaker–Watson 1927 (the Hurwitz zeta function and Lerch's formula for its derivative at \(0\)); Siegel 1961 and Lang 1987 (Kronecker's limit formulas); Weil 1976 (the formula in the language of Eisenstein series); Gross 1978 and Schappacher 1988 (periods of CM abelian varieties, the corollary); Davenport 2000 (the functional equation and the sign of the quadratic Gauss sum).
- paper-jaswal-zenodo §4.1 (the archive proves the class mean through Kronecker's first limit formula; the evaluation by values of \(\Gamma\) is not proved), Table 3 step 9.
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Proofs/DivisorProofs/ClassMeanLogNormDiscChowlaSelbergStatement.lean` (`classMean_log_norm_disc_chowlaSelberg`).
- Numbers: computed with mpmath to 40 digits; the method is described in [the computations](#/computations?at=chowla-selberg).
