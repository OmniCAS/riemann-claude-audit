## Statement

The main line charges each derivative the size \(s_\infty(j)=\log j!+j\log(M/\Omega)\), where the constant \(\Omega\) is a mean period of CM elliptic curves ([[total-remainder]]). This page gives three equivalent expressions for it. Notation: \(d\equiv7\pmod8\) is a prime (so \(d\equiv3\pmod4\) and \(d>3\)), \(K=\mathbb Q(\sqrt{-d})\) has class number \(h\), \(\chi=\chi_{-d}=(\tfrac\cdot d)\); \(E\supseteq K\) is a CM field with root discriminant \(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\), and in the main line \(E=K(\zeta)\) with \(\zeta\) a primitive root of unity of order \(q_1\) ([[sizes-of-data]]). For a reduced form \(Q=(a,b,c)\) of discriminant \(-d\) write \(\tau_Q=\frac{-b+i\sqrt d}{2a}\) and \(y_Q=\operatorname{Im}\tau_Q=\frac{\sqrt d}{2a}\).

**Definition.** The **CM period** is the positive number
\[
\Omega=\exp\Bigl(\gamma-\frac{L'}L(1,\chi)\Bigr)\frac{2\pi}{\operatorname{rd}_E}.
\]
Since \(\chi\) is real, \(\frac{L'}L(1,\chi)\) is real.

**Proposition** (three expressions for the CM period). In this notation,
\[
\begin{aligned}
\text{(i)}\quad \log\Omega&=\frac1h\sum_Q\log\bigl(4\pi y_Q\,|\eta(\tau_Q)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d},\\
\text{(ii)}\quad \log\Omega&=\frac1h\sum_{m=1}^{d-1}\chi(m)\log\Gamma\Bigl(\frac md\Bigr)-\log\operatorname{rd}_E,\\
\text{(iii)}\quad \log\Omega&=\frac{L'}L(0,\chi)-\log\frac{\operatorname{rd}_E}d .
\end{aligned}
\]
In particular \(\Omega=\operatorname{rd}_E^{-1}\prod_{m=1}^{d-1}\Gamma(m/d)^{\chi(m)/h}\). For \(E=K\), \(\operatorname{rd}_E=\sqrt d\) and \(\Omega\) is the geometric mean over the ideal classes of \(4\pi y_Q|\eta(\tau_Q)|^4\), the **mean CM period** of \(K\); for a larger \(E\) it is divided by \(\operatorname{rd}_E/\sqrt d\), the contribution of the relative different \(\mathfrak D_{E/K}\).

## Proof

All three expressions come from the computation on [[chowla-selberg-formula]]. (i) is the class mean (KLF) there: \(\frac1h\sum_Q\log(4\pi y_Q|\eta(\tau_Q)|^4)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi)\); then use \(\log\frac{2\pi}{\operatorname{rd}_E}=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\).

(ii) The logarithm of the Chowla–Selberg formula, with \(w=2\) roots of unity, says that the class mean equals \(-\tfrac12\log d+\frac1h\sum_m\chi(m)\log\Gamma(m/d)\). Substitute this in (i) and use \(-\tfrac12\log d-\log\frac{\operatorname{rd}_E}{\sqrt d}=-\log\operatorname{rd}_E\).

(iii) The second step of the proof of the Chowla–Selberg formula derives \(\frac{L'}L(1,\chi)=\gamma+\log\frac{2\pi}d-\frac{L'}L(0,\chi)\) from the functional equation of \(L(s,\chi)\). Substituting in the definition gives \(\log\Omega=\log\frac{2\pi}{\operatorname{rd}_E}-\log\frac{2\pi}d+\frac{L'}L(0,\chi)\), which is (iii). ∎

The relative different enters through the transitivity of discriminants: \(|\operatorname{disc}E|=d^{[E:K]}\,N_{E/\mathbb Q}(\mathfrak D_{E/K})\), and taking the logarithm of the root of order \([E:\mathbb Q]=2[E:K]\) gives \(\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K})\).

### The period as the scale of Taylor series

The main line defines \(\Omega\) by the formula of the definition (with \(\operatorname{Re}\frac{L'}L\)) and reads it as the scale of the Taylor series of theta functions. Take a CM lattice \(\mathcal E_0\) with lattice \(\Omega_0\mathcal O_K\). By the form of [[chowla-selberg-formula]] used in the main line, there is a number \(u\), a unit at every \(p\)-adic place, with \(\operatorname{area}(\mathcal E_0^\sigma)|\sigma(u)|^2=\pi e^{c}\frac{2\pi}{\sqrt d}\) (\(c=\gamma-\frac{L'}L(1,\chi)\)) for every automorphism \(\sigma\) over \(K\); and by the Weil data of \(E\) the vacuum root \(s_0\) satisfies \(|\sigma(s_0)|^2=\operatorname{rd}_E/\sqrt d\) ([[weil-data-e]]). Let the scale be \(\mathsf a=\frac{s_0}u\sqrt{2\pi/\sqrt d}\,\big/\,\Omega_0\). Since \(\operatorname{area}(\Omega_0\mathcal O_K)=|\Omega_0|^2\sqrt d/2\),
\[
|\mathsf a|^2=\frac{\operatorname{rd}_E}{\sqrt d}\cdot\frac{|\Omega_0|^2\sqrt d/2}{\pi e^{c}\cdot2\pi/\sqrt d}\cdot\frac{2\pi/\sqrt d}{|\Omega_0|^2}=\frac{\operatorname{rd}_E}{2\pi e^{c}}=\Omega^{-1},
\]
and likewise at every conjugate. So \(\Omega\) is a period averaged over all Galois conjugates: the conjugates of \(u\) scale all conjugate lattices at once to the mean area given by (KLF), and the factor \(\operatorname{rd}_E/\sqrt d\) comes from the relative different.

## Examples

\(d=7\): \(h=1\), the only reduced form is \((1,1,2)\), \(\tau=\frac{-1+i\sqrt7}2\); \(\chi(m)\) is \(1\) at \(m=1,2,4\) and \(-1\) at \(m=3,5,6\). The class mean is \(1.4265019668\), so the mean CM period of \(\mathbb Q(\sqrt{-7})\) is
\[
\Omega_{K}=\frac1{\sqrt7}\,\frac{\Gamma(\frac17)\Gamma(\frac27)\Gamma(\frac47)}{\Gamma(\frac37)\Gamma(\frac57)\Gamma(\frac67)}=e^{1.4265019668}=4.1641075 .
\]
Expression (iii) can be checked: \(\frac{L'}L(0,\chi_{-7})=0.4535468923\), and \(0.4535468923+\tfrac12\log7=1.4265019668\).

The effect of a larger \(E\). The field \(E=K(\zeta)\) of the main line is a cyclotomic extension of \(K\); the smallest analogue is \(E=K(\zeta_4)=\mathbb Q(\sqrt{-7},i)\). It is a Galois CM field of degree \(4\) with \(|\operatorname{disc}E|=4\cdot7\cdot28=784\) (the absolute value of the product of the discriminants of the three quadratic subfields \(\mathbb Q(i)\), \(\mathbb Q(\sqrt{-7})\), \(\mathbb Q(\sqrt7)\)), so \(\operatorname{rd}_E=784^{1/4}=2\sqrt7=5.2915\). Transitivity gives \(N(\mathfrak D_{E/K})=784/49=2^4\): the prime \(2\) splits in \(K\), and both primes above it ramify in \(E\). Hence \(\log\frac{\operatorname{rd}_E}{\sqrt7}=\log2=0.6931472\) and \(\log\Omega=1.4265020-0.6931472=0.7333548\).

The class-mean identity has been computed to 30 digits for the twelve primes \(d\equiv3\pmod4\), \(7\le d\le83\) (the identity holds for these too; [the computations](#/computations?at=cm-period)), and the product form of Chowla–Selberg for fifteen fundamental discriminants, among them \(d=7,23,47,71,163\) ([the computations](#/computations?at=chowla-selberg)).

## Role in this problem

\(\Omega\) enters the size side of the main line: a derivative of order \(j\) is charged \(s_\infty(j)=\log j!+j\log(M/\Omega)\), because the squared modulus of the scale of the Taylor series is \(\Omega^{-1}\) (previous subsection, [[tight-frames]], [[jets]]). The sizes of the data give \(x^{-13}\le\Omega\le1\), hence \(20\log b\le\log(M/\Omega)\le23\log b\) ([[sizes-of-data]]). On the divisibility side, the constant \(c_1\) of the prime remainder \(R_1\) contains the same \(\frac{L'}L(1,\chi)\): \(\log(M/\Omega)=1+c_1+\log(M\operatorname{rd}_E/2\pi)\), so \(c_1\) cancels in \(s_\infty(a)-s_{\mathrm{main}}\) and no \(\frac{L'}L(1,\chi)\) is left in the main amount ([[total-remainder]], [[archimedean-size]]).

## Sources

- Chowla–Selberg 1967 (the product of periods over the class group; the class sum and its expression by values of \(\Gamma\), §12); Siegel 1961, Lang 1987 (Kronecker's first limit formula); Neukirch 1999 (transitivity of discriminants).
- Lean (commit `72fead10`): `New/Reduction/Data/FieldsAndPlaces.lean` (`New.Parameters.bigOmega`: the definition of \(\Omega\)); `New/Derivatives/Vacuum/TightFrames.lean` (`New.Parameters.jetScale`) and `New/Derivatives/Vacuum/Scale.lean` (`New.Parameters.norm_jetScale_sq`: \(|\mathsf a|^2=\Omega^{-1}\)); `Lib/General/NumberTheory/ImaginaryQuadraticField.lean` (`New.chowlaSelbergConst`); `Lib/CM/ChowlaSelberg.lean` (`New.CMLattice.chowla_selberg`); `New/Derivatives/Field/WeilData.lean` (`New.Parameters.norm_gal_vacuumRoot`).
- Liu, *The Rhythm of Primes*, §13.2, Proposition 13.1, p. 60; §10.3, Proposition 10.12, p. 44; Appendix B.9, Theorem B.21, p. 466.
- Numerical values: \(\Gamma\), \(\eta\) and \(L'/L\) computed with mpmath to 30 digits.
