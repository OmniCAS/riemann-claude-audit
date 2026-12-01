## 定义

一般的 Eisenstein 级数是这样构造的。设 \(G\) 是数域 \(F\) 上的约化群，\(P=MN\) 是抛物子群，\(\sigma\) 是 \(M\) 的自守表示，\(\Phi(\cdot,s)\) 是正规化诱导表示 \(\operatorname{Ind}_{P(\mathbb A)}^{G(\mathbb A)}(\sigma\otimes|\cdot|^s)\) 中的截面。级数
\[
E(g,s,\Phi)=\sum_{\gamma\in P(F)\backslash G(F)}\Phi(\gamma g,s)
\]
在 \(s\) 实部足够大时绝对收敛。Langlands 证明它亚纯延拓到整个复平面并满足函数方程，常数项由交织算子给出。

Siegel Eisenstein 级数是其中最简单的一类。设 \(E/F\) 是二次扩张，\(W_n\) 是 \(2n\) 维分裂的斜 Hermite 空间，有极化 \(W_n=Y\oplus Y'\)（\(Y,Y'\) 是 \(n\) 维迷向子空间），\(G_n=U(W_n)\)，它在每个实位上是 \(U(n,n)\)。**Siegel 抛物子群** \(P=MN\) 是 \(Y'\) 的稳定子，
\[
m(a)=\begin{pmatrix}a&0\\0&{}^t\bar a^{-1}\end{pmatrix}\ (a\in\mathrm{GL}_n(E)),\qquad n(b)=\begin{pmatrix}1&b\\0&1\end{pmatrix}\ (b\ \text{为}\ n\ \text{阶 Hermite 矩阵}).
\]
对 \(\mathbb A_E^\times/E^\times\) 的特征 \(\chi\) 与 \(s\in\mathbb C\)，**退化主序列** \(I(s,\chi)\) 由满足
\[
\Phi\bigl(n(b)m(a)g,s\bigr)=\chi(\det a)\,|\det a|_{\mathbb A_E}^{\,s+n/2}\,\Phi(g,s)
\]
的光滑函数组成。限制在极大紧子群上与 \(s\) 无关的截面称为标准截面。**Siegel Eisenstein 级数**是
\[
E(g,s,\Phi)=\sum_{\gamma\in P(F)\backslash G_n(F)}\Phi(\gamma g,s).
\]

定理。\(E(g,s,\Phi)\) 在 \(\operatorname{Re}s>n/2\) 时绝对收敛，亚纯延拓到 \(\mathbb C\)，满足函数方程 \(E(g,s,\Phi)=E(g,-s,M(s)\Phi)\)，\(M(s)\) 是交织算子。规范化之后，它在 \(\operatorname{Re}s>0\) 中只有有限个极点，都是单极点，位置在一个显式的有限集中。

它的 Fourier 展开按 Hermite 矩阵 \(\beta\) 编号，\(E=\sum_\beta E_\beta\)，\(E_\beta(g)=\int_{N(F)\backslash N(\mathbb A)}E(n(b)g)\,\psi(-\operatorname{tr}\beta b)\,db\)；\(\beta\) 非退化时 \(E_\beta\) 分解为局部 Whittaker 积分之积，在 Siegel–Weil 公式用到的点上就是 Siegel 的局部表示密度。

Siegel–Weil 截面。设 \(V\) 是 \(m\) 维 Hermite 空间，\(\phi\in\mathcal S(V^n(\mathbb A))\)。在 \(U(V)\times G_n\) 的 Weil 表示中令 \(\Phi_\phi(g)=(\omega(g)\phi)(0)\)，则 \(\Phi_\phi\in I(s_0,\chi_V)\)，\(s_0=\tfrac{m-n}2\)（[[weil-representation]]）。它可以延拓成标准截面 \(\Phi_\phi(\cdot,s)\)，这就是 [[siegel-weil-formula]] 中的 Eisenstein 级数。

## 例子

\(n=1\) 的辛情形就是经典的 Eisenstein 级数。\(\mathrm{Sp}_2=\mathrm{SL}_2\)，Siegel 抛物子群是 Borel 子群。这里采用与上面酉群一致的规范化，截面满足 \(\Phi\bigl(n(b)m(a)g,s\bigr)=|a|^{2s+1}\Phi(g,s)\)；在 Kudla 的规范化 \(|a|^{s+1}\) 下，下面的点是 \(s=k-1\)。在无穷处取权 \(k\) 的截面、在有限位取球截面，在点 \(s=\tfrac{k-1}2\) 处 \(E\) 对应于
\[
E_k(\tau)=\frac12\sum_{\gcd(c,d)=1}(c\tau+d)^{-k}=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)q^n .
\]
\(k=4\) 时 \(B_4=-\tfrac1{30}\)，系数是 \(240\sigma_3(n)\)；\(\sigma_3(n)=\prod_p\sum_{j\le v_p(n)}p^{3j}\) 正是局部密度之积的形状（[[modular-forms]]）。

\(n=1\) 的酉情形，\(E=\mathbb Q(i)\)。\(U(1,1)\) 上权 \(1\)、特征 \(\chi_{-4}\) 的 Eisenstein 级数是
\[
1+4\sum_{n\ge1}\Bigl(\sum_{d\mid n}\chi_{-4}(d)\Bigr)q^n=1+4q+4q^2+4q^4+8q^5+\cdots ,
\]
与 \(\mathbb Z[i]\) 的 theta 级数相同（[[theta-series]]）。\(q^5\) 的系数 \(8=4(1+\chi_{-4}(5))\)，局部因子只在分裂素数 \(5\) 处不平凡。

## 在本问题中的作用

Siegel Eisenstein 级数是 theta 积分的另一面：Siegel–Weil 公式说 theta 函数在 \([U(V)]\) 上的积分是它在 \(s_0\) 处的值（[[siegel-weil-formula]]）；倍化方法把它限制到 \(U(V)\times U(V)\) 上，得到标准 \(L\) 函数的积分表示，进而得到 Rallis 内积公式（[[rallis-inner-product-formula]]）。

主线只在 Weil 的收敛范围内用到它，并且不把它当作 \(s\) 的函数。\(P(F)\backslash G_n(F)\) 就是 \(W_n\) 的有理 Lagrange 子空间（极大迷向子空间）的集合，所以 Siegel–Weil 截面的级数 \(\sum_{\gamma\in P(F)\backslash G_n(F)}(\omega(\gamma g)\phi)(0)\) 是 \(\phi\) 沿各 Lagrange 子空间的零项之和，零项就是沿这个子空间分裂的 Schrödinger 模型中在 \(0\) 处的值；这正是 Weil 原来的写法（[[lit-siegel-weil-convergent]]）。延拓、函数方程与极点都不出现；倍化恒等式也只在源空间秩的两倍小于目标空间的秩时使用，那里只有作为等距图像的 Lagrange 子空间有贡献（[[rallis-sharp-data]]）。

## 出处

- Langlands 1976（Eisenstein 级数的延拓与函数方程）；Mœglin–Waldspurger 1995；Siegel 1939（\(n\) 次 Eisenstein 级数）；Kudla–Rallis 1988、1994（Siegel Eisenstein 级数的极点与 Siegel–Weil 截面）；Tan 1999（\(U(n,n)\) 上 Siegel Eisenstein 级数的极点）；Shimura 1997（Fourier 系数与局部密度）；Weil 1965（沿 Lagrange 子空间的写法）。
- Lean（提交 `72fead10`）：`Lib/SiegelWeil/Formula/LagrangianZeroTerms.lean`（`New.SiegelWeil.Lagrangian`、`New.SiegelWeil.Lagrangian.zeroTerm`、`New.SiegelWeil.zeroTerm_lagrangian_eq_theta`）；`Lib/SiegelWeil/Formula/WeilRange.lean`（`New.SiegelWeil.siegel_weil`）。
- Liu，*The Rhythm of Primes*，附录 B.18，定理 B.30，第 473 页。
