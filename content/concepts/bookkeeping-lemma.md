## 陈述

[[seven-inequalities|七个不等式]]把误差 \(e_1,\dots,e_7\) 当作符号。在形式化的陈述中，记账对每个平移 \(u_0\) 分别进行，误差是显式的表达式；为了界定 \(e_2\) 与 \(e_3\)，还要另外几条不等式。这一页写出这个完整形式并证明它。词、顶与节点的记号同 [[seven-inequalities]]；对固定的 \(u_0\)，\(W\) 是它的词集，\(\Phi\) 是有限位上的和，\(\Gamma\) 是增益。

### 常数与数据

常数系统由十个实数组成：不等式 (A4) 的 \(c_D,e_D\)，局部项的 \(c_E\)，高度的 \(c_H\)，水平的 \(c_T\)，基格斜率的 \(c_M\)，除过的格的斜率的 \(c_N\)，损失的 \(c_L,e_L\)，框架参数的 \(c_F\)。除 [[seven-inequalities]] 中的量之外，数据还包括：

- 尺度 \(x,\varepsilon\) 与 \(a,b,b',k\)（[[rank-scale-relation]]）；两个对数大小 \(L=\log b=x^\varepsilon\) 与 \(L_a\)（路线中 \(L_a=\log(a\,\mathrm{rd}_E)=\log a+\log\mathrm{rd}_E\)，其中 \(\mathrm{rd}_E\) 是宿主域 \(E\) 的根判别式（[[host]]、[[discriminant-different]]），在路线的参数选择下 \(\log\mathrm{rd}_E\le L\)）；
- 两个大小参数 \(B_0\) 与 \(N_c\)：\(B_0\) 是每一步的预算，路线中 \(B_0=2nmb\,x^\varepsilon\)，\(N_c=N_2kb\,x^{2\varepsilon}/n^2\)；
- \(X''\)，最小节点所检验的尺度，路线中 \(X''=xnX'\)；
- 每个词的最大斜率 \(\mu^N_{\max,u}\ge\mu^N_u\) 与 \(\mu^M_{\max,u}\)，以及目标格的最小斜率 \(\mu_{\min,C}\)；
- \(\iota\)：有限位上的一个局部项，它的各位分量与余长度项 \(\omega(w)\) 一起界定除过的格的余长度；
- 框架定理（[[frame-theorem]]）的参数：高度参数 \(H_F\)，以及 \(\delta,\eta,e\) 与它们的上界 \(\bar\delta,\bar\eta,\bar e\)。

记
\[
\mathcal L=c_LN_Tm\,b\,x^{e_L\varepsilon},\qquad \mathcal L_u=c_N\iota+c_NN_Tm\Bigl(\frac ak+b'\Bigr)\log T_u+c_NX''+1 .
\]
\(\mathcal L\) 是**损失预算**，\(\mathcal L_u\) 是第 \(u\) 个词的**斜率损失**。再记 \(s=\langle\mu^N-h\rangle\)（对词的加权平均），\(u_F=\max_u(\mu^N_{\max,u}-h_u)-s\ge0\)（**散布**，spread）。

### 十一条假设

(H1) 正性：\(x,b,k,v>0\)，\(a,b'\ge0\)，\(f>0\)，\(a_\tau\ge0\)，节点 \(>0\)，\(d_u,T_u>0\)，\(\mu^N_u\le\mu^N_{\max,u}\)，\(c_N\ge0\)，\(\bar\delta<1\)，\(\bar\eta\ge0\)，\(0\le\bar e\le\tfrac14\)。

(H2) 高度与目标的不等式：(A4)，其中 \(e_4=c_DN_TaL_a+c_Dm(B_0+N_c)x^{e_D\varepsilon}\)。形式陈述把这一条称为可除性不等式 (DIV)，常数的下标 \(D\) 由此而来；但 (A4) 本身比较的是周期配对的高度与目标格的斜率，可除性只通过 (A3) 的前提，即整性 \(B_u(N_u)\subset R^\vee\)，进入记账（[[seven-inequalities]]）。

(H3) 局部项的比较：\(|E_u-mAg|\le c_EmB_0\)。

(H4) 高度的比较：\(\bigl|(h_u+A\log T_u)-(h_{u'}+A\log T_{u'})\bigr|\le c_H(N_TaL_a+mB_0)\)。

(H5) 计数：(a) (A6)，其中 \(e_6=c_T(L_a+m^2L_a/k)\)；(b) \(\log T_u\le c_TmL\)；(c) \(|\log T_u-\log T_{u'}|\le c_T\log k\)。

(H6) 基格的斜率：(a) \(\mu^M_u\ge-c_MN_TaL_a(1+m/k)\)，即 (A7)；(b) \(\mu^M_{\max,u}\le c_MN_TaL_a\)。

(H7) 除过的格的斜率：(a) \(\mu^N_{\max,u}\le\mu^M_{\max,u}+\Gamma+\Phi-E_u+c_NmB_0\)；(b) \(\mu^M_u+\Gamma+\Phi-E_u-\mathcal L_u\le\mu^N_u\)，即 (A2)，\(e_2=\mathcal L_u\)。

(H8) 损失：(a) \(\mathrm{ASK}-\Gamma\le\mathcal L\)，即 (A1)；(b) \(\iota\le\mathcal L\)。

(H9) 框架不等式：若 \(0\le\delta<1\)，\(\eta\ge0\)，\(0\le e\le\tfrac14\)，\(s-\mu_{\min,C}\le H_F\)，\(H_F>0\)，则
\[
s-\log|W|-\frac1{1-\delta}\Bigl(4u_F\log\Bigl(1+\frac{H_F}{u_F}\Bigr)+(\eta+4\sqrt e)\,H_F\Bigr)\le\mu_C ,
\]
这是 (A3) 的形式（\(u_F=0\) 时第一项取 \(0\)）。

(H10) \(s-\mu_{\min,C}\le H_F\)，\(0<H_F\le x^{c_F}b\)。

(H11) \(0\le\delta\le\bar\delta\)，\(0\le\eta\le\bar\eta\)，\(0\le e\le\bar e\)。

### 结论

定理（簿记引理）。在 (H1)–(H11) 之下，\(\mathrm{ASK}\le\mathrm{Main}+\mathcal R\)，其中 \(\mathrm{Main}\) 是 [[seven-inequalities]] 的主项，\(\mathcal R\)（**总误差**）是下面八项之和：
\[
\begin{array}{lll}
1 & Ac_T\bigl(L_a+m^2L_a/k\bigr) & =Ae_6,\ \text{来自 (H5a)}\\
2 & c_DN_TaL_a+c_Dm(B_0+N_c)x^{e_D\varepsilon} & =e_4,\ \text{来自 (H2)}\\
3 & c_EmB_0 & =e_5,\ \text{来自 (H3)}\\
4 & c_MN_TaL_a(1+m/k) & =e_7,\ \text{来自 (H6a)}\\
5 & \log|W| & e_3\ \text{的一部分，来自 (H9)}\\
6 & \mathcal L & =e_1,\ \text{来自 (H8a)}\\
7 & \bar{\mathcal L} & e_2\ \text{的上界，来自 (H7b)、(H8b)、(H5b)}\\
8 & \frac1{1-\bar\delta}\Bigl(4\log(1+x^{c_F})(\bar U+b)+(\bar\eta+4\sqrt{\bar e})x^{c_F}b\Bigr) & e_3\ \text{的其余部分，来自 (H9)–(H11)}
\end{array}
\]
其中 \(\bar{\mathcal L}\) 是斜率损失 \(\mathcal L_u\) 的一致上界，\(\bar U\) 是散布的上界：
\[
\bar{\mathcal L}=c_N\mathcal L+c_NN_Tm\Bigl(\frac ak+b'\Bigr)c_TmL+c_NX''+1,
\]
\[
\bar U=c_MN_TaL_a\Bigl(2+\frac mk\Bigr)+2mc_EB_0+c_H(N_TaL_a+mB_0)+Ac_T\log k+c_NmB_0+\bar{\mathcal L} .
\]

证明用两个辅助引理。

引理 1。设 \(H>0\)。函数 \(\phi(u)=u\log(1+H/u)\)（\(\phi(0)=0\)）在 \([0,\infty)\) 上不减，且 \(\phi(u)\le H\)。若 \(0\le u\le U\)，\(0<H\le Xb\)，\(X\ge1\)，\(b>0\)，则 \(\phi(u)\le(U+b)\log(1+X)\)。

引理 2（散布的上界）。在 (H1)、(H3)–(H8) 之下，\(0\le u_F\le\bar U\)。

## 证明

引理 1。\(\phi'(u)=\log(1+z)-\frac z{1+z}\)，\(z=H/u\)；而 \(\log(1+z)>\frac z{1+z}\) 对 \(z>0\) 成立（两边在 \(0\) 处相等，左边的导数 \(\frac1{1+z}\) 大于右边的 \(\frac1{(1+z)^2}\)），所以 \(\phi\) 递增。\(\log(1+z)\le z\) 给出 \(\phi(u)\le H\)。令 \(V=\max(U,b)\)，则 \(\phi(u)\le\phi(V)=V\log(1+H/V)\le V\log(1+Xb/V)\le V\log(1+X)\le(U+b)\log(1+X)\)。

引理 2。\(s\) 是 \(\mu^N_{u'}-h_{u'}\) 的加权平均，介于最小值与最大值之间；由 (H1)，\(\mu^N_{\max,u}\ge\mu^N_u\)，所以 \(u_F\ge0\)，并且
\[
u_F\le\max_{u,u'}\Bigl[(\mu^N_{\max,u}-h_u)-(\mu^N_{u'}-h_{u'})\Bigr].
\]
由 (H7a) 与 (H7b)，\(\Gamma\) 与 \(\Phi\) 抵消：
\[
\mu^N_{\max,u}-\mu^N_{u'}\le\bigl(\mu^M_{\max,u}-\mu^M_{u'}\bigr)+(E_{u'}-E_u)+c_NmB_0+\mathcal L_{u'} .
\]
逐项估计：由 (H6)，\(\mu^M_{\max,u}-\mu^M_{u'}\le c_MN_TaL_a(2+m/k)\)；由 (H3)，\(E_{u'}-E_u\le2mc_EB_0\)；由 (H4) 与 (H5c)，\(h_{u'}-h_u\le c_H(N_TaL_a+mB_0)+A\,|\log T_u-\log T_{u'}|\le c_H(N_TaL_a+mB_0)+Ac_T\log k\)；由 (H8b)、(H5b) 与 \(c_N\ge0\)，\(\mathcal L_{u'}\le \bar{\mathcal L}\)。相加得 \(\bar U\)。

定理。对固定的 \(u_0\)，用 [[seven-inequalities]] 的定理，取
\[
e_1=\mathcal L,\quad e_{2,u}=\mathcal L_u,\quad e_3=\log|W|+\frac1{1-\delta}\Bigl(4u_F\log\Bigl(1+\frac{H_F}{u_F}\Bigr)+(\eta+4\sqrt e)H_F\Bigr),
\]
\(e_4,e_6,e_7\) 如 (H2)、(H5a)、(H6a)，\(e_5=c_EmB_0\)。七个不等式依次是 (H8a)、(H7b)、(H9)、(H2)、(H3) 的上半、(H5a)、(H6a)；(H9) 的前提由 (H10)、(H11) 与 (H1) 中的 \(\bar\delta<1\)、\(\bar e\le\tfrac14\) 保证。结论给出 \(\mathrm{ASK}\le\mathrm{Main}+e_1+\langle e_2\rangle+e_3+e_4+e_5+Ae_6+e_7\)。剩下估计 \(\langle e_2\rangle\) 与 \(e_3\)。由 (H8b) 与 (H5b)，每个 \(\mathcal L_u\le \bar{\mathcal L}\)，所以 \(\langle e_2\rangle\le \bar{\mathcal L}\)。由 (H11)，\(\frac1{1-\delta}\le\frac1{1-\bar\delta}\)，\(\eta\le\bar\eta\)，\(\sqrt e\le\sqrt{\bar e}\)；由 (H10)，\(H_F\le x^{c_F}b\)；由引理 2 与引理 1（\(U=\bar U\)，\(X=x^{c_F}\)），\(u_F\log(1+H_F/u_F)\le(\bar U+b)\log(1+x^{c_F})\)。代入即得第 5、8 两项。

## 例子

引理 1 的数值。取 \(H=10\)：\(\phi(1)=\log11=2.398\)，\(\phi(5)=5\log3=5.493\)，\(\phi(10)=10\log2=6.931\)，\(\phi(100)=100\log1.1=9.531\)，递增并趋于 \(H=10\)。取 \(b=10\)、\(X=1\)、\(U=5\)：界 \((U+b)\log2=10.40\) 大于 \(\phi(5)\)。熵型的项 \(4u_F\log(1+H_F/u_F)\) 因此只按 \(u_F\) 的线性增长乘以 \(\log x\) 的量级，而不是按 \(H_F\) 增长。

各条假设在 [[seven-inequalities]] 中的角色：

| 假设 | 七个不等式中的对应 | 其余部分的用途 |
|---|---|---|
| (H8) | (a) 是 (A1) | (b) 界定 \(e_2\) 中的 \(\iota\) |
| (H7) | (b) 是 (A2) | (a) 界定散布 |
| (H9) | (A3) | — |
| (H2) | (A4) | — |
| (H3) | 上半是 (A5) | 下半界定散布 |
| (H5) | (a) 是 (A6) | (b) 界定 \(e_2\)，(c) 界定散布 |
| (H6) | (a) 是 (A7) | (b) 界定散布 |
| (H4) | — | 界定散布 |
| (H10)、(H11) | — | 框架定理的参数 |
| (H1) | — | 正性 |

## 在本问题中的作用

簿记引理是记账在形式化中实际成立的形式：在十一条假设之下，对每个平移 \(u_0\)，惰性素数上的和不超过主项加 \(\mathcal R\)；证明只用实数运算，在这里完整给出。它的结论经[[balance-identity|平衡恒等式]]变成间隙 \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}\) 的上界（[[main-term-cancellation]]），八项误差在尺度的大小之下被一个括号吸收（[[three-error-shapes]]）。这条路线声称在后面各部对实际的格证明这十一条假设；在这里它们是接口陈述中的假设（[接口陈述与联系数据的存在](#/book/x-interface)）。

反过来，只要素数和本身满足与结论同形的不等式，就能补出满足全部十一条假设的数据，而且它们与原数据有相同的可见量（[[tied-chain-condition]]）{{status:code-review}}。所以抽象的假设并不比结论更强；力量全在于联系条件要求这些数是一条实际的提升链的格不变量（[[tied-chain-condition]]）。

## 出处

- paper-adriazola-route §4.1（Proposition 4.1 之后对归档中十条假设的说明），§6（R1–R4 中的比较条件）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/DataParams₂.lean`（最终路线的尺度记录 `SizeData₂` 与 `SizeData₂.La`，即 \(L_a=\log(a\,\mathrm{rd}_E)\)）；`Formalism/LocalRingCardinality/CoeNeZeroOfNotMem.lean`（`log_rdE_le_scL`）；`Formalism/SizeWindowBrackets/SChain.lean`（`SizeData₂`、`DataCompletion`；其中的另一份尺度记录 `SizesTextAt` 取 \(L_a=\log a+x^{\varepsilon/3}\)）；`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`Consts`、`Data`、`Data.HidaSetting`、`Data.DIV`、`Data.HComp`、`Data.Slopes`、`Data.SlopeIneq`、`Data.HHBound`、`Data.FParams`、`Data.LoP`、`Data.uF`、`Data.Vvar`；较早的变体 `MeanBoundSecondForm`）；`Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean`（`Lo5`、`QuotientSlopeBoundsWith`、`EComp5`、`Count5`、`LossBounds`、`MLo5`、`UBar5`、`ErrX5at`、`PointwiseBoundVariant`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean`（`each_unit_bound_statement`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean`（`exists_data_completion`）。
