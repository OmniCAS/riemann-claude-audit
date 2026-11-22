## 陈述

**阶跃核。** 对 \(c>0\)、\(y>0\) 与 \(T>0\)，令
\[
I(y,T)=\frac1{2\pi i}\int_{c-iT}^{c+iT}y^s\,\frac{ds}{s},\qquad
\delta(y)=\begin{cases}0,&0<y<1,\\ \tfrac12,&y=1,\\ 1,&y>1.\end{cases}
\]
则当 \(y\neq1\) 时 \(|I(y,T)-\delta(y)|<y^c\min\bigl(1,\ (T|\log y|)^{-1}\bigr)\)，当 \(y=1\) 时 \(|I(1,T)-\tfrac12|<c/T\)。

**截断的 Perron 公式。** 设 [[dirichlet-series|Dirichlet 级数]] \(F(s)=\sum_{n\ge1}a_nn^{-s}\) 在直线 \(\operatorname{Re}s=c>0\) 上绝对收敛，\(x>0\)，\(T>0\)。把上式用于 \(y=x/n\) 再对 \(n\) 求和（绝对收敛允许交换求和与积分），得
\[
{\sum_{n\le x}}'a_n=\frac1{2\pi i}\int_{c-iT}^{c+iT}F(s)\,\frac{x^s}{s}\,ds+R(x,T),\qquad
|R(x,T)|\le\sum_{n\neq x}|a_n|\Bigl(\frac xn\Bigr)^c\min\Bigl(1,\frac1{T|\log(x/n)|}\Bigr)+\frac cT\,|a_x| ,
\]
其中 \(\sum'\) 表示当 \(x\) 是整数时 \(n=x\) 这一项只计一半，最后一项只在 \(x\) 是整数时出现。\(T\to\infty\) 时 \(R\to0\)，积分沿整条竖线条件收敛。

**光滑形式。** 对 \(c>1\)、\(y>0\)，
\[
\frac1{2\pi i}\int_{(c)}y^s\,\frac{ds}{s(s-1)}=(y-1)_+ ,
\]
积分绝对收敛，因为 \(|s(s-1)|^{-1}\asymp|t|^{-2}\)（用留数的验证见 [[dirichlet-series]]）。所以若 \(F\) 在 \(\operatorname{Re}s=c>1\) 上绝对收敛，则对一切 \(x>0\)
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=\frac1{2\pi i}\int_{(c)}F(s)\,\frac{x^s}{s(s-1)}\,ds ,
\]
没有截断，也没有误差项。取 \(a_n=\Lambda(n)\)、\(F=-\zeta'/\zeta\)，左边就是[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]] \(G\) 中的斜坡和。

## 直观理解

核 \(y^s/s\) 在竖线上的积分是一个“开关”：\(y>1\) 时把积分线左移，越过 \(s=0\) 处留数为 1 的极点；\(y<1\) 时右移，什么也不越过。截断到高度 \(T\) 把这个开关在 \(|\log y|\lesssim1/T\) 的范围内弄模糊了，所以误差来自 \(n\) 接近 \(x\) 的那些系数。

阶跃函数 \(\mathbf 1_{n\le x}\) 有跳跃，它的 Mellin 变换只按 \(1/|t|\) 衰减，积分只条件收敛。斜坡 \((x/n-1)_+\) 连续，核按 \(1/|t|^2\) 衰减，积分绝对收敛，之后移动积分线时不需要处理截断。代价是左边不再是部分和本身，而是它的一个积分：设 \(A(u)=\sum_{n\le u}a_n\)，由 \(x\int_n^x u^{-2}\,du=x/n-1\) 得
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=x\int_1^xA(u)\,\frac{du}{u^2}.
\]

## 例子

**\(a_n=1\)，阶跃核。** 此时 \(F=\zeta\)。把积分线从 \(c=2\) 左移，\(s=1\) 处的极点给出 \(x\)，\(s=0\) 处给出 \(\zeta(0)=-\tfrac12\)，主项是 \(x-\tfrac12\)。而 \(\lfloor x\rfloor-(x-\tfrac12)=\tfrac12-\{x\}\) 是不衰减的锯齿：剩下的积分必须表示这个锯齿，任何移线都不能使它变小。

**\(a_n=1\)，光滑核。** \(\sum_{n\le x}(x/n-1)=\frac1{2\pi i}\int_{(2)}\zeta(s)x^s\,\frac{ds}{s(s-1)}\)。在 \(s=1\) 处，\(\zeta(s)=\tfrac1{s-1}+\gamma+O(s-1)\)，而 \(\tfrac{x^s}{s(s-1)}=\tfrac{x}{s-1}\bigl(1+(s-1)\log x\bigr)\bigl(1-(s-1)\bigr)+O(1)\)，所以二阶极点的留数是 \(x\log x-(1-\gamma)x\)；在 \(s=0\) 处留数是 \(\zeta(0)\cdot\tfrac1{0-1}=\tfrac12\)。再把线移到 \(\operatorname{Re}s=c'\in(-\tfrac12,0)\)，由函数方程 \(\zeta(c'+it)\ll|t|^{1/2-c'}\)，剩下的积分是 \(O(x^{c'})\)：
\[
\sum_{n\le x}\Bigl(\frac xn-1\Bigr)=x\log x-(1-\gamma)x+\tfrac12+O(x^{c'}).
\]
在 \(x=10\) 核对：左边是 \(10H_{10}-10=19.28968\)，右边主项是 \(23.02585-4.22784+0.5=19.29801\)，差 \(-0.00833\)，正是 Euler–Maclaurin 的下一项 \(-1/(12x)\)。

**\(a_n=\Lambda(n)\)。** 同样的计算给出 \(G\) 的显式公式，见 [[contour-shift-residues]]；\(G(x)\) 的数值见计算一栏。

## 在本问题中的作用

- **选择斜坡权重的理由。** 第一部的 \(G\) 与 \(G_\chi\) 用斜坡 \((x/n-1)_+\) 加权，正是为了让上面的光滑形式成立：核 \(1/(s(s-1))\) 使逆 Mellin 积分绝对收敛，显式公式中零点的和也绝对收敛（[[explicit-formula]]）。“RH 等价于 \(G(x)=O(x^{1/2+\varepsilon})\)”这一启发式就走这条路（[[chebyshev-normalisation-heuristic]]）。
- **判据只用正方向。** 带窗口的 Landau 判据（[[windowed-landau-criterion]]）不做反演：它算出 \(G\) 的 Mellin 变换，再研究它的极点，论证中从不用显式公式 {{status:paper}}。归档中这一正方向的恒等式是 `Deduction.mellin_ramp`，即对 \(n\ge1\)、\(\operatorname{Re}s>1\)，\(\int_1^\infty\max(y/n-1,0)\,y^{-s-1}dy=n^{-s}/(s(s-1))\) {{status:code-review}}。
- **截断形式在归档的别处。** 目录 `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/` 中有阶跃核引理 `GlobalTheory.PerronKernel.truncated_perron_kernel`（上面的第一个不等式，常数不显式），以及本原特征的截断显式公式 `GlobalTheory.ExplicitFormula.truncated_explicit_formula`，后者被同目录的 `ExplicitFormulaAndWindowCount.lean` 使用 {{status:code-review}}。它们是否在最终定理的依赖锥里，本站没有追踪 {{status:unverified}}。

## 常见误区

- **\(n=x\) 的那一项。** 阶跃核在 \(y=1\) 处给出 \(\tfrac12\)，所以 Perron 公式里整数 \(x\) 处的项只计一半；光滑形式没有这个问题，因为斜坡在 \(n=x\) 处为 0。
- **以为光滑形式只是“误差更小的 Perron 公式”。** 它是关于另一个和（部分和的积分）的精确恒等式；要回到部分和本身，需要再做一次差分，误差在那里重新出现。
- **忽略绝对收敛的要求。** 交换求和与积分要求 \(F\) 在积分线上绝对收敛；对 \(-\zeta'/\zeta\) 这意味着 \(c>1\)，积分线必须先放在收敛区域里，再借延拓左移。

## 出处

- Davenport 2000（H. Davenport, *Multiplicative Number Theory*, 3rd ed., Springer）：阶跃核的估计与截断的 Perron 公式。
- Montgomery–Vaughan 2007（H. L. Montgomery, R. C. Vaughan, *Multiplicative Number Theory I*, Cambridge）：Perron 公式及其光滑变体。
- 主线论文（paper-adriazola-route）§2.1（\(G\)、\(G_\chi\) 的定义与 Mellin 变换 (2.3)–(2.5)）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/MellinRamp.lean`（`Deduction.mellin_ramp`）；`src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/TruncatedPerronKernel.lean`（`GlobalTheory.PerronKernel.truncated_perron_kernel`）、`TruncatedExplicitFormula.lean`（`GlobalTheory.ExplicitFormula.truncated_explicit_formula`）、`PerronIntegralShiftPrimitiveLFunctionStatement.lean`、`ExplicitFormulaAndWindowCount.lean`。
