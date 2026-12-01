## 内容

**部分求和**（partial summation，又称 Abel 求和）是离散形式的分部积分。设 \(a_n\) 是复数列，\(A(t)=\sum_{n\le t}a_n\)，\(0\le y<x\)，\(f\) 在 \([y,x]\) 上连续可微。则
\[
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,dt .
\]
证明：对 \(y<n\le x\) 写 \(f(n)=f(x)-\int_n^xf'(t)\,dt\)，乘以 \(a_n\) 求和，再交换和与积分（\(n\le t\) 的条件给出 \(A(t)-A(y)\)），得
\[
\sum_{y<n\le x}a_nf(n)=\bigl(A(x)-A(y)\bigr)f(x)-\int_y^x\bigl(A(t)-A(y)\bigr)f'(t)\,dt ,
\]
再用 \(\int_y^xf'=f(x)-f(y)\) 合并含 \(A(y)\) 的两项。若 \(A(t)f(t)\to0\)（\(t\to\infty\)）且 \(\int_y^\infty A(t)f'(t)\,dt\) 收敛，令 \(x\to\infty\) 得
\[
\sum_{n>y}a_nf(n)=-A(y)f(y)-\int_y^\infty A(t)f'(t)\,dt .
\]
用 Stieltjes 积分写，公式就是 \(\int_{(y,x]}f\,dA=\bigl[fA\bigr]_y^x-\int_y^xA\,df\)。

### 常用的几个实例

下面 \(\psi(x)=\sum_{n\le x}\Lambda(n)\) 是 [[chebyshev-functions|Chebyshev 函数]]，\(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\)。

1. Dirichlet 级数。若 \(A(x)=O(x^c)\)，取 \(f(t)=t^{-s}\)，则对 \(\operatorname{Re}s>c\) 有 \(\sum_na_nn^{-s}=s\int_1^\infty A(x)x^{-s-1}\,dx\)。所以 [[dirichlet-series]] 在 \(\operatorname{Re}s>c\) 上收敛；对非主特征 \(\chi\)，\(\sum_{n\le x}\chi(n)\) 有界，\(L(s,\chi)\) 的级数在 \(\operatorname{Re}s>0\) 上就收敛。
2. 斜坡权重。取 \(f(t)=x/t-1\)，则 \(f(x)=0\)，\(f'(t)=-x/t^2\)，
\[
\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)=x\int_1^x\frac{\psi(t)}{t^2}\,dt .
\]
3. 尾项。设 \(\chi\) 非主，并且 \(\psi(u,\chi)=O(u/\log^2u)\)（算术级数中带误差项的素数定理给出这一点，[[pnt-arithmetic-progressions]]）。取 \(f(t)=1/t\)，得
\[
\sum_{n>x}\frac{\Lambda(n)\chi(n)}n=-\frac{\psi(x,\chi)}x+\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]
4. 从 \(\theta\) 到 \(\pi\)。取 \(a_p=\log p\)、\(f(t)=1/\log t\)，得 \(\pi(x)=\theta(x)/\log x+\int_2^x\theta(t)\,dt/(t\log^2t)\)。

## 直观理解

分部求和把权重 \(f\) 的变化从系数上移到部分和 \(A\) 上，于是关于 \(A\) 的任何估计都能搬到加权和上。最常见的用法是“主项加误差”：若 \(A(t)=M(t)+R(t)\)，\(M\) 光滑，则加权和等于 \(\int_y^xf(t)M'(t)\,dt\) 加上只依赖 \(R\) 的部分 \(\bigl[fR\bigr]_y^x-\int_y^xR\,f'\,dt\)，所以 \(|R|\le E\) 直接给出误差 \(O\bigl(|f(x)|E(x)+|f(y)|E(y)+\int_y^x|f'|E\bigr)\)。素数定理、Mertens 估计与黎曼猜想形式的误差项，都是这样从 \(\psi\) 搬到其他加权和上的。分部求和本身不产生新信息：若对 \(A\) 只知道 \(O(x)\)，加权和也只能得到相应量级的界。

在 Mellin 变换一侧（[[mellin-transform]]），对部分和再积分一次，相当于把变换再除以一个一次因子。截断和 \(\psi\) 的核是 \(1/s\)，实例 2 的斜坡和的核是 \(1/(s(s-1))\)，下面的最后一个例子给出推导。

## 例子

实例 2 在 \(x=4\) 处。左边是 \(\Lambda(2)(2-1)+\Lambda(3)(\tfrac43-1)+\Lambda(4)(1-1)=\log2+\tfrac13\log3\approx1.0594\)。右边，\(\psi\) 在 \([1,2)\)、\([2,3)\)、\([3,4)\) 上分别是 \(0\)、\(\log2\)、\(\log6\)，所以
\[
4\int_1^4\frac{\psi(t)}{t^2}\,dt=4\Bigl[\log2\Bigl(\frac12-\frac13\Bigr)+\log6\Bigl(\frac13-\frac14\Bigr)\Bigr]=\frac23\log2+\frac13\log6=\log2+\frac13\log3 .
\]

实例 4 在 \(x=10\) 处给出 \(\pi(10)\)。\(\theta(10)/\log10=\log210/\log10\approx2.3222\)。积分在 \([2,3)\)、\([3,5)\)、\([5,7)\)、\([7,10]\) 上 \(\theta\) 分别是 \(\log2\)、\(\log6\)、\(\log30\)、\(\log210\)，每段用 \(\int_a^bdt/(t\log^2t)=1/\log a-1/\log b\)，四段依次约为 \(0.3691\)、\(0.5177\)、\(0.3654\)、\(0.4257\)，合计约 \(1.6778\)。两部分之和是 \(4=\pi(10)\)：公式是恒等式，没有误差。

\(\log N!\) 的估计：取 \(a_n=1\)、\(f=\log\)，\(A(t)=\lfloor t\rfloor\)，
\[
\sum_{n\le x}\log n=\lfloor x\rfloor\log x-\int_1^x\frac{\lfloor t\rfloor}t\,dt=x\log x-x+O(\log x),
\]
因为把 \(\lfloor t\rfloor\) 换成 \(t\) 只差 \(\int_1^x\{t\}\,dt/t=O(\log x)\)。这是[[mertens-estimates]]的初等证明的出发点。

Mertens 的第二个估计由第一个推出。取 \(a_p=\log p/p\)、\(f(t)=1/\log t\)，并设 \(A(t)=\sum_{p\le t}\log p/p=\log t+R(t)\)，\(R=O(1)\)。则
\[
\sum_{p\le x}\frac1p=\frac{A(x)}{\log x}+\int_2^x\frac{A(t)}{t\log^2t}\,dt=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr),\qquad M=1-\log\log2+\int_2^\infty\frac{R(t)}{t\log^2t}\,dt ,
\]
其中用到 \(\int_2^x\frac{dt}{t\log t}=\log\log x-\log\log2\)，以及 \(\int_x^\infty|R(t)|\,dt/(t\log^2t)=O(1/\log x)\)。

最后是斜坡核。由实例 1，\(\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'(s)}{s\,\zeta(s)}\)（\(\operatorname{Re}s>1\)）。实例 2 的和 \(S(x)=x\int_1^x\psi(t)t^{-2}\,dt\) 的变换，交换积分次序得
\[
\int_1^\infty S(x)x^{-s-1}\,dx=\int_1^\infty\frac{\psi(t)}{t^2}\int_t^\infty x^{-s}\,dx\,dt=\frac1{s-1}\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'(s)}{\zeta(s)}\cdot\frac1{s(s-1)} .
\]
因子 \(\tfrac1s\) 来自取部分和，\(\tfrac1{s-1}\) 来自再积分一次。

## 在本问题中的作用

在素数分布的理论中，分部求和是在不同权重之间换算的标准工具：\(\pi\) 与 \(\theta\)、\(\psi\) 与 \(\sum\Lambda(n)/n\)、截断和与光滑和，误差项都随之换算。黎曼猜想的几种等价形式（[[rh-and-prime-error]]）之间的换算也是如此。

主线在三处用分部求和。[[one-sided-criterion]] 的引理 5 用它把 \(\lambda_q\) 的 Dirichlet 级数写成部分和的积分：对 \(r\in\{0,1\}\)，\(A_r(y)=y^{-r}\sum_{n\le y}\lambda_q(n)n^{r-1}\) 满足 \(D(s)=(s+r-1)\int_1^\infty A_r(y)y^{-s}\,dy\)，素数余项的变换由此得到。余项本身是实例 2 的形状：\(\sum_{n\le x}\lambda_q(n)\bigl(\frac1n-\frac1x\bigr)=\int_1^x\bigl(\sum_{n\le t}\lambda_q(n)\bigr)t^{-2}\,dt\)，所以它是计数误差的积分，因而缓变（[[chebyshev-functions]]，[[one-sided-bound]]）。[[choice-of-d]] 的定理 1 用它从坏素数的个数 \(O(X^{1-\delta/2})\) 推出 \(\sum p^{-\sigma}\) 在坏素数上对 \(\sigma=1-\delta/4\) 收敛，与 Dirichlet 定理矛盾。

## 常见误区

部分和 \(A(t)=\sum_{n\le t}a_n\) 右连续，和式取 \(y<n\le x\)；换成 \(y\le n<x\) 时边界项要跟着改。\(f\) 要连续可微（或绝对连续），有跳跃时要用 Stieltjes 积分。无穷区间的形式需要 \(A(t)f(t)\to0\) 与积分收敛：实例 3 要求 \(\psi(u,\chi)\) 带误差项的估计，单有 \(\psi(u,\chi)=o(u)\) 不能保证积分收敛。

## 出处

- Apostol 1976；Montgomery–Vaughan 2007：Abel 求和与它的标准应用。
- Liu，*The Rhythm of Primes*，引理 4.5（第 17 页），定理 5.6（第 20 页），引理 6.1（第 22 页）。
- Lean，commit `72fead10`：`New.LSeries_lambdaKResidueClass`（`New/Reduction/Zeros/PrimeError.lean`）；`New.primeRemainder_eq_integral_countError_sub`（`New/Reduction/Zeros/PrimeNumberTheorem.lean`）；`New.exists_entireL_quadTwist_ne_zero`（`Lib/Analytic/QuadraticTwist.lean`，用 Mathlib 的 `LSeriesSummable_of_sum_norm_bigO`）。
