## 定义

设 \(g:[0,\infty)\to\mathbb C\) 局部可积。它的 **Laplace 变换**（Laplace transform）是
\[
F(s)=\int_0^\infty g(u)\,e^{-su}\,du=\lim_{U\to\infty}\int_0^Ug(u)e^{-su}\,du ,
\]
在极限存在的地方定义。

**收敛横坐标。** 若积分在 \(s_0\) 处收敛，则在每个 \(\operatorname{Re}s>\operatorname{Re}s_0\) 处收敛。所以存在 \(\sigma_c\in[-\infty,\infty]\)（**收敛横坐标**），使积分在 \(\operatorname{Re}s>\sigma_c\) 上收敛、在 \(\operatorname{Re}s<\sigma_c\) 上发散；同样有绝对收敛横坐标 \(\sigma_a\ge\sigma_c\)。若 \(g(u)=O(e^{au})\)，则 \(\sigma_a\le a\)。

**解析性。** \(F\) 在 \(\operatorname{Re}s>\sigma_c\) 上全纯，并且可以在积分号下求导：\(F^{(k)}(s)=\int_0^\infty(-u)^kg(u)e^{-su}\,du\)。

**Landau 定理**（[[landau-nonnegative-coefficients]]）。若 \(g\) 对充分大的 \(u\) 非负，且 \(\sigma_c\) 有限，则 \(F\) 不能解析延拓到 \(s=\sigma_c\) 的任何邻域：收敛横坐标本身是一个奇点。

**与 Mellin 变换的关系。** 对 \([1,\infty)\) 上的 \(H\)，代换 \(x=e^u\) 给出
\[
\int_1^\infty H(x)x^{-s-1}\,dx=\int_0^\infty H(e^u)e^{-su}\,du ,
\]
即本书的 Mellin 变换（[[mellin-transform]]）就是 \(g(u)=H(e^u)\) 的 Laplace 变换。在对数变量下，\(x^\theta\) 变成 \(e^{\theta u}\)，区间 \([Y,Y^\lambda]\) 变成 \([U,\lambda U]\)，\(U=\log Y\)。

## 直观理解

Laplace 变换的奇点度量 \(g\) 的指数增长率：\(g\) 中一项 \(Re^{\rho u}\) 在 \(F\) 中是一个极点 \(R/(s-\rho)\)。在实点 \(\sigma>\sigma_c\) 处，\(F\) 的 Taylor 系数
\[
T_k=\frac{(-1)^k}{k!}F^{(k)}(\sigma)=\int_0^\infty g(u)\,e^{-\sigma u}\frac{u^k}{k!}\,du
\]
有两种读法：一方面由 Cauchy–Hadamard，\(\limsup T_k^{1/k}\) 是 \(\sigma\) 到最近奇点距离的倒数；另一方面，核 \(e^{-\sigma u}u^k/k!\) 集中在 \(u\approx k/\sigma\) 附近，相对宽度约 \(k^{-1/2}\)，所以 \(T_k\) 只“看见” \(g\) 在一段区间上的值。这也说明窗口为什么必须越来越长：取 \(k\approx\sigma U\)，核的中心在 \(u\approx U\)，宽度约 \(\sqrt{U/\sigma}\)，远小于对数尺度上窗口 \([U,\lambda U]\) 的长度 \((\lambda-1)U\)；固定比例的区间 \([Y,cY]\) 在对数尺度上长度固定为 \(\log c\)，装不下核。两种读法放在一起，就是带窗口的 Landau 判据的机制：窗口上的上界控制 \(T_k\)，而离 \(\sigma\) 最近的极点让 \(T_k\) 变大（[[taylor-window-lemmas]]、[[cauchy-estimates]]）。

Landau 定理的证明也是用 \(T_k\)：若 \(F\) 在 \(\sigma_c\) 附近解析，它在 \(\sigma_0=\sigma_c+1\) 处的 Taylor 级数在 \(\sigma_c-\delta\) 处收敛；\(g\ge0\) 时各项 \(T_k(1+\delta)^k\) 都非负，由单调收敛定理可以把求和放进积分，得到 \(\int_0^\infty g(u)e^{-(\sigma_c-\delta)u}\,du<\infty\)，与 \(\sigma_c\) 的定义矛盾。窗口版本只知道 \(g\) 在窗口上的上界，不能这样整体换序，只能逐个估计 \(T_k\)。

## 例子

**指数函数。** \(g(u)=e^{\beta u}\)：\(F(s)=1/(s-\beta)\)，\(\sigma_c=\sigma_a=\beta\)，\(\beta\) 是极点，符合 Landau 定理。Taylor 系数可以手算：
\[
T_k=\int_0^\infty e^{-(\sigma-\beta)u}\frac{u^k}{k!}\,du=(\sigma-\beta)^{-k-1},
\]
所以 \(T_k^{1/k}\to1/(\sigma-\beta)\)，正是 \(\sigma\) 到极点距离的倒数。

**振荡函数。** \(g(u)=e^{\beta u}\cos(tu)\)（\(t\neq0\)）：\(F(s)=\dfrac{s-\beta}{(s-\beta)^2+t^2}\)，极点 \(\beta\pm it\)，\(\sigma_c=\beta\)。但 \(F\) 在实点 \(\beta\) 处解析（\(F(\beta)=0\)）：收敛横坐标不是奇点。这不违反 Landau 定理，因为 \(g\) 变号。取 \(\beta=0.8\)、\(t=1\)，这就是[[windowed-landau-criterion]]一页第二个例子 \(H(x)=x^{0.8}\cos(\log x)\) 在对数变量下的样子。

**Dirichlet 级数。** \(\sum_na_nn^{-s}=\int_{[0,\infty)}e^{-su}\,dA(e^u)\)，\(A(x)=\sum_{n\le x}a_n\)，是一个 Laplace–Stieltjes 变换，Dirichlet 级数的收敛横坐标就是它的 \(\sigma_c\)。对 \(\zeta\)，\(A(e^u)=\lfloor e^u\rfloor\)，\(\sigma_c=1\)，系数非负，所以 \(s=1\) 必须是奇点：Landau 定理在这里重新得到 \(\zeta\) 的极点。

**核的集中。** \(\sigma=1\)、\(k=100\) 时，\(e^{-u}u^{100}/100!\) 是参数 \(101\) 的 Gamma 密度，峰在 \(u=100\)，标准差约 \(10\)：\(T_{100}\) 基本只依赖 \(g\) 在 \([70,130]\) 上的值。

## 在本问题中的作用

- **判据的对数形式。** 归档把判据写在对数变量下：极点数据 `PoleData g Φ Z` 要求 \(g\) 可测、\(|g(u)|\le Ce^{2u}\)，\(\Phi\) 在 \(\operatorname{Re}s>2\) 上等于 \(g\) 的 Laplace 变换，并在 \(\operatorname{Re}s>0\) 中除孤立集 \(Z\) 外全纯（[[pole-datum]]）；窗口假设 `WindowHypU` 是 \([U,(1+\delta)U]\) 上积分形式的上界（[[integrated-window-hypothesis]]）{{status:code-review}}。证明走的是上面 Taylor 系数的思路（[[windowed-landau-criterion]]、[[windowed-landau-pole-data]]）{{status:paper}}。
- **经典的单侧判据。** Landau 定理用于 \(f(u)=Ce^{\theta u}-G(e^u)\) 即得“对一切大 \(x\) 的上界推出零点区域”（[[rh-and-prime-error]]）；窗口版本不能用整条半直线，改用单个 Taylor 系数的估计 {{status:paper}}。

## 常见误区

- **收敛横坐标不一定是奇点。** 只有 \(g\) 最终不变号时才是（上面的余弦例子）。判据用的正是这一点的弱化：实极点处留数为正。
- **条件收敛与绝对收敛。** \(\sigma_c\) 与 \(\sigma_a\) 可以不同；求导与换序通常在 \(\operatorname{Re}s>\sigma_a\) 上进行。
- **Mathlib 中没有 Laplace 变换。** 本站固定的 Mathlib 版本没有单独的 Laplace 变换；最接近的是把 Mellin 变换写成 Fourier 变换的 `mellin_eq_fourier`。归档的 `PoleData` 直接写出积分 \(\int_{u>0}g(u)e^{-su}\,du\)。

## 出处

- Widder 1941（*The Laplace Transform*）：收敛横坐标、解析性、非负函数的奇点定理。
- Landau 1905（E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61）。
- Mathlib（本站固定版本）：`Mathlib/Analysis/MellinInversion.lean`（`mellin_eq_fourier`）。
- 主线论文（paper-adriazola-route）§2.2–§2.3（Taylor 系数与窗口定理）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean`（`PoleData`、`WindowHypU`）。
