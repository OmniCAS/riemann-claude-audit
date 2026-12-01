## 陈述

设 \(E/F\) 为 CM 扩张，\(V\) 为 \(E\) 上的 Hermite 空间，\(G=\mathrm U(V)\)（[[automorphic-forms-adelic]]、[[automorphic-forms-definite-unitary]]）。\(G(\mathbb A_F)\) 上的**高度** \(\|g\|\) 是各位处 \(\max(\|g_v\|,\|g_v^{-1}\|)\) 的乘积，**商高度**是 \(\|g\|_{G(F)}=\inf_{\gamma\in G(F)}\|\gamma g\|\)。\(G(\mathbb A_F)\) 上的**自守函数**是连续函数，在 \(G(F)\) 的左平移下不变，在 \(G(\mathbb A_{F,f})\) 的某个开子群的右平移下不变。若它在无穷处光滑，并且有 \(N\) 使对每个 \(X\in U(\mathfrak g_\infty)\) 有 \(|X\varphi(g)|\le C_X\|g\|^N\)，称它**一致中等增长**。若对每个非零的迷向子空间，\(\varphi\) 沿其稳定子群的幂幺根 \(N_P\) 的积分 \(\int_{N_P(F)\backslash N_P(\mathbb A_F)}\varphi(ng)\,dn\) 恒为零，称它是**尖**的。若对每个 \(N\)，\(|\varphi(g)|\,\|g\|_{G(F)}^N\) 有界，称它**速降**。

**定理 1**（速降）。一致中等增长的尖自守函数速降，而且是一致的：对固定的开子群与增长指数，\(\sup_g|\varphi(g)|\,\|g\|_{G(F)}^N\) 被有限个导数 \(X_l\varphi\) 的增长常数之和控制。特别地，尖函数及其各阶导数都有界。

**定理 2**（Harish-Chandra 有限性）。给定开子群 \(U\)、各无穷位处极大紧子群的一个有限维表示与 \(\mathfrak z\) 的一个特征，在 \(U\) 下不变、\(K_\infty\) 型含于给定表示、\(\mathfrak z\) 按给定特征作用的光滑自守形式张成有限维空间。

**定理 3**（尖谱）。\(G(\mathbb A_F)\) 上每个光滑紧支函数在尖谱 \(L^2_{\mathrm{cusp}}\) 上作用为迹类算子；特别地，尖谱离散分解，各重数有限。

**定理 4**（约化理论）。存在 Siegel 集 \(\mathfrak S\)，使 \(G(\mathbb A_F)=G(F)\mathfrak S\)；在 \(\mathfrak S\) 上高度与商高度可比；\(\mathfrak S\) 的测度有限，所以 \([G]\) 的体积有限；光滑、中等增长的尖函数在 \(\mathfrak S\) 上速降。

### 主线所用的形式

主线不对一般的自守函数证明这些定理，而是把形式取为被尖核固定的有界函数（[[automorphic-forms-adelic]]），并给出显式的常数。设 \(e\) 是实位上的尖核：可积的极小卷积幂等元，多项式衰减，并被一个紧支连续函数再生。\(e\) 型的形式是被 \(e\) 的右卷积固定的有界自守函数；\(\lambda(g)\) 是 \(g\) 处移动后的格的第一极小（截到 \(1\)），高度取 \(1/\lambda(g)\)。设 \(N\neq0\) 是 \(E\) 的差分中的自然数，\(\kappa=\kappa(E,n,N)\ge1\) 是尖点常数，\(M\neq0\)，\(0<\delta\le1\)。

(a)（尖点）若 \(\lambda(g)<(\delta/(M\kappa^2))^n\)，则 \(g\) 处的短向量张成一个非零的有理迷向子空间 \(A\)，其稳定子群的幂幺根被它的有理点、\(1\) 附近半径 \(\delta\) 的实球与主水平 \(M\) 覆盖。

(b)（尖性）\(e\) 型的形式沿一切非零有理迷向子空间的幂幺根的常数项为零。这是 Harish-Chandra 关于离散序列 \(K\) 有限系数的常数项为零的定理的一个情形，证明是 Godement 的论证。

(c)（振荡界）设 \(F\) 是 \(e\) 型、主水平 \(M\) 的形式，\(\lambda(g)<(\delta/(M\kappa^2))^n\)。若对 \(1\) 附近 \(\delta\) 以内的实点 \(x\) 都有 \(\|F(gx)-F(g)\|\le C\)，则 \(\|F(g)\|\le C\)。

(d)（速降与有限维）\(e\) 型的形式比高度的任何幂衰减得快，在固定水平处一致；固定类型与水平的形式张成有限维空间。

这里没有微分方程，也不用迹类性；(d) 代替了定理 1 与定理 2。约化理论以 Mahler–Godement 紧性判别与 Siegel 集的形式出现，体积有限只对 CM 域上的酉群、用计数约化基的办法证明。

## 例子

\(\mathrm{SL}_2\) 上的速降。对 \(E=\mathbb Q(i)\)、\(F=\mathbb Q\) 与 \(J=\begin{pmatrix}0&1\\1&0\end{pmatrix}\)，\(\mathrm{SU}(J)\cong\mathrm{SL}_2\)，所以经典的模形式是这里的特殊情形。约化理论在这里就是：上半平面的每一点都与 Siegel 集 \(\{x+iy:|x|\le\tfrac12,\ y\ge\tfrac{\sqrt3}2\}\) 中的一点 \(\mathrm{SL}_2(\mathbb Z)\) 等价，在 Siegel 集上高度与 \(y\) 可比。

权 \(12\) 的尖形式 \(\Delta(z)=e^{2\pi iz}\prod_n(1-e^{2\pi inz})^{24}\) 给出 \(\mathrm{SL}_2(\mathbb R)\) 上的函数，其绝对值为 \(y^6|\Delta(z)|\)。它在 Siegel 集上速降；例如乘以 \(y^6\) 之后，
\[
y^{12}|\Delta(iy)|\approx1.79\times10^{-3},\ 1.43\times10^{-2},\ 2.04\times10^{-4},\ 1.02\times10^{-11}\qquad(y=1,2,4,8),
\]
先增后减，因为 \(|\Delta(iy)|=e^{-2\pi y}(1+O(e^{-2\pi y}))\)，对每个 \(N\)，\(y^N|\Delta(iy)|\to0\)。Eisenstein 级数 \(E_4(iy)\to1\) 不是尖的：\(y^2|E_4(iy)|\) 像 \(y^2\) 一样增长，它只是中等增长，不速降。

## 在本问题中的作用

目标形式是 \(\mathrm U(Y_0)\) 上被目标参数的尖核固定的形式，所以它们是尖的、速降的，固定水平时构成有限维的内积空间（[[target-forms]]）。有限维用在 Poincaré 映射的定义中，它由 Riesz 表示给出（[[poincare-map]]）；辅助形式把一族目标形式补成基，深层水平处的消没也用到尖核（[[auxiliary-forms]]、[[deep-level-vanishing]]）。速降使形式与只是中等增长的 theta 核之积可积，所以主线中的 theta 提升、seesaw 展开与 Rallis 内积公式都对速降的形式陈述（[[global-theta-lift]]、[[periods-unfolding]]、[[rallis-sharp-data]]）。约化理论给出 \([G]\) 的体积有限与收敛范围的 Siegel–Weil 公式所需的 Siegel 集（[[lit-siegel-weil-convergent]]）。

## 出处

- Harish-Chandra 1968（自守形式的有限性，尖形式的速降）；Mœglin–Waldspurger 1995（谱分解与 Eisenstein 级数，第一章）；Gelfand–Graev–Piatetski-Shapiro 1969（尖谱的离散性）；Godement 1966（尖形式的谱分解）；Borel–Harish-Chandra 1962、Borel 1963、Borel 1969、Godement 1964（约化理论与 Siegel 集）；Borel 2007（Park City 讲义，§§7–8）；Miller–Schmid 2012（尖自守形式的速降）。
- Lean（提交 `72fead10`）：`Lib/Adelic/AutomorphicForms/Cuspidality.lean`（`New.Space.exists_cuspFrame`、`New.cuspConst`、`New.Space.IsForm.isCuspidal`、`New.Space.IsCuspidal.norm_le_of_firstMinimum_lt`、`New.Space.IsForm.mem_rapidFunctions`、`New.Space.finite_levelSpace`）；`Lib/Adelic/AutomorphicForms/UnipotentRadical.lean`（`New.Space.integral_unipotentRadical_eq_zero`）；`Lib/DiscreteSeries/CuspKernel.lean`（`New.DiscreteSeries.integral_idempotentKernel_mul_eq_zero`）；`Lib/Adelic/Reduction/FiniteVolume.lean`（`New.exists_isBoundedDualBasis`、`New.Space.isFiniteMeasure_quotMeasure`）；`Lib/SiegelWeil/Formula/WeilRange.lean`（`New.SiegelWeil.exists_siegel_set`）。
- Liu，*The Rhythm of Primes*，附录 B.14，定理 B.26，第 469 页；附录 B.12，第 468 页。
- \(\Delta(iy)\) 的数值：直接由乘积展开计算。
