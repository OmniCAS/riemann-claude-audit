## 陈述

设 \(E/F\) 为 CM 扩张，\(S\) 为 \(E\) 上的分裂 Hermite 空间，是 \(p\) 个双曲平面之和，\(T\) 为秩 \(m\) 的 Hermite 空间，\(\omega\) 为 \(\mathrm U(S)\times\mathrm U(T)\) 在 \(\operatorname{Hom}(S,T)\) 的 Schwartz–Bruhat 函数上的 Weil 表示（[[weil-representation]]）。\(S\) 的**Lagrange 子空间**是极大迷向子空间。对 Lagrange 子空间 \(L\)，数据 \(f\) 沿 \(L\) 的**零项** \(\mathrm{zt}_L(f)\) 是 theta 函数 \(\theta(\varrho(z)f)\) 对在 \(L\) 上为零的映射 \(z\colon S\to T\)（adelic 模有理）的平均，也就是沿 \(L\) 分裂的 Schrödinger 模型中在 \(0\) 处的值。Siegel 抛物子群 \(P\) 是一个 Lagrange 子空间的稳定子，\(\mathrm U(S)(F)\) 在 Lagrange 子空间上可迁，所以 \(P(F)\backslash\mathrm U(S)(F)\) 就是 Lagrange 子空间的集合，Siegel–Weil 截面的 Eisenstein 级数 \(\sum_{\gamma\in P(F)\backslash\mathrm U(S)(F)}(\omega(\gamma g)f)(0)\) 就是零项之和（[[siegel-eisenstein-series]]）。

**定理 1**（收敛范围的 Siegel–Weil 公式；Weil）。若 \(m>2p\)，零项对 Lagrange 子空间可和，\(h\mapsto\theta(\omega(1,h)f)\) 在 \([\mathrm U(T)]\) 上可积，并且
\[
\frac1{\operatorname{vol}[\mathrm U(T)]}\int_{[\mathrm U(T)]}\theta(\omega(1,h)f)\,dh=\sum_L\mathrm{zt}_L(f).
\]

**定理 2**（倍化与 Rallis 内积公式）。设 \(S'\) 是秩 \(n\) 的 Hermite 空间，\(2n<m\)。对 \(S'\oplus S'^-\) 用定理 1：对只让作为等距图像的 Lagrange 子空间有贡献的数据，\(\int_{[\mathrm U(T)]}\overline{\theta(\omega(g,h)\phi)}\,\theta(\omega(g',h)\phi')\,dh\) 是这些零项之和。对 \([\mathrm U(S')]\) 上的两个速降函数积分，theta 提升的 Petersson 内积就成为一个矩阵系数的积分（[[rallis-inner-product-formula]]）。

**定理 3**（Siegel 公式）。对标准定号空间与全正的 \(\alpha\)，表示 \(\alpha\) 的向量在各类上的加权和等于质量乘以一个阿基米德因子与各有限位的局部密度（[[siegel-weil-formula]]、[[siegel-mass-formula]]）。

**定理 4**（塔性质；Rallis）。theta 提升沿一条迷向直线的常数项，是去掉一个双曲平面后较小对偶对的 theta 提升（[[theta-towers-stable-range]]）。

在收敛范围之外，Kudla–Rallis、Ichino 与 Gan–Qiu–Takeda 把定理 1 推广为：Eisenstein 级数延拓后在 \(s_0\) 处的值（或留数）等于正则化的 theta 积分。

### 主线所用的形式

主线只用收敛范围，不用 Eisenstein 级数的延拓、函数方程与正则化，并且只在含 \(5040\) 次本原单位根的 CM 域上、对在一切有限位幺模的空间证明下面几条（[[siegel-weil-in-lib]]）。(a) 定理 1 本身，Eisenstein 级数写成零项之和。证明沿经典的路径：约化理论给出 Siegel 集；\(m\) 大于 \(S\) 的秩时 theta 函数沿规范化的环面一致有界；两边之差沿环面趋于 \(0\)，对 \(S\) 的秩归纳，它被零项的和控制，由 Hecke 的极大模原理为零。(b) 定理 2，只对速降的形式；非分歧位处的局部积分不算成 \(L\) 因子，而是留作按陪集求和的级数；对在一个水平处锐的数据提升是单射，秩一时陪集和是部分 Hecke \(L\) 值除以部分 Euler 积（[[rallis-sharp-data]]）。(c) 定理 3 的一个形式，对 \(n\ge3\) 个变量的标准型：类和等于质量（\(1\) 的类和）乘以 \(|D_E|^{1/4}\prod_v\pi^n\alpha_v^{n-1}/(n-1)!\)，再乘以一个 adelic Fourier 积分形式的局部密度，局部密度由 Gauss 和控制；质量公式只以近似的形式出现：对 \(j\ge4u+12\) 与 \(8f\le2^u\)，
\[
\Bigl|\log\frac{\mathrm{mass}_{j+1}}{\mathrm{mass}_j}-f\log\frac{\mathrm{rd}_E^{\,j+1/2}\,j!}{(2\pi)^{j+1}}\Bigr|\le\frac2{2^u},
\]
其中 \(f\) 是 \(E\) 的无穷位个数，\(\mathrm{rd}_E\) 是根判别式。(d) 定理 4 的一个带分歧数据的形式：对在一组分裂位 \(S\) 处驯顺分歧、正权的 \(\mathrm U(1)\) 特征 \(\nu\)，常数项由一个在实轴上解析的函数（一个 Tate 积分）给出；去掉一个双曲平面时，常数项是较小对偶对的 theta 积分乘以一个模为 \(C\,|L^S(z+1,\nu)|\prod_{w\in S}q_w^{\,z+1/2}\) 的数，\(C>0\) 不依赖于特征。\(L\) 函数只在实轴上处理，函数方程只对绝对值陈述。

## 例子

最古老的情形。\(E=\mathbb Q(i)\)，\(L=\mathbb Z[i]^2\)，Hermite 型 \(\lvert z_1\rvert^2+\lvert z_2\rvert^2\)；作为 \(\mathbb Z^4\) 上的二次型它就是四平方和。它所在亏格中的每个格作为 \(\mathbb Z\) 格都同构于 \(\mathbb Z^4\)（秩不超过 \(8\) 的正定奇幺模格只有 \(\mathbb Z^n\)），所以亏格的 theta 平均就是它自己的 theta 级数，Siegel–Weil 公式说它等于 Eisenstein 级数：
\[
\sum_{z\in L}q^{\lvert z_1\rvert^2+\lvert z_2\rvert^2}=1+\sum_{n\ge1}r_4(n)q^n,\qquad r_4(n)=8\sigma(n)-32\sigma(n/4),
\]
\(\sigma(n/4)=0\) 当 \(4\nmid n\)。验证：\(r_4(1)=8\)（\(\pm1\) 放在四个位置之一），\(r_4(2)=24\)，\(r_4(3)=32\)，\(r_4(4)=8\cdot7-32=24\)（\((\pm2,0,0,0)\) 的 \(8\) 个与 \((\pm1,\pm1,\pm1,\pm1)\) 的 \(16\) 个）。这里 \(m=2\)，另一边是一个双曲平面，\(m=2p\)，恰在定理 1 的收敛范围之外；公式仍然成立，这是 Siegel 的经典定理，在酉群的语言中属于 Ichino 处理的情形。

## 在本问题中的作用

Siegel–Weil 公式与 Rallis 内积公式是定理 C 一侧计算 theta 提升范数的工具：单次提升的范数与单射性（[[adjoint-theta-lift]]），\(\mathrm U(1)\) 特征的提升的范数作为 Hecke \(L\) 值（[[character-lift-hecke-l]]），交换恒等式中去掉双曲平面时常数的变化（塔性质，[[exchange-identity]]），以及伪提升一节中由零项算出的常数项（[[false-lifts]]）。Siegel 公式用在定理 B 的主项中，作为上界把对有理点的和换成有限位处球面上的积分，质量之比进入填充数据的可容许条件（[[energy-estimate]]、[第 46 章](#/book/b-unfolding)）。在 Galois 一侧，定号酉群之间 theta 提升的非零性由 (b) 得到（[[theta-lift-nonvanishing]]）。

## 出处

- Siegel 1935；Weil 1965（收敛范围的 Siegel–Weil 公式，§52 定理 5）；Kudla–Rallis 1988、1994，Ichino 2004，Yamana 2014，Gan–Qiu–Takeda 2014（收敛范围之外）；Rallis 1984、1987，Piatetski-Shapiro–Rallis 1987，Li 1992（倍化与内积公式）；Braun 1941（Hermite 型的 Siegel 公式）；Gan–Hanke–Yu 2001（酉群的质量公式）；Wu 2013（酉群的塔性质）；Grosswald 1985（四平方和）。
- Lean（提交 `72fead10`）：`Lib/SiegelWeil/Formula/WeilRange.lean`（`New.SiegelWeil.siegel_weil`、`New.SiegelWeil.exists_siegel_set`）；`Lib/SiegelWeil/Formula/LagrangianZeroTerms.lean`（`New.SiegelWeil.Lagrangian.zeroTerm`、`New.SiegelWeil.zeroTerm_lagrangian_eq_theta`）；`Lib/SiegelWeil/RallisInner/Doubling.lean`（`New.SiegelWeil.integral_conj_theta_mul_theta`、`New.SiegelWeil.inner_product_formula`）；`Lib/SiegelWeil/RallisInner/SharpData.lean`（`New.vacuumSum_eq_L_div_eulerProd`）；`Lib/SiegelWeil/OneVector/SiegelClassSum.lean`（`New.SiegelWeil.siegel_weil_one_vector`、`New.classSum_eq_mul_normDensity`、`New.abs_log_mass_ratio_sub_le`）；`Lib/SiegelWeil/Tower/LargeSideConstantTerm.lean` 与 `Lib/SiegelWeil/Tower/FunctionalEquation.lean`（塔性质，实轴上的 Hecke \(L\) 函数）。
- Liu，*The Rhythm of Primes*，附录 B.18，定理 B.30 与 B.31，第 473–474 页；附录 B.19，定理 B.32，第 476 页；附录 B.21，定理 B.34，第 479 页。
