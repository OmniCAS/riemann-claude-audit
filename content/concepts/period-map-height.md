## 陈述

[[seven-inequalities|七个不等式]]中的 (A4) 把目标格的斜率与词 \(u\) 的周期配对 \(B_u\) 的高度相比较。这一页先证明高度界所依据的两个经典估计，即像的高度与在 \(0\) 处导数的 Gauss 大小，然后陈述路线所用的界。斜率与高度按 [[normalised-slopes]] 规范化：对全复域 \(K\)，记无穷位的集合为 \(P\)，\(h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\)，\(\mu(N)=-\frac1{|P|\operatorname{rk}N}\log\operatorname{ht}(N)\)，其中 \(\operatorname{ht}(N)=2^{|P|\operatorname{rk}N}|d_K|^{-\operatorname{rk}N/2}\operatorname{covol}(N)\)，协体积在实现中计算，\(\operatorname{rk}\) 是在 \(\mathcal O_K\) 上的秩。

### 两个经典估计

命题 1（像的高度）。设 \(\varphi\colon V\to W\) 是带标架的空间之间的 \(K\) 线性映射，\(A\subset V\) 是有限生成 \(\mathcal O_K\) 子模，\(A_0=A\cap\ker\varphi\)，\(r=\operatorname{rk}\varphi(A)\)。则 \(A_0\) 在 \(A\) 中饱和；给 \(A/A_0\) 商度量，有
\[
\operatorname{ht}\bigl(\varphi(A)\bigr)\le\Bigl(\prod_{v\in P}\|\varphi\|_v^{2r}\Bigr)\operatorname{ht}(A/A_0),\qquad\text{等价地}\qquad \mu\bigl(\varphi(A)\bigr)\ge\mu(A/A_0)-h(\varphi).
\]

命题 2（在 \(0\) 处导数的 Gauss 大小）。(a) 在范数为 \(\|F\|^2=\pi^{-1}\int_{\mathbb C}|F(z)|^2e^{-|z|^2}\,dA(z)\) 的整函数 Fock 空间中，单项式两两正交，\(\|z^a\|^2=a!\)。(b) 若在 \(\mathbb C\) 上 \(|F(z)|\le S\,e^{c|z|^2/2}\)，\(c>0\)，则 \(|F^{(n)}(0)|\le S\,n!\,(ce/n)^{n/2}\)。(c) \(\log a!=\operatorname{ph}(a)+\tfrac12\log(2\pi a)+O(1/a)\)，其中 \(\operatorname{ph}(y)=y\log y-y\)。

所以对型为 \(c\) 的 Gauss 增长函数，它在 \(0\) 处的 \(a\) 阶导数平方的自然大小是 \(a!\,c^a\)（Taylor 系数是导数除以 \(a!\)，其平方的大小是 \(c^a/a!\)），取对数是 \(\operatorname{ph}(a)+a\log c\)，误差 \(O(\log a)\)。格 \(\Lambda\subset\mathbb C\) 的 theta 函数的型是 \(c=\pi/\operatorname{area}(\Lambda)\)；在微分的坐标里度量，\(\log(\pi/\operatorname{area})\) 对 CM 曲线各共轭的平均是 \(-\log\Omega\)（[[cm-mean-period]]）。\(\operatorname{ph}(a)\) 与 \(-a\log\Omega\) 就是这样来的。

### 周期映射的高度

命题 3（周期映射的高度）。对构造中的族，在每个足够大的尺度 \(x\)、每个成员与每个词 \(u\) 处，
\[
\mu_C+h_u-\Phi\le\sum_{\tau\in T}\Bigl(m\bigl(\operatorname{ph}(a_\tau)-a_\tau\log\Omega\bigr)-a_\tau\log T_u\Bigr)+C\,|T|\,a\,L_a+C\,m\,(B_0+N_c)\,x^{2\varepsilon},
\]
其中 \(\mu_C\) 是目标格的对偶 \(R^\vee\) 的斜率，\(h_u\) 是 \(B_u\) 的高度，\(\Phi\) 是有限位上的和，\(T\) 是顶的集合、权重为 \(a_\tau\)，\(T_u\) 是 \(u\) 的水平，\(m\) 是链长，\(a,L_a,B_0,N_c\) 是 [[bookkeeping-lemma]] 中的大小。这就是带有簿记引理误差 \(e_4\) 与指数 \(e_D=2\) 的 (A4)。

## 证明

命题 1。\(A_0\) 的 \(K\) 线性张成是 \(\ker\varphi\cap\operatorname{span}_KA\)，所以在实现中 \(A\cap\operatorname{span}_{\mathbb R}A_0\subset A\cap\ker\varphi=A_0\)，\(A_0\) 饱和。在每个位上，记 \(U\) 为 \(\operatorname{span}_KA_0\) 在 \(\operatorname{span}_KA\) 中的正交补；\(A/A_0\) 实现为 \(A\) 在 \(U\) 上的正交投影，\(\varphi\) 在 \(A_0\) 上为零，所以它把 \(A/A_0\) 双射地映到 \(\varphi(A)\)。在位 \(v\) 处，\(\varphi_v\) 限制在 \(r\) 维复空间 \(U_v\) 上是单射，奇异值都不超过 \(\|\varphi\|_v\)，所以它的实行列式不超过 \(\|\varphi\|_v^{2r}\)。于是 \(\operatorname{covol}\varphi(A)\le\prod_v\|\varphi\|_v^{2r}\operatorname{covol}(A/A_0)\)。两边的因子 \(2^{|P|r}|d_K|^{-r/2}\) 相同；取 \(-\frac1{|P|r}\log\) 即得斜率的写法。∎

命题 2。(a) 用极坐标 \(z=\varrho e^{i\theta}\)：\(a\ne b\) 时 \(\int_0^{2\pi}e^{i(a-b)\theta}d\theta=0\)，而 \(\pi^{-1}\int|z|^{2a}e^{-|z|^2}dA=2\int_0^\infty\varrho^{2a+1}e^{-\varrho^2}d\varrho=\Gamma(a+1)=a!\)。(b) 令 \(G(w)=F(w/\sqrt c)\)，则 \(|G(w)|\le Se^{|w|^2/2}\)。半径为 \(R\) 的圆上的 Cauchy 估计（[[cauchy-estimates]]）给出 \(|G^{(n)}(0)|\le n!\,R^{-n}Se^{R^2/2}\)；取 \(R=\sqrt n\)，再用 \(F^{(n)}(0)=c^{n/2}G^{(n)}(0)\)。(c) 是 Stirling 公式（[[gamma-function]]）。∎

命题 3 的机制。配对 \(B_u\) 是链上 \(m\) 次提升（[[column-chain]]）的复合，再接上与第二个酉群上形式的配对。算子范数在每个位上次可乘，所以 \(B_u\) 的高度不超过这 \(m+1\) 个映射的高度之和（[[height-of-linear-map]] 的命题 (b)）。一次提升的核由 CM 曲线某个幂上 theta 函数在 \(0\) 处的导数构成，在各变量上的次数为 \(\nu_i\)；对导数逐个用命题 2，这次提升在每个嵌入处贡献 \(\sum_i(\operatorname{ph}(\nu_i)-\nu_i\log\Omega)\)，略去低阶项。链上的次数与各个顶的权重相联系，所以 \(m\) 次提升之和可以与 \(\sum_\tau m(\operatorname{ph}(a_\tau)-a_\tau\log\Omega)\) 比较，误差为 \(C|T|aL_a\)；水平以 \(-a_\tau\log T_u\) 进入，最后的配对以目标的斜率 \(\mu_C\) 进入。每次提升在大小一侧只付一次代价，所以 \(\operatorname{ph}(a_\tau)\) 前的因子 \(m\) 数的是提升的次数，正如可除性一侧的增益也按提升计数（[[inert-prime-credit]]）。

证明了什么，追踪到哪里。命题 1 与命题 2 是经典结果 {{status:classical}}。命题 3 的不等式是可除性链接条件 \((L_{\mathrm{DIV}})\)（[[divisibility-link-condition]]）的一款，对构造中的族在代码中是定理 {{status:code-review}}。代码里高度 \(h_u\) 由核的次数的闭公式给出，复合的界是单独的引理，与顶的权重的比较是数之间的不等式。这些陈述已经读过；复合的界与 Fock 空间诸引理的证明没有读，分析的步骤只在以代码中四个输入为条件的情况下写出 {{status:unverified}}。内部包 PC-1 到 PC-7 都不在这一侧。

## 例子

像的高度，取到等号。\(K=\mathbb Q(i)\)，\(A=\mathbb Z[i]^2\subset K^2\) 带标准度量，\(\varphi(x,y)=x+2y\)。则 \(A_0=\mathbb Z[i](-2,1)\) 的协体积是 \(|(-2,1)|^2=5\)，所以 \(\operatorname{covol}(A/A_0)=\tfrac15\)；\(\varphi(A)=\mathbb Z[i]\)，协体积为 \(1\)；\(\|\varphi\|^2=5\)，\(r=1\)。不等式成为 \(1\le5\cdot\tfrac15\)，取等号，因为 \(\varphi\) 在核的正交补上是等距的 \(\sqrt5\) 倍。用斜率写：\(\mu(\varphi(A))=0\)，\(\mu(A/A_0)=\log5\)，\(h(\varphi)=\log5\)。

Taylor 系数。\(\pi^{-1}\int|z|^6e^{-|z|^2}dA=3!=6\)。\(a=100\) 时 \(\log a!=363.739\)，\(\operatorname{ph}(a)=360.517\)，差 \(3.222\) 正是 Stirling 公式的下一项 \(\tfrac12\log(200\pi)=3.222\)。

一次提升的代价。假设每次提升在大小一侧的代价是 \(x^\beta\)，而不是 \(x^{O(\varepsilon)}\)。[[three-error-shapes]] 中误差 \(x/m\) 与 \(m\,x^\beta\) 的平衡点在 \(m=x^{(1-\beta)/2}\)，给出指数 \(\frac{1+\beta}2\)；\(\beta=\frac13\) 给出 \(\frac23\)（[计算一栏](#/computations?at=error-shapes)）。命题 3 的误差只有 \(x^{2\varepsilon}\)，正是它让指数保持在 \(\tfrac12+O(\varepsilon)\)。

## 在本问题中的作用

命题 3 就是 [[bookkeeping-lemma]] 中假设 (H2) 形式的 (A4)，在[[global-link-proof|全局链接条件]]中由可除性链接条件提供。其中的 \(m\,a_\tau\log\Omega\) 是 [[main-term-cancellation]] 中相消的阿基米德一半：因子 \(m\) 与 \(\log\Omega\) 中的常数 \(\frac{L'}L(1,\chi)\) 与可除性一侧完全相同。与 (A4) 配合的目标斜率上界来自协体积（[[cusp-form-covolume-bound]]）与框架定理（[[frame-theorem]]）。阿基米德侧的常数 \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) 不出现在这里：高度界对 \(m\) 是线性的；\(\Gamma_P\) 经 (A3) 中词的个数进入记账，它的来历是 [[near-orthogonality-theorem-s]] 中的轨道计数。

## 出处

- Bost 1996、Bost 2001（线性映射的高度）；Bargmann 1961（Fock 空间）；Ahlfors 1979（Cauchy 估计）；Whittaker–Watson 1927（Stirling 公式）。
- paper-adriazola-route §4.6（\(m\) 次提升与最后配对的复合，含 \(\sum_i(\operatorname{ph}(\nu_i)-\nu_i\log\Omega)\) 的闭公式，因子 \(m\) 数的是提升），§4.1（代价 \(x^\beta\) 与指数 \(\frac{1+\beta}2\) 的说明）。
- paper-rubinstein-zeta §III.4（theta 核的大小分四步，每步以代码中的一个输入为条件），式 (III.75)（带 \(x^{2\varepsilon}\) 的不等式）。
- paper-jaswal-zenodo §4.1（大小界是 LinkDIV 的一款；像的高度不等式）。
- alpoge-lean-archive：`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`DIV`、`Data.logOm`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkDIV_at`、`LinkDIV`）；`Formalism/LocalToGlobal/Divisibility/ConstantGeTwentyEight.lean`（`height_chain_atR`）；`Formalism/HarderNarasimhan/StatementPl.lean`（`ht`、`htMap`、`muDef`、`HtImage`、`SizeIneq`）；同一目录 `Formalism/ThetaSupremumBounds/GaussianShiftBounds/` 下的 `FockJet.lean`（`gaussianCoeffIntegral`）、`GaussCoord.lean`（`blockBound_of_fockJet`）、`PerEmbeddingCoupledBound.lean`（`chain_coupled_bound`）；`Development/AbelianVarietyTheory/Proofs/DivisorProofs/FockSubstLe.lean`（`fock_subst_le`）。
- 数值：直接计算。
