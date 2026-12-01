## 陈述

给定 \(1/2\le\sigma\le1\) 与 \(T\ge2\)，定义 **零点密度计数**（zero-density count）
\[
N(\sigma,T)=\#\{\rho=\beta+i\gamma:\ \beta\ge\sigma,\ 0<\gamma\le T\},
\]
其中只计非平凡零点，且计入重数。相比于总数 \(N(T)\)，这个量只记录临界带右侧指定区域内的零点。一个经典的无条件估计是
\[
N(\sigma,T)\ll T^{3(1-\sigma)/(2-\sigma)}(\log T)^5.
\]
另一条统一估计在较靠右的区域给出更小的幂次，它断言，对每个 \(\varepsilon>0\)，
\[
N(\sigma,T)\ll_\varepsilon T^{30(1-\sigma)/13+\varepsilon}.
\]
这两条估计在 \(\sigma\) 的所列范围内一致成立，符号 \(\ll\) 中的常数与 \(T\) 无关。在靠近 \(1/2\) 处也可以直接使用 [[zero-counting-riemann-von-mangoldt|总零点计数]] 给出的 \(N(\sigma,T)\le N(T)\ll T\log T\)。若黎曼猜想成立，则对每个 \(\sigma>1/2\) 都有 \(N(\sigma,T)=0\)。

## 证明

零点检测的一种做法，是用短和 \(M_X(s)=\sum_{n\le X}\mu(n)n^{-s}\) 近似 \(1/\zeta(s)\)，其中 \(\mu\) 是莫比乌斯函数。乘积 \(\zeta(s)M_X(s)\) 的 Dirichlet 级数以 \(1\) 开始，随后直到指标 \(X\) 为止，系数都因除数求和而消失。对零点 \(\rho\) 处的级数用权 \(e^{-n/Y}\) 平滑。先在绝对收敛区逐项积分，再把积分线移到左侧。这一步越过来自平滑核的极点，但其留数包含 \(\zeta(\rho)M_X(\rho)=0\)。在高处，\(\zeta\) 本身的极点所带来的留数受到平滑核的衰减。

由于平滑级数的首项接近 \(1\)，余下的系数和移线后积分中至少有一方必须足够大。于是，检测零点的问题转化为估计某些 Dirichlet 多项式能在多少个高度上取大值。先把零点分成高度间隔可控的组，用单位区间里的零点计数处理聚集，再对分离的高度应用均值与大值估计。选择截断长度 \(X,Y\) 来平衡两类贡献，就得到密度界。较新的幂次得益于特定长度范围内更强的大值估计。

还可以直接用密度界估计零点和中带权的部分。固定 \(1/2<\sigma_0<1\)，对 \(x^\beta\) 作分部求和，得到
\[
\sum_{\substack{0<\gamma\le T\\ \beta\ge\sigma_0}}x^\beta
 =x^{\sigma_0}N(\sigma_0,T)
 +(\log x)\int_{\sigma_0}^1 x^u N(u,T)\,du.
\]
这是把每个 \(x^\beta\) 写成 \(x^{\sigma_0}\) 加上从 \(\sigma_0\) 到 \(\beta\) 的积分，再交换有限和与积分。右边保留了零点越靠右就越大的权重。对于显式公式的零点和，可再按高度分段处理分母中的 \(\rho\)。

## 例子

取 \(\sigma=3/4\)。经典公式中的幂次等于 \(3(1/4)/(5/4)=3/5\)，另一公式的幂次为 \(15/26+\varepsilon\)，其中 \(15/26\approx0.57692\)。在 \(T=10^{13}\) 处，两个不含对数也尚未计入 \(\varepsilon\) 的幂分别是 \(10^{7.8}\) 和 \(10^{7.5}\)。再把 \(\sigma\) 向左移到 \(3/5\)，经典幂次为 \(6/7\approx0.85714\)，而另一条界的主幂次为 \(12/13\approx0.92308\)。解方程 \(3/(2-\sigma)=30/13\)，得两条主幂次在 \(\sigma=7/10\) 处相交。实际应用时，除了给定的实部，还要考虑各自附带的因子。这里比较的是量级。要在具体高度写出数值上界，仍需知道乘法常数以及对数或 \(\varepsilon\) 因子的贡献。

## 在本问题中的作用

对固定的\(\sigma>1/2\)，取足够小的\(\varepsilon\)，适当的密度界说明这样靠右的零点只占全部零点中趋于零的一部分，但它排除不了任何单个零点；[[zero-free-region-zeta|无零点区域]]排除最靠右的零点，密度估计则控制范围更宽的零点和。主线需要的是另一种密度估计：不是一个 \(L\) 函数在高度增长时的估计，而是一个固定模数的各特征\(\xi\)的二次扭\(L(s,\xi\chi_d)\)在一个固定的有界方盒中、随素数\(d\)变化时的估计。使某个扭在\(\operatorname{Re}s\ge\tfrac12+9\delta\)、\(|\operatorname{Im}s|\le H\)中有零点的素数\(d\le X\)只有\(O(X^{1-\delta/2})\)个（[[choice-of-d]]，定理 2）；证明用软化子、theta 级数与 Pólya–Vinogradov 不等式（[[mollifier-method]]，[[polya-vinogradov]]）。这保证有一个素数\(d\)，它的各个扭在方盒中都没有零点，而[[one-sided-criterion]]需要的正是这一点。

## 出处

- Ingham 1940，经典的 zeta 零点密度估计。
- Titchmarsh 1986；Ivić 1985：零点检测与密度估计。
- Guth 与 Maynard 2024，《New large value estimates for Dirichlet polynomials》：大值估计及其零点密度推论。
- Lean，commit `72fead10`：`Lib/Analytic/QuadraticTwist.lean` 中的 `New.zero_density_quadTwist` 与 `New.exists_entireL_quadTwist_ne_zero`（主线所用的二次扭密度界）。
