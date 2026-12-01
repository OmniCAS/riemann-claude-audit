## 内容

上一节的 \(\zeta\) 由只在 \(\operatorname{Re}s>1\) 收敛的级数定义，却被说成 \(\mathbb C\setminus\{1\}\) 上的函数。这一节说明这样说的含义与根据。下面**区域**指非空的连通开集。

### 恒等定理与延拓的唯一性

恒等定理（[[identity-theorem-isolated-zeros]]）：设 \(U\) 是区域，\(f,g\) 在 \(U\) 上全纯。若 \(f=g\) 在一个于 \(U\) 中有聚点的集合上成立，例如在某个非空开子集上，则 \(f=g\) 在整个 \(U\) 上成立。证明的要点是：使 \(f-g\) 在某点的全部 Taylor 系数为零的点集既开又闭，而 \(U\) 连通。

设 \(V\subset U\) 是非空开集，\(U\) 是区域，\(f\) 在 \(V\) 上全纯。若 \(F\) 在 \(U\) 上全纯且 \(F|_V=f\)，称 \(F\) 为 \(f\) 到 \(U\) 的**解析延拓**（analytic continuation）。这样的 \(F\) 至多有一个：两个延拓在非空开集 \(V\) 上相等，由恒等定理在 \(U\) 上相等。亚纯延拓同样唯一，因为两个亚纯函数的极点合起来是离散集，挖去它们后 \(U\) 仍是区域。

唯一性不提供存在性。在 \(V=\{|z-1|<1\}\) 上，主值对数 \(\operatorname{Log}z\) 可以沿 \(\mathbb C\setminus\{0\}\) 中的任何道路延拓，但它在区域 \(U=\mathbb C\setminus\{0\}\) 上没有全纯延拓：那样的延拓 \(F\) 满足 \(F'=1/z\)，于是 \(\oint_{|z|=1}dz/z=0\)，而这个积分等于 \(2\pi i\)。所以要说 \(\zeta\) 延拓到 \(\mathbb C\setminus\{1\}\)，必须给出在更大区域上有意义的表示，例如 [[riemann-zeta-function]] 中的分部求和公式与 \(\theta\) 函数积分，或者 [[hurwitz-zeta]] 的积分表示。

### 级数之外的值

\(\sum n^{-s}\) 在 \(\operatorname{Re}s>1\) 上定义的全纯函数有一个到 \(\mathbb C\) 的亚纯延拓，它在 \(\mathbb C\setminus\{1\}\) 上全纯，在 \(s=1\) 有极点。由唯一性，用哪一种构造得到的都是同一个函数。在 \(\operatorname{Re}s\le1\) 且 \(s\neq1\) 处写 \(\zeta(s)\)，指的就是这个函数的值；在 \(s=1\) 处没有值。Dirichlet \(L\) 函数同理（[[dirichlet-l-function]]）。

唯一性也使恒等式得以保持：在 \(\operatorname{Re}s>1\) 上用级数或 Euler 乘积证明的等式，只要两边都在一个区域上亚纯，就在整个区域上成立。共轭对称是一个例子。函数 \(s\mapsto\overline{\zeta(\bar s)}\) 在 \(\mathbb C\setminus\{1\}\) 上全纯（全纯函数先共轭自变量再共轭函数值，仍然全纯），并且在 \(\operatorname{Re}s>1\) 上逐项等于 \(\zeta(s)\)，因为级数的系数是实数。由恒等定理，\(\zeta(\bar s)=\overline{\zeta(s)}\) 在 \(\mathbb C\setminus\{1\}\) 上处处成立，所以 \(\zeta\) 的零点关于实轴对称。

## 例子

几何级数 \(\sum_{n\ge0}z^n\) 只在 \(|z|<1\) 收敛，它定义的函数 \(1/(1-z)\) 却在 \(\mathbb C\setminus\{1\}\) 上全纯。这个函数在 \(z=2\) 的值是 \(-1\)；这不是说 \(1+2+4+\cdots\) 收敛到 \(-1\)。同样，\(\zeta(-1)=-\tfrac1{12}\) 是延拓的值，不是 \(1+2+3+\cdots\) 的和。

交错 zeta 函数 \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) 给出 \(\zeta\) 的一个初等延拓。对 \(\operatorname{Re}s>1\)，从 \(\zeta(s)\) 中减去偶数项的两倍，得
\[
\eta(s)=\zeta(s)-2\cdot2^{-s}\zeta(s)=\bigl(1-2^{1-s}\bigr)\zeta(s).
\]
\(\eta\) 的系数 \((-1)^{n-1}\) 的部分和有界，所以它的级数在 \(\operatorname{Re}s>0\) 上收敛并全纯（[[dirichlet-series]]）。于是 \(\zeta(s)=\eta(s)/(1-2^{1-s})\) 把 \(\zeta\) 延拓到 \(\operatorname{Re}s>0\)，可能的例外是 \(1-2^{1-s}=0\) 的点 \(s=1+2\pi ik/\log2\)。由唯一性，这个延拓与分部求和得到的延拓相同；后者在 \(s=1\) 以外全纯，所以 \(k\neq0\) 的点都是可去的，即 \(\eta\) 在那里为零。

在 \(s=1\) 处，\(1-2^{1-s}=(s-1)\log2+O\bigl((s-1)^2\bigr)\)，而 \(\zeta(s)=\tfrac1{s-1}+O(1)\)，所以 \(\eta(1)=\log2\)，这正是 \(1-\tfrac12+\tfrac13-\cdots=\log2\)。在 \(s=\tfrac12\) 处，数值上 \(\eta(\tfrac12)\approx0.604899\)，\(1-2^{1/2}\approx-0.414214\)，所以 \(\zeta(\tfrac12)\approx-1.460355\)。这个值不是发散级数 \(\sum n^{-1/2}\) 的和，而是延拓的值。

## 在本问题中的作用

黎曼猜想是关于延拓的命题：非平凡零点全在 \(0<\operatorname{Re}s<1\) 中，那里 \(\zeta\) 的级数发散。函数方程、Euler 乘积给出的恒等式、共轭对称之所以能在整个平面上使用，都依靠延拓的唯一性。

主线在三处用到这一点。最终陈述谈论的是延拓后的 \(\zeta\) 与 \(L(s,\chi)\)（[[final-statement-rh]]）。[[endgame-reduction]] 的引理 4 在 \(\operatorname{Re}s>1\) 上用 Euler 乘积比较 \(L(s,\chi)\) 与诱导它的本原特征的 \(L\) 函数，再由唯一性把等式推广到整个平面。在 [[one-sided-criterion]] 中，\(G_q\) 由对数导数组成，在 \(\mathbb C\) 上亚纯，而素数余项的变换 \(\Phi\) 起初只在 \(\operatorname{Re}s>2\) 上由积分定义；判据的结论是关于 \(\Phi\) 的延拓的极点的，引理 6 与命题 9 都靠唯一性，把积分在收敛域里满足的恒等式搬到延拓上。

## 出处

- Ahlfors 1979（L. V. Ahlfors, *Complex Analysis*, 3rd ed.）：恒等定理、解析延拓、对数的多值性。
- Titchmarsh 1986：\(\zeta\) 的各种延拓与 \(\eta\) 函数。
- Liu，*The Rhythm of Primes*，引理 4.5–4.6（第 17 页），命题 5.5（第 20 页），引理 B.16（第 463 页）。
- Lean，commit `72fead10`：`New.ofReal_re_logDerivMean_one`（`New/Reduction/Zeros/PrimeError.lean`）；`New.eventuallyEq_of_eq_far_right`（`Lib/Analytic/Landau.lean`）；Mathlib 的 `DirichletCharacter.LFunction_changeLevel`。
