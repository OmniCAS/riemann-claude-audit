## Statement

The [[seven-inequalities]] treat the errors \(e_1,\dots,e_7\) as symbols. In the formal statements the accounting is done separately for every translate \(u_0\), the errors are explicit expressions, and bounding \(e_2\) and \(e_3\) needs a few further inequalities. This page writes out that full form and proves it. Words, tops and nodes are as on [[seven-inequalities]]; for fixed \(u_0\), \(W\) is its set of words, \(\Phi\) the sum over finite places and \(\Gamma\) the gain.

### Constants and data

The system of constants consists of ten real numbers: \(c_D,e_D\) for the inequality (A4), \(c_E\) for the local terms, \(c_H\) for the heights, \(c_T\) for the levels, \(c_M\) for the slopes of the base lattices, \(c_N\) for the slopes of the divided lattices, \(c_L,e_L\) for the loss, and \(c_F\) for the frame parameter. Besides the quantities of [[seven-inequalities]], the data include:

- the scale \(x,\varepsilon\) and \(a,b,b',k\) ([[rank-scale-relation]]); two logarithmic sizes \(L=\log b=x^\varepsilon\) and \(L_a\) (on the route \(L_a=\log(a\,\mathrm{rd}_E)=\log a+\log\mathrm{rd}_E\), where \(\mathrm{rd}_E\) is the root discriminant of the host field \(E\) ([[host]], [[discriminant-different]]); under the parameter choice of the route \(\log\mathrm{rd}_E\le L\));
- two size parameters \(B_0\) and \(N_c\): \(B_0\) is the budget of one step, and on the route \(B_0=2nmb\,x^\varepsilon\) and \(N_c=N_2kb\,x^{2\varepsilon}/n^2\);
- \(X''\), the scale tested by the smallest nodes, on the route \(X''=xnX'\);
- the maximal slopes \(\mu^N_{\max,u}\ge\mu^N_u\) and \(\mu^M_{\max,u}\) of each word, and the minimal slope \(\mu_{\min,C}\) of the target;
- \(\iota\), a local term at the finite places, whose components at the places bound, together with the colength terms \(\omega(w)\), the colength of the divided lattices;
- the parameters of the frame theorem ([[frame-theorem]]): the height parameter \(H_F\), and \(\delta,\eta,e\) with upper bounds \(\bar\delta,\bar\eta,\bar e\).

Put
\[
\mathcal L=c_LN_Tm\,b\,x^{e_L\varepsilon},\qquad \mathcal L_u=c_N\iota+c_NN_Tm\Bigl(\frac ak+b'\Bigr)\log T_u+c_NX''+1 .
\]
\(\mathcal L\) is the **loss budget** and \(\mathcal L_u\) the **slope loss** of the word \(u\). Further, \(s=\langle\mu^N-h\rangle\) (the weighted mean over the words), and \(u_F=\max_u(\mu^N_{\max,u}-h_u)-s\ge0\) (the **spread**).

### The eleven hypotheses

(H1) Positivity: \(x,b,k,v>0\), \(a,b'\ge0\), \(f>0\), \(a_\tau\ge0\), nodes \(>0\), \(d_u,T_u>0\), \(\mu^N_u\le\mu^N_{\max,u}\), \(c_N\ge0\), \(\bar\delta<1\), \(\bar\eta\ge0\), \(0\le\bar e\le\tfrac14\).

(H2) The inequality of height and target: (A4) with \(e_4=c_DN_TaL_a+c_Dm(B_0+N_c)x^{e_D\varepsilon}\). The formal statements call it the divisibility inequality (DIV), which is where the subscript \(D\) of the constants comes from; but (A4) itself compares the height of the period pairing with the slope of the target lattice, and divisibility enters the accounting only through the premise of (A3), the integrality \(B_u(N_u)\subset R^\vee\) ([[seven-inequalities]]).

(H3) Comparison of the local terms: \(|E_u-mAg|\le c_EmB_0\).

(H4) Comparison of the heights: \(\bigl|(h_u+A\log T_u)-(h_{u'}+A\log T_{u'})\bigr|\le c_H(N_TaL_a+mB_0)\).

(H5) Counting: (a) (A6) with \(e_6=c_T(L_a+m^2L_a/k)\); (b) \(\log T_u\le c_TmL\); (c) \(|\log T_u-\log T_{u'}|\le c_T\log k\).

(H6) Slopes of the base lattices: (a) \(\mu^M_u\ge-c_MN_TaL_a(1+m/k)\), which is (A7); (b) \(\mu^M_{\max,u}\le c_MN_TaL_a\).

(H7) Slopes of the divided lattices: (a) \(\mu^N_{\max,u}\le\mu^M_{\max,u}+\Gamma+\Phi-E_u+c_NmB_0\); (b) \(\mu^M_u+\Gamma+\Phi-E_u-\mathcal L_u\le\mu^N_u\), which is (A2) with \(e_2=\mathcal L_u\).

(H8) Losses: (a) \(\mathrm{ASK}-\Gamma\le\mathcal L\), which is (A1); (b) \(\iota\le\mathcal L\).

(H9) The frame inequality: if \(0\le\delta<1\), \(\eta\ge0\), \(0\le e\le\tfrac14\), \(s-\mu_{\min,C}\le H_F\) and \(H_F>0\), then
\[
s-\log|W|-\frac1{1-\delta}\Bigl(4u_F\log\Bigl(1+\frac{H_F}{u_F}\Bigr)+(\eta+4\sqrt e)\,H_F\Bigr)\le\mu_C ,
\]
which has the form of (A3) (the first term is \(0\) when \(u_F=0\)).

(H10) \(s-\mu_{\min,C}\le H_F\) and \(0<H_F\le x^{c_F}b\).

(H11) \(0\le\delta\le\bar\delta\), \(0\le\eta\le\bar\eta\), \(0\le e\le\bar e\).

### The conclusion

Theorem (the bookkeeping lemma). Under (H1)–(H11), \(\mathrm{ASK}\le\mathrm{Main}+\mathcal R\), where \(\mathrm{Main}\) is the main term of [[seven-inequalities]] and \(\mathcal R\) (the **total error**) is the sum of the eight terms
\[
\begin{array}{lll}
1 & Ac_T\bigl(L_a+m^2L_a/k\bigr) & =Ae_6,\ \text{from (H5a)}\\
2 & c_DN_TaL_a+c_Dm(B_0+N_c)x^{e_D\varepsilon} & =e_4,\ \text{from (H2)}\\
3 & c_EmB_0 & =e_5,\ \text{from (H3)}\\
4 & c_MN_TaL_a(1+m/k) & =e_7,\ \text{from (H6a)}\\
5 & \log|W| & \text{part of }e_3,\ \text{from (H9)}\\
6 & \mathcal L & =e_1,\ \text{from (H8a)}\\
7 & \bar{\mathcal L} & \text{a bound for }e_2,\ \text{from (H7b), (H8b), (H5b)}\\
8 & \frac1{1-\bar\delta}\Bigl(4\log(1+x^{c_F})(\bar U+b)+(\bar\eta+4\sqrt{\bar e})x^{c_F}b\Bigr) & \text{the rest of }e_3,\ \text{from (H9)–(H11)}
\end{array}
\]
where \(\bar{\mathcal L}\) is a uniform bound for the slope losses \(\mathcal L_u\) and \(\bar U\) a bound for the spread:
\[
\bar{\mathcal L}=c_N\mathcal L+c_NN_Tm\Bigl(\frac ak+b'\Bigr)c_TmL+c_NX''+1,
\]
\[
\bar U=c_MN_TaL_a\Bigl(2+\frac mk\Bigr)+2mc_EB_0+c_H(N_TaL_a+mB_0)+Ac_T\log k+c_NmB_0+\bar{\mathcal L} .
\]

The proof uses two auxiliary lemmas.

Lemma 1. Let \(H>0\). The function \(\phi(u)=u\log(1+H/u)\) (\(\phi(0)=0\)) is non-decreasing on \([0,\infty)\) and \(\phi(u)\le H\). If \(0\le u\le U\), \(0<H\le Xb\), \(X\ge1\) and \(b>0\), then \(\phi(u)\le(U+b)\log(1+X)\).

Lemma 2 (a bound for the spread). Under (H1) and (H3)–(H8), \(0\le u_F\le\bar U\).

## Proof

Lemma 1. \(\phi'(u)=\log(1+z)-\frac z{1+z}\) with \(z=H/u\), and \(\log(1+z)>\frac z{1+z}\) for \(z>0\) (both sides vanish at \(0\), and the derivative \(\frac1{1+z}\) of the left side exceeds the derivative \(\frac1{(1+z)^2}\) of the right side), so \(\phi\) increases. \(\log(1+z)\le z\) gives \(\phi(u)\le H\). With \(V=\max(U,b)\), \(\phi(u)\le\phi(V)=V\log(1+H/V)\le V\log(1+Xb/V)\le V\log(1+X)\le(U+b)\log(1+X)\).

Lemma 2. \(s\) is a weighted mean of the \(\mu^N_{u'}-h_{u'}\), so it lies between their minimum and maximum; by (H1), \(\mu^N_{\max,u}\ge\mu^N_u\), so \(u_F\ge0\), and
\[
u_F\le\max_{u,u'}\Bigl[(\mu^N_{\max,u}-h_u)-(\mu^N_{u'}-h_{u'})\Bigr].
\]
By (H7a) and (H7b), with \(\Gamma\) and \(\Phi\) cancelling,
\[
\mu^N_{\max,u}-\mu^N_{u'}\le\bigl(\mu^M_{\max,u}-\mu^M_{u'}\bigr)+(E_{u'}-E_u)+c_NmB_0+\mathcal L_{u'} .
\]
Term by term: by (H6), \(\mu^M_{\max,u}-\mu^M_{u'}\le c_MN_TaL_a(2+m/k)\); by (H3), \(E_{u'}-E_u\le2mc_EB_0\); by (H4) and (H5c), \(h_{u'}-h_u\le c_H(N_TaL_a+mB_0)+A\,|\log T_u-\log T_{u'}|\le c_H(N_TaL_a+mB_0)+Ac_T\log k\); by (H8b), (H5b) and \(c_N\ge0\), \(\mathcal L_{u'}\le \bar{\mathcal L}\). Adding gives \(\bar U\).

Theorem. For fixed \(u_0\), apply the theorem of [[seven-inequalities]] with
\[
e_1=\mathcal L,\quad e_{2,u}=\mathcal L_u,\quad e_3=\log|W|+\frac1{1-\delta}\Bigl(4u_F\log\Bigl(1+\frac{H_F}{u_F}\Bigr)+(\eta+4\sqrt e)H_F\Bigr),
\]
\(e_4,e_6,e_7\) as in (H2), (H5a), (H6a), and \(e_5=c_EmB_0\). The seven inequalities are, in order, (H8a), (H7b), (H9), (H2), the upper half of (H3), (H5a) and (H6a); the premises of (H9) follow from (H10), (H11) and the conditions \(\bar\delta<1\), \(\bar e\le\tfrac14\) of (H1). The conclusion is \(\mathrm{ASK}\le\mathrm{Main}+e_1+\langle e_2\rangle+e_3+e_4+e_5+Ae_6+e_7\). It remains to bound \(\langle e_2\rangle\) and \(e_3\). By (H8b) and (H5b), every \(\mathcal L_u\le \bar{\mathcal L}\), so \(\langle e_2\rangle\le \bar{\mathcal L}\). By (H11), \(\frac1{1-\delta}\le\frac1{1-\bar\delta}\), \(\eta\le\bar\eta\), \(\sqrt e\le\sqrt{\bar e}\); by (H10), \(H_F\le x^{c_F}b\); by Lemma 2 and Lemma 1 (with \(U=\bar U\), \(X=x^{c_F}\)), \(u_F\log(1+H_F/u_F)\le(\bar U+b)\log(1+x^{c_F})\). This gives terms 5 and 8.

## Examples

Lemma 1 in numbers. For \(H=10\): \(\phi(1)=\log11=2.398\), \(\phi(5)=5\log3=5.493\), \(\phi(10)=10\log2=6.931\), \(\phi(100)=100\log1.1=9.531\), increasing towards \(H=10\). With \(b=10\), \(X=1\), \(U=5\) the bound \((U+b)\log2=10.40\) exceeds \(\phi(5)\). So the entropy-like term \(4u_F\log(1+H_F/u_F)\) grows only linearly in \(u_F\) times a quantity of the order of \(\log x\), and not with \(H_F\).

The roles of the hypotheses among the [[seven-inequalities]]:

| hypothesis | counterpart among the seven | what the rest is for |
|---|---|---|
| (H8) | (a) is (A1) | (b) bounds \(\iota\) in \(e_2\) |
| (H7) | (b) is (A2) | (a) bounds the spread |
| (H9) | (A3) | — |
| (H2) | (A4) | — |
| (H3) | the upper half is (A5) | the lower half bounds the spread |
| (H5) | (a) is (A6) | (b) bounds \(e_2\), (c) bounds the spread |
| (H6) | (a) is (A7) | (b) bounds the spread |
| (H4) | — | bounds the spread |
| (H10), (H11) | — | the parameters of the frame theorem |
| (H1) | — | positivity |

## Role in this problem

The bookkeeping lemma is the form in which the accounting holds in the formalisation: under the eleven hypotheses, for every translate \(u_0\), the sum over inert primes is at most the main term plus \(\mathcal R\); the proof uses only arithmetic of real numbers and is given here in full. Through [[balance-identity|the balance identity]] its conclusion becomes an upper bound for the gap \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}\) ([[main-term-cancellation]]), and under the sizes of the scale the eight errors are absorbed by one bracket ([[three-error-shapes]]). The route claims the eleven hypotheses for actual lattices in the later parts; here they are hypotheses in the interface statements ([the interface statements and the existence of tied data](#/book/x-interface)).

Conversely, as soon as the sum over primes itself satisfies an inequality of the shape of the conclusion, one can complete the data to data satisfying all eleven hypotheses with the same visible quantities ([[tied-chain-condition]]) {{status:code-review}}. So the abstract hypotheses are no stronger than the conclusion; all the strength lies in the tie conditions, which ask the numbers to be lattice invariants of an actual chain of lifts ([[tied-chain-condition]]).

## Sources

- paper-adriazola-route §4.1 (the remark after Proposition 4.1 on the ten hypotheses of the archive), §6 (the comparison conditions among R1–R4).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/DataParams₂.lean` (the scale record `SizeData₂` of the final route and `SizeData₂.La`, that is \(L_a=\log(a\,\mathrm{rd}_E)\)); `Formalism/LocalRingCardinality/CoeNeZeroOfNotMem.lean` (`log_rdE_le_scL`); `Formalism/SizeWindowBrackets/SChain.lean` (`SizeData₂`, `DataCompletion`; the other scale record `SizesTextAt` there takes \(L_a=\log a+x^{\varepsilon/3}\)); `Formalism/RankGapBounds/MeanBoundSecondForm.lean` (`Consts`, `Data`, `Data.HidaSetting`, `Data.DIV`, `Data.HComp`, `Data.Slopes`, `Data.SlopeIneq`, `Data.HHBound`, `Data.FParams`, `Data.LoP`, `Data.uF`, `Data.Vvar`; the older variant `MeanBoundSecondForm`); `Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean` (`Lo5`, `QuotientSlopeBoundsWith`, `EComp5`, `Count5`, `LossBounds`, `MLo5`, `UBar5`, `ErrX5at`, `PointwiseBoundVariant`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean` (`each_unit_bound_statement`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean` (`exists_data_completion`).
