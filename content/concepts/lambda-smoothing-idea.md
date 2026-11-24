## 内容

从素数到零点最直接的桥是[[explicit-formula]]。这条路线不直接用 \(\psi(x)\)，而用斜坡 \((x/n-1)_+\) 给素数幂加权、再减去主项：
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x\qquad(x\ge1),
\]
\(\gamma\) 是 Euler 常数（[[smoothed-chebyshev-functions]]）。交换求和与积分得 \(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)t^{-2}\,dt\)，而 \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\)，所以
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x .
\]
除了一个线性项，\(G\) 就是素数计数的误差 \(\psi(t)-t\) 对 \(dt/t^2\) 积分一次。

对 \(\operatorname{Re}s>1\)，逐项计算 Mellin 变换得
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}.
\]
由 \(-\zeta'/\zeta(s)=\frac1{s-1}-\gamma+O(s-1)\) 与 \(\frac1{s(s-1)}=\frac1{s-1}-1+O(s-1)\)，第一项在 \(s=1\) 处的主部恰是 \(\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}\)，被后两项消去。所以变换延拓到 \(s=1\) 处解析，在 \(\operatorname{Re}s>0\) 中的极点恰在 \(\zeta\) 的零点；\(m\) 重零点 \(\rho\) 处的留数是 \(m/(\rho(1-\rho))\)，在实零点 \(\rho\in(0,1)\) 处为正（[[mellin-transform-chebyshev]]）。移动积分线给出绝对收敛的显式公式
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)} .
\]
在黎曼猜想下 \(|x^\rho|=\sqrt x\)，而 \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\)，所以 \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\)。反过来，一个零点 \(\rho=\beta+i\gamma_\rho\)（\(\beta>\tfrac12\)）与它的共轭一起贡献
\[
2\operatorname{Re}\frac{x^\rho}{\rho(1-\rho)}=\frac{2x^\beta}{|\rho(1-\rho)|}\cos\bigl(\gamma_\rho\log x-\alpha_\rho\bigr),\qquad\alpha_\rho=\arg\bigl(\rho(1-\rho)\bigr),
\]
振幅是 \(x^\beta\)，正负交替。所以应当只用 \(G\) 的上界就能排除它。

经典的论证如下。设 \(0\le\theta<1\)，且对 \(x\ge x_0\) 有 \(G(x)\le Cx^\theta\)。函数 \(Cx^\theta-G(x)\) 在 \(x\ge x_0\) 上非负，由 [[landau-nonnegative-coefficients]]，它的 Mellin 变换 \(F(s)=\frac C{s-\theta}-A(s)\)（\(A\) 是上面的变换）在收敛横坐标 \(\sigma_c\) 这个实点处有奇点，并且 \(F(\sigma)\) 对实数 \(\sigma>\sigma_c\) 有下界。若 \(\sigma_c>\theta\)，这个奇点只能是 \(\zeta\) 的一个实零点 \(\beta\)，\(A\) 在那里有正留数，于是 \(\sigma\downarrow\beta\) 时 \(F(\sigma)\to-\infty\)，矛盾。所以积分在 \(\operatorname{Re}s>\theta\) 上收敛，\(A\) 在那里全纯，\(\zeta\) 在 \(\operatorname{Re}s>\theta\) 上没有零点 {{status:classical}}。

这条路线的算术部分声称的上界只在一列稀疏的窗口 \([Y,Y^{3/2}]\) 上成立。带窗口的 Landau 判据说这也够了：它不对全部 Taylor 系数求和，而只看变换在一点处的一个高阶 Taylor 系数，这个系数基本上只看见一个窗口里的 \(G\)。最近的极点是实的时取实轴上的点；最近的是一对共轭复极点时，可以把这一点竖直平移，使最近的极点唯一（[[windowed-landau-pole-data]]、[[windowed-landau-criterion]]）。于是对 \(\zeta\) 的情形，任务变成：

对每个 \(\varepsilon>0\)，有任意大的 \(Y\)，使 \(G(x)\le x^{1/2+\varepsilon}\) 对一切 \(x\in[Y,Y^{3/2}]\) 成立。

这是素数和的一个上界，而 Chebyshev 的方法给出的正是素数和的上界（[[stepanov-determinant-idea]]）。斜坡还有第二个好处：几何一侧在惰性素数处产生的可除指数带一个截断 \(w\) 时形如 \((a/p^i-w)_+=w\,(x/p^i-1)_+\)，\(x=a/w\)，恰好是 \(G\) 的核放大 \(w\) 倍（[[invariant-derivation-cm-idea]]）。

## 例子

\(n\le10\) 中 \(\Lambda(n)\neq0\) 的是 \(2,3,4,5,7,8,9\)，各项 \(\Lambda(n)(10/n-1)\) 依次约为 \(2.7726\)、\(2.5634\)、\(1.0397\)、\(1.6094\)、\(0.8340\)、\(0.1733\)、\(0.1221\)，和为 \(9.1145\)。于是
\[
G(10)=9.1145-10\log10+10(1+\gamma)=9.1145-23.0259+15.7722=1.8608 .
\]
它与常数项 \(\log2\pi=1.8379\) 只差 \(0.0229\)，在黎曼猜想下的界 \(0.0462\sqrt{10}=0.146\) 之内。同样算得 \(G(100)=1.7217\)、\(G(1000)=1.5309\)，与 \(\log2\pi\) 之差 \(-0.116\)、\(-0.307\)，对应的界是 \(0.462\)、\(1.461\)。

假设 \(\zeta\) 在 \(\rho=0.6+10i\) 处有零点，看它对 \(G\) 做什么。\(|\rho(1-\rho)|=|0.6+10i|\,|0.4-10i|\approx100.26\)，所以 \(\rho\) 与 \(\bar\rho\) 贡献振幅约为 \(0.01995\,x^{0.6}\) 的振荡。取 \(\varepsilon=0.01\)，要证的上界是 \(x^{0.51}\)；振幅超过它当且仅当 \(x^{0.09}>50.1\)，即 \(x>10^{18.9}\)。余弦作为 \(\log x\) 的函数周期是 \(2\pi/10\approx0.63\)，而窗口 \([Y,Y^{3/2}]\) 在对数尺度上的长度 \(\tfrac12\log Y\) 在 \(Y>4\) 时就超过一个周期。所以在 \(10^{19}\) 以外的每个窗口里，这一项都会在某处把 \(G\) 推到 \(x^{0.51}\) 以上，除非别的零点恰好把它压下去；判据的证明正是排除这种可能。

## 在本问题中的作用

\(G\) 与它对特征的扭 \(G_\chi\) 的定义、Mellin 变换与增长估计在[平滑 Chebyshev 函数](#/book/s-chebyshev)一章，带窗口的判据及其完整证明在[带窗口的 Landau 判据](#/book/s-landau)一章。对一般的本原特征 \(\psi\)，上界要对正组合 \(G_{\mathrm{cyc}\,\psi}\) 证明（[[level]]），指数是 \(\tfrac12+9\varepsilon\)，这就是[[window-inequality]]，是这条路线要证明的不等式，后面各部讲路线怎样声称证明它；由它推出 (ZF) 的一步是 [[main-theorem-analytic]]。

## 出处

- Landau 1905（非负系数的 Dirichlet 积分在收敛横坐标的实点处有奇点）；Montgomery–Vaughan 2007；Davenport 2000（显式公式与 \(\sum_\rho1/(\rho(1-\rho))\)）。
- paper-adriazola-route §2.1（\(G\) 与它的 Mellin 变换）、§2.3 Theorem 2.4、§2.4 Corollary 2.5（窗口判据）、§2.6（数值）。
- paper-rubinstein-zeta §I.1；§I.9 的对照表第 5 条。
- alpoge-remark，时间线第 5 条（“改用 \(\Lambda\)”的公式）。
- alpoge-lean-archive：`src/Formalism/StatementOC.lean`（`Formalism.Sz`、`Formalism.Gz`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean`（`Deduction.ramp`、`Deduction.G`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/landauWindow.lean`（`landau_window`）。
- 数值用 mpmath 计算。
