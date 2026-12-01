## 陈述

对 \(T>0\)，记 \(N(T)\) 为虚部满足 \(0<\gamma\le T\) 的非平凡零点 \(\rho=\beta+i\gamma\) 的个数，按重数计。

定理（Riemann–von Mangoldt 公式）。当 \(T\ge2\) 时，
\[
N(T)=\frac T{2\pi}\log\frac T{2\pi}-\frac T{2\pi}+\frac78+S(T)+O\Bigl(\frac1T\Bigr),\qquad S(T)=O(\log T).
\]
这里当 \(T\) 不是零点的虚部时，\(S(T)=\frac1\pi\arg\zeta(\tfrac12+iT)\)，辐角从 \(\arg\zeta(2)=0\) 出发，沿折线 \(2\to2+iT\to\tfrac12+iT\) 连续变化得到。特别地 \(N(T)=\frac T{2\pi}\log\frac T{2\pi}-\frac T{2\pi}+O(\log T)\)。

更精确地，令 \(\vartheta(T)\) 为 \(\pi^{-iT/2}\Gamma(\tfrac14+\tfrac{iT}2)\) 的辐角，取 \(\vartheta(0)=0\) 并连续变化，则对不是零点虚部的 \(T>0\) 有恒等式
\[
N(T)=\frac{\vartheta(T)}\pi+1+S(T).
\]
\(\vartheta\) 也出现在下一节的[[hardy-z-function]]中。

推论。\(N(T+1)-N(T)=O(\log T)\)；高度 \(T\) 附近相邻零点的平均间距是 \(2\pi/\log\frac T{2\pi}\)；\(\sum_\rho|\rho|^{-1}\) 发散，而对每个 \(\varepsilon>0\)，\(\sum_\rho|\rho|^{-1-\varepsilon}\) 收敛。

## 证明

设 \(T\) 不是零点的虚部，\(R\) 是以 \(2,\ 2+iT,\ -1+iT,\ -1\) 为顶点的矩形。由[[critical-strip-line]]，\(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) 是整函数，它在 \(R\) 内的零点恰好是 \(0<\gamma<T\) 的非平凡零点；\(\xi\) 在实轴上取正值（它是实的、没有实零点，且 \(\xi(0)=\tfrac12\)）。由辐角原理，\(2\pi N(T)\) 等于沿 \(\partial R\) 一周 \(\arg\xi\) 的变化。底边上辐角不变。由 \(\xi(s)=\xi(1-s)=\overline{\xi(1-\bar s)}\)，左半条路径 \(\tfrac12+iT\to-1+iT\to-1\) 上的变化等于右半条路径 \(L:\ 2\to2+iT\to\tfrac12+iT\) 上的变化，所以 \(\pi N(T)=\Delta_L\arg\xi(s)\)。

写 \(\xi(s)=(s-1)\pi^{-s/2}\Gamma(\tfrac s2+1)\zeta(s)\)，逐个因子计算沿 \(L\) 的辐角变化：\(\Delta_L\arg(s-1)=\arg(-\tfrac12+iT)=\tfrac\pi2+O(1/T)\)；\(\Delta_L\arg\pi^{-s/2}=-\tfrac T2\log\pi\)；由 Stirling 公式（[[gamma-function]]），
\[
\Delta_L\arg\Gamma(\tfrac s2+1)=\operatorname{Im}\log\Gamma(\tfrac54+\tfrac{iT}2)=\frac T2\log\frac T2-\frac T2+\frac{3\pi}8+O\Bigl(\frac1T\Bigr);
\]
最后 \(\Delta_L\arg\zeta(s)=\pi S(T)\)。相加后除以 \(\pi\)，得到定理中的公式。在 \(s=\tfrac12+iT\) 处 \((s-1)\cdot\tfrac s2=-\tfrac12(\tfrac14+T^2)<0\)，所以前三个因子之积的辐角是 \(\vartheta(T)+\pi\)，这给出恒等式 \(N(T)=\vartheta(T)/\pi+1+S(T)\)。

余下要证 \(S(T)=O(\log T)\)。沿竖直段 \(2\to2+iT\)，\(\operatorname{Re}\zeta(2+it)\ge1-\sum_{n\ge2}n^{-2}=2-\zeta(2)>0\)，辐角的变化小于 \(\pi/2\)。沿水平段要用[[hadamard-product]]给出的部分分式：对 \(-1\le\sigma\le2\)，
\[
\frac{\zeta'}{\zeta}(\sigma+iT)=\sum_{|\gamma-T|<1}\frac1{\sigma+iT-\rho}+O(\log T),
\]
并且满足 \(|\gamma-T|<1\) 的零点只有 \(O(\log T)\) 个。对 \(\sigma\) 从 \(2\) 到 \(\tfrac12\) 积分虚部：每个 \(\tfrac1{s-\rho}\) 项对应 \(\arg(s-\rho)\) 的变化，不超过 \(\pi\)；余项贡献 \(O(\log T)\)。所以 \(S(T)=O(\log T)\)。推论中的前两条是 \(N(T)\) 公式的直接结果；由部分求和，\(\sum_{0<\gamma\le T}\gamma^{-1}\asymp\log^2T\)，而 \(\sum_{\gamma>0}\gamma^{-1-\varepsilon}=\int_1^\infty t^{-1-\varepsilon}dN(t)\) 收敛。

## 例子

在 \(T=100\) 处，\(T/2\pi\approx15.9155\)，\(\log(T/2\pi)\approx2.76730\)，主项为
\[
15.9155\times2.76730-15.9155+0.875\approx29.002 ,
\]
而 \(N(100)=29\)。下表比较主项与实际个数，\(S(T)\) 由恒等式 \(S(T)=N(T)-\vartheta(T)/\pi-1\) 算出：
\[
\begin{array}{ccccc}
T & 30 & 50 & 100 & 1000\\
\vartheta(T)/\pi+1 & 3.565 & 9.423 & 29.002 & 648.616\\
N(T) & 3 & 10 & 29 & 649\\
S(T) & -0.565 & 0.577 & -0.002 & 0.384
\end{array}
\]
沿折线直接追踪 \(\arg\zeta\) 得到的 \(S(30)\)、\(S(50)\)、\(S(100)\) 与表中一致。\(S(T)\) 在这些高度上都小于 \(1\)：它的增长极慢，\(O(\log T)\) 的界远非紧的。

零点的密度随高度缓慢增加。在 \(T=1000\) 附近平均间距约为 \(2\pi/\log(1000/2\pi)\approx1.24\)；实际上 \(N(900)=569\)，区间 \((900,1000]\) 中有 \(80\) 个零点，主项之差约为 \(79.87\)。高度 1000 以下的零点的计算见[计算一栏](#/computations?at=zeta-zeros-1000)。

## 在本问题中的作用

\(N(T)\) 的公式是关于零点的许多论证的基本输入。由推论，\(\prod_\rho(1-s/\rho)\) 不绝对收敛，所以 \(\xi\) 的乘积展开要带收敛因子 \(e^{s/\rho}\) 或把共轭零点配对（[[hadamard-product]]）；它也给出截断[[explicit-formula]]中零点和的大小，例如在[[riemann-hypothesis]]下 \(\sum_{|\gamma|\le T}|\rho|^{-1}=O(\log^2T)\)，由此得到 \(\psi(x)=x+O(\sqrt x\log^2x)\)。数值验证中，Hardy 函数的变号数出临界线上的零点，而 \(N(T)\) 的公式与 \(S(T)\) 的平均性质用来确认带中零点的总数，两者相等就证明了这一高度以下的零点都在线上（[[numerical-verification-rh]]）。零点的间距按 \(\frac{\log(T/2\pi)}{2\pi}\) 归一化后才能比较统计规律（[[pair-correlation-random-matrices]]），零密度估计则计数 \(\beta\ge\sigma\) 的零点，并与 \(N(T)\) 相比（[[zero-density-estimates]]）。在 RH 下，\(S(T)=O(\log T/\log\log T)\)。

对模 \(q\) 的本原特征 \(\chi\)，同样的方法给出 \(|\gamma|\le T\) 的零点个数 \(\frac T\pi\log\frac{qT}{2\pi}-\frac T\pi+O(\log qT)\)，以及局部的计数：满足 \(|\gamma-t|\le1\) 的零点有 \(O(\log(q(|t|+2)))\) 个。代码不数零点。[[choice-of-d]] 计数的是使某个扭在给定矩形中有零点的素数 \(d\)，它由 theta 级数的均值与三线定理得到，不用零点计数公式；单侧判据只用素数余项的变换的极点（[[one-sided-criterion]]）。本书对 [[existence-of-data]] 的定理 3（对数窗口中的素数）的证明经由 [[siegel-walfisz|Siegel–Walfisz 定理]]用到上面的局部计数：后者的证明用它界定截断显式公式中的零点和；代码则用 Newman 的围道方法证明这条定理。

## 出处

- Riemann（1859）陈述了这一公式；von Mangoldt（1895、1905）给出证明。
- Titchmarsh 1986；Davenport 2000；Edwards 1974：\(N(T)\)、\(S(T)\) 与 Dirichlet L 函数的零点计数。
- Lean，commit `72fead10`：代码中没有计数零点的声明；[[existence-of-data]] 的定理 3 是 `New.exists_prime_modEq_one_log_mem`（`Lib/Analytic/Primes.lean`），用 Newman 的方法证明。
- 表中的数值与 \(N(900)\) 用 mpmath 计算；\(N(1000)=649\) 见计算一栏。
