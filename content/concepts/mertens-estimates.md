## 陈述

**Mertens 估计**（Mertens' estimates）。对 \(x\ge2\)，\(p\) 取素数：
1. \(\displaystyle\sum_{p\le x}\frac{\log p}p=\log x+O(1)\)，等价地 \(\displaystyle\sum_{n\le x}\frac{\Lambda(n)}n=\log x+O(1)\)（两者只差收敛级数 \(\sum_p\log p/(p(p-1))\) 的部分和）。
2. \(\displaystyle\sum_{p\le x}\frac1p=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr)\)，\(M\approx0.261497\)（Meissel–Mertens 常数）。
3. \(\displaystyle\prod_{p\le x}\Bigl(1-\frac1p\Bigr)=\frac{e^{-\gamma}}{\log x}\Bigl(1+O\Bigl(\frac1{\log x}\Bigr)\Bigr)\)，\(\gamma\) 是 [[euler-mascheroni-constant|Euler 常数]]。

对非主特征 \(\chi\)，还有特征版本：\(\sum_{n\le x}\Lambda(n)\chi(n)/n\) 有界（并收敛到 \(-\tfrac{L'}{L}(1,\chi)\)，这一步要用 \(L(1,\chi)\neq0\)，[[l-nonvanishing-re-one]]）。

**证明（1 的初等证明）。** 由 \(\Lambda*1=\log\)（[[von-mangoldt-function]]），对正整数 \(N\)
\[
\log N!=\sum_{m\le N}\sum_{d\mid m}\Lambda(d)=\sum_{d\le N}\Lambda(d)\Bigl\lfloor\frac Nd\Bigr\rfloor=N\sum_{d\le N}\frac{\Lambda(d)}d+O\bigl(\psi(N)\bigr).
\]
左边是 \(N\log N-N+O(\log N)\)，而 Chebyshev 估计给出 \(\psi(N)=O(N)\)（[[chebyshev-functions]]）；除以 \(N\) 即得 (1)。(2) 由 (1) 经分部求和得到（[[partial-summation]]一页的例子）。(3) 取对数，\(\log(1-1/p)=-1/p+O(1/p^2)\)，由 (2) 得到 \(\prod(1-1/p)\asymp1/\log x\)；常数 \(e^{-\gamma}\) 要用 \(\zeta\) 在 \(s=1\) 附近的行为，不是初等可得的。

**更精确的形式。** \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) 也成立，但它与素数定理等价，不在初等方法的范围内。

## 直观理解

素数的“概率密度”是 \(1/\log t\)，所以 \(\sum_{p\le x}\log p/p\approx\int_2^x\tfrac{\log t}{t}\cdot\tfrac{dt}{\log t}=\log x\)，\(\sum_{p\le x}1/p\approx\int_2^x\tfrac{dt}{t\log t}=\log\log x\)。Mertens 估计说这个启发式在 \(O(1)\) 的精度上成立，而且只需要 Chebyshev 的 \(\psi(x)\asymp x\)。乘积形式 (3) 是“一个随机整数不被任何 \(p\le x\) 整除的概率”；它的常数是 \(e^{-\gamma}\approx0.5615\)，而不是筛法直觉给出的数，这是筛法中著名的偏差。

**乘积中的常数为什么是 \(e^{-\gamma}\)。** 若把“不被 \(p\) 整除”看成相互独立的事件，\(x\) 以内的素数（大于 \(\sqrt x\) 的数中不被任何 \(p\le\sqrt x\) 整除的那些）的比例应是 \(\prod_{p\le\sqrt x}(1-1/p)\approx2e^{-\gamma}/\log x\)；而素数定理说是 \(1/\log x\)。两者相差因子 \(2e^{-\gamma}\approx1.123\)：对很大的素数，独立性的启发式是错的。这是筛法中著名的现象，(3) 的常数正是它的来源。

**特征版本的意义。** 对实的非主特征 \(\chi\)，\(\sum_{p\le x}\chi(p)\log p/p\) 在 \(L(1,\chi)\neq0\) 时有界，在 \(L(1,\chi)=0\) 时是 \(-\log x+O(1)\)。所以“特征版本的 Mertens 估计”与 \(L(1,\chi)\neq0\) 是同一件事，这正是 Dirichlet 证明算术级数中有无穷多素数的关键一步。初等方法能走到的地方大致就在这里：平均意义下的对数密度；更细的渐近式要用到 \(\operatorname{Re}s=1\) 整条直线上的零点信息。

## 例子

**\(x=10\)。**
- \(\sum_{n\le10}\Lambda(n)/n=\tfrac{\log2}2+\tfrac{\log3}3+\tfrac{\log2}4+\tfrac{\log5}5+\tfrac{\log7}7+\tfrac{\log2}8+\tfrac{\log3}9\approx1.6947\)，比 \(\log10\approx2.3026\) 小 \(0.608\)。
- \(\sum_{p\le10}1/p=\tfrac12+\tfrac13+\tfrac15+\tfrac17\approx1.1762\)，\(\log\log10+M\approx0.8340+0.2615=1.0955\)。
- \(\prod_{p\le10}(1-1/p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac8{35}\approx0.2286\)，\(e^{-\gamma}/\log10\approx0.2438\)。

**核对证明中的恒等式（\(N=10\)）。** \(\sum_{d\le10}\Lambda(d)\lfloor10/d\rfloor=\log2\,(5+2+1)+\log3\,(3+1)+2\log5+\log7=\log(2^8\cdot3^4\cdot5^2\cdot7)=\log3628800=\log10!\)，这就是 Legendre 的阶乘分解公式。另一方面 \(10\sum_{d\le10}\Lambda(d)/d\approx16.947\)，比 \(\log10!\approx15.104\) 大 \(1.842\)：这是 \(\sum_{d\le10}\Lambda(d)\{10/d\}\)，不超过 \(\psi(10)\approx7.83\)，正是证明中的 \(O(\psi(N))\)。

**收敛的速度**（直接计算）：

| \(x\) | \(\sum_{n\le x}\frac{\Lambda(n)}n-\log x\) | \(\sum_{p\le x}\frac1p-\log\log x\) | \(\log x\prod_{p\le x}(1-\frac1p)\) |
|---|---|---|---|
| \(10\) | \(-0.6079\) | \(0.3422\) | \(0.5263\) |
| \(10^2\) | \(-0.6196\) | \(0.2756\) | \(0.5541\) |
| \(10^4\) | \(-0.5757\) | \(0.2627\) | \(0.5608\) |
| \(10^6\) | \(-0.5776\) | \(0.2615\) | \(0.5614\) |

三列分别趋于 \(-\gamma\approx-0.5772\)、\(M\approx0.2615\) 与 \(e^{-\gamma}\approx0.5615\)。第一列趋于 \(-\gamma\) 正是上面那个与素数定理等价的更精确形式。

## 在本问题中的作用

- **\(G\) 的 Lipschitz 界。** 主线论文 §2.1 把 Mertens 估计列为所用的四条经典事实之一 {{status:paper}}。在整数之间 \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\)，由 (1) 有界；所以 \(|G(x)-G(y)|\le K|x-y|\)，\(|G(x)|\le Bx\)（主线论文 (2.6)、(2.7)）。对 \(G_\chi\) 用的是特征版本 {{status:paper}}。这两条界是[[windowed-landau-criterion|带窗口的 Landau 判据]]的假设 \(|H(x)|\le Bx\) 的来源，也让逐点的窗口界可以由稀疏的采样点控制（[[sampled-window-criterion]]）。见[[smoothed-chebyshev-functions]]。
- **\(G\) 的形状。** 同一个部分和 \(A(n)=\sum_{m\le n}\Lambda(m)/m\) 决定 \(G\) 在每个整数区间 \([n,n+1)\) 内的形状：\(G'(x)=A(n)-\log x+\gamma\) 递减，所以 \(G\) 在区间内是凹的，若有内部极大点就在 \(x=e^{A(n)+\gamma}\)。计算一栏正是用这一点把 \(G\) 的极值算到 \(10^7\)（[计算](#/computations?at=g-function-bound)）。
- **第五部。** 主线论文 §4.6 列出阿基米德侧的界中保留下来的常数，其中有有限多个素数上的 Mertens 型的和 {{status:paper}}。归档中提到 Mertens 的文件也在高度与积分模型的目录下（`src/GroundTheory/HeightsAndTheta/Heights/`）{{status:code-review}}。
- **第八部。** 主线论文只在 §2.1 与 §4.6 提到 Mertens；辅助素数的计数用的是 Chebyshev 的界与特征的素数定理（§8.1 的 (C1)、(C2)）{{status:paper}}。

## 常见误区

- **\(O(1)\) 与 \(-\gamma+o(1)\)。** 有界误差是初等的；收敛到 \(-\gamma\) 等价于素数定理。用到哪一个要说清楚。
\(- **(3)\) 的常数。** \(e^{-\gamma}\) 不是 \(\prod_p(1-1/p)\) 的“正则化”结果，也不能由 (2) 的常数 \(M\) 直接读出；它来自 \(\zeta(s)\sim1/(s-1)\) 与 Euler 乘积的比较。
- **两个常数不同。** \(M\approx0.2615\) 不是 \(\gamma\approx0.5772\)；它们的关系是 \(M=\gamma+\sum_p\bigl(\log(1-1/p)+1/p\bigr)\)，后一个级数绝对收敛。
- **素数与素数幂。** \(\sum_{p\le x}\log p/p\) 与 \(\sum_{n\le x}\Lambda(n)/n\) 的差趋于常数 \(\sum_p\log p/(p(p-1))\approx0.7554\)，两者的常数项不同。

## 出处

- Mertens 1874（Ein Beitrag zur analytischen Zahlentheorie）。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）；Apostol 1976（*Introduction to Analytic Number Theory*）：三个估计的证明与常数。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/SumPrimeReciprocals.lean`（`not_summable_one_div_on_primes`，只有 \(\sum1/p\) 发散）；`Mathlib/NumberTheory/Chebyshev.lean`（`Chebyshev.psi_le_const_mul_self`）。Mertens 估计本身不在这个版本中。
- 主线论文（paper-adriazola-route）§2.1（四条经典事实、(2.6)、(2.7)）、§4.6（Mertens 型的和）、§8.1 (C1)、(C2)。
