## 定义

在上一节的 [[mellin-transform|Mellin 积分]]中令 \(x=e^u\)，伸缩便成为平移。对 \([0,\infty)\) 上局部可积的函数 \(g\)，它的**单侧 Laplace 变换**（one-sided Laplace transform）是广义积分
\[
F(s)=\lim_{V\to\infty}\int_0^V g(u)e^{-su}\,du.
\]
取 \(g(u)=H(e^u)\)，这个积分便与 \(\int_1^\infty H(x)x^{-s-1}\,dx\) 相等。区间 \([a,b]\)（\(1\le a<b\)）对应 \([\log a,\log b]\)，幂 \(x^\beta\) 则对应指数函数 \(e^{\beta u}\)。

若积分在 \(s_0\) 处收敛，它就对 \(\operatorname{Re}s>\operatorname{Re}s_0\) 收敛。所有收敛点实部的下确界称为**收敛横坐标**（abscissa of convergence）\(\sigma_c\)，允许取无穷值。把收敛改成绝对收敛，得到绝对收敛横坐标 \(\sigma_a\ge\sigma_c\)。例如 \(g(u)=O(e^{au})\) 时有 \(\sigma_a\le a\)。半平面边界上的收敛性要单独判断。

## 证明

设原积分在 \(s_0\) 处收敛。原函数 \(B(v)=\int_0^v g(u)e^{-s_0u}\,du\) 有界。在有限区间上分部积分，再令上限趋于无穷，得到
\[
F(s)=(s-s_0)\int_0^\infty B(u)e^{-(s-s_0)u}\,du
\qquad(\operatorname{Re}s>\operatorname{Re}s_0).
\]
右边绝对且局部一致收敛。因此 \(F\) 在 \(\operatorname{Re}s>\sigma_c\) 内全纯。若在原积分中插入 \((-u)^k\)，同样的分部积分给出紧子集上的一致收敛，因为多项式乘以指数衰减函数仍可积。这就证明了 \(F^{(k)}(s)=\int_0^\infty (-u)^k g(u)e^{-su}\,du\)。

## 例子

取 \(g(u)=e^u\cos u\)。在 \(\operatorname{Re}s>1\) 内，把余弦写成两个复指数，各自积分，得到
\[
F(s)=\frac12\left(\frac{1}{s-1-i}+\frac{1}{s-1+i}\right)
=\frac{s-1}{(s-1)^2+1}.
\]
例如 \(F(3/2)=\tfrac12/(\tfrac14+1)=\tfrac25\)。在实点 \(s=1\) 处，截断积分为 \(\sin V\)，没有极限。由收敛半平面的性质可知 \(\sigma_c=1\)，而有理函数却在实点 \(1\) 处全纯，最近的两个极点在 \(1\pm i\)。这一差别在讨论非负函数的收敛横坐标时会用到。变换的延拓即使在收敛边界上有值，原积分仍须单独判定。

振荡也可以使两个收敛横坐标不同。取 \(g(u)=\sin(e^u)\)，作代换 \(v=e^u\) 后，积分成为 \(\int_1^\infty v^{-s-1}\sin v\,dv\)。在 \(\operatorname{Re}s>-1\) 内，\(v^{-s-1}\) 趋于零，而其导数可积，故分部积分给出收敛。绝对收敛则恰好要求 \(\operatorname{Re}s>0\)。确实，若实部至多为零，可以在每个周期取一段固定长度、且 \(|\sin v|\ge1/2\) 的区间，把绝对积分从下方同发散级数比较。这个例子在 \(s=0\) 处条件收敛，说明上面的分部积分证明适用于原积分绝对值不可积的情形。

在实点 \(s=-1\) 处，原积分等于从 \(1\) 起对 \(\sin v\) 的积分，其截断值为 \(\cos 1-\cos V\)，其中 \(V\) 是换元后的上限。这个量不趋于极限，结合右半平面的收敛性便知 \(\sigma_c=-1\)，而 \(\sigma_a=0\)。

对[[chebyshev-functions|Chebyshev 函数]] \(\psi(x)=\sum_{n\le x}\Lambda(n)\)，有 \(\psi(e^u)=\sum_n\Lambda(n)\mathbf 1_{[\log n,\infty)}(u)\)。当 \(\operatorname{Re}s>1\) 时，可把每个阶跃函数从 \(\log n\) 积到无穷。每项产生 \(n^{-s}/s\)，所以
\[
\int_0^\infty\bigl(\psi(e^u)-e^u\bigr)e^{-su}\,du
=-\frac{\zeta'(s)}{s\zeta(s)}-\frac{1}{s-1}.
\]
减去 \(e^u\) 恰好消去 \(s=1\) 处的极点，其余极点记录了 \(\zeta\) 在右半平面的零点。

## 在本问题中的作用

单侧判据把素数余项的变换写成 Laplace 变换：令 \(E(v)=R_q(e^v)\)，则 \(\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}\,dv\)（\(\operatorname{Re}s>2\)），这就是 [[mellin-transform]] 中的变换在 \(x=e^v\) 下的形式。[[one-sided-criterion]] 的引理 8 是 Landau 引理的 Laplace 变换形式：正测度的 Laplace 变换不能全纯延拓到收敛横坐标处的实点（[[landau-nonnegative-coefficients]]）。命题 9 把它用于以 \(Ke^{\beta v}-E(v)e^v\ge0\) 为密度的测度。除了 \(E\) 的一个增长条件，它的假设是：\(\Phi\) 亚纯延拓到 \(\operatorname{Re}s>0\)，至多有单极点；\(\Phi\) 的留数 \(r(x)\) 在每个实数 \(x>\beta\) 处 \(\ge0\)；以及对充分大的 \(v\) 成立的单侧的界 \(E(v)\le e^{(\beta-1)v}\)。由此推出 \(\Phi\) 在 \(\operatorname{Re}s>\beta\) 上全纯。没有关于实点处留数的条件，结论就不成立：实点处留数为负的极点与单侧的界相容。

同一个变换还用于余项的素数定理（[[one-sided-bound]]，定理 4）。那里的 Tauber 型定理在远处的实点读出变换的一个 Taylor 系数：由上面的微分公式，它是 \(E\) 关于一个集中在给定点的 Gamma 密度的平均，所以接近 \(E\) 在该点的值。

## 出处

- Widder 1941，*The Laplace Transform*：收敛横坐标与微分公式。Davenport 2000，*Multiplicative Number Theory*：Chebyshev 函数的积分表示。
- Liu，*The Rhythm of Primes*，引理 4.5（第 17 页），引理 5.1–5.4 与命题 5.5（第 19–20 页），§B.3（第 459 页）。
- Lean，commit `72fead10`：`New.IsPolar`（`Lib/Analytic/EntireLFunction.lean`）；`New.exists_Ioi_subset_integrableExpSet_of_analyticAt`、`New.IsPolar.landau`（`Lib/Analytic/Landau.lean`）；`New.iteratedDeriv_transform`、`New.eventually_abs_le_inv_pow_of_transform`（`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`）。
