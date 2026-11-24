## 定义

在上一节的 [[mellin-transform|Mellin 积分]]中令 \(x=e^u\)，伸缩便成为平移。对 \([0,\infty)\) 上局部可积的函数 \(g\)，它的**单侧 Laplace 变换**（one-sided Laplace transform）是广义积分
\[
F(s)=\lim_{V\to\infty}\int_0^V g(u)e^{-su}\,du.
\]
取 \(g(u)=H(e^u)\)，这个积分便与 \(\int_1^\infty H(x)x^{-s-1}\,dx\) 相等。区间 \([Y,Y^\lambda]\) 对应 \([\log Y,\lambda\log Y]\)，幂 \(x^\theta\) 则对应指数函数 \(e^{\theta u}\)。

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

若 \(\psi(x)-x=O(x^\theta)\)，上式左边便在 \(\operatorname{Re}s>\theta\) 内全纯。这给出由素数误差推出无零点区域的一个方向，见[[rh-and-prime-error]]。

[证明路线](#/book/part-statement)的[[windowed-landau-pole-data|窗口估计]]取 \(g(u)=H(e^u)\)，其中 \(H\) 是平滑素数幂和的组合。实点 \(\sigma\) 处带交错符号的第 \(k\) 个 Taylor 系数，是 \(g(u)e^{-\sigma u}u^k/k!\) 的积分。若 \(|g(u)|\le B e^{au}\)，取 \(\sigma>a\)，用于控制尾部的核为 \(e^{-(\sigma-a)u}u^k/k!\)。将它归一化为密度后，均值为 \((k+1)/(\sigma-a)\)，标准差为 \(\sqrt{k+1}/(\sigma-a)\)。因此可以选取一段阶数，使核的主要质量落在给定的对数窗口内，再用[[windowed-landau-criterion|窗口判据]]把系数的积分估计与极点给出的估计相比较。

这些位置和宽度可以直接由积分算出。对 \(\lambda>0\)，逐次分部积分给出 \(\int_0^\infty u^ke^{-\lambda u}\,du=k!/\lambda^{k+1}\)。分别把次数提高一和二，就得到归一化后的前两个矩。比如当 \(\sigma-a=2\)、\(k=99\) 时，核的均值是 \(50\)，标准差是 \(5\)。窗口两端若分别在 \(35\) 和 \(65\)，它至少容纳这份密度的 \(8/9\)，这是由方差直接给出的界。

## 出处

Widder 1941，*The Laplace Transform*，收敛横坐标与微分公式。Davenport 2000，*Multiplicative Number Theory*，Chebyshev 函数的积分表示。paper-adriazola-route §2.2–§2.3，Taylor 系数与窗口估计。
