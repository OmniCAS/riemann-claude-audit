## 陈述

[[bookkeeping-lemma|簿记引理]]把间隙界定为八项显式误差之和 \(\mathcal R\)。这一页说明：在尺度的大小之下，这些误差被一个括号吸收；除以样本的总权重之后，括号有四种形状；其中两种在 \(m\approx\sqrt x\) 处平衡，这就是窗口不等式中指数 \(\tfrac12\) 的来源。记号同 [[bookkeeping-lemma]]，\(n=|H|\)，\(N_T\) 是顶的个数，\(N_2=|T_2|\) 是厚集的大小，\(\delta_2=N_2/n\)。

命题 1（误差的吸收）。设 \(e_D,e_L,c_F\ge0\)，常数系统中其余常数都在 \([0,K]\) 中，并且下列**误差窗口**条件成立：\(x\ge1\)，\(0<\varepsilon\le1\)，\(b\ge1\)，\(xb\le a\)，\(N_T\ge1\)，\(m\le x^{1/2+\varepsilon/2}\)，\(xm\le k\)，\(1\le k\le\min(a,x^{e_K})\)，\(0\le L,L_a\le2x^\varepsilon\)，\(0\le kb'\le a\)，\(0\le X''\le a\)，\(0\le a_\tau\le2a\)，\(B_0,N_c\ge0\)，\(\log|W|\le(k-3)\log2\)，\(\bar\delta\le\tfrac12\)，\(\bar\eta,\bar e\ge0\)，\((\bar\eta+4\sqrt{\bar e})x^{c_F}b\le Kx^\varepsilon N_Ta\)。又设 \(x\) 足够大：\(\log x\le x^\varepsilon\)，\(200(1+K)^2(1+c_F)(1+e_K)\le x^\varepsilon\)。则
\[
\mathcal R\le x^{(e_D+e_L+3)\varepsilon}\,\mathcal E,\qquad \mathcal E=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m(B_0+N_c).
\]

在路线中 \(B_0=2nmb\,x^\varepsilon\)，\(N_c=N_2kb\,x^{2\varepsilon}/n^2\)，于是 \(\mathcal E\) 成为**误差括号**
\[
\mathcal B=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m\Bigl(2nmb\,x^{\varepsilon}+\frac{N_2kb\,x^{2\varepsilon}}{n^2}\Bigr).
\]

命题 2（大小的算术）。设 \(x\ge3\)，\(\varepsilon>0\)，\(C\ge0\)，整数 \(n,N_T,N_2,m\ge1\)，实数 \(a,b,k>0\)，并且
\[
a\le2xb,\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad x^{-\varepsilon}n\le N_2\le n,\quad x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad x^{3\varepsilon/8}\ge26 .
\]
则
\[
x^{C\varepsilon}\mathcal B\le\frac{10}{13}\,x^{1/2+(C+3)\varepsilon}\cdot N_Tmb\,\frac{\delta_2}2 .
\]

推论（误差的四种形状）。在命题 2 的条件下，除以样本的总权重 \(N_Tmb\)，\(\mathcal B\) 的四项分别不超过
\[
\frac{2x}m,\qquad\frac{2xm}k,\qquad4m\,x^{9\varepsilon/8},\qquad\frac{k\,x^{2\varepsilon}}{nN_T}.
\]
第一、三项在 \(m\approx\sqrt x\) 处平衡；\(xm\le k\) 使第二项不超过 \(2\)；\(k\le n^2x^{1/2-\varepsilon}\) 使第四项不超过 \(2x^{1/2+9\varepsilon/8}\)。

## 证明

命题 1。记 \(Q=x^{(e_D+e_L+3)\varepsilon}\)。由窗口条件：\(A=\sum_\tau a_\tau\le2N_Ta\)；\(m/k\le1/x\le1\)；\(mb\le xb\le a\)（因为 \(m\le x^{1/2+\varepsilon/2}\le x\)）；\(b'\le a/k\)；\(\mathcal E\ge N_Ta\ge a\ge xb\ge1\)；\(\log k\le e_K\log x\le e_Kx^\varepsilon\)。由 \(200(1+K)^2(1+c_F)(1+e_K)\le x^\varepsilon\)，\(K\)、\(K^2\) 与 \(1\) 都不超过 \(x^\varepsilon/200\)。逐项估计八项：

1. \(Ac_T(L_a+m^2L_a/k)\le2N_Ta\cdot K\cdot2x^\varepsilon(1+m^2/k)\le4Kx^\varepsilon\mathcal E\le0.02\,x^{2\varepsilon}\mathcal E\)。
2. \(e_4\le2Kx^\varepsilon N_Ta+Kx^{e_D\varepsilon}m(B_0+N_c)\le(0.01\,x^{2\varepsilon}+0.005\,x^{(e_D+1)\varepsilon})\mathcal E\)。
3. \(c_EmB_0\le K\mathcal E\le0.005\,x^\varepsilon\mathcal E\)。
4. \(c_MN_TaL_a(1+m/k)\le4Kx^\varepsilon N_Ta\le0.02\,x^{2\varepsilon}\mathcal E\)。
5. \(\log|W|\le k\le a\le\mathcal E\le0.005\,x^\varepsilon\mathcal E\)。
6. \(\mathcal L=c_LN_Tmb\,x^{e_L\varepsilon}\le Kx^{e_L\varepsilon}N_Ta\le0.005\,x^{(e_L+1)\varepsilon}\mathcal E\)。
7. \(\bar{\mathcal L}\le K^2x^{e_L\varepsilon}N_Ta+K^2N_Tm^2\tfrac{2a}k\cdot2x^\varepsilon+Ka+1\le(K^2x^{e_L\varepsilon}+4K^2x^\varepsilon+K+1)\mathcal E\le(0.005\,x^{(e_L+1)\varepsilon}+0.02\,x^{2\varepsilon}+0.01\,x^\varepsilon)\mathcal E\)。
8. 由 \(\bar\delta\le\tfrac12\) 与最后一个窗口条件，第八项至多 \(8\log(1+x^{c_F})(\bar U+b)+2Kx^\varepsilon N_Ta\)。这里 \(\log(1+x^{c_F})\le\log2+c_F\log x\le(1+c_F)x^\varepsilon\)；把 \(\bar U\) 的各项同样估计，\(\bar U+b\le\bigl((8+2e_K)Kx^\varepsilon+5K+5K^2x^{e_L\varepsilon}x^\varepsilon+2\bigr)\mathcal E\le20(1+K)^2(1+e_K)x^{(e_L+1)\varepsilon}\mathcal E\)。所以第八项至多 \(160(1+K)^2(1+c_F)(1+e_K)x^{(e_L+2)\varepsilon}\mathcal E+2Kx^\varepsilon\mathcal E\le0.8\,x^{(e_L+3)\varepsilon}\mathcal E+0.01\,x^{2\varepsilon}\mathcal E\)。

出现的 \(x\) 的幂都不超过 \(Q\)（\(x\ge1\)，\(e_D,e_L\ge0\)），系数之和是 \(0.915<1\)，所以 \(\mathcal R\le Q\,\mathcal E\)。

命题 2。把 \(\mathcal B\) 除以 \(N_Tmb\,\delta_2/2\)，分三项估计。第一项用 \(m/k\le1/x\) 与 \(1/\delta_2\le x^\varepsilon\)：
\[
\frac{2a}{mb\,\delta_2}\Bigl(1+\frac{m^2}k\Bigr)=\frac{2a}{b\,\delta_2}\Bigl(\frac1m+\frac mk\Bigr)\le4x^{1+\varepsilon}\Bigl(x^{-1/2+\varepsilon}+\frac1x\Bigr)=4x^{1/2+2\varepsilon}+4x^\varepsilon .
\]
第二项用 \(n/N_T\le2x^{\varepsilon/8}\)：\(\frac{2m\cdot2nmb\,x^\varepsilon}{N_Tmb\,\delta_2}=\frac{4nm\,x^\varepsilon}{N_T\delta_2}\le8x^{1/2+21\varepsilon/8}\)。第三项用 \(N_2/\delta_2=n\) 与 \(k\le n^2x^{1/2-\varepsilon}\)：
\[
\frac{2m\,N_2kb\,x^{2\varepsilon}}{n^2N_Tmb\,\delta_2}=\frac{2k\,x^{2\varepsilon}}{nN_T}\le\frac{2n\,x^{1/2+\varepsilon}}{N_T}\le4x^{1/2+9\varepsilon/8}.
\]
四个界都不超过各自的系数乘以 \(x^{1/2+21\varepsilon/8}\)，所以商至多 \(20x^{1/2+21\varepsilon/8}=20x^{-3\varepsilon/8}x^{1/2+3\varepsilon}\le\frac{20}{26}x^{1/2+3\varepsilon}\)。乘以 \(x^{C\varepsilon}\) 即得。

推论。\(\frac{N_Ta}{N_Tmb}\le\frac{2x}m\)；\(\frac{N_Tam^2}{kN_Tmb}\le\frac{2xm}k\)；\(\frac{m\cdot2nmb\,x^\varepsilon}{N_Tmb}=\frac{2nm\,x^\varepsilon}{N_T}\le4m\,x^{9\varepsilon/8}\)；\(\frac{mN_2kb\,x^{2\varepsilon}}{n^2N_Tmb}\le\frac{k\,x^{2\varepsilon}}{nN_T}\)，最后用 \(N_2\le n\)。第四项再用 \(k\le n^2x^{1/2-\varepsilon}\) 与 \(n/N_T\le2x^{\varepsilon/8}\)。

### 指数的账目

把以上各步合起来，得到窗口不等式的指数：

1. 簿记引理与命题 1：对每个平移，间隙至多 \(x^{C\varepsilon}\mathcal B\)，\(C=e_D+e_L+3\)。\(e_D\) 来自可除性不等式 (A4) 的误差 \(x^{e_D\varepsilon}\)，\(e_L\) 来自损失界 (A1) 的 \(x^{e_L\varepsilon}\)，\(3\) 来自对数大小与常数的吸收。
2. 核心不等式（[[core-inequality]]）把间隙除以厚样本的权重 \(N_Tmb\,\delta_2/2\)，\(\delta_2\ge x^{-\varepsilon}\)。由命题 2，这一项至多 \(\tfrac{10}{13}x^{1/2+(C+3)\varepsilon}\)；核心不等式中其余的误差（细节点、厚节点的移动、\(x\) 附近的取值）合起来至多 \(\tfrac3{13}x^{1/2+(C+3)\varepsilon}\)。所以保留特征的组合至多 \(x^{1/2+(C+3)\varepsilon}\) 加上有界特征的绝对值。
3. 有界的特征是 \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)，\((i,j)\ne(0,0)\)，共 \(3o\) 个，按至多 \(4o\) 个计，每个至多 \(x^{1/2+\varepsilon}\)（[辅助素数对](#/book/h-primes)）。当 \(x^\varepsilon\ge1+4o\) 时，\(x^{1/2+(C+3)\varepsilon}+4o\,x^{1/2+\varepsilon}\le x^{1/2+(C+4)\varepsilon}\)。

于是 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)。路线中 \(e_D=2\)，\(e_L=0\)，指数是 \(\tfrac12+9\varepsilon\)（[[window-inequality]]）。因为 \(\varepsilon\) 可以任意小，只有 \(e_D,e_L\) 有限这一点要紧。

## 例子

取 \(\varepsilon=\tfrac1{100}\) 与 [[rank-scale-relation]] 中的大小。四种形状以 \(x\) 的幂表示：\(x/m\le x^{0.500625}\)；\(xm/k\le2x^{-3.100625}\)；\(m\,x^{9\varepsilon/8}\le2x^{0.51063}\)；\(k\,x^{2\varepsilon}/(nN_T)\le4x^{4.62-2.08-2.07875}=4x^{0.46125}\)。最终的指数是 \(\tfrac12+9\varepsilon=0.59\)。

平衡本身是一个初等的最小化：若一次性的代价分摊到 \(m\) 步，每步代价为 \(x^\beta\)，总误差 \(E(m)=x/m+m\,x^\beta\) 在 \(m=x^{(1-\beta)/2}\) 处取最小值 \(2x^{(1+\beta)/2}\)。\(\beta=O(\varepsilon)\) 时得到 \(x^{1/2+O(\varepsilon)}\)；\(\beta=\tfrac13\) 时只得到 \(x^{2/3}\)。

![误差随链长的变化](figures/error-balance.svg)

*图：\(x=10^{24}\) 时 \(\log_{10}E(m)\) 随链长 \(m\) 的变化。每步代价为 \(1\) 或 \(x^{0.05}\) 时最小值接近 \(x^{1/2}\)，每步代价为 \(x^{1/3}\) 时最小值是 \(x^{2/3}\) 的量级。网格上的最小化见[计算一栏](#/computations?at=error-shapes)。*

## 在本问题中的作用

第一种形状 \(x/m\) 来自只付一次的误差，即链两端格的大小；可除性的增益收了 \(m\) 次，所以它们被 \(m\) 除。第三种形状来自每一步的预算（秩、权、分母），沿 \(m\) 步累加。两者在 \(m\approx\sqrt x\) 处平衡，这就是 [[stepanov-method]] 中误差 \(\ell+2gq/M\) 的平衡，链长 \(m\) 代替了消失的阶 \(M\)（[[rank-scale-relation]]）。第二、四种形状是辅助参数 \(k\) 与 \(n\) 的代价：前者要 \(k\) 大，后者要 \(k\) 不超过 \(n^2x^{1/2}\)，两者相容要求 \(H\) 至少有 \(\sqrt x\) 个元素。

这条路线的强度在于平方根节省。每个样本的主项与局部超出量都是 \(a\log x\approx xb\log x\) 的量级，而窗口不等式要求每个样本的间隙至多 \(b\,x^{1/2+O(\varepsilon)}=a\,x^{-1/2+O(\varepsilon)}\)。所以链必须让惰性素数上的超出量相对于它自身的大小节省 \(x^{-1/2}\)，即平方根节省。[[balance-identity|平衡恒等式]]与[[main-term-cancellation|主项的抵消]]不损失也不增加任何东西；这个节省全部来自七个不等式对实际的格成立，这条路线声称在后面各部证明它们（[[seven-inequalities]]）。

同样的算术也解释指数 \(\tfrac23\)，有两种方式：若每次提升的代价是 \(x^\delta\) 而不是 \(x^{c\varepsilon}\)，平衡给出 \(\tfrac{1+\delta}2\)，\(\delta=\tfrac13\) 时是 \(\tfrac23\)；若归一化之后第二种代价是 \(m^2\) 而不是 \(m\)，\(x/m+m^2\) 在 \(m=x^{1/3}\) 处平衡，也给出 \(\tfrac23\)。形式化中没有找到停在 \(\tfrac23\) 的记账 {{status:unverified}}。它们说明的是：指数由链的代价随 \(m\) 增长的方式决定；为什么只是线性增长，见[周期映射的高度与 CM 周期](#/book/a-heights)。

## 出处

- paper-adriazola-route §4.1（式 (4.10)：三种形状，以及代价为 \(x^\delta\) 时的指数 \(\tfrac{1+\delta}2\)），§7.4 Proposition 7.4 及其证明、Corollary 7.5 与其后关于四种形状的说明，§6（R3）。
- paper-rubinstein-zeta §I.5（主不等式 (M) 中的四个误差），§I.8（式 (I.35)：四个误差的来源与 \(m^2\) 的解释）。
- paper-jaswal-zenodo §3.5，Remark 3.6（\(x/m+m+\sqrt x\) 与指数 \(\tfrac12\) 进入的两处）。
- alpoge-remark（第一次记账停在 \(\tfrac23\)）。
- alpoge-lean-archive：`Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean`（`ErrText`、`CErr`、`KBig`、`ErrWindows0`、`ErrWindows`、`LargeX`、`ErrorFormsUnderWindows`、`errorBracketSizeWindows`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean`（`errX5at_le`）；`Formalism/SizeWindowBrackets/SChain.lean`（`BNBounds`、`RestSize`、`ChainTop`、`ChainAt`）；`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean`（`ch_top`）；`Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean`（`UpperTheory.Comparison₂.core_gm`）。
