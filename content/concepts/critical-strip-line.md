## 定义

**临界带**是开带 \(\{s\in\mathbb C:\ 0<\operatorname{Re}s<1\}\)，**临界线**是直线 \(\operatorname{Re}s=\tfrac12\)。\(\zeta\) 在临界带中的零点称为**非平凡零点**。

**为什么零点都在带里。** 把复平面分成五块，每块由一条已知的事实控制：

| 区域 | 控制它的事实 | \(\zeta\) 的零点 |
|---|---|---|
| \(\operatorname{Re}s>1\) | 绝对收敛的 Euler 乘积（[[euler-product]]） | 无 |
| \(\operatorname{Re}s=1\) | 3–4–1 不等式（[[zeta-nonvanishing-re-one]]） | 无（\(s=1\) 是极点） |
| \(0<\operatorname{Re}s<1\) | 未知 | 非平凡零点 |
| \(\operatorname{Re}s=0\) | 函数方程把它映到 \(\operatorname{Re}s=1\) | 无（\(\zeta(0)=-\tfrac12\)） |
| \(\operatorname{Re}s<0\) | 函数方程把它映到 \(\operatorname{Re}s>1\) | 只有平凡零点 \(-2,-4,\dots\)（[[trivial-zeros]]） |

**对称性。** 非平凡零点的集合在两个反射下不变：

- 关于实轴：\(\zeta(\bar s)=\overline{\zeta(s)}\)，所以 \(\rho\mapsto\bar\rho\)；
- 关于点 \(\tfrac12\)：\(\Lambda(1-s)=\Lambda(s)\)（[[functional-equation-zeta]]），而 \(\Lambda\) 在带中与 \(\zeta\) 零点相同，所以 \(\rho\mapsto1-\rho\)。

两者复合得到关于临界线的反射 \(\rho\mapsto1-\bar\rho\)。所以零点成四元组 \(\{\rho,\bar\rho,1-\rho,1-\bar\rho\}\)；在临界线上，\(1-\bar\rho=\rho\)，四元组退化为一对 \(\{\rho,\bar\rho\}\)。零点是离散的，每个紧集里只有有限个，按重数计，虚部在 \((0,T]\) 内的个数约为 \(\tfrac T{2\pi}\log\tfrac T{2\pi}-\tfrac T{2\pi}\)（[[zero-counting-riemann-von-mangoldt]]）。

**右半带形式。** 由 \(\rho\mapsto1-\rho\) 的对称，下面三个命题等价：(a) 所有非平凡零点都在临界线上（[[riemann-hypothesis|黎曼猜想]]）；(b) \(\tfrac12<\operatorname{Re}s<1\) 中没有零点；(c) \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 时 \(\zeta(s)\neq0\)。证明 \((b)\Rightarrow(a)\)：若 \(\rho\) 是零点且 \(\operatorname{Re}\rho<\tfrac12\)，则 \(1-\rho\) 也是零点，且 \(\operatorname{Re}(1-\rho)>\tfrac12\)，与 (b) 矛盾。

## 直观理解

临界带是 \(\zeta\) 的"未知区"：右边由素数的乘积公式控制，左边是右边的镜像，只有中间这一条带子里零点的位置不受已知结构的约束。临界线是镜像对称的轴，所以是零点"最对称"的位置；黎曼猜想说零点都恰好落在对称轴上。

对称性的直接后果是：要证明 RH，只需要排除带的右半边 \(\tfrac12<\operatorname{Re}s<1\) 的零点。这正是开发采取的形式：深部陈述只说右半平面不为零，左半边由函数方程反射得到。

## 例子

**前三个零点。** 数值上前三个非平凡零点是 \(\tfrac12+14.134725\,i\)、\(\tfrac12+21.022040\,i\)、\(\tfrac12+25.010858\,i\)，各自与共轭配成一对，都在临界线上。

**用变号数零点。** 在临界线上 \(\Lambda(\tfrac12+it)\) 是实数（[[completed-zeta]]），与 Hardy 函数 \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\) 同号。数值上
\[
Z(14)\approx-0.106,\quad Z(14.5)\approx0.297;\qquad Z(21)\approx0.025,\quad Z(21.5)\approx-0.521;\qquad Z(25)\approx-0.015,\quad Z(25.2)\approx0.265 .
\]
每一对之间有一次变号，所以在每个区间里临界线上至少有一个零点。变号直接证明零点在直线上；再与 \(N(T)\) 的计数比较，若直线上找到的零点个数已等于带内的总数，就确认了这一高度以下的零点全在直线上。这就是数值验证 RH 的基本方法（[[riemann-hypothesis]]）。

**计数。** 虚部在 \((0,30]\) 内的零点恰好是上面三个。公式的主项加上常数项 \(\tfrac78\)：
\[
\frac{30}{2\pi}\log\frac{30}{2\pi}-\frac{30}{2\pi}+\frac78\approx4.775\times1.563-4.775+0.875\approx3.56 ,
\]
与 3 相差的部分在误差 \(O(\log T)\) 之内。

## 在本问题中的作用

- **深部陈述的形式。** 开发中唯一的深部陈述 (ZF*) 是 \(\operatorname{Re}s>\tfrac12\) 上的非零性（[[deep-statement-every-character]]），它在归档中的 Lean 证明只有第三方核验 {{status:third-party}}。由上面的等价，它推出 RH；这一反射推导本站用 comparator 核验过 {{status:certified}}（[[rh-from-right-half-plane]]）。
- **(S3)、(S4) 的范围。** Dirichlet L 函数的两条最终陈述只对开带 \(0<\operatorname{Re}s<1\) 中的零点断言 \(\operatorname{Re}s=\tfrac12\)，所以不需要讨论平凡零点与非本原特征在虚轴上的额外零点 {{status:code-review}}。对 \(L\) 函数，反射 \(s\mapsto1-s\) 把 \(L(s,\chi)\) 的零点送到 \(L(s,\bar\chi)\) 的零点，所以带内的对称是对一对特征而言的（[[critical-line-primitive]]）。
- **解析框架中的 \(\tfrac12\)。** 带窗口的 Landau 判据排除 \(\operatorname{Re}s>\theta\) 中的零点；取 \(\theta=\tfrac12+C\varepsilon\)、令 \(\varepsilon\to0\)，得到的正是右半带形式（[[windowed-landau-criterion]]）{{status:paper}}。窗口不等式中的指数 \(x^{1/2+\varepsilon}\) 就是临界线的位置。

## 常见误区

- **临界带是开带。** 边界直线 \(\operatorname{Re}s=0,1\) 上没有零点是一条定理（与素数定理同级），不是定义的一部分。
- **非平凡零点不一定是单零点。** 已知的零点在数值上都是单的，但这是另一个猜想；RH 只关心位置。
\(- **L\) 函数的零点关于实轴不一定对称。** 对复特征 \(\chi\)，\(L(s,\chi)\) 的零点 \(\rho\) 对应 \(L(s,\bar\chi)\) 的零点 \(\bar\rho\)，不是 \(L(s,\chi)\) 自己的。
- **Mathlib 的零点集合包括平凡零点。** `riemannZetaZeros` 是 \(\zeta^{-1}(0)\)，含 \(-2,-4,\dots\)；陈述 RH 时必须把它们排除（[[mathlib-riemann-hypothesis]]）。

## 出处

- Titchmarsh 1986：零点的对称性、临界线上的实值函数、\(N(T)\)。
- Davenport 2000：非平凡零点与 Riemann–von Mangoldt 公式。
- 前三个零点、\(Z(t)\) 与 \(N(30)\) 的数值：本站用 mpmath 计算（计算，不是证明）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/ZetaZeros.lean`（`riemannZetaZeros`、`isDiscrete_riemannZetaZeros`、`IsCompact.inter_riemannZetaZeros_finite`）；`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_conj`）；`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`completedRiemannZeta_one_sub`）。
- 主线论文（paper-adriazola-route）§1.1 Result 1（窗口上的单侧界推出 \(\operatorname{Re}s>\theta\) 上不为零）、§2.4 Corollary 2.5。
- 本仓库 `paper/parts/01-analytic/04-endgame.tex`；`lean/Solution/Endgame.lean`。
