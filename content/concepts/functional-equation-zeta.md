## 陈述

记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]），\(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)（[[completed-zeta|完全 \(\zeta\) 函数]]）。

**对称形式 (M3)。** 作为 \(\mathbb C\) 上的亚纯函数，
\[
\Lambda(1-s)=\Lambda(s),
\]
并且 \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)\) 对 \(s\neq0\) 成立。

**非对称形式 (M1)。** 对 \(s\notin\{0,-1,-2,\dots\}\) 且 \(s\neq1\)，
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\!\Bigl(\frac{\pi s}2\Bigr)\zeta(s).
\]

**由对称形式推出非对称形式。** \(\zeta(1-s)=\Lambda(1-s)/\Gamma_{\mathbb R}(1-s)=\zeta(s)\cdot\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\)，而
\[
\frac{\Gamma_{\mathbb R}(s)}{\Gamma_{\mathbb R}(1-s)}=\frac{\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(1+s)}{\Gamma_{\mathbb R}(1-s)\Gamma_{\mathbb R}(1+s)}=\frac{2(2\pi)^{-s}\Gamma(s)}{\pi^{-1}\,\Gamma\bigl(\tfrac{1-s}2\bigr)\Gamma\bigl(\tfrac{1+s}2\bigr)}=2(2\pi)^{-s}\Gamma(s)\cos\!\Bigl(\frac{\pi s}2\Bigr),
\]
分子用倍元公式 \(\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)=2(2\pi)^{-s}\Gamma(s)\)，分母用反射公式 \(\Gamma(\tfrac{1-s}2)\Gamma(\tfrac{1+s}2)=\pi/\sin\bigl(\pi\tfrac{1+s}2\bigr)=\pi/\cos(\pi s/2)\)。

**证明的核心：Poisson 求和。** 令 \(\vartheta(t)=\sum_{n\in\mathbb Z}e^{-\pi n^2t}\)（\(t>0\)）。Gauss 函数 \(e^{-\pi x^2t}\) 的 Fourier 变换是 \(t^{-1/2}e^{-\pi\xi^2/t}\)，Poisson 求和公式 \(\sum_nf(n)=\sum_n\hat f(n)\) 给出
\[
\vartheta(1/t)=\sqrt t\,\vartheta(t).
\]
对 \(\operatorname{Re}s>1\) 逐项积分，\(\int_0^\infty e^{-\pi n^2t}t^{s/2}\tfrac{dt}t=\pi^{-s/2}\Gamma(s/2)n^{-s}\)，所以 \(\Lambda(s)=\int_0^\infty\tfrac{\vartheta(t)-1}2\,t^{s/2}\tfrac{dt}t\)。把积分在 \(t=1\) 处拆开，用上面的变换公式把 \((0,1)\) 上的部分换到 \((1,\infty)\)，得到在 \(s\mapsto1-s\) 下不变的表示（写出来的公式见 [[riemann-zeta-function]]），它同时给出延拓与对称性。

## 直观理解

Euler 乘积缺一个因子：\(\Gamma_{\mathbb R}(s)\) 是"无穷素位"处的 Euler 因子。补上之后，\(\Lambda\) 在 \(s\leftrightarrow1-s\) 下对称，对称中心是直线 \(\operatorname{Re}s=\tfrac12\)。这一对称来自整数格 \(\mathbb Z\subset\mathbb R\) 的自对偶性：Poisson 求和就是说 \(\mathbb Z\) 的对偶格还是 \(\mathbb Z\)。

函数方程把未知区域缩小了一半。\(\operatorname{Re}s>1\) 由级数与 Euler 乘积控制，\(\operatorname{Re}s<0\) 由反射控制；所有困难都在临界带里，而且带的左右两半是彼此的镜像（[[critical-strip-line]]）。

它也决定了 \(\zeta\) 在竖直方向的增长。非对称形式中的因子模长约为 \((|t|/2\pi)^{\sigma-1/2}\)（Stirling 公式，[[gamma-function]]），所以在 \(\operatorname{Re}s=-\delta\) 上 \(|\zeta|\) 约为 \(|t|^{1/2+\delta}\)，而在 \(\operatorname{Re}s=1+\delta\) 上有界。在两条直线之间用 Phragmén–Lindelöf 原理插值，得到临界线上的"凸性界" \(\zeta(\tfrac12+it)\ll|t|^{1/4+\varepsilon}\)。把指数 \(\tfrac14\) 降到 0 是 Lindelöf 猜想，它是 RH 的推论；这类增长界是移动积分线、控制显式公式余项时必须的。

\(\zeta\) 的这条对称是一大族对称的第一个例子：每个本原 Dirichlet 特征、每个数域、每个自守表示都有完全 \(L\) 函数与形如 \(\Lambda(1-s,\tilde\pi)=\varepsilon\,\Lambda(s,\pi)\) 的函数方程。对 \(\zeta\)，根数 \(\varepsilon=1\)，对偶就是自己。

## 例子

**\(s=4\)。** 非对称形式给出
\[
\zeta(-3)=2(2\pi)^{-4}\,\Gamma(4)\cos(2\pi)\,\zeta(4)=\frac{2\cdot6}{16\pi^4}\cdot1\cdot\frac{\pi^4}{90}=\frac{12}{1440}=\frac1{120},
\]
与 \(\zeta(-3)=-B_4/4=\tfrac1{120}\)（\(B_4=-\tfrac1{30}\)）一致。

**对称形式在 \(s=2\) 与 \(s=-1\)。** \(\Lambda(2)=\pi^{-1}\Gamma(1)\zeta(2)=\pi^{-1}\cdot\tfrac{\pi^2}6=\tfrac\pi6\)。另一边，\(\Gamma(-\tfrac12)=-2\sqrt\pi\)，\(\zeta(-1)=-\tfrac1{12}\)：
\[
\Lambda(-1)=\pi^{1/2}\,\Gamma(-\tfrac12)\,\zeta(-1)=\sqrt\pi\cdot(-2\sqrt\pi)\cdot\Bigl(-\frac1{12}\Bigr)=\frac\pi6 .
\]

**左半平面的增长。** 在 \(s=2-100i\) 用非对称形式：因子 \(|2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)|\approx63.497\)，与 \((100/2\pi)^{3/2}\approx63.494\) 几乎相同；\(|\zeta(2-100i)|\approx1.192\)，于是 \(|\zeta(-1+100i)|\approx75.69\)（本站用 mpmath 计算）。直线 \(\operatorname{Re}s=-1\) 上的 \(\zeta\) 按 \(|t|^{3/2}\) 增长，而它在 \(\operatorname{Re}s=2\) 上的镜像处是有界的。

**余弦因子的零点。** \(\cos(\pi s/2)=0\) 当且仅当 \(s\) 是奇数。\(s=3,5,7,\dots\) 给出平凡零点 \(\zeta(-2)=\zeta(-4)=\dots=0\)（[[trivial-zeros]]）；\(s=1\) 被排除（那里 \(\zeta(s)\) 有极点，乘积是 \(0\cdot\infty\) 型）；\(s=-1,-3,\dots\) 被排除（\(\Gamma(s)\) 有极点）。

## 在本问题中的作用

- **末端推导 (S1)。** 设 \(\zeta(s)=0\)，\(\operatorname{Re}s<\tfrac12\)，\(s\) 不是平凡零点。由 \(\zeta(0)=-\tfrac12\) 知 \(s\neq0\)。令 \(t=1-s\)，则 \(\operatorname{Re}t>\tfrac12\)，所以 \(t\) 不是非正整数，且 \(t\neq1\)。在 \(t\) 处用非对称形式：\(0=\zeta(s)=2(2\pi)^{-t}\Gamma(t)\cos(\pi t/2)\zeta(t)\)，其中 \(\Gamma(t)\neq0\)，\(\zeta(t)\neq0\)（深部陈述）。若 \(\cos(\pi t/2)=0\)，则 \(t=2k+1\)、\(s=-2k\)：\(k<0\) 与 \(\operatorname{Re}s<\tfrac12\) 矛盾，\(k=0\) 与 \(s\neq0\) 矛盾，\(k>0\) 是平凡零点。这就是本站的 `rh_of_right`，用的是 Mathlib 的 `riemannZeta_one_sub`，已用 comparator 核验 {{status:certified}}（[[rh-from-right-half-plane]]）。
- **第二条推导。** 归档的 `Claim.zeta` 对 \(\operatorname{Re}s\le0\) 的零点改用对称形式：\(\Gamma_{\mathbb R}(s)\neq0\) 时 \(\Lambda(s)=0\)，于是 \(\Lambda(1-s)=0\)、\(\zeta(1-s)=0\)，与 \(\operatorname{Re}(1-s)\ge1\) 上的非零性矛盾；用的是 `completedRiemannZeta_one_sub` 与 `riemannZeta_def_of_ne_zero` {{status:code-review}}（[[rh-second-route]]）。
\(- **(M1)\)、(M3)** 都属于[[standard-facts-m1-m10|末端所用的标准事实]]。
- **Dirichlet 的版本。** 对本原特征，Mathlib 的 `IsPrimitive.completedLFunction_one_sub` 给出 \(\Lambda(1-s,\chi)=N^{s-1/2}\varepsilon(\chi)\Lambda(s,\chi^{-1})\)。末端推导证明 (S3)、(S4) 时只用到"右边是 \(\Lambda(s,\chi^{-1})\) 的倍数"：带内一个 \(\operatorname{Re}s<\tfrac12\) 的零点被反射成 \(\chi^{-1}\) 在 \(1-s\) 处的零点，与深部陈述矛盾 {{status:certified}}（[[functional-equation-dirichlet]]、[[critical-line-primitive]]）。与 \(\zeta\) 不同，这里的反射在一对特征 \(\chi,\chi^{-1}\) 之间进行。

## 常见误区

- **非对称形式的条件不能省。** Mathlib 的 `riemannZeta_one_sub` 要求 \(\forall n\in\mathbb N,\ s\neq-n\) 与 \(s\neq1\)；在这些点上右边含有 \(\Gamma\) 或 \(\zeta\) 的约定值，等式不必成立。末端推导在 \(t=1-s\) 处用它，\(\operatorname{Re}t>\tfrac12\) 自动满足条件。
- **对称形式在 Mathlib 中对一切 \(s\) 成立。** `completedRiemannZeta_one_sub` 没有条件：在 \(s=0,1\) 两边都是约定值，按定义 \(\Lambda=\Lambda_0-\tfrac1s-\tfrac1{1-s}\) 与 \(1/0=0\) 恰好相等。
- **函数方程不确定零点的位置。** 它只说零点关于 \(\operatorname{Re}s=\tfrac12\) 对称；把"右半带无零点"变成 RH 的正是这种对称。
- **函数方程本身推不出 RH。** 存在满足同样形式函数方程、却没有 Euler 乘积的 Dirichlet 级数（两个 \(L\) 函数的适当线性组合），它们在 \(\operatorname{Re}s>1\) 甚至 \(\tfrac12<\operatorname{Re}s<1\) 中都有零点。RH 若成立，必须同时用到函数方程与 Euler 乘积。
- **余弦因子的零点不全是 \(\zeta\) 的零点。** 在 \(s=1\) 处余弦为零，但 \(\zeta(0)=-\tfrac12\neq0\)：极点与零点相抵。

## 出处

- Titchmarsh 1986（*The Theory of the Riemann Zeta-Function*）：\(\theta\) 函数证明与两种形式的函数方程；竖直方向的增长、凸性界与 Lindelöf 猜想。
- 左半平面增长的数值：本站用 mpmath 计算（计算，不是证明）。
- Davenport 2000：\(\theta\) 函数与 Poisson 求和。
- Titchmarsh 1986：Davenport 与 Heilbronn 的例子（有函数方程而无 Euler 乘积、在临界线外有零点的级数）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta_one_sub`、`completedRiemannZeta_one_sub`、`completedRiemannZeta₀_one_sub`、`riemannZeta_def_of_ne_zero`）；`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean`（偶 Hurwitz \(\zeta\) 的函数方程，由 Jacobi \(\theta\) 函数的变换公式得到）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.rh_of_right`）、`lean/comparator/endgame.json`。
- 归档：`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`（`Formalism.VW.rh_of_right`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）。
