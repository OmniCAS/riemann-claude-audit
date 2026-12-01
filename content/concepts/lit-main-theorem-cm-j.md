## 陈述

这一页收集虚二次域与 CM 椭圆曲线的复乘理论中的几条经典定理（[[complex-multiplication]]、[[main-theorem-cm]]）。记 \(K\) 为虚二次域，\(h_K\) 为类数，\(H\) 为 Hilbert 类域，\(j(\mathfrak a)\) 为 \(\mathbb C/\mathfrak a\) 的 \(j\) 不变量。

**定理 1**（Hilbert 类域与奇异模）。\(j(\mathfrak a)=j(\mathfrak b)\) 当且仅当 \(\mathfrak a,\mathfrak b\) 同类，所以 \(\{j(\mathfrak a)\}\) 恰有 \(h_K\) 个元素；\(K(j(\mathcal O_K))=H\)，\([H:K]=h_K\)；\(j(\mathfrak a)\) 在 \(K\) 上是代数的，\(\{j(\mathfrak a)\}\) 恰是 \(j(\mathcal O_K)\) 在 \(\operatorname{Aut}(\mathbb C/K)\) 下的轨道。

**定理 2**（\(j\) 上的互反律）。在 Artin 同构 \(\mathrm{Cl}(K)\cong\operatorname{Gal}(H/K)\) 下，\([\mathfrak b]\) 把 \(j(\mathfrak a)\) 映到 \(j(\mathfrak b^{-1}\mathfrak a)\)。

**定理 3**（Weber 函数与射线类域）。设 \(d_K<-4\)，\(n\ge1\)。\(K\) 添加 \(j(\mathcal O_K)\) 与 Weber 函数 \(\tfrac{g_2g_3}{\Delta}\wp(z)\) 在 \(\mathcal O_K\) 的 \(n\) 分点（不在格中的 \(z/n\)）处的值，所得的域是 \(K\) 的模 \(n\mathcal O_K\) 的射线类域。\(\mathbb Q(i)\) 与 \(\mathbb Q(\sqrt{-3})\) 的单位群更大，那里要把 \(\wp\) 换成 \(\wp^2\) 或 \(\wp^3\)。

**定理 4**（复乘主定理）。设 \(\sigma\in\operatorname{Aut}(\mathbb C/K)\)，理想元 \(s\) 满足 \(\sigma|_{K^{\mathrm{ab}}}=\operatorname{Art}(s)\)。对复椭圆曲线 \(E\) 与解析同构 \(\xi\colon\mathbb C/\mathfrak a\to E\)，存在唯一的解析同构 \(\xi'\colon\mathbb C/s^{-1}\mathfrak a\to E^{\sigma}\)，使对一切 \(x\in K/\mathfrak a\) 有 \(\xi(x)^{\sigma}=\xi'(s^{-1}x)\)。

**定理 5**（Gross 的曲线 \(A(p)\)）。对素数 \(p\equiv3\pmod4\)，\(p>3\)，存在 \(\mathbb Q(j(\mathcal O_K))\)（\(K=\mathbb Q(\sqrt{-p})\)）上的椭圆曲线 \(A\)，\(j(A)=j(\mathcal O_K)\)，在 \(p\) 之外处处好约化，极小判别式为 \(-p^3\)。它定义在 \(\mathbb Q(j)\) 上，而不只是在 \(K(j)\) 上。

### 主线所用的形式

主线只用其中很少的部分，并且用自己的形式；那里 \(K=\mathbb Q(\sqrt{-d})\)，\(d\equiv7\pmod8\) 是素数。

(a) 定理 1 的第一句以格的形式出现：在 \(\mathcal O_K\) 作用下稳定的格恰是分式理想的倍数 \(u\mathfrak a\)，位似类与理想类一一对应；所以 CM 格只有有限多个，CM 格的 \(\theta\) 只依赖于格。同一处还证明了类数是奇数（平方映射是类群的双射）与 \(\zeta_K(s)=\zeta(s)L(s,\chi)\)。

(b) 定理 4 只以一个软形式出现，不用互反律：对 \(\sigma\in\operatorname{Aut}(\mathbb C/K)\)，以 \((\sigma g_2,\sigma g_3)\) 为不变量的格带有一个 CM 格，它的 \(a_1\) 是 \(\sigma(a_1)\)，它的 \(\theta\) 的 Taylor 级数是原来的共轭；格为 \(\Omega_0\mathcal O_K\) 时，\(\sigma\) 在 \(\theta\) 的挠点平移上的作用由 \(K\) 的一个有限理想元给出，共轭格是 \(\Omega_0\mathfrak c^2/N(\mathfrak c)\)。这个理想元没有被认作 Artin 符号，也没有证明是单位。

(c) 定理 2、定理 3 与定理 5 主线不用。主线的 CM 曲线是 \(y^2+a_1xy=x^3+x\)，它的判别式 \(a_1^4-64\) 在每个素数处是单位（Weber 类不变量的整性），这代替了定理 5 那样的好约化陈述（[[complex-multiplication]]）。

## 例子

\(K=\mathbb Q(\sqrt{-15})\)，\(h_K=2\)。两个理想类的代表格是 \(\mathbb Z+\mathbb Z\tau_1\) 与 \(\mathbb Z+\mathbb Z\tau_2\)，\(\tau_1=\tfrac{1+\sqrt{-15}}2\)，\(\tau_2=\tfrac{-1+\sqrt{-15}}4\)（对应二次型 \(x^2+xy+4y^2\) 与 \(2x^2+xy+2y^2\)）。用 \(j=1728E_4^3/(E_4^3-E_6^2)\) 的 \(q\) 展开算得
\[
j(\tau_1)=-191657.8328\ldots,\qquad j(\tau_2)=632.8328\ldots,
\]
它们是 \(x^2+191025x-121287375\) 的两个根 \(\tfrac{-191025\mp85995\sqrt5}2\)。所以 \(H=K(j(\mathcal O_K))=K(\sqrt5)\)，这就是定理 1。素数 \(2\) 在 \(K\) 中分裂（\(-15\equiv1\pmod8\)），它之上的素理想不是主理想（\(x^2+xy+4y^2\) 表不出 \(2\)），所以按定理 2 它的 Frobenius 交换两个根；相应地 \(2\) 在 \(\mathbb Q(\sqrt5)\) 中惰性（\(5\equiv5\pmod8\)）。

定理 5 在 \(p=7\) 时：\(K=\mathbb Q(\sqrt{-7})\)，\(h_K=1\)，\(j(\mathcal O_K)=-3375\)，\(A(7)\colon y^2+xy=x^3-x^2-2x-1\) 的判别式是 \(-343=-7^3\)，导子 \(49\)。

## 在本问题中的作用

(b) 用于 theta 函数在挠点处的值的全部 Galois 共轭：整真空的值与 jet 的共轭在每个 \(\sigma\) 下仍有界（[[integral-vacuum]]、[[jet-conjugates]]），Chowla–Selberg 公式中共轭格的面积也这样计算（[[chowla-selberg-formula]]）。(a) 给出 CM 格的有限性，因而给出平移 \((T_u\theta)(0)\) 对格与 \(u\) 一致的界（[[integral-vacuum]]）；奇类数与 \(\zeta_K=\zeta\cdot L(s,\chi)\) 用于 Chowla–Selberg 公式的类平均。

## 出处

- Deuring 1958；Shimura 1971（主定理，定理 5.4；Hilbert 类域与射线类域）；Silverman 1994（\(j\) 的 Galois 作用与主定理）；Milne 2020（*Complex Multiplication*，9.17）；Cox 1989（例子中的类多项式；奇类数）；Gross 1980（曲线 \(A(p)\)）。
- Lean（提交 `72fead10`）：`Lib/CM/GoodReduction.lean`（`New.CMLattice.exists_latticeModule_eq_scaledIdeal`、`New.QuadField.exists_cmLattice_latticeModule_eq_scaledIdeal`、`New.CMLattice.norm_disc_eq_one`）；`Lib/CM/FiniteLattices.lean`（`New.CMLattice.finite_range_latticeModule`、`New.CMLattice.theta_eq_of_latticeModule_eq`）；`Lib/CM/ChowlaSelberg.lean`（`New.QuadField.classGroup_sq_bijective`、`New.QuadField.eulerProd_one_eq_zeta_mul`、`New.CMLattice.complex_multiplication_theta`）；`Lib/CM/ConjugateCurve.lean`（`New.CMLattice.exists_galConjugate_of_g₂_g₃`、`New.CMLattice.taylorAtZero_theta_eq_taylorVia`）。
- Liu，*The Rhythm of Primes*，附录 B.9，定理 B.20 与定理 B.22，第 465–466 页。
- 例子中的 \(j\) 值由 \(E_4,E_6\) 的 \(q\) 展开（取 60 项）用标准库计算。
