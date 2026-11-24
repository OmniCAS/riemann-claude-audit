## 陈述

整个组装可以从输入一直走到最终陈述：哪些陈述被合在一起、怎样合在一起、每一步的输入由哪一部分提供。导读[唯一的深部陈述](#/deep-statement)从上往下走同一条链；这里从下往上走，并把纯组装的步骤都证完。

定理（组装，按这条路线的声称）。设弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）与部分局部 Langlands 陈述 \((\mathrm{LLC}^-)\)（[[partial-llc]]）成立，并设路线引用的文献陈述成立（[形式化的经典定理](#/book/part-literature)）。则 (ZF*) 成立（[[zf-statement]]），从而最终陈述 (S1)–(S4) 成立（[[endgame-reduction]]）。本页的 (LG) 只指这条弱局部–整体陈述；增益的链接条件另记作 \((L_G)\)（[[link-condition-lg]]）。

在形式陈述中，(LG) 与 \((\mathrm{LLC}^-)\) 本身也被证明（是比文献中的定理弱的形式），所以最终定理不带假设。这条路线由此声称黎曼猜想与 Dirichlet \(L\) 函数的广义黎曼猜想成立；在 Lean 内核的意义下，最终定理的整个依赖闭包已由他人检查 {{status:third-party}}，但下面不少步骤还没有经人审阅的完整书面证明。

链条。从输入往上，共九步：

1. (LG) 推出 (V)：Tate 扭的 \(\text{Ш}\) 在窗口上的界（[[sha-window-bound-v]]）。(LG) 在这里又被用到一次（[[weak-local-global-lg]]）。
2. 文献陈述、(LG) 与 \((\mathrm{LLC}^-)\) 填满两个输入束：酉群假设束 \(P\)（[[unitary-group-hypotheses]]）与局部 theta 输入；由它们得到塔中 theta 积分的一致与局部匹配（[[theta-integral-agreement]]）与协体积界。
3. \(P\) 中的 Green 正则特征陈述推出 Green 参数化 (G)（[[statement-g-green]]）。
4. 第 2 步的各项与 \((\mathrm{LLC}^-)\) 推出主假设表 \(H(N_{\mathrm{LN}},\mathrm{DS})\) 有元素（[[master-hypothesis-list]]）。
5. (G) 与 \(H\neq\varnothing\) 推出顶条件 (T)：形状定理与桥引理（[[shape-theorem]]），其中用到组装定理（[[assembly-theorem]]）与全局链接（[[global-link-proof]]）。
6. (V) 推出每个本原 \(\psi\) 的宿主供给 \(\mathrm{Sup}_{3/2}(R_\psi)\)（[[supply-theorem]]）。
7. (T) 与供给推出 (ZF)（[[top-condition-implies-zf]]）：先由 (T) 得到满足 (TC) 的族，再由族上的窗口不等式（[[window-inequality-on-families]]）得到窗口不等式 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\)（[[window-inequality]]），再由解析框架的主定理（[[main-theorem-analytic]]）得到 (ZF)。
8. (ZF) 推出 (ZF*)：非本原特征多出的 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零。
9. (ZF*) 推出 (S1)–(S4)：末端推导 {{status:certified}}。

## 证明

第 6–9 步的蕴含，以及第 5 步的逻辑部分（组装定理与桥引理），在各自的页面上有完整证明。第 5 步还依赖于从主假设表的分量推出九条链接条件在设计类上闭，这一推导本书没有证明：\((L_G)\) 与 \((L\eta)\) 来自义务，\((L_{\mathrm{DIV}})_t\) 经由除法核的常数界得到，(Lgl) 中 (TC) 的见证在[[global-link-proof]]中标为未追踪。第 2–4 步更是只读到陈述。下面把这些步骤合起来。设 (LG)、\((\mathrm{LLC}^-)\) 与文献陈述成立。由第 1 步得 (V)；由第 2–4 步得 (G) 与 \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\)。由[[g-v-h-imply-zf]]（它就是第 5–8 步：形状与桥给出 (T)，(V) 给出 \(\lambda=\tfrac32\) 的供给，形式组装给出 (ZF)，Euler 因子给出 (ZF*)）得 (ZF*)。由末端推导得 (S1)–(S4)。∎

第 7 步中量词的处理是整个组装唯一需要小心的地方：对给定的 \(s\)，先取 \(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\)，再取 \(\varepsilon\) 使 \(9\varepsilon\le\theta-\tfrac12\)，再由 (T) 取参数为 \(\varepsilon\) 的族，族的常数在尺度之前选定，最后用族自己的窗口集（[[top-condition-implies-zf]]）。

### 由别处提供的假设

组装本身只是逻辑。下面这些输入由其他部分提供，每一项都是这条路线的声称；状态是书面证明的状态。

| 输入 | 在组装中的位置 | 由哪里提供 | 状态 |
|---|---|---|---|
| 实际格的七个不等式 | 九条链接条件 \((L_G)\)、\((L\mu)\)、\((L_{\mathrm{DIV}})\)、(LS)、(LIRR)、(LN)，经 (Lgl) 合成 (TC) | [[seven-inequalities]]；[有限位上的可除性](#/book/part-inert)、[阿基米德侧](#/book/part-archimedean)、[记录](#/book/w-records) | 文字重构，部分未追踪 |
| 链的核与 theta 提升的认同 (W) | 不作为假设；只在把列读作迭代 theta 提升时需要 | [[column-chain]] | 未写出 |
| 三条核的联系 | 第一条由构造成立；第二条（可除性一侧周期等于记录的列配对）是 \(H\) 的一个分量；第三条（Bessel 恒等式）是 \((L_{\mathrm{DIV}})\) 的一款 | [[column-chain]]、[[bessel-identity]]、[[seesaw-along-chain]] | 代码审查与文字重构 |
| \(\text{Ш}\) 窗口界 (V) | 宿主的供给；经 (HV) 与 (LN) 控制扭位处的缺陷 | [Tate–Shafarevich 群的窗口界](#/book/gal-sha) | 未追踪 |
| (LG) 与 \((\mathrm{LLC}^-)\) | 推出 (V)；填满 \(P\)；构造 \(H\) | [Galois 侧](#/book/part-galois) | 在归档中证明，弱于文献中的定理 |
| 文献陈述 | 两个输入束、协体积界、解析输入 | [形式化的经典定理](#/book/part-literature) | 逐条判定 |
| 辅助素数的平方根界 | 宿主条件中三个二阶特征与有界特征的界 | [宿主域与辅助素数](#/book/part-host) | 文字重构 |
| 识别 | (TC) 中把记录的和等同于素数和 | [[load-bearing-c-identification]] | 未追踪 |
| 主假设表的非空性 | 第 4 步 | [[master-hypothesis-list]]、[记录](#/book/w-records) | 只读到陈述与五步的结构，未追踪 |
| 由表的分量推出九条闭的链接条件 | 第 5 步的输入 | [[shape-theorem]]、[[global-link-proof]] | 只读到陈述与调用，未追踪 |

论证的重量集中在五处：辅助素数与扭特征的平方根界，沿链的可除性与损失界，格数据与素数和之间的识别，\(\text{Ш}\) 窗口界的加部，以及 Galois 表示与基变换的弱形式（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-c-identification]]、[[load-bearing-d-sha-plus]]、[[load-bearing-e-galois-bc]]）。其中第一处有从经典输入出发的完整书面证明（所用的大模数算术级数素数定理 (C7) 由一条引述的已发表陈述推出，那条陈述没有与原文逐行对照，见[[dev-pnt-relative-error]]），其余各处只有从 Lean 文本的重构，部分到未读完的内部包为止。

## 例子

只看 \(\zeta\)，即 \(\psi=1\)，链条中的每一步都还在。\(o=1\)，\(K_1=\{1\}\)，\(G_{\operatorname{cyc}1}=G\)。宿主域由导子 \(1\) 与一对辅助素数 \((q,d)\) 构造；子群 \(A_0\) 的指数是 \(o=1\)，即整个群，顶的份额 \(\tfrac4{3o+1}=1\)。保留的特征只有平凡特征，有界的特征是 \(3o=3\) 个二次特征 \(\chi_{-q},\chi_{-d},\chi_{qd}\)，宿主条件要求它们在 \(x\) 处满足 \(|G_\chi(x)|\le x^{1/2+\varepsilon}\)。若 (T) 与 \(R_1\) 的供给成立，则 (T) 给出族，族上的窗口不等式给出 \(G(x)\le x^{1/2+9\varepsilon}\) 在指数 \(\tfrac32\) 的窗口上成立，判据给出 \(\zeta(s)\neq0\)（\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)），这是 (ZF*) 在 \(N=1\) 处的实例，末端推导再给出 (S1)。所以黎曼猜想在这条路线中不能与 Dirichlet \(L\) 函数分开：即使 \(\psi=1\)，证明也要经过宿主域、辅助素数与它们的 \(L\) 函数。

## 在本问题中的作用

这是这条路线的总装配图。它说明三件事：从输入到 (ZF*) 的每一个纯逻辑步骤都有完整证明；全部数学内容集中在少数几个输入（七个不等式、核的联系、(V)、(LG)、\((\mathrm{LLC}^-)\)、主假设表的构造、识别）；最终陈述在 (ZF*) 之下是经核验的推论。全书的证明路线各部，就是为这张表中的输入提供论证。

## 出处

- paper-adriazola-route §1.2（论证概要）、§1.3（当前状态与内部包）、§6、§7.4、§9、§11（重构边界表）。
- paper-jaswal-zenodo §2.3（三个输入：(LG) 以 Row0b 的形式、RecTExists、VWin；VWin 由 (LG) 证明）、§2.4（证明项的展开）。
- alpoge-lean-archive：`src/Main.lean`；`src/Supplements/Kernels/MainTheorems.lean`（`allChi`、`rhOfAll`）；`Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`UpperTheory.FinalTheorems.everyCharacter_of_row`、`UpperTheory.FinalTheorems.everyCharacter`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（`UpperTheory.LiteratureTheorems.OpenLiteratureStatements`、`every_character_of_literature_of_vWin`）；`SiegelEisensteinSecondTermHypotheses.lean`（`nonempty_hyps_definite_side_of_closed_bound`、`every_character_of_theta_integrals_local_matching`）；`TopPlug.lean`；`Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/VwinOfRow.lean`（`UpperTheory.One.vwin_of_row`）；`Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean`（`UpperTheory.Zero.LLC.recTExists`）；`Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean`（`UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter`）。
