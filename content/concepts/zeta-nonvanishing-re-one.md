## 陈述

定理。对一切实数 \(t\neq0\)，\(\zeta(1+it)\neq0\)。因此 \(\zeta\) 在闭半平面 \(\operatorname{Re}s\ge1\) 上除极点 \(s=1\) 外没有零点。

在 \(\operatorname{Re}s>1\) 中，不为零是[[euler-product]]的直接推论（[[critical-strip-line]]，命题 1）。在直线 \(\operatorname{Re}s=1\) 上 Euler 乘积不再收敛，需要真正的论证。下面的证明只用到 \(\sigma>1\) 处的 Euler 乘积，再令 \(\sigma\to1^+\)。

## 证明

对一切实数 \(\theta\)，
\[
3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0 .
\]
设 \(\sigma>1\)。由 Euler 乘积，\(\log\zeta(s)=\sum_p\sum_{k\ge1}\frac1k p^{-ks}\)，级数绝对收敛，取对数的分支使它在实轴上为实数。取实部得
\[
\log|\zeta(\sigma+it)|=\sum_p\sum_{k\ge1}\frac{p^{-k\sigma}}{k}\cos(kt\log p),
\]
于是
\[
\log\bigl(\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\bigr)=\sum_p\sum_{k\ge1}\frac{p^{-k\sigma}}{k}\bigl(3+4\cos(kt\log p)+\cos(2kt\log p)\bigr)\ge0,
\]
即对一切 \(\sigma>1\) 与实数 \(t\)，
\[
\zeta(\sigma)^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\ge1 .
\]
假设 \(\zeta(1+it)=0\)，\(t\neq0\)。当 \(\sigma\to1^+\) 时：\((\sigma-1)\zeta(\sigma)\to1\)，所以 \(\sigma\) 充分接近 \(1\) 时 \(\zeta(\sigma)^3\le2(\sigma-1)^{-3}\)；\(\zeta\) 在 \(1+it\) 处全纯且为零，所以 \(|\zeta(\sigma+it)|\le C(\sigma-1)\)；\(1+2it\neq1\)，\(\zeta\) 在 \(1+2it\) 附近全纯，所以 \(|\zeta(\sigma+2it)|\le C'\)。左边因此不超过 \(2C^4C'(\sigma-1)\)，趋于 \(0\)，与不等式矛盾。

## 直观理解

权重 \(3,4,1\) 的来历可以这样看。设 \(\zeta\) 在 \(1+it\) 有 \(m\) 阶零点。由于 \(k\ge2\) 的项之和有界，\(\sum_pp^{-\sigma}=\log\frac1{\sigma-1}+O(1)\)，而 \(\log|\zeta(\sigma+it)|=m\log(\sigma-1)+O(1)\) 给出
\[
\sum_pp^{-\sigma}\cos(t\log p)=-m\log\frac1{\sigma-1}+O(1).
\]
以 \(p^{-\sigma}\) 为权重，\(\cos(t\log p)\) 的加权平均因此趋于 \(-m\)。余弦不小于 \(-1\)，所以 \(m=1\)，并且平均值趋于 \(-1\)：权重几乎全部落在 \(p^{-it}\approx-1\) 的素数上。由凸性，\(\cos(2t\log p)=2\cos^2(t\log p)-1\) 的加权平均不小于 \(2\cdot(\text{平均})^2-1\to1\)，于是 \(\log|\zeta(\sigma+2it)|\to+\infty\)，仿佛 \(1+2it\) 是极点，这不可能。

上面的推理也说明，任何非负的三角多项式 \(a_0+a_1\cos\theta+a_2\cos2\theta\)（\(a_2\ge0\)）只要满足 \(a_1>a_0\) 就能用：乘积 \(\zeta(\sigma)^{a_0}|\zeta(\sigma+it)|^{a_1}|\zeta(\sigma+2it)|^{a_2}\) 不小于 \(1\)，而零点会使它像 \((\sigma-1)^{a_1-a_0}\) 那样趋于零。\(2(1+\cos\theta)^2\) 是满足这些条件的最简单的选择。

## 例子

恒等式可以直接展开验证：\(2(1+\cos\theta)^2=2+4\cos\theta+2\cos^2\theta=3+4\cos\theta+\cos2\theta\)。在 \(\theta=\pi\) 处取等号 \(3-4+1=0\)；在 \(\theta=\pi/2\) 处值为 \(2\)。

取 \(t=14.134725\)（这是 \(\zeta\) 第一个非平凡零点的虚部，在这个高度上 \(|\zeta(1+it)|\) 比较小）。数值上
\[
\begin{array}{cccc}
\sigma & \zeta(\sigma) & |\zeta(\sigma+it)| & \zeta(\sigma)^3|\zeta(\sigma+it)|^4|\zeta(\sigma+2it)|\\
1.1 & 10.584 & 0.3771 & 44.35\\
1.01 & 100.58 & 0.3315 & 2.38\times10^4\\
1.001 & 1000.58 & 0.3267 & 2.22\times10^7
\end{array}
\]
\(|\zeta(\sigma+2it)|\) 在三行中分别约为 \(1.849\)、\(1.938\)、\(1.948\)。\(|\zeta(\sigma+it)|\) 趋于非零的极限 \(|\zeta(1+it)|\approx0.3262\)，乘积像 \((\sigma-1)^{-3}\) 那样增长：\(\sigma-1\) 每缩小十倍，乘积增大的倍数从约 \(537\) 接近 \(1000\)。若 \(\zeta(1+it)=0\)，第二列会以 \(\sigma-1\) 的速度趋于零，乘积就会像 \(\sigma-1\) 那样趋于零。

直线 \(\operatorname{Re}s=1\) 上的几个值：\(|\zeta(1+i)|\approx1.095\)，\(|\zeta(1+10i)|\approx1.395\)，\(|\zeta(1+100i)|\approx1.634\)。定理本身不给出 \(|\zeta(1+it)|\) 的下界；用同一个不等式加上 \(\zeta\) 在直线附近的增长估计，可以得到 \(1/\zeta(1+it)=O(\log|t|)\)（\(|t|\ge2\)）。

## 在本问题中的作用

这条定理是素数定理的关键输入。对 \(\operatorname{Re}s>1\)，
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1},
\]
右边能连续延拓到直线 \(\operatorname{Re}s=1\) 上，当且仅当 \(\zeta\) 在这条直线上没有零点；Tauber 型定理（Wiener–Ikehara）由这种边界上的正则性推出 \(\psi(x)\sim x\)，即[[prime-number-theorem]]。同一个三角多项式加上 \(\zeta'/\zeta\) 的部分分式（[[hadamard-product]]）给出定量的加强：存在 \(c>0\)，使 \(\zeta(\sigma+it)\neq0\) 对 \(\sigma\ge1-c/\log(|t|+2)\) 成立（[[zero-free-region-zeta]]），这是素数定理误差项的来源。它离黎曼猜想还很远：无零点区域的宽度随 \(|t|\) 趋于零。

对 Dirichlet 特征 \(\chi\) 有同样的结论（[[l-nonvanishing-re-one]]），证明用 \(L(\sigma,\chi_0)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\)，\(\chi_0\) 是同模的主特征。论证在一种情形失效：\(\chi\) 是非主的实特征而 \(t=0\)，这时 \(\chi^2\) 是主特征，\(L(\sigma,\chi^2)\) 在 \(\sigma\to1\) 时有极点。\(L(1,\chi)\neq0\) 要用别的方法证明，它是 Dirichlet 素数定理的核心。主特征的 \(L\) 函数在 \(s=1\) 处是极点，不在讨论之列。

在主线中，这条定理及其 Dirichlet 版本用在[[one-sided-criterion]]里：那里的函数 \(E_\psi\)（\(\psi\) 为主特征时是 \((s-1)L(s,\psi)\)，否则是 \(L(s,\psi)\)）在 \(\operatorname{Re}s\ge1\) 上没有零点，所以由它们的对数导数组成的 \(G_q\) 在 \(\operatorname{Re}s\ge1\) 上全纯。[[choice-of-d]] 的命题 4 也用它：零点满足 \(\operatorname{Re}s<1\)，所以落在三线定理所用的带 \(\tfrac12\le\operatorname{Re}s\le2\) 中。余项的素数定理用的是它的定量加强，即 \(\operatorname{Re}s=1\) 附近的无零点区域（[[one-sided-bound]]，定理 4）。从半平面上不为零推出各条最终陈述的推导不用这条定理；反过来，临界线形式加上这条定理又给出半平面形式，所以这两种形式等价（[[endgame-reduction]]）。

## 出处

- Titchmarsh 1986：\(\zeta(1+it)\neq0\) 的证明与 \(1/\zeta(1+it)=O(\log|t|)\)。3–4–1 不等式的论证出自 Mertens（1898）。
- Davenport 2000：\(L(1+it,\chi)\neq0\)、\(L(1,\chi)\neq0\) 与零点区域。
- Liu，*The Rhythm of Primes*，引理 4.6（第 17 页），定理 6.3（第 22 页），命题 B.12（第 462 页）。
- Lean，commit `72fead10`：`New.entireL_ne_zero`（`Lib/Analytic/EntireLFunction.lean`），它用 Mathlib 的 `DirichletCharacter.LFunction_ne_zero_of_one_le_re`；Mathlib 的 `riemannZeta_ne_zero_of_one_le_re`。
- 表中的数值用 mpmath 计算。
