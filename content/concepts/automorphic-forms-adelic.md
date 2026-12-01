## 定义

设 \(F\) 是数域，\(\mathbb A=\mathbb A_F\) 是它的 adele 环（[[adeles-ideles]]），\(G\) 是 \(F\) 上的约化群，例如 \(\mathrm{GL}_n\)，或 CM 扩张 \(E/F\) 上 Hermite 空间 \(V\) 的酉群 \(U(V)\)（[[hermitian-spaces]]）。\(G(\mathbb A)=G(F_\infty)\times G(\mathbb A_f)\)，其中 \(F_\infty=F\otimes\mathbb R\)，\(G(\mathbb A_f)\) 是 \(G(F_v)\) 关于几乎所有 \(v\) 处的 \(G(\mathcal O_v)\) 的限制直积。对角嵌入下 \(G(F)\) 是 \(G(\mathbb A)\) 的离散子群，商 \([G]=G(F)\backslash G(\mathbb A)\) 称为**自守商**。

定理（类数有限；Borel）。对 \(G(\mathbb A_f)\) 的每个开紧子群 \(K_f\)，双陪集 \(G(F)\backslash G(\mathbb A_f)/K_f\) 是有限集。若 \(G(F_\infty)\) 紧，则 \([G]\) 紧；一般地 \([G]\) 在去掉中心的分裂部分后体积有限。

当 \(G(F_\infty)\) 紧时（例如 \(V\) 全定号，[[definite-unitary-groups]]），取代表元 \(g_1,\dots,g_h\)，则 \([G]/K_f=\bigsqcup_i\Gamma_i\backslash G(F_\infty)\)，其中 \(\Gamma_i=G(F)\cap g_iK_fg_i^{-1}\) 是离散群与紧群之交，因而有限。

定义（自守形式）。函数 \(\varphi\colon[G]\to\mathbb C\) 称为**自守形式**（automorphic form），如果：(i) 它在某个开紧子群 \(K_f\) 的右平移下不变，并且在 \(G(F_\infty)\) 方向光滑；(ii) 它是 \(K_\infty\) 有限的，即 \(\varphi\) 在极大紧子群 \(K_\infty\subset G(F_\infty)\) 的右平移下张成有限维空间；(iii) 它是 \(\mathfrak z\) 有限的，即被 \(\mathfrak g=\operatorname{Lie}G(F_\infty)\) 的泛包络代数的中心 \(\mathfrak z\) 中一个余维有限的理想零化；(iv) 它有中等增长。若对每个真的 \(F\) 抛物子群 \(P=MN\)，常数项 \(\int_{N(F)\backslash N(\mathbb A)}\varphi(ng)\,dn\) 都为 \(0\)，称 \(\varphi\) 为**尖形式**。

定理（尖谱的离散性）。固定中心特征 \(\omega\)。尖形式是速降的；它们在 \(L^2\) 中的闭包 \(L^2_{\mathrm{cusp}}(G,\omega)\) 分解为 \(G(\mathbb A)\) 的不可约酉表示的 Hilbert 直和，每个重数有限。

出现在其中的不可约表示 \(\pi\) 称为**尖自守表示**（cuspidal automorphic representation）。由 Flath 定理，\(\pi\cong\bigotimes'_v\pi_v\) 是局部不可约表示的限制张量积，几乎所有 \(\pi_v\) 是不分歧的。一般的**自守表示**是自守形式空间作为 \((\mathfrak g,K_\infty)\times G(\mathbb A_f)\) 模的不可约子商。若 \(G\) 在 \(F\) 上没有真抛物子群（例如全定号酉群，它是各向异性的），常数项条件是空的，每个自守形式都是尖形式；当 \(G(F_\infty)\) 紧时，固定水平 \(K_f\) 与 \(G(F_\infty)\) 的一个不可约表示作为权，自守形式空间是有限维的（[[automorphic-forms-definite-unitary]]）。

## 例子

\(\mathrm{GL}_1\)。对虚二次域 \(K\)，\(K^\times\backslash\mathbb A_{K,f}^\times/\widehat{\mathcal O}_K^\times\) 就是理想类群，上面的有限性就是类数有限（[[adeles-ideles]]）；\(\mathrm{GL}_1\) 的自守表示就是 Hecke 特征（[[hecke-characters]]）。

\(\mathrm{GL}_2\) 与模形式。由强逼近，\(\mathrm{GL}_2(\mathbb Q)\backslash\mathrm{GL}_2(\mathbb A)/K_0(N)\cong\Gamma_0(N)\backslash\mathrm{GL}_2^+(\mathbb R)\)，其中 \(K_0(N)\subset\mathrm{GL}_2(\widehat{\mathbb Z})\) 由下左角被 \(N\) 整除的矩阵组成。对 \(f\in S_k(\Gamma_0(N))\)，令 \(\varphi_f(\gamma g_\infty\kappa)=\det(g_\infty)^{k/2}(ci+d)^{-k}f(g_\infty i)\)（\(g_\infty=\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)\)），这是 \(\mathrm{GL}_2(\mathbb A)\) 上的尖形式（[[modular-forms]]）。取 \(f=\Delta\)，\(N=1\)，\(k=12\)：生成的尖自守表示 \(\pi_\Delta\) 在每个素数 \(p\) 处是不分歧主序列，Satake 参数 \(\alpha_p,\beta_p\) 满足 \(\alpha_p+\beta_p=\tau(p)p^{-11/2}\)、\(\alpha_p\beta_p=1\)。\(p=2\) 时 \(\tau(2)p^{-11/2}=-24/2^{11/2}\approx-0.53033\)，所以 \(\alpha_2=e^{i\phi}\)，\(\phi\approx105.38^\circ\)；\(p=3\) 时 \(252/3^{11/2}\approx0.59873\)，\(\phi\approx72.58^\circ\)。参数落在单位圆上，就是 Ramanujan 猜想（Deligne 的定理）。

定号的情形。若 \(G(F_\infty)\) 紧，常值函数是自守形式，生成平凡表示；在水平 \(K_f\) 与平凡权下，自守形式就是有限集 \(G(F)\backslash G(\mathbb A_f)/K_f\) 上的函数。

## 在本问题中的作用

自守表示的 \(L\) 函数推广了 \(\zeta\) 与 Dirichlet \(L\) 函数，对它们的广义黎曼猜想是本问题最一般的形式（[[extended-riemann-hypothesis]]）。

主线中的自守形式都在 CM 域 \(E\) 上 Hermite 空间的酉群上，用的是上面定义的一个变体。取实位上的一个尖核 \(e\)：各无穷位处离散序列系数的幂等元之积，它可积、多项式衰减，是极小的卷积幂等元（[[discrete-series]]）。\(e\) 型的形式是 \([G]\) 上有界、连续、有水平、并被 \(e\) 的右卷积固定的函数：不要求 \(K_\infty\) 有限与 \(\mathfrak z\) 有限，中等增长换成了有界。对这种形式，主线证明了上面两条定理中它需要的部分：尖性、速降，以及固定水平时形式空间有限维（[[lit-rapid-decay-cusp-forms]]）。定号空间 \(X_j\)、\(V_j\) 上的形式是代数模形式，即有限个双陪集上取值于 Weyl 模的函数（[[source-forms]]、[[automorphic-forms-definite-unitary]]）；不定号空间 \(Y_0\) 上的目标形式是目标参数的离散序列给出的 \(e\) 型形式（[[target-forms]]），沿 Bessel 子群的 Poincaré 级数逐项投影后就是这样的形式（[[poincare-map]]、[[unfolding-second-moment]]）。Galois 一侧用到的是定号酉群上 Hecke 特征形式的 Galois 表示（[[galois-reps-definite-unitary]]）。

## 出处

- Borel–Jacquet 1979（自守形式的定义与尖形式）；Borel 1963（类数有限）；Borel–Harish-Chandra 1962（算术商的体积有限）；Gelfand–Graev–Piatetski-Shapiro 1969（尖谱的离散分解）；Flath 1979（限制张量积）。
- Bump 1997（模形式与 \(\mathrm{GL}_2(\mathbb A)\) 上的自守形式、强逼近）；Gelbart 1975；Gross 1999（在无穷处紧的群上的自守形式是有限集上的函数）；Deligne 1974（Ramanujan 猜想）。
- Lean（提交 `72fead10`）：`Lib/Adelic/AutomorphicForms/Basic.lean`（`New.Space.IsAutomorphic`、`New.Space.IsForm`：\(e\) 型的形式，`New.Space.petersson`）；`Lib/Adelic/AutomorphicForms/RealConvolution.lean`（`New.IsCuspKernel`、`New.isCuspKernel_typeKernel`、`New.Space.exists_form_eq_tsum`）；`Lib/Adelic/AutomorphicForms/Cuspidality.lean`（`New.Space.IsForm.isCuspidal`、`New.Space.IsForm.mem_rapidFunctions`、`New.Space.finite_levelSpace`）；`Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean`（`New.AlgForm`：权为 \((\kappa,e)\) 的代数模形式）；`New/UpperBound/Objects/Rows.lean`（`New.Data.goodForms`、`New.Data.isCuspKernel_typeKernel_paramW`）。
- Liu，*The Rhythm of Primes*，附录 B.12，第 468 页；附录 B.14，定理 B.26，第 469 页；§16.5，第 97 页。
- 数值：Satake 参数的角度由 \(\tau(2)=-24\)、\(\tau(3)=252\) 计算。
