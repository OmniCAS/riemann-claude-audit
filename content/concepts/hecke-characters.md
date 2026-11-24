## 定义

数域 \(K\) 的 **Hecke 特征**（Hecke character）是理想元类群上的连续同态 \(\chi\colon C_K=\mathbb A_K^\times/K^\times\to\mathbb C^\times\)（[[adeles-ideles]]）；取值在单位圆上时称为酉的。它分解为局部分量之积 \(\chi=\prod_v\chi_v\)，几乎所有有限位上 \(\chi_v\) 在 \(\mathcal O_v^\times\) 上平凡（不分歧）。\(\chi\) 的**导子**是 \(\mathfrak f=\prod\mathfrak p^{a_{\mathfrak p}}\)，\(a_{\mathfrak p}\) 是使 \(\chi_{\mathfrak p}\) 在 \(1+\mathfrak p^{a}\) 上平凡的最小 \(a\)。对 \(\mathfrak p\nmid\mathfrak f\)，令 \(\chi(\mathfrak p)=\chi_{\mathfrak p}(\varpi_{\mathfrak p})\)，并乘性地延拓到与 \(\mathfrak f\) 互素的理想上。有限阶的 Hecke 特征恰是某个射线类群的特征。

酉的 \(\chi\) 的 **Hecke \(L\) 函数**是
\[
L(s,\chi)=\prod_{\mathfrak p\nmid\mathfrak f}\bigl(1-\chi(\mathfrak p)N(\mathfrak p)^{-s}\bigr)^{-1},\qquad\operatorname{Re}s>1 .
\]
\(\chi=1\) 时它是 **Dedekind zeta 函数** \(\zeta_K(s)=\sum_{\mathfrak a}N(\mathfrak a)^{-s}\)。

定理（Hecke）。补上无穷位的 Gamma 因子与 \((|d_K|N\mathfrak f)^{s/2}\) 后，\(\Lambda(s,\chi)\) 延拓为 \(\mathbb C\) 上的亚纯函数，只在 \(\chi=|\cdot|^{it}\) 时有极点，并满足 \(\Lambda(s,\chi)=W(\chi)\Lambda(1-s,\bar\chi)\)，\(|W(\chi)|=1\)。

命题。(a) \(K=\mathbb Q\) 时，有限阶 Hecke 特征与本原 [[dirichlet-character|Dirichlet 特征]]一一对应，\(\chi(p)\) 就是 Dirichlet 特征在 \(p\) 处的值。(b) 对数域的二次扩张 \(E/F\)，类域论的二次特征 \(\eta_{E/F}\) 是 \(F\) 的 Hecke 特征（[[global-class-field-theory]]），并且 \(\zeta_E(s)=\zeta_F(s)L(s,\eta_{E/F})\)；对交换域 \(E/\mathbb Q\)，\(\zeta_E\) 是 \(\operatorname{Gal}(E/\mathbb Q)\) 的特征对应的 Dirichlet \(L\) 函数之积（[[cyclotomic-fields]]）。(c)（Siegel–Klingen）设 \(F\) 全实，\(\chi\) 是有限阶 Hecke 特征，\(k\ge1\)，并且在每个实位上 \(\chi_v(-1)=(-1)^k\)。则 \(L(1-k,\chi)\) 是 \(\mathbb Q(\chi)\) 中的非零数。

## 证明

定理的证明见出处：可以用 theta 函数的变换公式，也可以用理想元上的 Poisson 求和。(a)：由 \(C_{\mathbb Q}\cong\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\)，有限阶特征在 \(\mathbb R_{>0}\) 上平凡，经某个 \((\mathbb Z/N)^\times\) 分解。(b)：比较 \(\mathfrak p\) 处的 Euler 因子。\(\mathfrak p\) 在 \(E\) 中分裂时左边是 \((1-N\mathfrak p^{-s})^{-2}\)，惯性时是 \((1-N\mathfrak p^{-2s})^{-1}=(1-N\mathfrak p^{-s})^{-1}(1+N\mathfrak p^{-s})^{-1}\)，分歧时是 \((1-N\mathfrak p^{-s})^{-1}\)，分别对应 \(\eta(\mathfrak p)=1,-1,0\)。(c) 的证明见出处。∎

## 例子

\(E=\mathbb Q(\zeta_{12})=\mathbb Q(\sqrt{-1},\sqrt{-3})\)，\(F=\mathbb Q(\sqrt3)\)，\(\eta=\eta_{E/F}\)。由 (b)，
\[
\zeta_E=\zeta\,L(s,\chi_{-4})L(s,\chi_{-3})L(s,\chi_{12}),\qquad\zeta_F=\zeta\,L(s,\chi_{12}),\qquad L_F(s,\eta)=L(s,\chi_{-4})L(s,\chi_{-3}).
\]
核对一个 Euler 因子：\((12/5)=-1\)，\(5\) 在 \(F\) 中惯性，\(N\mathfrak p=25\)；\(5\) 模 \(12\) 的阶是 \(2\)，所以 \(\mathfrak p\) 在 \(E\) 中分裂，左边的因子是 \((1-25^{-s})^{-1}\)；右边是 \((1-5^{-s})^{-1}(1+5^{-s})^{-1}\)，因为 \(\chi_{-4}(5)=1\)，\(\chi_{-3}(5)=-1\)。负整数处的值用 \(L(1-k,\chi)=-B_{k,\chi}/k\) 计算（[[dirichlet-l-function]]）：
\[
L_F(0,\eta)=\tfrac12\cdot\tfrac13=\tfrac16,\quad\zeta_F(-1)=\bigl(-\tfrac1{12}\bigr)(-2)=\tfrac16,\quad L_F(-2,\eta)=\bigl(-\tfrac12\bigr)\bigl(-\tfrac29\bigr)=\tfrac19,\quad\zeta_F(-3)=\tfrac1{120}\cdot46=\tfrac{23}{60}.
\]
\(\eta\) 在 \(F\) 的两个实位上都是奇的，所以 (c) 适用于奇数 \(k\) 的 \(L_F(1-k,\eta)\) 与偶数 \(k\) 的 \(\zeta_F(1-k)\)，与上面的有理数一致。这些值进入 [[siegel-mass-formula]] 的例子。

## 在本问题中的作用

酉对偶对的 Weil 表示要选取分裂特征：\(E\) 的 Hecke 特征 \(\chi\)，它在 \(\mathbb A_F^\times\) 上的限制等于 \(\eta_{E/F}\) 的某个幂（[[metaplectic-splitting-unitary]]、[[weil-representation]]）；路线中记录的扭按位记录这样的特征，seesaw 恒等式中的周期与所选的特征无关（[[seesaw-bessel-idea]]）。复乘椭圆曲线的 Galois 作用由 \(\mathbb Q(\sqrt{-d})\) 上的代数 Hecke 特征给出（[[algebraic-hecke-characters]]）。质量公式中的数是 \(L_F(1-j,\eta^j)\)（[[siegel-mass-formula]]）。宿主域的 Dedekind zeta 函数分解为 Dirichlet \(L\) 函数之积，路线只对这些因子作陈述；一般 Hecke \(L\) 函数的黎曼猜想不在路线声称的陈述之内（[[extended-riemann-hypothesis]]）。

## 出处

- Neukirch 1999（Hecke 特征、Hecke \(L\) 级数及其函数方程）；Tate 1967（理想元上的证明，载于 Cassels–Fröhlich 1967）。
- Washington 1997（\(L(1-k,\chi)=-B_{k,\chi}/k\)，交换域的 Dedekind zeta 函数的分解）；Siegel 1970（全实域上 \(L\) 函数在负整数处的值的有理性）。
