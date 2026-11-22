## 陈述

**定理（Landau，积分形式）。** 设 \(f\ge0\) 在 \([0,\infty)\) 上局部可积，
\[
F(s)=\int_0^\infty f(u)\,e^{-su}\,du
\]
的收敛横坐标为有限数 \(\sigma_c\)，即积分对实数 \(\sigma>\sigma_c\) 收敛、对 \(\sigma<\sigma_c\) 发散。则 \(F\)（它在 \(\operatorname{Re}s>\sigma_c\) 上全纯）不能解析延拓到实点 \(s=\sigma_c\) 的任何邻域。

**级数形式。** 若 \(a_n\ge0\)，[[dirichlet-series|Dirichlet 级数]] \(D(s)=\sum_{n\ge1}a_nn^{-s}\) 的收敛横坐标 \(\sigma_c\) 有限，则 \(s=\sigma_c\) 是 \(D\) 的奇点。（Dirichlet 级数是 Laplace–Stieltjes 积分 \(\int e^{-su}\,dA(e^u)\)，证明相同。）

**等价的读法。** 若 \(F\) 能解析延拓到一个包含实半直线 \((\theta,\infty)\) 的区域，则 \(\sigma_c\le\theta\)：积分在整个 \(\operatorname{Re}s>\theta\) 上收敛，并在那里等于 \(F\)。对非负函数，收敛与绝对收敛是一回事，所以“延拓能走多远，积分就收敛多远”。

**推论（单侧判据）。** 设 \(0<\theta<1\)。若存在 \(C\) 与 \(x_0\)，使平滑 Chebyshev 函数满足 \(G(x)\le Cx^\theta\) 对一切 \(x\ge x_0\) 成立，则 \(\zeta(s)\neq0\) 对一切 \(\operatorname{Re}s>\theta\) 成立。

**证明。** 设 \(F\) 延拓到以 \(\sigma_c\) 为心、半径 \(\varepsilon\) 的圆盘上。取 \(\sigma_0=\sigma_c+1\)。半平面 \(\operatorname{Re}s>\sigma_c\) 与这个小圆盘的并包含以 \(\sigma_0\) 为心、半径 \(1+\delta\) 的圆盘，只要 \(\delta>0\) 足够小（大圆盘伸出半平面的部分是一个宽 \(\delta\)、高约 \(2\sqrt{2\delta}\) 的月牙，取 \(\sqrt{2\delta+\delta^2}+\delta<\varepsilon\) 即可）。于是 \(F\) 在 \(\sigma_0\) 处的 Taylor 级数在 \(s=\sigma_c-\delta\) 处收敛。因为 \(\sigma_0>\sigma_c\)，可以在积分号下求导，\(F^{(k)}(\sigma_0)=\int_0^\infty(-u)^kf(u)e^{-\sigma_0u}\,du\)，所以
\[
F(\sigma_c-\delta)=\sum_{k\ge0}\frac{F^{(k)}(\sigma_0)}{k!}(-1-\delta)^k=\sum_{k\ge0}\int_0^\infty f(u)\,e^{-\sigma_0u}\,\frac{\bigl((1+\delta)u\bigr)^k}{k!}\,du .
\]
每一项都非负（这里用到 \(f\ge0\)），由单调收敛定理可以把求和放进积分：
\[
\sum_{k\ge0}\int_0^\infty\cdots=\int_0^\infty f(u)\,e^{-\sigma_0u}e^{(1+\delta)u}\,du=\int_0^\infty f(u)\,e^{-(\sigma_c-\delta)u}\,du<\infty .
\]
积分在 \(\sigma_c-\delta<\sigma_c\) 处收敛，与 \(\sigma_c\) 的定义矛盾。

**推论的证明。** 对 \(u\ge\log x_0\)，\(f(u)=Ce^{\theta u}-G(e^u)\ge0\)；在 \([0,\log x_0]\) 上的有限一段只给 Laplace 变换加上一个整函数，不影响奇点。记 \(F_G(s)=\int_1^\infty G(x)x^{-s-1}dx\)（换元 \(x=e^u\) 后就是 \(G(e^u)\) 的 Laplace 变换），则 \(f\) 的变换是 \(C/(s-\theta)-F_G(s)\)。\(F_G\) 在 \(\mathbb C\) 上亚纯，在 \(s=1\) 处解析，在 \(\operatorname{Re}s>0\) 中的极点只在 \(\zeta\) 的零点处（[[mellin-transform-chebyshev]]）。\(\zeta\) 在实区间 \((0,1)\) 上没有零点，所以这个变换沿实半直线 \((\theta,\infty)\) 解析。由上面的等价读法，\(\sigma_c\le\theta\)，积分在 \(\operatorname{Re}s>\theta\) 上收敛并全纯；于是 \(F_G\) 在 \(\operatorname{Re}s>\theta\) 上全纯，\(\zeta\) 在那里的零点（它们是 \(F_G\) 的极点）不存在。

## 直观理解

Laplace 变换在收敛线上的奇点，是 \(f\) 的增长被“感觉到”的地方。\(f\ge0\) 时没有相消：对实数 \(\sigma\) 与任意 \(t\)，\(|F(\sigma+it)|\le F(\sigma)\)，实轴总是最坏的方向，所以增长率 \(e^{\sigma_cu}\) 必定在实点 \(\sigma_c\) 处造成奇点。\(f\) 变号时，振荡可以把奇点推离实轴，实点处反而是解析的。

用 Taylor 系数说同一件事：在实点 \(\sigma_0\) 处，\(\tfrac{(-1)^k}{k!}F^{(k)}(\sigma_0)=\int f(u)e^{-\sigma_0u}\tfrac{u^k}{k!}du\ge0\)，也就是说 \(F(\sigma_0-w)\) 作为 \(w\) 的幂级数系数全非负。非负系数幂级数的收敛半径一定在正实轴上的点达到（Pringsheim 定理），Landau 定理就是它的 Laplace 版本。

把它用到素数上：若 \(G\) 只从一侧有界，\(Cx^\theta-G\) 就是一个非负函数，它的变换必须一直解析到实点 \(\theta\)；\(\zeta\) 的零点会在 \(\operatorname{Re}s>\theta\) 中给出极点，而单侧界不允许这样的极点存在。实零点还可以直接用符号排除：在实零点 \(\beta\in(\theta,1)\) 处 \(F_G\) 的留数是 \(-m/(\beta(\beta-1))>0\)，于是 \(C/(\sigma-\theta)-F_G(\sigma)\to-\infty\)（\(\sigma\downarrow\beta\)），而非负函数的变换在实轴上非负。

**这个判据没有丢掉强度。** 反过来，若黎曼猜想成立，显式公式 \(G(x)=\log2\pi+\sum_\rho x^\rho/(\rho(1-\rho))+O(x^{-2})\) 中每一项的模不超过 \(x^{1/2}/|\rho|^2\)，于是 \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\)（[[explicit-formula]]）。所以“对每个 \(\varepsilon>0\)，\(G(x)\le C_\varepsilon x^{1/2+\varepsilon}\) 对一切大 \(x\) 成立”与黎曼猜想等价：单侧界既是必要的也是充分的。难点全在证明这个界，Landau 定理只是把它翻译成零点的语言。

## 例子

**变号使结论失效。** \(f(u)=e^u\)：\(F(s)=1/(s-1)\)，\(\sigma_c=1\)，在 \(1\) 处有极点。\(f(u)=e^u\cos u\)：\(|f(u)e^{-\sigma u}|\) 可积当且仅当 \(\sigma>1\)，所以 \(\sigma_c=1\)；但
\[
F(s)=\frac{s-1}{(s-1)^2+1},
\]
极点在 \(1\pm i\)，在实点 \(s=1\) 处解析（\(F(1)=0\)）。数值核对：\(s=\tfrac32\) 时 \(F=0.5/1.25=0.4\)，与直接数值积分一致。\(f(u)=e^u(1+\cos u)\ge0\)：\(F(s)=\tfrac1{s-1}+\tfrac{s-1}{(s-1)^2+1}\)，在 \(1\) 处有极点，与定理一致。（带窗口判据页面上的 \(x^{0.8}\cos(\log x)\) 是同一个例子的乘性写法。）

**Dirichlet 级数。** \(\zeta(s)=\sum n^{-s}\)，系数为 1，\(\sigma_c=1\)，\(s=1\) 是极点；\(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) 同样。交错级数 \(\eta(s)=\sum(-1)^{n-1}n^{-s}=(1-2^{1-s})\zeta(s)\) 的收敛横坐标是 \(0\)（\(s=0\) 时 \(1-1+1-\cdots\) 发散），但 \(\eta\) 是整函数，在 \(0\) 处解析：系数不非负，定理不适用。

**振荡定理：两侧的界都不能更好。** \(\zeta\) 有零点 \(\rho_0\approx\tfrac12+14.1347i\)。若对某个 \(\theta<\tfrac12\) 有 \(G(x)\le Cx^\theta\)（一切大 \(x\)），推论就给出 \(\operatorname{Re}s>\theta\) 中没有零点，与 \(\rho_0\) 矛盾；所以对每个 \(\theta<\tfrac12\)，\(G(x)>x^\theta\) 对任意大的 \(x\) 成立。对 \(f(u)=G(e^u)+Ce^{\theta u}\) 做同样的论证（这时变换是 \(F_G(s)+C/(s-\theta)\)，实零点处的留数符号对这一侧不利，但 \(\zeta\) 在 \((0,1)\) 上没有实零点），又得到 \(G(x)<-x^\theta\) 对任意大的 \(x\) 成立。这就是 Landau 式的振荡定理：\(G(x)-\log2\pi\) 在两个方向上都至少达到 \(x^{1/2-\varepsilon}\) 的量级。复零点的项正负交替，Landau 定理说明它们在两侧都留下了大小约 \(x^{1/2}\) 的偏离。

**一个经典应用：\(L(1,\chi)\neq0\)。** 设 \(\chi\) 是非平凡的实特征，例如模 4 的 \(\chi_4\)。乘积 \(\zeta(s)L(s,\chi)=\sum_n b_nn^{-s}\)，\(b_n=\sum_{d\mid n}\chi(d)\ge0\)。对 \(\chi_4\)，\(b_n\) 是 \(n\) 表示成两个平方和的方法数的四分之一：\(b_1,\dots,b_{10}=1,1,0,1,2,0,0,1,1,2\)，例如 \(5=1^2+2^2\) 有 8 种写法（计符号与次序），\(b_5=2\)。若 \(L(1,\chi)=0\)，这个零点抵消了 \(\zeta\) 的极点，乘积是整函数；由 Landau 定理级数处处收敛，在实轴上为正。但 \(\zeta(-2)=0\)，乘积在 \(s=-2\) 处为零，矛盾。Mathlib 对二次特征正是这样证明 \(L(1,\chi)\neq0\) 的：私有定理 `LFunction_apply_one_ne_zero_of_quadratic` 调用 `ArithmeticFunction.LSeries_positive_of_differentiable_of_eqOn`，后者说非负系数级数若在一个右半平面上与整函数相等，则该整函数在实轴上为正 {{status:mathlib}}。

## 在本问题中的作用

- **主线论文的出发点。** 主线论文的摘要与 §2 开头说：按 Landau 的经典定理，黎曼猜想由素数加权和的一个单侧界推出 {{status:paper}}。第一部的整个解析框架就是把这句话做成精确的、可用于 \(L\) 函数族的形式。
- **为什么窗口情形要换一种论证。** 下游的论证只在一列稀疏的窗口 \([Y,Y^\lambda]\) 上给出 \(G_\Lambda(x)\le x^\theta\)（[[windows-of-exponent]]）。在窗口之外 \(Cx^\theta-G_\Lambda(x)\) 可以很负，上面证明中“每一项都非负、用单调收敛交换求和与积分”的一步就失效了，而且 Taylor 级数的全部系数之和看见的是整条半直线，不是一个窗口。带窗口的 Landau 判据（[[windowed-landau-criterion]]，主线论文 Theorem 2.4）因此改为只看**单个**足够高阶的 Taylor 系数：核 \(e^{-\sigma_1u}u^k/k!\) 集中在一个窗口上，最近的奇点决定系数的大小，其余奇点由 [[cauchy-estimates|Cauchy 估计]]压低 {{status:paper}}。主线论文在证明后明确说，它用对 Taylor 系数的计数代替了 Landau 关于非负函数 Dirichlet 积分的引理 {{status:paper}}。
- **正性换了位置。** 经典证明要求被积函数处处非负；窗口版本只要求单侧界加上实极点处留数为正。对 \(G\) 与 \(G_\chi\) 的正组合，后者自动成立，因为 \(\rho(\rho-1)<0\) 与权重为正（[[positive-residue-real-zeros]]、[[which-positivity-is-used]]）{{status:paper}}。
- **归档中的经典版本。** 归档还证明了一个不带窗口的判据（[[non-windowed-criterion]]）：若 \(G_\Lambda(y)\le y^\theta\) 对一切 \(y\ge y_0\) 成立则零点自由，用的正是经典的单调收敛论证，但它不在通往最终定理的主路径上 {{status:paper}}；另有一个整函数情形的 Landau 引理（[[landau-entire-lemma]]）。窗口判据的各个引理在 `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/` 目录中 {{status:code-review}}。
- **Mathlib 有什么。** Mathlib 有证明中的“Taylor 系数非负则函数值非负”这一步（`DifferentiableOn.nonneg_of_iteratedDeriv_nonneg`）与上面的级数正性推论，但本站在固定版本中没有找到 Landau 定理本身 {{status:mathlib}}。

## 常见误区

- **“非负”可以只对充分大的 \(u\) 成立。** 有限的一段只给变换加一个整函数；推论正是这样用的。但对窗口不行：窗口之间的区间是无穷长的。
- **结论只关于实点。** 定理说 \(\sigma_c\) 是奇点，不说收敛线上没有别的奇点，也不说奇点是极点（可以是支点）。
- **收敛横坐标与绝对收敛横坐标。** 对非负的 \(f\) 或 \(a_n\) 两者相同；对一般系数，\(\eta\) 的例子说明二者与奇点的位置可以都不同。
- **推论需要知道 \(F_G\) 的全部极点。** 判据本身不涉及零点；把它翻译成零点自由区域，要用 \(F_G\) 的亚纯延拓、它在 \(s=1\) 处解析，以及 \(\zeta\) 在 \((0,1)\) 上没有实零点（或者实零点处留数的符号）。

## 出处

- Landau 1905（E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61）：非负系数的 Landau 定理。
- Widder 1941（D. V. Widder, *The Laplace Transform*, Princeton）：Laplace 积分形式的 Landau 定理。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：Landau 定理及其应用。
- 主线论文（paper-adriazola-route）摘要与 §2 开头（Landau 定理的作用）、§2.3 Theorem 2.4 及证明后的说明（以 Taylor 系数的计数代替 Landau 引理）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.1（单侧判据）。
- Mathlib（本站固定版本 tag v4.33.1）：`Mathlib/Analysis/Complex/Positivity.lean`（`DifferentiableOn.nonneg_of_iteratedDeriv_nonneg`）；`Mathlib/NumberTheory/LSeries/Positivity.lean`（`LSeries.positive_of_differentiable_of_eqOn`、`ArithmeticFunction.LSeries_positive_of_differentiable_of_eqOn`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_apply_one_ne_zero_of_quadratic`）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/`。
