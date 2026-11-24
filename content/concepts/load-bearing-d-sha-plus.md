## 陈述

承重点 (D) 是 \(\text{Ш}\) 窗口界 (V) 中 Vandiver 型的部分：在 (V) 的窗口上，宿主 \(\chi\) 域的 Tate 扭 \(\text{Ш}^1\) 的加部满足加部界 (P)（[[plus-part-bound-p]]）
\[
\sum_{\ell\ \text{奇}}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le\bigl(\operatorname{cond}(E)\,t\bigr)^C+C\exp\bigl(x^{4\varepsilon/5}\bigr),
\]
常数 \(C\) 与窗口、与辅助素数 \(q,d\) 无关。展开成可检验的内容，(D) 要求：计数陈述 (CI)、(CII)、(CIII)、(CV) 成立，其中每个特征 Selmer 长度的界关于 \(\ell\)、\(i\)、\(N_h\) 是多项式，并且 (CI) 是对一切素数同时求和的界（[[pointwise-plus-bound]]）；它们所依赖的剩余可约自守性陈述 (OC)、(NU)、(Sp4)、(RT3) 成立（[[one-character-congruence-oc]]、[[gsp4-automorphy-sp4]]、[[r-equals-t-rt3]]）。窗口本身还依赖两件与之并列的事：Ferrero–Washington 定理的形式证明（[[ferrero-washington]]），以及 \(\ell=2\) 处中心个数 \(R_0\) 关于 \((q,d)\) 的一致性。后者在代码中是窗口定理的一部分（\(R_0\) 只依赖于 \(\psi\)），它的证明没有读过（[[window-theorem-w]]）；若一致性不成立，(V) 中的 \(J\) 会依赖 \(X\)。

公告称这个界是新的，并称它是 Vandiver 猜想的一个显著弱化（[[vandiver-weakening-idea]]）。

### 已经确立的

下列推导有完整可读的证明：符号分解（[[sign-decomposition]]）；\(\ell\nmid[E:\mathbb Q]\) 时加部化为 \(\mathbb Q\) 上的特征 Selmer 长度（[[plus-part-to-characters]]）；分情形（[[case-split]]）；平凡特征的情形 \(\mathrm{Z}\)（[[case-z-trivial]]）；由层界推出 (CIV)，由 (K) 推出 \((\mathrm C'\mathrm V)\)；外和；由 (Ppt) 在 \((\mathrm{Win})\) 的窗口上推出 (P)；由 (OC) 与 (NU) 推出 (CI)；由 \((\mathrm{Win})\)、\((\mathrm M^-)\)、(P) 推出 (V)（[[joint-window-statement]]）。内和与逐点加部界 (Ppt) 的推导也写出了，但它们用到 \(\ell\in B_\psi\) 处的损失估计，这个估计只从代码中读到（[[pointwise-plus-bound]]）。\(\text{Ш}\) 与 \(\chi\) 域的定义与标准概念一致，陈述不空。在 Lean 内核的意义下，整个依赖闭包已由他人检查；在代码中 (V) 由 (LG) 推出，推导只依赖三条标准公理 {{status:third-party}}。

### 没有读完的

1. (OC)、(NU) 与 (Ka) 的证明：剩余可约形变环的有限性、可约点的刚性、\(\mathrm{I}\) 型点的可容许性、非零整数 \(\mathcal N\) 的构造与非零性、自守形式的计数（[[one-character-congruence-oc]]）。
2. (Sp4) 与 (RT3) 及其姊妹陈述的证明；秩四自守性论证与拼接引理的小叶子也没有读完（[[gsp4-automorphy-sp4]]、[[r-equals-t-rt3]]）。
3. (CV) 的推导（酉群提升、宿主的消失与刚性、Bernoulli 数的剩余非零）。
4. 有效有限性 (K) 与 Borel 型秩界 (BO)（[[effective-finiteness-k]]）；Ferrero–Washington 的形式证明；\(R_0\) 的一致性，它在代码中是定理，证明没有读（[[window-theorem-w]]）。
5. 扩展假设表 \(H'\) 的各项是否忠实于文献（[[lg-to-counting-chain]]、[形式化的经典定理](#/book/part-literature)）。
6. 化为特征时 \(\ell\in B_\psi\) 处的损失估计（[[plus-part-to-characters]]），内和与 (Ppt) 用到它。

所以 (D) 的状态是“未追踪”：陈述在代码中是定理，深的部分没有书面证明，也没有与已发表定理对上。

### 剩余可约提升是关键

这个判断有三个依据。

第一，内容集中在哪里。(V) 的其余部分要么有经典的对应（减部对应主猜想给出的 Bernoulli 数界，窗口对应 Iwasawa 理论），要么是初等的组装；加部的初等约化也都写出了，其中只有内和所用的损失估计是从代码中读到的。剩下的全部内容在 (CI)、(CII)、(CIII)、(CV) 中，而它们都以剩余可约形变环的每个点都自守为前提：秩三中剩余表示为 \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\)，秩四中为四个特征之和。

第二，方向。经典的同余方法（Ribet、Mazur–Wiles、Bellaïche–Chenevier、Skinner–Urban）由同余构造 Selmer 类，给出下界。用同余给上界，需要形变环等于 Hecke 代数；剩余可约时这样的定理（Skinner–Wiles、Thorne）都要求剩余表示的成分、ordinary 性与某些 Selmer 群满足条件（[[residually-reducible-automorphy]]），而且只对单个 \(\ell\) 陈述。

第三，一致性与强度。(CI) 要对一切 \(\ell\) 同时成立，常数关于 \(i\) 与水平是多项式。特化到 \(\mathbb Q\)，它推出：当 \(\log\ell>C(i+1)^A\) 时 \(\mathbb Q(\zeta_\ell)\) 类群的 \(\omega^{-i}\) 分量模 \(\ell\) 为零；已知的无条件结果（\(n=i+1\) 为奇数且 \(n\ge5\)）要求 \(\log\ell>n^{224n^4}\)。即便 \(C\) 不显式，阈值关于 \(i\) 是多项式，这比已知的结果强得多；没有找到这样的已发表结果（[[one-character-congruence-oc]] 的例子）。

这些依据说明“剩余可约提升是关键”是对结构的准确描述；它们不说明这些陈述是错的，也不说明它们是对的。

### 深输入与文献对照

| 输入 | 用在 | 最接近的文献 | 差别 |
|---|---|---|---|
| Poitou–Tate、局部对偶、Euler 示性数 | \((\mathrm{Win})\)、(CV)、\((\mathrm C'\mathrm V)\) | Tate、Poitou；Neukirch–Schmidt–Wingberg | 规范化的形式；经典 |
| Ferrero–Washington | \((\mathrm{Win})\) | Ferrero–Washington 1979 | 有界秩形式，与 \(\mu=0\) 等价 |
| (K)、(BO) | \((\mathrm{Win})\)、各计数 | Soulé；Borel | (K) 只管 \(\ell\le[L:\mathbb Q]+1\)，Soulé 的界要 \(\ell\ge[L:\mathbb Q]+2\)；没有找到对应 |
| \((\Psi)\)、Stickelberger 界 | \((\mathrm M^-)\) | Mazur–Wiles；Kolyvagin–Rubin | 主猜想给出的那类界 |
| (Ka) | (OC) | Kato 2004 Thm 14.2(1) | 标准强度；以向量空间陈述 |
| (OC)、(NU)、\((\Sigma\mathrm C)\) | (CI) | Ribet、Mazur–Wiles、Bellaïche–Chenevier（下界）；Wiles 的数值判据 | 上界、秩三、关于 \(\ell,i,N\) 一致；没有找到 |
| (Sp4) | (CII)、(CIII) | Skinner–Urban；Taylor、Laumon、Weissauer | 剩余为四个特征之和的自守性提升；没有找到 |
| (RT3) 及姊妹陈述 | (CV)、(OC) | Thorne 2015；Skinner–Wiles | 三个一维成分；是否覆盖未判定 |
| (LG)、(BC) | 经 \(H'\) 到全部 | Harris–Taylor、Shin、Chenevier–Harris、Caraiani；Labesse、Mok | 都弱于文献定理（[[weak-local-global-lg]]、[[isobaric-base-change-bc]]） |

### 将来核验要回答的问题

1. (OC) 的证明是否就是“\(R=\mathbb T\) 推出 Selmer 群被同余模界住”这一机制，因子 \(2\) 与可约点的刚性从何而来。
2. (NU) 中自守形式的计数用的是哪一种上同调维数界，常数 \(c,A\) 是否可以显式。
3. (RT3) 的剩余表示有三个一维成分；它与 Thorne 定理的假设差在哪里，差距是否只是技术性的。
4. (Sp4) 的“特征 \(\ell\) 的 Hida 族”与“沿不可约曲线传播自守性”是否构成一个完整的论证。
5. \(R_0\) 关于 \((q,d)\) 的一致性：代码把它作为窗口定理的一部分证明，\(R_0\) 只依赖于 \(\psi\)；这个证明的两步二次扩张论证是否成立。
6. 把 \((\Sigma\mathrm C)\) 特化到 \(\mathbb Q\) 的陈述与已知的类群数据对照：若能从代码中提取 \(C,A\) 的值，就能在具体的 \((\ell,i)\) 上检验它。

## 证据与范围

经典情形中的计数机制可以直接算。水平 \(1\)、偶权 \(12\le k\le60\) 时，\(D_k=\det(1+2^{k-1}-T_2\mid S_k)\) 是非零整数，\(\log|D_k|\) 不超过 \(\dim S_k\cdot\log(1+2^{k-1}+2^{(k+1)/2})\)；整除 \(B_k/k\) 分子的 \(51\) 个素数 \(\ell>k+1\) 全部整除 \(D_k\)，它们的 \(\log\ell\) 之和占 \(\log|D_k|\) 的 \(47\%\) 到 \(92\%\)（[计算一栏](#/computations?at=eisenstein-congruence-count)）。这是 \(\mathrm{GL}_2/\mathbb Q\) 上、产生减部类的同余；它显示的是“一个整数控制一切 \(\ell\) 的同余”这一形状，不检验路线的任何一步，也不涉及剩余可约的自守性提升。

## 在本问题中的作用

(D) 与扭特征的平方根界、沿链的可除性、格数据与素数和的识别、Galois 表示与基变换一起，是这条路线的承重点（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-c-identification]]、[[load-bearing-e-galois-bc]]），它们在[组装](#/book/part-assembly)一部中汇合（[[deep-statement-route]]）。(V) 经宿主的供给决定整个论证的窗口，经扭位处的损失进入可除性（[[sha-window-bound-v]]），所以 (D) 不能绕过。在 Lean 内核的意义下整个依赖闭包已由他人检查；这里的“未追踪”指的是：没有一份可读的完整证明说明剩余可约的自守性陈述成立，也没有把它们与已发表的定理对上。

## 出处

- alpoge-remark，时间线第 17 项与脚注 6（这个界是新的；Vandiver 猜想的显著弱化）。
- paper-adriazola-route §4.6（一般部分的机制：自守点上迹的赋值、非零整数的高度、自守形式的计数；秩三与秩四的输入），§1.3（内部包 PC-7）。
- paper-jaswal-zenodo §5.2（加部的结构与输入；没有找到多项式界的文献；Bellaïche–Chenevier 用同余构造 Selmer 类），§5.4（在 \(\mathbb Q\) 上的特化；Soulé 与 Kurihara），Table 1、Table 2。
- paper-rubinstein-zeta §III.9.4（列表 (B)：已发表的对应覆盖得更少；列表 (C)：看来是新的；“以 Ribet 的方式在 U(3) 上用同余”在陈述层面确认，上界还需要形变环与 Hecke 代数的比较），§III.9.6。
- paper-zhang-ihes §5.4（加部用 U(3) 与 \(\mathrm{GSp}_4\) 上的同余、自守性提升与 Kato 定理；这是论证中实质性的算术步骤之一）。
- paper-naskrecki-guide §6（窗口与 \(J=4(2B)^R\)：\(J\) 依赖中心的个数 \(R\)）。
- Ribet 1976；Mazur–Wiles 1984；Wiles 1995；Skinner–Wiles 1999；Bellaïche–Chenevier 2004, 2009；Skinner–Urban 2006, 2014；Thorne 2015；Kato 2004；Soulé 1999；Kurihara 1992。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean`（`vwin_of_counts`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/WindowBoundOfLiteratureLevel.lean`（`vwin_of_hypotheses_H_E_alt`）；其余见各输入的页面。
