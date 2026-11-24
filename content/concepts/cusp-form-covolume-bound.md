## 陈述

可除性让链的目标格有很大的斜率，几何要给它设一个上限。上限分两部分：目标格 \(R\) 的最大斜率的上界，以及 seesaw 中间各层形式格 \(M_j\) 的斜率的下界。两者都是深水平酉 Shimura 簇（[[shimura-varieties]]）上自守形式格的协体积界，用 Petersson 度量来量。记号同 [[seven-inequalities]] 与 [[normalised-slopes]]。

设置。对 \(1\le j\le m\)，seesaw 中的 Hermitian 空间 \(W_j\) 在宿主域上的秩为 \(r=k+m-1\)，在全实子域的每个实位处（即 CM 型的每个嵌入处）签名都是 \((p_j,q_j)=(k+j-1,\,m-j)\)（[[seesaw-along-chain]]）；链的基空间的签名与 \(W_{m/2}\) 相同，为 \((k+\frac m2-1,\frac m2)\)。\(q_j\ge1\) 时，\(W_j\) 的 Shimura 簇维数是 \(fp_jq_j\)，并且不紧（[[shimura-varieties]]）；其上的整形式带 Petersson 度量构成 Hermitian 格 \(M_j\)；\(j=m\) 时群是定号的，\(M_m\) 是有限集上函数的格。

定理（协体积界，按代码的陈述）。对构造中的族，在每个足够大的尺度 \(x\)、每个成员与每一层 \(j=1,\dots,m\)，
\[
-\mu(M_j)\le\sum_\rho(p_j-q_j)\,e_j(\rho)\log\Omega+C\,f\,m\,b\,x^{\varepsilon}\log\log x,
\]
其中求和遍历嵌入 \(\rho\)，重数为 \(e_j(\rho)\)；目标格满足
\[
\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v ,
\]
\(\kappa_v\) 是比较映射在各无穷位处作用的标量。两者都依赖签名 \((p,q)\) 的 Shimura 簇上的两条陈述：

(a) **有效的算术 Hilbert–Samuel 不等式**：在好的深覆盖上，Hodge 丛某个幂的截面格的算术次数至少是它的算术体积减去一个显式的误差，常数与水平无关（[[arithmetic-hilbert-samuel]]）；

(b) **平均体积斜率**：对 \(q\ge1\)、\(p\ge2q+1\)、坏素数至多 \(4f(p+q)^2\) 个、带间隙的权 \(u\) 与相对 \(u\) 足够大的素数截断 \(B\ge128\)，权 \(u\) 的规范化高度斜率在各分支 \(c\) 上的平均满足
\[
\frac1{\#\mathrm{Comp}}\sum_c\widehat h_{B,c}(u)\ge-C\Bigl[\Bigl(\log(B\operatorname{rd}_E)+\Bigl|\frac{L'}L(1,\chi_{-d})\Bigr|\Bigr)\ell^1(u)+q\,\mathrm{spread}(u)\Bigr],
\]
\(C\) 与域、水平、权都无关，\(\ell^1(u)\) 是 \(u\) 各分量绝对值之和，\(\mathrm{spread}(u)\) 是对 CM 型的各个嵌入求分量极差之和。

经典的算术 Hilbert–Samuel 定理对线丛的幂是渐近的，误差依赖于簇；(a) 与 (b) 要的是对水平一致的界，这不是经典定理。

## 证明

这里不给出证明。这一节给出唯一可以手工核对的初等一步、其余部分的机制，以及追踪的情况。

### 精确的局部恒等式

在好素数 \(p\) 与嵌入 \(\tau\) 处，记 \(\mathrm{Lie}_\tau\)、\(\omega_\tau\) 为万有阿贝尔概形（[[abelian-varieties]]）的 Lie 代数与余切空间的 \(\tau\) 部分，\(W_\tau\) 为 Hodge–Tate 格，\(\omega^{\mathrm{HT}}_\tau\) 为 Hodge–Tate 映射的像，\(w=\zeta_p-1\)。整 Hodge–Tate 序列给出夹逼 \(\mathrm{Lie}_\tau\subseteq W_\tau\subseteq w^{-1}\mathrm{Lie}_\tau\)；重构从代码中读出两个恒等式
\[
\mathrm{ck}_k(\mathrm{Lie}_\tau,W_\tau)+\mathrm{ck}_k(\omega_\tau,\omega^{\mathrm{HT}}_\tau)=h_\tau-\frac{\lambda_\tau}{p-1},\qquad p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau},
\]
其中 \(\mathrm{ck}_k\) 是两个格之间第 \(k\) 个幂和 Chern 类的变化与特殊纤维上一个固定循环的交，\(\lambda_\tau\) 是与 \(p\) 的除子的交，\(\mathrm{Fr}\) 是嵌入上的 Frobenius。

引理（Frobenius 递推）。设 \(\mathrm{Fr}\) 是有限集的置换，\(p^k>1\)，\((\lambda_\tau)\) 是实数。方程组 \(p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau}\) 恰有一个解，即 \(h_\tau=\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+1}\tau}\)。

证明。映射 \((h_\tau)\mapsto\bigl(p^{-k}(h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau})\bigr)\) 在最大范数下是比为 \(p^{-k}\) 的压缩，恰有一个不动点；从 \(0\) 出发迭代 \(N\) 次得到 \(n\le N-1\) 的部分和，级数收敛。∎

这两个恒等式是精确的，其中没有随水平增长的量。所以它们在下面 \(B\to\infty\) 的极限中保留下来。

### 机制

\(j<m\) 时，\(M_j\) 与深水平 Shimura 簇的整环面模型上自守丛截面的格相比较；Bost 斜率不等式的形式 \(\operatorname{rk}A\,(\mu(A)-h(\varphi))+(\operatorname{rk}B-\operatorname{rk}A)\,\mu_{\min}(B)\le\operatorname{rk}B\,\mu(B)\)（\(\varphi\) 单射，\(\varphi(A)\subset B\)）把斜率的下界从较低的权移到较高的权（[[bost-slope-inequality]]）；定号的一层 \(j=m\) 另用一个低缺陷估计。平坦截面贡献算术次数 \(\tfrac{p-q}2\log\Omega+q(\log d-\log\operatorname{rd}_E)\)，第二项至多 \(3qx^\varepsilon\)：这就是 \(\log\Omega\) 那一项的来历（[[cm-mean-period]]）。输入 (a) 用 Nesterenko–Philippon 式的 Chow 形式行列式论证：选好的一组基的坐标多项式的行列式被像的 Chow 形式的一个固定幂整除，再由可加性、Mahler 测度的 Gelfond 型下界、Hadamard 不等式与单项式计数，得到常数全部显式的算术次数下界；几何输入是 Kawamata–Viehweg 消没（[[kawamata-viehweg-vanishing]]）、一条 Bertini 定理与 Chow 形式的整性，以及截面的 Bergman 次均值界。输入 (b) 在按截断 \(B\) 编号的整模型塔上证明：权 \(u\) 的 Hodge 丛的算术自交 \(P_B(u)\) 是 \(u\) 的多项式；Zhang 的逐次极小定理迫使它在 Weyl 墙上在 \(O(\log B/B)\) 内为零；反对称性把它化为 \(\operatorname{vol}\cdot(h_{\mathrm{Fl}}-\alpha\,\mathrm{Sh}-\beta\,\mathrm{Tot})\)；在 \(B\) 以上的好素数处的精确局部恒等式，取 \(B\to\infty\) 的极限，消去依赖于塔、因而依赖于水平的常数。所以对水平的一致性来自截断的极限与好素数，而不是对坏素数的分析。

### 追踪

已经读过的陈述有：进入记账的协体积界、有效 Hilbert–Samuel 陈述、平均斜率陈述、平坦次数，以及由十条有名字的算术几何陈述推出平均斜率陈述的定理（算术相交系统、Hilbert–Samuel 的使用陈述、一条 big 性陈述、奇点解消、半阿贝尔同态的延拓、Hodge–Tate、截面的 GAGA、大次数的直线、有限平坦群概形的商、Zarhin 技巧）。用于深覆盖的陈述由平均斜率陈述与这些输入推出，所以两者是同一条路线上的两个阶段。文字重构追到两个内部包：局部 Hodge–Tate 与有限平坦包 PC-1（[[package-pc1-local-hodge-tate]]），整体的塔与协体积包 PC-2（[[package-pc2-tower-covolume]]）；计数引擎 PC-5 与记录构造 PC-6 之间的一处常数核对尚未完成；PC-1 与 PC-2 的证明还没有人读过 {{status:unverified}}。\(q=1\) 时这类高度有精确公式；\(q\ge2\) 时没有已知的文献。十条有名字的输入，以及其余的协体积输入（其中有特征 \(0\) 的解消与主化、Poincaré–Lelong、带 Kleiman 判别法的算术 Hilbert–Samuel、环面紧化、由 Nadel 定理得到的 Kawamata–Viehweg 消没），在代码中作为有名字的定理的假设出现；它们是否各自与同名的已发表定理一致，没有核对过。

## 例子

路线尺度下的签名条件。(b) 的假设 \(p\ge2q+1\) 即 \(k+j-1\ge2(m-j)+1\)，也就是 \(k\ge2m+2-3j\)。条件在 \(j=1\) 时最紧，即 \(k\ge2m-1\)。对 [[words-and-codes]] 中最小的秩向量 \(k=6\)、\(m=2\)，第 \(1\) 层与基空间的签名都是 \((6,1)\)，\(6\ge3\)。对 \(k=8\)、\(m=4\)，第 \(1,2,3\) 层是 \((8,3)\)、\((9,2)\)、\((10,1)\)，基空间是 \((9,2)\)，都满足条件，最紧的是 \(8\ge7\)。对 \(k=10\)、\(m=6\)，第 \(1\) 层是 \((10,5)\)，\(10\ge11\) 不成立。在路线的尺度下 \(k\approx x^{9/2}\)、\(m\approx x^{1/2}\)（[[rank-scale-relation]]），条件在每一层都成立，而且绰绰有余。

Frobenius 递推。\(p=3\)，\(k=1\)，长为 \(2\) 的 Frobenius 轨道 \(\{\tau_1,\tau_2\}\)，\(\lambda_{\tau_1}=1\)，\(\lambda_{\tau_2}=2\)。级数给出 \(h_{\tau_1}=\frac{2/3+1/9}{1-1/9}=\frac78\)，\(h_{\tau_2}=\frac{1/3+2/9}{1-1/9}=\frac58\)；确实 \(3\cdot\frac78=\frac58+2\)，\(3\cdot\frac58=\frac78+1\)。

## 在本问题中的作用

可除性链接条件 \((L_{\mathrm{DIV}})\)（[[divisibility-link-condition]]）含有一款 \(s+\mu_{\max}(R)\le x^{C_H}b\)，\(s\) 是框架定理中的加权平均；由 \(\mu_{\min}(R^\vee)=-\mu_{\max}(R)\)，它就是[[frame-theorem|框架定理]]的假设 \(s-\mu_{\min}(R^\vee)\le H_F\le x^{C_H}b\)，即 (H10)；框架定理把各个词的斜率变成 \(\mu(R^\vee)\) 的下界 (A3)。只要那个界的右边与平均 \(s\) 都由尺度的大小界住，这一款就由上面陈述的 \(\mu_{\max}(R)\) 的界推出；这一步没有追踪。各 \(M_j\) 的界作为记账数据的一个字段进入记账，只进入一次。在整条路线中，这一步最依赖尚未还原到已发表定理的算术几何（[[package-pc1-local-hodge-tate]]、[[package-pc2-tower-covolume]]）。阿基米德侧的常数 \(\Gamma_P=\exp(C_\Gamma m^5fx^\varepsilon)\) 不出现在这里：协体积界的误差是 \(Cfmb\,x^\varepsilon\log\log x\) 与 \(x^{C_H}b\)；因子 \(m^5\) 来自 [[near-orthogonality-theorem-s]] 中的轨道计数。

公告中有一条说需要计算协体积、theta 级数的指数以及提升与形式之间的同余。在代码中，第一件就是这里的界；最低水平处的 theta 张成与一个非零的水平行列式属于 PC-2 包；提升与形式之间的同余则以 Galois 侧所界的同余模的形式出现（[[loss-at-twisted-places]]）。这个对应是按名字读出的，不是追踪的结果。

## 出处

- Gillet–Soulé 1990、1992（算术相交理论，算术 Riemann–Roch）；Zhang 1995（逐次极小）；Nesterenko 1977、Philippon 1986（超越数论中的 Chow 形式与行列式）；Bost 2001（斜率不等式）；Raynaud 1974（\(\mathbb F\) 向量空间概形）；Colmez 1993（CM 阿贝尔簇的高度）。Fargues 的整 Hodge–Tate 序列按 paper-adriazola-route §4.6 的引用；\(q=1\) 时 Bruinier–Howard（签名 \((n-1,1)\)）、Howard（签名 \((1,1)\)）与 Guo（\(F\neq\mathbb Q\) 的 CM 扩张上签名 \((n,1)\)）的精确公式按 paper-jaswal-zenodo §4.6 的引用。
- paper-adriazola-route §4.6（界的两部分，Chow 形式论证，平均斜率界的六步，精确的局部恒等式及其解；重构状态与 PC-1、PC-2；素因子至多十五个的水平），§1.3（内部包）。
- paper-jaswal-zenodo §4.6，Theorem 4.1（\(-\mu(M_j)\) 的界，\(j=1,\dots,m\)，以及它进入记账的位置），Theorem 4.2（坏素数至多 \(4f(p+q)^2\) 个、\(B\ge128\) 的平均斜率陈述），平坦次数与 Colmez 公式的比较；\(q\ge2\) 时没有文献；§6（协体积的输入）。
- paper-rubinstein-zeta §III.7（大小不等式由十一条有名字的输入推出；协体积陈述只读了陈述头；最大的缺口）。
- alpoge-remark 第 18 条（协体积、theta 级数的指数、提升与形式之间的同余）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/DataSpaces.lean`（`W_sigval`、`baseSpace_signature_eq`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LiftLambdaBound.lean`（`CovolumeBoundOfX`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkDIV_at`，关于 `sFrame` 与 `muMax` 的一款）；`.../ThirdPlaceSeries/TopCovolSlim2Use.lean`（`topCovolSlim2_use_alt_alt`）；`Formalism/LocalToGlobal/IndefiniteForms/IndefSide.lean`（`L3`、`FUN`）；`Development/AbelianVarietyTheory/Definitions/Divisors/CovolXOfCovol.lean`（`HSAt`）；`Development/AutomorphicSpectrum/Definitions/GlobalGeometry/ModelSmall.lean`（`DeepStR`）；`Development/AutomorphicSpectrum/Statements/TowerExistence/GoodTowerExistsX.lean`（`GoodTowerExistsX`、`VolumeTheoremX`）；`Development/WeilBound/CoreStatements/AutomorphicKernels/MoriwakiBigness/HilbertSamuelApplications/GoodTowerVolumeTheoremBis.lean`（`good_tower_volume_theorem_bis`）与同目录的 `DeepStROfUse.lean`（`deepStR_of_use`）；`GroundTheory/HeightsAndTheta/Heights/FlatDegree/Statements.lean`（`FlatDegreeBound.Statement`）；`Formalism/MeanHeightDescent/MuMaxMinkowski.lean`（`DescentSlope`）；`Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean`（`exists_good_tower`）。
