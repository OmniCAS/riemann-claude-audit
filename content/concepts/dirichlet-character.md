## 定义

设 \(N\ge1\) 是整数。**模 \(N\) 的 Dirichlet 特征**（Dirichlet character modulo \(N\)）是群同态 \(\chi:(\mathbb Z/N\mathbb Z)^\times\to\mathbb C^\times\)。我们总把它看成整数上的函数：

\[
\chi(n)=\begin{cases}\chi(n\bmod N), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

这样得到的函数以 \(N\) 为周期，\(\chi(1)=1\)，并且对一切整数 \(m,n\) 满足 \(\chi(mn)=\chi(m)\chi(n)\)：两个因子都与 \(N\) 互素时这是同态的性质，否则两边都是 \(0\)。在不互素处取 \(0\) 正是为了让这种完全积性对全部整数成立。反过来，以 \(N\) 为周期、完全积性、并且恰在与 \(N\) 不互素的整数上为零的函数，都来自这样的同态。

由于 \((\mathbb Z/N\mathbb Z)^\times\) 是 \(\varphi(N)\) 阶的有限群，对 \(\gcd(n,N)=1\) 有 \(\chi(n)^{\varphi(N)}=1\)。所以 \(\chi\) 的非零值都是单位根，\(|\chi(n)|\le1\)。作为整数上的函数，这个关系写成 \(\chi^{\varphi(N)}=\mathbf 1_N\)，其中 \(\mathbf 1_N\) 是下面定义的主特征。

模 \(N\) 的特征在逐点乘法下组成一个群。单位元是**主特征**（principal character，也称平凡特征）\(\mathbf 1_N\)：它在与 \(N\) 互素的整数上取 \(1\)，在其余整数上取 \(0\)。\(\chi\) 的逆是复共轭 \(\bar\chi\)，因为 \(\chi\) 在单位上的值的模为 \(1\)。有限交换群的特征群与群本身同构（同构依赖生成元的选取），所以模 \(N\) 恰有 \(\varphi(N)\) 个特征。值全为实数的特征称为**实特征**，它们就是满足 \(\chi^2=\mathbf 1_N\) 的特征，取值在 \(\{0,\pm1\}\) 中；其余的称为复特征。

两个边界情形要单独记住。\(N=1\) 时 \((\mathbb Z/1\mathbb Z)^\times\) 是平凡群，唯一的特征 \(\mathbf 1_1\) 在每个整数上取 \(1\)，包括 \(0\)。\(N=2\) 时唯一的特征是 \(\mathbf 1_2\)，它在偶数上为 \(0\)。

具体写出全部特征要用 \((\mathbb Z/N\mathbb Z)^\times\) 的结构。由中国剩余定理，它是诸 \((\mathbb Z/p^k\mathbb Z)^\times\)（\(p^k\Vert N\)）的直积。对奇素数 \(p\)，\((\mathbb Z/p^k\mathbb Z)^\times\) 是 \(p^{k-1}(p-1)\) 阶循环群；\((\mathbb Z/4\mathbb Z)^\times\) 是 \(2\) 阶群；\(k\ge3\) 时 \((\mathbb Z/2^k\mathbb Z)^\times\cong\mathbb Z/2\times\mathbb Z/2^{k-2}\)，由 \(-1\) 与 \(5\) 生成。一个特征由它在各个生成元上的值决定，生成元的阶为 \(m\) 时这个值可以是任意一个 \(m\) 次单位根。

## 直观理解

特征是 \((\mathbb Z/N\mathbb Z)^\times\) 上的 Fourier 分析的基本函数。[[character-orthogonality|正交关系]]表明，任何只依赖于 \(n\bmod N\)、并在与 \(N\) 不互素处为零的函数都是诸 \(\chi\) 的线性组合；特别地，对 \(\gcd(a,N)=1\)，“\(n\equiv a\pmod N\)”的指示函数是 \(\varphi(N)^{-1}\sum_\chi\bar\chi(a)\chi(n)\)。与加法群上的 Fourier 分析不同，这些基本函数是完全积性的，所以 \(\sum_n\chi(n)n^{-s}\) 有 Euler 乘积。这两点合在一起，就把算术级数中的素数问题变成了一族 [[dirichlet-l-function|L 函数]]的问题。

特征还有一个 Galois 的解释。分圆域 \(\mathbb Q(\zeta_N)\) 的 Galois 群同构于 \((\mathbb Z/N\mathbb Z)^\times\)，素数 \(p\nmid N\) 的 Frobenius 元对应 \(p\bmod N\)（[[cyclotomic-fields]]）。所以模 \(N\) 的 Dirichlet 特征就是这个 Galois 群的一维表示，\(\chi(p)\) 是它在 Frobenius 元上的值；\(\chi\) 的核的固定域是 \(\mathbb Q(\zeta_N)\) 的一个子域，\(\chi\) 记录素数在这个交换域中的分解（[[cyclotomic-fields]]）。

## 例子

模 \(5\)。群 \((\mathbb Z/5\mathbb Z)^\times\) 由 \(2\) 生成：\(2^0=1\)，\(2^1=2\)，\(2^2=4\)，\(2^3\equiv3\)。特征由 \(\chi(2)\in\{1,i,-1,-i\}\) 决定。记 \(\chi_k(2)=i^k\)，则 \(\chi_k(2^m)=i^{km}\)：

| \(n \bmod 5\) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| \(\chi_0=\mathbf 1_5\) | 1 | 1 | 1 | 1 |
| \(\chi_1\) | 1 | \(i\) | \(-i\) | \(-1\) |
| \(\chi_2\) | 1 | \(-1\) | \(-1\) | 1 |
| \(\chi_3=\bar\chi_1\) | 1 | \(-i\) | \(i\) | \(-1\) |

例如 \(\chi_1(3)=\chi_1(2^3)=i^3=-i\)。\(\chi_2\) 是实特征：它在模 \(5\) 的非零平方 \(1,4\) 上取 \(1\)，在非平方 \(2,3\) 上取 \(-1\)，就是 [[legendre-jacobi-symbol|Legendre 符号]] \((n/5)\)。\(\chi_1\) 与 \(\chi_3\) 是复特征，互为共轭，也互为逆。

模 \(8\)。\((\mathbb Z/8\mathbb Z)^\times=\{1,3,5,7\}\) 中每个元素的平方都是 \(1\)，所以这个群是 \(\mathbb Z/2\times\mathbb Z/2\)，不是循环群，四个特征全是实的。对奇数 \(n\) 令 \(\chi_{-4}(n)=(-1)^{(n-1)/2}\)，\(\chi_8(n)=(-1)^{(n^2-1)/8}\)，\(\chi_{-8}=\chi_{-4}\chi_8\)，它们在偶数上都取 \(0\)：

| \(n \bmod 8\) | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| \(\mathbf 1_8\) | 1 | 1 | 1 | 1 |
| \(\chi_{-4}\) | 1 | \(-1\) | 1 | \(-1\) |
| \(\chi_{8}\) | 1 | \(-1\) | \(-1\) | 1 |
| \(\chi_{-8}\) | 1 | 1 | \(-1\) | \(-1\) |

下标是对应二次域 \(\mathbb Q(i)\)、\(\mathbb Q(\sqrt2)\)、\(\mathbb Q(\sqrt{-2})\) 的判别式（[[quadratic-character-field]]）。\(\chi_{-4}\) 的值只依赖于 \(n\bmod4\)，它是模 \(4\) 的特征换成模 \(8\) 来看（[[induced-character]]）。

## 在本问题中的作用

广义黎曼猜想对一切 Dirichlet 特征的\(L\)函数断言非平凡零点在临界线上（[[grh-dirichlet]]）；取\(N=1\)就回到黎曼猜想本身，因为\(L(s,\mathbf 1_1)=\zeta(s)\)。主线声称的陈述是对每个\(N\ge1\)与每个模\(N\)的特征\(\chi\)（本原与否）的半平面形式（[[endgame-reduction]] 中的 (S2)）。它的证明处理模\(q_0=18480N\)的各特征\(\psi\)（其中包括\(\chi\)诱导的特征），以及它们被 Legendre 符号\(\chi_d=(\cdot/d)\)扭过的特征\(\psi\chi_d\)，后者是模\(q_0d\)的特征（[[one-sided-criterion]]）。对模\(q_0\)的全部\(\psi\)求平均，就挑出剩余类\(n\equiv1\pmod{q_0}\)（[[character-orthogonality]]）。

## 常见误区

主特征不是常数 \(1\)。对 \(N>1\)，\(\mathbf 1_N\) 在 \(N\) 的素因子的倍数上为 \(0\)，所以 \(L(s,\mathbf 1_N)\) 与 \(\zeta(s)\) 差几个 Euler 因子。凡是写“\(\chi\neq\mathbf 1\)”的地方，指的都是模 \(N\) 的主特征。

特征带着模数。\(\chi_{-4}\) 作为模 \(4\) 与模 \(8\) 的特征在整数上是同一个函数，因为 \(4\) 与 \(8\) 的素因子相同；但换成模 \(12\) 后，它在 \(3\) 的倍数上变成 \(0\)，成为另一个函数。

## 出处

- Davenport 2000：Dirichlet 特征与 \((\mathbb Z/N\mathbb Z)^\times\) 的结构。
- Ireland–Rosen 1990：\((\mathbb Z/p^k\mathbb Z)^\times\) 的结构与模 \(8\) 的特征。
- Washington 1997：Dirichlet 特征作为分圆域 Galois 群的特征。
- Lean，commit `72fead10`：`Statements.lean` 中的最终陈述对任意 \(N\ge1\) 的 `DirichletCharacter ℂ N` 陈述；`Lib/General/NumberTheory/ImaginaryQuadraticField.lean` 中的 `New.quadTwist` 是扭 \(\psi\chi_d\)。
