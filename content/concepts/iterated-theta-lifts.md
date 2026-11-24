## 内容

**经典的 theta 提升。** 设 \(E/F\) 是 CM 扩张（\(F\) 全实），\(V\) 是 \(E\) 上的厄米特空间，\(W\) 是斜厄米特空间。\(U(V)\times U(W)\) 是 \(\operatorname{Sp}(\operatorname{Res}_{E/F}V\otimes_EW)\) 中的[[reductive-dual-pairs|约化对偶对]]；取定分裂特征后，[[weil-representation|Weil 表示]] \(\omega\) 限制到 \(U(V)(\mathbb A)\times U(W)(\mathbb A)\) 上。对 Schwartz 函数 \(\phi\)，theta 核是 \(\theta_\phi(g,h)=\sum_{x}\bigl(\omega(g,h)\phi\bigr)(x)\)，和遍历有理点；\(U(V)\) 上尖形式 \(f\) 的[[global-theta-lift|整体 theta 提升]]是
\[
\theta(f,\phi)(h)=\int_{U(V)(F)\backslash U(V)(\mathbb A)}\theta_\phi(g,h)\,f(g)\,dg .
\]

**定号的情形。** 若 \(V\) 在每个实位处定号（[[definite-unitary-groups]]），则 \(U(V)(F)\backslash U(V)(\mathbb A)/K\) 对开紧子群 \(K\) 是有限集：一个格的种（genus）中的类 \([L_1],\dots,[L_r]\)。自守形式就是这有限个类上的函数（[[automorphic-forms-definite-unitary]]），积分变成有限和
\[
\theta(f,\phi)(h)=\sum_{i=1}^{r}\frac{1}{|\Gamma_i|}\,f(L_i)\,\theta_\phi(L_i,h),\qquad \Gamma_i=\operatorname{Aut}(L_i)
\]
（测度归一化差一个常数），权重 \(1/|\Gamma_i|\) 正是 Siegel 质量公式中的权重（[[siegel-mass-formula]]）。

**迭代。** 取一串空间 \(X_0,X_1,\dots,X_m\)，逐步提升
\[
U(X_0)\longrightarrow U(X_1)\longrightarrow\cdots\longrightarrow U(X_m),
\]
每一步是对偶对 \((U(X_j),U(X_{j+1}))\) 的 theta 提升（[[local-theta-correspondence]]、[[howe-duality]]）。经典中最接近的先例是 Rallis 的塔：沿 Witt 塔逐次加入双曲平面，提升最终非零，在稳定范围内总是非零（[[theta-towers-stable-range]]）。定号空间没有双曲平面，所以下面的链不是 Witt 塔。

**在 Arthur 参数上的效果。** 按 Adams 的猜想所描述的图景，从 \(U(n)\) 提升到远大于它的 \(U(n+r)\)，Arthur 参数增加一个块 \(\mu\boxtimes S_r\)（\(S_r\) 是 \(\mathrm{SL}_2\) 的 \(r\) 维不可约表示），局部上对应 [[speh-representations|Speh 型]]的非缓和表示。公告把一步记作 \(\pi\mapsto\pi\boxplus\mu_j[t]\)；\(m\) 步之后参数是 \(\psi_\pi\boxplus\mu_1[t]\boxplus\cdots\boxplus\mu_m[t]\)。这是一种读法，开发本身不使用这套词汇。

**公告的声称**（[[iterated-lifts-multiplicity-idea]]）。公告的时间线说：在全定号酉群之间迭代 theta 提升 \(U(X_0)\to\cdots\to U(X_m)\)，\(\pi\mapsto\pi\boxplus\mu_j[t]\)，链“赢得重数 \(m\)”，并应取 \(m\) 约为 \(\sqrt X\)（\(X\) 是素数和的长度；公告把这一链长归于合作中的 AI 模型的建议）；提升的范数与级、阶为 \(m\) 的项的抵消、由 Chowla–Selberg、Weyl 与 Siegel 质量证明的可除性；\(m\) 次迭代提升的可除性下界；seesaw：迭代提升的周期是一个 Bessel 周期；以及对每次提升“代价”的计算，先验只能做到 \(\tfrac23\)。公告只列出这些步骤，没有给出证明 {{status:unverified}}。

**代码里实际有什么。**

- *秩。* 秩向量（[[rank-vector]]）是整数 \(k,m\)（偶）与 \(t\)（奇），满足 \(2\le m\)、\(m+3\le k\)、\(k+m-1+5\le t\)、\(3m<t\)、\(m\le2\,\mathrm{ord}\le k\)、\(m^2\le k+m(t+1)\)；第 \(j\) 个空间的秩为 \(N(j)=k+j(t+1)\)，每一步增加 \(t+1\) {{status:code-review}}。把这一步读作“加入一个 \(t+1\) 维的 Speh 型块”（[[iterated-lift-in-ranks]]）是解释，不是代码的内容 {{status:unverified}}。
- *链长。* 条件 `RankVal` 要求 \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\)，\(\delta_1=x^{-\varepsilon/8}\)，所以 \(m\asymp x^{1/2-\varepsilon/16}\)；同时 \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)、\(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\)（[[rank-scale-relation]]）{{status:code-review}}。这就是“取 \(m\) 约为 \(\sqrt X\)”的形式版本。
- *列链。* 结构 `ColumnChain`（[[column-chain]]）由以下数据组成：每一层 \(i\) 的有限类集 `cls i`；每个类的有限稳定子群 `stab i c`，其阶整除公共的 \(D_\Gamma\)；值域 `Y i`；非零函数 `de`、模为 1 的标量 `rhoDet`、`rhoDet'`；任意的 \(\mathbb C\)-线性映射 `unf i c c' : (Y i → ℂ) →ₗ[ℂ] (Y (i+1) → ℂ)`；以及与 Harish-Chandra 参数相连的指数 `sSharp`、`sDiv`。一步算子是
\[
(K_i\varphi)(L')=\sum_{L\in\mathrm{cls}_i}\frac{1}{|\mathrm{stab}_i(L)|}\,\mathrm{Kmap}_i(L,L')\bigl(\varphi(L)\bigr),
\]
其中 \(\mathrm{Kmap}_i(L,L')=\rho_i(L)\rho'_i(L')\cdot(\mathrm{divDe}_i\circ\mathrm{unf}_i(L,L')\circ\mathrm{sharp}_i)\)，“列”是 \(m\) 步复合 \(\mathrm{col}=K_{m-1}\circ\cdots\circ K_0\)（`chainOpM`）{{status:code-review}}。它的形状与上面定号情形的有限和一致。
- *它是抽象数据。* 定义中没有任何一条说 `unf` 是 theta 核、`cls` 是格的类、`stab` 是自同构群；归档自己就构造了核为零（`chainEx`，`unf := fun _ _ _ => 0`）和核为恒等映射（`chainN`，`unf := fun _ _ _ => LinearMap.id`）的实例（[[column-chain-abstract]]）{{status:code-review}}。与 theta 对应的联系只能来自后面加在数据族上的条件与构造。
- *主路径上的核。* 代码地图导读报告：在通往五个最终定理的路径上，`unf` 把一个函数 \(\Theta\) 在 0 处的导数作用到框架的多项式上，而 \(\Theta\) 是 CM 格的 theta 函数的有限个平移之和；比较数据把指标集与格的类、稳定子的阶与保级稳定子的阶对上；周期映射 `PeriodMap` 是抽象的 {{status:unverified}}。主线论文 §4.5 从 Lean 文本重构了一步提升的核：在一个 Frobenius 轨道上，从第 \(j\) 层到第 \(j+1\) 层的核是 \(N_j\times N_{j+1}\) 矩阵变量的幂级数 \(\Theta\)，归档的“核定律”给出 \(\Theta=\exp(-\Upsilon)U\)（\(U\) 整），由此得到惰性素数处的赋值估计 (4.12) {{status:unverified}}。本站没有核对这两段说明。

## 直观理解

**Stepanov 的重数。** 在 Bombieri 形式的 [[stepanov-method|Stepanov 方法]]中，曲线 \(X/\mathbb F_q\) 上构造一个在所有有理点上消失到 \(M\) 阶的辅助函数；“零点数等于极点数”给出 \(M(N-1)\le\ell M+nq\)，误差 \(\ell+2gq/M\) 中 \(\ell\approx M\)，两项在 \(M=\sqrt q\) 处平衡，得到 \(N\le q+(2g+1)\sqrt q\)（[[hasse-weil-bound]]）。关键是重数来得便宜：Frobenius 使辅助函数在有理点上与一个小得多的函数重合，重数 \(M\) 由空间维数而不是次数付账。

**整数上的类比。** 整数上没有“沿算术方向求导”，重数无从谈起；公告的设想是用 \(m\) 次连续的 theta 提升代替 \(M\) 阶消失，用 [[bost-slope-inequality|Bost 斜率不等式]]代替“零点数等于极点数”。主线论文的簿记（Proposition 4.1）在文中证明：七条关于斜率、高度与大小的不等式推出素数和的上界，单个样本的误差有三种形状 \(x\ell/m\)、\(mx^{c\varepsilon}\)、\(x\ell m/k\)，前两项在 \(m=\sqrt x\) 处平衡，链长 \(m\) 扮演重数 \(M\) 的角色 {{status:paper}}。假设 (4.4) 中 \(\operatorname{ph}(a_t)\approx\log(a_t!)\) 前面的因子 \(m\) 读作“\(m\) 次提升产生的重数”，这是主线论文对归档的重构 {{status:unverified}}。

**为什么不是简单的“乘方”。** 主线论文 §4.2 用一个检验说明朴素的类比行不通：把辅助多项式升到 \(m\) 次方（Selberg 积分 \(I_{n,m}\)），次数与消失阶按同一比例增长，Chebyshev 型下界的常数不动（Proposition 4.3）{{status:paper}}。所以一次提升必须以低于“提高次数”的代价提高消失阶；归档中的增益来自大权重 \(a_t\) 与惰性素数处的赋值估计 {{status:unverified}}。

## 例子

**一步算子作为矩阵。** 设第 0 层有两个类 \(L_1,L_2\)，稳定子阶为 2 与 6；第 1 层只有一个类 \(M_1\)；值域都是 \(\mathbb C\)（`Y i = Unit`），核 \(\mathrm{unf}_0(L_i,M_1)\) 是数 \(\kappa_i\)，其余标量取 1。则
\[
(K_0\varphi)(M_1)=\tfrac12\,\kappa_1\,\varphi(L_1)+\tfrac16\,\kappa_2\,\varphi(L_2).
\]
若 \(\kappa_i=\theta_\phi(L_i,\cdot)\) 的某个 Fourier 系数，这就是定号 theta 提升的有限和；若 \(\kappa_i=0\)，这就是归档的 `chainEx`，列映射恒为零而结构的全部公理照样成立。两者在 `ColumnChain` 的类型里无法区分。

**数量级。** 取 \(x=10^4\)、\(\varepsilon=\tfrac1{100}\)：\(\delta_1=x^{-\varepsilon/8}=10^{-0.005}\approx0.989\)，\(\sqrt{x\delta_1}\approx99.4\)，所以链长 \(m\) 是 \([99.4,198.9]\) 中的偶数，例如 \(m=100\)；\(k\ge x^{9/2+10\varepsilon}=10^{18.4}\)，第 \(j\) 个空间的秩 \(N(j)=k+j(t+1)\)。误差形状 \(x/m\) 与 \(m\) 在 \(m=100=\sqrt x\) 处相等。

**有限域上的对照。** 对 \(q=p^2\)，Stepanov–Bombieri 取 \(M=p=\sqrt q\)；若取 \(M=1\)，界变成 \(N-1\le(2g+1)q+g+1\)，主项已经太大。整数一侧的对应检验见主线论文 §4.4：CM 点 \(i\) 处 \(E_4\) 的高阶导数在惰性素数 \(p\) 处的可除性按 \(2n/(p^2-1)\) 的速率增长，远小于第 (4.1) 条所需的每个素数 \(a/p\) 量级 {{status:paper}}；单次求导给不出所需的增益。

## 在本问题中的作用

**位置。** 这是第四步：数据族由约 \(\sqrt x\) 次 theta 提升的链构造，链上的格、周期配对与每步的增益进入簿记的七条假设，可除性不等式与损失界（承重点 (B)，[[load-bearing-b-divisibility]]、[[divisibility-inequality-div]]）是其中最重的两条。

**链长是被强制的。** 簿记（Proposition 4.1）对任意链长 \(m\ge1\) 成立，但最终组装所需的大小条件要求 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)（主线论文 Proposition 7.4 与 9.1(ii)），`RankVal` 给出的 \(m\asymp x^{1/2-\varepsilon/16}\) 满足它（[[number-of-lifts-scrutiny]]）{{status:paper}}。`RankVal` 的定义本站读过 {{status:code-review}}；它是主路径上的数据所满足的条件，这是主线论文 §9.1 与代码地图导读 §4.2 的读法 {{status:unverified}}。

### 尚缺什么

- **链上的映射是否真是 theta 提升的复合。** `ColumnChain` 的定义允许任意核；主路径上的核由 theta 函数构造，这一说法来自配套导读与主线论文的重构，本站没有核对 {{status:unverified}}。
- **“每一步赢得一阶重数”。** 这是公告的说法；归档中与之对应的是惰性素数处的赋值估计与核定律（主线论文 §4.5 的重构），从 Lean 文本读出，没有人类写成的证明，也没有被本站核对 {{status:unverified}}。主线论文同时指出，链接条件 `LinkG` 的证明是对一个映射全为零的链验证 `admG1`，不用这一可除性 {{status:unverified}}。
- **沿整条链的 seesaw 恒等式。** “迭代提升的周期是 Bessel 周期”在开发中对应 `unfoldings_of_chain`、`iter_colPer`、`MainX` 等声明，代码地图导读把它们列为找不到文献的陈述；各家说明对 Bessel 恒等式从何而来说法不一（[[bessel-identity]]）{{status:unverified}}。
- **\(\tfrac23\) 的障碍如何被越过。** 若每次提升的代价是 \(x^\delta\) 而不是 \(x^{c\varepsilon}\)，同样的平衡给出指数 \((1+\delta)/2\)，\(\delta=\tfrac13\) 时为 \(\tfrac23\)；这是主线论文自己的算术，它没有在归档中找到对应的陈述（[[iterated-lifts-multiplicity-idea]]）{{status:unverified}}。
- **未读完的内部包。** 主线论文列出的七个包中，有限位 seesaw 调和分析包（首个未读的步骤是 `GlobalTheory.TriStep.tri`，[[package-pc4-finite-place-seesaw]]）与“小叶子”包中的七个 theta 级数整性生成器（[[package-pc7-small-leaves]]）直接关系到链 {{status:unverified}}。

## 常见误区

- **把“列链”当成 theta 提升。** 在定义层面它是带权核和的复合，核是任意线性映射；“它是 theta 提升”是对后续条件与构造的解读。
- **把定号链当成 Rallis 塔。** Rallis 塔沿 Witt 塔加双曲平面；这里的空间都是定号的，秩每步增加 \(t+1\)。稳定范围的非零性定理不能直接搬用。
- **以为 \(m\approx\sqrt x\) 说明了重数机制。** 链长是一个大小条件，主线论文证明它与其余条件相容（Proposition 9.1(i)）{{status:paper}}；它本身不说明任何一次提升赢得了什么。
- **以为 Arthur 参数的记号来自代码。** \(\pi\boxplus\mu_j[t]\) 与 Speh 块是公告与解读的语言，归档不使用。
- **把本页元数据的“经典”读成这条路线的状态。** 经典的只是 theta 提升本身；关于开发的每一条说法以句末的标签为准，最强的是对定义的代码审查，重数机制本身未核验。

## 出处

- 公告（alpoge-remark）第 1 页（链长约 \(\sqrt X\) 的说法）与第 3–4 页时间线第 8、9、10、12、14 条。
- 主线论文（paper-adriazola-route）§1.2（概述）、§1.3（七个内部包）、§3.1 Theorem 3.1（Stepanov–Bombieri 及其五步证明）、§4.1 Proposition 4.1 与 (4.10)（簿记与三种误差形状，\(\tfrac23\) 的算术）、§4.2 Proposition 4.3（Selberg 积分检验）、§4.4（CM 点处 Taylor 系数的检验）、§4.5（一步提升的核、核定律、赋值估计 (4.12)、`LinkG` 与 `admG1`）、§7.4 Proposition 7.4、§9.1 Proposition 9.1（秩与大小）。
- 代码地图导读（paper-jaswal-zenodo）§4.2（`Ranks`、`RankVal`、`ColumnChain`、`kerOpM`、`chainOpM`、`unf`、`Kmap`、`PeriodMap`），Table 1（`unfoldings_of_chain`、`iter_colPer`、`MainX`）。
- 归档：`src/Formalism/LocalRingCardinality/DataKernels.lean`（`Formalism.BasicNotions.ColumnChain`、`ColumnChain.wt`、`ColumnChain.Kmap`、`ColumnChain.K`、`ColumnChain.col`、`PeriodMap`）；`src/Formalism/ThetaLiftIndependence/Statement.lean`（`kerOpM`、`chainOpM`）；`src/Formalism/LocalRingCardinality/Params.lean`（`Ranks`、`Ranks.N`）；`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`）；`src/Formalism/LocalRingCardinality/DataParams₂.lean`（`Scale.delta1`）；`src/Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean`（`chainEx`）；`src/Formalism/LocalRingCardinality/SpanPowerMembership/NZColC.lean`（`chainN`）。
- Howe 1989（R. Howe, Transcending classical invariant theory, J. Amer. Math. Soc. 2）：对偶对与 Howe 对偶；Stepanov 1969（S. A. Stepanov, Izv. Akad. Nauk SSSR Ser. Mat. 33）：超椭圆曲线的点数。Rallis 塔、Adams 猜想与 Siegel 质量公式按标准文献，本页不给章节。
