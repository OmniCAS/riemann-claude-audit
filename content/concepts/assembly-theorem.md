## 陈述

组装定理把“每条链接条件对足够大的族成立”与“足够大的族存在”合成“族类含有联系族”。闭条件、设计类与设计存在见[[closed-conditions]]，族类与 \(\mathrm{Conn}\) 见[[families-of-lattice-data]]，(TC) 见[[tied-chain-condition]]。

链接条件。下面九条都是关于族 \(\mathcal F\)（与参数 \(C_H\)）的条件，“最终”指对一切大 \(x\) 与 \(x\) 处的一切成员成立；\(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\)，\(e_w\) 是分歧指数，\(\eta_j(w)\) 是第 \(j\) 次提升在扭位 \(w\) 处的缺陷，\(D_0\) 是公共的维数。

1. (LN)（[[loss-at-twisted-places]]）：最终，只要宿主的 \(\text{Ш}\) 有限，每次提升 \(j\) 的扭缺陷满足
\[
\sum_{w\ \text{扭}}\ell_we_w\eta_j(w)\le d_{Z_0}(j)\Bigl(C\bigl(fmbL^2+(\log x)^2N_c\bigr)+\sum_l\log l\sum_{1\le i<t}\operatorname{length}\text{Ш}_l(E,i)\Bigr).
\]
2. \((L\eta)\)：最终，成员的局部数据覆盖全部扭位。
3. (LIRR)：最终 \(0\le\delta\le\exp(-x^{\varepsilon/(7J)})\)，\(\delta\) 是斜率不等式的缺陷。
4. 秩等式：最终 \(d_{Z_0}(j)=D_0\) 对每次提升成立。
5. \((L_{\mathrm{DIV}})_t\)：在 (Tu) 与 (Sz) 之下，\((L\eta)\) 与 (DB) 推出 \((L_{\mathrm{DIV}})\)，误差指数为 \(C_{\mathrm{abs}}\varepsilon\)（[[divisibility-link-condition]]）；这里 (DB) 指最终 \(\sum_{w\ \text{扭}}\ell_we_w\eta_j(w)\le D_0\,C\,x^{\varepsilon}(B_0+N_c)\)。
6. \((L\nu)\) 与 \(\mu\) 秩条件：在选择条件 \(\mathrm{Ch}(C_0,C_H)\) 之下，格的满秩与 \(\mu\) 秩条件成立。
7. \((L_G)\)（[[link-condition-lg]]）：增益估计。
8. (LS)（[[near-orthogonality-theorem-s]]）：在 (Tu) 之下，Hilbert–Schmidt 近正交，参数至多 \(\exp(-x^{\varepsilon/8})\)。
9. (Lgl)（[[global-link-proof]]）：在 (Tu) 与 (Sz) 之下，选择条件与全局输入 \((L_G)\wedge(\mathrm{LS})\wedge(\mathrm{LIRR})\wedge(L_{\mathrm{DIV}})\wedge(L\mu)\) 推出：有常数使 (TC) 以指数 \(e_D,e_L\) 在 \(\mathcal W(\mathcal F)\) 的一切大 \(x\) 处成立。

其中 \((L\mu)\) 是 R1：\(\bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma(w,\mathrm{sg}_u(w))\bigr|\le C\,X''\)。

定理（组装）。设 \(\mathcal C,\mathcal C',\mathcal E\) 是族类，\(C_{\mathrm{abs}},C_0,e_D,e_L\) 是实数，并且

(a) 设计存在 \(\mathrm{DE}(\mathcal C'_{\mathrm{sm,tw}},C_0)\) 成立，\(\mathcal C'_{\mathrm{sm,tw}}\) 是 \(\mathcal C'\) 中 \(D_\Gamma\) 光滑、扭为好的族；

(b) \(\mathcal C'\subset\mathcal C\)，\(\mathcal C'\subset\mathcal E\)；

(c) \(\mathcal E\) 中每个族满足 (HV)；

(d) 九条链接条件都在设计类 \(\mathrm{Des}(\mathcal C,C_0)\) 上闭。

则 \(\mathrm{Conn}(\mathcal E)\) 成立，指数为 \(e_D,e_L\)。路线取 \(C_{\mathrm{abs}}=2\)，\(C_0=3\)，\(e_D=2\)，\(e_L=0\)。

## 证明

第一步，合取。由[[closed-conditions]]的命题 1 (a)，九条链接条件的合取在 \(\mathrm{Des}(\mathcal C,C_0)\) 上闭：有 \(\varepsilon_1>0\)，对每个 \(0<\varepsilon\le\varepsilon_1\) 有传送 \(K_\varepsilon\)，使 \(\mathrm{Des}(\mathcal C,C_0)\) 中每个 \((K_\varepsilon,C_H)\) 大的族满足全部九条。设 (a) 的阈值是 \(\varepsilon_3\)，令 \(\varepsilon_*=\min(\varepsilon_1,\varepsilon_3)\)。

第二步，取族。设 \(0<\varepsilon<\varepsilon_*\)。把 (a) 用于传送 \(K_\varepsilon\)：有 \(\mathcal F\in\mathcal C'_{\mathrm{sm,tw}}\) 与 \(C_H\ge0\)，\(\mathcal F\) 是 \((K_\varepsilon,C_H)\) 大的，满足 \(\mathrm{Ch}(C_0,C_H)\)、(Tu) 与 (Sz)。由 (b)，\(\mathcal F\in\mathcal C\)；它光滑、扭好、满足选择条件与两条大小条件，所以 \(\mathcal F\in\mathrm{Des}(\mathcal C,C_0)\)，九条链接条件对 \(\mathcal F\) 与这个 \(C_H\) 成立。

第三步，缺陷界 (DB)。由 (b)，\(\mathcal F\in\mathcal E\)，由 (c) 它满足 (HV)：最终 \(\text{Ш}\) 有限，且 \(V:=\sum_l\log l\sum_{i<t}\operatorname{length}\text{Ш}_l(E,i)\le\sqrt b\)。记 \(y=x^\varepsilon=L\)，\(B_0=fmb\,y\)。取 \(x\) 大到使 \((\log x)^2\le y\)。由 (LN) 与秩等式，
\[
\sum_w\ell_we_w\eta_j(w)\le D_0\bigl(C(fmb\,y^2+(\log x)^2N_c)+V\bigr)\le D_0\bigl(|C|\,y(B_0+N_c)+V\bigr).
\]
又 \(V\le\sqrt b\le b\le B_0\le y(B_0+N_c)\)，因为 \(b\ge1\)、\(fmy\ge1\)、\(N_c\ge0\)。所以 (DB) 以常数 \(|C|+1\) 成立。这是[[loss-at-twisted-places]]。

第四步，可除性与斜率。由 \((L_{\mathrm{DIV}})_t\)、(Tu)、(Sz)、\((L\eta)\) 与 (DB) 得 \((L_{\mathrm{DIV}})\)。由 \((L_{\mathrm{DIV}})\)、满秩、\(\mu\) 秩条件、(Tu) 推出的 \(\log T_u\) 的界与 (Sz) 推出的 \(\log D_\Gamma\) 的界，得 \((L\mu)\)：格 \(N_u\) 定义为 \(N_u^H\) 乘以分式理想 \(\prod_w\mathfrak P_w^{-\lfloor e_w\mathrm{sg}_u(w)\rfloor}\)，由有限位处斜率的修改公式（[[slope-modification-finite-places]]），它的斜率与 \(\mu(N_u^H)+\sum_w\sigma(w,\mathrm{sg}_u(w))\) 之差来自取整；增益在 \(X''\) 以上的素数处为零，而 \(\log T_u\)、\(\log D_\Gamma(u)\) 至多是 \(X''\) 的常数倍，所以这个差至多 \(C\,X''\)。

第五步，联系。现在选择条件与全局输入 \((L_G)\)、(LS)（由 (Tu)）、(LIRR)、\((L_{\mathrm{DIV}})\)、\((L\mu)\) 都成立。由 (Lgl)（用 (Tu) 与 (Sz)），有常数 \(K,c_{HH},e_K,C_L,x_0\) 使 \(\mathcal F\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F)\) 处以指数 \(e_D,e_L\) 满足 (TC)。而 \(\mathcal F\in\mathcal E\)。\(\varepsilon\in(0,\varepsilon_*)\) 是任意的，这就是 \(\mathrm{Conn}(\mathcal E)\)。∎

证明本身只是量词与实数不等式的整理。数学内容在九条链接条件能否在设计类上闭，以及设计存在是否成立；它们由[[shape-theorem]]从[[master-hypothesis-list]]的分量与 Green 参数化提供。

## 例子

九条链接条件分别服务于[[bookkeeping-lemma]]的哪些假设：

| 链接条件 | 提供 |
|---|---|
| (LN)、秩等式与 (HV) | (DB)：扭位处的缺陷，进入 (H2) 即 (A4) 的误差 |
| \((L\eta)\)、\((L_{\mathrm{DIV}})_t\) | (H2)、(H3)、(H4)、整性 \(B_u(N_u)\subset R^\vee\)、高度界、Bessel 恒等式、(H10) |
| \((L\mu)\) 与 \((L_G)\) | (H7) 即 (A2)，以及损失 (H8) 即 (A1) |
| (LS)、(LIRR)、\((L_{\mathrm{DIV}})\)，以及选择条件中的比例与编码条件 | 框架定理 (H9) 与参数 (H11) |
| 满秩、\(\mu\) 秩与 \((L_{\mathrm{DIV}})\) | 格条件：成员的格满秩，并满足 \(\mu\) 秩条件 |
| (Lgl) | 把以上各条与大小、细尺度、\(x\) 处的值合成 (TC) |

(H1)、(H5)、(H6) 不来自链接条件，而来自族条件：正性、计数（连同 (Tu)）、基格斜率的上下界（[[global-link-proof]]的第一步）。

“最终”可以非常远。第三步要求 \((\log x)^2\le x^\varepsilon\)。取 \(\varepsilon=\tfrac1{100}\)，记 \(u=\log x\)，条件是 \(2\log u\le u/100\)，它在 \(u\ge1457\) 时成立，即 \(x\ge10^{633}\)。窗口判据只需要任意远的窗口，所以这样的阈值无害。

指数 \(e_D=C_{\mathrm{abs}}\)：(Lgl) 在路线中以 \(e_D=C_{\mathrm{abs}}\) 证明，因为 \((L_{\mathrm{DIV}})\) 中 (A4) 的误差是 \(C\,m(B_0+N_c)x^{C_{\mathrm{abs}}\varepsilon}\)；损失一侧没有 \(x\) 的幂，\(e_L=0\)。于是窗口不等式的指数是 \(\tfrac12+(2+0+7)\varepsilon=\tfrac12+9\varepsilon\)。

## 在本问题中的作用

组装定理是[[shape-theorem]]的最后一步：形状定理把主假设表的分量与 Green 参数化整理成九条闭的链接条件与一个设计存在，然后调用这条定理得到 \(\mathrm{Conn}(C_G(\lambda))\)，也就是[[top-condition]]的结论。它与[[window-inequality-on-families]]一起，构成从链接条件到 (ZF) 的纯逻辑部分；七个不等式对实际格成立的数学内容全在九条链接条件里，由[有限位上的可除性](#/book/part-inert)、[阿基米德侧](#/book/part-archimedean)、[Galois 侧](#/book/part-galois)与[记录](#/book/w-records)各部提供，这条路线声称它们成立。

## 出处

- paper-jaswal-zenodo §3.9（TopG 以 \(e_D=2\)、\(e_L=0\) 证明），§4.1（LinkGLOBAL 与五条全局输入），§4.5（DIVinN 由 (HV)、LinkN 与秩等式得到）。
- paper-adriazola-route §6（R1–R4 与 LinkDIV、LinkMu、LinkN）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/DesWin.lean`（`UpperTheory.Top.topDesWin`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkN`、`LinkEta`、`LinkIRR`、`SmallLevelRankEq`、`DIVinN`、`BesselId`、`LinkMu`、`LinkDIV`、`LinkDIVt`、`LinkG`、`LinkS`、`GlobalTheoremInputs`、`LinkGLOBAL`）；`Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean`（`divinN_at`、`divinN_of_hypV`、`log_sq_le_rpow`）；`Formalism/SharpRestriction/AdmissibleParameterJoins/SumLogPrimeFactorsLe.lean`（`linkMu_of_linkDIV`）；`Development/AutomorphicArithmetic/CharacterBoxes/ShapeWin.lean`、`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean`（以 \(2,3,2,0\) 调用）；`Formalism/SharpRestriction/GlobalSchurBounds/LogXLowerFamilyOfTheorems.lean`（`FamGLmin.link8`，(Lgl) 以 \(e_D=C_{\mathrm{abs}}\)、\(e_L=0\) 成立）。
- 数值：\(2\log u\le u/100\) 的阈值直接计算。
