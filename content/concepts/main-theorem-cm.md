## 陈述

设 \(K\) 是虚二次域，\(\mathbb A_K^\times\) 是理想元群，\(\operatorname{Art}\colon\mathbb A_K^\times\to\operatorname{Gal}(K^{\mathrm{ab}}/K)\) 是 Artin 映射（[[global-class-field-theory]]、[[adeles-ideles]]）。对理想元 \(s\) 与分式理想 \(\mathfrak a\)，\(s\mathfrak a\) 是局部分量为 \(s_{\mathfrak p}\mathfrak a_{\mathfrak p}\) 的分式理想；由 \(K/\mathfrak a=\bigoplus_{\mathfrak p}K_{\mathfrak p}/\mathfrak a_{\mathfrak p}\)，乘以 \(s\) 给出同构 \(K/\mathfrak a\to K/s\mathfrak a\)。

定理（复乘主定理）。设 \(E\) 是 \(\mathbb C\) 上以 \(\mathcal O_K\) 为复乘环的椭圆曲线（[[complex-multiplication]]），\(\sigma\in\operatorname{Aut}(\mathbb C/K)\)，\(s\in\mathbb A_K^\times\) 满足 \(\operatorname{Art}(s)=\sigma|_{K^{\mathrm{ab}}}\)。对每个复解析同构 \(f\colon\mathbb C/\mathfrak a\to E(\mathbb C)\)，有唯一的同构 \(f'\colon\mathbb C/s^{-1}\mathfrak a\to E^\sigma(\mathbb C)\)，使得对一切 \(t\in K/\mathfrak a\)，
\[
f(t)^\sigma=f'(s^{-1}t).
\]

推论。(a) \(j(\mathfrak a)^\sigma=j(s^{-1}\mathfrak a)\)。用理想的语言：若 \(\operatorname{Art}(\mathfrak b)\) 表示分式理想 \(\mathfrak b\) 的 Artin 符号，则 \(\operatorname{Art}(\mathfrak b)\,j(\mathfrak a)=j(\mathfrak b^{-1}\mathfrak a)\)。

(b) \(H=K(j(\mathcal O_K))\) 是 \(K\) 的 Hilbert 类域；\(\operatorname{Gal}(H/K)\cong\operatorname{Cl}(K)\) 在 \(h_K\) 个奇异模上单可迁地作用。

(c) 设 \(d_K<-4\)，\(E\colon y^2=4x^3-g_2x-g_3\) 且 \(g_2g_3\ne0\)，**Weber 函数**是 \(h(P)=\frac{g_2g_3}{\Delta}x(P)\)。对 \(\mathcal O_K\) 的非零理想 \(\mathfrak m\)，模 \(\mathfrak m\) 的射线类域是 \(K\bigl(j(E),h(E[\mathfrak m])\bigr)\)。

(d) 由 \(j(\mathfrak a)\) 是代数整数，\(E\) 在每个素数处有潜在好约化。在 \(\ell\ge5\) 处有下面的精确形式：设 \(d\equiv3\pmod4\) 无平方因子，\(E\) 的复乘环为 \(\mathbb Q(\sqrt{-d})\) 的整数环，\(\ell\ge5\)，\(\ell\nmid d\)，\(\iota\colon\mathbb C\cong\mathbb C_\ell\)；则存在 \(\lambda\ne0\)，使 \(g_2'=\lambda^4\iota(g_2)\)、\(g_3'=\lambda^6\iota(g_3)\) 属于 \(\mathbb Q_\ell\) 的完备极大不分歧扩张的整数环，并且 \(g_2'^3-27g_3'^2\) 是单位。这称为 \(\ell\) 处的**好模型**。

## 证明

定理是 Shimura 的形式。证明的思路：设 \(E\) 定义在数域 \(L\supset K\) 上，\(\mathfrak P\) 是 \(L\) 中 \(E\) 有好约化、剩余次数为 \(1\) 的素理想，\(\sigma\) 是它的 Frobenius。约化后的 \(p\) 次 Frobenius 映射 \(\tilde E\to\tilde E^{(p)}\) 可以提升为同源 \(E\to E^{\sigma}\)，在复数上它是乘以 \(\mathcal O_K\) 中一个生成 \(N_{L/K}\mathfrak P\) 的元素；这对这样的 \(\sigma\) 给出定理，再由 Chebotarev 密度定理推到一切 \(\sigma\)。完整证明见出处。推论 (a) 是定理在 \(j\) 上的读法；(b) 由 (a)，\(\sigma=\operatorname{Art}(s)\) 固定 \(j(\mathcal O_K)\) 当且仅当 \(s\) 的理想 \(s^{-1}\mathcal O_K\) 是主理想，这样的理想元构成子群 \(K^\times\prod_{\mathfrak p}\mathcal O_{\mathfrak p}^\times\mathbb C^\times\)，它是 \(\operatorname{Gal}(K^{\mathrm{ab}}/H)\) 在 \(\operatorname{Art}\) 下的原像，对应的类域就是 Hilbert 类域；(c) 中 Weber 函数是 \(E\) 模去 \(\operatorname{Aut}(E)=\{\pm1\}\) 的坐标，把定理用于挠点即得。(d) 是 Serre–Tate 关于潜在好约化的结果在 CM 曲线上的形式，见出处。

## 例子

\(K=\mathbb Q(\sqrt{-15})\)，\(h_K=2\)，\(\operatorname{Cl}(K)\) 由 \(\mathfrak p_2=\bigl(2,\tfrac{1+\sqrt{-15}}2\bigr)\) 生成。奇异模 \(\tfrac{-191025\mp85995\sqrt5}2\) 是 \(X^2+191025X-121287375\) 的两个根（[[complex-multiplication]]），所以 \(H=K(\sqrt5)=\mathbb Q(\sqrt{-3},\sqrt5)\)。推论 (b) 说 \(K\) 的素理想在 \(H\) 中完全分裂当且仅当它是主理想。对在 \(K\) 中分裂的有理素数 \(p\)，这等价于 \(p\) 被主型 \(x^2+xy+4y^2\) 表示：\(19=1^2+1\cdot2+4\cdot2^2\)，\(\bigl(\tfrac5{19}\bigr)=1\)，\(19\) 上方的素理想在 \(H\) 中分裂，Frobenius 固定两个奇异模；\(23=2\cdot3^2+3\cdot1+2\cdot1^2\) 被非主型表示，\(\bigl(\tfrac5{23}\bigr)=-1\)，Frobenius 把 \(\sqrt5\) 变成 \(-\sqrt5\)，交换两个奇异模。\(\mathfrak p_2\) 本身不是主理想，它的 Artin 符号同样交换两者：\(2\) 在 \(\mathbb Q(\sqrt5)\) 中惰性。

## 在本问题中的作用

复乘主定理是虚二次域的显式类域论。主线只用它的一个软形式，不用互反律：设 CM 格 \(\mathcal E_0\) 的格是 \(\Omega_0\mathcal O_K\)，\(\sigma\in\operatorname{Aut}(\mathbb C/K)\)。则有一个 CM 格 \(\mathcal E_0^\sigma\)，它的 \(a_1\) 是 \(\sigma(a_1)\)，它的 \(\theta\) 的 Taylor 级数是 \(\theta\) 的 Taylor 级数的共轭；还有 \(\mathcal E_0^\sigma\) 的一个周期 \(\Omega_\sigma\) 与 \(K\) 的一个有限理想元 \(\beta_\sigma\)，使得对 \(x\in K\)，\(\sigma\) 把平移 \(T_{x\Omega_0}\theta\) 的 Taylor 级数变成 \(T_{x'\Omega_\sigma}\theta_{\mathcal E_0^\sigma}\) 的 Taylor 级数，\(x'\) 取在 \(\beta_\sigma x\) 的一个邻域中。共轭格来自以 \((\sigma g_2,\sigma g_3)\) 为不变量的单值化，点由各次截面的搬运来对应；\(\beta_\sigma\) 没有被认作 Artin 符号。主线用它控制 theta 函数在挠点处的值与 jet 的全部 Galois 共轭：整真空的值在每个 \(\sigma\) 下仍有界（[[integral-vacuum]]、[[jet-conjugates]]）；Chowla–Selberg 公式中共轭格的面积也由此计算（[[chowla-selberg-formula]]）。推论 (a)–(d) 主线都不按原样使用，CM 格的有限性以格的形式用到（[[lit-main-theorem-cm-j]]）；主线的 CM 曲线 \(y^2+a_1xy=x^3+x\) 的判别式 \(a_1^4-64\) 在每个素数处是单位，这代替了 (d) 那样的好模型（[[complex-multiplication]]）。射线类域的定义与存在在[[global-class-field-theory]]中。

## 出处

- Shimura 1971（主定理的理想元形式，定理 5.4）；Silverman 1994（主定理、Hilbert 类域与 Weber 函数）；Milne 2020（*Complex Multiplication*，9.17）；Cox 1989（\(\mathbb Q(\sqrt{-15})\) 的类域与型的表示）；Serre–Tate 1968（复乘曲线的潜在好约化）。
- Lean（提交 `72fead10`）：`Lib/CM/ChowlaSelberg.lean`（`New.CMLattice.IsComplexMultiplicationData`、`New.CMLattice.complex_multiplication_theta`）；`Lib/CM/ConjugateCurve.lean`（`New.CMLattice.exists_galConjugate_of_g₂_g₃`、`New.CMLattice.galConjugate`、`New.CMLattice.taylorAtZero_theta_eq_taylorVia`、`New.CMLattice.exists_taylorVia_twistedTranslate_theta`）；`New/Derivatives/Vacuum/IntegralVacuum.lean`（`New.Parameters.norm_ringEquiv_intVacuum_le`：整真空的值的共轭有界）。
- Liu，*The Rhythm of Primes*，附录 B.9，定理 B.22，第 466 页；§13.4，第 64 页。
