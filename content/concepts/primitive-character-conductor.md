## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，\(d\mid N\)。若存在模 \(d\) 的特征 \(\chi'\)，使 \(\chi(n)=\chi'(n)\) 对一切与 \(N\) 互素的 \(n\) 成立，就说 \(\chi\) **经过模 \(d\)**（factors through \(d\)），也说 \(\chi\) 由 \(\chi'\) [[induced-character|诱导]]。约化映射 \((\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/d\mathbb Z)^\times\) 是满射，所以这样的 \(\chi'\) 若存在就唯一，并且 \(\chi\) 经过模 \(d\) 当且仅当这个映射的核含于 \(\ker\chi\)，即
\[
\chi(n)=1\quad\text{对一切满足 } n\equiv1\pmod d,\ \gcd(n,N)=1 \text{ 的 } n .
\]
使 \(\chi\) 经过模 \(d\) 的最小的 \(d\) 称为 \(\chi\) 的**导子**（conductor），记作 \(f(\chi)\)。换句话说，导子是 \(\chi\) 能够经过其单位群分解的最小模数。若 \(f(\chi)=N\)，称 \(\chi\) 为**本原特征**（primitive character）。

导子有下面几条基本性质。

第一，使 \(\chi\) 经过模 \(d\) 的那些 \(d\) 在取最大公因数下封闭：由中国剩余定理，\((\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/\gcd(d_1,d_2)\mathbb Z)^\times\) 的核由到模 \(d_1\) 与到模 \(d_2\) 的两个约化映射的核生成。所以 \(f(\chi)\) 整除每一个这样的 \(d\)。

第二，存在唯一的模 \(f(\chi)\) 的特征 \(\chi^*\) 诱导 \(\chi\)，并且 \(\chi^*\) 是本原的：若 \(\chi^*\) 经过更小的模数，\(\chi\) 也会经过它。称 \(\chi^*\) 为诱导 \(\chi\) 的本原特征。

第三，\(f(\chi)=1\) 当且仅当 \(\chi=\mathbf 1_N\)。所以模 \(1\) 的特征 \(\mathbf 1_1\) 是唯一的主本原特征，每个主特征 \(\mathbf 1_N\) 都由它诱导，而非主特征诱导自非主的本原特征。

第四，\(\chi\) 与 \(\bar\chi\) 经过同样的模数，所以 \(f(\bar\chi)=f(\chi)\)，本原特征的共轭仍是本原的；同理 \(f(\chi^j)\mid f(\chi)\)。

第五，由中国剩余定理，\(\chi=\prod_{p^k\Vert N}\chi_p\)，其中 \(\chi_p\) 是模 \(p^k\) 的特征，并且 \(f(\chi)=\prod_pf(\chi_p)\)。所以 \(\chi\) 本原当且仅当每个 \(\chi_p\) 本原；导子互素的两个本原特征之积是本原的，导子是两者之积。

第六，每个模 \(N\) 的特征恰由一个模 \(d\mid N\) 的本原特征诱导，所以 \(\varphi(N)=\sum_{d\mid N}P(d)\)，其中 \(P(d)\) 是模 \(d\) 的本原特征个数。由 Möbius 反演，
\[
P(N)=\sum_{d\mid N}\mu(N/d)\,\varphi(d).
\]
它是积性函数：\(P(p)=p-2\)，\(k\ge2\) 时 \(P(p^k)=p^{k-2}(p-1)^2\)。特别地 \(P(2)=0\)，所以 \(N\equiv2\pmod4\) 时没有本原特征。

## 直观理解

导子是特征真正的模数。\(N\) 中不整除导子的素因子不带任何信息，它们只让 \(\chi\) 在自己的倍数上多取几个零值。在 Galois 一侧，导子的素因子恰是 \(\chi\) 对应的交换域中分歧的素数（[[cyclotomic-fields]]）。

在 \(L\) 函数一侧，标准形式的[[functional-equation-dirichlet|函数方程]]对本原特征陈述，其中的 \(N\) 是导子。非本原特征的 \(L\) 函数与本原的只差有限个 Euler 因子，这些因子只在虚轴上为零，所以临界带内的零点、它们的重数，以及零点关于临界线的对称，都原样继承下来（[[l-function-imprimitive-factors]]）。

## 例子

模 \(8\)。四个特征（见 [[dirichlet-character]] 的表）的导子是 \(1,4,8,8\)。\(\chi_{-4}\) 在 \(n\equiv1\pmod4\) 的单位 \(1,5\) 上取 \(1\)，所以经过模 \(4\)；它不经过模 \(2\)，因为 \(3\equiv1\pmod2\) 而 \(\chi_{-4}(3)=-1\)。\(\chi_8(5)=-1\) 而 \(5\equiv1\pmod4\)，所以 \(\chi_8\) 不经过模 \(4\)，导子为 \(8\)。本原特征有 \(2\) 个，与 \(P(8)=2^{1}\cdot1^2=2\) 一致。

模 \(12\)。\((\mathbb Z/12\mathbb Z)^\times=\{1,5,7,11\}\)，四个特征的值如下：

| 特征 | 1 | 5 | 7 | 11 | 导子 |
|---|---|---|---|---|---|
| \(\mathbf 1_{12}\) | 1 | 1 | 1 | 1 | 1 |
| 由 \(\chi_{-3}\) 诱导 | 1 | \(-1\) | 1 | \(-1\) | 3 |
| 由 \(\chi_{-4}\) 诱导 | 1 | 1 | \(-1\) | \(-1\) | 4 |
| 二者之积 | 1 | \(-1\) | \(-1\) | 1 | 12 |

公式给出 \(P(12)=\varphi(12)-\varphi(6)-\varphi(4)+\varphi(2)=4-2-2+1=1\) 个本原特征，就是最后一行：导子 \(3\) 与 \(4\) 互素，乘积的导子是 \(12\)。它在 \(11\equiv-1\) 处取 \(1\)，是偶的，对应判别式为 \(12\) 的实二次域 \(\mathbb Q(\sqrt3)\)。

模 \(6\)。\(P(6)=\varphi(6)-\varphi(3)-\varphi(2)+\varphi(1)=2-2-1+1=0\)：模 \(6\) 的非主特征由 \(\chi_{-3}\) 诱导，不是本原的。

对 \(N\le30\)，本原特征的个数与公式逐一相符，见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

每个特征都由一个本原特征诱导，主线在三处用到这一点。从 (S2) 推出临界线上的陈述时，\(L(s,\chi)\) 在临界带中的零点是诱导 \(\chi\) 的本原特征 \(\psi\) 的 \(L(s,\psi)\) 的零点；\(\psi\) 的函数方程（只对本原特征陈述）把它反射为 \(L(1-s,\bar\psi)\) 的零点，而由第四条，\(\bar\psi\) 也是本原的（[[endgame-reduction]] 的引理 4 与命题 6）。在[[choice-of-d]]中，命题 4 是对本原特征证明的，扭由第五条成为本原特征：若 \(\psi\) 是模 \(M\) 的本原特征，素数 \(d\nmid M\)，则 \(\psi\chi_d\) 是模 \(Md\) 的本原特征（那里的引理 7）；[[polya-vinogradov|Pólya–Vinogradov 不等式]]也是先对本原特征证明。在[[sizes-of-data]]中，模 \(2^j\)（\(j\ge3\)）的本原特征个数 \(P(2^j)=2^{j-2}\) 与导子–判别式公式一起给出 \(\mathbb Q(\zeta_{2^u})\) 的根判别式 \(2^{u-1}\)。

## 常见误区

本原不等于非主。\(\mathbf 1_1\) 是本原的；对 \(N>1\)，\(\mathbf 1_N\) 不是本原的。凡是陈述中写“主特征在 \(s=1\) 处除外”的地方，这个例外对一切模数的主特征都要保留。

非本原特征与诱导它的本原特征在整数上是不同的函数，只要 \(N\) 有不整除导子的素因子。例如模 \(12\) 的“由 \(\chi_{-3}\) 诱导”的特征在 \(n=4\) 处取 \(0\)，而 \(\chi_{-3}(4)=1\)。

## 出处

- Davenport 2000：本原特征与导子。
- Montgomery–Vaughan 2007：本原特征的个数与导子的性质。
- Lean，commit `72fead10`：`Lib/Analytic/ZeroSymmetry.lean` 中的 `New.exists_isPrimitive_changeLevel_eq`；`Lib/Analytic/QuadraticTwist.lean` 中的 `New.isPrimitive_quadTwist`；`Lib/Analytic/PolyaVinogradov.lean` 中的 `New.norm_sum_le_of_isPrimitive` 与 `New.polya_vinogradov`；Mathlib 的 `DirichletCharacter.conductor_inv`（\(\bar\psi\) 本原）。
