## 内容

给定复数列 \((a_n)_{n\ge1}\)，形如
\[
D(s)=\sum_{n\ge1}a_n\,n^{-s},\qquad n^{-s}=e^{-s\log n},\quad s=\sigma+it,
\]
的级数称为 **Dirichlet 级数**（Dirichlet series）。黎曼 zeta 函数与一切 Dirichlet \(L\) 函数都从这样的级数出发。

### 收敛的半平面

由于 \(|a_nn^{-s}|=|a_n|\,n^{-\sigma}\)，级数在 \(s\) 处是否绝对收敛只取决于 \(\sigma=\operatorname{Re}s\)。因此存在 \(\sigma_a\in[-\infty,+\infty]\)，称为**绝对收敛横坐标**，使级数在 \(\operatorname{Re}s>\sigma_a\) 时绝对收敛，在 \(\operatorname{Re}s<\sigma_a\) 时不绝对收敛。

普通收敛也以半平面为界，但这需要论证，而且在边界直线上收敛与否可以随 \(t\) 变化。设级数在 \(s_0=\sigma_0+it_0\) 处收敛，记 \(R(u)=\sum_{n>u}a_nn^{-s_0}\)，它在 \(u\to\infty\) 时趋于 0。对 \(\operatorname{Re}s>\sigma_0\)，分部求和给出
\[
\sum_{M<n\le N}a_nn^{-s}=R(M)M^{s_0-s}-R(N)N^{s_0-s}-(s-s_0)\int_M^NR(u)\,u^{s_0-s-1}\,du ,
\]
若 \(|R(u)|\le\varepsilon\) 对 \(u\ge M\) 成立，右边不超过 \(\varepsilon\bigl(2+|s-s_0|/(\sigma-\sigma_0)\bigr)\)。所以级数在每个 \(\operatorname{Re}s>\sigma_0\) 处收敛，并且在每个扇形 \(|\arg(s-s_0)|\le\theta<\tfrac\pi2\) 上一致收敛。由此得到**收敛横坐标** \(\sigma_c\)：级数在 \(\operatorname{Re}s>\sigma_c\) 时收敛，在 \(\operatorname{Re}s<\sigma_c\) 时发散。若级数在 \(s_0\) 收敛，它的项有界，于是在 \(\operatorname{Re}s>\sigma_0+1\) 上绝对收敛；所以
\[
\sigma_c\le\sigma_a\le\sigma_c+1 .
\]
半平面 \(\operatorname{Re}s>\sigma_c\) 的每个紧子集都落在某个这样的扇形里，所以 \(D\) 在这个半平面上全纯，并且可以逐项求导：\(D'(s)=-\sum_na_n\log n\,n^{-s}\)。

系数由函数决定。设级数在某点收敛（即 \(\sigma_c<+\infty\)），且 \(D(\sigma)=0\) 对一列趋于 \(+\infty\) 的实数 \(\sigma\) 成立。若有非零系数，取最小的 \(m\) 使 \(a_m\neq0\)；则 \(m^\sigma D(\sigma)=a_m+\sum_{n>m}a_n(m/n)^\sigma\to a_m\)，矛盾。所以全部 \(a_n=0\)。

### 乘积与 Dirichlet 卷积

在两个级数都绝对收敛的半平面里，把 \((dm)^{-s}=d^{-s}m^{-s}\) 按 \(n=dm\) 重新分组，得到
\[
D_a(s)\,D_b(s)=D_{a*b}(s),\qquad (a*b)(n)=\sum_{d\mid n}a(d)\,b(n/d).
\]
\(a*b\) 称为 **Dirichlet 卷积**，它的单位元是 \(\delta(n)=[n=1]\)。三个基本例子如下，其中 \(\chi\) 是非主的 [[dirichlet-character|Dirichlet 特征]]，\(\Lambda\) 是 [[von-mangoldt-function]]：

| 系数 | 级数 | \(\sigma_c\) | \(\sigma_a\) |
|---|---|---|---|
| \(a_n=1\) | \(\zeta(s)\) | 1 | 1 |
| \(a_n=\chi(n)\) | \(L(s,\chi)\) | 0 | 1 |
| \(a_n=\Lambda(n)\) | \(-\zeta'(s)/\zeta(s)\) | 1 | 1 |

第二行中，部分和 \(\sum_{n\le x}\chi(n)\) 有界，分部求和给出 \(\sigma>0\) 时的收敛，而 \(\sum_n|\chi(n)|n^{-\sigma}\) 在 \(\sigma\le1\) 时发散。第三行来自 [[euler-product]] 的对数导数。

### 从函数回到系数

对 \(c>\max(0,\sigma_a)\) 与不是整数的 \(x>0\)，[[perron-formula]] 给出
\[
\sum_{n\le x}a_n=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D(s)\,\frac{x^s}{s}\,ds ,
\]
积分只是条件收敛（按对称的截断取极限）。若改用核 \(1/(s(s-1))\)，并取 \(c>\max(1,\sigma_a)\)，则
\[
\sum_{n\le x}a_n\Bigl(\frac xn-1\Bigr)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D(s)\,\frac{x^s}{s(s-1)}\,ds ,
\]
这时积分绝对收敛，左边是带“斜坡”权重 \((x/n-1)_+\) 的和。

## 直观理解

Dirichlet 级数对乘法的作用，相当于幂级数对加法的作用：幂级数相乘时系数作加法卷积 \(\sum_{i+j=n}\)，Dirichlet 级数相乘时系数作乘法卷积 \(\sum_{dm=n}\)。积性函数的级数因此分解为对素数的乘积，算术基本定理变成函数恒等式。

令 \(u=\log n\)，则 \(n^{-s}=e^{-su}\)。记 \(A(u)=\sum_{\log n\le u}a_n\)，它是在 \(u=\log n\) 处跳跃 \(a_n\) 的阶梯函数，于是 \(D(s)=\int_0^\infty e^{-su}\,dA(u)\) 是 \(A\) 的 Laplace–Stieltjes 变换；在 \(\operatorname{Re}s>\max(0,\sigma_c)\) 上，普通的 [[laplace-transform]] \(\int_0^\infty A(u)e^{-su}\,du\) 等于 \(D(s)/s\)。实部 \(\sigma\) 是衰减率，虚部 \(t\) 是频率，所以收敛区域是半平面而不是圆盘。

与幂级数不同，收敛的边界上可以没有任何奇点：\(L(s,\chi)\) 的收敛横坐标是 0，函数却是整函数。系数非负时情况不同：若 \(a_n\ge0\) 且 \(\sigma_c\) 有限，则实点 \(\sigma_c\) 必是奇点，这是 [[landau-nonnegative-coefficients]]。

## 例子

对模 4 的非主特征 \(\chi_4\)（\(\chi_4(n)=1,-1,0\) 分别对应 \(n\equiv1,3\) 与偶数 \(n\)），\(s=\tfrac12\) 处的级数 \(1-\tfrac1{\sqrt3}+\tfrac1{\sqrt5}-\tfrac1{\sqrt7}+\cdots\) 的项交错、递减并趋于 0，所以收敛；而 \(\sum_{n\ \text{odd}}n^{-1/2}\) 发散，所以不绝对收敛。这正是 \(\sigma_c=0<1=\sigma_a\)。在 \(s=1\) 处级数收敛到 \(\pi/4\)。

由 \((1*1)(n)=\sum_{d\mid n}1=d(n)\) 得 \(\zeta(s)^2=\sum_nd(n)n^{-s}\)，\(d(n)\) 是除数个数。取 \(n=12\)：分解 \(12=dm\) 有 \((1,12),(2,6),(3,4),(4,3),(6,2),(12,1)\) 六种，\(d(12)=6\)。同样，\(12\) 的因子 \(1,2,3,4,6,12\) 中只有 \(2,3,4\) 是素数幂，所以
\[
\sum_{d\mid12}\Lambda(d)=\log2+\log3+\log2=\log12 .
\]
一般地 \(\Lambda*1=\log\)，写成级数就是 \(\zeta(s)\cdot\bigl(-\zeta'(s)/\zeta(s)\bigr)=-\zeta'(s)=\sum_n\log n\,n^{-s}\)。

斜坡权重的 Mellin 变换可以直接算出。对 \(n\ge1\) 与 \(\operatorname{Re}s>1\)，
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}{s}=\frac{n^{-s}}{s(s-1)} .
\]
反过来，对 \(c>1\) 与 \(y>0\) 有 \(\frac1{2\pi i}\int_{(c)}y^s\frac{ds}{s(s-1)}=(y-1)_+\)。当 \(y>1\) 时把积分线左移，被积函数在 \(s=1\) 的留数是 \(y\)，在 \(s=0\) 的留数是 \(-1\)，合计 \(y-1\)；当 \(y<1\) 时右移，\(|y^s|\to0\) 且没有极点，积分为 0。斜坡在 \(y=1\) 处连续，这是它比 Perron 公式中的阶跃函数好的地方。

## 在本问题中的作用

\(\zeta(s)\) 与 \(L(s,\chi)\) 只在 \(\operatorname{Re}s>1\) 上由绝对收敛的 Dirichlet 级数给出。黎曼猜想谈论的零点全在 \(\zeta\) 的级数发散的地方，那里的值由 [[analytic-continuation]] 定义；对非主特征，\(L(s,\chi)\) 的级数在临界带里虽然条件收敛，零点的位置也无法从级数直接看出。级数在这一问题里的主要用处是对数导数：\(-\zeta'/\zeta=\sum_n\Lambda(n)n^{-s}\) 把素数编成系数，把零点变成极点，[[explicit-formula]] 就是由此得到的。

主线的出发点是这样一个级数恒等式。设 \(d\) 是不整除 \(q\) 的奇素数，\(\chi_d\) 是模 \(d\) 的 Legendre 符号；当 \(n\equiv1\pmod q\) 时令 \(\lambda_q(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\)，其余令 \(\lambda_q(n)=0\)。由特征的正交性，\(\lambda_q(n)=\varphi(q)^{-1}\sum_{\psi\bmod q}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)\)，再由 \(-\frac{L'}{L}(s,\chi)=\sum\chi(n)\Lambda(n)n^{-s}\)（[[log-derivative-l]]），当 \(\operatorname{Re}s>1\) 时
\[
\sum_{n\ge1}\lambda_q(n)n^{-s}=\frac{s}{\varphi(q)(s-1)}+G_q(s),
\]
其中 \(G_q\) 是对模 \(q\) 的特征 \(\psi\) 取平均的、扭 \(L(s,\psi\chi_d)\) 与 \(L(s,\psi)\) 的对数导数之差（主特征时 \(L(s,\psi)\) 换成 \((s-1)L(s,\psi)\)），再减去 \(1/\varphi(q)\)（[[one-sided-criterion]]，引理 4）。左边只在 \(\operatorname{Re}s>1\) 上有意义，右边在 \(\mathbb C\) 上亚纯，它的极点记下了这些 \(L\) 函数的零点；单侧判据从素数一侧的界读出这些极点不存在。

## 出处

- Davenport 2000：特征的 \(L\) 级数及其收敛性。
- Montgomery–Vaughan 2007：Dirichlet 级数的收敛横坐标、唯一性、Dirichlet 卷积与 Perron 公式。
- landau-1905：系数非负的 Dirichlet 级数在实的收敛横坐标处有奇点。
- Liu，*The Rhythm of Primes*，定义 4.1 与引理 4.4（第 15–16 页）。
- Lean，commit `72fead10`：`New.LSeries_lambdaKResidueClass_eq_add_logDerivMean`（`New/Reduction/Zeros/PrimeError.lean`）；Mathlib 的 `LSeries`。
