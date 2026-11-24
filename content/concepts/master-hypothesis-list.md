## 定义

[[top-condition]]由一张很长的假设表推出：表中每一项都是关于一个族类的数据或条件，各项合起来恰好够[[shape-theorem]]提供[[assembly-theorem]]的全部输入。族类、设计类与闭条件见[[closed-conditions]]，\(\mathcal A^{\mathrm{ch}}\) 与设计类 \(D_3(\mathcal A)=\mathrm{Des}(\mathcal A^{\mathrm{ch}},3)\) 见[[global-link-proof]]。

定义 1（主假设表）。设 \(N\) 是族类上的谓词，\(\mathrm{DR}\) 是一个定号一侧条件（定义 2）。**主假设表** \(H(N,\mathrm{DR})\) 的一个元素由四十六个分量组成，按用途分为七组。

(M1) 数据，三个分量：族类 \(\mathcal A\)；对 \(\mathcal A\) 中每个族的一个**选择** \(\sigma\)，即一个阈值，以及阈值之后每个点 \((x,i)\) 处构造记录所用的辅助对象（扭、基水平、列等）；一个函数 \(c_T(\varepsilon,C_{YL})\)，给出 (Tu) 中常数 \(C_{Tu}\) 应有的下界。

(M2) 设计，一个分量：Minkowski 可除性推出，只要宿主要求 \(G\) 在指数 \(\lambda\) 的窗口上有供给，\(\mathcal A\cap C_G(\lambda)\) 的好扭部分就有设计选择（[[closed-conditions]]的定义 6，\(C_0=3\)）。

(M3) 义务，一个分量：\(\mathcal A\) 中每个族满足它的**义务**（duty），即一束逐族的条件，由它推出 \((L\eta)\)、\((L_G)\) 与顶权重的小份额条件。

(M4) 选中点上的条件，九个分量：在每个选中点（\(x>x_1\) 且 \(x\) 不小于 \(\sigma\) 的阈值），记录所用的行与周期满足的条件。要紧的是一条：可除性一侧的周期等于记录的列配对，即[[column-chain]]中的第二条核的联系。其余是关于行的有界性与本原性、扭位处的联系、除法行、体积与符号无关、链的格在系数环作用下稳定等技术条件，属于[记录](#/book/w-records)与[有限位上的可除性](#/book/part-inert)。

(M5) 设计类 \(D_3(\mathcal A)\) 上的闭条件，二十个分量。其中有 \(N(D_3(\mathcal A))\)；实位条件 (RP)；类型为 \(\mathrm{DR}\) 的定号行；不可约性行，即每个点有一个行系统，标签计数是单射、行数有以常数 \(c_{Ic}>0\) 给出的下界（[[statement-g-green]]）；以及**定理 \(S\)**：对两个不同的词 \(u\neq u'\)，它们列空间之间的核的非退化部分 \(K_0(u,u')\) 满足 \(\|K_0(u,u')\|^2\le(1+b^{-6})\,d(u)d(u')/D_*\)，\(d(u)\) 是列空间的维数；对联系的数据，\(K_0\) 就是整个核。其余是框架与点计数的条件（[阿基米德侧](#/book/part-archimedean)），点与周期的整性、列的界（[有限位上的可除性](#/book/part-inert)），以及若干选择的条件。

(M6) 光滑、好扭类上的闭条件，两个分量：\(c_T(\varepsilon,C_{YL})\le C_{Tu}\Rightarrow\)(Tu)；水平处的类数公式（零层格的类数等于标准质量乘以辅助素数处的显式指标）。

(M7) 一致的输入，十个分量：解析输入（\(\operatorname{Re}s\) 接近 \(1\) 处的零点密度、至多一个例外零点的经典零点区域、截断的显式公式、零点的局部计数）；体积之下的质量比 (MV)；秩 \(2\) 的亏格质量 (GM)；以及阿基米德侧关于行与轨道和的输入，其中最重要的是**一次提升的代价**：自核的轨道展开中各项之和的上界（[阿基米德侧](#/book/part-archimedean)）。

定义 2（定号一侧条件 DS）。在每个选中点上，链的数据还要在记录所用的不定 Hermite 空间上实现（[[column-chain]]的表）。**定号一侧条件** DS 断言：无论这一实现怎样打包（满足协体积与等距条件、记录的数值事实与已联系的除法相容数据），每个词在定号一侧的行都满足行不等式。它是全称量化的条件，打包的数据越多就越强。路线取 \(\mathrm{DR}=\mathrm{DS}\)，\(N(\mathcal C)\) 为“(LN) 在 \(\mathcal C\) 上闭”，记作 \(N_{\mathrm{LN}}\)。

### 表的非空性

定理（\(H\) 的元素的构造）。设下列各项成立：酉群假设束 \(P\)（[[unitary-group-hypotheses]]）；局部 theta 输入；塔中 theta 积分的一致与局部匹配（[[theta-integral-agreement]]）；协体积界；部分局部 Langlands 陈述 \((\mathrm{LLC}^-)\)（[[partial-llc]]）；以及对每个参数 \(c\)，由 \(\ell=2,3\) 处的界给出的链接条件。则 \(H(N_{\mathrm{LN}},\mathrm{DS})\) 有元素。

证明分五步：(1) 由局部 theta 输入、不分歧的 Howe 对偶与酉群 Siegel–Weil 积分的收敛，得到泛函的分离（[[separation-of-functionals]]）；(2) 由测试向量的组装（用 Siegel 集、实 Howe 对偶、Green 的尖特征、文献中的函数方程、theta 积分的一致与局部匹配、泛函的分离），得到行的有理性；(3) Fourier 系数的拟合与求值网格，给出两个常数；(4) 由 \(P\) 与 \((\mathrm{LLC}^-)\) 得到依赖于参数的开放参数陈述，由协体积界得到第三层的链接束；(5) 由不分歧指数组装出表的元素，这一步是类的选择（[[kits-and-family-assembly]]）。这个构造只读到陈述与五步的结构 {{status:unverified}}。

## 例子

七组的分量数是 \(3+1+1+9+20+2+10=46\)。

一个分量怎样读。(M6) 的第一项是“\(c_T(\varepsilon,C_{YL})\le C_{Tu}\Rightarrow\)(Tu) 在 \(\mathcal A^{\mathrm{ch}}\) 的光滑、好扭部分上闭”。展开：有 \(\varepsilon_1>0\)，对每个 \(0<\varepsilon\le\varepsilon_1\) 有传送 \(K\)，凡参数为 \(\varepsilon\)、属于这个类、\((K,C_H)\) 大、且常数满足 \(c_T(\varepsilon,C_{YL})\le C_{Tu}\) 的族，最终都满足 \(\log T_u\le C_{Tu}\,mL\)。这里 \(L=x^\varepsilon\)；取 \(\varepsilon=\tfrac1{100}\)、\(m\approx x^{1/2}\)，在 \(x=10^{40}\) 处右边约为 \(C_{Tu}\cdot10^{20}\cdot2.5\)。

定理 \(S\) 的意义：若 \(d(u)d(u')/D_*\) 是两个随机子空间之间核的期望大小，定理 \(S\) 说不同的词的列空间几乎正交，误差因子只有 \(1+b^{-6}\)，\(b=e^{x^\varepsilon}\)。这是框架定理所要的“近似紧框架”（[[near-orthogonality-theorem-s]]）。

## 在本问题中的作用

主假设表是最终组装的三个顶层假设之一：(G)、(V) 与 \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\) 推出 (ZF)（[[g-v-h-imply-zf]]）。表的分量为九条链接条件与设计存在提供输入，分派方式见[[shape-theorem]]：例如 (LN) 就是 (M5) 的一项，(Lgl) 由 (M3)、(RP)、(MV)、(GM) 推出（[[global-link-proof]]），(LS) 主要由定理 \(S\) 与 (M7) 的行条件推出，可除性一侧周期的联系进入 \((L_{\mathrm{DIV}})_t\)。表的非空性是整个路线中最大的构造，它依赖的 theta 积分恒等式与记录在[Seesaw 恒等式与整结构](#/book/part-seesaw)中讨论；这条路线声称它成立，但这一构造还没有完整的书面证明。

## 出处

- paper-jaswal-zenodo §4.5（HypsAlt 的主要条件：质量与体积、定理 \(S\)、一次提升的代价、周期、解析输入、Selmer 界）。
- paper-adriazola-route §4.7、§9（记录的构造与它的输入，重构到记录构造包 PC-6 为止）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/Hyps.lean`（`GlobalTheory.Fc.HypsAlt` 的四十六个字段）；`DefiniteSideCondition.lean`（`GlobalTheory.Fc.DefiniteSideCondition`）；`CountsIrreducibilityConstants.lean`（`SelectionDefiniteRows`）；`SiegelEisensteinSecondTermHypotheses.lean`（`UpperTheory.Lit.nonempty_hyps_definite_side_of_closed_bound`、`every_character_of_theta_integrals_local_matching`）；`Development/AutomorphicArithmetic/CharacterBoxes/ClassSel.lean`（`classSel`）；`Development/AutomorphicArithmetic/CharacterBoxes/ExS.lean`（`UpperTheory.Top.ExS`，(M2) 的形式）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/ThmSOwn.lean`（`TheoremSSelected`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/RootLatticeThresholds/BDataOf.lean`（`StepThmBG`，一次提升的代价）。
