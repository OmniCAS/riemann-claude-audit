## 定义

对实数 \(x\)，**Chebyshev 函数**（Chebyshev functions）是
\[
\psi(x)=\sum_{n\le x}\Lambda(n)=\sum_{p^k\le x}\log p,\qquad \theta(x)=\sum_{p\le x}\log p ,
\]
其中 \(\Lambda\) 是 [[von-mangoldt-function]]，\(p\) 取素数，\(k\ge1\)。两者都是右连续的阶梯函数，在 \(x<2\) 时为零，分别在素数幂与素数处跳 \(\log p\)。对正整数 \(n\)，\(\theta(n)=\log\prod_{p\le n}p\)，\(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\)。

命题 1。\(\psi(x)=\sum_{k\ge1}\theta(x^{1/k})\)，并且 \(0\le\psi(x)-\theta(x)=\theta(\sqrt x)+O(x^{1/3}\log x)\)。

命题 2（Chebyshev）。对 \(x\ge1\) 有 \(\theta(x)\le x\log4\)；对正整数 \(n\) 有 \(\psi(n)\ge n\log2-\log(n+1)\)。因此 \(\psi(x)\) 与 \(\theta(x)\) 都与 \(x\) 同阶，\(\psi(x)-\theta(x)=O(\sqrt x)\)。

命题 3。对 \(x\ge2\)，素数计数函数 \(\pi(x)\) 满足
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]
于是 \(\psi(x)\sim x\)、\(\theta(x)\sim x\) 与 \(\pi(x)\sim x/\log x\) 三者等价。

## 证明

命题 1：\(p^k\le x\) 当且仅当 \(p\le x^{1/k}\)，按 \(k\) 分组即得第一式。\(k\ge3\) 的项至多有 \(\log x/\log2\) 个，每项不超过 \(\theta(x^{1/3})\le x^{1/3}\log4\)（用命题 2）。

命题 2 的上界：对 \(m\ge1\)，\((m+1,2m+1]\) 中的素数都整除 \(\binom{2m+1}{m}=\frac{(2m+1)!}{m!\,(m+1)!}\)，而 \(\binom{2m+1}m=\binom{2m+1}{m+1}\)，两者之和不超过 \(2^{2m+1}\)，所以 \(\binom{2m+1}m\le4^m\)，即 \(\theta(2m+1)-\theta(m+1)\le m\log4\)。对整数 \(n\) 归纳：\(n=1,2\) 时直接验证；\(n\) 为大于 2 的偶数时 \(\theta(n)=\theta(n-1)\)；\(n=2m+1\) 时 \(\theta(n)\le(m+1)\log4+m\log4=n\log4\)。对实数 \(x\) 用 \(\theta(x)=\theta(\lfloor x\rfloor)\)。

命题 2 的下界：由 Legendre 公式，\(p\) 在 \(\binom nk\) 中的指数是 \(\sum_{j\ge1}\bigl(\lfloor n/p^j\rfloor-\lfloor k/p^j\rfloor-\lfloor(n-k)/p^j\rfloor\bigr)\)，每项是 0 或 1，并且 \(p^j>n\) 时为 0，所以它不超过 \(p\) 在 \(\operatorname{lcm}(1,\dots,n)\) 中的指数。于是每个 \(\binom nk\) 都整除 \(\operatorname{lcm}(1,\dots,n)\)。\(n+1\) 个二项式系数之和是 \(2^n\)，最大的一个至少是 \(2^n/(n+1)\)，取对数即得。

命题 3：对 \(a_p=\log p\) 与权重 \(1/\log t\) 做[[partial-summation]]。

## 直观理解

\(\psi\) 是按“期望密度为 1”的权重数素数，自然的比较对象是 \(x\) 本身，要研究的是误差 \(\psi(x)-x\)。它比 \(\pi(x)\) 更适合解析方法，因为它的 Mellin 变换是对数导数：\(\int_1^\infty\psi(x)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}\)（\(\operatorname{Re}s>1\)，[[log-derivative-l]]）。图像上，\(\psi(x)-x\) 在每个素数幂处向上跳 \(\log p\)，在两次跳跃之间以斜率 \(-1\) 下降；单次跳跃只有 \(\log x\) 大小，问题在于它们累积起来的偏差。

\(\psi\) 与 \(\theta\) 只差 \(\theta(\sqrt x)+\theta(x^{1/3})+\cdots\approx\sqrt x\)，这在 \(x\) 的尺度上无关紧要，在黎曼猜想关心的 \(\sqrt x\) 尺度上却是一个主项。

整除论证只能得到常数级的精度（上界常数 \(\log4\approx1.386\)，下界 \(\log2\approx0.693\)），要得到 \(\psi(x)\sim x\) 需要 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上没有零点（[[zeta-nonvanishing-re-one]]）。不过 Chebyshev 已经知道：若 \(\psi(x)/x\) 有极限，这个极限只能是 1，因为否则[[mertens-estimates]]中的 \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\) 的主项就会变成 \(c\log x\)。

## 例子

\(x=10\) 时，\(\psi(10)=\log(2^3\cdot3^2\cdot5\cdot7)=\log2520\approx7.832\)，\(2520=\operatorname{lcm}(1,\dots,10)\)；\(\theta(10)=\log(2\cdot3\cdot5\cdot7)=\log210\approx5.347\)。两者之差 \(\log12\approx2.485\) 来自素数幂 \(4,8,9\)。Chebyshev 的两个界：\(\theta(10)\le10\log4\approx13.86\)，\(\psi(10)\ge10\log2-\log11\approx4.53\)。

两个证明在小数上的样子：取 \(m=5\)，区间 \((6,11]\) 中的素数是 \(7\) 与 \(11\)，而 \(\binom{11}5=462=2\cdot3\cdot7\cdot11\le4^5=1024\)，所以 \(\theta(11)-\theta(6)=\log77\approx4.34\le5\log4\approx6.93\)。取 \(n=10\)，最大的二项式系数 \(\binom{10}5=252\) 整除 \(2520\)（商为 10），并且 \(252\ge2^{10}/11\approx93.1\)。

筛出素数幂直接累加，得到

| \(x\) | \(\psi(x)\) | \(\theta(x)\) | \(\psi(x)-x\) | \(\theta(x)-x\) |
|---|---|---|---|---|
| \(10^2\) | \(94.045\) | \(83.728\) | \(-5.955\) | \(-16.272\) |
| \(10^4\) | \(10013.397\) | \(9895.991\) | \(13.397\) | \(-104.009\) |
| \(10^6\) | \(999586.597\) | \(998484.175\) | \(-413.403\) | \(-1515.825\) |
| \(10^7\) | \(9998539.403\) | \(9995179.318\) | \(-1460.597\) | \(-4820.682\) |

\(\psi(x)-x\) 与 \(\sqrt x\) 同阶，符号不定；\(\theta(x)-x\) 多出约 \(-\sqrt x\) 的偏移（\(10^6\) 处两者相差约 \(1102\)）。换算到 \(\pi(x)\) 时命题 3 的积分项不能省：\(x=10^6\) 时 \(\theta(x)/\log x\approx72272.7\)，而 \(\pi(10^6)=78498\)，差额来自积分，它的量级是 \(x/\log^2x\)。这也是 \(\pi(x)\) 的自然比较对象是 \(\operatorname{li}(x)\) 而不是 \(x/\log x\) 的原因（[[rh-and-prime-error]]）。

![两个 Chebyshev 函数的误差与黎曼猜想下的界](figures/chebyshev-psi.svg)

*图：\(\psi(x)-x\) 与 \(\theta(x)-x\) 在 \(x\le10^5\) 上，虚线是 \(\pm\sqrt x\log^2x/(8\pi)\)。\(\theta(x)-x\) 系统地偏负，相差的主要是素数平方的贡献 \(\theta(\sqrt x)\approx\sqrt x\)。黎曼猜想下的这个界在 \(73.2\le x\le10^7\) 上的数值检验见[计算一栏](#/computations?at=psi-bound)。*

## 在本问题中的作用

素数定理就是 \(\psi(x)\sim x\)（[[prime-number-theorem]]），黎曼猜想等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]），显式的常数见[[schoenfeld-bounds]]。误差 \(\psi(x)-x\) 由零点控制，这是[[explicit-formula]]的内容。

主线用 Chebyshev 的上界 \(\psi(z)\le(\log4+4)z\le6z\)。素数余项是计数误差 \(\mathcal E_q(t)=\sum_{n\le t}\lambda_q(n)-t/\varphi(q)\) 的积分（[[partial-summation]]），而 \(0\le\lambda_q(n)\le2\Lambda(n)\) 与这个上界给出 \(|\mathcal E_q(t)|\le13t\)；由此当 \(1\le y\le z\) 时 \(|R_q(z)-R_q(y)|\le13(z-y)/y\)，即余项是缓变的。余项的素数定理需要这一点：Tauber 型定理只对缓变的函数从变换读出逐点的界（[[one-sided-bound]]，定理 4）。

## 常见误区

\(\psi(x)-x\) 不是 \(O(\sqrt x)\)：黎曼猜想下它是 \(O(\sqrt x\log^2x)\)，而无条件地，它无穷多次大于 \(c\sqrt x\log\log\log x\)，也无穷多次小于其相反数，这是 Littlewood 的定理。上表中 \(10^4\) 处为正、\(10^6\) 处为负，几个数值看不出它偏向哪一边。比较误差项时要说清是 \(\psi\) 还是 \(\theta\)。单侧判据里 \(\psi\) 也表示模 \(q\) 的 Dirichlet 特征（[[one-sided-criterion]]），要靠上下文区分。

## 出处

- Davenport 2000：Chebyshev 函数、Chebyshev 的上下界、素数定理的几种等价形式。
- Ingham 1932：\(\psi(x)-x\) 的振荡与 Littlewood 定理。
- Liu，*The Rhythm of Primes*，引理 6.1 与推论 6.2（第 22 页）。
- Lean，commit `72fead10`：`New.sum_Icc_vonMangoldt_le_six_mul`、`New.abs_countError_le`、`New.primeRemainder_eq_integral_countError_sub`、`New.abs_primeRemainder_sub_le`（`New/Reduction/Zeros/PrimeNumberTheorem.lean`）；Mathlib 的 `Chebyshev.psi_le_const_mul_self`。
- 表中数值由筛法直接累加得到。
