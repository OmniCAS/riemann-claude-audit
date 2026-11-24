## Statement

[[bookkeeping-lemma|The bookkeeping lemma]] bounds the gap by the sum \(\mathcal R\) of eight explicit errors. This page shows that under the sizes of the scale these errors are absorbed by one bracket; that after division by the total weight of the samples the bracket has four shapes; and that two of them balance at \(m\approx\sqrt x\), which is where the exponent \(\tfrac12\) of the window inequality comes from. Notation as on [[bookkeeping-lemma]], with \(n=|H|\), \(N_T\) the number of tops, \(N_2=|T_2|\) the size of the thick set, and \(\delta_2=N_2/n\).

Proposition 1 (absorbing the errors). Let \(e_D,e_L,c_F\ge0\), let the other constants of the system lie in \([0,K]\), and suppose the **error windows**: \(x\ge1\), \(0<\varepsilon\le1\), \(b\ge1\), \(xb\le a\), \(N_T\ge1\), \(m\le x^{1/2+\varepsilon/2}\), \(xm\le k\), \(1\le k\le\min(a,x^{e_K})\), \(0\le L,L_a\le2x^\varepsilon\), \(0\le kb'\le a\), \(0\le X''\le a\), \(0\le a_\tau\le2a\), \(B_0,N_c\ge0\), \(\log|W|\le(k-3)\log2\), \(\bar\delta\le\tfrac12\), \(\bar\eta,\bar e\ge0\), and \((\bar\eta+4\sqrt{\bar e})x^{c_F}b\le Kx^\varepsilon N_Ta\). Suppose also that \(x\) is large: \(\log x\le x^\varepsilon\) and \(200(1+K)^2(1+c_F)(1+e_K)\le x^\varepsilon\). Then
\[
\mathcal R\le x^{(e_D+e_L+3)\varepsilon}\,\mathcal E,\qquad \mathcal E=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m(B_0+N_c).
\]

On the route \(B_0=2nmb\,x^\varepsilon\) and \(N_c=N_2kb\,x^{2\varepsilon}/n^2\), so \(\mathcal E\) becomes the **error bracket**
\[
\mathcal B=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m\Bigl(2nmb\,x^{\varepsilon}+\frac{N_2kb\,x^{2\varepsilon}}{n^2}\Bigr).
\]

Proposition 2 (the arithmetic of the sizes). Let \(x\ge3\), \(\varepsilon>0\), \(C\ge0\), integers \(n,N_T,N_2,m\ge1\) and reals \(a,b,k>0\) with
\[
a\le2xb,\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad x^{-\varepsilon}n\le N_2\le n,\quad x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad x^{3\varepsilon/8}\ge26 .
\]
Then
\[
x^{C\varepsilon}\mathcal B\le\frac{10}{13}\,x^{1/2+(C+3)\varepsilon}\cdot N_Tmb\,\frac{\delta_2}2 .
\]

Corollary (the four error shapes). Under the conditions of Proposition 2, after division by the total weight \(N_Tmb\) of the samples, the four terms of \(\mathcal B\) are at most
\[
\frac{2x}m,\qquad\frac{2xm}k,\qquad4m\,x^{9\varepsilon/8},\qquad\frac{k\,x^{2\varepsilon}}{nN_T}.
\]
The first and third balance at \(m\approx\sqrt x\); \(xm\le k\) keeps the second below \(2\); and \(k\le n^2x^{1/2-\varepsilon}\) keeps the fourth below \(2x^{1/2+9\varepsilon/8}\).

## Proof

Proposition 1. Write \(Q=x^{(e_D+e_L+3)\varepsilon}\). From the windows: \(A=\sum_\tau a_\tau\le2N_Ta\); \(m/k\le1/x\le1\); \(mb\le xb\le a\) (since \(m\le x^{1/2+\varepsilon/2}\le x\)); \(b'\le a/k\); \(\mathcal E\ge N_Ta\ge a\ge xb\ge1\); \(\log k\le e_K\log x\le e_Kx^\varepsilon\). From \(200(1+K)^2(1+c_F)(1+e_K)\le x^\varepsilon\), each of \(K\), \(K^2\) and \(1\) is at most \(x^\varepsilon/200\). The eight terms, one by one:

1. \(Ac_T(L_a+m^2L_a/k)\le2N_Ta\cdot K\cdot2x^\varepsilon(1+m^2/k)\le4Kx^\varepsilon\mathcal E\le0.02\,x^{2\varepsilon}\mathcal E\).
2. \(e_4\le2Kx^\varepsilon N_Ta+Kx^{e_D\varepsilon}m(B_0+N_c)\le(0.01\,x^{2\varepsilon}+0.005\,x^{(e_D+1)\varepsilon})\mathcal E\).
3. \(c_EmB_0\le K\mathcal E\le0.005\,x^\varepsilon\mathcal E\).
4. \(c_MN_TaL_a(1+m/k)\le4Kx^\varepsilon N_Ta\le0.02\,x^{2\varepsilon}\mathcal E\).
5. \(\log|W|\le k\le a\le\mathcal E\le0.005\,x^\varepsilon\mathcal E\).
6. \(\mathcal L=c_LN_Tmb\,x^{e_L\varepsilon}\le Kx^{e_L\varepsilon}N_Ta\le0.005\,x^{(e_L+1)\varepsilon}\mathcal E\).
7. \(\bar{\mathcal L}\le K^2x^{e_L\varepsilon}N_Ta+K^2N_Tm^2\tfrac{2a}k\cdot2x^\varepsilon+Ka+1\le(K^2x^{e_L\varepsilon}+4K^2x^\varepsilon+K+1)\mathcal E\le(0.005\,x^{(e_L+1)\varepsilon}+0.02\,x^{2\varepsilon}+0.01\,x^\varepsilon)\mathcal E\).
8. By \(\bar\delta\le\tfrac12\) and the last window condition, the eighth term is at most \(8\log(1+x^{c_F})(\bar U+b)+2Kx^\varepsilon N_Ta\). Here \(\log(1+x^{c_F})\le\log2+c_F\log x\le(1+c_F)x^\varepsilon\); bounding the terms of \(\bar U\) in the same way, \(\bar U+b\le\bigl((8+2e_K)Kx^\varepsilon+5K+5K^2x^{e_L\varepsilon}x^\varepsilon+2\bigr)\mathcal E\le20(1+K)^2(1+e_K)x^{(e_L+1)\varepsilon}\mathcal E\). So the eighth term is at most \(160(1+K)^2(1+c_F)(1+e_K)x^{(e_L+2)\varepsilon}\mathcal E+2Kx^\varepsilon\mathcal E\le0.8\,x^{(e_L+3)\varepsilon}\mathcal E+0.01\,x^{2\varepsilon}\mathcal E\).

Every power of \(x\) that occurs is at most \(Q\) (\(x\ge1\), \(e_D,e_L\ge0\)), and the coefficients add up to \(0.915<1\), so \(\mathcal R\le Q\,\mathcal E\).

Proposition 2. Divide \(\mathcal B\) by \(N_Tmb\,\delta_2/2\) and bound the three terms. The first uses \(m/k\le1/x\) and \(1/\delta_2\le x^\varepsilon\):
\[
\frac{2a}{mb\,\delta_2}\Bigl(1+\frac{m^2}k\Bigr)=\frac{2a}{b\,\delta_2}\Bigl(\frac1m+\frac mk\Bigr)\le4x^{1+\varepsilon}\Bigl(x^{-1/2+\varepsilon}+\frac1x\Bigr)=4x^{1/2+2\varepsilon}+4x^\varepsilon .
\]
The second uses \(n/N_T\le2x^{\varepsilon/8}\): \(\frac{2m\cdot2nmb\,x^\varepsilon}{N_Tmb\,\delta_2}=\frac{4nm\,x^\varepsilon}{N_T\delta_2}\le8x^{1/2+21\varepsilon/8}\). The third uses \(N_2/\delta_2=n\) and \(k\le n^2x^{1/2-\varepsilon}\):
\[
\frac{2m\,N_2kb\,x^{2\varepsilon}}{n^2N_Tmb\,\delta_2}=\frac{2k\,x^{2\varepsilon}}{nN_T}\le\frac{2n\,x^{1/2+\varepsilon}}{N_T}\le4x^{1/2+9\varepsilon/8}.
\]
Each of the four bounds is at most its coefficient times \(x^{1/2+21\varepsilon/8}\), so the quotient is at most \(20x^{1/2+21\varepsilon/8}=20x^{-3\varepsilon/8}x^{1/2+3\varepsilon}\le\frac{20}{26}x^{1/2+3\varepsilon}\). Multiply by \(x^{C\varepsilon}\).

Corollary. \(\frac{N_Ta}{N_Tmb}\le\frac{2x}m\); \(\frac{N_Tam^2}{kN_Tmb}\le\frac{2xm}k\); \(\frac{m\cdot2nmb\,x^\varepsilon}{N_Tmb}=\frac{2nm\,x^\varepsilon}{N_T}\le4m\,x^{9\varepsilon/8}\); and \(\frac{mN_2kb\,x^{2\varepsilon}}{n^2N_Tmb}\le\frac{k\,x^{2\varepsilon}}{nN_T}\), using \(N_2\le n\) at the end. For the fourth term use further \(k\le n^2x^{1/2-\varepsilon}\) and \(n/N_T\le2x^{\varepsilon/8}\).

### The exponent ledger

Putting the steps together gives the exponent of the window inequality:

1. The bookkeeping lemma and Proposition 1: for every translate, the gap is at most \(x^{C\varepsilon}\mathcal B\) with \(C=e_D+e_L+3\). \(e_D\) comes from the error \(x^{e_D\varepsilon}\) of the divisibility inequality (A4), \(e_L\) from the \(x^{e_L\varepsilon}\) of the loss bound (A1), and \(3\) from absorbing logarithmic sizes and constants.
2. The core inequality ([[core-inequality]]) divides the gap by the weight \(N_Tmb\,\delta_2/2\) of the thick samples, with \(\delta_2\ge x^{-\varepsilon}\). By Proposition 2 this term is at most \(\tfrac{10}{13}x^{1/2+(C+3)\varepsilon}\); the other errors of the core inequality (thin nodes, moving the thick nodes, values near \(x\)) add at most \(\tfrac3{13}x^{1/2+(C+3)\varepsilon}\). So the combination of kept characters is at most \(x^{1/2+(C+3)\varepsilon}\) plus the absolute values of the bounded characters.
3. The bounded characters are the \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) with \((i,j)\ne(0,0)\), \(3o\) of them, counted as at most \(4o\), each at most \(x^{1/2+\varepsilon}\) ([the auxiliary pair of primes](#/book/h-primes)). Once \(x^\varepsilon\ge1+4o\), \(x^{1/2+(C+3)\varepsilon}+4o\,x^{1/2+\varepsilon}\le x^{1/2+(C+4)\varepsilon}\).

Hence \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\). On the route \(e_D=2\) and \(e_L=0\), and the exponent is \(\tfrac12+9\varepsilon\) ([[window-inequality]]). Since \(\varepsilon\) can be taken arbitrarily small, all that matters is that \(e_D\) and \(e_L\) are finite.

## Examples

Take \(\varepsilon=\tfrac1{100}\) and the sizes of [[rank-scale-relation]]. As powers of \(x\), the four shapes are: \(x/m\le x^{0.500625}\); \(xm/k\le2x^{-3.100625}\); \(m\,x^{9\varepsilon/8}\le2x^{0.51063}\); \(k\,x^{2\varepsilon}/(nN_T)\le4x^{4.62-2.08-2.07875}=4x^{0.46125}\). The final exponent is \(\tfrac12+9\varepsilon=0.59\).

The balance itself is an elementary minimisation: if a one-off cost is spread over \(m\) steps and each step costs \(x^\beta\), the total error \(E(m)=x/m+m\,x^\beta\) is smallest at \(m=x^{(1-\beta)/2}\), where it is \(2x^{(1+\beta)/2}\). For \(\beta=O(\varepsilon)\) this gives \(x^{1/2+O(\varepsilon)}\); for \(\beta=\tfrac13\) only \(x^{2/3}\).

![The error against the length of the chain](figures/error-balance.svg)

*Figure: \(\log_{10}E(m)\) against the length \(m\) of the chain for \(x=10^{24}\). With a cost \(1\) or \(x^{0.05}\) per step the minimum is close to \(x^{1/2}\); with a cost \(x^{1/3}\) per step it is of the order of \(x^{2/3}\). The minimisation over a grid is in the [computations](#/computations?at=error-shapes).*

## Role in this problem

The first shape \(x/m\) comes from errors paid once, in the sizes of the lattices at the two ends of the chain; the gain from divisibility is collected \(m\) times, so they are divided by \(m\). The third shape comes from the budget of each step (ranks, weights, denominators), which accumulates over the \(m\) steps. The two balance at \(m\approx\sqrt x\): this is the balance of the error \(\ell+2gq/M\) in [[stepanov-method]], with the length \(m\) of the chain in place of the order of vanishing \(M\) ([[rank-scale-relation]]). The second and fourth shapes are the costs of the auxiliary parameters \(k\) and \(n\): the first asks for \(k\) large, the second for \(k\) at most \(n^2x^{1/2}\), and the two are compatible only if \(H\) has at least \(\sqrt x\) elements.

The strength of the route lies in a square-root saving. Per sample, the main term and the local excess are both of the order of \(a\log x\approx xb\log x\), while the window inequality asks for a gap per sample of at most \(b\,x^{1/2+O(\varepsilon)}=a\,x^{-1/2+O(\varepsilon)}\). So the chain must save a factor \(x^{-1/2}\) on the excess at the inert primes relative to its own size: a square-root saving. [[balance-identity|The balance identity]] and [[main-term-cancellation|the cancellation of the main terms]] neither lose nor add anything; the whole saving comes from the seven inequalities holding for actual lattices, which the route claims in the later parts ([[seven-inequalities]]).

The same arithmetic also accounts for the exponent \(\tfrac23\), in two ways: if each lift cost \(x^\delta\) instead of \(x^{c\varepsilon}\), the balance would give \(\tfrac{1+\delta}2\), which is \(\tfrac23\) for \(\delta=\tfrac13\); if after normalisation the second cost were \(m^2\) instead of \(m\), then \(x/m+m^2\) would balance at \(m=x^{1/3}\), again giving \(\tfrac23\). No accounting that stops at \(\tfrac23\) has been found in the formalisation {{status:unverified}}. What they show is that the exponent is decided by how the cost of the chain grows with \(m\); why it grows only linearly is explained in [heights of the period maps and the CM period](#/book/a-heights).

## Sources

- paper-adriazola-route §4.1 ((4.10): the three shapes, and the exponent \(\tfrac{1+\delta}2\) for a cost \(x^\delta\)), §7.4 Proposition 7.4 and its proof, Corollary 7.5 and the remark after it on the four shapes, §6 (R3).
- paper-rubinstein-zeta §I.5 (the four errors of the main inequality (M)), §I.8 ((I.35): where the four errors come from, and the reading with \(m^2\)).
- paper-jaswal-zenodo §3.5, Remark 3.6 (\(x/m+m+\sqrt x\) and the two places where the exponent \(\tfrac12\) enters).
- alpoge-remark (a first accounting stalled at \(\tfrac23\)).
- alpoge-lean-archive: `Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean` (`ErrText`, `CErr`, `KBig`, `ErrWindows0`, `ErrWindows`, `LargeX`, `ErrorFormsUnderWindows`, `errorBracketSizeWindows`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean` (`errX5at_le`); `Formalism/SizeWindowBrackets/SChain.lean` (`BNBounds`, `RestSize`, `ChainTop`, `ChainAt`); `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean` (`ch_top`); `Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean` (`UpperTheory.Comparison₂.core_gm`).
