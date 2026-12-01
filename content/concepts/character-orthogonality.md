## 陈述

设 \(N\ge1\)。下面 \(\sum_\chi\) 遍历模 \(N\) 的全部 \(\varphi(N)\) 个 [[dirichlet-character|Dirichlet 特征]]，\(\sum_{a\bmod N}\) 遍历一组完全剩余系。

**正交关系**（orthogonality relations）是下面两个等式。对每个特征 \(\chi\)，
\[
\sum_{a\bmod N}\chi(a)=\begin{cases}\varphi(N), & \chi=\mathbf 1_N,\\ 0, & \chi\neq\mathbf 1_N;\end{cases}
\]
对每个整数 \(a\)，
\[
\sum_{\chi}\chi(a)=\begin{cases}\varphi(N), & a\equiv1\pmod N,\\ 0, & \text{其他}.\end{cases}
\]

把第一式用于 \(\chi\bar\psi\)、第二式用于 \(ab^{-1}\)，得到常用的形式：对特征 \(\chi,\psi\) 与整数 \(a,b\)，
\[
\sum_{a\bmod N}\chi(a)\overline{\psi(a)}=\varphi(N)\,\delta_{\chi\psi},
\qquad
\sum_{\chi}\chi(a)\overline{\chi(b)}=\begin{cases}\varphi(N), & a\equiv b\pmod N\ \text{且}\ \gcd(ab,N)=1,\\ 0, & \text{其他}.\end{cases}
\]
特别地，对 \(\gcd(a,N)=1\)，函数 \(n\mapsto\varphi(N)^{-1}\sum_\chi\bar\chi(a)\chi(n)\) 是同余类 \(n\equiv a\pmod N\) 的指示函数。若 \(\gcd(a,N)>1\)，这个和恒为零，它不挑出任何东西。

## 证明

第一式：若 \(\chi\neq\mathbf 1_N\)，取与 \(N\) 互素的 \(b\) 使 \(\chi(b)\neq1\)。乘以 \(b\) 置换与 \(N\) 互素的剩余类，所以 \(S=\sum_a\chi(a)\) 满足 \(\chi(b)S=S\)，从而 \(S=0\)。\(\chi=\mathbf 1_N\) 时和式数的是与 \(N\) 互素的剩余类个数。

第二式：\(\gcd(a,N)>1\) 时每一项都是 \(0\)；\(a\equiv1\) 时每一项都是 \(1\)。剩下的情形是 \(a\) 为单位且 \(a\not\equiv1\)，这时只需要一个特征 \(\psi\) 使 \(\psi(a)\neq1\)：因为 \(\chi\mapsto\psi\chi\) 置换全部特征，\(T=\sum_\chi\chi(a)\) 满足 \(\psi(a)T=T\)，从而 \(T=0\)。这样的 \(\psi\) 存在，是因为特征能分开有限交换群的元素：把 \((\mathbb Z/N\mathbb Z)^\times\) 写成循环群 \(\langle g_1\rangle\times\dots\times\langle g_r\rangle\) 的直积，\(g_j\) 的阶为 \(m_j\)，写 \(a=\prod g_j^{k_j}\)；因为 \(a\neq1\)，有某个 \(j\) 使 \(m_j\nmid k_j\)。令 \(\psi(g_j)=e^{2\pi i/m_j}\)，并让 \(\psi\) 在其余生成元上取 \(1\)，则 \(\psi(a)=e^{2\pi ik_j/m_j}\neq1\)。

## 直观理解

把特征排成 \(\varphi(N)\times\varphi(N)\) 的特征表，行是特征，列是与 \(N\) 互素的剩余类。两条关系说的是：除以 \(\sqrt{\varphi(N)}\) 之后它是一个酉矩阵，行与行正交，列与列也正交。所以特征是 \((\mathbb Z/N\mathbb Z)^\times\) 上函数空间的一组正交基，对特征作加权平均就是向坐标的投影。

一切“特征平均”的论证都按同一个模式进行：先把要数的东西用正交关系写成特征的线性组合，再对每个特征分别估计。主特征给出主项，其余特征给出误差项，误差项的大小由相应的 \(L\) 函数决定。只对一部分特征平均时，挑出的不是一个剩余类，而是一组剩余类（见[[character-order-subgroup]]）。

## 例子

模 \(5\) 的特征表见 [[dirichlet-character]]，其中 \(\chi_k(2)=i^k\)。第 \(\chi_1\) 行之和是 \(1+i-i-1=0\)；第 \(n=4\) 列之和是 \(1-1+1-1=0\)；第 \(n=1\) 列之和是 \(4=\varphi(5)\)。

挑出 \(n\equiv2\pmod5\)：写 \(n\equiv2^m\)，则 \(\bar\chi_k(2)\chi_k(n)=i^{k(m-1)}\)，
\[
\frac14\sum_{k=0}^{3}i^{k(m-1)}=\begin{cases}1,&m\equiv1\pmod4,\\0,&\text{其他}.\end{cases}
\]
例如 \(n=3=2^3\) 时平均值是 \(\tfrac14(1+i^2+i^4+i^6)=0\)；\(n=7\equiv2\) 时四项都是 \(1\)，平均值是 \(1\)。

模 \(8\)。用 [[dirichlet-character]] 中的四个实特征，\(n\equiv3\pmod8\) 的指示函数是
\[
\tfrac14\bigl(\mathbf 1_8(n)-\chi_{-4}(n)-\chi_8(n)+\chi_{-8}(n)\bigr),
\]
系数是 \(\bar\chi(3)\)。在 \(n=3\) 处它等于 \(\tfrac14(1+1+1+1)=1\)，在 \(n=5\) 处等于 \(\tfrac14(1-1+1-1)=0\)，在偶数 \(n\) 处四项都是 \(0\)。如果把 \(\mathbf 1_8(n)\) 误写成常数 \(1\)，在偶数上就会得到 \(\tfrac14\)。

对模不超过 \(30\) 的全部 \(278\) 个特征，两条正交关系的数值核对见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

设 \(\Lambda\) 是 [[von-mangoldt-function|von Mangoldt 函数]]，\(\psi(x;N,a)=\sum_{n\le x,\ n\equiv a\ (\mathrm{mod}\ N)}\Lambda(n)\)，\(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\)（[[twisted-chebyshev]]）。对 \(\gcd(a,N)=1\)，正交关系给出
\[
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi}\bar\chi(a)\,\psi(x,\chi).
\]
主特征贡献主项 \(x/\varphi(N)\)，其余特征的贡献由 \(L(s,\chi)\) 的零点控制。由此，\(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]）推出算术级数中有无穷多素数（[[dirichlet-theorem-primes-ap]]），广义黎曼猜想推出这些级数中素数计数的平方根误差（[[grh-dirichlet]]）。

主线用正交关系把一个素数和限制到一个剩余类上。[[one-sided-criterion]]的权是 \(n\equiv1\pmod q\) 上的 \(\lambda_q(n)=\Lambda(n)(1-\chi_d(n))\)，其中 \(\chi_d=(\cdot/d)\)；由于 \(\sum_\psi\psi(n)\) 在 \(n\equiv1\) 时为 \(\varphi(q)\)，否则为 \(0\)，
\[
\lambda_q(n)=\frac1{\varphi(q)}\sum_{\psi\bmod q}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)
\]
（那里的引理 4）。所以模 \(q\) 的每个特征以同样的权进入余项的变换，各 \(L(s,\psi)\) 的零点给出的留数都同号。正交关系还用在 [[dirichlet-theta-series]] 中：特征 \(\chi\) 在 \(0\) 处的 Fourier 系数为零。

## 出处

- Davenport 2000：特征的正交关系与 Dirichlet 定理。
- Ireland–Rosen 1990：有限交换群的特征。
- Lean，commit `72fead10`：`New/Reduction/Zeros/PrimeError.lean` 中的 `New.LSeries_lambdaKResidueClass_eq_add_logDerivMean`（\(\lambda_q\) 按特征的展开）。
