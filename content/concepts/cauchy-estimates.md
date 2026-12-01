## 陈述

设 \(R>0\)，函数 \(f\) 在开圆盘 \(|s-c|<R\) 上全纯，在闭圆盘上连续。若 \(|f(s)|\le M\) 在圆周 \(|s-c|=R\) 上成立，则对每个整数 \(k\ge0\)，Cauchy 估计（Cauchy estimates）给出
\[
\frac{|f^{(k)}(c)|}{k!}\le \frac{M}{R^k}.
\]
同一个圆周上的函数值可以控制所有阶数的系数。对于高阶系数，控制的强弱尤其取决于能够使用多大的圆周。

## 证明

先取 \(0<r<R\)。对半径为 \(r\) 的圆周应用导数的 Cauchy 积分公式，得
\[
\frac{f^{(k)}(c)}{k!}
=\frac{1}{2\pi i}\int_{|s-c|=r}\frac{f(s)}{(s-c)^{k+1}}\,ds.
\]
由最大模原理，圆盘内也有 \(|f|\le M\)。用圆周长度 \(2\pi r\) 乘以被积函数模的上界，得到 \(M/r^k\)。令 \(r\) 从下方趋于 \(R\)，便得所需的界。

设 \(A\) 在闭圆盘 \(|s-c|\le R\) 的一个开邻域内亚纯，盘中唯一的极点是 \(p\)，它是留数为 \(b\) 的单极点，且 \(0<|c-p|<R\)。于是 \(Q(s)=A(s)-b/(s-p)\) 在该圆盘上全纯，故
\[
\frac{(-1)^kA^{(k)}(c)}{k!}
=\frac{b}{(c-p)^{k+1}}+E_k,\qquad
|E_k|\le \frac{\max_{|s-c|=R}|Q(s)|}{R^k}.
\]
这是把极点项展开为几何级数、再估计余项所得。误差与极点项的模之比按 \((|c-p|/R)^k\) 衰减。若有两个等距的最近极点，可以一起减去它们的主部，再估计同一个余项。

对在实轴上取实值的亚纯函数，若两个最近极点互为共轭，则它们的留数也互为共轭。记其中一个为 \(p\)，并写 \(c-p=d e^{i\varphi}\)、\(b=|b|e^{i\alpha}\)，其中 \(c\) 为实数。两个主项相加，得到
\[
2|b|d^{-k-1}\cos\bigl(\alpha-(k+1)\varphi\bigr).
\]
余弦前面的指数因子与单极点情形相同，但余弦可以很小，也可以变号。要把这个表达式用于单侧下界，就必须同时控制余项和所选阶数上的余弦。圆周估计只负责前一件事。

## 例子

取 \(A(s)=\zeta(s)\)、\(c=2\)。由 \(\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\,dx\) 在 \(\operatorname{Re}s>1\) 的恒等式可得
\[
Q(s)=\zeta(s)-\frac1{s-1}
=1-s\int_1^\infty \{x\}x^{-s-1}\,dx ,
\]
其中 \(\{x\}=x-\lfloor x\rfloor\)。右边在 \(\operatorname{Re}s>0\) 内全纯，并给出 \(|Q(s)|\le1+|s|/\operatorname{Re}s\)。在 \(|s-2|=3/2\) 上，\(\operatorname{Re}s\ge1/2\)，而 \(|s|\le7/2\)，故可以取 \(M=8\)。

\(\zeta(2-w)\) 的每一个 Taylor 系数都从 \((1-w)^{-1}\) 得到一项 \(1\)，余项至多为 \(8(2/3)^k\)。例如第 \(10\) 阶系数与 \(1\) 相差不到 \(0.139\)，第 \(12\) 阶系数与 \(1\) 相差不到 \(0.062\)。这里增大可用圆周的关键，是先剥离已知的极点。

也可以从原级数直接看这个例子。对 \(|w|<1\)，逐项展开 \(n^{-2+w}=n^{-2}e^{w\log n}\)，便知第 \(k\) 阶系数为 \(\sum_{n\ge1}n^{-2}(\log n)^k/k!\)。在 \(|w|<1\) 的任意紧子集上，绝对收敛允许这样展开。系数都非负，而减去主部后的估计进一步说明它们趋向 \(1\)，并给出了明确的误差界。若直接对 \(\zeta(2-w)\) 使用圆周估计，半径必须小于 \(1\)，所得上界中的半径因子反而随阶数增大。

## 在本问题中的作用

主线在余项的素数定理（[[one-sided-bound]]，定理 4）中两次用到 Cauchy 估计。第一次在直线 \(\operatorname{Re}s=1\) 附近界定 \(L\) 函数的导数：对充分大的 \(l\)（模不超过 \(e^l\)），在 \(\operatorname{Re}s\ge1-1/l\)、\(|s|\le3e^l\) 上有 \(|L(s,\chi)|\le l^2\)（主特征时乘以 \((s-1)/s\)），半径 \(1/(2l)\) 的圆盘上的 Cauchy 估计给出导数至多 \(2l^3\)。这个导数界把 3–4–1 不等式在 \(\operatorname{Re}s>1\) 给出的下界越过直线 \(\operatorname{Re}s=1\)，得到无零点区域 \(\operatorname{Re}s\ge1-l^{-25}\)（\(|s|\le e^l\)）以及那里的 \(|L'/L|\le2l^{25}\)（去掉极点之后）。第二次在 Tauber 型定理中：变换在远处实点的一个 Taylor 系数，一方面接近余项在给定点的值（[[laplace-transform]]），另一方面由伸到 \(\operatorname{Re}s=1\) 左侧的圆盘上的 Cauchy 估计而很小；两者比较就给出 \(|R_q(y)|\le(\log y)^{-B}\)。

## 出处

- Ahlfors 1979，*Complex Analysis*：导数的积分公式与 Cauchy 估计。Titchmarsh 1986，*The Theory of the Riemann Zeta-Function*：减去极点后的积分表示。
- Liu，*The Rhythm of Primes*，定理 6.3 与 6.5（第 22–23 页），引理 B.4–B.6（第 458–459 页），§B.3（第 459 页）。
- Lean，commit `72fead10`：`New.norm_deriv_regularL_le`（`Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean`）；`New.norm_logDeriv_regularL_le`、`New.eventually_norm_logDeriv_entireL_le`（`Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean`）；`New.norm_iteratedDeriv_dslope_le`、`New.eventually_abs_le_inv_pow_of_transform`（`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`）。
