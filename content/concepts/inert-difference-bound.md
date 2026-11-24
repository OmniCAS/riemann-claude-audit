## 陈述

[[inert-prime-identity|惰性素数恒等式]]把一个二次域上的可除性变成差 \(G-G_\chi\)。差的单侧上界能推出什么，由下面的命题回答。记 \(m_\zeta(s)\) 为 \(\zeta\) 在 \(s\) 处零点的阶，\(m_\chi(s)\) 为 \(L(s,\chi)\) 在 \(s\) 处零点的阶（不是零点时为 \(0\)）。

命题（差的上界）。设 \(\chi_1,\dots,\chi_N\) 是非主 Dirichlet 特征，\(w_i>0\)，\(\sum_iw_i=1\)，\(0\le\theta<1\)，\(\lambda>1\)，\(C>0\)。假设

1. 对每个 \(i\) 与每个实数 \(\beta\in(\theta,1)\)，\(L(\beta,\chi_i)\ne0\)；
2. 对任意大的 \(Y\)，\(G(x)-\sum_iw_iG_{\chi_i}(x)\le Cx^\theta\) 对一切 \(x\in[Y,Y^\lambda]\) 成立。

则对每个 \(\operatorname{Re}s>\theta\)、\(s\ne1\)，
\[
m_\zeta(s)=\tfrac12\sum_iw_i\bigl(m_{\chi_i}(s)+m_{\bar\chi_i}(s)\bigr).
\]

对一个实特征 \(\chi\)（\(N=1\)），结论是：在 \(\operatorname{Re}s>\theta\) 中，\(\zeta\) 的零点恰好是 \(L(s,\chi)\) 的零点，阶数相同。它不排除零点。

## 证明

令 \(H=G-\sum_iw_iG_{\chi_i}\)。由 [[mellin-transform-chebyshev]]，对 \(\operatorname{Re}s>2\)
\[
\int_1^\infty H(x)x^{-s-1}\,dx=A(s):=F(s)-\tfrac12\sum_iw_i\bigl(F_{\chi_i}(s)+F_{\bar\chi_i}(s)\bigr),
\]
\(A\) 在 \(\mathbb C\) 上亚纯，在 \(s=1\) 处全纯；在 \(\operatorname{Re}s>0\) 中，\(F\) 与 \(F_\chi\) 的极点都是单极点，在 \(\rho\) 处的留数是零点的阶除以 \(\rho(1-\rho)\)。所以 \(A\) 在 \(\rho\) 处的留数是
\[
\frac{d_\rho}{\rho(1-\rho)},\qquad d_\rho=m_\zeta(\rho)-\tfrac12\sum_iw_i\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr).
\]
令 \(Z=\{\rho:\operatorname{Re}\rho>0,\ d_\rho\ne0\}\)。在 \(d_\rho=0\) 的点上奇异部分相消，\(A\) 全纯，所以 \(A\) 在 \(\{\operatorname{Re}s>0\}\setminus Z\) 上全纯；\(Z\) 包含在有限个整函数的零点集里，没有聚点；由[[smoothed-chebyshev-functions]]的命题 1(d)，\(|H(x)|\le Bx^2\)。

[[windowed-landau-pole-data|窗口上的单侧界定理]]的证明只在一处用到实极点处留数的符号：第六步中的实极点 \(\beta\) 满足 \(\beta>\theta\)。因此只需检查 \(Z\) 中满足 \(\rho>\theta\) 的实点。这样的 \(\rho\) 落在 \((\theta,1)\) 中（\(L\) 函数在 \(\operatorname{Re}s\ge1\) 上没有零点，[[l-nonvanishing-re-one]]），会是 \(\zeta\)、某个 \(L(\cdot,\chi_i)\) 或 \(L(\cdot,\bar\chi_i)\) 的实零点。\(\zeta\) 在 \((0,1)\) 中没有零点，因为 \((1-2^{1-\beta})\zeta(\beta)=\sum_n(-1)^{n-1}n^{-\beta}>0\)；对实数 \(\beta\)，\(L(\beta,\bar\chi_i)=\overline{L(\beta,\chi_i)}\)，由假设 1 也不为零。所以 \(Z\) 中没有大于 \(\theta\) 的实点，关于实极点的条件空成立。假设 2 是窗口上的逐点上界，推出积分形式的假设，定理给出：\(Z\) 中每个点都满足 \(\operatorname{Re}\rho\le\theta\)，即 \(\operatorname{Re}\rho>\theta\) 时 \(d_\rho=0\)。

## 例子

差会抵消共同的零点。若 \(\zeta\) 与 \(L(s,\chi)\) 在 \(\rho_0\)（\(\operatorname{Re}\rho_0>\tfrac12\)）处都有单零点，则在显式公式中 \(G\) 与 \(G_\chi\) 各含一项 \(x^{\rho_0}/(\rho_0(1-\rho_0))\)，在差 \(G-G_\chi\) 中恰好相消；\(d_{\rho_0}=1-1=0\)，\(A\) 在 \(\rho_0\) 处没有极点。差的上界看不见这样的零点，命题也确实不排除它。

实零点的条件不能去掉。若 \(L(s,\chi)\) 在实数 \(\beta\in(\theta,1)\) 处有单零点而 \(\zeta(\beta)\ne0\)，则 \(d_\beta=-1\)，\(A\) 在 \(\beta\) 处的留数 \(-1/(\beta(1-\beta))\) 是负的，\(H=G-G_\chi\) 中相应的项是 \(-x^\beta/(\beta(1-\beta))\)：它是负的，与上界 \(H(x)\le Cx^\theta\) 完全相容。这正是[[windowed-landau-pole-data]]中 \(H(x)=-x^{0.8}\) 的情形。

数值上，\(d=7\) 时 \((G-G_\chi)(x)/\sqrt x\) 在 \(10^3\le x\le2\times10^6\) 上落在 \([-0.144,\,0.180]\) 中（[[inert-prime-identity]]）。如果这对一切大的 \(x\) 成立，并且 \(L(\beta,(\tfrac\cdot7))\) 在 \((\tfrac12,1)\) 中没有实零点，命题给出的也只是：\(\zeta\) 与 \(L(s,(\tfrac\cdot7))\) 在 \(\operatorname{Re}s>\tfrac12\) 中有同样的零点。

## 在本问题中的作用

这个命题说明为什么只用一个二次域不够：链给出的是 \(G-G_\chi\) 的上界，而差只能把 \(\zeta\) 的零点与 \(L(s,\chi)\) 的零点配平。所以最终的组装不用差。在宿主域上，[[balance-identity|平衡恒等式]]把可除性写成宿主 Galois 群全部特征上的组合；对平移的平均与对顶的求和使保留下来的特征都带正权重，得到正组合 \(G_{\operatorname{cyc}\psi}\)（[[level]]、[[core-inequality]]），带窗口的判据可以直接作用于它（[[windowed-landau-criterion]]）。剩下的扭特征 \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) 用绝对值估计，由辅助素数对 \((q,d)\) 的选择控制（[辅助素数对](#/book/h-primes)）。

## 出处

- paper-adriazola-route §5.1 Corollary 5.2 及其证明，以及其后关于最终组装使用正组合的说明。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean`（`PoleData`，带窗口判据所用的极点数据）。
