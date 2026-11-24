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

这条路线的链由形如上面有限和的映射复合而成（[[column-chain]]、[[iterated-theta-lifts]]）：第 \(j\) 步把 \(U(X_j)\) 上的形式 \(\varphi\) 送到
\[
(K\varphi)(L')=\sum_i\frac1{|\operatorname{Stab}(L_i)|}\,\rho\cdot\bigl(P_{\varphi(L_i)}(\partial)\,\Theta_{L_i,L'}\bigr)(0),
\]
\(\rho\) 是标量，\(P_{\varphi(L_i)}\) 是矩阵变量的多项式，核 \(\Theta_{L,L'}\) 是用复乘椭圆曲线的规范化 \(\sigma\) 函数构造的、关于格对 \((L,L')\) 拟周期的显式 theta 函数（[[elliptic-curves]]）。代码写出的是三条联系：链的抽象映射就是这个核的导数算子（按构造成立）；可除性一侧的周期等于记录一侧的列配对（由构造中的一条引理提供，引理的证明尚未读过）；存放的配对 \(B_u\) 在相差等距与非零常数的意义下等于与一个 Poincaré 级数的内积（由一条在代码中是定理、证明未读的 theta 积分恒等式推出，[[bessel-identity]]）。没有一条陈述说核 \(\Theta_{L,L'}\) 或这个配对就是某个 Weil 表示的 theta 核 {{status:code-review}}。所以“链的每一步是整体 theta 提升”是一个条件陈述：若 \(\Theta_{L,L'}\) 等于对偶对 \((U(X_j),U(X_{j+1}))\) 的 Weil 表示在 Fock 模型中的 theta 核，则上面的矩阵就是 theta 提升，Howe 对偶、Siegel–Weil 公式与 Rallis 内积公式都可以用来描述它的像。代码另有一个用公理刻画、并证明存在的 Weil 表示，带有 theta 核与 theta 积分，它出现在记录一侧（[[separation-of-functionals]]）。

## 出处

- Weil 1964；Weil 1965（theta 积分的收敛判据）；Rallis 1984；Kudla 1996（整体 theta 提升的定义与约定）；Gross 1999（定号群上的形式是有限集上的函数）。
- paper-rubinstein-zeta §I.7（定号酉群之间的提升是按 \(1/|\operatorname{Aut}L_i|\) 加权的有限和，矩阵元是格对 theta 级数在原点的导数）、Part II §6.1–§6.2（\(\mathbb Z[i]\) 的例子 (II.29) 与复合 (II.31)）；paper-adriazola-route §4.5（核是复乘曲线幂上的 theta 函数）；paper-jaswal-zenodo §4（核写成 theta 函数的导数，而不是来自 Weil 表示）、§4.2（比较数据把指标集对上格类、把稳定子对上保级稳定子）。
- alpoge-lean-archive：`src/Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean`（`TiedLift` 中的有限和公式，`UnfIsAll`、`KerEntTied.UnfAll`）；`src/Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean`（`DcPtG`）；`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`BesselId`）；`src/Formalism/LocalToGlobal/IndefiniteReal/LocalNewformFunction.lean`（`IsWeilDatumO`、`thetaKO`）。
