## 定义

设 \(M\mid N\)，\(\chi'\) 是模 \(M\) 的 [[dirichlet-character|Dirichlet 特征]]。复合映射 \((\mathbb Z/N\mathbb Z)^\times\to(\mathbb Z/M\mathbb Z)^\times\xrightarrow{\ \chi'\ }\mathbb C^\times\) 是模 \(N\) 的特征，称为**由 \(\chi'\) 诱导的模 \(N\) 特征**（the character modulo \(N\) induced by \(\chi'\)）；把 \(\chi'\) 换成它，也叫把模数从 \(M\) 提升到 \(N\)。作为整数上的函数，
\[
\chi(n)=\begin{cases}\chi'(n), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

所以 \(\chi\) 与 \(\chi'\) 只在这样的整数 \(n\) 上不同：\(n\) 与 \(M\) 互素，但被某个整除 \(N\)、不整除 \(M\) 的素数整除。在那里 \(\chi'(n)\neq0\)，而 \(\chi(n)=0\)。提升模数时，新加入的素数的倍数不再是单位，从剩余类中被拿掉，特征在它们上的值只能是 \(0\)。特别地，若 \(M\) 与 \(N\) 的素因子相同，则 \(\chi\) 与 \(\chi'\) 是同一个函数。

提升有下面这些性质。它是特征群之间的单同态：约化映射是满射，所以不同的 \(\chi'\) 提升后仍不同；特别地，\(\chi'\) 提升为主特征 \(\mathbf 1_N\) 当且仅当 \(\chi'=\mathbf 1_M\)。提升可以复合：\(M\mid M'\mid N\) 时，先提升到 \(M'\) 再提升到 \(N\)，等于直接提升到 \(N\)。提升不改变[[primitive-character-conductor|导子]]，不改变诱导它的本原特征，也不改变[[character-parity|奇偶性]]。每个模 \(N\) 的特征 \(\chi\) 都由唯一的本原特征 \(\chi^*\)（模 \(f(\chi)\)）诱导。

不同模数的特征相乘时，先把两者都提升到模数的最小公倍数再相乘。乘积诱导自的本原特征只依赖于两个因子的本原特征。若两个本原特征的导子互素，乘积本身就是本原的，导子为两者之积。

## 例子

模 \(3\) 提升到模 \(15\)。\(\chi_{-3}(n)\) 在 \(n\equiv1,2,0\pmod3\) 时分别为 \(1,-1,0\)。提升后，在 \((\mathbb Z/15\mathbb Z)^\times=\{1,2,4,7,8,11,13,14\}\) 上的值依次为
\[
1,\ -1,\ 1,\ 1,\ -1,\ -1,\ 1,\ -1,
\]
与 \(\chi_{-3}\) 相同；不同之处只在 \(5\) 的倍数上。例如 \(\chi_{-3}(5)=\chi_{-3}(2)=-1\)，而提升后的特征在 \(5\) 处取 \(0\)。

模 \(4\) 提升到模 \(8\)。\(4\) 与 \(8\) 的素因子都只有 \(2\)，所以模 \(4\) 的非主特征与它提升到模 \(8\) 得到的 \(\chi_{-4}\) 是同一个函数，两者的 \(L\) 函数也相同。同理，模 \(9\) 的 \(6\) 阶本原特征 \(\psi\) 的立方 \(\psi^3\) 是 \(\chi_{-3}\) 提升到模 \(9\)（[[character-order-subgroup]]），两者在整数上是同一个函数。

主特征。\(\mathbf 1_1\) 提升到模 \(6\) 得到 \(\mathbf 1_6\)：\(\mathbf 1_6(n)=1\) 当且仅当 \(\gcd(n,6)=1\)。

不同模数之积。\(\chi_{-3}\)（模 \(3\)）与 \(\chi_{-4}\)（模 \(4\)）都提升到模 \(12\) 再相乘，得到模 \(12\) 唯一的本原特征（见 [[primitive-character-conductor]] 的表）。同理，设 \(\xi\) 是导子为 \(f\) 的本原特征，\(d\) 是不整除 \(f\) 的奇素数。则 \((\cdot/d)\) 是导子为 \(d\) 的本原特征，乘积 \(\xi\,(\cdot/d)\)（在模 \(fd\) 上）是导子为 \(fd\) 的本原特征。

## 在本问题中的作用

主线在两个方向上改变模数。向上：在[[one-sided-criterion]]的推论 3 中，模 \(N\) 的特征 \(\chi\) 换成它诱导的模 \(q_0=18480N\) 的特征 \(\psi\)；对 \(\rho\ne1\) 有 \(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}(1-\chi(p)p^{-\rho})\)（[[l-function-imprimitive-factors]]），所以 \(L(s,\chi)\) 的零点也是 \(L(s,\psi)\) 的零点，而定理 1 排除了后者。提升是单射，所以 \(\chi\ne\mathbf 1_N\) 当且仅当 \(\psi\ne\mathbf 1_{q_0}\)，两边在极点处的例外相同。向下：过渡到临界线时（[[endgame-reduction]] 的引理 4），以及计数坏素数时（[[choice-of-d]] 定理 2 的证明，模 \(Nd\) 的扭 \(\xi\chi_d\) 由 \(\psi\chi_d\) 诱导，\(\psi\) 是诱导 \(\xi\) 的本原特征），特征都换成诱导它们的本原特征。两个模数的素因子相同时，两个特征是同一个函数，不出现 Euler 因子；[[existence-of-data]]定理 3 的 Lean 证明对模 \(M_0^k\) 的实特征用了这一点，它们由模 \(M_0^2\) 的特征诱导。

## 常见误区

诱导的方向是从小模数到大模数。每个特征都由唯一的本原特征诱导，而同一个本原特征可以诱导出无穷多个模数下的特征。提升后可能多出零值，从而 \(L\) 函数多出 Euler 因子之差；这些因子只在 \(\operatorname{Re}s=0\) 上为零，不影响临界带（[[l-function-imprimitive-factors]]）。

## 出处

- Davenport 2000：诱导特征与本原特征。
- Montgomery–Vaughan 2007：特征之积的导子。
- Lean，commit `72fead10`：Mathlib 的 `DirichletCharacter.changeLevel` 与 `DirichletCharacter.LFunction_changeLevel`，用于 `New/Reduction/OneSidedBound.lean` 的 `New.grh` 与 `Lib/Analytic/QuadraticTwist.lean` 的 `New.zero_density_quadTwist`；`Lib/Analytic/Primes.lean` 中的 `New.exists_regularL_eq_of_sq_eq_one`。
