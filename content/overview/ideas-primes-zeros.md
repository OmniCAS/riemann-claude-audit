黎曼猜想是一个关于素数计数误差的陈述：把不超过 \(x\) 的素数按权 \(\log p\) 数出来，误差有多大，完全由 \(\zeta\) 的非平凡零点的实部决定。这一页从显式公式讲起，介绍贯穿整条证明路线的平滑素数和 \(G(x)\)，给出它在 \(x\le10^6\) 上的实际数值，并说明为什么只要一侧的上界就够了。后面几页讲这条路线怎样设法得到这个上界。

## 误差的大小就是零点的实部

记 \(\Lambda\) 为 [[von-mangoldt-function]]，\(\psi(x)=\sum_{n\le x}\Lambda(n)\)（[[chebyshev-functions]]）。[[explicit-formula]]把素数一侧写成零点一侧：
\[
\psi_0(x)=x-\sum_\rho\frac{x^\rho}{\rho}-\log2\pi-\tfrac12\log\bigl(1-x^{-2}\bigr),
\]
零点和按 \(|\operatorname{Im}\rho|<T\) 截断后令 \(T\to\infty\)。主项 \(x\) 来自 \(s=1\) 处的极点；每个零点 \(\rho=\beta+i\gamma_\rho\) 贡献一个振幅为 \(x^\beta/|\rho|\)、在 \(\log x\) 上以频率 \(\gamma_\rho\) 振荡的项。所以误差 \(\psi(x)-x\) 的指数就是零点实部的上确界 \(\Theta\)：对每个 \(\varepsilon>0\) 有 \(\psi(x)-x=O(x^{\Theta+\varepsilon})\)，而对任何 \(\theta<\Theta\)，\(O(x^\theta)\) 都不成立。零点关于直线 \(\operatorname{Re}s=\tfrac12\) 对称，所以 \(\Theta\ge\tfrac12\)；[[riemann-hypothesis]]说的正是 \(\Theta=\tfrac12\)，它等价于 \(\psi(x)=x+O(\sqrt x\log^2x)\)（[[rh-and-prime-error]]）{{status:classical}}。在 \(73.2\le x\le10^7\) 上，\(|\psi(x)-x|\) 始终小于 RH 给出的显式界 \(\sqrt x\log^2x/8\pi\)（[计算一栏](#/computations?at=psi-bound)）。

## 平滑的素数和

直接处理 \(\psi\) 不方便：它的零点和只条件收敛。整条路线改用一个平滑的统计量
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x ,
\]
其中 \(\gamma\) 是 Euler 常数（[[smoothed-chebyshev-functions]]）。权 \((x/n-1)_+\) 是一个斜坡：\(n\) 小时大，到 \(n=x\) 降为 0。减去的两项是第一项的主项，所以 \(G\) 是一个余项。斜坡的 Mellin 变换是 \(n^{-s}/(s(s-1))\)，于是对 \(\operatorname{Re}s>1\)
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}
\]
（[[mellin-transform-chebyshev]]）。后两项恰好消去 \(s=1\) 处极点的主部；剩下的极点在 \(\zeta\) 的零点（单零点处留数为 \(-1/(\rho(\rho-1))\)）、\(s=0\) 与平凡零点处。移动积分线得到
\[
G(x)=\log2\pi-\sum_\rho\frac{x^\rho}{\rho(\rho-1)}+O(x^{-2}).
\]
因子 \(\rho(\rho-1)\) 使零点和绝对收敛，这就是平滑的好处 {{status:classical}}。若一切零点都在临界线上，则 \(|\rho(\rho-1)|=\rho(1-\rho)=\tfrac14+\gamma_\rho^2\)，而 \(\sum_\rho1/(\rho(1-\rho))=2+\gamma-\log4\pi=0.0461\ldots\)，所以对充分大的 \(x\)
\[
|G(x)-\log2\pi|\le0.0462\sqrt x .
\]
反过来，一个实部 \(\beta>\tfrac12\) 的零点贡献一个大小为 \(x^\beta\) 的项。这个统计量在讲解析框架的[平滑 Chebyshev 函数](#/book/s-chebyshev)一章中有完整的讨论。

## 数值

按定义直接求和，得到下表；\(\log2\pi=1.838\)。

| \(x\) | \(G(x)\) | \(\lvert G(x)-\log2\pi\rvert\) | \(0.0462\sqrt x\) | \(G(x)/\sqrt x\) |
|---|---|---|---|---|
| \(10^3\) | 1.531 | 0.307 | 1.46 | 0.0484 |
| \(10^4\) | 1.749 | 0.089 | 4.62 | 0.0175 |
| \(10^5\) | 3.671 | 1.834 | 14.61 | 0.0116 |
| \(10^6\) | 11.040 | 9.203 | 46.20 | 0.0110 |

\(G\) 始终远在 \(\pm0.0462\sqrt x\) 之内。表中的数由[计算一栏](#/computations?at=toy-finite-field)的玩具计算给出，后三个与一份导读独立算出的值相同。

这与 RH 相容，却什么也证明不了。数值验证表明，偏离临界线的零点（如果有）高度都超过 \(3\cdot10^{12}\)（[[numerical-verification-rh]]）。这样一个零点 \(\rho=\beta+i\gamma_\rho\) 的项大约是 \(x^\beta/\gamma_\rho^2\)，要到 \(x^{\beta-1/2}>\gamma_\rho^2\) 才压过 \(\sqrt x\)；当 \(\beta-\tfrac12=0.1\) 时，这要求 \(x>10^{249}\)。

![归一化的平滑素数和在十到一千万之间的取值](figures/g-normalised.svg)

*图：\(R(x)=\bigl(G(x)-\log2\pi+T(x)\bigr)/\sqrt x\) 在 \(10\le x\le10^7\) 上的取值（对数横轴），\(T(x)\) 是平凡零点的贡献；虚线是 RH 下的界 \(\pm(2+\gamma-\log4\pi)\)。\(|R|\) 的最大值是 0.0227，不到界的一半。见[计算一栏](#/computations?at=g-function-bound)。*

## 一侧的界就够

一个偏离临界线的零点与它的共轭零点合起来，给出 \(x\) 的一个实值振荡函数，振幅是 \(x^\beta\)，正负都取到。所以它应当使 \(G(x)\) 在任意大的 \(x\) 处超过 \(+cx^\beta\)：单是一个上界就应当能排除它。这由 Landau 关于符号固定的函数的 Mellin 变换的定理保证（[[landau-nonnegative-coefficients]]）：若 \(0<\theta<1\)，并且对一切充分大的 \(x\) 有 \(G(x)\le x^\theta\)，则 \(\zeta\) 在 \(\operatorname{Re}s>\theta\) 中没有零点 {{status:classical}}。证明只需注意，\(\int_1^\infty\bigl(x^\theta-G(x)\bigr)x^{-s-1}\,dx\) 的被积函数终于非负，而这个积分在实轴 \(s>\theta\) 上没有奇点，因为 \(\zeta\) 在 \((0,1)\) 中没有实零点。

这条路线只能在稀疏的窗口 \([Y,Y^{3/2}]\) 上得到上界。带窗口的判据说明这也够：若有任意大的 \(Y\)，使 \(G(x)\le x^\theta\) 在整个 \([Y,Y^{3/2}]\) 上成立，结论不变（[[windowed-landau-criterion]]）。它用 Mellin 变换的高阶导数代替 Landau 定理，有完整的文字证明 {{status:reconstruction}}。于是要证明 RH，只需对每个 \(\varepsilon>0\) 找到任意大的 \(Y\)，使 \(G(x)\le x^{1/2+\varepsilon}\) 在整个窗口上成立；零点关于 \(\tfrac12\) 对称，右边没有零点，左边也就没有。这条路线声称用算术方法给出这样的上界，并对 Dirichlet 特征给出类似的上界 {{status:reconstruction}}；任何数值计算都替代不了它。[下一页](#/ideas-why-hard)讲为什么这一步一直被认为很难，[从 zeta 函数到整个特征族](#/ideas-family)一页讲判据怎样推广到一族特征。

## 出处

- 显式公式与误差的关系：Davenport 2000（*Multiplicative Number Theory*）第 17 章；Ingham 1932；Landau 关于符号固定的 Dirichlet 积分的定理：Landau 1905，Montgomery–Vaughan 2007 §15.1。
- \(G\)、它的 Mellin 变换、显式公式、常数 \(0.0462\)、一侧判据与窗口判据的陈述，以及 \(G(10^4)\)、\(G(10^5)\)、\(G(10^6)\) 的数值：[\(\zeta\) 情形导读](#/paper/paper-rubinstein-zeta) §I.0–I.1（2026-11-21 工作稿，M. O. Rubinstein 主持，AI 执笔）。
- 主线论文（[paper-adriazola-route](#/paper/paper-adriazola-route)）§1.1（\(G\) 的定义与单侧窗口界 Result 1）、§2.1 与 §2.6（显式公式与数值图）。
- [架构导读](#/paper/paper-naskrecki-guide) §2：同一个显式公式，并报告 \(10\le y\le10^7\) 时 \(|G(y)-\log2\pi|<0.023\sqrt y\)，与本书的计算一致。
- [文献归属笔记](#/paper/paper-zhang-ihes) §1.2 与 §2.1：\(G\) 作为一阶 Riesz 均值的来历，平滑显式公式归于 Guinand 与 Weil。
- 偏离临界线的零点的高度下界：见 [[numerical-verification-rh]] 一页的出处。
- 数值：本书的玩具计算 `scripts/computations/toy_finite_field.py` 第 3 部分；归一化的 \(G\) 算到 \(10^7\)：`scripts/computations/landau_g.py`；\(\psi\) 的误差：`scripts/computations/psi_bound.py`。
