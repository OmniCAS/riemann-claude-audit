## 陈述

记 \(\rho\) 为 \(\zeta\) 的非平凡零点（按重数计），\(\psi_0(x)\) 为 \(\psi\) 在跳点处取左右极限的平均值。

1. **\(\psi\) 的显式公式**（Riemann–von Mangoldt）。对 \(x>1\)，
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr).
\]
零点和只条件收敛，要按对称截断取极限；最后一项是平凡零点 \(-2,-4,\dots\)（[[trivial-zeros]]）之和 \(\sum_{k\ge1}x^{-2k}/(2k)\) 的负值。
2. **截断形式。** 对 \(2\le T\le x\)，\(\psi(x)=x-\sum_{|\operatorname{Im}\rho|\le T}x^\rho/\rho+O\bigl(\tfrac xT\log^2(xT)+\log x\bigr)\)。
3. **平滑形式**（本书的写法）。对 \(x\ge1\)，平滑 Chebyshev 函数 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) 满足
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},
\]
零点和绝对收敛。
4. **特征。** 对本原 \(\chi\neq1\)，\(\psi(x,\chi)\)（[[twisted-chebyshev]]）有同样形状的公式：主项 \(x\) 消失（\(L(s,\chi)\) 在 \(s=1\) 没有极点），常数项与平凡零点项随 \(\chi\) 的奇偶性（[[character-parity]]）改变，零点和遍历 \(L(s,\chi)\) 的非平凡零点。

**(3) 的推导。** 由 Mellin 反演（[[mellin-transform]]），对 \(c>1\)，\(G(x)=\tfrac1{2\pi i}\int_{(c)}F(s)x^s\,ds\)，其中 \(F(s)=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\)（[[mellin-transform-chebyshev]]）。\(F\) 在 \(s=1\) 处解析，在竖线上衰减如 \(|s|^{-2}\log|s|\)。把积分线左移（[[contour-shift-residues]]），依次收集留数：在零点 \(\rho\) 处是 \(-x^\rho/\bigl(\rho(\rho-1)\bigr)=x^\rho/\bigl(\rho(1-\rho)\bigr)\)；在 \(s=0\) 处，\(\tfrac1{s(s-1)}\) 的留数是 \(-1\)，\(\zeta'/\zeta(0)=\log2\pi\)，得 \(\log2\pi\)；在平凡零点 \(-2k\) 处得 \(-x^{-2k}/\bigl(2k(2k+1)\bigr)\)。剩下的竖线积分在 \(x>1\) 时随积分线左移趋于 0；\(x=1\) 由连续性得到。零点的存在与分布用到 Hadamard 乘积（[[hadamard-product]]）与零点计数（[[zero-counting-riemann-von-mangoldt]]）。

**跳点处取平均。** 在素数幂 \(x=p^k\) 处 \(\psi_0(x)=\psi(x)-\tfrac12\log p\)，例如 \(\psi_0(7)=\log60+\tfrac12\log7=\log420-\tfrac12\log7\)：零点和在跳点处收敛到左右极限的中点，这是 Fourier 级数在跳跃处的同一现象。

## 直观理解

显式公式是“素数一侧 = 零点一侧”的精确等式：主项 \(x\) 来自 \(\zeta\) 的极点，每个零点 \(\rho=\beta+i\gamma_\rho\) 贡献一个振幅 \(x^\beta\)、在 \(\log x\) 上以频率 \(\gamma_\rho\) 振荡的项。零点越靠右，误差越大；RH 等价于所有振幅都是 \(\sqrt x\)。平滑形式的好处是因子 \(\rho(1-\rho)\)：在 RH 下 \(\rho(1-\rho)=\tfrac14+\gamma_\rho^2>0\)，并且 \(\sum_\rho\tfrac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\)，所以
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}).
\]
更具体地，RH 下一对共轭零点 \(\tfrac12\pm i\gamma_\rho\) 的贡献恰好是 \(2\sqrt x\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\)，没有相位。于是归一化的量 \(\bigl(G(x)-\log2\pi+T(x)\bigr)/\sqrt x\)（\(T\) 是平凡零点的和）是 \(\log x\) 的一个几乎周期函数 \(\sum_{\gamma_\rho>0}2\cos(\gamma_\rho\log x)/(\tfrac14+\gamma_\rho^2)\)，各频率就是零点的纵坐标。它的最大值 \(2+\gamma-\log4\pi\) 只在所有余弦同时为 1 时取到，\(x=1\) 就是这样的点；\(x>1\) 时它们不会同时等于 1，只可能在极大的 \(x\) 处同时接近 1。

## 例子

**\(x=1\)：一个可以手算的恒等式。** 左边 \(G(1)=1+\gamma\)（和式为空）。右边：\(\sum_\rho\tfrac1{\rho(1-\rho)}=2+\gamma-\log4\pi\)（经典的值），\(\sum_{k\ge1}\tfrac1{2k(2k+1)}=\sum_{k\ge1}\bigl(\tfrac1{2k}-\tfrac1{2k+1}\bigr)=1-\log2\)。于是
\[
\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma ,
\]
因为 \(\log2\pi-\log4\pi+\log2=0\)。两边恰好相等。这也是上面那个几乎周期函数在 \(x=1\) 处取到最大值 \(2+\gamma-\log4\pi\) 的另一种说法；计算一栏在 \(2\le x\le10^7\) 上得到的最大值只有它的 \(40\%\) 左右（\(0.01867\)）。

**\(x=10^6\)：第一个零点。** 第一个零点 \(\rho_1=\tfrac12+14.134725\,i\) 给出 \(\rho_1(1-\rho_1)=\tfrac14+14.134725^2\approx200.04\)。它与共轭零点合起来贡献 \(2\sqrt x\cos(14.134725\log x)/200.04\)；\(\log10^6\approx13.8155\)，余弦约为 \(0.878\)，这一项约为 \(8.78\)。所以 \(\log2\pi+8.78\approx10.61\)，再加上前 100 个零点得 \(11.045\)，而按定义直接算出 \(G(10^6)\approx11.040\)。截断的零点和收敛得慢，误差大约是 \(\sqrt x/T\) 的量级。算到 \(10^7\) 的归一化量 \((G(x)-\log2\pi)/\sqrt x\) 与它的 RH 界 \(0.0462\) 见计算一栏（[计算](#/computations?at=g-function-bound)）；零点本身见[计算](#/computations?at=zeta-zeros-1000)。

## 在本问题中的作用

- **第一部不用显式公式。** 带窗口的 Landau 判据只用 \(G\) 的 Mellin 变换：极点在哪里、留数是什么（主线论文 §2.1、Theorem 2.4）{{status:paper}}。显式公式只用来解释数值图（主线论文 §2.6）和说明窗口不等式与 GRH 同等强度（[[window-inequality-strength]]、[[chebyshev-normalisation-heuristic]]）{{status:paper}}。
- **第八部用截断形式。** 主线论文 §8.1 把特征的截断显式公式列为经典输入 (C4)，Lemma 8.1 由它在无零点方盒下估计 \(\psi(u,\chi)\) {{status:paper}}。归档把 \(\psi\) 与 \(\psi(x,\chi)\) 的截断显式公式写成两个命题 `GlobalTheory.Mem.An.ExplZeta` 与 `ExplChi`，放在它从文献引入的陈述的目录里，并从它们与 `LogDerOne` 推出 `GlobalTheory.T.norm_psi0_add_zsum_le_of_isPrimitive` {{status:code-review}}。这些前提在最终定理中如何被满足属于第十部的文献模块（[[literature-module]]），本站未追踪 {{status:unverified}}。

## 常见误区

- **常数项。** \(\psi\) 的公式里常数是 \(-\log2\pi\)，\(G\) 的公式里是 \(+\log2\pi\)：符号来自核 \(\tfrac1{s(s-1)}\) 在 \(s=0\) 的留数 \(-1\)。
- **余项的形状。** \(G\) 的平凡零点项是 \(O(x^{-2})\)；\(G_\chi\) 的相应余项是 \(O(\log x)\)。两种说法各自对各自的函数成立。
- **名字。** 组装中有一步被命名为“显式公式误差”，它只是一行改写，不含显式公式的解析内容（[[explicit-formula-naming]]）{{status:paper}}。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：\(\psi\) 与 \(\psi(x,\chi)\) 的显式公式与截断形式。
- Ingham 1932（*The Distribution of Prime Numbers*）；Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：平滑形式与 \(\sum_\rho1/(\rho(1-\rho))\) 的值。
- 主线论文（paper-adriazola-route）§2.1（(2.3)–(2.5)）、§2.6（显式公式与数值图）、§8.1 (C4)、Lemma 8.1。
- 归档：`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExplZeta.lean`、`ExplChi.lean`；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/Psi0TruncatedExplicitFormulaStatement.lean`（`GlobalTheory.T.norm_psi0_add_zsum_le_of_isPrimitive`）。
