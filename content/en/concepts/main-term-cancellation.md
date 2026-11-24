## Statement

The conclusion of the [[seven-inequalities]] is that the sum \(S\) over inert primes is at most the main term \(\mathrm{Main}\) plus errors. [[balance-identity|The balance identity]] writes \(S\) as another main term plus the Fourier side. The two main terms are the same, so after subtraction nothing of them is left, and only the Fourier side remains, bounded by the errors. Notation as on the two pages just cited: for a fixed translate, \(S=\sum_\tau \sum_{j=1}^m\mathrm{ASK}(a_\tau,\tau,w_j)\), where \(w_j\colon\Phi\to(0,\infty)\) are the nodes of the \(j\)-th lift.

Proposition 1 (cancellation of the main terms). Suppose the data of the accounting satisfy (A1)–(A7) and \(\lambda_1=\operatorname{Re}\ell(\chi_C)\). Then \(\mathrm{Main}=\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}(a_\tau,w_j)\), and so the **gap** satisfies
\[
\sum_{\tau}\sum_{j=1}^m\bigl(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}\bigr)(a_\tau,\tau,w_j)=\sum_\tau \sum_{j=1}^m\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_j)\le e_1+e_2+e_3+e_4+e_5+Ae_6+e_7 .
\]
In the quadratic case (\(H\) trivial, each lift with the same node at every place, \(\ell(\chi_C)=\frac{L'}L(1,\chi)\), \(\chi=(\tfrac\cdot d)\)), the left side is
\[
\sum_\tau \sum_{j=1}^mw_j\bigl(G-G_\chi\bigr)\Bigl(\frac{a_\tau}{w_j}\Bigr).
\]

The main terms cancel completely because \(\lambda_1\) equals \(\operatorname{Re}\ell(\chi_C)\). \(\lambda_1\) comes from the side of size: it sits in the CM period \(\log\Omega\) of (A4). \(\ell(\chi_C)=\frac{L'}L(1,\chi_{-d})\) comes from the side of divisibility: it is the constant in the main term of the inert-prime identity. The next proposition says why the two are the same number.

Proposition 2 (the CM period). Let \(d>3\) be a prime with \(d\equiv3\pmod4\), \(h\) the class number of \(\mathbb Q(\sqrt{-d})\), \((a,b,c)\) running over the reduced quadratic forms of discriminant \(-d\), \(z=\frac{-b+i\sqrt d}{2a}\), \(\eta\) the Dedekind eta function and \(\chi_{-d}=(\tfrac\cdot d)\). Then
\[
\frac1h\sum_{(a,b,c)}\log\bigl(4\pi\operatorname{Im}z\,|\eta(z)|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi_{-d}).
\]
If \(E\supseteq K_0=\mathbb Q(\sqrt{-d})\) is a number field, \(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\) its root discriminant and \(\mathfrak D_{E/K_0}\) the relative different, then
\[
\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}\bigl(\mathfrak D_{E/K_0}\bigr).
\]
The first formula is Kronecker's limit formula averaged over the ideal classes and the second is the tower formula for discriminants; both are classical {{status:classical}}.

The route takes \(v=\tfrac12\operatorname{rd}_E\) (\(E\) the host field) and \(\lambda_1=\operatorname{Re}\frac{L'}L(1,\chi_{-d})\), so that
\[
\log\Omega=\gamma+\log\frac{2\pi}{\operatorname{rd}_E}-\operatorname{Re}\frac{L'}L(1,\chi_{-d})
=\frac1h\sum\log\bigl(4\pi\operatorname{Im}z\,|\eta(z)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d}:
\]
the geometric mean over the ideal classes of the periods of the CM curve, minus the contribution of the relative different.

## Proof

Proposition 1. By definition \(\mathrm{MAIN}(a_\tau,w_j)=a_\tau\bigl(\log a_\tau-1-\gamma+\ell(\chi_C)-\frac1f\sum_\rho\log w_j(\rho)\bigr)\), whose real part, when \(\operatorname{Re}\ell(\chi_C)=\lambda_1\), is exactly the \((j,\tau)\) term of \(\mathrm{Main}\). \(\mathrm{ASK}\) is real, and by the balance identity \(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}=\operatorname{Re}(\mathrm{ASK}-\mathrm{MAIN})=\operatorname{Re}\mathrm{De}\). Summing over \(z,j\), the left side is \(S-\mathrm{Main}\), which the theorem of [[seven-inequalities]] bounds by the sum of the errors. The formula in the quadratic case is the first example of [[balance-identity]].

Proposition 2, first formula. Kronecker's first limit formula: for \(\operatorname{Im}z>0\),
\[
E(z,s)=\sum_{(m,n)\ne(0,0)}\frac{(\operatorname{Im}z)^s}{|mz+n|^{2s}}=\frac\pi{s-1}+2\pi\Bigl(\gamma-\log2-\log\bigl(\sqrt{\operatorname{Im}z}\,|\eta(z)|^2\bigr)\Bigr)+O(s-1).
\]
A reduced form \((a,b,c)\) satisfies \(a\,|x+yz|^2=ax^2-bxy+cy^2\) (expand, using \(c=(b^2+d)/4a\)), and \(a\operatorname{Im}z=\frac{\sqrt d}2\). Ideal classes correspond one-to-one to reduced forms, and \(\mathbb Q(\sqrt{-d})\) has \(w=2\) roots of unity, so
\[
\zeta_{K_0}(s)=\frac1w\sum_{(a,b,c)}\ \sum_{(x,y)\ne(0,0)}\bigl(ax^2-bxy+cy^2\bigr)^{-s}=\frac1w\Bigl(\frac2{\sqrt d}\Bigr)^{s}\sum_{(a,b,c)}E(z,s).
\]
On the other hand \(\zeta_{K_0}(s)=\zeta(s)L(s,\chi_{-d})=\frac{L(1)}{s-1}+\gamma L(1)+L'(1)+O(s-1)\), with \(L=L(\cdot,\chi_{-d})\). Insert \((2/\sqrt d)^s=\frac2{\sqrt d}\bigl(1-(s-1)\log\frac{\sqrt d}2+\cdots\bigr)\) on the right and compare Laurent expansions: the residues give the class number formula \(L(1)=\frac{2\pi h}{w\sqrt d}\) ([[quadratic-character-field]]); the constant terms, divided by \(L(1)\), give
\[
\gamma+\frac{L'}L(1)=2\gamma-2\log2-\log\frac{\sqrt d}2-\frac1h\sum\log\bigl(\operatorname{Im}z\,|\eta(z)|^4\bigr),
\]
that is \(\frac{L'}L(1)=\gamma-\log2-\tfrac12\log d-\frac1h\sum\log(\operatorname{Im}z|\eta|^4)\). Adding \(\log4\pi\) to both sides and rearranging gives the first formula.

Proposition 2, second formula. The tower formula for discriminants: \(|\operatorname{disc}E|=|\operatorname{disc}K_0|^{[E:K_0]}\,N_{K_0/\mathbb Q}(\mathfrak d_{E/K_0})\), and the norm of the relative discriminant equals the norm \(N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\) of the relative different. Taking logarithms and dividing by \([E:\mathbb Q]=2[E:K_0]\): \(\log\operatorname{rd}_E=\tfrac12\log d+\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\).

The two forms of \(\log\Omega\): \(\log\frac{2\pi}{\operatorname{rd}_E}=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\); insert the first formula.

## Examples

\(d=7\): \(h=1\), the only reduced form is \((1,1,2)\), and \(z=\frac{-1+i\sqrt7}2\). The left side computes to \(1.42650196678950\); the right side is \(\gamma+\log\frac{2\pi}{\sqrt7}-0.0156356899937=1.42650196678950\). \(d=23\): \(h=3\), reduced forms \((1,1,6)\) and \((2,\pm1,3)\), \(\frac{L'}L(1,\chi_{-23})=-0.422120948038\), and both sides equal \(1.26946657138475\). For the twelve primes \(7\le d\le83\), computed with 30 significant digits, the two sides differ by at most \(10^{-30}\), and the class number formula checks in every case ([the computations](#/computations?at=cm-period)).

The same derivation works for the discriminant \(-4\) (\(\mathbb Q(i)\), \(w=4\), \(z=i\)) and gives a familiar value: \(|\eta(i)|^4=\Gamma(\tfrac14)^4/(16\pi^3)\), so \(4\pi|\eta(i)|^4=\Gamma(\tfrac14)^4/(4\pi^2)\), and the first formula becomes \(\frac{L'}L(1,\chi_{-4})=\gamma+2\log2+3\log\pi-4\log\Gamma(\tfrac14)=0.24561\).

What remains after the cancellation. Take \(d=7\), \(a=10^4\) and one node \(w=1\): \(S=76493.871\), the main term is \(76487.604\), and the gap is \(w(G-G_\chi)(10^4)=6.267\) ([[inert-prime-identity]]). The main term and \(S\) are of the order of \(a\log a\), the gap only of the order of \(\sqrt a\).

## Role in this problem

The side of divisibility (the inert primes) and the side of size (the CM period) produce the same linear term, and this is why the method can work at all. If \(\lambda_1\ne\operatorname{Re}\ell(\chi_C)\), the gap would acquire an extra term \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,mA\); after division by the total weight \(N_Tmb\) of the samples it is about \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,x\), disastrous against the \(x^{1/2+O(\varepsilon)}\) to be proved. The constant \(v\) must also be consistent: it enters (A4) through \(\log\Omega\) and (A6) through the count of levels with opposite signs, and drops out of the conclusion. So the size estimate must use the period \(\Omega\) of the host field (\(v=\tfrac12\operatorname{rd}_E\)) and not only the period of the CM curve over \(K_0\) (\(v=\tfrac12\sqrt d\)): the two differ by the contribution \(\log(\operatorname{rd}_E/\sqrt d)\) of the relative different, and if only one side used it, every derivative would carry this constant, again leaving an error of order \(x\).

After the cancellation, the conclusion of the accounting is an upper bound for the gap. On the route this bound is absorbed, under the sizes of the scale, into one error bracket ([[three-error-shapes]]); the core inequality then averages over translates and tops and turns the gap into an upper bound for \(G_{\operatorname{cyc}\psi}(x)\) ([[core-inequality]], [[gap-bound-top-inequality]]). The proof of the first formula of Proposition 2 works for every fundamental discriminant (the number \(w\) of roots of unity enters the residue and the constant term alike and cancels); combined with Lerch's formula and the functional equation it gives the [[chowla-selberg-formula]], and the constant it produces on the size side is on [[cm-mean-period]].

## Sources

- Siegel 1961, Lang 1987: Kronecker's first limit formula; the tower formula for discriminants in Neukirch 1999.
- paper-adriazola-route §4.1 Proposition 4.2 and (4.9) (the cancellation of the main terms in the model with \(\lambda_1=0\)), §4.6 (\(\log\Omega\) is a period, the archive's Chowla–Selberg formula, cancelling against the same logarithmic derivative in Proposition 5.1).
- paper-rubinstein-zeta §I.7 ((I.33), (I.34): \(\Omega\) and \(\Omega_E\), and that the two sides produce the same linear term is why the method works), Part II §6.6 ((6.3): \(v=\operatorname{rd}_E/2\)).
- alpoge-lean-archive: `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`MAIN`, `AskMainBalance`); `Formalism/SizeWindowBrackets/SChain.lean` (`Ident`: \(\lambda_1=\operatorname{Re}\ell(\chi_C)\); `CoreTopEach`); `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean` (`ch_top_main_eq`, `ch_top`); `Formalism/RankGapBounds/MeanBoundSecondForm.lean` (`Data.logOm`, `Data.Main`).
- Numerical values: \(\eta\) through the \(q\)-Pochhammer symbol, \(\frac{L'}L(1,\chi)\) from the Laurent expansion of the Hurwitz zeta function at \(s=1\), 30 significant digits.
