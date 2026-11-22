## 内容

**加权素数和与它们的核。** 给权重 \(w\)，考虑 \(H(x)=\sum_n\Lambda(n)\,w_n(x)\)。按本书的 Mellin 约定 \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\)（[[mellin-transform]]），每个 \(n\) 贡献 \(n^{-s}K(s)\)，于是 \(A(s)=-\tfrac{\zeta'}{\zeta}(s)K(s)\)（[[log-derivative-l]]）。四种常见的选择：

| 权重 \(w_n(x)\) | \(H(x)\) | 核 \(K(s)\) | 零点 \(\rho\) 的项 | 实零点 \(\beta\) 的符号 |
|---|---|---|---|---|
| \(\mathbf 1_{n\le x}\)（截断） | \(\psi(x)\) | \(\dfrac1s\) | \(-\dfrac{x^\rho}{\rho}\) | 负 |
| \(\log(x/n)_+\)（Cesàro） | \(\displaystyle\int_1^x\psi(t)\frac{dt}t\) | \(\dfrac1{s^2}\) | \(-\dfrac{x^\rho}{\rho^2}\) | 负 |
| \((1-n/x)_+\)（Riesz） | \(\displaystyle\frac1x\int_0^x\psi(t)\,dt\) | \(\dfrac1{s(s+1)}\) | \(-\dfrac{x^\rho}{\rho(\rho+1)}\) | 负 |
| \((x/n-1)_+\)（斜坡） | \(\displaystyle x\int_1^x\psi(t)\frac{dt}{t^2}\) | \(\dfrac1{s(s-1)}\) | \(\dfrac{x^\rho}{\rho(1-\rho)}\) | 正 |

核的计算都是一行：例如 \(\int_n^\infty(x/n-1)x^{-s-1}\,dx=\tfrac1n\cdot\tfrac{n^{1-s}}{s-1}-\tfrac{n^{-s}}s=\tfrac{n^{-s}}{s(s-1)}\)（\(\operatorname{Re}s>1\)）。零点项是 \(A(s)x^s\) 在 \(\rho\) 处的留数，\(-\zeta'/\zeta\) 在那里留数为 \(-1\)，所以是 \(-K(\rho)x^\rho\)。

**比较。**
- **收敛性。** \(\sum_\rho1/|\rho|\) 发散而 \(\sum_\rho1/|\rho|^2\) 收敛，所以截断和的零点和只条件收敛（要按 \(|\operatorname{Im}\rho|<T\) 截断再取极限），后三种绝对收敛。
- **正则性。** \(\psi\) 在素数幂处跳 \(\log p\)；后三种连续，斜坡权的和分段光滑，导数由 Mertens 估计有界（[[mertens-estimates]]）。
- **主项。** 斜坡权的核在 \(s=1\) 有极点，与 \(-\zeta'/\zeta\) 的极点合成二阶极点；\(A(s)x^s\) 在 \(s=1\) 的留数是 \(x\log x-(1+\gamma)x\)。减去它就得到 \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\)（[[smoothed-chebyshev-functions]]）。
- **符号。** 实零点 \(\beta\in(0,1)\) 的项，只有斜坡权给出正的 \(x^\beta/\bigl(\beta(1-\beta)\bigr)\)：\(1-\beta>0\)。所以对斜坡权，一个上界就能排除实零点；对另外三种，实零点把和往下推，需要的是下界。

## 直观理解

在 \(x\) 一侧平滑，等于在 \(s\) 一侧让核衰减得更快。截断相当于用 \(1/s\) 这个衰减最慢的核，代价是零点和只条件收敛、函数有跳跃；积分一次换来 \(|s|^{-2}\) 的衰减，零点和绝对收敛，函数 Lipschitz。斜坡权与 Riesz 权的光滑程度相同，区别只在核的另一个极点放在 \(s=1\) 还是 \(s=-1\)：放在 \(s=1\) 使零点项带上因子 \(1/(1-\rho)\)，实零点的符号随之翻正。这对 \(\zeta\) 无关紧要（它在 \((0,1)\) 上没有实零点），对实特征的 \(L\) 函数和它们的正组合则正是单侧判据需要的。

**为什么只积分一次。** 再积分一次，核会衰减得更快，函数更光滑；但离 \(\psi\) 越远，从加权和的界回到点上的信息就越间接。判据需要的恰好是一阶光滑能给的东西：零点和绝对收敛，\(|H(x)|\le Bx\)，以及 Lipschitz 界。最后一条让窗口上的逐点上界可以只在约 \(\sqrt x\) 个采样点上检验（[[sampled-window-criterion]]），主线论文指出这正是公告给 theta 提升链长度的那个量级 {{status:paper}}。

## 例子

**\(x=10\) 时的斜坡和。** 素数幂 \(2,3,4,5,7,8,9\) 的权重 \(10/n-1\) 分别是 \(4,\tfrac73,\tfrac32,1,\tfrac37,\tfrac14,\tfrac19\)，所以
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=\tfrac{23}4\log2+\tfrac{22}9\log3+\log5+\tfrac37\log7\approx9.1145 ,
\]
\(G(10)=9.1145-10\log10+10(1+\gamma)\approx1.8608\)。对比：\(\psi(10)-10\approx-2.168\)，而 \(G(10)\) 与 RH 下的中心值 \(\log2\pi\approx1.8379\) 只差 \(0.023\)。

**大 \(x\)。** \(x=10^6\) 时 \((\psi(x)-x)/\sqrt x\approx-0.41\)，而 \((G(x)-\log2\pi)/\sqrt x\approx0.0092\)。在 RH 下后者的绝对值不超过 \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\approx0.0462\)；对截断和没有这样的常数，因为 \(\sum_\rho|\rho|^{-1}\) 发散。算到 \(10^7\) 的结果见计算一栏（[计算](#/computations?at=g-function-bound)）。

## 在本问题中的作用

- **选择的对象。** 第一部用斜坡权：\(G\) 与 \(G_\chi\)（[[smoothed-chebyshev-functions]]）的 Mellin 变换是 \(-L'/L\) 除以 \(s(s-1)\)，在 \(s=1\) 处解析，在零点处有显式留数（[[mellin-transform-chebyshev]]）{{status:paper}}。
- **判据要的两件事。** [[windowed-landau-criterion|带窗口的 Landau 判据]]要求 \(|H(x)|\le Bx\) 与实极点处留数为正；斜坡权同时给出这两条（[[positive-residue-real-zeros]]）{{status:paper}}。之后的全部工作是证明加权组合 \(G_\Lambda\)（[[weighted-g-lambda]]）在窗口上的上界（[[window-inequality]]）。
- **公告。** 公告的时间线第 5 条记录了“改用” \(\sum_{n\le X}\Lambda(n)(X/n-1)_+-X\log X+(1+\gamma)X\)，正是 \(G\)（[[timeline-final-grh]]）；归档的 `Formalism.Gz` 是同一个函数 {{status:code-review}}。

## 常见误区

- **平滑不改变强度。** RH 等价于 \(\psi(x)=x+O(x^{1/2+\varepsilon})\)，也等价于 \(G(x)=O(x^{1/2+\varepsilon})\)（[[rh-and-prime-error]]）；平滑只让论证更顺手。
- **\((x/n-1)_+\) 与 \((1-n/x)_+\) 不同。** 两者差一个因子 \(x/n\)，核分别是 \(1/\bigl(s(s-1)\bigr)\) 与 \(1/\bigl(s(s+1)\bigr)\)，实零点的符号相反。
- **减去的主项不是随意的。** \(x\log x-(1+\gamma)x\) 恰好是 \(s=1\) 处的留数；对 \(\chi\neq1\)，线性项 \(\tfrac{L'}{L}(1,\chi)x\) 起同样的作用，抵消核在 \(s=1\) 的极点。
- **\(G\) 的值不是“个数”。** 减去主项之后，\(G(x)\) 是一个误差项：\(G(1)=1+\gamma\)，\(G(10)\approx1.86\)，RH 下它在 \(\log2\pi\) 附近以 \(\sqrt x\) 的幅度振荡。单个值没有计数意义，要看的是它相对 \(\sqrt x\) 的大小。

## 出处

- Ingham 1932（*The Distribution of Prime Numbers*）；Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：Cesàro 与 Riesz 平均、平滑的显式公式。
- 主线论文（paper-adriazola-route）§2.1（(2.1)–(2.5)）、§2.6（数值图）。
- 公告（alpoge-remark）第 3–4 页，时间线第 5 条。
- 归档：`src/Formalism/StatementOC.lean`（`Formalism.Gz`）。
