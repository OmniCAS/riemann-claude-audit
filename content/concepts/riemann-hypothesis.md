## 陈述

**2026 年 12 月补记。** 第 384 组把这条断言放在所有数域中。取有理数域即可得到这里的命题。 [阅读数域专题](#/openai/start)

**黎曼猜想**（Riemann Hypothesis，简称 RH）断言：[[riemann-zeta-function]]的每个非平凡零点 \(\rho\) 都满足 \(\operatorname{Re}\rho=\tfrac12\)。

由[[critical-strip-line]]中的命题 1 与上一节的定理，非平凡零点都在开带 \(0<\operatorname{Re}s<1\) 中，带外的零点只有平凡零点 \(-2,-4,-6,\dots\)。所以 RH 也可以写成不提临界带的形式：对一切 \(s\in\mathbb C\)，若 \(\zeta(s)=0\) 且 \(s\notin\{-2,-4,-6,\dots\}\)，则 \(\operatorname{Re}s=\tfrac12\)。

猜想提出于 1859 年，是 Hilbert 第八问题与 Clay 千禧年问题的一部分。在经典文献中它是公开问题；2026 年公布的一份 Lean 形式化声称给出了证明，这一声称与它的核验见[核验与代码](#/book/part-event)。

### 等价形式

下列命题互相等价。

(i) RH。

(ii) 对一切 \(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)，有 \(\zeta(s)\neq0\)。

(iii) 令 \(\Xi(z)=\xi(\tfrac12+iz)\)，其中 \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\)（[[completed-zeta]]）。\(\Xi\) 是复变量 \(z\) 的偶整函数，在实轴上取实值；它的零点都是实数。

(iv) 对每个 \(\varepsilon>0\)，\(\psi(x)=\sum_{n\le x}\Lambda(n)=x+O_\varepsilon(x^{1/2+\varepsilon})\)，其中 \(\Lambda\) 是[[von-mangoldt-function]]。

(v) 对每个 \(\varepsilon>0\)，\(M(x)=\sum_{n\le x}\mu(n)=O_\varepsilon(x^{1/2+\varepsilon})\)，其中 \(\mu\) 是 Möbius 函数。

在 RH 下还有更精确的误差：\(\psi(x)=x+O(\sqrt x\log^2x)\)，\(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)。其他等价形式（除数和的不等式、Li 系数的正性、Weil 的正性判据、Nyman–Beurling 的逼近问题）见[等价形式与推论](#/book/p-equivalents)一章。

## 证明

(i)\(\Leftrightarrow\)(ii) 是临界带一节中命题 2 的推论：零点 \(\rho\) 与 \(1-\rho\) 同时出现，所以左半带有零点当且仅当右半带有零点。

(i)\(\Leftrightarrow\)(iii)。\(\Xi\) 是整函数，因为 \(\xi\) 是。由 \(\xi(1-s)=\xi(s)\) 得 \(\Xi(-z)=\Xi(z)\)；对实数 \(z\)，由 \(\xi(\bar s)=\overline{\xi(s)}\) 得 \(\overline{\Xi(z)}=\xi(\tfrac12-iz)=\Xi(z)\)。由临界带一节命题 1，\(\xi\) 的零点恰好是非平凡零点，所以 \(\Xi\) 的零点是 \(z=-i(\rho-\tfrac12)=\gamma-i(\beta-\tfrac12)\)，它是实数当且仅当 \(\beta=\tfrac12\)。

(iv)\(\Rightarrow\)(ii)。对 \(\operatorname{Re}s>1\)，由 \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}=s\int_1^\infty\psi(x)x^{-s-1}dx\) 得
\[
\int_1^\infty\bigl(\psi(x)-x\bigr)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1}.
\]
若 \(\psi(x)-x=O(x^{1/2+\varepsilon})\)，左边在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 中绝对收敛且全纯，右边因此在那里没有极点。而 \(\zeta\) 的 \(m\) 重零点 \(\rho\) 是右边的极点，留数为 \(-m/\rho\neq0\)。所以 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 中没有零点；\(\varepsilon\) 任意。

(ii)\(\Rightarrow\)(iv)。截断的[[explicit-formula]]：对 \(x\ge2\) 与 \(2\le T\le x\)，
\[
\psi(x)=x-\sum_{|\gamma|\le T}\frac{x^\rho}{\rho}+O\Bigl(\frac{x\log^2x}{T}+\log x\Bigr),
\]
和式按重数对 \(|\operatorname{Im}\rho|\le T\) 的非平凡零点求和。在 RH 下 \(|x^\rho|=\sqrt x\)，而由[[zero-counting-riemann-von-mangoldt]]，高度在 \([k,k+1]\) 中的零点有 \(O(\log k)\) 个，所以 \(\sum_{|\gamma|\le T}1/|\rho|=O(\log^2T)\)。取 \(T=x\) 得 \(\psi(x)-x=O(\sqrt x\log^2x)\)。

(v)\(\Rightarrow\)(ii) 与上面相同：\(1/\zeta(s)=\sum_n\mu(n)n^{-s}=s\int_1^\infty M(x)x^{-s-1}dx\)，若 \(M(x)=O(x^{1/2+\varepsilon})\)，积分在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 中全纯，\(1/\zeta\) 在那里没有极点。反方向要用 RH 下 \(1/\zeta(\sigma+it)\ll|t|^\varepsilon\)（\(\sigma\ge\tfrac12+\varepsilon\)）这一估计与 Perron 公式，这里不展开。

## 直观理解

显式公式把素数计数的误差写成零点的贡献之和。一对共轭零点 \(\rho,\bar\rho\) 在 \(\psi(x)-x\) 中贡献
\[
-2\operatorname{Re}\frac{x^\rho}{\rho}=-\frac{2x^\beta}{|\rho|}\cos(\gamma\log x-\arg\rho),
\]
这是 \(\log x\) 的一个频率为 \(\gamma\) 的振荡，幅度按 \(x^\beta\) 增长。所以误差的增长阶由 \(\Theta=\sup\operatorname{Re}\rho\) 决定：对每个 \(\varepsilon>0\) 有 \(\psi(x)-x=O(x^{\Theta+\varepsilon})\)，而对 \(\theta<\Theta\) 不成立 \(O(x^\theta)\)。由零点关于临界线的对称，\(\Theta\ge\tfrac12\)。RH 说 \(\Theta=\tfrac12\)：素数分布的误差小到对称性所允许的程度。另一个启发式的图像是把 \(\mu(n)\) 看作随机的 \(\pm1\)，这时 \(M(x)\) 像一个 \(x\) 步的随机游走，典型大小是 \(\sqrt x\)；形式 (v) 说 Möbius 函数的抵消不比随机情形差（差一个 \(x^\varepsilon\)）。这只是类比，不是论证。

## 例子

由素数幂直接相加，\(\psi(100)\approx94.045\)，误差 \(\psi(100)-100\approx-5.95\)；\(\psi(10^4)\approx10013.40\)，误差约 \(13.40\)。在 RH 下有显式的界：当 \(x\ge73.2\) 时 \(|\psi(x)-x|<\frac1{8\pi}\sqrt x\log^2x\)（[[schoenfeld-bounds]]）。在 \(x=100\) 处右边是 \(\frac{10\cdot(4.6052)^2}{8\pi}\approx8.44\)，在 \(x=10^4\) 处是 \(\frac{100\cdot(9.2103)^2}{8\pi}\approx337.5\)。这些数与 RH 相容。只要有一个 \(x\ge73.2\) 处的误差超过这个界，RH 就不成立；反过来，有限个相容的数值不能证明它。

Möbius 函数的部分和：
\[
\begin{array}{ccccccc}
x & 10 & 10^2 & 10^3 & 10^4 & 10^5 & 10^6\\
M(x) & -1 & 1 & 2 & -23 & -48 & 212\\
\sqrt x & 3.2 & 10 & 31.6 & 100 & 316 & 1000
\end{array}
\]
部分和一直小于 \(\sqrt x\)，符号没有规律。

有限域上的类比可以完全算出来。\(\mathbb F_5\) 上的椭圆曲线 \(E:y^2=x^3+x+1\)：代入 \(x=0,1,2,3,4\)，右边模 \(5\) 是 \(1,3,1,1,4\)；模 \(5\) 的非零平方是 \(1,4\)，所以 \(1\) 与 \(4\) 各给出两个 \(y\)，\(3\) 给出零个。仿射点 \(8\) 个，加上无穷远点共 \(N=9\) 个。令 \(a=5+1-N=-3\)，\(E\) 的 zeta 函数的分子是 \(1-aT+5T^2=1+3T+5T^2\)，两根为 \(T=\frac{-3\pm i\sqrt{11}}{10}\)，\(|T|^2=\frac{9+11}{100}=\frac15\)。令 \(T=5^{-s}\)，这正是 \(\operatorname{Re}s=\tfrac12\)。曲线情形的“黎曼猜想”等价于 \(|N-q-1|\le2\sqrt q\)，这里 \(3\le2\sqrt5\approx4.47\)（[[hasse-weil-bound]]）。

数值上，虚部在 \((0,1000]\) 内的 649 个非平凡零点都在临界线上，并且都是单零点；方法是数[[hardy-z-function]]的变号，再与带中零点的总数比较，见[计算一栏](#/computations?at=zeta-zeros-1000)。

## 在本问题中的作用

RH 是解析数论里大量结果的前提。它推出 [[lindelof-hypothesis]] \(\zeta(\tfrac12+it)\ll|t|^\varepsilon\)，推出相邻素数之差 \(p_{n+1}-p_n=O(\sqrt{p_n}\log p_n)\)，并把零点计数公式中的余项 \(S(T)\) 改进到 \(O(\log T/\log\log T)\)。已知的无条件结果离它还很远：无零点区域的宽度随高度趋于零（[[zero-free-region-zeta]]），临界线上的零点占全部零点的比例已知超过五分之二（[[critical-line-zeros-proportion]]），虚部不超过 \(3\cdot10^{12}\) 的零点已被严格验证都在线上（[[numerical-verification-rh]]）。对 Dirichlet L 函数的推广是 [[grh-dirichlet]]；有限域上曲线与簇的类比已是定理（[[weil-conjectures]]）。

在证明路线中，RH 是第一条最终陈述，写成上面不提临界带的形式（[[final-statement-rh]]、[[mathlib-riemann-hypothesis]]）。路线要证明的是：对每个本原 Dirichlet 特征 \(\chi\)，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 中没有零点（\(\chi\) 是模 \(1\) 的特征、即 \(L(s,\chi)=\zeta(s)\) 时除去 \(s=1\)），这是 [[zf-statement]]；推广到一切特征（[[zf-statement]]）后，取模 \(1\) 的特征得到形式 (ii)，再由反射得到 RH（[[rh-from-right-half-plane]]、[[endgame-reduction]]）。深部陈述本身经由[[windowed-landau-criterion]]归结为一个单侧不等式：平滑的素数和 \(G(x)+\sum_iw_iG_{\chi_i}(x)\) 在一列窗口 \([Y,Y^\lambda]\) 上不超过 \(x^{1/2+C\varepsilon}\)（[[main-theorem-analytic]]、[[window-inequality]]）。这一组合总含 \(\zeta\) 对应的项 \(G\)，所以每一次应用都同时排除 \(\zeta\) 的零点。这个方向正是上面 (iv)\(\Rightarrow\)(ii) 的论证，只是只需上界、只需在窗口上成立。窗口不等式是证明路线后面的各章的内容；这条路线各环节的核验现状见[核验与代码](#/book/part-event)。

## 常见误区

数值验证不是证明。素数计数中有先例：\(\pi(x)<\operatorname{li}(x)\) 在一切计算过的 \(x\) 上成立，但 \(\pi(x)-\operatorname{li}(x)\) 无穷多次变号，第一次变号远在计算范围之外。

RH 只关于零点的位置，不断言零点是单零点；单零点是另一个猜想。

RH 不给出 \(\psi(x)-x=O(\sqrt x)\)：无条件地，\(\psi(x)-x\) 无穷多次超过 \(c\sqrt x\log\log\log x\)，也无穷多次低于它的相反数。

## 出处

- 猜想出自 Riemann（1859）关于给定大小以下素数个数的论文。问题的官方陈述：Bombieri（2000，Clay Mathematics Institute）。
- Titchmarsh 1986；Davenport 2000；Edwards 1974：等价形式、截断显式公式、RH 的推论。
- von Koch（1901）：RH 下 \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\)。Littlewood（1912）：形式 (v)；Littlewood（1914）：\(\pi(x)-\operatorname{li}(x)\) 与 \(\psi(x)-x\) 的振荡。Cramér（1920）：RH 下的素数间隔。Schoenfeld（1976）：RH 下的显式界。
- 已知结果：Conrey（1989，比例超过五分之二）；Platt–Trudgian（2021，高度 \(3\cdot10^{12}\) 以下的验证）。
- paper-adriazola-route §1.1 Result 1、§2.4 Corollary 2.5（窗口判据）、§2.6（\(G\) 的显式公式与数值图）。
- \(\psi\)、\(M(x)\) 与椭圆曲线点数的数值用 Python 计算；高度 1000 以下的零点见计算一栏。
