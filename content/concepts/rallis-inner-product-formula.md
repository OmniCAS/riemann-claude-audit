## 陈述

### 倍化方法

设 \(E/F\) 是 CM 扩张，\(X\) 是 \(n\) 维 Hermite 空间，\(G=U(X)\)。令 \(X^\square=X\oplus(-X)\)，它是 \(2n\) 维的，对角子空间 \(X^\Delta\) 是极大迷向子空间，所以 \(U(X^\square)\) 拟分裂（无穷处为 \(U(n,n)\)），并且 \(G\times G\subset U(X^\square)\)。取 \(X^\Delta\) 的稳定子为 Siegel 抛物子群，\(\Phi(\cdot,s)\in I(s,\chi)\) 为截面（[[siegel-eisenstein-series]]）。对 \(G\) 的尖自守表示 \(\pi\) 中的 \(f_1,f_2\)，**倍化积分**是
\[
Z(s,f_1,f_2,\Phi)=\int_{[G\times G]}E\bigl((g_1,g_2),s,\Phi\bigr)\,f_1(g_1)\,\overline{f_2(g_2)}\,\chi^{-1}(\det g_2)\,dg_1\,dg_2 .
\]

定理（Piatetski-Shapiro–Rallis）。展开 Eisenstein 级数，只有开轨道有贡献：
\[
Z(s,f_1,f_2,\Phi)=\int_{G(\mathbb A)}\Phi\bigl(\delta\,(g,1),s\bigr)\,\langle\pi(g)f_1,f_2\rangle\,dg ,
\]
\(\delta\) 是开轨道的代表元。对可分解的数据它是局部积分 \(Z_v(s)=\int_{G(F_v)}\Phi_v(\delta(g,1),s)\langle\pi_v(g)v_1,v_2\rangle\,dg\) 之积；在一切不分歧的位 \(v\) 处取球的数据，\(Z_v(s)=L_v(s+\tfrac12,\pi_v\times\chi_v)/d_v(s)\)，\(d_v\) 是 Eisenstein 级数的规范化因子，一个 Hecke \(L\) 因子之积。于是
\[
Z(s,f_1,f_2,\Phi)=\frac{L^S(s+\tfrac12,\pi\times\chi)}{d^S(s)}\prod_{v\in S}Z_v(s),
\]
这是 \(\pi\) 的标准 \(L\) 函数（即 \(\pi\) 到 \(\mathrm{GL}_n(\mathbb A_E)\) 的基变换的 \(L\) 函数，用 \(\chi\) 扭）的积分表示（[[base-change-unitary-gl]]）。

### Rallis 内积公式

设 \(W\) 是 \(m\) 维斜 Hermite 空间，考虑 \(G\) 上的形式到 \(U(W)\) 的 theta 提升（[[global-theta-lift]]）。把 \(\langle\theta_{\phi_1}(f_1),\theta_{\phi_2}(f_2)\rangle\) 展开，对 \([U(W)]\) 的积分是 seesaw 另一边的对偶对 \((U(W),U(X^\square))\) 的 theta 积分（[[reductive-dual-pairs]]），由 Siegel–Weil 公式它是 \(s_0=\tfrac{m-n}2\) 处的 Siegel Eisenstein 级数（[[siegel-weil-formula]]）；剩下的就是倍化积分。

定理（Rallis 内积公式，收敛范围）。在 Siegel–Weil 公式适用的范围内，
\[
\bigl\langle\theta_{\phi_1}(f_1),\theta_{\phi_2}(f_2)\bigr\rangle=\frac1\kappa\cdot\frac{L^S(s_0+\tfrac12,\pi\times\chi)}{d^S(s_0)}\prod_{v\in S}Z_v\bigl(s_0,\Phi_{\phi_1\otimes\bar\phi_2,v},f_{1,v},f_{2,v}\bigr),\qquad s_0=\tfrac{m-n}2 .
\]

因此 \(\theta(\pi)\ne0\) 当且仅当某个 \(L\) 值不为零（极点要单独处理），并且各局部 \(Z_v(s_0)\) 对适当的数据非零，而后者等价于局部 theta 提升非零（[[local-theta-correspondence]]）。若 \(m\ge2n\)，则 \(s_0+\tfrac12\ge\tfrac{n+1}2\ge1\)，\(L\) 值落在 Euler 乘积收敛或 \(\operatorname{Re}s=1\) 的不为零区内。在稳定范围中（\(W\) 在每个有限位处的 Witt 指数至少为 \(n\)；\(W\) 分裂时这就是 \(m\ge2n\)），整体提升非零于是归结为局部提升非零（Li 的定理）。对两边都定号的对偶对，有限位处的稳定性要求 \(m\ge2n+2\)，无穷位处是紧对偶对，另有权条件（[[theta-towers-stable-range]]）。边界与收敛范围之外有正则化的形式。

## 例子

紧群的局部积分。若 \(G(F_v)\) 紧，局部积分归结为矩阵系数的积分，Schur 正交关系给出 \(\int_{G(F_v)}|\langle\pi_v(g)u,u\rangle|^2dg=\|u\|^4/\dim\pi_v\)：紧群的“形式维数”就是维数。例如 \(U(2)\) 的标准表示与 \(u=e_1\)：\(\langle ge_1,e_1\rangle=g_{11}\)，Haar 随机的 \(g\) 的第一列在 \(\mathbb C^2\) 的单位球面上均匀分布，\(|g_{11}|^2\) 在 \([0,1]\) 上均匀，平均值是 \(\tfrac12=1/\dim\)。

最小的情形 \(n=1\)、\(m=2=2n\)。\(G=U(1)\)，\(\pi\) 是一个特征 \(\mu\)，它的基变换是 \(\mu(z/\bar z)\)；\(s_0=\tfrac12\)，内积公式中的 \(L\) 值是 Hecke \(L\) 函数在 \(s=1\) 处的值 \(L^S(1,\tilde\mu\chi)\)。它不为零正是 \(L\) 函数在 \(\operatorname{Re}s=1\) 上不为零的经典定理（[[l-nonvanishing-re-one]]）。

## 在本问题中的作用

倍化方法是得到典型群标准 \(L\) 函数的解析延拓与函数方程的主要方法之一；Rallis 内积公式把 theta 提升的非零性与 \(L\) 值联系起来。

主线在 Weil 的收敛范围（源空间秩的两倍小于目标空间的秩）内、对速降的形式使用内积公式，并且不把非分歧位处的局部积分算成 \(L\) 因子，而是留作一个按陪集求和的级数：对在一个水平 \(J\) 处“锐”的有限数据，\(\langle\Theta y',\Theta y\rangle\) 等于一个只依赖空间与实数据的常数 \(A\neq0\) 乘以数据的质量 \(c\)，再乘以 \(\sum_\gamma\mathrm{mc}(\gamma)\langle y',R(\gamma)y\rangle\)，\(\mathrm{mc}(\gamma)\) 是 \(\gamma\) 改变真空矩阵系数的因子（[[rallis-sharp-data]]）。由此得到三件事。其一，单次提升 \(W_j\to V_j\) 对每个扭都是单射，它的 Gram 形式是一个不依赖扭的非零常数，乘以水平与扭的导子处的一个计数，再乘以 Hecke 算子之和；这是定理 C 中一次提升的范数，也进入链的范数与比较算子（[[adjoint-theta-lift]]、[[single-lift]]、[[triangle-of-lifts]]、[[three-exchanges]]）。其二，秩一时陪集和就是部分 Hecke \(L\) 值：\(\mathrm U(1)\) 的特征提升到定号的 \(\mathrm U(2k)\)（\(k\ge2\)）后，范数平方是一个显式常数乘以 \(L^D(k,\nu^{-1})\) 再除以一个部分 Euler 积（[[character-lift-hecke-l]]）。其三，在 Galois 一侧，定号 \(\mathrm U(n)\) 到 \(\mathrm U(n+s)\)（\(s>n\)）的 theta 提升非零（[[theta-lift-nonvanishing]]）。交换恒等式中去掉一个双曲平面时常数怎样变化，另由塔性质计算，步进因子是部分 Hecke \(L\) 值（[[exchange-identity]]）。

## 出处

- Piatetski-Shapiro–Rallis 1987（倍化方法）；Rallis 1984、1987（内积公式）；Li 1990（稳定范围内的局部 theta 提升）；Li 1992（酉群的倍化方法与稳定范围的非零性）；Harris–Kudla–Sweet 1996；Kudla–Rallis 1994；Lapid–Rallis 2005（倍化的局部因子）；Gan–Qiu–Takeda 2014、Yamana 2014（一般情形的正则化内积公式）；Yang 1997、Harris–Li–Skinner 2005（Hecke \(L\) 值作为 theta 提升的范数）。
- Lean（提交 `72fead10`）：`Lib/SiegelWeil/RallisInner/Doubling.lean`（`New.SiegelWeil.integral_conj_theta_mul_theta`：倍化恒等式；`New.SiegelWeil.inner_product_formula`）；`Lib/SiegelWeil/RallisInner/SharpData.lean`（`New.SiegelWeil.IsSharp.petersson_lift_eq_integral`、`New.SiegelWeil.exists_petersson_formLift_eq_rallisSeries`、`New.vacuumSum_eq_L_div_eulerProd`）；`New/Determinant/Norms/AdjointThetaLift.lean`（`New.Data.singleLift_injective`、`New.Data.exists_hasSum_rallisTerm_inner_singleLift`）；`New/OneLift/HeckeValues/CharacterLiftNorm.lean`（`New.LValueData.inner_thetaLift_constForm_self`）。
- Liu，*The Rhythm of Primes*，附录 B.21，定理 B.34，第 479 页；§30，第 255–259 页；§35.3，第 342 页。
