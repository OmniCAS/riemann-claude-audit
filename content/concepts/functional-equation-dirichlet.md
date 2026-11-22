## 陈述

设 \(\chi\) 是模 \(N\) 的**本原** Dirichlet 特征，奇偶指标 \(\mathfrak a\)，[[gauss-sum|Gauss 和]] \(\tau(\chi)\)，根数 \(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\)。用经典归一化的[[completed-dirichlet-l-function|完全 \(L\) 函数]] \(\Lambda(s,\chi)=(N/\pi)^{(s+\mathfrak a)/2}\Gamma(\tfrac{s+\mathfrak a}2)L(s,\chi)\)，对一切 \(s\)：

\[
\Lambda(s,\chi)=\varepsilon(\chi)\,\Lambda(1-s,\bar\chi),\qquad |\varepsilon(\chi)|=1 .
\]

因为 \(\varepsilon(\chi)\varepsilon(\bar\chi)=\tau(\chi)\tau(\bar\chi)/\bigl((-1)^{\mathfrak a}N\bigr)=1\)，等价的写法是 \(\Lambda(1-s,\bar\chi)=\varepsilon(\bar\chi)\Lambda(s,\chi)\)。用 Mathlib 的归一化 \(\Lambda_{\mathrm M}=\gamma_\chi L\)，同一个等式读作

\[
\Lambda_{\mathrm M}(1-s,\chi)=N^{\,s-1/2}\,\varepsilon(\chi)\,\Lambda_{\mathrm M}(s,\chi^{-1})
\qquad(\texttt{IsPrimitive.completedLFunction\_one\_sub}),
\]

其中 `rootNumber χ` 就是 \(\varepsilon(\chi)\)，\(\chi^{-1}=\bar\chi\)。对实本原特征，\(\varepsilon(\chi)=1\)（Gauss 关于二次 Gauss 和符号的定理）。模 1 时这就是 \(\zeta\) 的函数方程（[[functional-equation-zeta]]）。

**证明梗概（偶特征，\(N>1\)）。** 令 \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\)。

1. 本原性给出 \(\chi(n)\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\)（Gauss 和的性质 2），把 \(\chi\) 写成加性特征的组合；对每一项用 Poisson 求和，再用 \(\tau(\chi)\tau(\bar\chi)=N\)，得到
\[
\theta_\chi(1/t)=\frac{\tau(\chi)}{\sqrt N}\,t^{1/2}\,\theta_{\bar\chi}(t).
\]
2. 逐项积分 \(\int_0^\infty e^{-\pi n^2t/N}t^{s/2}\tfrac{dt}t=(N/\pi n^2)^{s/2}\Gamma(s/2)\) 给出 \(\Lambda(s,\chi)=\tfrac12\int_0^\infty\theta_\chi(t)t^{s/2}\tfrac{dt}t\)（\(\chi(0)=0\)，没有常数项）。
3. 把积分在 \(t=1\) 处分开，对 \((0,1)\) 的部分代入 \(t\mapsto1/t\) 与第 1 步：
\[
\Lambda(s,\chi)=\frac12\int_1^\infty\Bigl(\theta_\chi(t)\,t^{s/2}+\frac{\tau(\chi)}{\sqrt N}\,\theta_{\bar\chi}(t)\,t^{(1-s)/2}\Bigr)\frac{dt}t .
\]
右边对一切 \(s\) 收敛，是整函数；把 \(\chi\) 换成 \(\bar\chi\)、\(s\) 换成 \(1-s\) 再乘以 \(\tau(\chi)/\sqrt N\)，就得到原式。奇特征用 \(\sum_n\chi(n)\,n\,e^{-\pi n^2t/N}\)，多出的因子 \(-i\) 给出 \(i^{\mathfrak a}\)。

## 直观理解

函数方程就是 Poisson 求和：\(\theta\) 函数在 \(t\leftrightarrow1/t\) 下的变换，经 Mellin 变换变成 \(s\leftrightarrow1-s\)。\(\chi\) 的 Fourier 变换是 \(\bar\chi\) 乘以 Gauss 和，所以对称把 \(\chi\) 换成 \(\bar\chi\)，并带出根数。

零点的对称：若 \(L(\rho,\chi)=0\) 且 \(0<\operatorname{Re}\rho<1\)，则 \(L(1-\rho,\bar\chi)=0\)；再用 \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\)，得 \(L(1-\bar\rho,\chi)=0\)。所以**同一个** L 函数的带内零点关于直线 \(\operatorname{Re}s=\tfrac12\) 对称（\(\rho\mapsto1-\bar\rho\) 是关于这条直线的反射）。这就是“对一切特征，\(\operatorname{Re}s>\tfrac12\) 上没有零点”已经等价于 GRH 的原因（[[grh-dirichlet]]）。

**零点计数。** 对 \(\Lambda(s,\chi)\) 沿矩形边界用辐角原理，函数方程使矩形左右两边的贡献相同，\(\Gamma\) 因子的贡献由 Stirling 公式算出。结果是：\(L(s,\chi)\) 在 \(0<\operatorname{Re}s<1\)、\(|\operatorname{Im}s|<T\) 中的零点个数为 \(\tfrac T\pi\log\tfrac{NT}{2\pi e}+O(\log NT)\)（\(N=1\) 时对应 [[zero-counting-riemann-von-mangoldt]]）。导子 \(N\) 出现在主项里：导子度量了 L 函数的“复杂度”。

## 例子

**\(\chi_1\) 模 5**（奇，\(\chi_1(2)=i\)）。由 [[gauss-sum]]，\(\varepsilon(\chi_1)=\tau(\chi_1)/(i\sqrt5)\approx0.850651+0.525731i\)。在 \(s=\tfrac12\) 处，函数方程说 \(\Lambda(\tfrac12,\chi_1)=\varepsilon\,\Lambda(\tfrac12,\bar\chi_1)=\varepsilon\,\overline{\Lambda(\tfrac12,\chi_1)}\)，所以 \(\Lambda(\tfrac12,\chi_1)\) 的辐角必须是 \(\varepsilon\) 辐角的一半（模 \(\pi\)），约 \(15.86^\circ\)。数值上 \(L(\tfrac12,\chi_1)\approx0.763748+0.216965i\)，\(\Lambda(\tfrac12,\chi_1)=(5/\pi)^{3/4}\Gamma(\tfrac34)L(\tfrac12,\chi_1)\approx1.326169+0.376737i\)，而 \(\Lambda/\bar\Lambda\approx0.850651+0.525731i=\varepsilon\)。

**\(\chi_{-3}\)**（实，\(\varepsilon=1\)）：\(\Lambda(0)=\Lambda(1)=1/\sqrt3\)，见 [[completed-dirichlet-l-function]] 的例子。

**根数与 Jacobi 和。** \(\varepsilon(\chi_1)^2=-\tau(\chi_1)^2/5=(1+2i)/\sqrt5\)，其中 \(\tau(\chi_1)^2=\sqrt5\,J(\chi_1,\chi_1)\)，\(J(\chi_1,\chi_1)=-1-2i\)（[[jacobi-sum]]）。

模不超过 30 的全部 167 个非平凡本原特征在 501 个随机点上的数值核对见[计算一栏](#/computations?at=functional-equations)，最大相对误差 \(3\times10^{-30}\)。

## 在本问题中的作用

- **末端推导：本原特征的临界线 (S4)。** 设 \(\psi\) 本原，\(0<\operatorname{Re}s<\tfrac12\)，\(L(s,\psi)=0\)。本站认证的 `RHAudit.prim_reflect` 先得 \(\Lambda_{\mathrm M}(s,\psi)=0\)（\(\Gamma\) 因子不为零），再由 `conductor_inv` 知 \(\psi^{-1}\) 本原，对它在 \(s\) 处用函数方程：\(\Lambda_{\mathrm M}(1-s,\psi^{-1})=N^{s-1/2}\varepsilon(\psi^{-1})\Lambda_{\mathrm M}(s,\psi)=0\)，于是 \(L(1-s,\psi^{-1})=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与半平面非零矛盾（[[critical-line-primitive]]、[[final-statement-critical-line-primitive]]）{{status:certified}}。证明只用到“右边是 \(\Lambda_{\mathrm M}(s,\psi)\) 的倍数”：零推出零，根数的值、它不为零或 \(|\varepsilon|=1\) 都没有用到。
- **(S1) 用的是 \(\zeta\) 的非对称函数方程**（[[functional-equation-zeta]]、[[rh-from-right-half-plane]]），不是这里的形式。
- **陈述的忠实性。** 社区仓库的 issue #34 报告了一个机器证明：开发的本原特征陈述 (S4) 与 formal-conjectures 中独立写成的 GRH 等价，其中用函数方程补上 \(\operatorname{Re}s\le0\) 的情形 {{status:third-party}}（[[formal-conjectures-statements]]）。
- **为什么只对本原特征。** 非本原特征多出的 Euler 因子破坏对称（[[l-function-imprimitive-factors]]），所以末端推导先换到本原特征，深部陈述 (ZF) 也只对本原特征陈述（[[zf-statement]]）。

## 常见误区

- **哪个 \(\Lambda\) 在左边。** 经典写法 \(\Lambda(s,\chi)=\varepsilon(\chi)\Lambda(1-s,\bar\chi)\)；把 \(\chi\) 与 \(\bar\chi\) 对调时常数变成 \(\varepsilon(\bar\chi)=\overline{\varepsilon(\chi)}\)。只记 \(|\varepsilon|=1\) 时这一区别无关紧要，计算根数时则要小心。
- **Mathlib 的形式有 \(N^{s-1/2}\)**，因为它的完全 \(L\) 函数不含 \(N^{s/2}\)；两种形式等价。
- **实特征的根数是 1，但这不是平凡的。** 对实的 \(\chi\)，\(\Lambda(s,\chi)=\varepsilon\Lambda(1-s,\chi)\) 在 \(s=\tfrac12\) 只推出 \(\varepsilon=1\) 或 \(\Lambda(\tfrac12,\chi)=0\)；排除 \(\varepsilon=-1\) 要用 Gauss 对二次 Gauss 和符号的确定（[[gauss-sum]] 的第 6 条）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：\(\theta\) 函数、Poisson 求和与本原特征的函数方程，二次 Gauss 和的符号。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`rootNumber`、`rootNumber_modOne`、`IsPrimitive.completedLFunction_one_sub`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`conductor_inv`）。
- repo-community-issue34（(S4) 与 formal-conjectures 的 GRH 等价）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.prim_reflect`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.prim_reflect`、`RHAudit.endgame_zeros_on_line_primitive`）、`lean/comparator/endgame.json`。
