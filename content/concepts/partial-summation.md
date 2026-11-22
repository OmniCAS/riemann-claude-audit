## 内容

**Abel 求和公式。** 设 \(a_n\) 是复数列，\(A(t)=\sum_{n\le t}a_n\)，\(0\le y<x\)，\(f\) 在 \([y,x]\) 上连续可微。则
\[
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,dt .
\]
**证明。** 对 \(y<n\le x\) 写 \(f(n)=f(x)-\int_n^xf'(t)\,dt\)，求和后交换和与积分：
\[
\sum_{y<n\le x}a_nf(n)=\bigl(A(x)-A(y)\bigr)f(x)-\int_y^x\bigl(A(t)-A(y)\bigr)f'(t)\,dt ,
\]
再用 \(\int_y^xf'=f(x)-f(y)\) 合并 \(A(y)\) 的两项。

**无穷区间。** 若 \(A(t)f(t)\to0\)（\(t\to\infty\)）且积分收敛，则
\[
\sum_{n>y}a_nf(n)=-A(y)f(y)-\int_y^\infty A(t)f'(t)\,dt .
\]

**常用的几个实例。**
1. **Dirichlet 级数。** 若 \(A(x)=O(x^c)\)，则对 \(\operatorname{Re}s>c\)，\(\sum_na_nn^{-s}=s\int_1^\infty A(x)x^{-s-1}\,dx\)。取 \(a_n=1\) 就是 \(\zeta\) 的初等延拓的起点（[[riemann-zeta-function]]）。
2. **换权重。** 取 \(f(t)=x/t-1\)，\(f(x)=0\)，\(f'(t)=-x/t^2\)：
\[
\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)=x\int_1^x\frac{\psi(t)}{t^2}\,dt .
\]
3. **尾部。** 取 \(f(t)=1/t\)，\(a_n=\Lambda(n)\chi(n)\)，\(\chi\) 非主特征；\(\psi(t,\chi)/t\to0\) 是算术级数中的素数定理（[[pnt-arithmetic-progressions]]）。得
\[
\sum_{n>x}\frac{\Lambda(n)\chi(n)}n=-\frac{\psi(x,\chi)}x+\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du,\qquad
\widehat G_\chi(x)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du ,
\]
同样 \(G(x)=-x\int_x^\infty\bigl(\psi(u)-u\bigr)u^{-2}\,du\)（[[twisted-chebyshev]]）。
4. **从 \(\theta\) 到 \(\pi\)。** 取 \(a_p=\log p\)，\(f(t)=1/\log t\)，得 \(\pi(x)=\theta(x)/\log x+\int_2^x\theta(t)/(t\log^2t)\,dt\)（[[chebyshev-functions]]）。

## 直观理解

分部求和是离散的分部积分：把权重 \(f\) 的变化从系数上移到部分和 \(A\) 上。于是关于 \(A\) 的任何估计（上界、渐近式）都能搬到加权和上；权重越光滑，搬过去之后的积分越好控制。用 Stieltjes 积分写，公式就是 \(\int_{(y,x]}f\,dA=\bigl[fA\bigr]_y^x-\int_y^xA\,df\)。最常见的用法是“主项加误差”：若 \(A(t)=M(t)+R(t)\)，\(M\) 光滑，则加权和等于 \(\int_y^xf(t)M'(t)\,dt\) 加上只依赖 \(R\) 的部分 \(\bigl[fR\bigr]_y^x-\int_y^xR\,f'\,dt\)；于是 \(|R|\le E\) 直接给出误差 \(O\bigl(|f(x)|E(x)+|f(y)|E(y)+\int_y^x|f'|E\bigr)\)。素数定理、Mertens 估计与 RH 形式的误差项，都是这样从 \(\psi\) 搬到别的加权和上的。

在 Mellin 变换一侧（[[mellin-transform]]），把部分和积分一次对应于把变换除以一个一次因子：截断和 \(\psi\) 的核是 \(1/s\)，积分一次后的斜坡权核是 \(1/\bigl(s(s-1)\bigr)\)（[[smoothed-prime-sums]]）。

## 例子

**手算 \(x=4\) 的实例 2。** 左边：\(\Lambda(2)(2-1)+\Lambda(3)(\tfrac43-1)+\Lambda(4)(1-1)=\log2+\tfrac13\log3\approx1.0593\)。右边：\(\psi\) 在 \([1,2)\) 上为 0，在 \([2,3)\) 上为 \(\log2\)，在 \([3,4)\) 上为 \(\log6\)，所以
\[
4\int_1^4\frac{\psi(t)}{t^2}\,dt=4\Bigl[\log2\Bigl(\frac12-\frac13\Bigr)+\log6\Bigl(\frac13-\frac14\Bigr)\Bigr]=\frac23\log2+\frac13\log6=\log2+\frac13\log3 ,
\]
两边相等。

**\(\log N!\) 的初等估计。** 取 \(a_n=1\)、\(f=\log\)：\(A(t)=\lfloor t\rfloor\)，\(\sum_{n\le x}\log n=\lfloor x\rfloor\log x-\int_1^x\lfloor t\rfloor\,\frac{dt}t=x\log x-x+O(\log x)\)，因为把 \(\lfloor t\rfloor\) 换成 \(t\) 只差 \(\int_1^x\{t\}\,dt/t=O(\log x)\)。这正是 Mertens 估计（[[mertens-estimates]]）的初等证明的出发点。

**由 \(\theta\) 恢复 \(\pi(10)\)。** 实例 4 在 \(x=10\)：\(\theta(10)/\log10=\log210/\log10\approx2.3222\)；积分 \(\int_2^{10}\theta(t)/(t\log^2t)\,dt\) 在 \([2,3),[3,5),[5,7),[7,10]\) 上 \(\theta\) 分别是 \(\log2,\log6,\log30,\log210\)，每段 \(\int dt/(t\log^2t)=\bigl[-1/\log t\bigr]\) 可以直接写出，合计约 \(1.6778\)。两者之和恰好是 \(4=\pi(10)\)：公式是恒等式，没有误差。

**Mertens 的第二个估计由第一个推出。** 取 \(a_p=\log p/p\)，\(f(t)=1/\log t\)，\(A(t)=\log t+R(t)\)，\(R=O(1)\)（[[mertens-estimates]]）：
\[
\sum_{p\le x}\frac1p=\frac{A(x)}{\log x}+\int_2^x\frac{A(t)}{t\log^2t}\,dt=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr),
\]
常数 \(M=1-\log\log2+\int_2^\infty R(t)/(t\log^2t)\,dt\)。

**两次积分与核 \(\tfrac1{s(s-1)}\)。** 由实例 1，\(\int_1^\infty\psi(t)t^{-s-1}\,dt=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s\)。实例 2 的 \(S(x)=x\int_1^x\psi(t)t^{-2}\,dt\) 的变换，交换积分次序即得：
\[
\int_1^\infty x^{-s}\!\int_1^x\frac{\psi(t)}{t^2}\,dt\,dx=\int_1^\infty\frac{\psi(t)}{t^2}\cdot\frac{t^{1-s}}{s-1}\,dt=\frac1{s-1}\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)} .
\]
因子 \(\tfrac1s\) 来自取部分和，\(\tfrac1{s-1}\) 来自再积分一次：斜坡权的核就是这样拼出来的。

## 在本问题中的作用

- **第一部。** \(G\) 是 \(\psi\) 积分一次的结果（实例 2），它的导数 \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\) 由 Mertens 估计有界，所以 \(G\) Lipschitz（主线论文 (2.7)）{{status:paper}}。见[[smoothed-chebyshev-functions]]。
- **第八部。** 主线论文 Lemma 8.2 的三个恒等式 (8.1)–(8.3) 都是分部求和，第一个就是实例 3 {{status:paper}}。§8.1 说归档的 (C7)（带相对误差的算术级数素数定理）可以由一个已发表的定理经分部求和得到，并注明没有逐行对照原文 {{status:paper}}（[[gallagher-pnt-progressions]]、[[dev-pnt-relative-error]]）。
- **Dirichlet 级数的收敛。** 实例 1 说明，若 \(A(x)=O(x^c)\)，\(\sum a_nn^{-s}\) 在 \(\operatorname{Re}s>c\) 上收敛。对非主特征 \(\chi\)，\(\sum_{n\le x}\chi(n)\) 有界（\(c=0\)），所以 \(L(s,\chi)\) 的级数在 \(\operatorname{Re}s>0\) 上就收敛（条件收敛），\(L(1,\chi)\) 是一个收敛级数的和（[[dirichlet-l-function]]）。
- **Mathlib。** Abel 求和公式在 Mathlib 中是 `sum_mul_eq_sub_sub_integral_mul`，Mathlib 用它证明 \(\pi\) 与 \(\theta\) 的转换式（`Chebyshev.primeCounting_eq_theta_div_log_add_integral`）{{status:mathlib}}。

## 常见误区

- **端点约定。** \(A(t)=\sum_{n\le t}a_n\) 右连续，和式取 \(y<n\le x\)；换成 \(y\le n<x\) 时边界项要跟着改。
- **光滑性。** \(f\) 需要连续可微（或绝对连续）；\(f\) 有跳跃时要用 Stieltjes 积分。
- **无穷区间的条件不是免费的。** 实例 3 需要 \(\psi(t,\chi)/t\to0\)，这是素数定理级别的事实，不是初等的。
- **分部求和本身不产生信息。** 它只把关于 \(A\) 的信息搬到加权和上；若对 \(A\) 只知道 \(O(x)\)，加权和也只能得到相应量级的界。

## 出处

- Apostol 1976（*Introduction to Analytic Number Theory*）；Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：Abel 求和与它的标准应用。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/AbelSummation.lean`（`sum_mul_eq_sub_sub_integral_mul`）；`Mathlib/NumberTheory/Chebyshev.lean`（`Chebyshev.primeCounting_eq_theta_div_log_add_integral`）。
- 主线论文（paper-adriazola-route）§2.1 (2.6)、(2.7)；§8.1（关于 (C7) 的说明）；§8.2 Lemma 8.2。
