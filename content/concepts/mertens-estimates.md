## 陈述

定理（Mertens 估计）。对 \(x\ge2\)，\(p\) 取素数：

1. \(\displaystyle\sum_{p\le x}\frac{\log p}p=\log x+O(1)\)，等价地 \(\displaystyle\sum_{n\le x}\frac{\Lambda(n)}n=\log x+O(1)\)；
2. \(\displaystyle\sum_{p\le x}\frac1p=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr)\)，其中 \(M\approx0.261497\) 是 Meissel–Mertens 常数；
3. \(\displaystyle\prod_{p\le x}\Bigl(1-\frac1p\Bigr)=\frac{e^{-\gamma}}{\log x}\Bigl(1+O\Bigl(\frac1{\log x}\Bigr)\Bigr)\)，\(\gamma\) 是 [[euler-mascheroni-constant]]。

(1) 中两种写法只差 \(\sum_{p^k\le x,\,k\ge2}\log p/p^k\)，它以收敛级数 \(\sum_p\log p/(p(p-1))\approx0.7554\) 为上界。两个常数的关系是 \(M=\gamma+\sum_p\bigl(\log(1-1/p)+1/p\bigr)\)，右边的级数绝对收敛。

对非主特征 \(\chi\)，(1) 的类比是 \(\sum_{n\le x}\Lambda(n)\chi(n)/n=O(1)\)，证明要用 \(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]）。级数 \(\sum_n\Lambda(n)\chi(n)/n\) 收敛（这时和必为 \(-\frac{L'}{L}(1,\chi)\)）是更深的事实：它由带误差项的算术级数素数定理经分部求和得到，反过来蕴含 \(\psi(x,\chi)=o(x)\)。同样，\(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) 由带误差项的素数定理得到，反过来经分部求和推出 \(\psi(x)\sim x\)，所以它不在初等方法的范围内。

## 证明

(1)：由 \(\Lambda*1=\log\)（[[von-mangoldt-function]]），对正整数 \(N\)
\[
\log N!=\sum_{m\le N}\sum_{d\mid m}\Lambda(d)=\sum_{d\le N}\Lambda(d)\Bigl\lfloor\frac Nd\Bigr\rfloor=N\sum_{d\le N}\frac{\Lambda(d)}d+O\bigl(\psi(N)\bigr).
\]
左边是 \(N\log N-N+O(\log N)\)（[[partial-summation]]），而 Chebyshev 估计给出 \(\psi(N)=O(N)\)（[[chebyshev-functions]]）；除以 \(N\) 即得。

(2)：由 (1) 经分部求和，推导与常数 \(M\) 的表达式见[[partial-summation]]的例子。

(3)：先证 \(M\) 的表达式。对 \(\sigma>1\)，由 [[euler-product]]，\(\log\zeta(\sigma)=\sum_p\bigl(p^{-\sigma}-\log(1-p^{-\sigma})-p^{-\sigma}\bigr)\)。一方面 \(\zeta(\sigma)=\frac1{\sigma-1}+O(1)\)，所以 \(\log\zeta(\sigma)=\log\frac1{\sigma-1}+o(1)\)。另一方面，把 (2) 代入 \(\sum_pp^{-\sigma}=\int t^{1-\sigma}\,d\bigl(\sum_{p\le t}1/p\bigr)\) 并换元 \(u=(\sigma-1)\log t\)，用 \(\int_0^\infty e^{-u}\log u\,du=-\gamma\)，得 \(\sum_pp^{-\sigma}=\log\frac1{\sigma-1}-\gamma+M+o(1)\)。令 \(\sigma\to1^+\)，两式相减得
\[
\gamma-M=\sum_p\Bigl(-\log\Bigl(1-\frac1p\Bigr)-\frac1p\Bigr).
\]
于是 \(\sum_{p\le x}\log(1-1/p)=-\sum_{p\le x}\frac1p+\sum_{p\le x}\bigl(\log(1-\tfrac1p)+\tfrac1p\bigr)=-\log\log x-M+(M-\gamma)+O(1/\log x)\)，取指数即得 (3)。常数 \(e^{-\gamma}\) 不能单从 (2) 读出，要像这样另算一次。

## 直观理解

按素数的“概率密度” \(1/\log t\)，\(\sum_{p\le x}\log p/p\approx\int_2^x\frac{\log t}t\cdot\frac{dt}{\log t}\approx\log x\)，\(\sum_{p\le x}1/p\approx\int_2^x\frac{dt}{t\log t}\approx\log\log x\)。Mertens 估计说这个启发式在 \(O(1)\) 的精度上成立，而所用的只是 Chebyshev 的 \(\psi(x)\asymp x\)。

(3) 的常数值得一看。若把“不被 \(p\) 整除”看成相互独立的事件，\(\sqrt x\) 与 \(x\) 之间的整数中不被任何 \(p\le\sqrt x\) 整除的（也就是素数）所占的比例应是 \(\prod_{p\le\sqrt x}(1-1/p)\approx2e^{-\gamma}/\log x\)，而素数定理说是 \(1/\log x\)。两者相差因子 \(2e^{-\gamma}\approx1.123\)：对这么多的素数同时筛，独立性的启发式并不精确。这是筛法中著名的现象。

## 例子

\(x=10\) 时，\(\sum_{n\le10}\Lambda(n)/n=\tfrac{\log2}2+\tfrac{\log3}3+\tfrac{\log2}4+\tfrac{\log5}5+\tfrac{\log7}7+\tfrac{\log2}8+\tfrac{\log3}9\approx1.6947\)，比 \(\log10\approx2.3026\) 小 \(0.608\)；\(\sum_{p\le10}1/p=\tfrac12+\tfrac13+\tfrac15+\tfrac17\approx1.1762\)，而 \(\log\log10+M\approx1.0955\)；\(\prod_{p\le10}(1-1/p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac8{35}\approx0.2286\)，而 \(e^{-\gamma}/\log10\approx0.2438\)。

证明中的恒等式在 \(N=10\) 处是 Legendre 的阶乘分解：\(\sum_{d\le10}\Lambda(d)\lfloor10/d\rfloor=\log2\,(5+2+1)+\log3\,(3+1)+2\log5+\log7=\log(2^8\cdot3^4\cdot5^2\cdot7)=\log10!\)。另一方面 \(10\sum_{d\le10}\Lambda(d)/d\approx16.947\)，比 \(\log10!\approx15.104\) 大 \(1.842\)；差额是 \(\sum_{d\le10}\Lambda(d)\{10/d\}\)，不超过 \(\psi(10)\approx7.83\)，正是证明中的 \(O(\psi(N))\)。

收敛的速度（筛出素数直接计算）：

| \(x\) | \(\sum_{n\le x}\frac{\Lambda(n)}n-\log x\) | \(\sum_{p\le x}\frac1p-\log\log x\) | \(\log x\prod_{p\le x}(1-\frac1p)\) |
|---|---|---|---|
| \(10\) | \(-0.6079\) | \(0.3422\) | \(0.5263\) |
| \(10^2\) | \(-0.6195\) | \(0.2756\) | \(0.5541\) |
| \(10^4\) | \(-0.5757\) | \(0.2627\) | \(0.5608\) |
| \(10^6\) | \(-0.5776\) | \(0.2615\) | \(0.5614\) |
| \(10^7\) | \(-0.5774\) | \(0.2615\) | \(0.5615\) |

三列分别趋于 \(-\gamma\approx-0.5772\)、\(M\approx0.2615\) 与 \(e^{-\gamma}\approx0.5615\)。第一列趋于 \(-\gamma\) 就是上面那个需要素数定理的更精确形式；(1) 本身只说第一列有界。

## 在本问题中的作用

Mertens 估计是素数和的初等上界，在解析数论中随处可用；第三个估计的常数 \(e^{\gamma}\) 也出现在黎曼猜想的等价形式里，例如 Robin 的除数和不等式（[[robin-criterion]]）。

在证明路线中，(1) 是[[smoothed-chebyshev-functions]]所用的四条经典事实之一。在相邻两个整数之间，\(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\)，由 (1) 有界，所以 \(|G(x)-G(y)|\le K|x-y|\)，并与 Chebyshev 估计一起给出 \(|G(x)|\le Bx\)。对 \(G_\chi\) 用的是特征版本的有界性。前者是[[windowed-landau-criterion]]的假设 \(|H(x)|\le Bx\) 的来源，后者让窗口上的上界可以只在稀疏的采样点上检验（[[windowed-landau-criterion]]）。同一个导数公式还说明 \(G\) 在每个区间 \([n,n+1)\) 上是凹函数，若有内部极大点就在 \(x=e^{A(n)+\gamma}\)，\(A(n)=\sum_{m\le n}\Lambda(m)/m\)；[计算一栏](#/computations?at=g-function-bound)正是用这一点把 \(G\) 的极值算到 \(10^7\)。

## 常见误区

有界误差 \(O(1)\) 是初等的，收敛到 \(-\gamma\) 则要用素数定理，用到哪一个要说清楚。\(M\approx0.2615\) 不是 \(\gamma\approx0.5772\)；\(\sum_{p\le x}\log p/p\) 与 \(\sum_{n\le x}\Lambda(n)/n\) 的常数项也不同，相差约 \(0.7554\)。

## 出处

- Mertens 1874：三个估计。
- Montgomery–Vaughan 2007；Apostol 1976：三个估计的证明与常数。
- paper-adriazola-route §2.1（四条经典事实与 (2.6)、(2.7)）；§4.6（阿基米德侧常数中的 Mertens 型和）。
- 表中数值由筛法直接计算。
