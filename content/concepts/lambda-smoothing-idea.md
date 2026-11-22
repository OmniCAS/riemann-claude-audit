## 内容

**公告第 5 条（10-20）.** 这一条说：确定地改用 \(\Lambda\)，也就是
\[
\sum_{n\le X}\Lambda(n)\Bigl(\frac Xn-1\Bigr)_+-X\log X+(1+\gamma)X ,
\]
其中 \(v_+=\max(v,0)\)、\(\gamma\) 是 Euler 常数；接着说 Guinand–Weil 公式“有符号”，并提到一个“方差检验函数的技巧”，一段关于二次型上特征和与迭代 Parseval 的长脚注，以及让式子“看起来像迹公式”的想法 {{status:unverified}}。

**与开发的对照.** 这个函数逐项就是开发中的[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]] \(G\)。归档中有两份逐字的定义：`Formalism.Gz` 对 \(1\le n\le\lfloor x\rfloor\) 求和 \(\Lambda(n)(x/n-1)\)；`Deduction.G` 用 `Deduction.ramp`，其中的权正是 `max (y / n - 1) 0`，即公告里的 \((X/n-1)_+\)；两者都减去 \(x\log x\)、加上 \((1+\gamma)x\)，\(\Lambda\) 与 \(\gamma\) 都是 Mathlib 的常量 {{status:code-review}}。这是公告与代码之间少数可以逐字确认的对应之一。第 5 条的其余部分——方差检验函数的技巧、对扭的积分、迹公式化——在通往五个定理的链上没有找到对应 {{status:unverified}}。

**第 5 条的其余部分说什么.** 用本站的话概括：脚注 3 描述了一个有限域上的模型计算——对二次型 \(x_1x_2+x_2x_3+\cdots+x_{k-1}x_k\) 取加法特征和，先对参数 \(h\) 求和，用 Bertini 型的论证从中间上同调得到一个确定的符号，再迭代 \(k\) 次 Parseval 得到平方根质量的余项——这与第 3 条的恒等式 \(q^N=M^k+R\) 是同一个想法（[[path-quadric-idea]]）；正文接着说要把式子做得“像迹公式”，并提到对扭或在无穷远处的一个积分。这些描述是发现过程中的早期表述，作者自己说其中一些是在转述 AI 的总结 {{status:unverified}}。

**这个函数的数学.** 以下是经典的事实。

1. *积分形式.* 交换求和与积分，\(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)\,t^{-2}\,dt\)，其中 \(\psi(t)=\sum_{n\le t}\Lambda(n)\)；又 \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\)。由素数定理与 \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\)，\(\int_1^\infty(\psi(t)-t)\,t^{-2}\,dt=-1-\gamma\)，所以
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x=-x\int_x^\infty\frac{\psi(t)-t}{t^2}\,dt .
\]
\(G\) 是素数计数误差 \(\psi(t)-t\) 在 \(t\ge x\) 上按 \(x/t^2\) 加权的积分，取负号。
2. *Mellin 变换.* 对 \(\operatorname{Re}s>1\)，
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}.
\]
因为 \(-\zeta'/\zeta(s)=\frac1{s-1}-\gamma+O(s-1)\)，第一项在 \(s=1\) 处的主部恰好是 \(\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}\)，被后两项完全抵消。所以变换在 \(s=1\) 处解析，在 \(\operatorname{Re}s>0\) 中的极点恰在 \(\zeta\) 的零点。
3. *显式公式.* 移动积分线得
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}+O(x^{-2}),
\]
和遍历非平凡零点（按重数）。因 \(\sum_\rho|\rho|^{-2}<\infty\)，级数绝对收敛。若 RH 成立，\(|x^\rho|=\sqrt x\)，而 \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\)，所以 \(|G(x)-\log2\pi|\le0.0462\sqrt x\)（略去 \(O(x^{-2})\)）。

## 直观理解

\(\psi(x)-x\) 在每个素数幂处跳一次，显式公式中零点的项是 \(x^\rho/\rho\)，级数只条件收敛。对 \(dx/x^2\) 积分一次（即乘以 \((x/n-1)_+\) 这个“斜坡”）把跳跃抹平，把每个零点的项再除以一个 \(\rho\)，于是显式公式绝对收敛，而且在 RH 下 \(G\) 的大小是不带对数因子的 \(O(\sqrt x)\)。减去的 \(x\log x-(1+\gamma)x\) 是主项，它让 \(G\) 在 RH 下停在 \(\log2\pi\) 附近；其中的常数 \(1+\gamma\) 正是 \(\zeta\) 在 \(s=1\) 处 Laurent 展开 \(\zeta(s)=\frac1{s-1}+\gamma+\cdots\) 留下的痕迹。

反过来，由显式公式与 Mellin 反演，RH 等价于对每个 \(\varepsilon>0\) 有 \(G(x)=O(x^{1/2+\varepsilon})\)；带窗口的判据进一步说明，只要上界、只要在一列窗口上就够了。所以第 5 条“改用这个函数”实际上确定了整个论证要证明的不等式的形状：一个关于素数的、可以从一侧去估计的量。

关于“符号”，本站的读法是：在这个核下，零点 \(\rho\) 的系数是 \(1/(\rho(1-\rho))\)；对临界线上的零点它等于 \(1/|\rho|^2>0\)，对 \((0,1)\) 中的实零点也为正。[[windowed-landau-criterion|带窗口的 Landau 判据]]用到的唯一符号正是实零点处留数为正 {{status:unverified}}。

斜坡也是论证的另一端自然产生的形状：惰性素数处的可除指数带截断 \(w\) 时是 \((a/p^i-w)_+=w\,(y/p^i-1)_+\)，\(y=a/w\)，恰好是 \(G\) 的核放大 \(w\) 倍（[[inert-prime-credit]]）。所以“改用 \(\Lambda\) 的平滑和”把待证的不等式与几何一侧能产生的东西对上了。

## 例子

**手算 \(G(10)\).** \(n\le10\) 中 \(\Lambda(n)\neq0\) 的是 \(2,3,4,5,7,8,9\)：

| \(n\) | 2 | 3 | 4 | 5 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | \(\log7\) | \(\log2\) | \(\log3\) |
| \(\Lambda(n)(10/n-1)\) | 2.77259 | 2.56343 | 1.03972 | 1.60944 | 0.83396 | 0.17329 | 0.12207 |

和为 \(9.11449\)。于是
\[
G(10)=9.11449-10\log10+(1+\gamma)\cdot10=9.11449-23.02585+15.77216=1.86080 .
\]
它与常数项 \(\log2\pi=1.83788\) 只差 \(0.0229\)，在 RH 下的界 \(0.0462\sqrt{10}=0.146\) 之内。再往后，\(G(100)=1.7217\)、\(G(1000)=1.5309\)，与 \(\log2\pi\) 之差分别是 \(-0.116\) 与 \(-0.307\)，对应的界是 \(0.462\) 与 \(1.461\)（本站的数值计算）。

**极点的抵消.** 在 \(s=2\) 处，变换等于 \(-\frac{\zeta'}{\zeta}(2)\cdot\frac12-1+(1+\gamma)\)。用 \(-\frac{\zeta'}{\zeta}(2)\approx0.5700\)，得 \(0.2850-1+1.5772=0.8622\)，可以与 \(\int_1^\infty G(x)x^{-3}dx\) 的数值积分对照；若去掉后两项，\(s\to1\) 时的二阶极点就会留下来。

## 在本问题中的作用

这是第一部的出发点：判据的假设与结论都用 \(G\) 与它的扭 \(G_\chi\) 写成（[[windowed-landau-criterion]]、[[weighted-g-lambda]]），而全书要证明的[[window-inequality|窗口不等式]]就是 \(G_\Lambda\) 在窗口上的单侧上界。第三部的惰性素数恒等式说明几何一侧控制的正是 \(G-G_\chi\)（[[inert-prime-identity]]）：对模 \(d\) 的二次特征，\(1-\chi(p^i)\) 在惰性素数的奇次幂处为 2、偶次幂处为 0、分裂素数处为 0、在 \(d\) 的幂处为 1，所以惰性素数上的截断和加上 \(d\) 处的一项恰好是 \(w(G-G_\chi)(a/w)\) 加上一个显式的主项 {{status:paper}}。第一部的[平滑 Chebyshev 函数](#/book/s-chebyshev)一章给出 \(G\) 与 \(G_\chi\) 的定义与 Mellin 变换的完整推导。

## 常见误区

- **以为第 5 条整条都在代码里.** 只有公式与 \(G\) 一致；方差检验函数的技巧等没有找到。
- **混淆 \(G\) 与 \(\psi(x)-x\).** \(G\) 是积分过一次的版本，在 RH 下是 \(O(\sqrt x)\) 而不是 \(O(\sqrt x\log^2x)\)。
- **以为两份 Lean 定义不同.** `Formalism.Gz` 从 \(n=1\) 求和，`Deduction.G` 的 `ramp` 从 \(n=0\) 求和并带 `max (y / n - 1) 0`；因 \(\Lambda(0)=\Lambda(1)=0\)，而 \(n\le\lfloor y\rfloor\) 时 \(y/n-1\ge0\)，两者对 \(x\ge1\) 相等 {{status:code-review}}。归档中还有第三份写法，见[[chebyshev-three-copies]]。
- **以为正性来自系数.** 起作用的是实零点处留数的符号，不是 \(\Lambda(n)\ge0\)；判据对系数为负的例子同样成立。

## 出处

- 公告（alpoge-remark）第 3–4 页，时间线第 5 条与脚注 3。
- 归档：`src/Formalism/StatementOC.lean`（`Formalism.Sz`、`Formalism.Gz`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean`（`Deduction.ramp`、`Deduction.G`），本站读过。
- 代码地图导读（paper-jaswal-zenodo）§7 Table 3 第 5 条；\(\zeta\) 情形导读（paper-rubinstein-zeta）§I.1（\(G\) 与它的 Mellin 变换）、§I.9。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的定义与 Mellin 变换）、§2.6（数值图与常数 \(2+\gamma-\log4\pi\)）。
- Davenport 2000：显式公式、\(\sum_\rho1/(\rho(1-\rho))\) 与 \(\zeta'(0)/\zeta(0)=\log2\pi\)。
- 数值：本站用 mpmath 计算。
