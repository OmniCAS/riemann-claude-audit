## 定义

设 \(E/F\) 是 CM 扩张，\((G,G')=(U(V),U(W))\) 是整体的酉对偶对，取定 \(\psi\) 与分裂特征，\(\omega\) 是 \(G(\mathbb A)\times G'(\mathbb A)\) 在 \(\mathcal S(\mathbb X(\mathbb A))\) 上的 Weil 表示，\(\mathbb X\) 是辛空间 \(\operatorname{Res}_{E/F}(V\otimes_EW)\) 的一个 \(F\) 上的 Lagrange 子空间（[[reductive-dual-pairs]]、[[weil-representation]]）。对 \(\phi\in\mathcal S(\mathbb X(\mathbb A))\)，**theta 核**是
\[
\theta_\phi(g,h)=\sum_{x\in\mathbb X(F)}\bigl(\omega(g,h)\phi\bigr)(x),
\]
它是 \([G]\times[G']\) 上中等增长的函数。对 \(G\) 上的尖形式 \(f\)（[[automorphic-forms-adelic]]），**整体 theta 提升**是
\[
\theta_\phi(f)(h)=\int_{[G]}\theta_\phi(g,h)\,\overline{f(g)}\,dg ,
\]
它是 \(G'\) 上的自守形式。对尖自守表示 \(\pi\)，\(\Theta(\pi)\) 是所有 \(\theta_\phi(f)\)（\(f\in\pi\)，\(\phi\) 任意）张成的空间。不同文献对 \(f\) 取不取共轭、用 \(\pi\) 还是它的逆步表示、测度怎样规范化各有约定。

收敛。\(f\) 是尖形式时积分总是绝对收敛的，因为 \(f\) 速降而 \(\theta_\phi\) 中等增长。对 theta 核本身的积分 \(\int_{[G]}\theta_\phi(g,h)\,dg\)，Weil 证明：若 \(V\) 各向异性，或 \(\dim V\) 减去 \(V\) 的 Witt 指数超过一个只依赖 \(W\) 的界（正交–辛情形，\(W\) 为 \(2n\) 维时界是 \(n+1\)），则它对一切 \(\phi\) 绝对收敛。若 \(G(F_\infty)\) 紧，\([G]\) 紧，没有任何收敛问题。

定号的情形。设 \(V\) 全定号，\(\phi=\phi_\infty\otimes\phi_f\)，\(\phi_f\) 在开紧子群 \(K_f\) 下不变，例如一个格的特征函数。写 \([G]/K_f=\bigsqcup_i\Gamma_i\backslash G(F_\infty)\)，代表元 \(g_i\) 对应亏格中的格类 \(L_i\)，\(\Gamma_i\) 是 \(L_i\) 的（有限）自同构群（[[genus-and-class]]、[[definite-unitary-groups]]）。积分变成有限和
\[
\theta_\phi(f)(h)=\operatorname{vol}(K_f)\sum_i\frac1{|\Gamma_i|}\int_{G(F_\infty)}\theta_\phi(g_\infty g_i,h)\,\overline{f(g_\infty g_i)}\,dg_\infty ,
\]
权 \(1/|\Gamma_i|\) 正是 Siegel 质量公式中的权（[[siegel-mass-formula]]）。若 \(W\) 也是定号的，在无穷位取 Fock 模型，\(f\) 在 \(L_i\) 处的值是一个多项式向量 \(P_i\)，那么对紧群 \(G(F_\infty)\) 的积分只是到对应类型的投影；由 Fock 模型中 theta 分布的公式，提升在 \(L'\) 处的值是
\[
\sum_i\frac{c}{|\Gamma_i|}\,\bigl(P_i(\partial)\,\vartheta_{L_i,L'}\bigr)(0),
\]
\(\vartheta_{L_i,L'}\) 是格 \(\operatorname{Hom}(L_i,L')\) 的 theta 函数，\(c\) 是规范化常数。也就是说，定号酉群之间的 theta 提升是一个矩阵，矩阵元是格对的 theta 函数在原点的导数。

## 例子

取 \(E=\mathbb Q(i)\)，\(V=E\)，\(h(x,y)=x\bar y\)（秩 \(1\)、正定），\(W\) 是 \(2\) 维分裂斜 Hermite 空间，\(G'=U(1,1)\)。格 \(L=\mathbb Z[i]\) 的亏格只有一个类，\(\Gamma=\{\pm1,\pm i\}\)。常值函数 \(f=1\) 的提升（取 Gauss 函数与 \(\mathbf 1_{\hat L}\)，在 \(\tau\) 处求值）是
\[
\frac14\sum_{x\in\mathbb Z[i]}q^{|x|^2}=\frac14+q+q^2+q^4+2q^5+\cdots ,
\]
\(q^5\) 的系数是 \(8/4=2\)，因为 \(|x|^2=5\) 有 \(8\) 个解 \((\pm1\pm2i,\pm2\pm i)\)。这是权 \(1\) 的模形式（[[theta-series]]），由 Siegel–Weil 公式它是 Eisenstein 级数（[[siegel-weil-formula]]）。

## 在本问题中的作用

主线的提升都是这样的整体 theta 提升，分两类。在定空间之间（复合提升 \(X_0\to\dots\to X_m\)），积分是上面的有限和，核是格对的 theta 函数在原点的导数；主线把这个代数的类和作为定义，并证明以联合调和多项式为实数据的解析 theta 提升等于一个常数（可能为零）除以层的指标再乘以它（[[definite-theta-kernels]]、[[composite-lift]]）。从不定空间出发（提升链 \(Y_0\to\dots\to Y_m\) 与单次提升 \(W_j\to V_j\)；最后从定号的 \(Y_{m-1}\) 与 \(W_m\) 出发的几步也这样写），提升是 \(h\mapsto\int_{[U(S)]}\theta(\omega(g,h)\phi)\,y(g)\,dg\)，数据在实位处是 Fock 向量、在有限位处是 Schwartz–Bruhat 函数，Weil 表示用 \(U(1)\) 的特征扭，其中之一是扭 \(\vartheta\)（[[lift-chain]]）。收敛来自两点：离散序列类型的形式在尖点处速降而 theta 核中等增长；对在分裂位处支撑在满秩映射上的数据，theta 核本身也速降。提升把一个类型的形式送到另一个类型的形式，靠的是两个类型之间的边，不经过 Howe 对偶（[[local-theta-correspondence]]）。

## 出处

- Weil 1964；Weil 1965（theta 积分的收敛判据）；Rallis 1984；Kudla 1996（整体 theta 提升的定义与约定）；Gross 1999（定号群上的形式是有限集上的函数）。
- Lean（提交 `72fead10`）：`Lib/Weil/DualPair/ThetaLiftConvergence.lean`（`New.Space.lift`：theta 提升；theta 核的增长与提升的收敛）；`Lib/Weil/DualPair/KernelDecay.lean`（支撑在满秩映射上的数据的 theta 核速降）；`Lib/Weil/Lift.lean`（`New.formLift`、`New.IsEdge.isArrow`）；`Lib/Weil/CompactLift/DefiniteThetaLift.lean`（`New.exists_lift_ofAlgForm_eq_smul`）；`New/UpperBound/Objects/RowChain.lean`（`New.Data.liftY`、`New.Data.lowerChain`）。
- Liu，*The Rhythm of Primes*，§16，命题 16.1，第 90 页；§16.4，命题 16.9，第 96 页；附录 B.12，第 468 页。
