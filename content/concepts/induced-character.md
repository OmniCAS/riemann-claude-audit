## 定义

设 \(M\mid N\)，\(\chi'\) 是模 \(M\) 的 [[dirichlet-character|Dirichlet 特征]]。**由 \(\chi'\) 诱导的模 \(N\) 特征**（也说把 \(\chi'\) 提升到模 \(N\)、改变模数）是复合 \((\mathbb Z/N)^\times\to(\mathbb Z/M)^\times\xrightarrow{\chi'}\mathbb C^\times\)，作为 \(\mathbb Z\) 上的函数：

\[
\chi(n)=\begin{cases}\chi'(n), & \gcd(n,N)=1,\\ 0, & \gcd(n,N)>1.\end{cases}
\]

于是 \(\chi\) 与 \(\chi'\) 只在这样的整数 \(n\) 上不同：\(n\) 与 \(M\) 互素，但被某个整除 \(N\)、不整除 \(M\) 的素数 \(p\) 整除；在那里 \(\chi'(n)\neq0=\chi(n)\)。特别地，若 \(M\) 与 \(N\) 的素因子相同，则 \(\chi=\chi'\) 作为 \(\mathbb Z\) 上的函数。

**性质。**

- 提升是群同态，并且是单射：不同的 \(\chi'\) 提升后仍不同（约化映射是满射）。平凡特征提升为平凡特征，反之，提升后是平凡特征的只有平凡特征：\(\chi'\) 提升为 \(\mathbf 1_N\) 当且仅当 \(\chi'=\mathbf 1_M\)。
- 提升可以复合：\(M\mid M'\mid N\) 时，先提升到 \(M'\) 再到 \(N\) 等于直接提升到 \(N\)。
- 提升不改变[[primitive-character-conductor|导子]]，也不改变诱导它的本原特征；不改变[[character-parity|奇偶性]]。
- 每个模 \(N\) 的特征 \(\chi\) 都是由唯一的本原特征 \(\chi^*\)（模 \(f(\chi)\)）诱导的。
- 不同模数的特征相乘：\(\chi_1\) 模 \(N_1\)、\(\chi_2\) 模 \(N_2\)，先都提升到 \(\operatorname{lcm}(N_1,N_2)\) 再相乘；乘积的本原特征只依赖于 \(\chi_1^*,\chi_2^*\)。

Mathlib 中提升是 `changeLevel (hm : n ∣ m) : DirichletCharacter R n →* DirichletCharacter R m`，相关的有 `changeLevel_eq_one_iff`、`changeLevel_trans`、`conductor_changeLevel`、`primitiveCharacter_changeLevel_apply`；`FactorsThrough χ d` 说 \(\chi\) 是某个模 \(d\) 特征的提升。

## 直观理解

改变模数只是记账：额外的素数 \(p\mid N\)、\(p\nmid M\) 被宣布为“不允许的”，\(\chi\) 在它们的倍数上取 0。全部的数学信息都在本原特征里；同一个本原特征在不同模数下有许多副本，彼此相差有限个 Euler 因子（[[l-function-imprimitive-factors]]）。

## 例子

**模 3 提升到模 15。** \(\chi_{-3}(n)=1,-1,0\) 对应 \(n\equiv1,2,0\pmod3\)。提升到模 15 后，在 \((\mathbb Z/15)^\times=\{1,2,4,7,8,11,13,14\}\) 上的值依次为
\[
1,\ -1,\ 1,\ 1,\ -1,\ -1,\ 1,\ -1,
\]
与 \(\chi_{-3}\) 相同；不同之处只在 5 的倍数：例如 \(\chi_{-3}(5)=\chi_{-3}(2)=-1\)，而提升后的特征在 5 处取 0。

**模 4 提升到模 8。** \(\chi_4\) 提升为模 8 的 \(\chi_{-4}\)（见 [[dirichlet-character]] 的表）。4 与 8 的素因子都只有 2，所以两者在 \(\mathbb Z\) 上是同一个函数，\(L\) 函数也相同。

**平凡特征。** \(\mathbf 1_1\) 提升到模 6 得到 \(\mathbf 1_6\)：\(\mathbf 1_6(n)=1\) 当且仅当 \(\gcd(n,6)=1\)。

**一个幂的提升。** 模 9 的 6 阶本原特征 \(\psi\) 的立方 \(\psi^3\) 是 \(\chi_{-3}\) 提升到模 9（[[character-order-subgroup]]）；3 与 9 的素因子相同，所以 \(\psi^3\) 与 \(\chi_{-3}\) 在 \(\mathbb Z\) 上是同一个函数，但在 Mathlib 中前者是 `DirichletCharacter ℂ 9`，后者是 `DirichletCharacter ℂ 3`。

**不同模数之积。** \(\chi_{-3}\)（模 3）与 \(\chi_{-4}\)（模 4）都提升到模 12 再相乘，得到模 12 唯一的本原特征（见 [[primitive-character-conductor]] 的表）：导子互素时，乘积的导子是导子之积。同理，若素数 \(q\) 不整除本原特征 \(\xi\) 的导子 \(f\)，则扭 \(\xi\cdot(\cdot/q)\) 的导子是 \(fq\)；宿主给出的扭的导子含有 \(q\)、\(d\)，原因就在这里。

## 在本问题中的作用

- **从本原到一切特征。** 若 \(\chi\neq\mathbf 1_N\)，则诱导它的 \(\chi^*\neq\mathbf 1_1\)，因为提升是单射。这一点是必要的：(ZF) 对平凡本原特征只排除 \(s=1\)，而 (S2) 的条件是“\(\chi\neq1\) 或 \(s\neq1\)”，两边的例外必须对得上（[[zf-implies-zf-star]]、[[final-statement-nonvanishing]]）。归档的 `UpperTheory.Top.imprimitive` 完成这一步 {{status:code-review}}；本站认证的 `RHAudit.prim_zero` 用 `changeLevel_primitiveCharacter` 把一切特征的带内零点转到本原特征（[[critical-line-all]]）{{status:certified}}。
- **Mathlib 的 Euler 因子关系**：`LFunction_changeLevel` 对提升 `changeLevel hMN χ` 陈述，假设“\(\chi\neq1\) 或 \(s\neq1\)”，排除平凡特征在极点处的约定值（[[l-function-imprimitive-factors]]）。
- **扭。** 宿主域给出的特征是 \(\xi(a)(a/q)^i(a/d)^j\) 这样的乘积，三个因子的模数不同，都要提升到公共模数 \(N\)（[[twists-zero-free-boxes]]）。归档写成 `χ (a : ZMod ψ.N) * ((jacobiSym (a : ℤ) q : ℤ) : ℂ) ^ (i : ℕ) * ((jacobiSym (a : ℤ) d : ℤ) : ℂ) ^ (j : ℕ)`（`TwistAny.lean`）{{status:code-review}}。改变水平不改变诱导的本原特征（[[level-change]]）{{status:paper}}。
- **循环层级。** \(\psi\) 的幂可能是更小模数特征的提升，所以层级用的是诱导它们的本原特征（[[cyclotomic-level]]）。

## 常见误区

- **“诱导”的方向。** 诱导是从小模数到大模数；每个特征都由唯一的本原特征诱导，但同一个本原特征诱导出无穷多个模数下的特征。
- **提升后可能多出零值，从而多出 Euler 因子之差。** 这只影响 \(\operatorname{Re}s=0\) 上的零点，不影响临界带（[[l-function-imprimitive-factors]]）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：诱导特征与本原特征。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`changeLevel`、`changeLevel_eq_one_iff`、`changeLevel_trans`、`FactorsThrough`、`conductor_changeLevel`、`primitiveCharacter_changeLevel_apply`、`primitive_mul`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_changeLevel`）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/TwistAny.lean`（扭的写法）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.prim_zero`）、`lean/comparator/endgame.json`。
