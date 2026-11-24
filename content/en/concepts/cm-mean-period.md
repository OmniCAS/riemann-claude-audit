## Statement

The size side of the accounting carries a constant \(\log\Omega\): it multiplies the weights of the tops in the inequality (A4) of the [[seven-inequalities]]. This page identifies \(\Omega\) with a mean period of the CM elliptic curve, writes it in three equivalent forms, and records how the code states it. Notation as on [[main-term-cancellation]]: \(d\) is a prime with \(d\equiv7\pmod{16}\) (so \(d\equiv3\pmod4\) and \(d>3\)), \(K_0=\mathbb Q(\sqrt{-d})\) with class number \(h\), \(\chi=\chi_{-d}=(\tfrac\cdot d)\), and \(E\supseteq K_0\) is the host field ([[host]]) with root discriminant \(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\). For a reduced form \(Q=(a,b,c)\) of discriminant \(-d\) put \(\tau_Q=\frac{-b+i\sqrt d}{2a}\) and \(y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt d}{2a}\).

Definition. The **CM period** of the route is the positive number \(\Omega\) with
\[
\log\Omega=\gamma+\log\frac\pi v-\frac{L'}L(1,\chi),\qquad v=\tfrac12\operatorname{rd}_E .
\]
Since \(\chi\) is real, \(\frac{L'}L(1,\chi)\) is real.

Proposition (three forms of the CM period). With this notation,
\[
\begin{aligned}
\text{(i)}\quad \log\Omega&=\frac1h\sum_Q\log\bigl(4\pi y_Q\,|\eta(\tau_Q)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d},\\
\text{(ii)}\quad \log\Omega&=\frac1h\sum_{m=1}^{d-1}\chi(m)\log\Gamma\Bigl(\frac md\Bigr)-\log\operatorname{rd}_E,\\
\text{(iii)}\quad \log\Omega&=\frac{L'}L(0,\chi)-\log\frac{\operatorname{rd}_E}d .
\end{aligned}
\]
In particular \(\Omega=\operatorname{rd}_E^{-1}\prod_{m=1}^{d-1}\Gamma(m/d)^{\chi(m)/h}\). For \(E=K_0\), where \(\operatorname{rd}_E=\sqrt d\), \(\Omega\) is the geometric mean over the ideal classes of \(4\pi y_Q|\eta(\tau_Q)|^4\), the **mean CM period** of \(K_0\); for a larger host field it is this mean divided by \(\operatorname{rd}_E/\sqrt d\), which is the contribution of the relative different \(\mathfrak D_{E/K_0}\).

## Proof

All three forms come from one computation, which is proved once in this book. (i) is Proposition 2 of [[main-term-cancellation]]: its first formula is the class mean \(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi)\), Kronecker's limit formula averaged over the classes, and \(\frac\pi v=\frac{2\pi}{\operatorname{rd}_E}\) gives \(\log\frac\pi v=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\).

(ii) The [[chowla-selberg-formula]] in logarithmic form, with \(w=2\) roots of unity, says that the class mean equals \(-\tfrac12\log d+\frac1h\sum_m\chi(m)\log\Gamma(m/d)\). Insert this into (i) and use \(-\tfrac12\log d-\log\frac{\operatorname{rd}_E}{\sqrt d}=-\log\operatorname{rd}_E\).

(iii) Step 2 of the proof of the Chowla–Selberg formula derives from the functional equation of \(L(s,\chi)\) the relation \(\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}d-\frac{L'}L(0,\chi)\). Inserting it into the definition gives \(\log\Omega=\log\frac{2\pi}{\operatorname{rd}_E}-\log\frac{2\pi}d+\frac{L'}L(0,\chi)\), which is (iii). ∎

The relative different enters through the tower formula for discriminants, \(\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\), proved with Proposition 2 of [[main-term-cancellation]].

### The statement in the code

The code defines \(\log\Omega\) by the formula of the definition and proves that it equals \(\gamma+\log\frac{2\pi}{\operatorname{rd}_E}-\frac{L'}L(1,\chi)\), the same formula with \(\pi/v\) written as \(2\pi/\operatorname{rd}_E\); the character is the Legendre symbol modulo \(d\), which is \(\chi_{-d}\) because \(d\equiv3\pmod4\). That this number is a period is a separate statement. Let \(\mathfrak c\) be an ideal of \(\mathcal O_{K_0}\) prime to \(2d\), and scale it to the lattice \(\Lambda=\delta\mathfrak c\subset\mathbb C\) with \(\delta^{12}=\Delta(\mathfrak c)\), so that the Weierstrass discriminant of \(\Lambda\) is \(1\). Let \(M\subset\mathbb C\) be a number field containing \(g_2(\Lambda)\), \(g_3(\Lambda)\) and the coordinates of the host data, and for an embedding \(\rho\colon M\to\mathbb C\) let \(\Lambda^\rho\) be the lattice with invariants \(\rho(g_2(\Lambda)),\rho(g_3(\Lambda))\). Attached to each infinite place of the host data there is a rank-one \(\mathcal O_M\)-lattice \(\ell\subset M\), and for \(0\neq s\in\ell\) the statement is
\[
\frac1{[M:\mathbb Q]}\Bigl(2\log\,[\ell:\mathcal O_Ms]-\sum_{\rho\colon M\to\mathbb C}\log\frac{\pi|\rho(s)|^2}{\operatorname{area}(\Lambda^\rho)}\Bigr)=\log\Omega .
\]
The left side is twice the normalised Arakelov degree of \(\ell\) with the metric \(\pi|\rho(s)|^2/\operatorname{area}(\Lambda^\rho)\) at \(\rho\), a mean over all embeddings of the logarithm of a normalised period of the conjugate curves \(\mathbb C/\Lambda^\rho\). The statement holds for every such \(\mathfrak c\) and \(M\), and it is a theorem in the code {{status:code-review}}. Mathematically, the step from a mean over the embeddings of \(M\) to the class mean of (i) is the main theorem of complex multiplication ([[main-theorem-cm]]): conjugating the curve permutes the ideal classes. How the code's proof makes this step has not been read here.

## Examples

\(d=7\): \(h=1\), the only reduced form is \((1,1,2)\), \(\tau=\frac{-1+i\sqrt7}2\), and \(\chi(m)=1\) for \(m=1,2,4\), \(-1\) for \(m=3,5,6\). The class mean is \(1.4265019668\), so the mean CM period of \(\mathbb Q(\sqrt{-7})\) is
\[
\Omega_{K_0}=\frac1{\sqrt7}\,\frac{\Gamma(\frac17)\Gamma(\frac27)\Gamma(\frac47)}{\Gamma(\frac37)\Gamma(\frac57)\Gamma(\frac67)}=e^{1.4265019668}=4.1641075 .
\]
Form (iii) checks this: \(\frac{L'}L(0,\chi_{-7})=0.4535468923\), and \(0.4535468923+\tfrac12\log7=1.4265019668\).

The effect of the host field: \(E=\mathbb Q(\sqrt{-7},\sqrt2)\) is a Galois CM field of degree \(4\) containing \(K_0\), with \(|\operatorname{disc}E|=7\cdot8\cdot56=3136\) (the product of the discriminants of its three quadratic subfields), so \(\operatorname{rd}_E=3136^{1/4}=2\sqrt{14}=7.4833\). The tower formula gives \(N(\mathfrak D_{E/K_0})=3136/49=2^6\): the prime \(2\) splits in \(K_0\) and both primes above it ramify in \(E\). So \(\log\frac{\operatorname{rd}_E}{\sqrt7}=\log2\sqrt2=1.0397208\) and \(\log\Omega=1.4265020-1.0397208=0.3867812\).

The class-mean identity has been checked to 30 digits for twelve primes \(7\le d\le83\) ([the computations](#/computations?at=cm-period)), and the Chowla–Selberg form for fifteen fundamental discriminants, \(d=7,23,47,71,163\) among them ([the computations](#/computations?at=chowla-selberg)).

## Role in this problem

The constant appears twice on the size side. In (A4) the tops contribute \(m\,a_\tau\log\Omega\) with a minus sign, through the height of the period map ([[period-map-height]]); in the covolume bound the flat sections contribute \(\tfrac{p-q}2\log\Omega\) per embedding ([[cusp-form-covolume-bound]]). On the divisibility side the same number \(\frac{L'}L(1,\chi)\) sits in the main term of the [[inert-prime-identity]], and the two occurrences cancel ([[main-term-cancellation]]): this cancellation is why the method can work at all. The number \(v=\tfrac12\operatorname{rd}_E\) enters (A4) through \(\log\Omega\) and the count of levels (A6) with the opposite sign, so it drops out of the conclusion; it must still be the same \(v\) on both sides, which is why the period of the host field and not only that of \(K_0\) appears. The constant \(\Gamma_P\) of the Gram bounds on the archimedean side is unrelated to \(\Omega\) ([[near-orthogonality-theorem-s]]).

## Sources

- Chowla–Selberg 1967 (the product of periods of a class group; the class sum and its expression by values of \(\Gamma\), §12); Siegel 1961, Lang 1987 (Kronecker's first limit formula); Neukirch 1999 (the tower formula for discriminants).
- paper-adriazola-route §4.6 (\(\log\Omega=\gamma+\log\frac\pi v-\operatorname{Re}\frac{L'}L(1,\chi_d)\) is a period, the archive's mean-period statement is the formula of Chowla and Selberg, and it cancels against Proposition 5.1; the period entering the covolume bound is that of \(\mathbb Q(\sqrt{-d})\)).
- paper-jaswal-zenodo §4.1 (the formula for \(\log\Omega\) with \(\operatorname{rd}_E\); the class-mean identity in the form \(\frac1h\sum_{\mathfrak c}\log(N(\mathfrak a\mathfrak c)^6|\Delta(L_{\mathfrak c})|)=12\log2\pi-6\log d+6\gamma-6\frac{L'}L(1,\chi_{-d})\); the form \(\log\Omega=\frac{L'}L(0,\chi_{-d})-\log(\operatorname{rd}_E/d)\)), Table 3 step 9 (the evaluation by values of \(\Gamma\) is not proved in the archive).
- paper-rubinstein-zeta §I.7, (I.33)–(I.34) (\(\Omega\) and \(\Omega_E\); \(\Omega=\Gamma(\frac14)^4/(4\pi^2)\) for \(\mathbb Q(i)\)), Part II §6.6, (6.3) (\(v=\operatorname{rd}_E/2\)).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/BlockTheory/GlobalSignature/MeanPeriodLogarithms.lean` (`MeanPeriodAt`, `MeanPeriod`, `logOmVal_eq`); `Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/IsDiscriminantTwelfthRootOfIdealLattice.lean` (`logOmVal`, `area`, `lamOf`, `IsCurveIdeal`, `IsDiscriminantTwelfthRootOfIdealLattice`, `lamConj`, `DataIn`, `mmM`, `ellT`, `logMet`, `meanLogOm`); `Formalism/LocalToGlobal/KernelLattices/ColumnData.lean` (`chK`, `logDerivativeAtOne`); `Development/AbelianVarietyTheory/Proofs/DivisorProofs/MeanLogPeriodChowlaSelbergStatement.lean` (`meanLogPeriod_chowlaSelberg`); `Development/AbelianVarietyTheory/Proofs/DivisorProofs/ClassMeanLogNormDiscChowlaSelbergStatement.lean` (`classMean_log_norm_disc_chowlaSelberg`).
- Numbers: the values of \(\Gamma\), \(\eta\) and \(L'/L\) to 30 digits with mpmath.
