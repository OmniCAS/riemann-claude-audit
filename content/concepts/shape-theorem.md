## 陈述

形状定理把[[master-hypothesis-list]]的四十六个分量与 Green 参数化（[[statement-g-green]]）整理成[[assembly-theorem]]的输入，得到[[top-condition]]。为了让主假设表只出现一次，路线把论证拆成两半：“形状”是一个对表的各分量全称量化的蕴含，“桥”把表的一个元素代进去。

定义（形状）。设 \(V,\mathrm{NR}\) 是命题，\(N\) 是族类上的谓词，\(\mathcal G\) 是命题。**形状** \(S(V,\mathrm{NR},N,\mathcal G)\) 是这样一个陈述：对 \(H(N,\mathrm{DS})\) 的元素的四十六个分量的任意一组取值（逐个作为变量，不打包成一个元素），在附加假设 \(V\) 与 \(\mathrm{NR}\) 之下，\(\mathcal G\) 成立。\(V\) 与 \(\mathrm{NR}\) 是两个侧位置。

定理（形状定理）。(G) 推出 \(S(\top,\top,N_{\mathrm{LN}},(\mathrm T))\)，其中 \(\top\) 是恒真命题，\(N_{\mathrm{LN}}(\mathcal C)\) 是“(LN) 在 \(\mathcal C\) 上闭”，(T) 是顶条件。

引理（桥引理）。若 \(S(V,\mathrm{NR},N,\mathcal G)\)、\(V\)、\(\mathrm{NR}\) 成立，并且 \(H(N,\mathrm{DS})\) 有元素，则 \(\mathcal G\) 成立。

推论。(G) 与 \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\) 推出 (T)。

## 证明

桥引理。取 \(H(N,\mathrm{DS})\) 的一个元素，把它的分量依次代入 \(S\)，再代入 \(V\) 与 \(\mathrm{NR}\)。只有三处不是原样代入：选择 \(\sigma\) 拆成它的六个部分；两个条件换成与之等价的形式；定号行取出它的投影。得到 \(\mathcal G\)。∎

推论由桥引理，取 \(V=\mathrm{NR}=\top\)。

形状定理。固定 \(H(N_{\mathrm{LN}},\mathrm{DS})\) 的四十六个分量的取值，其中族类为 \(\mathcal A\)。要证 (T)：设 \(\lambda>1\)，\(G\) 是宿主要求，在指数 \(\lambda\) 的窗口上有宿主的供给，并且 \(C_G(\lambda)\) 中每个族满足 (HV)；要证 \(\mathrm{Conn}(C_G(\lambda))\)。用[[assembly-theorem]]，取
\[
\mathcal C=\mathcal A^{\mathrm{ch}},\qquad\mathcal C'=(\mathcal A\cap C_G(\lambda))^{\mathrm{ch}},\qquad\mathcal E=C_G(\lambda),\qquad C_{\mathrm{abs}}=2,\ C_0=3,\ e_D=2,\ e_L=0 .
\]
需要检查组装定理的四个前提。

(a) 设计存在。(M2) 与 Minkowski 定理（[[minkowski-finite-subgroups]]）给出 \(\mathcal A\cap C_G(\lambda)\) 的好扭部分的设计选择，这里用到宿主的供给；再由 (M1) 的选择、(M3) 的义务、(M6) 的两个闭条件与 (M7) 的解析输入，按[[closed-conditions]]的命题 3 得到 \(\mathcal C'\) 的光滑、好扭部分的设计存在，\(C_0=3\)。

(b) 包含关系 \(\mathcal C'\subset\mathcal C\)、\(\mathcal C'\subset\mathcal E\) 由定义直接得到。

(c) (HV) 是 (T) 的前提。

(d) 九条链接条件在 \(D_3(\mathcal A)=\mathrm{Des}(\mathcal A^{\mathrm{ch}},3)\) 上闭：

- (LN)：就是 (M5) 的分量 \(N_{\mathrm{LN}}(D_3(\mathcal A))\)；
- \((L\eta)\) 与 \((L_G)\)：由 (M1) 的选择与 (M3) 的义务；
- (LIRR)：由 (G)、(M1) 的选择与 (M5) 的不可约性行（[[statement-g-green]]的命题）；
- 秩等式：由 (M1) 的选择，(M4) 中关于本原行、行的 \(\lambda\) 条件与除法行的条件，以及 (M5) 中水平投影的满射性；
- \((L_{\mathrm{DIV}})_t\)，\(C_{\mathrm{abs}}=2\)：由 (M4) 的全部行条件（包括可除性一侧周期的联系、行的连接与链的格的稳定性），(M5) 中的定号行、点与周期的整性、列的界、关于选择的条件与 (RP)，以及 (M7) 中间隙的衰减与行空间的有限维，经除法核的常数界；
- \((L\nu)\wedge\mu\) 秩与 (Lgl)：由[[global-link-proof]]，输入是 (M3)、(RP)、(MV) 与 (GM)；
- (LS)：由 (M5) 中的定理 \(S\)、框架条件、行的条件与点计数，(M4) 中体积与符号的无关性，以及 (M7) 中关于行与轨道和的输入（包括一次提升的代价）。

组装定理给出 \(\mathrm{Conn}(C_G(\lambda))\)，指数 \(e_D=2\)、\(e_L=0\)。\(\lambda\) 与 \(G\) 是任意的，所以 (T) 成立。∎

这个证明只是把分量分派给九个输入；每个输入在设计类上闭这件事，由各条链接条件所在的部分论证，在这里只读到陈述与它们的调用。

## 例子

两个侧位置在路线中都是恒真命题，所以桥引理中的 \(V\) 与 \(\mathrm{NR}\) 不提供任何东西；在形状的定义中，它们只是为别的组装预留的位置 {{status:code-review}}。

形状与桥的分工可以用一个最小的例子说明。设表只有两个分量：一个数 \(c\) 与条件 \(c>0\)，目标是 \(\exists y>0,\ y^2=c\)。形状是“对一切 \(c\) 与一切 \(c>0\) 的证明，\(\exists y>0,\ y^2=c\)”，它是一个与具体的 \(c\) 无关的定理；桥是“若表有元素，即有某个 \(c>0\)，则目标成立”。在路线中，形状定理的证明是组装的逻辑，桥引理只是代入，而“表有元素”是一个独立的、很深的构造。

九个输入与表的分组之间的对应：

| 组装定理的输入 | 来自 |
|---|---|
| 设计存在 | (M1)、(M2)、Minkowski 定理、宿主的供给、(M3)、(M6)、(M7) |
| (LN) | (M5) |
| \((L\eta)\)、\((L_G)\) | (M1)、(M3) |
| (LIRR) | (G)、(M1)、(M5) |
| 秩等式 | (M1)、(M4)、(M5) |
| \((L_{\mathrm{DIV}})_t\) | (M4)、(M5)、(M7) |
| \((L\nu)\wedge\mu\) 秩、(Lgl) | (M3)、(M5) 的 (RP)、(M7) 的 (MV) 与 (GM) |
| (LS) | (M4)、(M5)、(M7) |
| (HV) | (T) 的前提 |

## 在本问题中的作用

形状定理是从主假设表到顶条件的一步：(G) 与表的非空推出 (T)，再由[[top-condition-implies-zf]]与宿主的供给推出 (ZF)。它本身只是逻辑，把表的分量分派给九条链接条件；每条链接条件的数学内容在别的部分：\((L_G)\) 与 \((L_{\mathrm{DIV}})\) 在[有限位上的可除性](#/book/part-inert)，(LS) 与框架定理在[阿基米德侧](#/book/part-archimedean)，(LN) 在[Galois 侧](#/book/part-galois)，定号行与周期在[记录](#/book/w-records)。

## 出处

- paper-jaswal-zenodo §2.4（证明项的展开：`forall_goal_of_shape_of_hyps`、`shape_closed_link_n_of_green`，两个侧假设取为 True），§4.5。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean`（`UpperTheory.Top.shape_closed_link_n_of_green`）；`ShapeOf.lean`（`GlobalTheory.Fc.goal_of_shape_of_hyps`、`GlobalTheory.Fc.forall_goal_of_shape_of_hyps`）；`TopPlug.lean`（以 `trivial, trivial` 调用）；`Development/AutomorphicArithmetic/CharacterBoxes/DesWin.lean`（`topDesWin`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean`（`GlobalTheory.Top.link_gl`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkIrr.lean`（`closed_linkIRR_of_join_count`）、`LinkEx.lean`（`GlobalTheory.Top.designExists_of_tuSize_aux4n_litThin`）；平行的形式：`Development/AutomorphicArithmetic/CharacterBoxes/ShapeWin.lean`（`UpperTheory.Top.shapeWin`）。
