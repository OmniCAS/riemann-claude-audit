## 陈述

命题。设 \(\chi\) 是非主 Dirichlet 特征，\(G\)、\(\widehat G_\chi\)、\(G_\chi\) 是[[smoothed-chebyshev-functions]]。对 \(\operatorname{Re}s>1\)，下列积分绝对收敛，且
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=F(s):=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1},
\]
\[
\int_1^\infty \widehat G_\chi(x)\,x^{-s-1}\,dx=F_\chi(s):=-\frac{L'}{L}(s,\chi)\,\frac1{s(s-1)}+\frac{L'}{L}(1,\chi)\,\frac1{s-1},
\]
\[
\int_1^\infty G_\chi(x)\,x^{-s-1}\,dx=\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr).
\]
\(F\) 与 \(F_\chi\) 在 \(\mathbb C\) 上亚纯，在 \(s=1\) 处全纯。在半平面 \(\operatorname{Re}s>0\) 中，\(F\) 的极点恰好是 \(\zeta\) 的零点，\(F_\chi\) 的极点恰好是 \(L(s,\chi)\) 的零点；它们都是单极点，在 \(m\) 阶零点 \(\rho\) 处的留数是
\[
\operatorname*{Res}_{s=\rho}F=-\frac{m}{\rho(\rho-1)}=\frac{m}{\rho(1-\rho)}\neq0,
\]
\(F_\chi\) 在 \(L(s,\chi)\) 的 \(m\) 阶零点处的留数由同一公式给出。于是 \(G_\chi\) 的变换在 \(\operatorname{Re}s>0\) 中的极点是 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点，也就是 \(L(s,\chi)\) 的零点 \(\rho\) 与它们的共轭 \(\bar\rho\)，在 \(\rho\) 处的留数是 \(\bigl(m_\chi(\rho)+m_{\bar\chi}(\rho)\bigr)/\bigl(2\rho(1-\rho)\bigr)\)，其中 \(m_\chi(\rho)\) 是 \(L(s,\chi)\) 在 \(\rho\) 的零点阶数（不是零点时为 \(0\)）。

两个公式可以统一写成
\[
F_\chi(s)=-\frac{\dfrac{g'}{g}(s)-s\,\dfrac{g'}{g}(1)+k\,(1-s)}{s(s-1)},
\]
对非主特征取 \(g(s)=L(s,\chi)\)、\(k=0\)；对 \(\zeta\) 取整函数 \(g(s)=(s-1)\zeta(s)\)（\(g(1)=1\)，\(g'(1)=\gamma\)）、\(k=1\)。分子在 \(s=1\) 处为零，所以 \(s=1\) 处的全纯性一目了然。

## 证明

第一步，单项的积分。对 \(\operatorname{Re}s>1\) 与 \(n\ge1\)，
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac{n^{1-s}}{n(s-1)}-\frac{n^{-s}}s=\frac{n^{-s}}{s(s-1)},
\]
又 \(\int_1^\infty x\log x\cdot x^{-s-1}\,dx=\frac1{(s-1)^2}\)，\(\int_1^\infty x\cdot x^{-s-1}\,dx=\frac1{s-1}\)。

第二步，交换求和与积分。写 \(\sum_{n\le x}\Lambda(n)\chi(n)(x/n-1)=\sum_{n\ge1}\Lambda(n)\chi(n)(x/n-1)_+\)。令 \(\sigma=\operatorname{Re}s>1\)。由第一步，
\[
\sum_n\Lambda(n)\int_1^\infty\Bigl(\frac xn-1\Bigr)_+x^{-\sigma-1}\,dx=\frac1{\sigma(\sigma-1)}\sum_n\Lambda(n)n^{-\sigma}<\infty,
\]
所以由 Fubini 定理可以逐项积分，得到 \(\frac1{s(s-1)}\sum_n\Lambda(n)\chi(n)n^{-s}=-\frac{L'}{L}(s,\chi)\frac1{s(s-1)}\)（[[log-derivative-l]]）。加上线性项与 \(x\log x\) 项的积分就是 \(F\) 与 \(F_\chi\)。\(G_\chi\) 的公式由 \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\) 得到。

第三步，亚纯性与 \(s=1\)。\(\zeta\) 与 \(L(s,\chi)\) 在 \(\mathbb C\) 上亚纯（[[analytic-continuation]]），所以 \(F\)、\(F_\chi\) 亦然。在 \(s=1\) 附近，\(\zeta(s)=\frac1{s-1}+\gamma+O(s-1)\) 给出 \(-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\)，而 \(\frac1{s(s-1)}=\frac1{s-1}-1+O(s-1)\)。相乘，
\[
-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}=\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}+O(1),
\]
后两项正好消去这个主部。对非主特征，\(L(1,\chi)\neq0\)，\(-\frac{L'}{L}(s,\chi)\) 在 \(s=1\) 全纯，第一项在 \(s=1\) 的主部是 \(-\frac{L'}{L}(1,\chi)\frac1{s-1}\)，被第二项消去。

第四步，\(\operatorname{Re}s>0\) 中的极点。\(\frac1{s(s-1)}\) 在 \(\operatorname{Re}s>0\) 中只有 \(s=1\) 一个极点，已经处理。其余的极点来自 \(-g'/g\)，即 \(g\) 的零点。在 \(m\) 阶零点 \(\rho\) 处 \(\frac{g'}{g}(s)=\frac m{s-\rho}+(\text{全纯})\)，而 \(\rho\neq0,1\)，所以 \(F_\chi\) 在 \(\rho\) 处是单极点，留数 \(-m/(\rho(\rho-1))\)，不为零。\(G_\chi\) 的变换是两个这样的函数的平均；\(L(s,\bar\chi)\) 的零点是 \(L(s,\chi)\) 的零点的共轭（[[smoothed-chebyshev-functions]] 命题 1(c)），两项的留数只能相加，不能相消，因为阶数都非负。

## 例子

数值核对。在 \(s=2\)，\(\frac{\zeta'}{\zeta}(2)\approx-0.569961\)，所以 \(F(2)=-\tfrac12\frac{\zeta'}{\zeta}(2)-1+(1+\gamma)\approx0.862196\)。另一方面，在区间 \([n,n+1)\) 上 \(G(x)=x\,A(n)-\psi(n)-x\log x+(1+\gamma)x\)，其中 \(A(n)=\sum_{m\le n}\Lambda(m)/m\)，所以 \(\int_n^{n+1}G(x)x^{-3}\,dx\) 有闭式。对 \(n<2\cdot10^6\) 求和得 \(\int_1^{2\cdot10^6}G(x)x^{-3}\,dx\approx0.8621962\)，与 \(F(2)\) 的差约 \(4.4\times10^{-13}\)。在 \(s=\tfrac32\)，\(F(\tfrac32)\approx1.161412\)，截断积分与它相差约 \(7.4\times10^{-10}\)。两个差都与尾部 \(\int_{2\cdot10^6}^\infty G(x)x^{-s-1}\,dx\) 的大小相符。

留数。\(\zeta\) 的第一个零点 \(\rho_1=\tfrac12+14.134725\,i\) 处，\(\rho_1(1-\rho_1)=\tfrac14+14.134725^2\approx200.04\)，留数约为 \(0.0049990\)，是一个正实数：临界线上的零点满足 \(\rho(1-\rho)=|\rho|^2\)。对 \(\chi_{-4}\)，\(L(s,\chi_{-4})\) 的第一个零点是 \(\tfrac12+6.020949\,i\)；\(\chi_{-4}\) 是实特征，\(m_\chi=m_{\bar\chi}\)，所以 \(G_{\chi_{-4}}\) 的变换在这里的留数是 \(1/(\tfrac14+6.020949^2)\approx0.02740\)。一个假想的实零点 \(\beta\in(0,1)\) 的留数 \(m/(\beta(1-\beta))\) 是正的，这个符号在后面起决定作用。

## 在本问题中的作用

这个命题把“\(G\) 有多大”的问题变成“\(F\) 在哪里有极点”的问题：零点变成单极点，留数有显式公式，而减去的主项保证 \(s=1\) 不是极点。[[chebyshev-normalisation-heuristic]] 用它证明 \(G(x)=O(x^\theta)\) 排除 \(\operatorname{Re}s>\theta\) 中的零点；[[windowed-landau-criterion]] 用它把正组合 \(G+\sum_iw_iG_{\chi_i}\) 变成满足[[windowed-landau-pole-data]]假设的函数：极点是单的，实极点处的留数是正的。证明路线只用到这个 Mellin 恒等式与极点的位置和留数，不用显式公式。窗口定理只用到 \(\operatorname{Re}s>2\) 上的积分表示，在那里粗界 \(|G_\chi(x)|\le Cx^2\) 已经保证绝对收敛。

## 出处

- Titchmarsh 1986：\(\zeta\) 在 \(s=1\) 的 Laurent 展开；Davenport 2000：\(L'/L\) 的部分分式与零点处的留数。
- paper-adriazola-route §2.1，式 (2.3)–(2.5)。
- paper-rubinstein-zeta §I.1，式 (I.3)。
- paper-kramer-unpacking §§2.1–2.2、§2.5。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/MellinRamp.lean`（`mellin_ramp`）、`mellinGchiOfNeOne.lean`（`mellin_Gchi_of_ne_one`）、`mellinGchiModOne.lean`（`mellin_Gchi_modOne`）、`poleData.lean`（`poleData_abstract`，统一的写法；`poleData_char`）。
- 数值：\(\zeta'/\zeta\) 由 mpmath 算出；截断积分对不超过 \(2\cdot10^6\) 的素数幂按区间闭式求和，30 位精度。
