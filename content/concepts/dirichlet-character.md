## 定义

设 \(N\ge1\)。**模 \(N\) 的 Dirichlet 特征**（Dirichlet character）是群同态 \(\chi:(\mathbb Z/N\mathbb Z)^\times\to\mathbb C^\times\)，按下式延拓为 \(\mathbb Z\) 上的函数：

\[
\chi(n)=\begin{cases}\chi(n\bmod N), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

延拓后的 \(\chi\) 以 \(N\) 为周期，\(\chi(1)=1\)，并且对一切整数 \(m,n\) **完全积性**：\(\chi(mn)=\chi(m)\chi(n)\)（若 \(m\) 或 \(n\) 与 \(N\) 不互素，两边都是 0）。因为 \((\mathbb Z/N\mathbb Z)^\times\) 是阶为 \(\varphi(N)\) 的有限群，\(\chi(n)^{\varphi(N)}=1\)，所以 \(\chi\) 的非零值都是单位根，\(|\chi(n)|\le1\)。

模 \(N\) 的特征在逐点乘法下组成一个群，单位元是**平凡特征**（主特征）\(\mathbf 1_N\)：它在与 \(N\) 互素的整数上取 1，在其余整数上取 0。\(\chi\) 的逆就是复共轭 \(\bar\chi\)。这个群与 \((\mathbb Z/N\mathbb Z)^\times\) 同构（同构不是典范的），所以模 \(N\) 恰有 \(\varphi(N)\) 个特征。值全为实数的特征称为**实特征**，等价于 \(\chi^2=\mathbf 1_N\)，此时值在 \(\{0,\pm1\}\) 中；其余的称为复特征。

两个边界情形：\(N=1\) 时 \((\mathbb Z/1)^\times\) 是平凡群，唯一的特征在**每个**整数上取 1（包括 0，因为 \(\gcd(n,1)=1\)）；\(N=2\) 时唯一的特征是 \(\mathbf 1_2\)。

**怎样写出全部特征。** 由中国剩余定理，\((\mathbb Z/N)^\times\cong\prod_{p^k\Vert N}(\mathbb Z/p^k)^\times\)。奇素数 \(p\) 时 \((\mathbb Z/p^k)^\times\) 是 \(p^{k-1}(p-1)\) 阶循环群；\((\mathbb Z/4)^\times\) 是 2 阶群，\(k\ge3\) 时 \((\mathbb Z/2^k)^\times\cong\mathbb Z/2\times\mathbb Z/2^{k-2}\)，由 \(-1\) 与 \(5\) 生成。一个特征由它在各生成元上的值决定，每个值是该生成元阶数次的单位根，可以任意选取。

## 直观理解

特征是 \((\mathbb Z/N)^\times\) 上函数的 Fourier 基：由[[character-orthogonality|正交关系]]，任何只依赖于 \(n\bmod N\)、并在与 \(N\) 不互素处为零的函数，都是诸 \(\chi\) 的线性组合；特别地，“\(n\equiv a\pmod N\)”的指示函数是 \(\frac1{\varphi(N)}\sum_\chi\bar\chi(a)\chi(n)\)。与加法 Fourier 分析不同，特征是**乘性**的，所以 \(\sum\chi(n)n^{-s}\) 有 Euler 乘积，素数在同余类中的分布由一族 [[dirichlet-l-function|\(L\) 函数]]控制。把 \(\gcd(n,N)>1\) 处定义为 0，是为了让完全积性对一切整数成立。

**Galois 的观点。** 由分圆理论，\(\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\cong(\mathbb Z/N)^\times\)，素数 \(p\nmid N\) 的 Frobenius 元对应 \(p\bmod N\)（[[cyclotomic-fields]]）。所以模 \(N\) 的 Dirichlet 特征就是这个 Galois 群的一维表示，\(\chi(p)\) 是它在 Frobenius 元上的值；\(\chi\) 的核对应 \(\mathbb Q(\zeta_N)\) 的一个子域，\(\chi\) 就是这个交换域的特征（[[abelian-fields-and-characters]]）。后面各部正是从这个角度使用特征的：宿主域的 Galois 群的特征被翻译成具体的 Dirichlet 特征。

## 例子

**模 5。** \((\mathbb Z/5)^\times\) 是由 2 生成的循环群：\(2^0=1,\ 2^1=2,\ 2^2=4,\ 2^3=3\)。特征由 \(\chi(2)\in\{1,i,-1,-i\}\) 决定，记 \(\chi_k(2)=i^k\)，则 \(\chi_k(2^m)=i^{km}\)：

| \(n \bmod 5\) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| \(\chi_0=\mathbf 1_5\) | 1 | 1 | 1 | 1 |
| \(\chi_1\) | 1 | \(i\) | \(-i\) | \(-1\) |
| \(\chi_2\) | 1 | \(-1\) | \(-1\) | 1 |
| \(\chi_3=\bar\chi_1\) | 1 | \(-i\) | \(i\) | \(-1\) |

例如 \(\chi_1(3)=\chi_1(2^3)=i^3=-i\)。\(\chi_2\) 是实特征，就是 [[legendre-jacobi-symbol|Legendre 符号]] \((n/5)\)：模 5 的非零平方是 \(1,4\)。\(\chi_1,\chi_3\) 是复特征，互为共轭也互为逆。

**模 8。** \((\mathbb Z/8)^\times=\{1,3,5,7\}\) 中每个元素的平方都是 1，所以群是 \(\mathbb Z/2\times\mathbb Z/2\)，不是循环群，四个特征全是实的：

| \(n \bmod 8\) | 1 | 3 | 5 | 7 |
|---|---|---|---|---|
| \(\mathbf 1_8\) | 1 | 1 | 1 | 1 |
| \(\chi_{-4}\) | 1 | \(-1\) | 1 | \(-1\) |
| \(\chi_{8}\) | 1 | \(-1\) | \(-1\) | 1 |
| \(\chi_{-8}\) | 1 | 1 | \(-1\) | \(-1\) |

\(\chi_{-4}\) 是模 4 的特征 \(\chi_4\)（见 [[dirichlet-l-function]] 的例子）看成模 8 的特征（[[induced-character|诱导]]），\(\chi_8(n)=(2/n)\)，\(\chi_{-8}=\chi_{-4}\chi_8\)。下标是对应二次域的判别式：\(\mathbb Q(i)\)、\(\mathbb Q(\sqrt2)\)、\(\mathbb Q(\sqrt{-2})\)（[[quadratic-character-field]]）。

## 在本问题中的作用

- **最终陈述。** (S2)–(S4) 对一切 \(N\ge1\) 与一切 `χ : DirichletCharacter ℂ N` 量化（[[final-statement-nonvanishing]]、[[final-statement-critical-line-all]]、[[final-statement-critical-line-primitive]]），其中的特征就是这里的定义：Mathlib 中 `DirichletCharacter ℂ N` 是 `ZMod N` 上的乘法特征，在非单位处取 0 {{status:code-review}}。取 \(N=1\) 得到 \(\zeta\)，于是 (S1) 也是这一族陈述的一员（[[mathlib-riemann-hypothesis]]）。
- **深部论证的对象。** 深部论证只处理本原特征 \(\psi\)（[[zf-statement]]、[[primitive-character-conductor]]），再推到一切特征（[[zf-implies-zf-star]]）。第一部的层级由 \(\psi\) 与它的幂组成（[[character-order-subgroup]]、[[cyclotomic-level]]），每个非平凡特征 \(\chi\) 贡献一个平滑函数 \(G_\chi\)（[[smoothed-chebyshev-functions]]）。
- **后面各部。** 宿主域 \(E\subset\mathbb Q(\zeta_N)\) 的 Galois 群的特征就是核包含某个子群的 Dirichlet 特征（[[abelian-fields-and-characters]]）；主线论文 Proposition 9.5 构造的宿主域，其在 2 幂分圆部分上平凡的特征恰为 \(4o\) 个扭 \(\xi(\cdot/q)^i(\cdot/d)^j\)（[[host-field-existence]]）{{status:paper}}。

## 常见误区

- **平凡特征不是常数 1。** 对 \(N>1\)，\(\mathbf 1_N\) 在 \(N\) 的素因子的倍数上为 0。Mathlib 的 `(1 : DirichletCharacter ℂ N)` 就是 \(\mathbf 1_N\)，所以陈述中的“\(\chi\neq1\)”指 \(\chi\neq\mathbf 1_N\)。
- **特征带着模数。** \(\chi_4\) 作为模 4 与模 8 的特征在 \(\mathbb Z\) 上是同一个函数，但在 Mathlib 中是不同类型的对象，由 `changeLevel` 联系；一般地，换到更大的模数可能在新的素数处多出零值。
- **一个模数可以有多个实特征。** 实特征是阶不超过 2 的特征（平凡特征也算）；模 8 的例子有三个非平凡实特征，它们都不是某个奇素数的 Legendre 符号。
- **模 1 的特征在 0 处取 1。** 它是唯一在 \(n=0\) 处不为零的特征；Mathlib 的 `LFunction_modOne_eq` 说它的 L 函数就是 \(\zeta\)。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：Dirichlet 特征与 \((\mathbb Z/N)^\times\) 的结构。
- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter`、`changeLevel`）；`Mathlib/NumberTheory/LegendreSymbol/ZModChar.lean`（`ZMod.χ₄`、`ZMod.χ₈`、`ZMod.χ₈'`）。
- 主线论文（paper-adriazola-route）§2.1（非平凡特征的 \(G_\chi\)，(2.2)）、Proposition 9.5（宿主域的特征）。
- 本仓库：`lean/Challenge/Final.lean`（四个最终命题的定义）。
