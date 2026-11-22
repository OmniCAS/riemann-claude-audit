## 陈述

设 \(N\ge1\)，求和 \(\sum_\chi\) 遍历模 \(N\) 的全部 \(\varphi(N)\) 个 [[dirichlet-character|Dirichlet 特征]]，\(\sum_{a\bmod N}\) 遍历一组完全剩余系。

1. **对元素求和。** 对每个特征 \(\chi\)，
\[
\sum_{a\bmod N}\chi(a)=\begin{cases}\varphi(N), & \chi=\mathbf 1_N,\\ 0, & \chi\neq\mathbf 1_N.\end{cases}
\]
2. **对特征求和。** 对每个整数 \(a\)，
\[
\sum_{\chi\bmod N}\chi(a)=\begin{cases}\varphi(N), & a\equiv1\pmod N,\\ 0, & \text{其他}.\end{cases}
\]

两者合起来得到常用的形式：对整数 \(a,b\)，
\[
\sum_{\chi\bmod N}\chi(a)\,\overline{\chi(b)}=\begin{cases}\varphi(N), & a\equiv b\pmod N\ \text{且}\ \gcd(ab,N)=1,\\ 0, & \text{其他};\end{cases}
\qquad
\sum_{a\bmod N}\chi(a)\overline{\psi(a)}=\varphi(N)\,\delta_{\chi\psi}.
\]

**证明。** (1) 若 \(\chi\neq\mathbf 1_N\)，取与 \(N\) 互素的 \(b\) 使 \(\chi(b)\neq1\)；\(a\mapsto ab\) 置换与 \(N\) 互素的剩余类，所以 \(S=\sum_a\chi(a)\) 满足 \(\chi(b)S=S\)，故 \(S=0\)。(2) 同理，只需对 \(a\not\equiv1\)、\(\gcd(a,N)=1\) 找到一个 \(\chi\) 使 \(\chi(a)\neq1\)；这来自有限交换群的结构定理：在循环因子上可以让生成元取任意单位根（Mathlib 用 `HasEnoughRootsOfUnity` 表达这一条件）。\(\gcd(a,N)>1\) 时每一项都是 0。

**挑出同余类。** 对 \(\gcd(a,N)=1\)，
\[
\frac1{\varphi(N)}\sum_{\chi\bmod N}\bar\chi(a)\chi(n)=\begin{cases}1,& n\equiv a\pmod N,\\0,&\text{其他},\end{cases}
\qquad\text{所以}\qquad
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi}\bar\chi(a)\,\psi(x,\chi),
\]
其中 \(\psi(x;N,a)=\sum_{n\le x,\,n\equiv a}\Lambda(n)\)，\(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\)（[[twisted-chebyshev]]）。

## 直观理解

把特征排成 \(\varphi(N)\times\varphi(N)\) 的特征表（行是特征，列是与 \(N\) 互素的剩余类），两条关系说的是：除以 \(\sqrt{\varphi(N)}\) 之后这是一个酉矩阵，行与行正交，列与列正交。所以特征是 \((\mathbb Z/N)^\times\) 上函数空间的一组正交基，“对特征求平均”是投影：对全部特征平均挑出单个剩余类，对一个子群的特征平均挑出这个子群的零化子，即核的交（[[character-order-subgroup]]）。一切“特征平均”论证都从这里开始：先把要数的东西写成特征的线性组合，再对每个特征分别估计，平凡特征给主项，其余的给误差项。

## 例子

**模 5 的特征表**（[[dirichlet-character]] 中的表，\(\chi_k(2)=i^k\)）。第 \(\chi_1\) 行之和 \(1+i-i-1=0\)；第 \(n=4\) 列之和 \(1-1+1-1=0\)；第 \(n=1\) 列之和 \(4=\varphi(5)\)。

**挑出 \(n\equiv2\pmod 5\)。** 写 \(n\equiv2^m\)，则 \(\bar\chi_k(2)\chi_k(n)=i^{k(m-1)}\)，
\[
\frac14\sum_{k=0}^{3}i^{k(m-1)}=\begin{cases}1,&m\equiv1\pmod4,\\0,&\text{其他}.\end{cases}
\]
例如 \(n=3=2^3\)：\(\tfrac14(1+i^2+i^4+i^6)=\tfrac14(1-1+1-1)=0\)；\(n=7\equiv2\)：四项都是 1，平均为 1。

**模 8 检测类别。** 四个实特征 \(\mathbf 1_8,\chi_{-4},\chi_8,\chi_{-8}\) 的表中，\(n\equiv3\pmod8\) 的指示函数是 \(\tfrac14\bigl(1-\chi_{-4}(n)-\chi_8(n)+\chi_{-8}(n)\bigr)\)：在 \(n=3\) 处是 \(\tfrac14(1+1+1+1)=1\)，在 \(n=5\) 处是 \(\tfrac14(1-1+1-1)=0\)。

对模不超过 30 的全部 278 个特征，两条正交关系的数值核对见[计算一栏](#/computations?at=functional-equations)（最大误差 \(4\times10^{-30}\)）。

## 在本问题中的作用

- **第一部的层级。** 对本原特征 \(\psi\) 的幂求和，\(\sum_{\xi\in\langle\psi\rangle}\xi(n)\) 只取 \(0\) 与 \(o\)；这使[[cyclotomic-level|循环层级]]的组合 \(G+\tfrac1{3o+1}\sum_{\xi\neq1}G_\xi\) 的系数可以显式写出（[[character-order-subgroup]]、[[weighted-g-lambda]]）。
- **权重从哪里来。** 权重 \(\tfrac1{3o+1}\) 是宿主域上的平均给出的：顶点集在某个子群的一个陪集中占 \(\tfrac4{3o+1}\)、在其余每个陪集中占 \(\tfrac3{3o+1}\)，这个分布在非平凡特征处的 Fourier 系数是 \(\tfrac4{3o+1}-\tfrac3{3o+1}=\tfrac1{3o+1}\)（[[expected-shares]]）{{status:paper}}。
- **超出量恒等式。** 主线论文 §7.3 用特征的正交性计算宿主域 Galois 群上的系数：某个陪集上的素数得到群阶，其余为零，从而把惰性素数上的和变成诸 \(G_\xi\) 的组合（[[averaged-inequality]]）{{status:paper}}。
- **辅助素数。** 主线论文 Proposition 8.7 用模 8 的四个特征检测候选素数 \(q\) 的同余类，再对 Legendre 符号在素数上求和（[[jacobi-sums-over-primes]]）{{status:paper}}。
- **经典背景。** 由上面挑出同余类的公式，\(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]）推出算术级数中有无穷多素数（[[dirichlet-theorem-primes-ap]]）。

## 常见误区

- **必须对全部特征求和。** 只对一个子群 \(H\) 的特征求和，得到的是 \(|H|\) 乘以“\(n\) 落在 \(H\) 的零化子中”的指示函数，挑出的是一组剩余类而不是一个。例如模 5 只用两个实特征，\(\tfrac12(\chi_0+\chi_2)\) 是平方剩余 \(\{1,4\}\) 的指示函数，分不开 1 与 4。
- **不要漏掉互素条件。** 合并形式中 \(\gcd(ab,N)=1\) 必不可少：\(a\equiv b\) 而 \(\gcd(a,N)>1\) 时左边是 0，不是 \(\varphi(N)\)。
- **系数要有足够的单位根。** 若特征只能取值于一个太小的环，它们不足以分开剩余类；Mathlib 的 `HasEnoughRootsOfUnity` 假设就是为此，取 \(\mathbb C\) 时自动满足。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：特征的正交关系与 Dirichlet 定理。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Orthogonality.lean`（`DirichletCharacter.sum_characters_eq`、`DirichletCharacter.sum_char_inv_mul_char_eq`、`DirichletCharacter.card_eq_totient_of_hasEnoughRootsOfUnity`）；`Mathlib/NumberTheory/MulChar/Basic.lean`（`MulChar.sum_eq_zero_of_ne_one`）。
- 主线论文（paper-adriazola-route）§7.3（超出量恒等式中的正交性）、§7.4（权重 (7.9)）、§8.6 Proposition 8.7（模 8 的四个特征）。
