## 定义

沿用[[seven-inequalities]]的记号：系数域 \(\mathbb L\)，有限位 \(w\)，\(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\)，分歧指数 \(e_w\)，\(\sigma(w,y)=2\ell_we_wy\)，规范化斜率 \(\mu\)。对每个词 \(u\)（[[words-and-codes]]），基格 \(M_u\) 有一个“分歧部分” \(M_u^{\mathrm{ram}}\)；在每个惰性位 \(w\) 处，代码给出 \(M_u^{\mathrm{ram}}\) 的局部子格 \(N_{P_w}\)，由被服务的 Frobenius 轨道上 Hecke 算子的幂的像生成（[[hecke-nondegeneracy]]）。\(\Lambda_u\subseteq M_u^{\mathrm{ram}}\) 是在水平 \(T_u\) 之上以外的位处局部化为 \(N_{P_w}\) 的子格。令
\[
s_u(w)=\sum_{j=1}^m\bigl(\operatorname{gain}_j(w)+F_j(w)-E_{u,j}(w)\bigr),\qquad N_u=\prod_w\mathfrak p_w^{-\lfloor e_ws_u(w)\rfloor}\,\Lambda_u ,
\]
\(N_u\) 称为**除过的格**（divided lattice）。\(R\) 是目标格（与列配对的形式的格），\(R^\vee\) 是它的对偶，\(B_u\) 是周期配对，把 \(N_u\) 的元素送到 \(R\otimes\mathbb L\) 上的线性函数（[[column-chain]]）。

定义（可除性链接条件 \((L_{\mathrm{DIV}})\)）。在尺度 \(x\) 与族的一个成员处，带常数 \(C,C_{\mathrm{abs}},C_H\)，下面九条同时成立：

1. 对每个词 \(u\)，\(B_u(N_u)\subset R^\vee\)；
2. 框架数 \(s=\sum_ud_u(\mu(N_u)-h_u)/\sum_ud_u\) 满足 \(s+\mu_{\max}(R)\le x^{C_H}b\)；
3. 剩余特征大于 \(X''\) 的位处（水平 \(T_u\)、宿主数据中的两个素数 \(g_0,g_1\)、\(d\) 与一个依赖于词的整数的素因子之上除外），\(\operatorname{gain}_j(w)=E_{u,j}(w)=0\)；
4. Bessel 恒等式（[[bessel-identity]]）；
5. \(R\) 是有限生成的，并且张成整个空间；
6. \(B_u\ne0\) 时 \(\operatorname{ht}(B_u)\le h_u\)（[[height-of-linear-map]]）；
7. \(\mu(R^\vee)+h_u-\Phi\le\mathrm{Main}_u+C|T|aL_a+Cm(B_0+N_c)x^{C_{\mathrm{abs}}\varepsilon}\)，这就是 (A4)；
8. 对每次提升 \(j\)，\(\bigl|\sum_w\sigma(w,E_{u,j}(w))-A\log(g_0g_1)\bigr|\le CB_0\)；
9. 对任意两个词，\(\bigl|(h_u+A\log T_u)-(h_{u'}+A\log T_{u'})\bigr|\le C(|T|aL_a+mB_0)\)。

条件要求对一切充分大的 \(x\) 与一切成员成立，常数一致。它的条件形式是：若扭位处的整性损失满足 \(\sum_w\ell_we_w\eta_j(w)\le D_0Cx^\varepsilon(B_0+N_c)\)（[[loss-at-twisted-places]]），并且一个关于扭位的覆盖条件成立，则上述条件成立。这九条在数学上是不同的陈述，代码把 (A3) 的前提 1 与 (A4) 及其他几条装进了同一个条件。

引理 1（除过之后的整性）。设 \(\langle\ ,\ \rangle\colon U\times U'\to\mathbb L\) 双线性，\(\Lambda\subset U\)、\(R\subset U'\) 是格，对每个位 \(w\) 取 \(R_w\) 在 \(\mathcal O_w\) 上的一组生成元 \(\mathrm{Gen}_w\)。若整数 \(z_w\)（几乎全为 \(0\)）使得对 \(y\in\Lambda\)、\(y'\in\mathrm{Gen}_w\)，\(\langle y,y'\rangle=0\) 或 \(v_w\langle y,y'\rangle\ge z_w\)，则对 \(I=\prod_w\mathfrak p_w^{-z_w}\)，\(\langle I\Lambda,R\rangle\subset\mathcal O_{\mathbb L}\)。若某处等号可以取到，\(\mathfrak p_{w_0}^{-1}I\Lambda\) 就没有这个性质。

引理 2（除过的格的斜率）。记 \(\operatorname{len}_u(w)\) 为 \(M_u^{\mathrm{ram}}/\Lambda_u\) 在 \(w\) 处作为 \(\mathcal O_w\) 模的长度，则
\[
\mu(N_u)=\mu(M_u^{\mathrm{ram}})+\sum_w\sigma\Bigl(w,\ \frac{\lfloor e_ws_u(w)\rfloor}{e_w}-\frac{\operatorname{len}_u(w)}{e_w\operatorname{rk}N_u}\Bigr).
\]
引理 1 与引理 2 是经典的 {{status:classical}}。

## 证明

引理 1。\(\mathbb L\) 的元素在 \(\mathcal O_{\mathbb L}\) 中当且仅当它在每个位处的赋值非负。固定 \(w\)。\(I\Lambda\) 的元素是 \(\beta y\)（\(\beta\in I\)，\(y\in\Lambda\)）的有限和，\(R\) 的元素在 \(w\) 处是 \(\beta'y'\)（\(\beta'\in\mathcal O_w\)，\(y'\in\mathrm{Gen}_w\)）的有限和，每一项 \(\beta\beta'\langle y,y'\rangle\) 为零或赋值至少 \(-z_w+0+z_w=0\)。第二句：取 \(v_{w_0}(\beta)=-z_{w_0}-1\) 的 \(\beta\)，与取到等号的 \(y,y'\) 配对，赋值为 \(-1\)。

引理 2。由[[slope-modification-finite-places]]的 (a)，\(\mu(\Lambda_u)=\mu(M_u^{\mathrm{ram}})-\sum_w2\ell_w\operatorname{len}_u(w)/\operatorname{rk}\)；由 (b)，乘以 \(\prod_w\mathfrak p_w^{-k_w}\) 使斜率增加 \(\sum_w2\ell_wk_w\)；取 \(k_w=\lfloor e_ws_u(w)\rfloor\) 并写成 \(\sigma\) 的形式。代码记录的长度是除以分歧指数之后的量，所以长度项是 \(\sigma(w,\operatorname{len}_u(w)/(e_w\operatorname{rk}N_u))\)；把长度项印成 \(\sigma(w,\operatorname{len}_u(w)/\operatorname{rk}N_u)\) 的写法与此相差因子 \(e_w\)，只在 \(e_w=1\) 的位处一致。

### 代码怎样得到这个条件

第 1、6、7 条逐词得到。对每个词，代码要一个**除法包**（division package）：一个坐标中的格 \(N\)、位移 \(\lfloor e_ws_u(w)\rfloor\) 与四条子句——位移后的格在 \(B_u\) 的矩阵形式下映入 \(R\) 的对偶；高度界（每个无穷位处算子范数的上界及其平均）；第 7 条在记录的数中的形式；位移后的斜率等于原斜率加 \(2\sum_w\ell_w\lfloor e_ws_u(w)\rfloor\)，即引理 2。整性子句经引理 1 来自一个赋值陈述：对格中的 \(y\) 与 \(w\) 处的生成形式 \(F\)，周期 \(\langle y,F\rangle\) 是 \(\mathbb L\) 的元素，为零或在 \(w\) 处的赋值至少是 \(\lfloor e_ws_u(w)\rfloor\)。代码又从三条假设得到这个赋值陈述：对 \(w\) 处所选的局部型，其环境空间中一个格与一个子空间之交上的周期有这样的赋值；配对的矩阵形式与周期相联系；子空间中能由格的生成元整线性表示的元素，也能由交集中的元素整线性表示 {{status:code-review}}。

赋值陈述背后的可除性按四步追溯到[[valuation-estimate-inert]]：在惰性位 \(w\) 处有整条链的一个模型，使核的形式、由系数界到格包含的过渡、提升写成对类求和这些前提成立；模型中的可除性推出列映射的可除性；列映射在 \(N_{P_w}\) 上被 \(p\) 整除到 \(s_u(w)\) 形状的指数；与形式的格配对，在周期的整性假设下给出周期配对在 \(w\) 处赋值的下界 {{status:paper}}。沿链复合时指数相加的初等形式是 [[column-chain]] 命题 1；路线并不逐步用它，而是在 \(w\) 处整条链的模型上一次得到复合映射的可除性，指数是每次提升一项、减去损失，即 \(s_u(w)\) 的形状。与命题 1 同形的那个代码引理只用在水平 \(T_u\) 之上的位处，界住那里的分母。

### 可除性从哪里进入记账

\(\operatorname{gain}_j(w)\) 是一个由闭公式定义的数。增益的链接条件（(A1) 所需的增益下界与 (A2) 中的余长度界）在最终路径上是在全部核映射取零的情形下证明的，此时可除性平凡成立（[[link-condition-lg]]）。所以由 [[theta-kernel-integrality-inert]] 与 [[valuation-estimate-inert]] 证明的提升的可除性不进入 (A1)、(A2)；它只通过第 1 条 \(B_u(N_u)\subset R^\vee\) 进入，即 (A3) 的前提，代码把它与 (A4)（第 7 条）写在一起。这一点已在代码中核对过。

## 例子

\(\mathbb L=\mathbb Q(i)\)，\(\Lambda=R=\mathbb Z[i]\)，\(\langle y,y'\rangle=9yy'\)。\(w=(3)\) 惰性，\(e_w=1\)，\(N(w)=9\)，\(\ell_w=\tfrac12\log9=\log3\)，\(v_w\langle y,y'\rangle\ge2\)。由引理 1，\(N=\tfrac19\mathbb Z[i]\) 与 \(R\) 的配对是整的，\(\tfrac1{27}\mathbb Z[i]\) 不是。斜率增加 \(\sigma(w,2)=2\log3\cdot2=4\log3\)：在一个惰性位处被 \(3^2\) 整除，斜率增加 \(2\cdot(2\log3)\)，每单位指数 \(2\log3\)，正是[[inert-prime-identity]]中惰性素数的权 \(2\log p\)。若 \(\Lambda\) 换成余长度为 \(1\) 的子格 \((3)\cdot\mathbb Z[i]\)，长度项使斜率减少 \(2\log3\)，增益与损失在同一单位下相减；这就是为什么余长度必须由 Hecke 算子的非退化控制。

分歧位处的两种写法。\(\mathbb Q(i)\) 在 \(2\) 之上的位 \(w=(1+i)\) 有 \(e_w=2\)。秩 \(1\) 的格的余长度为 \(2\)（作为 \(\mathcal O_w\) 模）时，代码的长度项是 \(\sigma(w,2/2)=2\ell_w\cdot2\cdot1\)，按另一种写法是 \(\sigma(w,2)\)，大一倍。

## 在本问题中的作用

它包含接口陈述 R2，即第 1、6、7 条（[接口陈述与联系数据的存在](#/book/x-interface)）；第 8、9 两条指标比较写在同一个条件中，但不属于 R2。第 1 条使框架定理可以用于 \(B_u\colon N_u\to R^\vee\)，给出 (A3)（[[frame-theorem]]）；第 6、7 条是 (A4) 的高度与目标格一侧（[[period-map-height]]、[[cusp-form-covolume-bound]]）；第 8 条给出局部项 \(E_u\) 的大小，第 9 条比较不同词的高度与水平。斜率关系 R1 由产生这一条件的同一定理推出。它的证明在代码中依赖扭位处的损失界（[[loss-at-twisted-places]]）、Bessel 恒等式（[[seesaw-along-chain]]）与除法包的存在；后者没有读完，是承重点 (B) 的一部分（[[load-bearing-b-divisibility]]）。

## 出处

- paper-adriazola-route §4.5（式 (4.11)、(4.14)、(4.15)；由核的界到链接条件的声明链与四步的追溯；可除性只进入 (A3) 的前提，三份重构在这一点上一致；“R1 由产生链接条件的定理推出”；可除性只进入 R2），§6（R2）。
- paper-rubinstein-zeta §III.6（Lemma L1–L3、Theorem L4；陈述 (Val) 与 (Lat)；(Val) 在代码中依赖三条假设与一个字段，未判定它们在最终路线上是否兑现）。
- paper-jaswal-zenodo §4.1、§4.4（链接条件的九款；整性经选择假设进入）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkDIV_at`、`LinkDIV`、`LinkDIVt`、`DIVinN_at`、`LinkEta`、`BesselId`、`LinkMu`、`LinkG`）；`Formalism/LocalRingCardinality/DataArith.lean`（`OneMapIntoCC`、`sFrame`）；`Formalism/LocalRingCardinality/DataParams₂.lean`（`ZeroAbove`）；`Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean`（`RRFull`、`BuRational`）；`Formalism/LocalToGlobal/Divisibility/RecBridge.lean`（`WordFacts`，即第 1、6、7 条；`wordFacts_of`、`sgRec`、`DivisionPackage`、`DivisionPackageFace`、`linkDIVt_of_rowsF`）；`Formalism/LocalToGlobal/Divisibility/ConstantGeTwentyEight.lean`（`DivInputs0R`、`DivClausesR`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/DIVRecBridgeSel.lean`（`DivisionKernelConstantBounds`、`pkg_of_rowsK_alt`、`linkDIVt_of_bridge_kernel`）；`Formalism/SharpRestriction/SmoothDesignExistence/SumOverPrimesHypotheses.lean`（`sum_over_primes_service`、`SysTw`）；`Formalism/SharpRestriction/GrowthBounds/JointsTw.lean`（`unit_bound_of_sum_over_primes`）；`Formalism/SharpRestriction/GrowthBounds/WeilJacquetShalikaLaw.lean`（`CmpV`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`chain_into`：水平之上的位处分母的界）。
