## 陈述

设 \(c\in\mathbb C\)、\(R>0\)，\(f\) 在开圆盘 \(|z-c|<R\) 上全纯、在闭圆盘上连续，且在圆周 \(|z-c|=R\) 上 \(|f(z)|\le M\)。则对每个 \(k\ge0\)，
\[
\frac{|f^{(k)}(c)|}{k!}\le\frac{M}{R^k}.
\]
证明：由 Cauchy 积分公式 \(\dfrac{f^{(k)}(c)}{k!}=\dfrac1{2\pi i}\oint_{|z-c|=R}\dfrac{f(z)}{(z-c)^{k+1}}\,dz\)，被积函数的模不超过 \(MR^{-k-1}\)，路径长 \(2\pi R\)。

**常用的推论。** 若 \(f\) 在 \(|z-c|<r\) 上全纯，则对每个 \(0<r'<r\) 有常数 \(M\)，使对一切 \(k\) 有 \(|f^{(k)}(c)/k!|\le Mr'^{-k}\)（在半径 \(r'\) 的圆周上取 \(M=\max|f|\)）。所以 Taylor 系数的指数衰减率至少是到最近奇点的距离：这就是 Cauchy–Hadamard 公式中收敛半径的一半内容。

Mathlib 中这是 `Complex.norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le`：结论写成 \(\|f^{(n)}(c)\|\le n!\,C/R^n\)，假设 `DiffContOnCl ℂ f (ball c R)` 即“在开圆盘上可微、在闭包上连续” {{status:mathlib}}。

## 直观理解

在 \(c\) 处展开，第 \(k\) 个 Taylor 系数大约是 \(d^{-k}\)，\(d\) 是 \(c\) 到最近奇点的距离：一个极点 \(R_0/(z-p)\) 恰好贡献 \(R_0(p-c)^{-k-1}\)，更远的奇点贡献的量指数地更小。所以高阶 Taylor 系数只“看见”最近的奇点；Cauchy 估计是这句话中“更远的部分可以忽略”的那一半，主部的精确计算是另一半。

## 例子

**\(e^z\) 在 \(0\) 处。** 真实值 \(f^{(k)}(0)/k!=1/k!\)。取 \(R\) 为圆周半径，\(M=e^R\)，估计给出 \(e^R/R^k\)；对 \(R\) 最优化，取 \(R=k\)，得 \(e^k/k^k\)。\(k=5\) 时这是 \(148.41/3125=0.0475\)，而 \(1/120=0.00833\)，比值 \(5.70\)；由 Stirling 公式，一般比值约为 \(\sqrt{2\pi k}\)（\(k=5\) 时 \(5.60\)）。估计只损失一个多项式因子。

**单个极点。** \(f(s)=1/(s-p)\)，在实点 \(\sigma\) 处展开，\(r=|\sigma-p|\)。直接计算 \(\tfrac{(-1)^k}{k!}f^{(k)}(\sigma)=(\sigma-p)^{-k-1}\)，模恰好是 \(r^{-k-1}\)。在半径 \(R<r\) 的圆周上 \(|f|\le1/(r-R)\)，Cauchy 估计给出 \(R^{-k}/(r-R)\)；取 \(r=1\)、\(R=\tfrac12\)、\(k=3\)，真实值 \(1\)，上界 \(16\)。上界正确但不紧：要得到 \(r^{-k-1}\) 这样的**下界**，必须把主部单独写出来。

**减去主部之后。** 若 \(A\) 在 \(\sigma\) 附近亚纯，离 \(\sigma\) 最近的极点是单极点 \(p\)（距离 \(r\)，留数 \(R_0\)），其余极点距离都至少是 \(r''>r\)，则 \(Q(s)=A(s)-R_0/(s-p)\) 在半径 \(r''\) 的圆盘上全纯，于是
\[
\frac{(-1)^k}{k!}A^{(k)}(\sigma)=R_0(\sigma-p)^{-k-1}+O\bigl(r'''^{-k}\bigr)\qquad(r<r'''<r''),
\]
误差相对于主项按 \((r/r''')^k\) 衰减。

## 在本问题中的作用

- **带窗口 Landau 判据的下界。** 判据的证明（主线论文 Theorem 2.4）在实点 \(\sigma_1\) 处看 Mellin 变换的第 \(k\) 个 Taylor 系数 \(T_k\)。减去最近的一个实极点或一对共轭极点的主部之后，余下的函数在更大的圆盘上全纯，Cauchy 估计说它的贡献相对于主项 \(r^{-k-1}\) 可以忽略；于是对实极点有 \(T_k\ge\tfrac12|R_1|r^{-k-1}\)，对共轭对则在余弦因子不小于 \(\tfrac12\) 的那些 \(k\) 上成立（[[taylor-window-lemmas]]、[[pole-location-lemmas]]）{{status:paper}}。窗口上的单侧界则给出 \(T_k\) 的上界，两者矛盾（[[windowed-landau-criterion]]）。
- **它替代了什么。** 经典 Landau 定理（[[landau-nonnegative-coefficients]]）把**全部** Taylor 系数加起来，靠被积函数非负用单调收敛定理交换求和与积分。窗口情形没有处处非负，求和走不通；证明改为只看**单个**足够大的 \(k\)，而单个系数的大小由最近的奇点决定，Cauchy 估计正是控制其余奇点的工具。
- **归档中的对应。** 归档的 `Deduction.landau_cauchy` 就是上面的推论：若 \(\Phi\) 在 \(z\) 为心、半径 \(r\) 的圆盘上可微且 \(0<r'<r\)，则存在 \(M\) 使对一切 \(k\) 有 \(\|\Phi^{(k)}(z)/k!\|\le M/r'^k\)。它在 `Deduction.landau_window` 与 `Deduction.landau_pole_asym` 中被调用 {{status:code-review}}。

## 常见误区

- **整个闭圆盘都要在定义域内。** 圆周碰到奇点时估计失效；所以只能取严格小于到最近奇点距离的半径。
- **它只给上界。** Cauchy 估计不能说明某个 Taylor 系数**大**；下界来自显式写出的主部 \(R_0(\sigma-p)^{-k-1}\)。
- **距离是到展开点的距离。** 判据中“最近的极点”是离实点 \(\sigma_1\) 最近的极点，不是实部最大的极点；主线论文的 Lemma 2.3 说明当 \(\sigma_1\) 足够大时两者的关系。

## 出处

- Ahlfors 1979（*Complex Analysis*, 3rd ed.）：Cauchy 积分公式与 Cauchy 估计。
- Stein–Shakarchi 2003（*Complex Analysis*）：同上。
- 主线论文（paper-adriazola-route）§2.3 Theorem 2.4 的证明（减去最近极点的主部后用 Cauchy 估计）、§2.2 Lemma 2.3。
- Mathlib（本站固定版本 tag v4.33.1）：`Mathlib/Analysis/Complex/Liouville.lean`（`Complex.norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le`、`Complex.norm_deriv_le_of_forall_mem_sphere_norm_le`）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LandauCauchy.lean`（`Deduction.landau_cauchy`）、`landauWindow.lean`（`Deduction.landau_window`）、`LandauPoleAsym.lean`（`Deduction.landau_pole_asym`）。
