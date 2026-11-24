## 陈述

单个映射的 Bost 斜率不等式只给出目标的最大斜率的下界（[[bost-slope-inequality]]），对平均斜率什么也不说。记账要的是平均：在[[seven-inequalities|七个不等式]]的 (A3) 中，目标 \(R^\vee\) 的斜率不能比各个词的 \(\mu(N_u)-h_u\) 的平均低很多。当有许多映射（每个词一个），并且它们在一个复位处合起来近乎等距时，框架定理给出这一点。斜率与高度按 [[normalised-slopes]] 规范化：\(K\) 是全复域，\(\mu\)、\(\mu_{\max}\)、\(\mu_{\min}\) 是带标架的有限生成 \(\mathcal O_K\) 模的规范化斜率，\(h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\)。

定理（框架定理）。设 \(\Lambda\) 是 \(D_\Lambda\) 维 \(K\) 空间 \(W\) 中的满秩格，\(I\) 是非空有限集；对 \(i\in I\)，\(N_i\) 是 \(d_i\) 维 \(K\) 空间 \(V_i\) 中的满秩格，\(B_i\colon V_i\to W\) 是 \(K\) 线性映射，\(B_i(N_i)\subset\Lambda\)，数 \(h_i\) 在 \(B_i\ne0\) 时满足 \(h(B_i)\le h_i\)。设实数 \(s,u,H,e,\eta,\delta\) 满足

(1) \(s\sum_id_i\le\sum_id_i\bigl(\mu(N_i)-h_i\bigr)\)；

(2) \(u\ge0\)，且对每个 \(i\) 有 \(\mu_{\max}(N_i)-h_i\le s+u\)；

(3) \(H\ge0\)，\(s-\mu_{\min}(\Lambda)\le H\)。

再设在一个无穷位 \(v\) 处，在正交标架下，有 \(D\) 与矩阵 \(\widehat B_i\colon\mathbb C^{d_i}\to\mathbb C^{D}\)，其前 \(D_\Lambda\) 行是 \(B_i\) 在 \(v\) 处的矩阵，\(0\le\delta<1\)，\((1-\delta)D\le D_\Lambda\)，并有权 \(\gamma_i>0\)，使得对 \(Q=\sum_i\gamma_i\widehat B_i\widehat B_i^*\)：

(4) \(\sum_i\|\gamma_i\widehat B_i^*\widehat B_i-1\|_{\mathrm{HS}}^2\le e\sum_id_i\)，\(0\le e\le\frac14\)；

(5) \(\operatorname{tr}(Q^2)\le(1+\eta)(\operatorname{tr}Q)^2/D\)，\(\eta\ge0\)。

则
\[
s-\frac1{1-\delta}\Bigl(4u\log\Bigl(1+\frac Hu\Bigr)+(\eta+4\sqrt e)\,H\Bigr)\le\mu(\Lambda),
\]
\(u=0\) 时括号中第一项取作 \(0\)。左边再减去 \(\log|I|\)，不等式当然仍成立；记账中陈述的就是这个形式。

数 \(u\) 是源格在平均之上的分散，\(H\) 界定目标的斜率能低于 \(s\) 多少，\(e\)、\(\eta\)、\(\delta\) 度量离紧框架有多远（[[hilbert-schmidt-frames]]）：\(e\) 是各 Gram 块离恒等的距离，\(\eta\) 是 \(Q\) 离标量的距离，\(\delta\) 是框架空间中落在目标之外的份额。

## 证明

先证两个引理。

引理 1（映射下的最小斜率）。设 \(\varphi\colon V\to W\) 是 \(K\) 线性映射，\(A\subset V\) 是格，\(\varphi(A)\neq0\)。则 \(\mu_{\min}(\varphi(A))\ge\mu_{\min}(A)-h(\varphi)\)。

证明。设 \(Q'\) 是 \(\varphi(A)\) 模一个饱和子模的非零商。复合 \(A\to\varphi(A)\to Q'\) 是满射，其核 \(A'\) 在 \(A\) 中饱和，所以 \(\mu(A/A')\ge\mu_{\min}(A)\)。诱导映射 \(A/A'\to Q'\) 是双射，取商度量时它在每个位处的范数不超过 \(\varphi\) 的范数。由 [[period-map-height]] 的命题 1，\(\mu(Q')\ge\mu(A/A')-h(\varphi)\ge\mu_{\min}(A)-h(\varphi)\)。对 \(Q'\) 取下确界。∎

引理 2（Harder–Narasimhan 台阶）。对格 \(L\) 与 \(\theta\in\mathbb R\)，记 \(L_\theta\) 为所有满足 \(\mu_{\min}(N)\ge\theta\) 的非零子模 \(N\) 之和。则 \(L_\theta\) 饱和，并包含所有这样的 \(N\)；把 \(L\) 的 Harder–Narasimhan 商的斜率按秩重复列出，它们的平均是 \(\mu(L)\)，都介于 \(\mu_{\min}(L)\) 与 \(\mu_{\max}(L)\) 之间，其中不小于 \(\theta\) 的个数是 \(\operatorname{rk}L_\theta\)。这是 [[normalised-slopes]] 的命题 2 (c)、(d)（[[harder-narasimhan-filtration]]）。

定理的证明。记 \(S=\sum_id_i\)。

第一步，Markov 不等式。以概率 \(d_i/S\) 选一个源 \(i\)，再从 \(N_i\) 的 \(d_i\) 个 Harder–Narasimhan 斜率中均匀地选一个，记 \(X\) 为它减去 \(h_i\)。由引理 2 与 (1)，\(\mathbb E[X]\ge s\)；由 (2)，\(X\le s+u\)。于是 \(Y=s+u-X\ge0\)，\(\mathbb E[Y]\le u\)，对 \(\tau\ge0\) 有 \(\mathbb P(X<s-\tau)=\mathbb P(Y>u+\tau)\le\frac u{u+\tau}\)（\(u=0\) 时对 \(\tau>0\) 为 \(0\)）。

第二步，Bost。固定 \(\tau\in[0,H]\)，令 \(\theta=s-\tau\)，\(U_i=(N_i)_{\theta+h_i}\) 是引理 2 中的台阶。若 \(B_i(U_i)\neq0\)，引理 1 给出 \(\mu_{\min}(B_i(U_i))\ge\theta+h_i-h(B_i)\ge\theta\)，所以由引理 2，\(B_i(U_i)\subset\Lambda_\theta\)。

第三步，位 \(v\) 处的秩。\(U_i\) 在 \(v\) 处的复张成维数是 \(\operatorname{rk}U_i\)，且 \(\sum_i(d_i-\operatorname{rk}U_i)=S\,\mathbb P(X<\theta)\le\alpha S\)，\(\alpha=\min\bigl(1,\frac u{u+\tau}\bigr)\)。把 [[hilbert-schmidt-frames]] 的秩引理用于 \(\widehat B_i\)，由 (4)、(5)，各 \(\widehat B_iU_i\) 的张成在 \(\mathbb C^{D}\) 中的余维数至多 \((\eta+4\alpha+4\sqrt e)D\)。投影到前 \(D_\Lambda\) 个坐标不会增大余维数，而由第二步，投影落在 \(\Lambda_\theta\) 在 \(v\) 处的张成之中。所以 \(D_\Lambda-\operatorname{rk}\Lambda_\theta\le(\eta+4\alpha+4\sqrt e)D\)，\(\Lambda\) 的 Harder–Narasimhan 斜率中低于 \(\theta\) 的份额至多 \((\eta+4\alpha+4\sqrt e)/(1-\delta)\)。

第四步，分层公式。按重数均匀地选 \(\Lambda\) 的一个 Harder–Narasimhan 斜率 \(Z\)。则 \(\mathbb E[Z]=\mu(\Lambda)\)，\(Z\ge\mu_{\min}(\Lambda)\ge s-H\)，所以
\[
s-\mu(\Lambda)\le\mathbb E[(s-Z)^+]=\int_0^H\mathbb P(Z<s-\tau)\,d\tau\le\frac1{1-\delta}\int_0^H\Bigl(\eta+4\sqrt e+\frac{4u}{u+\tau}\Bigr)d\tau,
\]
而 \(\int_0^H\frac{u\,d\tau}{u+\tau}=u\log(1+\frac Hu)\)。∎

证明只用斜率理论与一个位处的线性代数，与提升无关。它给出的是不带 \(-\log|I|\) 一项的不等式；代码中也是先证明不带这一项的形式，再由它推出另一个。

### 实际格的框架不等式

记账在每个足够大的尺度 \(x\)、对族的每个成员使用这个定理，指标集是词的集合。代码中的陈述是框架条件：存在 \(x_0\)，使对每个 \(x\ge x_0\) 有 \(\bar\eta,\bar e\ge0\)，\(\bar e\le\frac14\)，\((\bar\eta+4\sqrt{\bar e})x^{C_H}\le6\)，并且尺度 \(x\) 处的每个成员有 \(\eta\le\bar\eta\)、\(e\le\bar e\)，使对每个满足 \(s-\mu_{\min}(R^\vee)\le H\) 的 \(H>0\)，
\[
s-\log|W|-\frac1{1-\delta}\Bigl(4u\log\Bigl(1+\frac Hu\Bigr)+(\eta+4\sqrt e)H\Bigr)\le\mu(R^\vee),
\]
其中 \(s\)、\(u\) 由各个词的除过的格 \(N_u\) 与其周期配对的高度 \(h_u\) 算出，\(\delta\) 是 (LIRR) 的缺陷。对构造中的族，它在代码中是定理 {{status:code-review}}。

机制。目标是 \(R^\vee\)，源是各 \(N_u\)，映射是周期配对 \(B_u\)；整性 \(B_u(N_u)\subset R^\vee\) 与高度界 \(h(B_u)\le h_u\) 是可除性链接条件（[[divisibility-link-condition]]）的两款。在一个复位处，代码证明了 \(B_u(\varphi,F)=\lambda_u\langle s\Psi F,P_u\Psi_u\varphi\rangle\)，其中 \(\Psi\)、\(\Psi_u\) 是酉的，\(s\) 是共轭线性等距，\(\lambda_u\neq0\)：\(B_u\) 是一个非零常数乘以与一个 Poincaré 级数的内积（[[bessel-identity]]）；把这个内积读作 Bessel 周期，以核的认同 (W) 为条件。于是矩阵 \(\widehat B_u\) 就是 [[near-orthogonality-theorem-s]] 中的 Poincaré 级数映射，\(\gamma_u=1/c_0(u)\)；多出的行是框架空间中行空间之外的方向，\(\delta\) 是 (LIRR) 所界的缺陷。Theorem S 与那里的命题给出 (4)、(5)，\(e\) 与 \(e_0\) 同量级，\(\eta\) 与过度覆盖的比 \(x^{-C_H}\) 同量级。各个词的格所在的子空间在水平素数处缺少维数的一个份额 \(\alpha_{\mathrm{ram}}\le2f/b\)，这个份额并入 \(\eta\)；一种读法给出 \(\eta=5x^{-C_H}+3\sqrt{\alpha_{\mathrm{ram}}}\)，再由 \(H\le x^{C_H}b\)，误差 \((\eta+4\sqrt e)H\) 至多 \(6b\)。

追踪。抽象的定理在代码中按上面的思路证明（Harder–Narasimhan 台阶、Bost 不等式的最小斜率形式、一个位处的线性代数引理、分层公式），这里也写出了完整的证明。应用只在陈述的层面读过：框架条件、记账中的框架不等式，以及由比例条件、编码条件、(LS)、(LIRR) 与 \((L_{\mathrm{DIV}})\) 推出它们的过程（[[global-link-proof]]）。它依赖的输入，即带计数包 PC-5 的 Theorem S 与带 seesaw 诸包的 Bessel 恒等式，没有完全追踪 {{status:unverified}}。构造中用到的一个推论：在每个足够大的尺度，每个成员都有一个词的周期矩阵不为零，因为框架估计迫使各列张成目标的至少 \(\frac4{11}\)。

## 例子

分散的代价。取 \(K=\mathbb Q(i)\)。秩一的格 \(\mathcal O_Ke\)，\(|e|^2=c\)，规范化斜率是 \(-\log c\)。设 \(\Lambda=\mathcal O_Ke_1\oplus\mathcal O_Ke_2\) 是正交和，\(|e_1|^2=e^{-a}\)，\(|e_2|^2=e^{a}\)，\(a>0\)：它的 Harder–Narasimhan 斜率是 \(a\) 与 \(-a\)，\(\mu(\Lambda)=0\)。只有一个源 \(N_1=\mathcal O_Ke_1\) 与包含映射时，Bost 不等式给出 \(\mu_{\max}(\Lambda)\ge a\)，对 \(\mu(\Lambda)\) 什么也不说；框架的假设只在 \(\eta=1\) 时成立，因为 \(Q=\operatorname{diag}(1,0)\) 有 \(\operatorname{tr}(Q^2)=1=2\,(\operatorname{tr}Q)^2/D\)；这时 \(s=a\)、\(u=0\)、\(H=2a\)，定理只给出 \(\mu(\Lambda)\ge-a=\mu_{\min}(\Lambda)\)，没有新的内容。有两个源 \(N_1=\mathcal O_Ke_1\)、\(N_2=\mathcal O_Ke_2\) 与包含映射时，\(h_i=0\)，框架是紧的（\(e=\eta=\delta=0\)），\(s=0\)，\(u=a\)，\(H=a\)；定理给出 \(-4a\log2\le\mu(\Lambda)=0\)。损失 \(4a\log2\) 是分散 \(u=a\) 的代价：两个源不是在同一个斜率上半稳定的。若源的斜率相同（\(u=0\)）且框架是紧的，定理恰好给出 \(s\le\mu(\Lambda)\)。

路线尺度下的误差。由 \((\eta+4\sqrt e)x^{C_H}\le6\) 与 \(H\le x^{C_H}b\)，第二个误差至多 \(6b\)；\(\delta\le\exp(-x^{\varepsilon_z/7})\) 使因子 \(\frac1{1-\delta}\) 与 \(1\) 只差一个双重指数小的量。\(\log|W|\approx2\log\Gamma_P=2C_\Gamma m^5fx^\varepsilon\) 至多 \(k\le a\)，由簿记吸收（[[three-error-shapes]]）。

## 在本问题中的作用

这个定理把许多映射变成目标平均斜率的一个界，这就是 [[bookkeeping-lemma]] 中的 (A3)，即假设 (H9) 连同 (H11)。它与 (A4)（[[period-map-height]]）一起，把目标的斜率夹在可除性的增益与提升的大小之间；上端由协体积界（[[cusp-form-covolume-bound]]）封顶，后者给出 (H10)。近框架的假设来自 Theorem S 与 (LIRR)（[[near-orthogonality-theorem-s]]），词的个数也经由 \(\Gamma_P\) 来自那里。

## 出处

- Stuhler 1976、Grayson 1984（格的 Harder–Narasimhan 滤过）；Bost 2001（斜率不等式）。
- paper-adriazola-route §4.6（归档由一族整映射的一个定理推出 FrameF，证明用 Harder–Narasimhan 滤过、Bost 不等式与一个位处的秩计数，不用提升；恒等式的顺序），§10（FrameF 的陈述）。
- paper-jaswal-zenodo §4.1（SlopeIneq 及其假设；\(\frac4{11}\) 的推论）。
- paper-rubinstein-zeta Part II §6.9–6.10，式 (II.47)–(II.53)（秩引理与分层论证，展示式中是 \(2\eta\)，证明给出 \(\eta\)；误差 \((\eta+4\sqrt e)H\le6b\)，\(\eta=5x^{-C_H}+3\sqrt{\alpha_{\mathrm{ram}}}\)）；§III.8，Lemma T1 (d) 与 Corollary T2（沿名字从 `frame_at_of` 追到线性代数引理；证明项没有读）。
- alpoge-lean-archive：`Formalism/HarderNarasimhan/StatementFrameF.lean`（`FrameLA1`、`TheoremF`、`TheoremFSharp`）；`Formalism/HarderNarasimhan/HarderNarasimhanProofs/TheoremFSharp.lean`（`frame_theorem_sharp`、`theoremF_of_sharp`、`frame_theorem_log_ideal`）；`Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameLinearAlgebraFirst.lean`（`frame_linear_algebra_first`）；`Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean`（`slope_inequality_mean`）；`Formalism/HarderNarasimhan/StatementPl.lean`（`SlopeIneqMean`、`HtImage`）；`Formalism/CorankShare/CorankShareProofs/LayerCakeFormula.lean`（`layer_cake_formula`）；`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`SlopeIneq`、`HHBound`、`FParams`）；`Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean`（`Lat_at`、`Frame_at`、`FrameF`、`Win_at`）；`Formalism/SharpRestriction/GlobalSchurBounds/TopDensityNGeSixteen.lean`（`frame_at_of`）；`Formalism/CorankShare/StatementFR.lean`（`FrameLA`、`FrameLast`，不在最终路线上）。
