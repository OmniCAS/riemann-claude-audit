## 陈述

记号同 [[seven-inequalities]] 与 [[divisibility-link-condition]]：格数据族的一个成员，尺度为 \(x\)；系数域 \(\mathbb L\)；有限位 \(w\) 的权 \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\) 与分歧指数 \(e_w\)；链的长度 \(m\)、参数 \(f\)、\(b=e^{x^\varepsilon}\)、尺度参数 \(L=x^\varepsilon\)、规模参数 \(N_c\)、\(B_0=f\,m\,b\,x^\varepsilon\)。形式在 \(w\) 处的局部型与基本型不同时，称 \(w\) 是**扭位**。在扭位处，有限位上的可除性不适用，第 \(j\) 次提升有一个非负整数**损失** \(\eta_j(w)\)；在已有的重构中它是一个同余模的长度。记加权损失
\[
\bar\eta_j=\sum_{w\ \text{扭位}}\ell_w\,e_w\,\eta_j(w).
\]

\(\text{Ш}\) 项。设 \(E\) 是成员的宿主域，\(t\) 是链的秩参数（[[rank-scale-relation]]），它同时是扭的上限；秩的关系给出 \(t\le x^{400}\)，所以这些扭落在 \(\text{Ш}\) 窗口界 (V) 的范围 \(1\le i<\lfloor x^{401}\rfloor\) 之内（[[sha-budget]]）。对素数 \(\ell\) 与 \(1\le i<t\)，\(\text{Ш}_\ell(E,i)\) 是 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) 在 \(E\) 上的 Tate–Shafarevich 群（[[sha-of-tate-twist]]）。令
\[
vv(\ell)=\log\ell\sum_{1\le i<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}_\ell(E,i),\qquad V=\sum_\ell vv(\ell).
\]
**有限性条件** (SF) 要求这些群对一切素数 \(\ell\) 与 \(1\le i<t\) 都有限。

定义（链接条件 (LN)）。称族满足 **(LN)**，如果有常数 \(C,x_0\)，使对每个 \(x\ge x_0\)、尺度 \(x\) 处满足 (SF) 的每个成员与每次提升 \(j\)：只要级数 \(V\) 收敛，就有
\[
\bar\eta_j\le d_{Z_0}(j)\Bigl(C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)+V\Bigr),
\]
其中 \(d_{Z_0}(j)\) 是第 \(j\) 步的一个秩。称族满足**缺陷界** (DB)，如果有常数 \(C',x_0\)，使在同样的范围内 \(\bar\eta_j\le D_0\,C'x^\varepsilon(B_0+N_c)\)，\(D_0\) 是第 \(0\) 层的秩。(HV) 是 \(\text{Ш}\) 窗口界在族上的形式：(SF) 成立且 \(V\le\sqrt b\)（[[sha-window-bound-v]]）。

命题 1（由 (HV) 得到缺陷界）。设 \(\varepsilon>0\)，族满足 (HV)，以常数 \(C\) 满足 (LN)，并且每次提升都有 \(d_{Z_0}(j)=D_0\)。则族以常数 \(|C|+1\) 满足 (DB)。

定理（扭位处的损失，路线的声称）。路线构造的族满足 (LN)；更确切地说，(LN) 在设计类上是闭的，它是主假设清单中的分量 \(N_{\mathrm{LN}}\)（[[master-hypothesis-list]]）。这是代码中的定理，这里只追踪到它的陈述与证明结构 {{status:unverified}}。

## 证明

命题 1 的证明。由 (HV)，(SF) 成立，\(V\) 收敛，且 \(V\le\sqrt b\le b\)，因为 \(b=e^{x^\varepsilon}\ge1\)。取 \(x\) 足够大，使 \((\log x)^2\le x^\varepsilon\)。记 \(y=x^\varepsilon\)。则 \(f\,m\,b\,L^2=y\,B_0\)，\(N_c(\log x)^2\le y\,N_c\)；括号非负，所以
\[
C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)\le|C|\,y\,(B_0+N_c).
\]
又 \(f\,m\,y\ge1\)，所以 \(V\le b\le B_0\le y(B_0+N_c)\)。代入 (LN)，用 \(d_{Z_0}(j)=D_0\)，得 \(\bar\eta_j\le D_0(|C|+1)\,x^\varepsilon(B_0+N_c)\)。∎

### 机制

下面是已有重构给出的机制，按步骤列出。第一，扭位处的损失是一个同余模的长度：整形式格在一个 Hecke 直和项上的投影，模去落在这个直和项里的整形式。第二，按 Wiles 与 Lenstra 的方式，同余理想由 Selmer 群的长度控制，而这些长度正是 (V) 所界定的 Tate 扭的 \(\text{Ш}\)。第三，一个泛上闭链被提升到整的晶体格上，格由 Wach 模描述（[[wach-modules]]）；三条估计给出指数：带平凡商的晶体扩张的挠，以 Hodge 权的对数为常数（输入是 Tate、Sen、Fontaine、Wach、Berger 与 Bloch–Kato 的定理）；Berger 用 \(\zeta_{\ell^{s+1}}-1\) 处的滤过条件对 Wach 格的刻画；沿分圆 Galois 群的生成元 \(\gamma\) 的下降，其代价由下面的引理给出。第四，两条局部提升定理处理 Hodge 跳跃在相邻嵌入间大小交替的 Wach 模（“粗字母”与“细字母”），各给出一个以 \(\ell\) 的幂计的显式界；常数与其中各量的含义见出处中的重构。第五，素数 \(\ell=2,3\) 单独处理。

引理 2（沿 \(\gamma\) 下降的代价）。设 \(\ell\) 是奇素数，\(u\in\mathbb Z_\ell^\times\) 是拓扑生成元，\(H\ge1\)，\(M=\lfloor H/(\ell-1)\rfloor\)。则
\[
\sum_{k=1}^Hv_\ell(u^k-1)=M+v_\ell(M!)\le\frac{M\ell}{\ell-1}\le\frac{H\ell}{(\ell-1)^2}.
\]

证明。\(u\) 模 \(\ell\) 生成 \(\mathbb F_\ell^\times\)，所以 \((\ell-1)\nmid k\) 时 \(u^k\not\equiv1\pmod\ell\)，赋值为 \(0\)。令 \(w=u^{\ell-1}\)；它生成 \(1+\ell\mathbb Z_\ell\)，所以 \(w=1+\ell a\)，\(\ell\nmid a\)。若 \(j=\ell^sj'\)，\(\ell\nmid j'\)，则 \(w^{j'}\equiv1+j'\ell a\pmod{\ell^2}\)，赋值恰为 \(1\)；而对 \(z=1+\ell^rc\)（\(r\ge1\)，\(\ell\nmid c\)），二项式展开给出 \(z^\ell=1+\ell^{r+1}c+(\text{赋值}\ge r+2\text{ 的项})\)，因为 \(\ell\) 是奇数。于是 \(v_\ell(w^j-1)=1+v_\ell(j)\)。对 \(k=(\ell-1)j\)，\(j=1,\dots,M\) 求和，得到 \(M+\sum_{j\le M}v_\ell(j)=M+v_\ell(M!)\)。由 Legendre 公式 \(v_\ell(M!)=(M-s_\ell(M))/(\ell-1)\le M/(\ell-1)\)，两个不等式随之成立。∎

在 Wach 模上，\(\gamma-1\) 在 \(\pi^kN/\pi^{k+1}N\) 上作用为 \(\chi(\gamma)^k-1\)，所以去掉 \(\pi^H\) 的代价至多是 \(\ell\) 的 \(H\ell/(\ell-1)^2\) 次幂：这就是指数的主项。界是渐近最优的：\(H=(\ell-1)\ell^r\) 时两边之比趋于 \(1\)。

### 在路线中的位置

缺陷界 (DB) 进入可除性链接条件的条件形式：若 (DB) 与扭位的覆盖条件成立，则 \((L_{\mathrm{DIV}})\) 成立（[[divisibility-link-condition]]），从而支持记账中的 (A3) 与 (A4)（[[seven-inequalities]]）。命题 1 是 \(\text{Ш}\) 窗口界进入族论证的两个位置之一，另一个是宿主的供给（[[sha-budget]]）。(LN) 本身是主假设清单的分量：清单要求它在设计类上闭（[[master-hypothesis-list]]）。在最终的路线上，它由每个成员的一组“Galois 前提条件”、族的事实与 \(\ell=2,3\) 处的单独界推出；这一证明的文献输入是 Fontaine 关于 \(B_{\mathrm{cris}}\) 的基本性质、整体 Artin 互反、局部 Bloch–Kato、局部 Tate 对偶、局部 Euler 示性数、局部有限性，以及 Bhatt–Scholze 关于晶体格的定理（[[de-rham-crystalline-semistable]]、[[lit-de-rham-pst]]）。最终定理的这一半，也是开放文献陈述 \(O\) 被使用的地方，其中两个分量是弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）。

### 追踪到哪里

我们读了 (LN)、(DB)、(SF)、加权损失与 \(\text{Ш}\) 项的定义，上面的陈述就是它们的内容；命题 1 在代码中的证明与上面的证明逐步一致。(LN) 对构造的族成立这一定理，其机制由重构给出，止于 Wach 模计算的共享层，即内部包 PC-3（[[package-pc3-wach-modules]]），这一层的证明没有人读完；重构者也没有找到这一界的文献出处。另有一个未解决的问题：在最终定理依赖的声明中，没有一条把 \(\eta_j(w)\) 等同于格的指标的缺陷；能做这件事的声明存在，但最终定理不依赖它们 {{status:unverified}}。

## 例子

下降代价的数值。\(\ell=11\)、\(u=2\)（\(2\) 生成 \((\mathbb Z/121)^\times\)）、\(H=1100\)：\(M=110\)，代价 \(110+v_{11}(110!)=110+10=120\)，上界 \(1100\cdot11/100=121\)。\(\ell=3\)、\(u=2\)、\(H=1458=2\cdot3^6\)：\(M=729\)，\(v_3(729!)=(729-1)/2=364\)，代价 \(1093\)，上界 \(1458\cdot3/4=1093.5\)，几乎取到。八个奇素数、每个素数四个生成元、\(H\le3000\) 的全部情形见[计算一栏](#/computations?at=cyclotomic-descent)。

阈值有多大。命题 1 用到 \((\log x)^2\le x^\varepsilon\)。取 \(\varepsilon=\tfrac1{100}\)，这在 \(\log x\ge1456.8\) 时成立，即 \(x\ge10^{632.7}\)。在 \(x=10^{40}\) 处，\(x^\varepsilon\approx2.51\)，\(b\approx12.3\)，\(\sqrt b\approx3.51\)，而 \((\log x)^2\approx8483\)，不等式远不成立。(DB) 中的“对充分大的 \(x\)”指的就是这样的尺度。

## 在本问题中的作用

扭位处的损失是承重点 (B) 中“损失界”的一部分（[[load-bearing-b-divisibility]]）：提升在扭位处不保持整结构，不能靠扭去掉的部分由 Tate 扭的 \(\text{Ш}\) 度量，窗口界 (V) 把它压到 \(\sqrt b\)，命题 1 再把它吸收进记账的误差。这一页的机制是路线中 \(p\) 进 Hodge 理论用得最重的地方。

## 出处

- paper-adriazola-route §4.6（同余模、泛上闭链、Wach 实现、沿 \(\gamma\) 下降的代价 \(\lfloor H/(\ell-1)\rfloor+v_\ell(\lfloor H/(\ell-1)\rfloor!)\le H\ell/(\ell-1)^2\)、两条局部提升定理与常数 \(40\,\mathrm{Sg}\)、\(32\)、\(31.108\)），§6（接口陈述 R4 中的两个界），§1.3（内部包 PC-3）。
- paper-jaswal-zenodo §5、Table 1（没有找到这一界的文献出处）。
- paper-rubinstein-zeta §III.9（式 (III.257)；\(\eta_j(w)\) 与格指标缺陷的等同在所读声明中没有建立）。
- 同余模与 Selmer 群：Wiles 1995；Lenstra 1995。Wach 模：Wach 1996；Berger 2004。
- alpoge-lean-archive：`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`etaSum`、`vvTerm`（对 \(1\le i<t\) 求和，\(t\) 是秩数据中链的秩 `Ranks.t`）、`ShaFinOdd`、`LinkN_at`、`LinkN`、`DIVinN_at`、`DIVinN`、`LinkEta`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean`（`HypV`、`vvRecord`、`divinN_at`、`divinN_of_hypV`）；`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkNFam.lean`（`linkN_of_twGood_galoisPreconditions`、`linkN_of_boundAtTwoThree_slot`）；`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（`published_results_local`：这一证明的文献输入）；`src/Formalism/SharpRestriction/LevelLetterCocycles/LiftingTheory.lean`（`coreWA`）。
