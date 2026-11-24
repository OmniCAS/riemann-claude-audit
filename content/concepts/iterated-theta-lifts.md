## 内容

### 定义

设 \(E/F\) 是 CM 扩张，\(X_0,X_1,\dots,X_m\) 是 \(E\) 上维数递增的一串空间，相邻两个构成酉对偶对 \((U(X_{j-1}),U(X_j))\)（Hermite 空间与斜 Hermite 空间交替出现；也可以把其中一个的型乘以纯虚数，[[reductive-dual-pairs]]）。对每一步取 Schwartz 函数 \(\phi_j\)，得到整体 theta 提升 \(\theta_j=\theta_{\phi_j}\)，它把 \(U(X_{j-1})\) 上的自守形式送到 \(U(X_j)\) 上的自守形式（[[global-theta-lift]]）。**迭代 theta 提升**是复合
\[
\theta_m\circ\theta_{m-1}\circ\cdots\circ\theta_1 .
\]
经典的情形是每一步都沿一个 Witt 塔向上：\(X_j\) 由与 \(X_{j-1}\) 成对偶的那一类空间的某个各向异性空间添加若干双曲平面得到。Rallis 的塔理论说明每一步何时非零、何时给出尖形式，在稳定范围内每一步都非零（[[theta-towers-stable-range]]）。

若各 \(X_j\) 全定号，每个 \(U(X_j)\) 上的形式是第 \(j\) 层格类 \(L^{(j)}_1,L^{(j)}_2,\dots\) 上的函数，第 \(j\) 步是有限和
\[
(\theta_j\varphi)(L')=\sum_i\frac1{|\Gamma^{(j-1)}_i|}\,K_j\bigl(L^{(j-1)}_i,L'\bigr)\bigl(\varphi(L^{(j-1)}_i)\bigr),
\]
其中 \(\Gamma^{(j-1)}_i\) 是格的自同构群，核 \(K_j(L,L')\) 由格对 \((L,L')\) 的 theta 函数在原点的导数给出。所以迭代提升就是矩阵之积，中间夹着对角矩阵 \(\operatorname{diag}(1/|\Gamma_i|)\)；相邻两步共用同一个中间指标集。

### 在表示上的效果

按 Adams 猜想描述的图景（在许多情形已经证明），把 \(U(n)\) 的表示 \(\pi\) 提升到维数更大的 \(U(n+r)\)，若提升非零，它的 Arthur 参数是 \(\pi\) 的参数（用一个特征扭过）再添一块 \(\mu\boxtimes S_r\)，\(S_r\) 是 \(\mathrm{SL}_2\) 的 \(r\) 维不可约表示。在分裂位处，这一块就是局部提升在 Satake 参数中添上的长为 \(r\) 的一段（[[local-theta-correspondence]]）。迭代 \(m\) 次，就添上 \(m\) 块。

### 可除性相加

命题。设 \(T_j\colon M_{j-1}\otimes\mathbb Q\to M_j\otimes\mathbb Q\)（\(j=1,\dots,m\)）是线性映射，\(\Lambda_j\subset M_j\otimes\mathbb Q\) 是格，\(p\) 是素数。若 \(T_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) 对每个 \(j\) 成立，则
\[
T_m\circ\cdots\circ T_1(\Lambda_0)\subset p^{e_1+\cdots+e_m}\Lambda_m .
\]

证明：对 \(m\) 归纳，\(T_m(T_{m-1}\cdots T_1\Lambda_0)\subset T_m(p^{e_1+\dots+e_{m-1}}\Lambda_{m-1})\subset p^{e_1+\dots+e_m}\Lambda_m\)。∎

要点在于前一步的目标格就是后一步的源格。若在两步之间插入 Hecke 算子，要减去它们的分母。复合 \(m\) 次的可除性是单次的 \(m\) 倍，这是整数上“函数消失到 \(m\) 阶”的类比。

### 这条路线中的链：一个条件陈述

这一小节描述路线中的链（[[column-chain]]）。它是否就是上面意义下的迭代 theta 提升，代码没有写出，所以这里关于 theta 提升的一切都是条件性的。

链中的空间 \(X_0\subset X_1\subset\dots\subset X_m\) 都是全定号的，\(\dim X_j=N_j=k+j(t+1)\)，第 \(j\) 步的权是 \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\)，每步增加 \(t+1\)（[[rank-scale-relation]]、[[words-and-codes]]）。一步提升是上面形状的有限和，系数是一个模为 \(1\) 的标量乘以一个非零的规范化因子，\(\varphi(L_i)\) 是矩阵变量的多项式 \(P_{\varphi(L_i)}\)，矩阵元是 \(\bigl(P_{\varphi(L_i)}(\partial)\Theta_{L_i,L'}\bigr)(0)\)；核 \(\Theta_{L,L'}\) 定义在 \(\operatorname{Hom}(\mathbb C^{N_{j-1}},\mathbb C^{N_j})^\Phi\) 上（\(\Phi\) 是 CM 型），由复乘椭圆曲线的规范化 \(\sigma\) 函数经张量积、陪集平均与有限 Heisenberg 群的扭构造，关于由曲线的格与 \(\operatorname{Hom}(L,L')\) 组成的格拟周期（[[elliptic-curves]]）。\(m\) 步的复合称为列。可除性相加在代码中是一条引理，带有 Hecke 算子的修正。

代码写出三条联系，它们在通往最终定理的路径上都是代码中的定理：链的抽象映射等于这个核的导数算子，按构造成立；可除性一侧的周期等于记录一侧的列配对，由构造中的一条引理提供，引理的证明尚未读过；存放的周期配对在相差等距与非零常数的意义下等于与一个 Poincaré 级数的内积，由一条在代码中是定理、证明未读的 theta 积分恒等式推出（[[bessel-identity]]）。但没有一条陈述说 \(\Theta_{L,L'}\) 或这个配对是某个 Weil 表示的 theta 核 {{status:code-review}}。因此下面只能作为条件陈述：

若 \(\Theta_{L,L'}\) 等于对偶对 \((U(X_{j-1}),U(X_j))\) 的 Weil 表示的 theta 核（在无穷位取 Fock 模型，在有限位取格的特征函数），则链是上面意义下的迭代 theta 提升。那时每一步的像由 Howe 对偶描述；Rallis 内积公式会把各步的 Petersson 范数写成 \(L\) 值；Adams 的图景会给出列的 Arthur 参数：秩每步增加 \(t+1\)，每步添一块 \(\mu_j\boxtimes S_{t+1}\)（[[rallis-inner-product-formula]]）。链只有第一步在有限位处稳定，所以即使在这个条件下，塔的非零性定理也只直接适用于第一步（[[theta-towers-stable-range]]）。这些推论都不是路线所证明或使用的陈述。

## 例子

秩与权。\(m=2\)、\(k=6\)、\(t=13\) 满足全部秩条件，秩是 \(N_0,N_1,N_2=6,20,34\)，权是 \(\kappa_1=\tfrac12(6+14)=10\)、\(\kappa_2=\tfrac12(6+42)=24\)。第一步 \(20\ge2\cdot6+2\)，在每个有限位处稳定；第二步 \(34<2\cdot20\)，在任何有限位处都不稳定；一般地 \(j\ge2\) 时 \(N_j<2N_{j-1}\)（[[theta-towers-stable-range]]）。在路线实际取的尺度下，\(m\) 与 \(x^{1/2-\varepsilon/16}\) 同阶，\(k\) 与 \(x^{9/2+10\varepsilon}\) 同阶（[[rank-scale-relation]]）。

两步的矩阵。设第 \(0\) 层有两个类 \(L_1,L_2\)，自同构群的阶为 \(2\) 与 \(6\)；第 \(1\) 层只有一个类 \(M\)，阶为 \(4\)；第 \(2\) 层只有一个类 \(N\)；核都是数。则
\[
(\theta_2\theta_1\varphi)(N)=\tfrac14\,K_2(M,N)\Bigl(\tfrac12\,K_1(L_1,M)\,\varphi(L_1)+\tfrac16\,K_1(L_2,M)\,\varphi(L_2)\Bigr).
\]
若素数 \(p\ge5\) 满足 \(p^{e_1}\mid K_1(L_i,M)\)、\(p^{e_2}\mid K_2(M,N)\)，则复合的两个系数都被 \(p^{e_1+e_2}\) 整除；权 \(\tfrac12,\tfrac16,\tfrac14\) 在 \(p\) 处是单位，不影响可除性。若核都是 \(0\)，复合恒为零而有限和的形状不变：仅凭形状，链可以是平凡的（[[column-chain]]）。

## 在本问题中的作用

链是[链的记账](#/book/part-chain)的主角（[[column-chain]]）。可除性沿链复合（[[column-chain]] 的命题 1 是它的初等形式），给出周期配对的整性 \(B_u(N_u)\subset R^\vee\)，即七个不等式中 (A3) 的前提；关于增益的 (A1)、(A2) 不用它（[[divisibility-link-condition]]）；每一步在周期映射的高度中贡献一份 \(\operatorname{ph}(a_\tau)\)，其中 \(\operatorname{ph}(y)=y\log y-y\)，与 \(\log\Gamma(y+1)\) 只差低阶项，两侧的主项因此同时乘以 \(m\) 而相消，误差的两种形状 \(x/m\) 与 \(m\,x^{c\varepsilon}\) 在 \(m\approx\sqrt x\) 处平衡，链长 \(m\) 扮演 Stepanov 方法中消失阶的角色（[[seven-inequalities]]、[[iterated-lifts-multiplicity-idea]]）。单次提升在惰性素数处的可除性是[有限位上的可除性](#/book/part-inert)一部的内容（[[theta-kernel-integrality-inert]]），链两端的联系是沿链的 seesaw 恒等式（[[seesaw-along-chain]]、[[separation-of-functionals]]）。

## 常见误区

- 把链当成 Rallis 的塔。链中的空间都是定号的，维数每步增加 \(t+1\)，不是添加双曲平面；而且只有第一步在有限位处稳定。
- 把“每一步赢得一阶重数”当成代码中的陈述。这是对链的一种描述；代码中与之对应的是单次提升在惰性素数处的赋值估计与可除性的相加（[[valuation-estimate-inert]]）。
- 以为 Arthur 参数的记号来自代码。\(\pi\boxplus\mu_j[t]\) 与 Speh 型的块是对链的解读所用的语言，代码不使用。
- 把页头的“经典”读成路线的状态。经典的是 theta 提升与迭代提升本身；链的核是否就是 theta 核，代码没有写出。

## 出处

- Rallis 1984（沿塔的提升）；Adams 1989（Arthur 参数在 theta 提升下的变化的猜想）；Mœglin 2011（Adams 猜想的证明）；Kudla 1996；Gross 1999。
- alpoge-remark 第 1 页（链长约为 \(\sqrt X\)）、第 4 页时间线第 8 条（记法 \(\pi\mapsto\pi\boxplus\mu_j[t]\) 与“赢得重数 \(m\)”的说法）、第 9、10、12、14 条。
- paper-adriazola-route §4.1（记账与误差的形状）、§4.2（权 \(\kappa_j\)）、§4.5（一步提升的核与核定律）、§4.7（seesaw）；paper-rubinstein-zeta §I.7（提升是格对 theta 级数导数的矩阵，复合使指数相加）、Part II §6.2（复合 (II.31) 与秩 \(6,20,34\) 的例子）；paper-jaswal-zenodo §4（核写成 theta 函数的导数，而不是来自 Weil 表示）、§4.2（链的定义与 \(m\) 的范围）；paper-kramer-unpacking §§5.1–5.4；paper-zhang-ihes §4。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/DataKernels.lean`（`ColumnChain`）；`src/Formalism/ThetaLiftIndependence/Statement.lean`（`kerOpM`、`chainOpM`）；`src/Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean`（`UnfIsAll`、`KerEntTied.UnfAll`、`TiedLift`）；`src/Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean`（`DcPtG`）；`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`BesselId`）；`src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`chain_into`）。
