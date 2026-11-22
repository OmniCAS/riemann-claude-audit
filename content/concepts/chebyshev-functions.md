## 定义

对实数 \(x\)，**Chebyshev 函数**（Chebyshev functions）是
\[
\psi(x)=\sum_{n\le x}\Lambda(n)=\sum_{p^k\le x}\log p,\qquad \theta(x)=\sum_{p\le x}\log p ,
\]
\(\Lambda\) 是 [[von-mangoldt-function|von Mangoldt 函数]]，\(p\) 取素数，\(k\ge1\)。两者都是右连续的阶梯函数，\(x<2\) 时为 0，分别在素数幂与素数处跳 \(\log p\)。

**基本关系。**
- \(\psi(x)=\sum_{k\ge1}\theta(x^{1/k})\)，和中只有 \(k\le\log x/\log2\) 的项非零；所以 \(0\le\psi(x)-\theta(x)\le2\sqrt x\log x\)（\(x\ge1\)）。
- 对正整数 \(n\)：\(\theta(n)=\log\prod_{p\le n}p\)，\(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\)。
- 与素数计数 \(\pi(x)\) 的转换（[[partial-summation|分部求和]]）：对 \(x\ge2\)，
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]

**Chebyshev 的上下界。**
- 上界 \(\theta(x)\le x\log4\)（\(x\ge0\)）：\(m+1<p\le2m+1\) 的素数都整除 \(\binom{2m+1}{m}\le4^m\)，所以 \(\theta(2m+1)-\theta(m+1)\le m\log4\)，再归纳。
- 下界 \(\psi(n)\ge n\log2-\log(n+1)\)：每个 \(\binom nk\) 整除 \(\operatorname{lcm}(1,\dots,n)\)，而最大的 \(\binom nk\) 至少是 \(2^n/(n+1)\)。

用乘积的语言说：上界是 \(\prod_{p\le x}p\le4^x\)，下界是 \(\operatorname{lcm}(1,\dots,n)\ge2^n/(n+1)\)。

由这些得到 \(\psi(x)\asymp x\)。素数定理（[[prime-number-theorem]]）说 \(\psi(x)\sim x\)，等价于 \(\theta(x)\sim x\)，也等价于 \(\pi(x)\sim x/\log x\)。

## 直观理解

\(\psi\) 按“期望密度为 1”的权重数素数，所以它的自然比较对象是 \(x\) 本身，误差 \(\psi(x)-x\) 才是要研究的量。它比 \(\pi(x)\) 更适合解析方法，因为它的 Mellin 变换就是对数导数：\(\int_1^\infty\psi(x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s\)（[[mellin-transform]]、[[log-derivative-l]]）。\(\theta\) 去掉了素数幂，与 \(\psi\) 只差 \(\theta(\sqrt x)+\theta(x^{1/3})+\cdots\approx\sqrt x\)；这在 \(x\) 的尺度上无关紧要，但在 RH 关心的 \(\sqrt x\) 尺度上正是一个主项。由 \(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\)，素数定理也可以说成 \(\operatorname{lcm}(1,\dots,n)=e^{n(1+o(1))}\)。

Chebyshev 的整除论证只能把常数做到有限精度（上界常数 \(\log4\approx1.386\)，下界 \(\log2\approx0.693\)）：可除性与大小的比较总要损失一个常数因子。得到 \(\psi(x)\sim x\) 需要知道 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上没有零点（[[zeta-nonvanishing-re-one]]）。不过 Chebyshev 已经证明：若 \(\psi(x)/x\) 有极限，这个极限只能是 1，因为由 Mertens 估计 \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\)（[[mertens-estimates]]），任何别的极限都会让这个和的主项变成 \(c\log x\)。

图像上，\(\psi(x)-x\) 在每个素数幂处向上跳 \(\log p\)，两次跳跃之间以斜率 \(-1\) 下降。跳跃本身的大小只有 \(\log x\)，真正的问题是它们的累积：按[[explicit-formula|显式公式]]，累积误差是零点项 \(-x^\rho/\rho\) 的叠加。

## 例子

**\(x=10\)。** \(\psi(10)=\log(2^3\cdot3^2\cdot5\cdot7)=\log2520\approx7.832\)，\(2520=\operatorname{lcm}(1,\dots,10)\)；\(\theta(10)=\log(2\cdot3\cdot5\cdot7)=\log210\approx5.347\)。两者之差 \(\log12=\Lambda(4)+\Lambda(8)+\Lambda(9)\approx2.485\)，来自素数幂 \(4,8,9\)。Chebyshev 的界：\(\theta(10)\le10\log4\approx13.86\)，\(\psi(10)\ge10\log2-\log11\approx4.53\)，都成立。\(\pi(10)=4\)。

**两个界的论证在小数上。** 上界取 \(m=5\)：\((6,11]\) 中的素数是 \(7,11\)，而 \(\binom{11}5=462=2\cdot3\cdot7\cdot11\)，确实被 \(77\) 整除，又 \(462\le4^5=1024\)；所以 \(\theta(11)-\theta(6)=\log77\approx4.34\le5\log4\approx6.93\)。下界取 \(n=10\)：最大的二项式系数 \(\binom{10}5=252\) 整除 \(\operatorname{lcm}(1,\dots,10)=2520\)（商为 10），并且 \(252\ge2^{10}/11\approx93.1\)，所以 \(\psi(10)=\log2520\ge\log252\)。

**更大的 \(x\)**（直接筛出素数幂累加）：

| \(x\) | \(\psi(x)\) | \(\theta(x)\) | \(\psi(x)-x\) |
|---|---|---|---|
| \(10^2\) | \(94.045\) | \(83.728\) | \(-5.955\) |
| \(10^4\) | \(10013.397\) | \(9895.991\) | \(13.397\) |
| \(10^6\) | \(999586.598\) | \(998484.175\) | \(-413.403\) |
| \(10^7\) | \(9998539.403\) | \(9995179.318\) | \(-1460.597\) |

\(\psi(x)-x\) 的大小与 \(\sqrt x\) 同阶（\(10^7\) 时 \(\sqrt x\approx3162\)），符号不定；\(\theta(x)-x\) 多出一个约 \(-\sqrt x\) 的偏移。\(\psi(10^7)/10^7=0.99985\) 也列在计算一栏的 \(G(x)\) 计算里（[计算](#/computations?at=g-function-bound)）。

**换算到 \(\pi(x)\) 时积分项不能省。** \(x=10^6\) 时 \(\psi(x)/\log x\approx72352.6\)，而 \(\pi(10^6)=78498\)，相差约 \(8\%\)；差额主要来自转换式中的积分 \(\int_2^x\theta(t)/(t\log^2t)\,dt\)，它的量级是 \(x/\log^2x\)。这也是 \(\pi(x)\) 的自然比较对象是 \(\operatorname{li}(x)\) 而不是 \(x/\log x\) 的原因（[[rh-and-prime-error]]）。

## 在本问题中的作用

- **平滑版本。** 第一部的 \(G\) 是积分一次的 \(\psi\)：\(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)t^{-2}\,dt\)，于是
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x
\]
（[[smoothed-chebyshev-functions]]、[[smoothed-prime-sums]]）。主线论文 §2.1 把 Chebyshev 估计 \(\psi(x)=O(x)\) 与 Mertens 估计（[[mertens-estimates]]）列为所用的经典事实，由它们得到 \(|G(x)|\le Bx\) 与 Lipschitz 界 {{status:paper}}。
- **RH 的形式。** RH 等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]），显式界见[[schoenfeld-bounds]]；平滑之后的对应陈述是 \(G(x)=O(x^{1/2+\varepsilon})\)。
- **第八部。** 主线论文 §8.1 把 Chebyshev 的界列为经典输入 (C1)，辅助素数的计数从这里开始 {{status:paper}}。
- **第二部。** 主线论文 §3.3 用 Hilbert 矩阵的行列式重新得到 Chebyshev 的下界，作为“整性对大小”的最简单模型（[[chebyshev-erdos-divisibility]]、[第二部](#/book/o-chebyshev)）{{status:paper}}。

## 常见误区

- **\(\psi(x)-x\) 不是 \(O(\sqrt x)\)。** RH 下它是 \(O(\sqrt x\log^2x)\)；无条件地它无穷多次大于 \(c\sqrt x\log\log\log x\)，也无穷多次小于其相反数。
- **\(\psi(x)-x\) 的符号不固定。** 上表中 \(10^4\) 处为正、\(10^6\) 处为负；它无穷多次变号。只看几个数值，看不出它偏向哪一边。
- **\(\psi\) 与 \(\theta\) 在 \(\sqrt x\) 尺度上不同。** 比较 RH 形式的误差项时要说清是哪一个。
- **记号冲突。** 本书里 \(\psi\) 也表示层级中的特征（\(\psi\in K\)）；Mathlib 中 `ψ` 与 `θ` 是 `Chebyshev` 命名空间的局部记号。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：Chebyshev 函数、Chebyshev 的上下界、素数定理的等价形式。
- Ingham 1932（*The Distribution of Prime Numbers*）：\(\psi(x)-x\) 的振荡。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/Chebyshev.lean`（`Chebyshev.psi`、`Chebyshev.theta`、`Chebyshev.theta_le_log4_mul_x`、`Chebyshev.psi_ge`、`Chebyshev.psi_eq_log_lcmUpto`、`Chebyshev.psi_sub_theta_le`、`Chebyshev.primeCounting_eq_theta_div_log_add_integral`）。
- 主线论文（paper-adriazola-route）§2.1（所用的经典事实与 (2.6)、(2.7)）、§3.3（Hilbert 矩阵的行列式与 Chebyshev 的下界）、§8.1 (C1)。
