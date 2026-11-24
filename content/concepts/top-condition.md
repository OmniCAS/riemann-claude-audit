## 定义

顶条件是一条一致的族存在原理：只要好的宿主在窗口上存在，就有在这些窗口上满足联系链条件的族。宿主要求、族类 \(C_G(\lambda)\)、(HV) 与 \(\mathrm{Conn}\) 见[[families-of-lattice-data]]，宿主的供给见[[supply-theorem]]。

定义（顶条件 (T)）。**顶条件** (T) 断言：对每个 \(\lambda>1\) 与每个宿主要求 \(G\)，若

(a) \(G\) 有指数 \(\lambda\) 的宿主供给 \(\mathrm{Sup}_\lambda(G)\)，并且

(b) \(C_G(\lambda)\) 中每个族满足 (HV)，

则 \(\mathrm{Conn}(C_G(\lambda))\)：有 \(e_D,e_L\) 与 \(\varepsilon_1>0\)，使对每个 \(0<\varepsilon<\varepsilon_1\)，\(C_G(\lambda)\) 中有参数为 \(\varepsilon\) 的族，它在窗口集的一切大尺度上满足 (TC)。

(T) 对一切要求 \(G\) 陈述，而路线只用到 \(G=R_\psi\)。对 \(R_\psi\)，(b) 是自动的（[[families-of-lattice-data]]的命题 (b)），所以只剩 (a)。

### 联系数据的存在

定理（有联系链的数据族存在）。设 (G)、(V) 成立，且 \(H(N_{\mathrm{LN}},\mathrm{DS})\) 有元素。则对每个本原特征 \(\psi\)，有 \(\varepsilon_1>0\)，使对每个 \(0<\varepsilon<\varepsilon_1\)，有参数为 \(\varepsilon\) 的格数据族 \(\mathcal F\)，满足：

1. \(\mathcal F\) 有指数 \(\tfrac32\) 的窗口；
2. 在每个 \(x>x_1\) 的每个成员处，\(\operatorname{cyc}\psi\) 的宿主条件以常数 \(4\) 成立，宿主域满足 \(\mathrm{SZ}(E,t,\sqrt b)\)；
3. 有常数 \(K,c_{HH},e_K,C_L,x_0\)，使 \(\mathcal F\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F)\) 处以 \(e_D=2\)、\(e_L=0\) 满足 (TC)。

## 证明

由[[shape-theorem]]的推论，(G) 与 \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\) 推出 (T)，并且推出时的指数是 \(e_D=2\)、\(e_L=0\)。固定本原特征 \(\psi\)。由[[supply-theorem]]，(V) 在 \(\psi\) 处的形式推出 \(\mathrm{Sup}_{3/2}(R_\psi)\)。由[[families-of-lattice-data]]的命题 (b)，\(C_{R_\psi}(\tfrac32)\) 中每个族满足 (HV)。把 (T) 用于 \(\lambda=\tfrac32\) 与 \(G=R_\psi\)，得到 \(\mathrm{Conn}(C_{R_\psi}(\tfrac32))\)：有 \(\varepsilon_1\)，对每个 \(0<\varepsilon<\varepsilon_1\) 有 \(\mathcal F\in C_{R_\psi}(\tfrac32)\) 与常数，使 (TC) 在 \(\mathcal W(\mathcal F)\) 的大尺度上成立。族类的成员资格就是第 1、2 条，\(\mathrm{Conn}\) 就是第 3 条。∎

## 例子

量词的次序：对每个 \(\psi\)，存在 \(\varepsilon_1\)；对每个 \(\varepsilon<\varepsilon_1\)，存在族 \(\mathcal F\)；存在常数与 \(x_0\)；对 \(\mathcal W(\mathcal F)\) 中每个 \(x\ge x_0\)，(TC) 成立。族可以随 \(\varepsilon\) 变，常数可以随族变，但不能随 \(x\) 变；[[window-inequality-on-families]]说明了为什么常数必须在 \(x\) 之前选定。

取 \(\psi=\chi_{-4}\)：\(o=2\)，循环层级的函数是 \(G+\tfrac17G_{\chi_{-4}}\)。定理给出的族在一列窗口 \([Y,Y^{3/2}]\) 上带有满足 (TC) 的数据。供给的宿主在每个尺度上满足秩–尺度关系（[[rank-scale-relation]]）：取 \(\varepsilon=\tfrac1{100}\)，宿主的次数 \(4n\) 满足 \(x^{2.08}\le n\le2x^{2.08}\)，链长约为 \(x^{0.4994}\)，在 \(x=10^{12}\) 处分别是 \(n\approx10^{25}\) 与 \(m\approx10^{6}\)。

本部的依赖关系：
\[
H\neq\varnothing\ \text{与}\ (\mathrm G)\ \xrightarrow{\ \text{形状定理、桥引理}\ }\ (\mathrm T),\qquad (\mathrm V)\ \xrightarrow{\ \text{供给定理}\ }\ \mathrm{Sup}_{3/2}(R_\psi),\qquad (\mathrm T)+\mathrm{Sup}\ \longrightarrow\ (\mathrm{ZF}).
\]
形状定理与供给定理之后的每一步都是逻辑；\(H\) 的非空、(V) 与九条链接条件的数学内容在前面各部 {{status:unverified}}。

## 在本问题中的作用

顶条件是窗口不等式的供给 (II)：它与条件形式 (I)（[[window-inequality-on-families]]）一起给出[[main-theorem-analytic]]的假设，从而得到 (ZF)（[[top-condition-implies-zf]]）。它对一切宿主要求陈述，使宿主的存在（来自 \(\text{Ш}\) 窗口界）与族的存在（来自主假设表）分开：前者在[宿主域与辅助素数](#/book/part-host)，后者在[[shape-theorem]]与[[master-hypothesis-list]]。这条路线声称 (T) 成立；它在 Lean 内核意义下已由他人检查，但它所依赖的主假设表的构造还没有完整的书面证明。

## 出处

- paper-jaswal-zenodo §3.9（TopG：对每个 \(\lambda>1\) 与每个要求，若宿主在窗口上存在且类中每个族满足 HypV，则 FamilyClassConnected）。
- paper-adriazola-route §9（R5：存在性陈述与它的输入）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.TopG`、`hypV_of_cls`）；`DivinNOfHypV.lean`（`FamilyClassConnected`）；`SupplyChi.lean`（`UpperTheory.Top.supplyChi`）；`Supply.lean`（`GChi`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopShape.lean` 与 `ShapeOf.lean`（(T) 由形状与桥得到）。
- 数值：按[[rank-scale-relation]]的 (RV) 计算。
