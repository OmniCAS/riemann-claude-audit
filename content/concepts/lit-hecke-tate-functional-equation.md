## 陈述

Hecke \(L\) 函数有下面这些经典的解析性质（[[hecke-characters]]、[[log-derivative-l]]）。记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)。

**定理 1**（Hecke–Tate 函数方程）。设 \(\chi\) 是数域 \(K\) 的酉 Hecke 特征。补上无穷位的 Gamma 因子与判别式、导子的幂之后，完全 \(L\) 函数 \(\Lambda(s,\chi)\) 延拓为 \(\mathbb C\) 上的亚纯函数，只在 \(\chi=|\cdot|^{it}\) 时有极点，并满足 \(\Lambda(s,\chi)=W(\chi)\Lambda(1-s,\bar\chi)\)，\(|W(\chi)|=1\)。特别地，设 \(E\) 是 CM 域，\(\Phi\) 是 CM 型，\(\chi\) 关于 \(\Phi\) 的无穷型 \(n\ne0\)，则 \(\chi\) 与 \(\chi^{-1}\) 的完全 \(L\) 函数都是整函数，函数方程中的因子分成只依赖 \(n\) 的阿基米德部分与依赖 \(\chi\)、导子与 \(s\) 的有限部分。

**定理 2**（整性与非零性）。设 \(\chi\) 是酉 Hecke 特征，不是 \(|\cdot|^{it}\)，\(T\) 是有限素位集。去掉 \(T\) 中 Euler 因子的 \(L^T(s,\chi)\) 延拓为整函数，在 \(\operatorname{Re}s\ge1\) 上不为零；\((s-1)\zeta_K^T(s)\) 也延拓为整函数，在 \(\operatorname{Re}s\ge1\) 上不为零。特别地，\(\chi\ne1\) 时 \(L(s,\chi)\) 在 \(s=1\) 处连续且 \(L(1,\chi)\ne0\)。

**定理 3**（全实域的部分 \(\zeta\) 函数）。设 \(F\) 全实，\(n=[F:\mathbb Q]\)，\(\mathfrak d\) 为差分，宽理想类 \(C,C'\) 满足 \(CC'=[\mathfrak d]\)。则部分 \(\zeta\) 函数满足
\[
d_F^{s/2}\Gamma_{\mathbb R}(s)^nZ_C(s)=d_F^{(1-s)/2}\Gamma_{\mathbb R}(1-s)^nZ_{C'}(1-s).
\]

**定理 4**（\(s=1\) 处的对数导数）。存在 \(C\)，使对每个模 \(q>1\) 的本原 Dirichlet 特征 \(\chi\)，
\[
\Bigl|\frac{L'}{L}(1,\chi)-\sum_{\rho}\frac1{1-\rho}\Bigr|\le C\log(3q),
\]
\(\rho\) 取遍 \(0<\operatorname{Re}\rho<1\)、\(|\operatorname{Im}\rho|\le1\) 的零点（计重数）。它是展开 \(\frac{L'}{L}(s,\chi)=\sum_{|\gamma-t|\le1}\frac1{s-\rho}+O(\log q(|t|+2))\) 在 \(s=1\) 处的情形。

### 主线所用的形式

主线只在实的 \(s\) 上处理 Hecke \(L\) 函数，形式比定理 1、2 弱。(a) 设 \(\psi\) 是数域 \(K\) 的有限理想元的特征，是某个无穷型由整数给出的 Hecke 特征的有限部分，\(S\) 是有限素位集。若 \(\psi\ne1\)，部分 \(L\) 函数 \(L^S(s,\psi)\) 解析地延拓到 \(s=1\) 的一个邻域，在 \([1,\infty)\) 上连续，并且 \(\psi\) 在一次素位上的平均值是某个非负整数的相反数；若 \(\psi^2\ne1\)，\(L^S(s,\psi)\) 在 \([1,\infty)\) 上不为零。这里的延拓不用 Poisson 求和，而由 Tate 积分经 Riemann 和得到（在 \(\mathbb Q\) 上就是 Müntz 公式）。(b) 函数方程只对 CM 域 \(E\) 上的一类特征写出：\(\mathrm U(1)\) 的正权 \(\mu\) 的特征 \(\nu\)，恰在一个非空的分裂位集合上驯分歧，经基变换 \(x\mapsto\nu(x/\bar x)\) 得到的 Hecke 特征。Tate 的论证把它的 \(L\) 函数延拓到实数 \(x>-\min\mu\)，比较 \(z\) 与 \(1-z\) 处的绝对值（\(1\le z<\min\mu+1\)）；由于 \(L\) 在实数 \(x\ge1\) 处不为零，延拓在整数 \(j>-\min\mu\) 处也不为零。(c) \(\mathrm U(1)\) 的权 \(e\ne0\) 的特征经基变换后的 \(L\) 函数（去掉 \(S\cup\bar S\) 处的因子）在实数 \(s\ge1\) 处不为零。定理 3 与定理 4 在主线中不出现；主线用到的部分 \(\zeta\) 函数是虚二次域的理想类的 \(\zeta\) 函数（[[chowla-selberg-formula]]）。

## 例子

定理 3 在 \(F=\mathbb Q\) 时只有一个类，\(\mathfrak d=(1)\)，\(C=C'\)，\(Z_C=\zeta\)，等式就是 Riemann 的函数方程 \(\Gamma_{\mathbb R}(s)\zeta(s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\)（[[functional-equation-zeta]]）。在 \(s=2\) 处验证：左边是 \(\pi^{-1}\Gamma(1)\cdot\tfrac{\pi^2}6=\tfrac\pi6\)；右边 \(\Gamma_{\mathbb R}(-1)=\pi^{1/2}\Gamma(-\tfrac12)=-2\pi\)，\(\zeta(-1)=-\tfrac1{12}\)，乘积也是 \(\tfrac\pi6\)。

定理 2 在 \(K=\mathbb Q\)、\(T=\{2\}\)、\(\chi=1\) 时说 \((s-1)(1-2^{-s})\zeta(s)\) 是整函数，在 \(\operatorname{Re}s\ge1\) 上不为零；它在 \(s=1\) 处的值是 \(\tfrac12\)。

## 在本问题中的作用

主线在三处用到 Hecke \(L\) 函数。(a) 中的非零性与一次素位上的密度给出类域论的第二不等式，Chebotarev 定理也由它推出（[[lit-global-artin-reciprocity]]、[[lit-chebotarev-degree-one]]）。(b) 中的延拓与整数点处的非零性用于交换恒等式沿双曲平面的下降（[[exchange-identity]]）。Euler 乘积在收敛区域中的非零性与它的对数的界，用于秩一 theta 提升的平方范数（一个 Hecke \(L\) 值乘以显式因子）的高度界，以及定理 B 主项中的筛（[[twisted-value-heights]]、[[global-sieve]]）。

## 出处

- Hecke 1918、1920（Hecke \(L\) 函数的延拓与函数方程）；Tate 1967（理想元上的证明，载于 Cassels–Fröhlich 1967，§2.5 与主定理 4.4.1）；Neukirch 1999（部分 \(\zeta\) 函数）；Davenport 2000（第 16 章，\(L'/L\) 按零点的展开）；Titchmarsh 1986（§2.11，Müntz 公式）。
- Lean（提交 `72fead10`）：`Lib/ClassField/HeckeL/ContinuationAtOne.lean`（`New.IsHeckeOfType.exists_analyticAt_one_eulerProd`、`New.IsHeckeOfType.exists_hasPrimeDensity`、`New.IsHeckeOfType.eulerProd_ne_zero`：(a)）；`Lib/SiegelWeil/Tower/FunctionalEquation.lean`（`New.Exchange.exists_analytic_extension_ne_zero`：(b)）；`Lib/ClassField/Avatar/HeckeBaseChange.lean`（`New.AutChar.HasWeight.L_ne_zero`：(c)）；`Lib/ClassField/HeckeL/EulerProduct.lean`（`New.eulerProd_ne_zero_and_abs_log_norm_le`，用于 `New/OneLift/HeckeValues/AlgebraicPartSize.lean` 与 `New/Spanning/MainTerm/Frequencies.lean`）。
- Liu，*The Rhythm of Primes*，附录 B.19，定理 B.32，第 476 页；附录 B.22，第 479 页。
