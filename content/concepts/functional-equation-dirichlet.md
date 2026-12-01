## 陈述

设 \(\chi\) 是模 \(N\) 的[[primitive-character-conductor|本原特征]]，奇偶指标为 \(\mathfrak a\)（[[character-parity]]），\(\tau(\chi)\) 是它的 [[gauss-sum|Gauss 和]]，根数 \(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\)。用[[completed-dirichlet-l-function|完全 \(L\) 函数]]的对称归一化
\[
\xi(s,\chi)=\Bigl(\frac N\pi\Bigr)^{(s+\mathfrak a)/2}\Gamma\Bigl(\frac{s+\mathfrak a}2\Bigr)L(s,\chi),
\]
作为 \(\mathbb C\) 上亚纯函数的恒等式，有
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad|\varepsilon(\chi)|=1 .
\]
\(N>1\) 时两边都是整函数，等式对每个 \(s\) 逐点成立。\(N=1\) 时这就是 \(\zeta\) 的函数方程 \(\Lambda(s)=\Lambda(1-s)\)（[[functional-equation-zeta]]），两边在 \(s=0,1\) 有极点，在其余各点逐点相等。

由 [[gauss-sum]] 中的 \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\) 得 \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\)，又 \(\varepsilon(\bar\chi)=\overline{\varepsilon(\chi)}\)，所以方程对 \(\chi\) 与 \(\bar\chi\) 是对称的。在不含导子的归一化 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) 下，它读作 \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\)。把 \(\Gamma\) 因子之比用倍元公式与反射公式化简（与 \(\zeta\) 的情形相同），得到非对称形式
\[
L(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi(s-\mathfrak a)}2\Bigr)L(s,\bar\chi).
\]

零点的反射是它的直接推论。设 \(0<\operatorname{Re}\rho<1\)，\(L(\rho,\chi)=0\)。\(\Gamma\) 因子在右半平面有限且不为零，所以 \(\xi(\rho,\chi)=0\)，于是 \(\xi(1-\rho,\bar\chi)=0\)，即 \(L(1-\rho,\bar\chi)=0\)；再由 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\)，\(L(1-\bar\rho,\chi)=0\)。所以 \(s\mapsto1-s\) 交换 \(\chi\) 与 \(\bar\chi\) 的零点，而合成 \(s\mapsto1-\bar s\)（关于临界线的镜像）保持同一个 \(L\) 函数的零点集，重数不变。

## 证明

先设 \(\chi\) 是偶的，\(N>1\)。对 \(t>0\) 令 \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\)。

第一步是 \(\theta\) 级数的变换公式。由 [[gauss-sum]]，本原性给出 \(\chi(n)\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\)。对每个 \(a\)，用 Poisson 求和公式 \(\sum_nf(n)=\sum_m\hat f(m)\)（\(\hat f(y)=\int_{\mathbb R}f(x)e^{-2\pi ixy}\,dx\)）于 \(f(x)=e(ax/N)e^{-\pi x^2t/N}\)：
\[
\sum_{n\in\mathbb Z}e\Bigl(\frac{an}N\Bigr)e^{-\pi n^2t/N}=\Bigl(\frac Nt\Bigr)^{1/2}\sum_{m\in\mathbb Z}e^{-\pi(a-mN)^2/(Nt)} .
\]
乘以 \(\bar\chi(a)\) 对 \(a\) 求和，\(k=a-mN\) 取遍全部整数，得 \(\theta_\chi(t)=\tau(\bar\chi)^{-1}(N/t)^{1/2}\theta_{\bar\chi}(1/t)\)。偶特征有 \(\tau(\chi)\tau(\bar\chi)=N\)，所以
\[
\theta_\chi(1/t)=\frac{\tau(\chi)}{\sqrt N}\,t^{1/2}\,\theta_{\bar\chi}(t).
\]

第二步是 Mellin 变换。对 \(\operatorname{Re}s>1\)，逐项积分 \(\int_0^\infty e^{-\pi n^2t/N}t^{s/2}\tfrac{dt}t=(N/\pi n^2)^{s/2}\Gamma(s/2)\)，并用 \(\chi(-n)=\chi(n)\)、\(\chi(0)=0\)，得 \(\xi(s,\chi)=\tfrac12\int_0^\infty\theta_\chi(t)t^{s/2}\tfrac{dt}t\)。把积分在 \(t=1\) 处分开，在 \((0,1)\) 上代换 \(t\mapsto1/t\) 并用第一步：
\[
\xi(s,\chi)=\frac12\int_1^\infty\Bigl(\theta_\chi(t)\,t^{s/2}+\varepsilon(\chi)\,\theta_{\bar\chi}(t)\,t^{(1-s)/2}\Bigr)\frac{dt}t .
\]
\(\theta_\chi(t)\) 没有常数项，\(t\to\infty\) 时按 \(e^{-\pi t/N}\) 衰减，所以右边对一切 \(s\) 收敛，给出 \(\xi(s,\chi)\) 到整个复平面的延拓，它是整函数。把 \(\chi\) 换成 \(\bar\chi\)、\(s\) 换成 \(1-s\)，再乘以 \(\varepsilon(\chi)\) 并用 \(\varepsilon(\chi)\varepsilon(\bar\chi)=1\)，右边不变，这就是函数方程。

奇特征的 \(\theta_\chi\) 恒为零，改用 \(\theta^1_\chi(t)=\sum_nn\chi(n)e^{-\pi n^2t/N}\)，它的 Mellin 变换给出 \(\Gamma((s+1)/2)\)。函数 \(xe^{-\pi x^2t/N}\) 的 Fourier 变换是 \(-i\,(N/t)^{3/2}\,y\,e^{-\pi y^2N/t}\)，多出的相位 \(-i=i^{-1}\) 与 \(\tau(\chi)\tau(\bar\chi)=-N\) 合起来给出 \(\theta^1_\chi(1/t)=-i\,\tau(\chi)N^{-1/2}t^{3/2}\theta^1_{\bar\chi}(t)\)。其余步骤相同，常数是 \(-i\,\tau(\chi)/\sqrt N=\tau(\chi)/(i\sqrt N)\)，即 \(\varepsilon(\chi)=i^{-\mathfrak a}\tau(\chi)/\sqrt N\)。

## 直观理解

函数方程是 Poisson 求和的 Mellin 像：\(\theta\) 级数在 \(t\leftrightarrow1/t\) 下的变换变成 \(s\leftrightarrow1-s\)。Gauss 函数是自己的 Fourier 变换，本原特征在 \(\mathbb Z/N\mathbb Z\) 上的 Fourier 变换是 \(\tau(\chi)\bar\chi\)，所以变换把 \(\chi\) 换成 \(\bar\chi\)，并带出根数。

导子是这个对称的尺度。用变量 \(u=t/N\) 写，\(\theta\) 级数是 \(\sum_n\chi(n)e^{-\pi n^2u}\)，它对 \(u\) 的 Mellin 变换给出不含导子的 \(\Lambda(s,\chi)\)；但变换公式联系的是 \(u\) 与 \(1/(N^2u)\)，对称中心在 \(u=1/N\)。换成中心为 \(1\) 的变量 \(t=Nu\)，Mellin 变换多出 \(N^{s/2}\)，这就是 \(\xi\) 中导子的幂。导子也决定零点的多少：对 \(\xi(s,\chi)\) 沿矩形边界用辐角原理，函数方程使左右两边的贡献相等，由 Stirling 公式算出 \(\Gamma\) 因子的贡献，得到 \(L(s,\chi)\) 在 \(0<\operatorname{Re}s<1\)、\(|\operatorname{Im}s|\le T\) 中的零点个数是 \(\tfrac T\pi\log\tfrac{NT}{2\pi e}+O(\log NT)\)（\(T\ge2\)）。高度 \(T\) 附近零点的密度约为 \(\tfrac1{2\pi}\log\tfrac{NT}{2\pi}\)，\(N=1\) 时就是 [[zero-counting-riemann-von-mangoldt]]。

## 例子

模 \(5\) 的奇特征 \(\chi_1\)（\(\chi_1(2)=i\)，特征表见 [[dirichlet-character]]）。由 [[gauss-sum]]，\(\varepsilon(\chi_1)\approx0.850651+0.525731\,i\)，辐角约 \(31.72^\circ\)。在 \(s=\tfrac12\)，函数方程与 \(\xi(\tfrac12,\bar\chi)=\overline{\xi(\tfrac12,\chi)}\) 给出 \(\xi(\tfrac12,\chi_1)=\varepsilon(\chi_1)\,\overline{\xi(\tfrac12,\chi_1)}\)。所以若中心值不为零，它的辐角必定是 \(\tfrac12\arg\varepsilon(\chi_1)\)（模 \(\pi\)）。数值上 \(L(\tfrac12,\chi_1)\approx0.763748+0.216965\,i\)，
\[
\xi(\tfrac12,\chi_1)=\Bigl(\frac5\pi\Bigr)^{3/4}\Gamma(\tfrac34)L(\tfrac12,\chi_1)\approx1.326169+0.376737\,i ,
\]
辐角约 \(15.86^\circ\)，\(\xi/\bar\xi\approx0.850651+0.525731\,i=\varepsilon(\chi_1)\)。根数还可以用 [[jacobi-sum]] 写出：\(\tau(\chi_1)^2=\sqrt5\,J(\chi_1,\chi_1)\)，\(J(\chi_1,\chi_1)=-1-2i\)，所以 \(\varepsilon(\chi_1)^2=-\tau(\chi_1)^2/5=(1+2i)/\sqrt5\)。

模 \(4\) 的特征 \(\chi_{-4}\)（奇，\(\varepsilon=1\)）与非对称形式。取 \(s=3\)，\(\mathfrak a=1\)：
\[
L(-2,\chi_{-4})=4^{5/2}\cdot2(2\pi)^{-3}\cdot\Gamma(3)\cos\pi\cdot L(3,\chi_{-4})=32\cdot\frac1{4\pi^3}\cdot2\cdot(-1)\cdot\frac{\pi^3}{32}=-\frac12 ,
\]
其中 \(L(3,\chi_{-4})=1-3^{-3}+5^{-3}-\cdots=\pi^3/32\)；这与 \(L(-2,\chi_{-4})=-B_{3,\chi_{-4}}/3\)、\(B_{3,\chi_{-4}}=\tfrac32\) 一致。取 \(s=2\)，\(\cos\tfrac\pi2=0\) 给出平凡零点 \(L(-1,\chi_{-4})=0\)。

模不超过 \(30\) 的全部 \(167\) 个非平凡本原特征在 \(501\) 个随机点上的数值核对见[计算一栏](#/computations?at=functional-equations)，最大相对误差 \(3\times10^{-30}\)。

## 在本问题中的作用

函数方程使广义黎曼猜想可以写成半平面上的非零性：对每个特征，\(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 上没有零点（主特征除去 \(s=1\)），等价于全部非平凡零点在临界线上（[[grh-dirichlet]]）。

主线正是这样使用它，对一切特征，从半平面上的陈述 (S2) 过渡到临界线上的陈述（[[endgame-reduction]] 的定理 5 与命题 6）。设 \(\chi\) 是特征，\(0<\operatorname{Re}s<\tfrac12\)，\(L(s,\chi)=0\)。诱导 \(\chi\) 的本原特征 \(\psi\) 也有 \(L(s,\psi)=0\)（[[l-function-imprimitive-factors]]）；\(\bar\psi\) 与 \(\psi\) 导子相同，也是本原的；由上面的反射，\(L(1-s,\bar\psi)=0\)，因而 \(L(1-s,\bar\chi)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与半平面上的非零性矛盾。这一步只用到“一边为零推出另一边为零”，根数的值、它不为零或模为 \(1\) 都用不到。在[[choice-of-d]]中，函数方程只以绝对值的形式出现，即本原扭的 \(|\theta_\chi|\) 的变换公式，代码证明的也正是这个形式（[[dirichlet-theta-series]]）。同一个反射也用来比较不同写法的广义黎曼猜想：只对临界带陈述的形式，加上函数方程对 \(\operatorname{Re}s\le0\) 的描述，等价于对全部非平凡零点陈述的形式。

## 常见误区

函数方程只对本原特征有这种形式。非本原特征多出的因子 \(1-\chi^*(p)p^{-s}\) 在 \(s\mapsto1-s\) 下变成 \(1-\chi^*(p)p^{s-1}\)，两边对不上；但它们只在虚轴上为零，不影响临界带。

实本原特征的根数是 \(1\)，这不是函数方程的推论。对实的 \(\chi\)，方程在 \(s=\tfrac12\) 只给出 \(\varepsilon(\chi)=1\) 或 \(L(\tfrac12,\chi)=0\)；排除 \(\varepsilon(\chi)=-1\) 要用 Gauss 对二次 Gauss 和符号的确定。复特征的根数是一般的模为 \(1\) 的复数，把 \(\chi\) 与 \(\bar\chi\) 对调时它变成共轭。

## 出处

- Davenport 2000：\(\theta\) 级数、Poisson 求和与本原特征的函数方程，二次 Gauss 和的符号，\(N(T,\chi)\) 的渐近式。
- Washington 1997：\(L(1-n,\chi)=-B_{n,\chi}/n\)。
- 中心值与根数的数值：mpmath 计算；函数方程的核对：计算一栏 functional-equations。
- Lean，commit `72fead10`：Mathlib 的 `DirichletCharacter.IsPrimitive.completedLFunction_one_sub` 与 `DirichletCharacter.rootNumber`，用于 `Lib/Analytic/ZeroSymmetry.lean` 的 `New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`；`Lib/Analytic/DirichletTheta.lean` 中的 `New.norm_thetaSeries_inv`（取绝对值的变换公式）。
