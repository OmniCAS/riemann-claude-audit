## 陈述

框架定理要求不同词的映射在一个复位处构成近框架（[[frame-theorem]]）。在这条路线上，这些映射在相差等距的意义下是酉群上的投影 Poincaré 级数，每个词一个；近框架性质是关于它们 Gram 算子的陈述：各个块的表现与处于一般位置的子空间一样。这就是 Theorem S。在代码中它是链接条件 (LS)，配有条件 (LIRR)。

### 数据

在尺度 \(x\) 处，族的一个成员提供下列数据（[[words-and-codes]]、[[discrete-series]]）。

- 维数为 \(D\) 的复内积空间 \(\mathcal H\)，以及数 \(D_*>0\)，即期望维数：一个体积、两个辅助素数处水平子群的指标与各个权的实离散序列的形式维数之积。
- 对每个词 \(u\)：维数为 \(d_u\) 的空间 \(C_u\)（第零层的列空间），映射 \(P_u\colon C_u\to \mathcal H\)（由一个幂幺特征、一个水平特征与顶权阿基米德离散序列中的一个向量构造的投影 Poincaré 级数），以及常数 \(c_0(u)>0\)。记 \(B_u=c_0(u)^{-1/2}P_u\)，\(K_{uu'}=B_u^*B_{u'}\colon C_{u'}\to C_u\)。
- 维数为 \(D_{\mathrm{rows}}=(1-\delta)D\) 的子空间 \(E\subset \mathcal H\)，目标格就在其中。
- 常数 \(\Gamma_P=\exp(C_\Gamma\,m^5f\,x^\varepsilon)\)，\(C_\Gamma\) 是族的常数，\(m\) 是链长，\(f\) 是权位的个数。

Theorem S（近正交；链接条件 (LS)）。设 \(C_0\ge1\)（路线上 \(C_0=3\)）。存在 \(x_0\)，使对每个 \(x\ge x_0\) 与尺度 \(x\) 处的每个成员，有 \(\eta_0,\eta_1,e_0\ge0\)，\(\eta_0,\eta_1,\sqrt{e_0}\le\exp(-x^{\varepsilon/8})\)，满足：若对每个词 \(u\) 有 \(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\)，则
\[
\text{(i)}\ \ \|K_{uu'}\|_{\mathrm{HS}}^2\le(1+\eta_0)\frac{d_ud_{u'}}{D_*}\ (u\neq u'),\qquad \text{(ii)}\ \ \|K_{uu}-1\|_{\mathrm{HS}}^2\le e_0\,d_u,\qquad \text{(iii)}\ \ D\le(1+\eta_1)D_* .
\]
配套的条件 (LIRR)：对每个足够大的 \(x\) 与每个成员，\(0\le\delta\le\exp(-x^{\varepsilon_z/7})\)，其中 \(\varepsilon_z=\varepsilon/J_z\)，\(J_z\ge1\) 是族的常数。代码的证明中这三个数是 \(\eta_0=b^{-6}\)、\(e_0=2C_0/\Gamma_P+2e^{-kf\log k}\)、\(\eta_1=\exp(-c\,rf\log r)\)，其中 \(b=e^{x^\varepsilon}\)，\(r=k+m-1\)。

### Theorem S 给出什么

命题（由 Gram 块到近框架）。设 (i)–(iii) 成立，记 \(S=\sum_ud_u\)，\(Q=\sum_uB_uB_u^*\)，并设 \(0<\kappa\le\frac14\)，\(D_*\le\kappa S\)，\(\eta_0,\eta_1,\sqrt{e_0}\le\kappa/2\)。则
\[
\sum_u\|K_{uu}-1\|_{\mathrm{HS}}^2\le e_0S,\qquad \operatorname{tr}(Q^2)\le(1+5\kappa)\frac{(\operatorname{tr}Q)^2}D,\qquad e_0\le\tfrac1{64}.
\]
所以映射 \(B_u\) 满足 [[hilbert-schmidt-frames]] 中秩引理的假设，\(e=e_0\)，\(\eta=5\kappa\)。

条件 \(D_*\le\kappa S\) 说的是各块过度覆盖目标：它们的维数之和远大于 \(D\)。因此这些像并不近乎正交。由 \(Q\) 的特征值的 Cauchy–Schwarz 不等式，对任何一族都有 \(\operatorname{tr}(Q^2)\ge(\operatorname{tr}Q)^2/D\)；若所有 \(B_u\) 都是等距，就得到 \(\sum_{u\neq u'}\|K_{uu'}\|_{\mathrm{HS}}^2\ge S^2/D-S\)。Theorem S 控制的是每一块 \(B_u^*B_{u'}\)，用它在一般位置的子空间中的大小来控制。

## 证明

命题。\(\operatorname{tr}(Q^2)=\sum_{u,u'}\operatorname{tr}(B_uB_u^*B_{u'}B_{u'}^*)=\sum_{u,u'}\|K_{uu'}\|_{\mathrm{HS}}^2\)。对 \(\nu\) 维空间上的算子 \(K\)，\(|\operatorname{tr}(K-1)|\le\sqrt\nu\|K-1\|_{\mathrm{HS}}\)，\(\|K\|_{\mathrm{HS}}\le\sqrt\nu+\|K-1\|_{\mathrm{HS}}\)；由 (ii)，\(\operatorname{tr}K_{uu}\ge(1-\sqrt{e_0})d_u\)，\(\|K_{uu}\|_{\mathrm{HS}}^2\le(1+\sqrt{e_0})^2d_u\)。求和，并对 \(u\neq u'\) 用 (i)：
\[
\operatorname{tr}Q\ge(1-\tfrac\kappa2)S,\qquad \operatorname{tr}(Q^2)\le(1+\tfrac\kappa2)\frac{S^2}{D_*}+(1+\tfrac\kappa2)^2S\le\Bigl((1+\tfrac\kappa2)+(1+\tfrac\kappa2)^2\kappa\Bigr)\frac{S^2}{D_*},
\]
最后一步用 \(S\le\kappa S^2/D_*\)。由 (iii)，\(1/D\ge1/((1+\frac\kappa2)D_*)\)，所以 \((1+5\kappa)(\operatorname{tr}Q)^2/D\ge(1+5\kappa)(1-\frac\kappa2)^2(1+\frac\kappa2)^{-1}S^2/D_*\)。只需验证 \((1+\frac\kappa2)^2+(1+\frac\kappa2)^3\kappa\le(1+5\kappa)(1-\frac\kappa2)^2\)；展开后右边减左边是 \(\kappa\bigl(2-\frac{13}2\kappa+\frac12\kappa^2-\frac18\kappa^3\bigr)\)，在 \(0<\kappa\le\frac14\) 时为正。最后 \(e_0\le\kappa^2/4\le\frac1{64}\)。∎

Theorem S 本身这里不证明。在代码中，它对构造中的族是定理，由块的轨道展开中四个部分的界推出 {{status:code-review}}。这一节余下的部分给出机制、追踪的情况，以及 \(\Gamma_P\) 的来历。

### 机制

在相差等距的意义下，\(P_ua(g)=\sum_{\gamma\in S_u\backslash G(F)}\phi_{u,a}(\gamma g)\)，其中 \(S_u\) 是酉群 \(G\) 中与词相伴的子群，\(\phi_{u,a}\) 由上面的数据构造。把内积展开，\(K_{uu'}\) 写成双陪集 \(S_u\backslash G(F)/S_{u'}\) 上轨道积分的绝对收敛和，即一个相对迹公式的几何一侧（[[pretrace-formula]]）。轨道按一个判别式分类，它由两个旗的交叉配对矩阵的顺序主子式组成。\(u\neq u'\) 时，单位胞腔没有贡献，判别式为零的其余轨道也为零：或者由于稳定子群上的特征，或者由于两个词的最高权在某个实位处不同而用 Schur 引理。在对角块上，单位胞腔给出恒等算子：局部质量与形式维数恰好相消。所有其他轨道都是误差：阿基米德变换的衰减让它们变小，这种衰减来自 Harish-Chandra 参数的大间隙；再用格点计数来界。在两个水平素数处的 Gelfand–Graev 估计，加上沿旗的各层用 Poisson 求和的递推，把非对角块的主要对界为 \((1+\theta)\varrho\,d_ud_{u'}/D_*\)，\(\theta\) 是递推的误差，\(\varrho\ge1\) 是 \(1\) 与格密度对一个 Euler 积之比中较大者；余秩至少为二的对与余秩为一的非标量的一般对至多贡献 \(e^{-kf\log k/3}d_ud_{u'}/D_*\)，余秩为一的非一般对至多贡献 \(2^{-(k-m-3)}\exp(C_Nm^5f\log b)\,d_ud_{u'}/D_*\)；合起来是 \(1+16b^{-7}\le1+b^{-6}\)。所列的输入是收敛范围的 Siegel–Weil 公式（[[siegel-weil-formula]]）、自守形式空间的有限维性与 Bessel 模型的唯一性（[[bessel-periods]]）。(LIRR) 来自一个计数：\(\mathcal H\) 的基在两个水平素数之上的每个位处带一个标签，即剩余域上的首一多项式；\(D_{\mathrm{rows}}\) 数的是标签无平方因子且因子次数符合规定的基元素；由重数计数 (iii)，标签的分布近乎均匀。

### 追踪

已经读过的有：(LS)、(LIRR)、选定的 Theorem S 与由它到 (LS) 的转移，以及轨道展开的四个界。证明有三份书面描述，说法各不相同：一份如上，经由展开、Gelfand–Graev 估计与 Poisson 求和；一份把它写成 \(k+m-1\) 元酉群沿 \(k\) 元酉群的 Bessel 周期的 Petersson 型块展开，即 Jacquet 意义下的相对迹公式，并用收敛范围的 Siegel–Weil 公式；一份经由 Bessel 变换的衰减定理（Theorem P）与一个预迹公式，其几何一侧分为近、远、深、稀四个区域。Theorem P 依赖 Capelli 型算子径向部分的三项递推 \(F_l=(Y+c_l\partial_{c_l})F_{l+1}-c_{l+1}c_l^{-1}F_{l+2}\)、Yang 的 \(R\) 矩阵 \(R(Y-Y')=(Y-Y')\cdot1-P\) 与量子行列式关系 \(T(Y+1)^{\mathsf T}JT(Y)=J\)。三者共同的是结构：词的 Poincaré 级数的 Gram 算子在双陪集上展开；主项中形式维数与体积（一个质量）相消；误差项是轨道计数，由于间隙大，带权的阿基米德变换很小。三者是不是同一个证明在不同层次上的描述，没有判定。计数一侧被重构到格计数包 PC-5（[[package-pc5-lattice-counting]]），即五个平均计数引理及其共同的第一步、计数核的局部分解与计数机制的叶子，它们的证明没有人读过 {{status:unverified}}；那里有两处核对未完成：维数一款中的水平幂等元与一个近幂幺计数的相容性，以及与记录构造共用的常数。公告在谈相对迹公式时提到的 \(\mathrm{GL}_5\) 的六重覆盖，在代码中没有找到。代码由所有行的计数推出 (LIRR)；这个推导把 Green 对水平素数剩余域上 \(\mathrm{GL}_r\) 的尖点特征用不可约多项式所作的参数化当作一条有名字的假设，连同计数本身；推导与计数都没有读过。

### 常数 \(\Gamma_P\)

它从哪里来。代码中，对角块上单位之外的轨道由一个点和估计来界：对一般项的点 \(\gamma\) 的任何有限集 \(S\)，
\[
\sum_{\gamma\in S}\mathrm{wt}(\gamma)\,n(\gamma)\,\bigl(N_G(\gamma)N_D(\gamma)\bigr)^{A(r_S+1)^2}J(\gamma)\le b^{C_Bm^5f}\,I_{\mathrm{re}},\qquad r_S=\tfrac m2-1,
\]
其中点的权与范数是显式的，\(J(\gamma)\) 是附于 \(\gamma\) 的一个算子的 Hilbert–Schmidt 范数平方。由它得到 \(\|K_{uu}-K''_{uu}-1\|_{\mathrm{HS}}^2\le\Gamma_P\,d_u^2/D_*\)，\(K''_{uu}\) 是不变量为零的可忽略部分；为此 \(\Gamma_P\) 必须盖过 \(b^{C_Bm^5f}=\exp(C_Bm^5fx^\varepsilon)\)，代码取 \(C_\Gamma\) 至少比这些轨道界的两个常数中较大者大 \(1\)。然后为每个词选水平素数 \(T_u\)，使 \(T_u^{fk}\) 接近 \(D_*/(d^*_u\Gamma_P^2)\)，于是块的维数 \(d_u=d^*_u(T_u^k-1)^f\) 落在窗口 \(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\) 中。在窗口中 \(\Gamma_Pd_u^2/D_*\le(C_0/\Gamma_P)\,d_u\)，连同可忽略部分就给出 \(e_0=2C_0/\Gamma_P+2e^{-kf\log k}\) 的 (ii)：每一块约占目标的 \(\Gamma_P^{-2}\)，而轨道常数只有 \(\Gamma_P\)。最后，各块必须过度覆盖目标，即命题中的 \(D_*\le\kappa S\)：路线取 \(|W|=\lceil C_0\Gamma_P^2x^{C_H}\rceil\) 个词，\(C_H\) 是框架不等式中的指数，于是 \(S\ge x^{C_H}D_*\)。在记账中 \(\Gamma_P\) 经由 \(\log|W|\approx2\log\Gamma_P\) 出现在框架不等式 (A3) 中。通过水平的选取，它还使 \(\log T_u\) 移动 \(2\log\Gamma_P/(fk)\)，因为 \(k\ge8C_\Gamma m^5fx^\varepsilon\)，这至多是 \(1/(4f)\)；代码中较早的一种记账形式把这个移动写成水平计数 (A6) 中的一项，最终定理所用的形式里没有这一项。

为什么是 \(m^5\)。\(\Gamma_P\) 中 \(m\) 的幂就是点和常数中 \(m\) 的幂。代码逐位地用三个因子拼出这个常数：一个振幅因子 \(b^{C_am^2}\)、一个质量规范化 \(b^{C_nm^2}\)，以及轨道项的单个位处的带权估计，因子为 \(b^{C_bm^5}\)；对 \(f\) 个位求积，并把 \(m^2\) 放大成 \(m^5\)，就是 \(b^{C_Bm^5f}\)。不带权 \((N_GN_D)^{A(r_S+1)^2}\) 的单个位处的估计，因子是 \(b^{Cm^4}\)。代码的假设与下面的计数吻合：Bessel 函数求一次导数要付因子 \(b^{2C_bm^2}\)；当 Harish-Chandra 参数的所有间隙至少为 \(C_gpm\) 时，允许总阶数到 \(p\) 的导数；带权估计假设间隙至少为 \(C_gm^4\)，这允许 \(p\approx m^3\)，即对 \(r_S+1\) 个顺序主子式各取 \((r_S+1)^2\) 量级的阶数；而 \(m^2\cdot m^3=m^5\)。这是对陈述的解读，其中有些陈述所在的文件在最终路线上的位置没有确定；单个位处的估计的证明没有读过。所以 \(\Gamma_P\) 中 \(m\) 的幂是点和界强加的，\(\Gamma_P\) 必须盖过它；指数 \(5\) 则是一个分析估计的指数，它的证明没有读过，记账中没有任何东西要求 \(5\) 而不是更小的指数。\(\Gamma_P^2\) 中的平方是方便的选择：取窗口 \(d_u\approx e_0D_*/\Gamma_P\) 也可以，\(\log|W|\) 大约减半，但它的量级 \(m^5fx^\varepsilon\) 不变。

它强加了什么。词由长为 \(k-2\) 的二进制串单射地编码，大小条件又要求 \(|W|\le2^{k-3}\)；由 \(\log|W|\approx2C_\Gamma m^5fx^\varepsilon\)，这需要 \(k\gtrsim m^5fx^\varepsilon\)，代码直接要求 \(k\ge8C_\Gamma m^5fx^\varepsilon\)。余秩为一的非一般轨道带有 \(2^{-(k-m-3)}b^{C_Nm^5f}\)，独立地需要同样大小的 \(k\)。由误差的平衡 \(m\approx x^{1/2}\)、\(f=2n\) 与误差条件 \(k\le n^2x^{1/2-\varepsilon}\)，就强迫 \(n\gtrsim x^2\)、\(k\gtrsim x^{9/2}\)（[[rank-scale-relation]] 命题 2）。若把 \(5\) 换成指数 \(e\)，同样的算术给出 \(n\gtrsim x^{(e-1)/2}\)、\(k\gtrsim x^{e-1/2}\)。\(n\approx x^{2+8\varepsilon}\)（宿主域次数的四分之一）与基秩 \(k\approx x^{9/2}\) 是指数 \(5\) 的代价：这就是宿主域必须这么大的原因。

## 例子

\(\mathrm{SL}_2(\mathbb Z)\) 的 Poincaré 级数，经典的模型。由 Petersson 公式，权 \(k\) 的 Poincaré 级数 \(P_m\) 的规范化 Gram 矩阵是 \(\delta_{mn}+2\pi i^{-k}\sum_cS(m,n;c)c^{-1}J_{k-1}(4\pi\sqrt{mn}/c)\)（[[pretrace-formula]]）。\(k=100\)、\(m,n\in\{1,2,3\}\) 时，非对角元都小于 \(3\times10^{-39}\)：维数为 \(8\) 的空间中三个级数在这个精度上正交。\(k=12\)、\(m,n\in\{1,2\}\) 时，矩阵是 \(\bigl(\begin{smallmatrix}2.84029&-1.50629\\-1.50629&0.79883\end{smallmatrix}\bigr)\)，行列式 \(3\times10^{-24}\)，即 \(0\)：维数为 \(1\) 的空间中两个级数不可能正交。Theorem S 处在两种情形之间：各块像 \(k=12\) 时那样过度覆盖目标，但每一对都与一般位置的子空间所允许的一样接近正交。

路线尺度下的大小。取 \(\varepsilon=\frac1{100}\)，\(\exp(-x^{\varepsilon/8})\) 在 \(x=10^{400}\) 时是 \(0.042\)，在 \(x=10^{800}\) 时是 \(4.5\times10^{-5}\)。后者处 \(m\approx10^{399.5}\)，\(f\approx2\cdot10^{1664}\)，\(x^\varepsilon=10^8\)，所以 \(\log\Gamma_P\approx6\,C_\Gamma\cdot10^{3669}\)，\(e_0\approx6/\Gamma_P\) 远小于 (LS) 的要求；起约束作用的不是 \(e_0\) 的大小，而是 \(\Gamma_P\) 必须盖过轨道常数。

## 在本问题中的作用

Theorem S 经由上面的命题与 (LIRR)，给出 [[bookkeeping-lemma]] 中框架不等式 (H9)、(H11) 的近框架参数 \(e\)、\(\eta\)、\(\delta\)，从而给出[[seven-inequalities|七个不等式]]中的 (A3)；(LS) 与 (LIRR) 是[[global-link-proof|全局链接条件]]的五个全局输入中的两个。周期配对与 Poincaré 级数之间的恒等式按如下顺序建立：(LS)，Poincaré 级数不为零（由对角占优 (ii) 推出），theta 积分恒等式，[[bessel-identity]]，然后是可除性链接条件与框架条件；这个顺序没有循环。经由 \(\Gamma_P\)，Theorem S 还确定了词的个数，从而确定了整个构造的大小。

## 出处

- paper-jaswal-zenodo §4.1（LinkS 与 LinkIRR，印作 \(\exp(-x^\varepsilon/(7J))\)；\(D_*\)），§4.5（Theorem S 即 TheoremSSelected，证明的思路，四个界与 \(1+16b^{-7}\)；一次提升的代价 StepThmBG，因子 \(b^{C_Bm^5f}\)；\(e_0=6/\Gamma+2e^{-kf\log k}\)），Table 1，Table 3 第 14、16 步（没有找到 \(\mathrm{GL}_5\) 的六重覆盖）。
- paper-rubinstein-zeta §III.8（陈述 (S)、(I)、(P)；由它们证明的 Lemma T1、Corollary T2 与 Lemma T3；`linkS_concl` 中的常数；其后的四条陈述 (R1)–(R4)；\(|W|=\lceil3\Gamma_P^2x^{C_H}\rceil\) 与 \(8C_\Gamma m^5fx^\varepsilon\le k\)），Part II §6.10。
- paper-adriazola-route §4.6（Theorem P、径向递推、\(R\) 矩阵与量子行列式；预迹公式及其四个区域；配对恒等式的顺序），§1.3（PC-5 包）。
- alpoge-remark 第 14、16 条（每次提升的代价；相对迹公式与投影 Poincaré 级数）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkS_at`、`LinkS`、`GamOf`、`LinkIRR`、`hsDiagFull`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkIrr.lean`（`closed_linkIRR_of_join_count`，假设 `GlobalTheory.GLq.Green`）；`Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/LabelDatum.lean`（`GlobalTheory.GLq.Green`）；`Formalism/LocalToGlobal/GlobalTheory/ConcNP.lean`（`delp_of_allRows`）；`Development/AutomorphicArithmetic/CharacterBoxes/DesignS.lean`（词的个数 \(\lceil3\Gamma_P^2x^{C_H}\rceil\)）；`Formalism/SharpRestriction/CuspSpanNormBounds/StandingHypothesesHoldFamily.lean`（`gamOf_eq`、`logGam_ge`、`k_ge_of_hyp`、`diag_unproj`、`linkS_concl`）；`Formalism/SharpRestriction/CuspSpanNormBounds/AdmissibleBoundsFromSource.lean`（`Conclusion1`、`GamDef`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/ThmSOwn.lean`（`TheoremSSelected`）与 `LinkSPos.lean`（`theoremS_transport_link_zero`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/RootLatticeThresholds/BDataOf.lean`（`StepThmBG`、`normTie_bdOf`、`expo_le`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/ThmBUse.lean`（`NormTie`、`jointNormBoundUnrotated`）；`Formalism/SharpRestriction/CuspSpanNormBounds/OnePlaceEstimates.lean`（`RotatedSumBound`、`ConclusionB3`、`BesselLeadingMinorBound`、`BesselDerivativeIteration`、`GapAndSizeRange`）；`Formalism/SharpRestriction/CuspSpanNormBounds/BesselShellMomentBounds.lean`（`OnePlace`、`BesselShellOpenHypotheses`）；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/KerInclOn.lean`（`mfL`、`SDiag`、`Small`）；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/LevelPrimeWindow.lean`（`levelPrime_window`）；`Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ModEqOneOfNorm.lean`（`exists_levCh`）；`Formalism/SharpRestriction/GlobalSchurBounds/Chosen.lean`（`GamL`、`ChCode_at`）；`Formalism/SizeWindowBrackets/MatrixFamilyBoundsOfCardEqCeil.lean`（`WordCount`、`WordLog`）；`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`Count`，较早的形式，含 `2 * logGam / (f * k)` 一项）；`Formalism/LocalToGlobal/GlobalTheory/FamRecP.lean`（`second_chain_record_tied`，其中 `logGam` 取为 \(\log\Gamma_P\)；它的陈述 `ChainRecordCompatible` 在归档中别处没有用到）；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/PairForm.lean`（`PuNZ`）。
- 数值：Petersson 公式对 \(c\le400\)（\(k=12\)）与 \(c\le50\)（\(k=100\)）求和，mpmath，30 位；其余数值直接计算。
