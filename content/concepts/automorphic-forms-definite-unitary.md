## 内容

设 \(U=U(V)\) 是 CM 扩张 \(E/F\) 上的全定酉群（[[definite-unitary-groups]]），\(K_f\subset U(\mathbb A_{F,f})\) 是开紧子群，\((\tau,W_\tau)\) 是紧群 \(U(F\otimes\mathbb R)\) 的不可约有限维酉表示；\(U(F)\) 经对角嵌入作用在 \(W_\tau\) 上。权为 \(\tau\)、级为 \(K_f\) 的**自守形式**是满足
\[
\varphi(\gamma gk)=\tau(\gamma)\varphi(g)\qquad(\gamma\in U(F),\ k\in K_f)
\]
的函数 \(\varphi\colon U(\mathbb A_{F,f})\to W_\tau\)，记作 \(\varphi\in\mathcal A_\tau(K_f)\)。取类集的代表 \(g_1,\dots,g_c\)，\(\Gamma_i=U(F)\cap g_iK_fg_i^{-1}\)（有限群），内积是
\[
\langle\varphi,\varphi'\rangle=\sum_{i=1}^c\frac{\langle\varphi(g_i),\varphi'(g_i)\rangle_\tau}{|\Gamma_i|}.
\]

命题。(a) \(\varphi\mapsto(\varphi(g_i))_i\) 是同构 \(\mathcal A_\tau(K_f)\cong\bigoplus_iW_\tau^{\Gamma_i}\)。\(\tau\) 平凡且 \(K_f=K_L\) 时，\(\mathcal A_\tau(K_f)\) 就是 \(L\) 的亏格中有限个类上的函数（[[genus-and-class]]）。

(b) \(\Phi(g_\infty g_f)=\tau(g_\infty)^{-1}\varphi(g_f)\) 是 \(U(F)\backslash U(\mathbb A_F)/K_f\) 上的函数，并且
\[
\int_{U(F)\backslash U(\mathbb A_F)}\langle\Phi,\Phi'\rangle\,dg=\operatorname{vol}\bigl(U(F\otimes\mathbb R)\bigr)\operatorname{vol}(K_f)\,\langle\varphi,\varphi'\rangle .
\]
所以自守商上的积分是按 \(1/|\Gamma_i|\) 加权的有限和；\(\tau\) 平凡时总权 \(\sum1/|\Gamma_i|\) 是质量（[[siegel-mass-formula]]）。

(c)（邻格与 Hecke 算子）设 \(\mathfrak p\) 是 \(F\) 的素理想，在 \(E\) 中分裂为 \(\mathfrak P\bar{\mathfrak P}\)。\(\tau\) 平凡、\(K_f=K_L\)、\(L\) 幺模时，令
\[
(T_{\mathfrak P}\varphi)(M)=\sum_{M'}\varphi(M'),
\]
和取遍 \(M\) 的 **\(\mathfrak P\) 邻格** \(M'\)：\(M'\) 与 \(M\) 在 \(\mathfrak p\) 以外的位处相同，\(M/(M\cap M')\cong\mathcal O_E/\bar{\mathfrak P}\)，\(M'/(M\cap M')\cong\mathcal O_E/\mathfrak P\)。幺模格 \(M\) 的 \(\mathfrak P\) 邻格恰有 \((N\mathfrak P^n-1)/(N\mathfrak P-1)\) 个，都与 \(M\) 同亏格。\(T_{\mathfrak P}\) 是双陪集 \(K\operatorname{diag}(\varpi,1,\dots,1)K\) 给出的 Hecke 算子，诸 \(T_{\mathfrak P}\) 两两交换，\(T_{\bar{\mathfrak P}}\) 是 \(T_{\mathfrak P}\) 关于上面内积的伴随。

## 证明

(a)：类集 \(U(\mathbb A_{F,f})=\bigsqcup_iU(F)g_iK_f\) 是有限的，\(\varphi\) 由 \(\varphi(g_i)\) 决定；\(\gamma\in\Gamma_i\) 给出 \(\varphi(g_i)=\varphi(\gamma g_i\cdot g_i^{-1}\gamma^{-1}g_i)=\tau(\gamma)\varphi(g_i)\)，反之每组 \(\Gamma_i\) 不变向量都给出一个 \(\varphi\)。(b)：\(\Phi(\gamma g)=\tau(\gamma)^{-1}\tau(\gamma)\Phi(g)\)，所以 \(\Phi\) 左 \(U(F)\) 不变；\(\tau\) 是酉的，\(\langle\Phi,\Phi'\rangle\) 在 \(U(F\otimes\mathbb R)\) 的右平移下不变，积分按 [[definite-unitary-groups]] 中 (c) 的分解逐块计算。(c)：在分裂位处 \(U(F_{\mathfrak p})\cong\mathrm{GL}_n(F_{\mathfrak p})\)，幺模的 \(M\) 由 \(M_{\mathfrak P}\) 决定，\(M_{\bar{\mathfrak P}}\) 是它的对偶。邻格 \(M'\) 满足 \(M_{\mathfrak P}\subset M'_{\mathfrak P}\subset\mathfrak P^{-1}M_{\mathfrak P}\)，指数为 \(N\mathfrak P\)，对应 \(\mathfrak P^{-1}M_{\mathfrak P}/M_{\mathfrak P}\cong(\mathcal O_E/\mathfrak P)^n\) 中的直线；\(M'_{\bar{\mathfrak P}}\) 由对偶决定。交换性是 Hecke 代数的交换性（Satake），伴随由 \(\mathfrak P\) 邻格关系的对称性得到。∎

## 例子

\(E=\mathbb Q(\sqrt{-23})\)，\(F=\mathbb Q\)，\(V=E\)，\(h=x\bar y\)，\(L=\mathcal O_E\)。亏格中的格是满足 \(\mathfrak a\bar{\mathfrak a}=\mathcal O_E\) 的分式理想 \(\mathfrak a=\mathfrak b/\bar{\mathfrak b}\)；它与 \(\mathcal O_E\) 同类当且仅当它是主理想，而 \(\mathfrak b/\bar{\mathfrak b}\) 与 \(\mathfrak b^2\) 同类。\(\mathrm{Cl}(E)\cong\mathbb Z/3\) 由 \(\mathfrak p=(2,\alpha)\) 生成（[[quadratic-fields]]），所以恰有三个类 \(L_j=(\mathfrak p/\bar{\mathfrak p})^j\)，\(j\in\mathbb Z/3\)，每个的自同构群是 \(\{\pm1\}\)，质量为 \(\tfrac32\)。权平凡的自守形式是 \(\mathbb C^3\)，内积 \(\langle\varphi,\varphi'\rangle=\tfrac12\sum_j\varphi(L_j)\overline{\varphi'(L_j)}\)。\(n=1\)、\(N\mathfrak p=2\) 时每个格只有一个 \(\mathfrak p\) 邻格，由上面的局部描述它是 \(\mathfrak p^{-1}\bar{\mathfrak p}M\)，所以 \((T_{\mathfrak p}\varphi)(L_j)=\varphi(L_{j-1})\)。本征形式是 \(\varphi_k(L_j)=\omega^{jk}\)，\(\omega=e^{2\pi i/3}\)，本征值 \(\omega^{-k}\)；它们两两正交，\(\langle\varphi_k,\varphi_k\rangle=\tfrac32\)。常函数的本征值 \(1\) 是邻格的个数。\(\varphi_1,\varphi_2\) 是类群的非平凡特征，也就是 \(E\) 的 Hecke 特征（[[hecke-characters]]）：秩 \(1\) 的定酉群上的自守形式就是这样的特征。

权不平凡的例子：\(E=\mathbb Q(\zeta_{12})\)，\(F=\mathbb Q(\sqrt3)\)，\(V=E^2\)。\(I_2\) 的亏格只有一类，\(\Gamma\) 是 \(288\) 阶单项群（[[siegel-mass-formula]]）。在第一个实位上取 \(\tau=\operatorname{Sym}^k\mathbb C^2\)，在第二个上取平凡表示。\(\mathcal A_\tau\cong(\operatorname{Sym}^k\mathbb C^2)^\Gamma\) 是被 \(x\mapsto\zeta x\)、\(y\mapsto\zeta'y\)（\(\zeta,\zeta'\) 是 \(12\) 次单位根）与 \(x\leftrightarrow y\) 固定的 \(k\) 次齐次多项式：\(k=12\) 时由 \(x^{12}+y^{12}\) 张成，\(k=24\) 时由 \(x^{24}+y^{24}\) 与 \(x^{12}y^{12}\) 张成，\(12\nmid k\) 时为零。

## 在本问题中的作用

主线的源形式是 \(U(X_0)\) 上的代数模形式，在 a-位处权为 \((a,0,\dots,0)\)、在其余无穷位处平凡，层由选定位处的主同余条件与 \(\pi_N\) 处最后一行的条件给出（[[source-forms]]）；定空间 \(X_j\)、\(V_j\)、\(Y_m\) 上的形式都是这里的有限维向量空间。由 (b)，定空间之间的 theta 提升是类和：第 \(j\) 步把 \(\varphi\) 送到 \(g'\mapsto\sum_g\mathrm{jet}\bigl(\omega(g,g')\Phi\bigr)\varphi(g)\)，和取遍层的双陪集，\(\mathrm{jet}\) 把一个数据送到两个 Weyl 模之间的线性映射，它的矩阵元是 theta 函数的 Taylor 系数与 Schur 多项式的配对（[[definite-theta-kernels]]、[[composite-lift]]）。主线证明，以联合调和多项式为实数据的解析 theta 提升，等于一个常数（可能为零）除以层的指标再乘以这个代数提升，所以这些类和就是 theta 提升。(c) 中的邻格算子是分裂位处 Hecke 算子的最简单的一个；主线用到源形式上一个标度 Hecke 算子的初等因子（[[scaled-hecke-operator]]），Hecke 多项式穿过 theta 提升的规律（[[hecke-operators]]），以及 Galois 一侧给定酉群上代数模形式的 Hecke 本征系附上的 Galois 表示（[[galois-reps-automorphic]]）。

## 出处

- Gross 1999（定号群上的代数模形式：类集上的函数、内积、Hecke 算子）；Kneser 1957（邻格方法）；Shimura 1964。
- Lean（提交 `72fead10`）：`Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean`（`New.AlgForm`：定酉群上的代数模形式）；`Lib/Weil/CompactLift/ThetaKernelDefs.lean`（`New.Kernel`、`New.Kernel.lift`、`New.thetaKernel`：类和形式的提升与 jet 的核）；`Lib/Weil/CompactLift/DefiniteThetaLift.lean`（`New.exists_lift_ofAlgForm_eq_smul`、`New.isThetaLift_thetaKernel`）；`New/UpperBound/Objects/LiftChains.lean`（`New.chain`）。
- Liu，*The Rhythm of Primes*，附录 B.14，第 469 页；§16.1，命题 16.1，第 90 页；§17，第 98 页。
