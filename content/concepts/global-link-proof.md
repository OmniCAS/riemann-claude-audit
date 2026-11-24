## 陈述

九条链接条件中最后一条把其余各条合成联系链条件。记号见[[assembly-theorem]]、[[closed-conditions]]与[[tied-chain-condition]]。

定义（全局链接条件 (Lgl)）。设 \(\mathcal F\) 是格数据族，\(C_{\mathrm{abs}},C_H,C_0,e_D,e_L\) 是实数。**全局输入** (GI) 是五条链接条件的合取：
\[
(\mathrm{GI})=(L_G)\wedge(\mathrm{LS})_{C_0}\wedge(\mathrm{LIRR})\wedge(L_{\mathrm{DIV}})_{C_{\mathrm{abs}},C_H}\wedge(L\mu).
\]
称 \(\mathcal F\) 满足 **(Lgl)**，如果由选择条件 \(\mathrm{Ch}(C_0,C_H)\) 与 (GI) 可以推出：有常数 \(K,c_{HH},e_K,C_L,x_0\)，使 \(\mathcal F\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F)\) 处以指数 \(e_D,e_L\) 满足 (TC)。

记 \(\mathcal A^{\mathrm{ch}}\) 为族类 \(\mathcal A\) 中满足设计选择的附带条件的族：\(D_\Gamma(u)\mid M(2fN_m)\)，两个辅助水平素数处的局部类型驯顺且互异，辅助特征的 \(L\) 函数有零点方盒，辅助素数 \(q,d\) 满足同余与大小条件，\(C_{YL}\le9\)（[[closed-conditions]]的定义 6）；\(D_3(\mathcal A)=\mathrm{Des}(\mathcal A^{\mathrm{ch}},3)\) 为它的设计类。

命题（全局链接）。设 \(\mathcal A\) 是族类，并且

(i) \(\mathcal A\) 中每个族满足它的义务：一束逐族的条件，由它推出 \((L\eta)\)、\((L_G)\) 与顶权重的小份额条件；

(ii) 实位条件 (RP) 在 \(D_3(\mathcal A)\) 上闭：最终每个成员的数据在实位上联系，并有对称的、联系的列形式；

(iii) 体积之下的质量比 (MV)：对每组数据，体积联系推出余维 \(1\) 的体积比；

(iv) 亏格质量 (GM)：对每组数据，秩 \(2\) 的全定 Hermite 格的质量等于给定的值。

则在 \(D_3(\mathcal A)\) 上：(a) “\(\mathrm{Ch}(3,C_H)\Rightarrow(L\nu)\wedge\mu\) 秩条件”闭；(b) “(Tu) 与 (Sz) 推出 \(C_{\mathrm{abs}}=2\)、\(C_0=3\)、\(e_D=2\)、\(e_L=0\) 的 (Lgl)”闭。

命题中的 (b) 依赖下面的构造。

定理（由族条件推出 (TC)）。设族 \(\mathcal F\) 满足：计数条件；基格斜率的上下界；除过的格的斜率可由 \((L_G)\) 与 \((L\mu)\) 得到；格条件可由 \((L_{\mathrm{DIV}})\)、满秩与 \(\mu\) 秩得到；节点条件；框架条件可由比例条件、编码条件、(LS)、(LIRR)、\((L_{\mathrm{DIV}})\) 得到；损失条件可由 \(|T|\)、坏顶与 \((L_G)\) 得到；特征条件；厚集给出的大小窗口；覆盖条件。则 \(\mathcal F\) 满足以 \(e_D=C_{\mathrm{abs}}\)、给定 \(e_L\) 的 (Lgl)。

## 证明

第一步，质量、体积与基格。下面十一条在 \(D_3(\mathcal A)\) 上闭。四条对每个族都成立：相邻秩的幺模定号格的质量比（由[[hermitian-representation-hr]]，[[siegel-mass-formula]]），一个表示次数的双边界（由 Harish-Chandra 参数的间隙，属于[阿基米德侧](#/book/part-archimedean)），以及基格斜率的下界与上界。其余七条由 (RP) 推出：基础水平的体积等于质量（这一条另用 (MV) 与 (GM)），列值的存在，以及五条关于零水平格的自由性、斜率与 Hecke 算子整性的条件（[有限位上的可除性](#/book/part-inert)）。

第二步，(a)。由第一步与 (Tu)，最终得到水平结构，于是满秩成立，再由比例条件 \(C_0^{-1}\le d_u\Gamma_P^2/D_*\le C_0\) 得 \(\mu\) 秩条件。闭性由命题 1 (a)（[[closed-conditions]]）。

第三步，见证。设 \(\mathcal F\) 满足定理的条件，并设选择条件与 (GI) 成立。在每个大尺度 \(x\in\mathcal W(\mathcal F)\)，取基成员 \(i_0\)，由覆盖条件取 \(pt\colon A\to I_x\)，记录的各项取成员自己的格与宿主的数。[[bookkeeping-lemma]]的十一条假设分别来自：

- (H2) 即 (A4)、(H3)、(H4) 与 (H10)：\((L_{\mathrm{DIV}})\) 的各款，常数 \(C\)，指数 \(C_{\mathrm{abs}}\)，所以 \(e_D=C_{\mathrm{abs}}\)；
- (H5)：计数条件与 (Tu)；(H6)：基格斜率的上下界；
- (H7) 即 (A2)：\((L_G)\) 的增益与 \((L\mu)\)，经有限位处斜率的修改公式；
- (H8) 即 (A1)：\(|T|\) 与坏顶的条件、\((L_G)\)、小份额条件，以及记录的和等于惰性位处局部二次部分之和这一恒等式；这里没有 \(x\) 的幂，\(e_L=0\)；
- (H9)、(H11)：框架定理（[[frame-theorem]]），\(\delta\) 来自 (LIRR)，\(\eta,e\) 来自 (LS)；
- (H1)：正性。

细尺度与 \(x\) 处的值来自选择条件中的细尺度界与三个二阶特征的界；大小、成本窗口与余项大小来自厚集的密度、\(|T|\) 与秩。这就是 (TC) 的六组条件。这一步的构造只读到陈述与结构，没有逐条追踪到底 {{status:unverified}}；其中关于识别的部分是[[load-bearing-c-identification]]。

第四步，(b)。由义务得到小份额条件；把第一步的十一条、计数与 \(C_H\) 的条件合取，由第三步得到 (Lgl) 在 \(D_3(\mathcal A)\) 上对 (Tu)、(Sz) 闭。∎

## 例子

(LS) 与 (LIRR) 中的参数只在极大的尺度上才小。取 \(\varepsilon=\tfrac1{100}\)：\(\exp(-x^{\varepsilon/8})\) 在 \(x=10^{40}\) 时是 \(0.326\)，在 \(x=10^{400}\) 时是 \(0.042\)，在 \(x=10^{800}\) 时是 \(4.5\times10^{-5}\)，在 \(x=10^{1600}\) 时是 \(3.7\times10^{-44}\)。框架不等式 (H9) 中的 \(\frac1{1-\delta}\) 与 \((\eta+4\sqrt e)H_F\) 只有在这时才接近理想的值，这又一次说明族条件都是“最终”成立的条件。

误差指数：\((L_{\mathrm{DIV}})\) 中 (A4) 的误差是 \(C\,N_Ta\,L_a+C\,m(B_0+N_c)x^{C_{\mathrm{abs}}\varepsilon}\)；与 R3 合起来，\(m(B_0+N_c)\) 约为 \(2nm^2b\,x^{\varepsilon}\)，再乘 \(x^{2\varepsilon}\)。这就是窗口不等式的指数中 \(e_D=2\) 的来源。

## 在本问题中的作用

全局链接条件是从链接条件到 (TC) 的那一步，也是[[assembly-theorem]]的第九个输入。命题中的四个假设都是[[master-hypothesis-list]]的分量：(M3) 的义务、(M5) 的 (RP)、(M7) 的 (MV) 与 (GM)。(MV) 与 (GM) 只用于“基础体积等于质量”；(HR) 只经由相邻秩的质量比进入。这里构造的见证同时给出局部联系与识别；局部联系把十一条假设变成关于实际格的七个不等式，识别把记录的和变成惰性素数上的和。前者的内容由[有限位上的可除性](#/book/part-inert)与[阿基米德侧](#/book/part-archimedean)提供，后者是承重点 (C)。

## 出处

- paper-jaswal-zenodo §4.1（LinkGLOBAL：在 ChosenE 之下，五条输入给出 ChainTied；`link_gl` 在两条大小条件下由 Duty、实位条件、体积比与亏格质量证明它），§4.5（质量与体积）。
- paper-adriazola-route §4.7（记录），§9（存在性陈述的输入）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`GlobalTheoremInputs`、`LinkGLOBAL`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean`（`GlobalTheory.Top.link_gl`）；`Formalism/SharpRestriction/GlobalSchurBounds/LogXLowerFamilyOfTheorems.lean`（`FamGLmin`、`FamGLmin.link8`、`FamGLmin.muRank`、`linkGLOBAL_of_7w`）；`Formalism/SharpRestriction/GlobalSchurBounds/LinkMin.lean`（`linkGLOBAL7_min`、`linkGLOBAL_items`）；`Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean`（`linkGLOBAL`，由族条件推出 (Lgl)）；`Formalism/SharpRestriction/GlobalSchurBounds/FrameCodeOfAdditive.lean`（`AskIsF`、`askIsF`、`losses_family_of_division_side`）；`Formalism/SharpRestriction/GlobalSchurBounds/LossesSmallShares.lean`（`LinkGLOBAL7`）；`Formalism/SharpRestriction/GlobalSchurBounds/LinkTied.lean`（`RealPlaceSecondLayerConditions`）；`Formalism/SharpRestriction/GlobalSchurBounds/MassRatioUnfoldedOfTheoremTwo.lean`（`MassRatioUnderVolume`）；`Formalism/LocalToGlobal/GlobalTheory/GL5/DiscreteSeriesOfFormalDegree.lean`（`GenusMassAt`）。
- 数值：\(\exp(-x^{\varepsilon/8})\) 直接计算。
