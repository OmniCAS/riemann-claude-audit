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
这是 \(\pi\) 的标准 \(L\) 函数（即 \(\pi\) 到 \(\mathrm{GL}_n(\mathbb A_E)\) 的基变换的 \(L\) 函数，用 \(\chi\) 扭）的积分表示（[[regular-algebraic-representations]]）。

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

在证明路线里，它们出现在三处。第一，[Galois 侧](#/book/part-galois) 用到定号酉群之间稳定范围内 theta 提升的存在：从标准定号的 \(U(n)\) 到 \(U(d)\)（\(d\) 超过一个阈值），每个权满足条件的自守表示都有提升（[[theta-lift-nonvanishing]]）。经典上这正是由 Rallis 内积公式与倍化方法证明的那类陈述。在代码中它是那里构造 Galois 表示的一个输入，有一条定理给出它；这条定理的证明由一组工具组装而成，其中有定号空间的 Siegel–Weil 公式、倍化恒等式与 Siegel Eisenstein 级数的延拓，与经典的路径一致，但这些工具本身的证明还没有往下读 {{status:code-review}}。第二，倍化方法与内积公式作为文献定理出现，倍化方法的陈述中间有一个平凡的合取项（[[lit-doubling-method]]、[[lit-rallis-inner-product]]、[[trivial-conjuncts]]）。第三，记录一侧比较两个 theta 积分时，去掉一个双曲平面使常数乘上一个部分 Hecke \(L\) 值，这是 Rallis 型的步进关系，但没有找到文献（[[theta-integral-agreement]]）。若链的各步确是 theta 提升，Rallis 公式会给出它们的 Petersson 范数；路线并不这样做，它用 Fock 模型中的 Cauchy–Schwarz 不等式从上方估计提升的范数（[[period-map-height]]）。

## 出处

- Piatetski-Shapiro–Rallis 1987（倍化方法）；Rallis 1984、1987（内积公式）；Li 1990（稳定范围内的局部 theta 提升）；Li 1992（酉群的倍化方法与稳定范围的非零性）；Harris–Kudla–Sweet 1996；Kudla–Rallis 1994；Lapid–Rallis 2005（倍化的局部因子）；Gan–Qiu–Takeda 2014、Yamana 2014（一般情形的正则化内积公式）。
- alpoge-remark 第 4 页时间线第 12 条（seesaw 一步中的 “Rallis”）。
- paper-jaswal-zenodo §4.3（倍化方法；去掉双曲平面时常数乘上 \(L^{S_0}\) 的值，没有找到文献）、§5.3（稳定范围的提升作为 Galois 表示构造的输入）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean`（`TLiftK`）；`.../ThetaParseval/ThetaKernels/TLiftK.lean`（`UpperTheory.TP.K.tLiftK`）；`.../ThetaParseval/ThetaKernels/TPGHolds.lean`（`tools_holds_k` 的字段 `swFull`、`dbl` 等，`tLift_holds_k`）。
