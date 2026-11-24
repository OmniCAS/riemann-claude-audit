## 陈述

设 \(g\) 是素数，\(\mathbb F_g\) 是 \(g\) 元域，\(\overline{\mathbb F}_g\) 是它的代数闭包。

定义（标签数据）。一个 **Teichmüller 标签数据**由下面两样组成：一个乘法映射 \(\tau\colon\overline{\mathbb F}_g\to\mathbb C\)，在非零元上单射；以及对每个 \(d\ge1\) 一个元 \(\gamma_d\in\overline{\mathbb F}_g\)，阶为 \(g^d-1\)（即 \(\mathbb F_{g^d}^\times\) 的生成元），满足范数相容 \(\gamma_{de}^{(g^{de}-1)/(g^d-1)}=\gamma_d\)。对 \(x\in\mathbb F_{g^d}^\times\)，令 \(\theta_x\) 为 \(\mathbb F_{g^d}^\times\) 的特征 \(\theta_x(\gamma_d^k)=\tau(x)^k\)；它有定义，因为 \(x^{g^d-1}=1\) 而 \(\tau\) 是乘法的，所以 \(\tau(x)^{g^d-1}=1\)。

\(\mathrm{GL}_d(\mathbb F_g)\) 的不可约特征 \(\chi\) 称为**尖的**（cuspidal），如果对每个 \(0<a<d\)，\(\chi\) 在分块 \((a,d-a)\) 的抛物子群的幂幺根上的平均为零（[[cuspidal-characters-gl-finite]]）。

陈述 (G)（Green 参数化）。对每个素数 \(g\)、每个 Teichmüller 标签数据与每个 \(d\ge1\)，有映射 \(P\mapsto\chi_P\)，把 \(\mathbb F_g[X]\) 中次数为 \(d\)、常数项非零的首一不可约多项式送到 \(\mathrm{GL}_d(\mathbb F_g)\) 上的类函数，使得：

(i) \(\chi_P\) 是尖的不可约特征，\(\chi_P(1)=\prod_{i=1}^{d-1}(g^i-1)\)，并满足 Green 公式：对 \(P\) 的每个根 \(x\)，对每个特征多项式不可约的 \(y\in\mathrm{GL}_d(\mathbb F_g)\) 与它的特征多项式的每个根 \(z\)，
\[
\chi_P(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_x\bigl(z^{g^i}\bigr);
\]

(ii) \(P\mapsto\chi_P\) 是单射；

(iii) 每个尖的不可约特征都是某个 \(\chi_P\)。

这就是 Green 关于 \(\mathrm{GL}_d(\mathbb F_q)\) 的尖特征的定理在 \(q=g\) 为素数时的情形：尖特征与 \(\mathbb F_{q^d}^\times\) 的正则特征的 Frobenius 轨道一一对应，而 \(\theta_x\) 是正则的当且仅当 \(x\) 的次数恰为 \(d\)，Frobenius 轨道对应于 \(x\) 的极小多项式 \(P\)。

命题（不可约性链接）。设 (G) 成立，\(\mathcal A\) 是族类，\(c_{Ic}>0\)，并设下面的条件在设计类 \(D_3(\mathcal A)\)（[[global-link-proof]]）上闭：最终每个成员有一个行系统，其标签计数是好的且单射，满足连接性质，行数满足以 \(c_{Ic}\) 为常数的下界。则 (LIRR) 在 \(D_3(\mathcal A)\) 上闭：最终 \(0\le\delta\le\exp(-x^{\varepsilon/(7J)})\)。

## 证明

(G) 在形式陈述中不是假设：它由 Green 关于正则特征的已发表陈述推出，后者是一条形式化的文献陈述（[形式化的经典定理](#/book/part-literature)）。

命题的证明结构如下。\(\delta\) 是斜率不等式的缺陷，由行空间的维数与总维数之比定义：\(D_{\mathrm{rows}}=(1-\delta)D_{\mathrm{all}}\)。行带有标签，标签由宿主在两个辅助素数 \(g_0,g_1\) 处的 Teichmüller 数据决定。由 (G)，选中类型的标签权重是容许的：每个标签对应一个尖特征，它的次数由 (i) 给出，不同的多项式给出不同的特征。把这一条与假设中的标签计数、连接性质和行数下界合在一起，在尺度足够大时行空间几乎占满总维数，得到 \(\delta\le\exp(-x^{\varepsilon/(7J)})\)；\(\varepsilon\le1\) 的约束在设计类上自动闭。行数的下界本身来自离散序列的计数，属于[阿基米德侧](#/book/a-frame)。闭性由[[closed-conditions]]的命题 1。∎

## 例子

\(d=1\)：\(\mathrm{GL}_1(\mathbb F_g)=\mathbb F_g^\times\) 没有真抛物子群，每个特征都是尖的，次数是空积 \(1\)；首一、常数项非零的一次多项式是 \(X-c\)，\(c\in\mathbb F_g^\times\)，共 \(g-1\) 个，与 \(g-1\) 个特征一一对应。

\(g=2\)，\(d=2\)：\(\mathrm{GL}_2(\mathbb F_2)\cong S_3\)。二次、常数项非零的首一不可约多项式只有 \(X^2+X+1\)。尖特征的个数是 \(\tfrac12q(q-1)=1\)，次数 \(q-1=1\)：它是 \(S_3\) 的符号特征。核对 Green 公式：特征多项式为 \(X^2+X+1\) 的元是 \(S_3\) 的 \(3\) 阶元，它的根 \(z\) 生成 \(\mathbb F_4^\times\)；\(\theta_x\) 是 \(\mathbb F_4^\times\) 的非平凡特征，\(\theta_x(z)+\theta_x(z^2)=\omega+\omega^2=-1\)，乘以 \((-1)^{1}\) 得 \(1\)，正是 \(3\)-循环的符号。

\(g=3\)，\(d=2\)：首一不可约、常数项非零的二次多项式有 \((3^2-3)/2=3\) 个，尖特征也是 \(\tfrac12\cdot3\cdot2=3\) 个，次数都是 \(2\)。

## 在本问题中的作用

(G) 是最终组装的三个顶层假设之一（[[g-v-h-imply-zf]]）。它只在一个地方被用到：不可约性链接，即链接条件 (LIRR)，它控制框架定理中的缺陷 \(\delta\)，进入[[bookkeeping-lemma]]的 (H9) 与 (H11)。[[shape-theorem]]把 (G) 作为前提，把不可约性链接作为九个闭条件之一传给[[assembly-theorem]]。形式化只覆盖素数 \(g\)，对素数幂 \(q\) 的情形没有用到。

## 出处

- Green 1955（有限一般线性群的特征）；Digne–Michel 1991（Deligne–Lusztig 理论中的尖特征）。
- paper-jaswal-zenodo §2.4（Green 参数化由正则特征的陈述证明，并在 TopG 的证明中使用）。
- paper-adriazola-route §4.6（LinkS 与 LinkIRR 的计数一侧：尖点形式空间中离散序列的计数）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/LabelDatum.lean`（`GlobalTheory.GLq.Green`、`LabelDatum`、`IsCusp`、`IsCuspOf`、`IsPrimeLab`、`thetaOf`）；`Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SumRangeEqRoots.lean`（`green_of_regular`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkIrr.lean`（`GlobalTheory.Top.Irr.closed_linkIRR_of_join_count`，其中调用 `admissibleLabelWeights_of_greenCuspidalParametrisation`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkIRR`）。
