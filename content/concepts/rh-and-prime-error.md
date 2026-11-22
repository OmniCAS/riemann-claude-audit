## 陈述

记 \(\Theta=\sup\{\operatorname{Re}\rho:\ \zeta(\rho)=0,\ 0<\operatorname{Re}\rho<1\}\in[\tfrac12,1]\)。

1. **误差项由零点决定。** \(\psi(x)-x=O(x^\Theta\log^2x)\)；并且对每个 \(\varepsilon>0\)，\(\psi(x)-x\) 不是 \(O(x^{\Theta-\varepsilon})\)。
2. **RH 的等价形式。** 下列各条等价：(a) RH；(b) \(\psi(x)=x+O(\sqrt x\log^2x)\)；(c) 对每个 \(\varepsilon>0\)，\(\psi(x)=x+O_\varepsilon(x^{1/2+\varepsilon})\)；(d) \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)。
3. **单侧界已经足够。** 设 \(0<\theta<1\)。若对一切充分大的 \(x\) 有 \(\psi(x)-x\le Cx^\theta\)（或 \(\ge-Cx^\theta\)），则 \(\zeta\) 在 \(\operatorname{Re}s>\theta\) 中没有零点。
4. **特征。** 对非主特征 \(\chi\)，\(L(s,\chi)\) 的 GRH 等价于 \(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\)（[[twisted-chebyshev]]）。单侧形式要注意方向：下界 \(\psi(x,\chi)\ge-Cx^\theta\) 排除 \(\operatorname{Re}s>\theta\) 中的零点，上界 \(\psi(x,\chi)\le Cx^\theta\) 排除不了实零点。

**(2) 中 (a)\(\Rightarrow\)(b)。** 用截断显式公式（[[explicit-formula]]）取 \(T=x\)：\(\psi(x)-x=-\sum_{|\operatorname{Im}\rho|\le x}x^\rho/\rho+O(\log^2x)\)。RH 下 \(|x^\rho|=\sqrt x\)，而由零点计数（[[zero-counting-riemann-von-mangoldt]]）\(\sum_{|\operatorname{Im}\rho|\le T}1/|\rho|=O(\log^2T)\)。

**(c)\(\Rightarrow\)(a)。** \(\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s-\tfrac1{s-1}\)（\(\operatorname{Re}s>1\)）。若 (c) 成立，左边在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上绝对收敛、全纯，右边因此在那里没有极点，\(\zeta\) 没有零点。

**(3) 的证明。** 令 \(f(u)=Ce^{\theta u}-\bigl(\psi(e^u)-e^u\bigr)\)，对大的 \(u\) 非负；有限的起始段只给 Laplace 变换加一个整函数。它的 Laplace 变换（[[laplace-transform]]）是 \(\tfrac C{s-\theta}+\tfrac{\zeta'}{\zeta}(s)\tfrac1s+\tfrac1{s-1}\)。在实轴上 \(s>\theta\) 处它没有奇点：\(s=1\) 处两个极点相消，\(\zeta\) 在 \((0,1)\) 上没有实零点。由 Landau 定理（[[landau-nonnegative-coefficients]]），收敛横坐标不超过 \(\theta\)，变换在 \(\operatorname{Re}s>\theta\) 中全纯，那里的零点会是 \(\zeta'/\zeta\) 的极点，所以不存在。对 (4) 的上界，\(\tfrac{L'}{L}(s,\chi)\tfrac1s\) 在实零点 \(\beta\) 处留数为 \(m/\beta>0\)，这样的极点 Landau 定理允许出现；对下界，留数为 \(-m/\beta<0\)，与变换在实轴上取正值矛盾。

## 直观理解

由显式公式，\(\psi(x)-x\) 是零点项 \(-x^\rho/\rho\) 的叠加，最大的振幅是 \(x^\Theta\)。所以“误差项的指数”与“零点实部的上确界”是同一个数，RH 就是这个数等于 \(\tfrac12\)。反方向更有意思：并不需要双侧的界。一个偏离直线的复零点贡献一个在 \(\log x\) 上振荡的项，它在正负两侧都会达到 \(x^\beta\) 的大小，所以单侧的界就排除了它；实零点则只往一个方向推，需要的是那个方向的界。目前只知道 \(\Theta\le1\)：连 \(\Theta<1\)（某条竖带 \(1-\delta<\operatorname{Re}s<1\) 中没有零点）都还没有人证明，已知的零点区域都随高度变窄。第一部正是从这里切入：把单侧界再减弱到只在一列窗口上成立（[[windowed-landau-criterion]]）。

## 例子

**数值大小**（直接筛出素数计算；\(\operatorname{li}\) 用 mpmath）：

| \(x\) | \(\psi(x)-x\) | \(\sqrt x\log^2x\) | \(\pi(x)-\operatorname{li}(x)\) | \(\sqrt x\log x\) |
|---|---|---|---|---|
| \(10^2\) | \(-5.955\) | \(212.1\) | — | — |
| \(10^4\) | \(13.397\) | \(8483\) | \(-17.14\) | \(921.0\) |
| \(10^6\) | \(-413.4\) | \(190870\) | \(-129.5\) | \(13816\) |

误差远小于 (b)、(d) 中的量级，带常数 \(1/(8\pi)\) 的版本见 [[schoenfeld-bounds]]。

**一个假想的零点会怎样。** 若 \(\zeta\) 有零点 \(\rho=0.8+30i\)，它与共轭零点给 \(\psi(x)-x\) 加上 \(-2\operatorname{Re}(x^\rho/\rho)\)，振幅 \(2x^{0.8}/|\rho|\approx0.067\,x^{0.8}\)。在 \(x=10^6\) 处这是约 \(4200\)，在 \(x=10^{12}\) 处约 \(2.7\times10^8\)，而 \(\sqrt x\log^2x\approx7.6\times10^8\)；但 \(x^{0.8}/(\sqrt x\log^2x)\to\infty\)，所以 (b) 迟早被破坏，并且由于振荡，上界与下界都会被破坏。

## 在本问题中的作用

- **第一部的切入点。** (3) 是经典的单侧判据；对 \(G\) 的同一论证给出：若对一切大 \(x\) 有 \(G(x)\le Cx^\theta\)，则 \(\zeta\) 在 \(\operatorname{Re}s>\theta\) 中没有零点。开发用的是更弱的假设：只在一列窗口 \([Y,Y^\lambda]\) 上成立（[[windowed-landau-criterion]]）{{status:paper}}。
- **为什么平滑。** 换成 \(G\) 后，零点项是 \(x^\rho/\bigl(\rho(1-\rho)\bigr)\)，实零点的符号变为正，于是对 \(\zeta\) 与 \(L(s,\chi)\) 的正组合，同一个“上界”就够了（[[smoothed-prime-sums]]、[[positive-residue-real-zeros]]）{{status:paper}}。
- **强度。** (2) 说明窗口不等式 \(G_\Lambda(x)\le x^{1/2+\varepsilon}\) 并没有比 RH 弱：反过来 GRH 推出它对一切大 \(x\) 成立（[[window-inequality-strength]]）{{status:paper}}。数值上的大小见计算一栏（[计算](#/computations?at=g-function-bound)）。

## 常见误区

- **“误差 \(O(\sqrt x)\)”。** RH 给出的是 \(O(\sqrt x\log^2x)\)，而且无条件地 \(\psi(x)-x\) 无穷多次超过 \(c\sqrt x\log\log\log x\)；\(O(\sqrt x)\) 是错的。
- **单侧界的方向。** 对 \(\zeta\) 两个方向都行，因为它在 \((0,1)\) 上没有实零点；对实特征的 \(L\) 函数，\(\psi(x,\chi)\) 的上界排除不了实零点（Siegel 零点那样的零点恰好使 \(\psi(x,\chi)\) 偏负）。
- **\(\pi(x)<\operatorname{li}(x)\) 不是定理。** 在算到的范围里 \(\pi(x)-\operatorname{li}(x)\) 都是负的（上表），这是素数平方缺席造成的约 \(-\tfrac12\operatorname{li}(\sqrt x)\approx-\sqrt x/\log x\) 的偏移；但这个差无穷多次变号（振荡定理），第一次变号出现在极大的 \(x\) 处。有限的数值不能代替对一切 \(x\) 的陈述。
- **\(\operatorname{li}\) 与 \(x/\log x\)。** (d) 中必须用 \(\operatorname{li}(x)\)；\(\pi(x)-x/\log x\) 的大小约为 \(x/\log^2x\)，与零点无关。

## 出处

- Titchmarsh 1986（*The Theory of the Riemann Zeta-Function*）；Ingham 1932（*The Distribution of Prime Numbers*）：误差项与零点的等价、振荡定理。
- Davenport 2000（*Multiplicative Number Theory*）：截断显式公式。
- Landau 1905（E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61）：非负函数的 Laplace 变换的实奇点。
- 主线论文（paper-adriazola-route）§2.3 Theorem 2.4、§2.4 Corollary 2.5、§2.6；\(\zeta\) 情形导读（paper-rubinstein-zeta）§I.1（单侧判据）。
