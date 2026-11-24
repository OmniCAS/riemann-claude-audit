## 内容

**公告的说法。** 公告第 3–4 页的时间线第 12 条（日期 11/15）只有一句：由 seesaw 可知，迭代提升的周期是一个与 Hecke 特征无关的 Bessel 周期；句末附了一个名字 Rallis。公告没有给出陈述，也没有给出证明 {{status:unverified}}。下面先把这句话里的经典数学讲清楚，再说开发里实际有什么。

**theta 提升。** 设 \(W\) 是数域 \(F\) 上的辛空间，\((G,G')\) 是 \(\operatorname{Sp}(W)\) 中的[[reductive-dual-pairs|约化对偶对]]。[[weil-representation|Weil 表示]]把 Schwartz 函数 \(\phi\) 变成 \(G(\mathbb A)\times G'(\mathbb A)\) 上的 theta 核 \(\theta_\phi(g,g')\)。\(G'\) 上自守形式 \(f\) 的[[global-theta-lift|整体 theta 提升]]是
\[
\theta(f)(g)=\int_{[G']}\theta_\phi(g,g')\,f(g')\,dg',\qquad [G']=G'(F)\backslash G'(\mathbb A).
\]

**seesaw 原理。** 设 \((G,G')\) 与 \((H,H')\) 是同一个 \(\operatorname{Sp}(W)\) 中的两个对偶对，且 \(H\subset G\)、\(G'\subset H'\)。把两对画成交叉的两条边（\(G\) 在 \(H\) 之上，\(H'\) 在 \(G'\) 之上），形状像跷跷板，名字由此而来。对 \(G'\) 上的 \(f\) 与 \(H\) 上的 \(g\)，令 \(\theta(g)(g')=\int_{[H]}\theta_\phi(h,g')\,g(h)\,dh\) 是 \(g\) 从 \(H\) 到 \(H'\) 的提升。同一个核限制到 \(H\times G'\) 上按两种次序积分，得到（假设积分绝对收敛）
\[
\int_{[H]}\theta(f)(h)\,g(h)\,dh=\int_{[H]}\int_{[G']}\theta_\phi(h,g')\,f(g')\,g(h)\,dg'\,dh=\int_{[G']}f(g')\,\theta(g)(g')\,dg' .
\]
左边是大群 \(G\) 上的形式沿子群 \(H\) 的周期，右边是 \(G'\) 上的周期：一个周期被换成了另一个（[[seesaw-duality]]）。证明只是 Fubini；实际的困难在收敛性与认出限制后的核。

**Bessel 周期。** 对酉群 \(U(W)\subset U(V)\)，\(V=W\oplus W^\perp\)，\(\dim W^\perp=2r+1\)，Bessel 子群是 \(U(W)\) 与一个幂幺根 \(N\) 的半直积。\(U(V)\) 上的 \(\varphi\) 与 \(U(W)\) 上的 \(\varphi'\) 的 [[bessel-periods|Bessel 周期]]是
\[
\mathcal B(\varphi,\varphi')=\int_{[U(W)]}\int_{[N]}\varphi(nh)\,\varphi'(h)\,\psi_N(n)^{-1}\,dn\,dh ,
\]
\(\psi_N\) 是 \(N\) 的一个一般特征；\(r=0\) 时就是 \(\int_{[U(W)]}\varphi(h)\varphi'(h)\,dh\)（[[periods-ggp]]）。

**这句话的意思。** 沿链 \(U(X_0)\to U(X_1)\to\cdots\to U(X_m)\)（[[iterated-theta-lifts]]）逐步使用 seesaw：链末的 Bessel 周期每用一次就退下一层，\(m\) 步后成为基数据上各列周期的迭代积分；每一步用 Hecke 特征 \(\mu_j\) 做的扭只贡献一个非零常数。Rallis 的塔与内积公式（[[theta-towers-stable-range]]、[[rallis-inner-product-formula]]）是"反复提升"最接近的经典先例。

**开发中有什么。**

- 归档定义了 `BesselId D`：存储的配对 \(B_u\) 取有理值（`BuRational`），并且有一个对所有词 \(u\) 公用的等距 \(V\)、每个 \(u\) 各自的等距 \(U_u\) 与非零常数 \(a_u\)，使 \(B_u(\varphi,F)=a_u\,\mathrm{bes}_S(U_u\varphi,VF)\)（[[bessel-identity]]）{{status:code-review}}。它是可除性链接条件 `LinkDIV_at` 的第四个合取项（[[divisibility-link-condition]]）{{status:code-review}}。
- 归档里也有沿整条链的 seesaw 声明。`GlobalTheory.Unf.unfoldings_of_chain` 的类型是八个命题的合取 `UnfBF D ∧ EvalBF D ∧ UnfFB D ∧ DoubleStep D ∧ LastLaw D ∧ IT D ∧ ContrLaw D ∧ SeeLast D`，每一项由一个以 Bessel 周期、Fourier–Jacobi 周期或 theta 恒等式命名的定理给出（最后一项是 `lastSeeSaw_thetaIdentity`）；`GlobalTheory.RowChain.iter_colPer` 用到它 {{status:code-review}}。把它读成"迭代提升的 Bessel 周期等于各列周期的迭代积分"，是代码地图导读与主线论文的读法，本站没有逐行核对 {{status:unverified}}。
- 这些声明是否在五个最终定理的依赖锥里，尚未确认 {{status:unverified}}。所以"代码里找不到这一陈述"的说法不准确：陈述在，是否承重未定（[[seesaw-statement-question]]）。
- 主线论文从 Lean 文本重构的次序是：Poincaré 级数的 Hilbert–Schmidt 界 `LinkS`、非零性 `PuNZ`、theta 积分恒等式 `MIstar2`（即 seesaw）、`BesselId`，最后是 `LinkDIV` 与 `FrameF`，没有循环；seesaw 值由六个精确恒等式算出，每一步差一个常数 \(c_V(j)\)；背后有限位处的调和分析是尚未读完的内部包（[[package-pc4-finite-place-seesaw]]）{{status:unverified}}。
- "与 Hecke 特征无关"：代码地图导读报告，归档把对特征组 \(\mu\) 的无关性写成一个条件，而这个条件不在主路径上；路径上用的是较弱的陈述，即相应常数在指定素位处是单位（`MIUnit2`）{{status:unverified}}。

## 直观理解

链上的格 \(N_u\) 与配对 \(B_u\) 由**最后一次**提升的周期定义，而可除性是在**第一次**提升处证明的。把两端连起来的就是 seesaw：周期之间的线性关系可以从链顶搬到链底。Bessel 恒等式说，搬下来之后只差等距与非零常数，所以链顶的格与链底的格可以直接比较斜率。

"与 Hecke 特征无关"的用处在于拼接：公告第 15 条要在不同的 Hecke 特征之间粘合一个整结构。若周期依赖于特征的方式不受控制，不同特征上的格就无法放进同一个整结构里。

在定号的情形，群 \([G]\) 上的积分是有限个格类上的加权和，seesaw 就是一个有限的二重和交换求和次序。

## 例子

**核的分解。** 设 \(V=V_1\oplus V_2\) 是正定二次空间，对偶对 \((O(V),\mathrm{SL}_2)\) 与 \((O(V_1)\times O(V_2),\mathrm{SL}_2\times\mathrm{SL}_2)\) 构成 seesaw。\(V\) 的 Weil 表示是 \(V_1\)、\(V_2\) 的 Weil 表示的张量积，所以限制到对角的 \(\mathrm{SL}_2\) 上，theta 核分解为乘积；取常值形式就得到 theta 级数的乘积公式 \(\theta_{L_1\oplus L_2}=\theta_{L_1}\theta_{L_2}\)（[[theta-series]]）。对 \(\mathbb Z^2=\mathbb Z\oplus\mathbb Z\)，记 \(r_k(n)\) 为 \(n\) 表成 \(k\) 个平方和的方法数：
\[
r_2(5)=\sum_{a+b=5}r_1(a)\,r_1(b)=r_1(1)r_1(4)+r_1(4)r_1(1)=2\cdot2+2\cdot2=8 ,
\]
与直接数出的 \((\pm1,\pm2)\)、\((\pm2,\pm1)\) 共 8 个一致。

**定号情形的有限和。** 设一侧有两个格类，自同构群阶为 2、4（权重 \(w=(\tfrac12,\tfrac14)\)），另一侧两个类，权重 \(v=(1,\tfrac13)\)；限制后的核是矩阵 \(K=\begin{pmatrix}1&3\\2&0\end{pmatrix}\)。取 \(f=(1,-1)\)、\(g=(2,1)\)。
\[
\theta(f)=\Bigl(\tfrac12\cdot1-\tfrac14\cdot2,\ \tfrac12\cdot3\Bigr)=\bigl(0,\tfrac32\bigr),\qquad \langle\theta(f),g\rangle_v=1\cdot0\cdot2+\tfrac13\cdot\tfrac32\cdot1=\tfrac12 ;
\]
\[
\theta(g)=\bigl(1\cdot2+\tfrac13\cdot3,\ 2\cdot2\bigr)=(3,4),\qquad \langle f,\theta(g)\rangle_w=\tfrac12\cdot3-\tfrac14\cdot4=\tfrac12 .
\]
两边都等于 \(\sum_{i,j}w_iv_jK_{ij}f_ig_j\)。权重 \(1/|\mathrm{Aut}|\) 就是 Siegel 质量公式的权重；归档的一步算子正是这种加权和的形状。实质的工作在于证明链上限制后的核确实是这样一个矩阵并算出它，这就是那六个恒等式。

## 在本问题中的作用

- **位置。** 第七部[沿链的 seesaw 恒等式](#/book/w-seesaw)一章的出发点，对应的定理是[[seesaw-along-chain]]。
- **它连接什么。** 阿基米德侧（第五部）对 Poincaré 级数的 Gram 算子证明 Hilbert–Schmidt 界；`BesselId` 把这些界搬到 `LinkDIV` 与 `FrameF` 中的映射 \(B_u\) 上。按主线论文的重构，这是第五部的界进入可除性不等式的唯一通道 {{status:unverified}}。可除性不等式及其上游构造是承重点 (B)（[[load-bearing-b-divisibility]]）{{status:unverified}}。
- **新与旧。** 单步的 seesaw 恒等式是经典的；沿整条链、带着链长 \(m\approx\sqrt x\) 的版本，代码地图导读说找不到文献 {{status:unverified}}。

## 常见误区

- **"Bessel 周期"不是 Bessel 函数。** 这里的 Bessel 是 Gan–Gross–Prasad 意义下的周期（沿 Bessel 子群的积分）。阿基米德侧另有酉群上的 Bessel 变换，名字相同，对象不同。
- **以为代码里没有 seesaw。** 声明 `unfoldings_of_chain` 与 `iter_colPer` 在归档里；尚未确定的是它们是否在最终定理的依赖锥里 {{status:unverified}}。
- **以为 seesaw 本身是新定理。** seesaw 原理是 Fubini 加上对限制后核的辨认；新的是沿链的记账与常数。
- **以为"与 Hecke 特征无关"在路径上以这种形式出现。** 据代码地图导读，路径上用的是较弱的单位性陈述 {{status:unverified}}。

## 出处

- 公告（alpoge-remark）第 3–4 页时间线第 12 条（seesaw、Bessel 周期、Rallis）与第 15 条（跨 Hecke 特征粘合整结构）。
- 主线论文（paper-adriazola-route）§1（Kudla 的 seesaw 与 Rallis 的塔作为先例）、§1.2（记录由定号酉群上 theta 积分的 seesaw 恒等式构造）、§4.2（`BesselId` 把周期等同于 Bessel 周期）、§4.6（次序 `LinkS`、`PuNZ`、`MIstar2`、`BesselId`、`LinkDIV`、`FrameF`）、§4.7（seesaw 值、六个恒等式、常数 \(c_V\)、有限位 seesaw 包）、§11（内部包清单）。
- 代码地图导读（paper-jaswal-zenodo）§4.3（一步提升与 seesaw；`unfoldings_of_chain`、`iter_colPer`、`lastSeeSaw_thetaIdentity`、`MIUnit2`）、Table 1（沿整条链的 seesaw 恒等式无文献）、Table 3（公告第 12 步的对应）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.9（公告各步与导读的对照，第 12 步对应 §I.7 “Denominators”）。
- S. S. Kudla, Seesaw dual reductive pairs, 1984；S. Rallis, On the Howe duality conjecture, 1984，与 Rallis 1987（内积公式）；W. T. Gan, B. H. Gross, D. Prasad, Astérisque 346, 2012（Bessel 周期）。
- 归档：`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`Formalism.MainNotions.BesselId`、`LinkDIV_at`）；`src/Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean`（`GlobalTheory.Unf.unfoldings_of_chain`）；`src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean`（`GlobalTheory.RowChain.iter_colPer`）；`src/Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfUnitHypotheses.lean`（`MIstar2`）。
- 各文本对这一项的出入：本仓库 `paper/` 附录 \(C\)（各文本对照）。
