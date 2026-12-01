## 陈述

设 \(\mu\) 是 \([0,\infty)\) 上的非负、局部有限测度。令 \(\sigma_c\) 为积分
\[
F(s)=\int_{[0,\infty)}e^{-su}\,d\mu(u)
\]
在实轴上的收敛横坐标。若 \(\sigma_c\) 有限，则 \(F\) 在 \(\operatorname{Re}s>\sigma_c\) 内全纯，但不能全纯延拓到实点 \(s=\sigma_c\) 的任何邻域。这是非负系数的 Landau 定理。积分即使在 \(\sigma_c\) 处有有限值，延拓的结论也不变。

取 \(d\mu(u)=g(u)\,du\)，就得到非负函数的[[laplace-transform|Laplace 变换]]版本。若 \(g\) 仅在充分大的 \(u\) 上非负，可以去掉有限的初段，因为初段的变换是整函数。对 [[dirichlet-series|Dirichlet 级数]] \(\sum_{n\ge1}a_n n^{-s}\)，若 \(a_n\ge0\)，便在每个 \(u=\log n\) 处放置质量 \(a_n\)。此时在实轴上收敛即绝对收敛，两者的横坐标相同。因此具有有限收敛横坐标的非负系数级数在那里必有奇点。

## 证明

在收敛半平面内，乘上任意固定次幂的 \(u\) 后，积分仍在紧子集上一致绝对收敛。这是因为可以取实部稍小但仍在收敛区的点，用该点处的指数权控制多出的因子。于是 \(\sigma>\sigma_c\) 处展开 \(F(\sigma-z)\) 得到系数
\[
b_k=\frac{1}{k!}\int_{[0,\infty)}u^ke^{-\sigma u}\,d\mu(u)\ge0.
\]

假设 \(F\) 可以延拓到 \(|s-\sigma_c|<\delta\)，其中 \(\delta>0\)。取 \(\sigma=\sigma_c+\delta/4\)。以 \(\sigma\) 为心、半径为 \(\delta/2\) 的圆盘包含在延拓圆盘内，故上述级数在 \(z=3\delta/8\) 处收敛。由单调收敛定理，可以在每一项的积分中合并求和，因为 \(z\) 是正实数。于是
\[
\sum_{k=0}^\infty b_k z^k
=\int_{[0,\infty)}e^{-(\sigma-z)u}\,d\mu(u)<\infty .
\]
但此时 \(\sigma-z=\sigma_c-\delta/8\)，在收敛横坐标左侧，矛盾。

## 例子

令 \(\chi_4\) 为模 \(4\) 的非主特征，在偶数上取零，在除以 \(4\) 分别余 \(1\) 和 \(3\) 的整数上取 \(1\) 与 \(-1\)。在 \(\operatorname{Re}s>1\) 内，
\[
\zeta(s)L(s,\chi_4)=\sum_{n\ge1}b_n n^{-s},
\qquad b_n=\sum_{d\mid n}\chi_4(d).
\]
系数 \(b_n\) 是乘法函数。在素数幂 \(p^j\) 上，系数是 \(\sum_{\ell=0}^j\chi_4(p)^\ell\)，可能为 \(1\)、\(j+1\) 或 \(0\)。例如 \(b_3=1-1=0\)，\(b_5=1+1=2\)，\(b_9=1-1+1=1\)。所有系数非负，且 \(b_{m^2}\ge1\)。因此级数在 \(s=1/2\) 处至少含有发散的和 \(\sum_{m\ge1}1/m\)，其收敛横坐标介于 \(1/2\) 与 \(1\) 之间。

若 \(L(1,\chi_4)=0\)，这个零点就会消去 \(\zeta\) 的唯一极点，乘积将是整函数。非负系数定理则要求它在收敛横坐标处有奇点。由此得到 \(L(1,\chi_4)\ne0\)。

可以用交错级数看出正性在何处起作用。级数 \(\sum_{n\ge1}(-1)^{n-1}n^{-s}\) 在 \(\operatorname{Re}s>0\) 内由分部求和收敛，在实点 \(s=0\) 处各项的模却是 \(1\)，所以收敛横坐标为 \(0\)。它的延拓等于 \((1-2^{1-s})\zeta(s)\)，在 \(s=0\) 处全纯，且值为 \((1-2)(-1/2)=1/2\)。在此例中，带符号的系数容许抵消，证明中交换求和与积分的理由不再成立。

## 在本问题中的作用

这是 [[one-sided-criterion]] 的核心工具。那里的引理 8 是本定理的 Laplace 变换形式（[[laplace-transform]]），命题 9 是它的单侧形式：设误差项 \(E\) 满足 \(E(v)\le e^{(\beta-1)v}\)（\(v\) 充分大），它的变换 \(\Phi\) 在 \(\operatorname{Re}s>0\) 上至多只有单极点，并且在实点 \(x>\beta\) 处的留数都 \(\ge0\)，则 \(\Phi\) 在 \(\operatorname{Re}s>\beta\) 上全纯。证明把本定理用于非负密度 \(Ke^{\beta v}-E(v)e^v\)：若收敛横坐标 \(a\) 大于 \(\beta\)，本定理要求 \(a\) 是奇点，而留数非负与密度非负合起来迫使变换在 \(a\) 处全纯，矛盾。

用到 \(E(v)=R_q(e^v)\) 上，实点 \(x\in(\beta,1)\) 处的留数是模 \(q\) 的 \(L(s,\psi)\) 在 \(x\) 处零点阶数之和减去扭 \(L(s,\psi\chi_d)\) 的，再除以正数 \(\varphi(q)x(1-x)\)。前一部分的符号总是对的；扭的零点符号相反，判据靠 \(d\) 的选取在给定的矩形中避开它们（[[choice-of-d]]）。所以这里不需要关于实零点的任何假设，而经典的单侧判据需要。

## 出处

- Landau 1905，*Über einen Satz von Tschebyschef*：非负函数积分的奇点定理。Widder 1941，*The Laplace Transform*：积分形式。Montgomery–Vaughan 2007，*Multiplicative Number Theory I*，引理 15.1 与 §15.1：非负系数级数，以及单侧判据的经典形式。
- Liu，*The Rhythm of Primes*，引理 5.1–5.4 与命题 5.5（第 19–20 页）。
- Lean，commit `72fead10`：`Lib/Analytic/Landau.lean`，其中 `New.exists_Ioi_subset_integrableExpSet_of_analyticAt` 是 Landau 引理，`New.IsPolar.landau` 是命题 9。文件头把它归为已知结果，出处是 Montgomery–Vaughan 引理 15.1（Widder，第二章定理 5b）。
