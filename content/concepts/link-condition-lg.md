## 定义

记账的第一个不等式 (A1) 要求增益在惰性位处支配局部的超出量，第二个不等式 (A2) 要求除过的格的斜率比基格多出增益（[[seven-inequalities]]）。在形式陈述中，这两件事由一条链接条件提供，它把增益写成显式的数，把它们与局部超出量和余长度比较。这一页写出这条条件，证明它怎样给出 (A1) 与 (A2)，并说明它在这条路线上是怎样被证明的。记号同 [[seven-inequalities]]、[[bookkeeping-lemma]] 与 [[hecke-nondegeneracy]]。

### 增益与局部项

固定格数据族的一个成员，尺度为 \(x\)。记 \(X'=\exp(x^{\varepsilon/3})\)，\(X''=xnX'\)。素数分为几类，增益只在两类素数（“信号”类与惰性类）上可能非零。对 \(\mathbb L\) 的位 \(w\mid p\) 与第 \(j\) 次提升，**增益** \(\operatorname{gain}_j(w)\) 是一个由闭公式定义的数：
\[
\operatorname{gain}_j(p)=\sum_{o\ \text{被服务}}\max\bigl(\operatorname{impr}_j-\operatorname{price}_j,\ \operatorname{base}_j^+\bigr)+\sum_{o\ \text{未被服务}}\operatorname{base}_j^+ ,
\]
其中 \(\operatorname{base}_j(p,o)\) 是轨道 \(o\) 上赋值估计的右边，\(\operatorname{impr}_j\) 是在被服务轨道上改进后的界，\(\operatorname{price}_j\) 是把 Hecke 算子从目标移到源的代价，都由顶的权重与节点写出（[[valuation-estimate-inert]]）；\(p>X''\) 时增益为零，在惰性类素数处若 Frobenius 在框架群中的像平凡，增益也为零。\(\omega(w)\) 与 \(\iota(w)\) 是 [[hecke-nondegeneracy]] 中的两个余长度项。

在 \(p\) 处，顶 \(\tau\) 与第 \(j\) 次提升的**局部信用**是截断的斜坡和
\[
V(j,\tau,p)=\sum_{\substack{i\ \text{奇},\ i<\lfloor\log_pa_\tau\rfloor+2}}\max\Bigl(0,\ \frac{a_\tau}{p^i}-w_{j,\tau,p,i}\Bigr),
\]
\(w_{j,\tau,p,i}\ge1\) 是记录给定的实数。它不超过 \(\sum_{i\ \text{奇}}a_\tau/p^i=a_\tau p/(p^2-1)\)，这正是惰性素数的信用（[[balance-identity]]）。两个显式的对数损失是
\[
\mathrm{fl}(p)=Cf\,N_m^2\log_pa+Cf(\log_pa)^2,\qquad \mathrm{lo}(p)=C(S_c+k+\eta)\log_p(2a)+\mathrm{pr}(p)+\mathrm{or}(p),
\]
最后两项只在惰性类素数处非零，并按 \(p\) 相对于阈值 \(p_0\) 与 \(X'\) 的位置分三种情形给出。

### 条件

定义（增益的链接条件 \((L_G)\)）。称格数据族 \(\mathcal F\) 满足 **\((L_G)\)**，如果有常数 \(C\)、阈值 \(x_0\) 与函数 \(\delta(x)\to0\)，使对每个 \(x\ge x_0\) 与尺度 \(x\) 处的每个成员，下面四款成立；其中 \(\mathrm{pr}(p)\) 的一种情形含有额外的一项 \(b^{\delta(x)}\)。

1. 格的一款：对每个词 \(u\) 与不在 \(u\) 的水平素数 \(T_u\) 之上的位 \(w\)，子格 \(\Lambda_u\) 在 \(w\) 处局部地含于 \(\mathfrak p_w^{\lfloor e_w\omega(w)\rfloor}M_u^{\mathrm{ram}}\)，余长度满足 \(\operatorname{length}_w(M_u^{\mathrm{ram}}/\Lambda_u)\le e_wd_u\bigl(\omega(w)+\iota(w)\bigr)\)；\(p\) 处没有被服务的轨道时三者都为零。
2. 轨道的一款：每个被服务轨道 \(o\) 上的增益盈余至多 \(2mN_oa/p\)。
3. 增益的一款：对惰性类或信号类素数 \(p\le X''\) 之上的每个位 \(w\)，\(0\le\operatorname{gain}_j(w)\le4|T|a/p\)，并且
\[
\sum_{j=1}^m\sum_{\tau\in T_w}\bigl(V(j,\tau,p)-\mathrm{lo}(p)\bigr)-m\,\mathrm{fl}(p)\le\sum_{j=1}^m\operatorname{gain}_j(w)-\omega(w),
\]
\(T_w\subset T\) 是在 \(w\) 处被计入的顶（\(p\) 属于信号类或 \(p\ge X'\) 时是全部 \(T\)）。
4. 缺陷的一款：被服务轨道的集合如定义所述，缺陷的平均界成立（[[hecke-nondegeneracy]] 的定理）。

与它配套的是斜率关系 **\((L\mu)\)**：有常数 \(C\)，使对参考格 \(N_u^H\)（它就是 \(\Lambda_u\)，放在 \(N_u\) 的空间里）
\[
\Bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma\bigl(w,s_u(w)\bigr)\Bigr|\le C\,X'',\qquad s_u(w)=\sum_{j=1}^m\bigl(\operatorname{gain}_j+F_j-E_{u,j}\bigr)(w),
\]
在一组被舍去的素数处增益取作零。除过的格按定义是 \(N_u=\prod_w\mathfrak p_w^{-\lfloor e_ws_u(w)\rfloor}\Lambda_u\)，所以增益按定义进入 \(N_u\) 的斜率；由有限位处修改的引理，\((L\mu)\) 的左边只来自取整。

\((L_G)\) 不是 [Galois 侧](#/book/part-galois)的弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）：前者是格数据族上的条件，后者是关于 Galois 表示的陈述，两者内容无关。

## 证明

下面依次说明：\((L_G)\) 在这条路线上是怎样证明的；它怎样给出 (A2)；它怎样给出 (A1)。

### 全部核映射取零

命题 1（这条路线中 \((L_G)\) 的证明）。在最终的路线上，\((L_G)\) 对构造中的族类成立，证明用的是全部核映射都取零的链 {{status:code-review}}。因此 (A1) 所需的增益下界与 (A2) 中的余长度界都不用赋值估计。

理由如下。\((L_G)\) 由一个“可容许性”陈述推出，后者的各款分两种：一种是增益、余长度项与局部信用之间的数值不等式，另一种说链在 \(w\) 处的复合映射把格送进目标格的 \(p^{s}\) 倍。第二种对零映射平凡成立，因为 \(0\) 属于每个格。证明正是把一般的陈述用在核映射全取零的链上。于是 \((L_G)\) 是关于闭公式定义的数 \(\operatorname{gain}_j(w)\)、\(\omega(w)\)、\(\iota(w)\) 的不等式，加上 \(\Lambda_u\) 的余长度界；它没有说这些数是任何 theta 核的赋值。让增益有意义的是另一件事：\(N_u\) 按增益放大之后，周期配对仍然满足整性 \(B_u(N_u)\subset R^\vee\)。这一整性才用到提升的可除性，也就是赋值估计（[[divisibility-link-condition]]、[[load-bearing-b-divisibility]]）。

### 由格的一款得到 (A2)

命题 2。设 \(\operatorname{rk}N_u=d_u\)，格的一款成立。则
\[
\mu(N_u)\ge\mu\bigl(M_u^{\mathrm{ram}}\bigr)+\Gamma+\Phi-E_u-\sum_w\sigma\bigl(w,\iota(w)\bigr)-\sum_w2\ell_w ,
\]
其中 \(\Gamma=\sum_w\sigma\bigl(w,\sum_j\operatorname{gain}_j(w)-\omega(w)\bigr)\)，\(\Phi=\sum_w\sigma\bigl(w,\sum_jF_j(w)\bigr)\)，\(E_u=\sum_w\sigma\bigl(w,\sum_jE_{u,j}(w)\bigr)\)，求和取遍记录给定的有限个位。

证明。对满秩子格 \(\Lambda\subset M\)，Arakelov 次数减少 \(\log\#(M/\Lambda)=\sum_w\operatorname{length}_w(M/\Lambda)\log N(w)\)，所以 \(\mu(\Lambda)=\mu(M)-\sum_w2\ell_w\operatorname{length}_w(M/\Lambda)/\operatorname{rk}\Lambda\)；由有限位处修改的引理（[[seven-inequalities]] 引理 1），\(\mu(\mathfrak p_w^{-k}\Lambda)=\mu(\Lambda)+2k\ell_w\)。合起来，
\[
\mu(N_u)=\mu\bigl(M_u^{\mathrm{ram}}\bigr)+\sum_w\sigma\Bigl(w,\ \frac{\lfloor e_ws_u(w)\rfloor}{e_w}-\frac{\operatorname{length}_w(M_u^{\mathrm{ram}}/\Lambda_u)}{e_w\,d_u}\Bigr).
\]
由格的一款，第二项至多 \(\omega(w)+\iota(w)\)；又 \(\lfloor e_ws\rfloor/e_w\ge s-1/e_w\)，而 \(\sigma(w,1/e_w)=2\ell_w\)。\(\sigma(w,\cdot)\) 是线性的，代入 \(s_u(w)\) 的定义即得。∎

这是 (A2) 的形状：\(\iota\) 的各项、整数部分与水平素数之上的位都进了误差 \(e_2\)（[[bookkeeping-lemma]] 的 (H7b) 与斜率损失 \(\mathcal L_u\)）。但 (A2) 中的 \(\mu^M_u\) 是词 \(u\) 的第 \(0\) 层基格 \(M_u\) 的斜率，而命题 2 用的是它在 \(N_u\) 的空间中的拉回 \(M_u^{\mathrm{ram}}\)；从 \(\mu(M_u^{\mathrm{ram}})\) 到 \(\mu^M_u\) 的过渡属于形式陈述中由 \((L_G)\) 与 \((L\mu)\) 推出 (H7) 的那一步，这里没有追踪。与 \((L\mu)\) 合起来，还得到 \(N_u\) 的最大斜率的上界 (H7a)。

### 由增益的一款得到 (A1)

(A1) 的形式是：对每个平移 \(u_0\)，
\[
S(u_0)-\Gamma\le c\,|T|\,m\,b\,x^{e_L\varepsilon},
\]
\(S(u_0)\) 是惰性素数上的和（局部超出量之和），这条路线中 \(e_L=0\)（[[global-link-proof]]）。论证的结构是：把增益的一款乘以 \(2\ell_we_w\)，对 \(p\le X''\) 之上的位求和，左边的主项是这些位处的局部信用之和，右边是 \(\Gamma\)；对数损失 \(\mathrm{lo},\mathrm{fl}\) 的和，连同 \(\mathrm{pr},\mathrm{or}\) 的三种情形，被 \(c|T|mb\) 吸收；\(p>X''\) 处没有增益，那里的局部超出量另行估计；未被服务的候选素数由下面的小份额引理控制。按已有的重构，这一步归结为一个素数和的拆分与十一个损失和的界，后者尚未逐项核对 {{status:unverified}}。其中纯属初等的一步如下。

引理（小份额）。设 \(\Omega\) 是非空有限集，\(P\) 是有限的素数集，\(S_p\colon\Omega\to[0,\infty)\)（\(p\in P\)）满足 \(\frac1{|\Omega|}\sum_{o\in\Omega}S_p(o)\le s_0\)，\(\theta>0\)。则有 \(o\in\Omega\) 使
\[
\sum_{p\in P}\frac{\log p}p\Bigl(2\cdot\mathbf 1[S_p(o)>\theta]+4S_p(o)\Bigr)\le\Bigl(\frac2\theta+4\Bigr)s_0\sum_{p\in P}\frac{\log p}p .
\]

证明。\(\mathbf 1[S>\theta]\le S/\theta\)（\(S\ge0\)），所以括号不超过 \((2/\theta+4)S_p(o)\)。对 \(o\) 取平均，左边的平均不超过右边；一族实数中总有一个不超过它们的平均。∎

在路线中，\(\Omega\) 是顶权重的窗口，\(S_p=\Sigma(p)\)，\(\theta=x^{-\varepsilon}\)。缺陷的平均界给出 \(s_0=m|T|x^{-12}\)；由 Mertens 估计（[[mertens-estimates]]），\(\sum_{p\le X'}\log p/p\le\log X'+2\le2x^{\varepsilon/3}\)。于是存在一组顶权重，使未被服务的候选素数按 \(\log p/p\) 加权的总量至多 \((x^\varepsilon+2)\,m|T|\,x^{-12}\cdot2x^{\varepsilon/3}\)。记录取的就是这样一组权重。

## 例子

局部信用与它的截断。取 \(a=1000\)、\(p=5\)：完整的信用是 \(1000\cdot5/24=208.333\)，截断到 \(i<\lfloor\log_51000\rfloor+2=6\) 的奇数 \(i\in\{1,3,5\}\) 得 \(200+8+0.32=208.32\)。若 \(w_{j,\tau,p,i}=1\)，斜坡和是 \(199+7+0=206\)。单次提升的增益上界 \(4|T|a/p\) 在一个顶时是 \(800\)，远大于一个顶的信用；单次提升只受这个粗的上界约束，下界是对 \(m\) 次提升合起来说的。\(a=1000\)、\(p=7\) 时完整信用是 \(145.833\)，截断（\(i\in\{1,3\}\)）得 \(145.773\)。

小份额引理的玩具情形。\(\Omega=\{o_1,o_2,o_3,o_4\}\)，\(P=\{5,7\}\)，\(S_5=(0,0,0.8,0)\)，\(S_7=(0.3,0,0,0)\)，两者的平均都不超过 \(s_0=0.2\)，取 \(\theta=0.5\)。对 \(o_2\) 与 \(o_4\)，左边是 \(0\)；对 \(o_3\)，左边是 \(\tfrac{\log5}5(2+3.2)=1.674\)。对 \(o_1\)，左边是 \(\tfrac{\log7}7\cdot4\cdot0.3=0.334\)。右边是 \((4+4)\cdot0.2\cdot(\tfrac{\log5}5+\tfrac{\log7}7)=1.6\cdot0.5999=0.960\)：\(o_1,o_2,o_4\) 都满足不等式，\(o_3\) 不满足。

路线的尺度。取 \(\varepsilon=\tfrac1{100}\)，\(m\le x^{1/2+\varepsilon/2}\)，\(|T|\le n\approx x^{2+8\varepsilon}\)（[[rank-scale-relation]]）。未被服务的候选素数的加权总量至多约 \(6x^{-9.39}\)；而 \(\sum_{p\le X'}\log p/p\approx x^{\varepsilon/3}\)。在 \(x=10^{900}\) 处，前者小于 \(10^{-8450}\)，后者约为 \(10^3\)。

## 在本问题中的作用

\((L_G)\) 是[[global-link-proof|全局链接条件]]的五个输入之一，它给出[[bookkeeping-lemma|簿记引理]]中的 (H8)（即 (A1)）与 (H7)（即 (A2)，连同 \((L\mu)\)）。在这条路线上，(A1) 与 (A2) 都不用赋值估计：\((L_G)\) 是在全部核映射取零的情形下证明的，增益在这里只是按闭公式定义的数。提升的可除性只经由整性 \(B_u(N_u)\subset R^\vee\) 进入记账，它与不等式 (A4) 一起是可除性链接条件的内容（[[divisibility-link-condition]]、[惰性素数处的增益](#/book/i-gain)）。所以“增益确实来自 theta 核的可除性”这件事，在形式陈述中落在整性上，而不在 \((L_G)\) 上。

## 常见误区

- 以为 \((L_G)\) 在零核下证明就是空的。数值的那几款（增益与局部信用、损失与余长度之间的不等式）和格的余长度界都有内容；平凡的只是关于链映射的那一款。
- 以为 \((L_G)\) 说明增益是 theta 核的赋值。它不说；把增益与赋值联系起来的是整性 \(B_u(N_u)\subset R^\vee\)，那里 \(N_u\) 正是按增益放大的。
- 把单次提升的界 \(0\le\operatorname{gain}_j(w)\le4|T|a/p\) 当作增益的下界。下界只对 \(m\) 次提升的和成立，并减去余长度项 \(\omega(w)\)。

## 出处

- paper-adriazola-route §4.5（式 (4.11)、(4.13)–(4.15)；LinkG 的证明用零映射，因此不依赖赋值估计；另有一个不在最终路线上的证明），§6（R1）。
- paper-jaswal-zenodo §4.1（LinkG 与 LinkMu 的各款），§4.4（LinkG 的证明把全部核链映射取零）。
- paper-rubinstein-zeta §III.5（增益的一款是定义出来的数之间的不等式；把增益等同于赋值的是另外的假设），§III.6。
- Mertens 1874（\(|\sum_{p\le x}\log p/p-\log x|<2\)）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`flG`、`loG`、`LinkG_at`、`LinkG`、`NprimeMuR`、`LinkMu`、`GlobalTheoremInputs`）；`Formalism/LocalRingCardinality/DataParams₂.lean`（`NuH`）；`Formalism/LocalRingCardinality/DataDIVDefs.lean`（`LocLe`、`lenLoc`、`NprimeDef`、`NuDef`）；`Formalism/LocalToGlobal/GroupLattices/AdmissibleFamilyNoKernel.lean`（`zeroCh`、`chainK_zero`、`vKge_zero`、`admissible_family_no_kernel`、`linkG_without_kernels`、`linkG_fam_noKer`、`link_of_local_closed`）；`Formalism/LocalToGlobal/GroupLattices/LinkGConcreteNoKer.lean`（`linkG_concrete_noKer`、`linkG_concrete5`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkG.lean`（`GlobalTheory.Top.link_g`）；`Formalism/LocalToGlobal/GlobalTheory/LossRequirementsOfSmallShares.lean`（`exists_le_of_sum`、`term_le`、`chosenW_of`、`losses_of_small_share_weight`、`stLoss7`）；`Formalism/SharpRestriction/GrowthBounds/PlaneCountTheoremWithConstants.lean`（`linkG_of`，不在最终路线上）；`Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean`（`LossBounds`）。
- 数值：信用与截断和、玩具例子按定义直接计算。
