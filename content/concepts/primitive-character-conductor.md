## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，\(d\mid N\)。称 \(\chi\) **经过模 \(d\)**（factors through \(d\)），如果存在模 \(d\) 的特征 \(\chi'\) 使 \(\chi(n)=\chi'(n)\) 对一切 \(\gcd(n,N)=1\) 成立，即 \(\chi\) 由 \(\chi'\) [[induced-character|诱导]]。因为约化映射 \((\mathbb Z/N)^\times\to(\mathbb Z/d)^\times\) 是满射，这等价于

\[
\chi(n)=1\quad\text{对一切 } n\equiv1\pmod d,\ \gcd(n,N)=1 ,
\]

并且此时 \(\chi'\) 唯一。\(\chi\) 的**导子**（conductor）\(f(\chi)\) 是使 \(\chi\) 经过模 \(d\) 的最小的 \(d\)。若 \(f(\chi)=N\)，称 \(\chi\) 为**本原特征**（primitive character）。

**基本事实。**

1. 使 \(\chi\) 经过模 \(d\) 的 \(d\) 组成的集合在取最大公因数下封闭（由中国剩余定理，\(n\equiv1\pmod{\gcd(d_1,d_2)}\) 的单位可以写成 \(n\equiv1\pmod{d_1}\) 与 \(n\equiv1\pmod{d_2}\) 的单位之积）。所以 \(f(\chi)\) 整除每一个这样的 \(d\)，特别地 \(f(\chi)\mid N\)。
2. 存在唯一的模 \(f(\chi)\) 的特征 \(\chi^*\) 诱导 \(\chi\)，它是本原的。称 \(\chi^*\) 为诱导 \(\chi\) 的本原特征。
3. \(f(\chi)=1\) 当且仅当 \(\chi=\mathbf 1_N\)；唯一的平凡本原特征是模 1 的特征 \(\mathbf 1_1\)。
4. \(f(\bar\chi)=f(\chi)\)，所以本原特征的共轭仍是本原的；\(f(\chi^j)\mid f(\chi)\)。
5. 若 \(\chi_1,\chi_2\) 本原，导子 \(f_1,f_2\) 互素，则 \(\chi_1\chi_2\)（看成模 \(f_1f_2\) 的特征）本原，导子为 \(f_1f_2\)。
6. 模 \(N\) 的本原特征有 \(\sum_{d\mid N}\mu(N/d)\varphi(d)\) 个。这个数是积性的：素数 \(p\) 处为 \(p-2\)，\(p^k\)（\(k\ge2\)）处为 \(p^{k-2}(p-1)^2\)；特别地 \(N\equiv2\pmod4\) 时没有本原特征。
7. **局部分解。** 由中国剩余定理，\(\chi=\prod_{p^k\Vert N}\chi_p\)，\(\chi_p\) 是模 \(p^k\) 的特征；\(\chi\) 本原当且仅当每个 \(\chi_p\) 本原，并且 \(f(\chi)=\prod_pf(\chi_p)\)。所以导子的素因子恰是使 \(\chi_p\) 非平凡的那些 \(p\)，这与“导子的素因子是分歧素数”一致。

Mathlib 中 `conductor χ` 定义为 `conductorSet χ` 的下确界，`IsPrimitive χ` 定义为 `conductor χ = n`，`primitiveCharacter χ` 是模导子的那个特征，`changeLevel_primitiveCharacter` 说它诱导 \(\chi\)，`conductor_inv` 是第 4 条。

## 直观理解

导子是特征“真正的”模数：\(\chi\) 在与 \(N\) 互素的整数上的最小周期。\(N\) 中不整除导子的素因子只是让 \(\chi\) 在那里多取几个零值，不带任何信息。在交换域一侧，导子的素因子恰是 \(\chi\) 对应的域中分歧的素数（[[abelian-fields-and-characters]]）。\(L\) 函数的好性质（函数方程、零点关于 \(\operatorname{Re}s=\tfrac12\) 的对称）只对本原特征成立，所以真正的数学对象是本原特征。

## 例子

**模 8。** 四个特征（见 [[dirichlet-character]] 的表）的导子是 \(1,4,8,8\)。\(\chi_{-4}\) 在 \(n\equiv1\pmod4\)（即 \(1,5\)）上取 1，经过模 4；它不经过模 2，因为 \(3\equiv1\pmod2\) 而 \(\chi_{-4}(3)=-1\)。\(\chi_8(5)=-1\) 而 \(5\equiv1\pmod4\)，所以 \(\chi_8\) 不经过模 4，导子为 8。本原的有 2 个，公式给出 \(\varphi(8)-\varphi(4)=4-2=2\)。

**模 12。** \((\mathbb Z/12)^\times=\{1,5,7,11\}\)，四个特征在 \(1,5,7,11\) 上的值：

| 特征 | 1 | 5 | 7 | 11 | 导子 |
|---|---|---|---|---|---|
| \(\mathbf 1_{12}\) | 1 | 1 | 1 | 1 | 1 |
| \(\chi_{-3}\) 的提升 | 1 | \(-1\) | 1 | \(-1\) | 3 |
| \(\chi_{-4}\) 的提升 | 1 | 1 | \(-1\) | \(-1\) | 4 |
| 二者之积 | 1 | \(-1\) | \(-1\) | 1 | 12 |

公式给出 \(\varphi(12)-\varphi(6)-\varphi(4)+\varphi(2)=4-2-2+1=1\) 个本原特征，就是最后一行（第 5 条：导子 3 与 4 互素）。它在 \(11\equiv-1\) 处取 1，是偶的，对应实二次域 \(\mathbb Q(\sqrt3)\)（判别式 12）。

**模 6。** \(\varphi(6)-\varphi(3)-\varphi(2)+\varphi(1)=2-2-1+1=0\)：模 6 的非平凡特征是 \(\chi_{-3}\) 的提升，不本原。

对 \(q\le30\)，本原特征的个数与公式逐一相符，见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

- **深部陈述只对本原特征。** (ZF) 断言每个本原 \(\psi\) 在 \(\operatorname{Re}s>\tfrac12\) 上 \(L(s,\psi)\neq0\)（[[zf-statement]]），再经 \(\chi\mapsto\chi^*\) 推到一切特征（[[zf-implies-zf-star]]、[[l-function-imprimitive-factors]]）。开发把本原特征记为结构 `PChar`：模数 \(N\)、模 \(N\) 的特征与它本原的证明（[[primitive-character-pair]]）{{status:code-review}}。
- **末端推导。** 本站认证的 `RHAudit.prim_zero` 把带内零点转到 `χ.primitiveCharacter`，`RHAudit.prim_reflect` 用 `conductor_inv` 得知 \(\psi^{-1}\) 也本原，从而可以对它用函数方程（[[critical-line-primitive]]、[[critical-line-all]]）{{status:certified}}。最终陈述 (S4) 直接以 `χ.IsPrimitive` 为假设（[[final-statement-critical-line-primitive]]）。
- **循环层级。** \(K_\psi\) 由诱导 \(\psi\) 各次幂的本原特征组成；幂的导子可以变小（[[character-order-subgroup]]、[[cyclotomic-level]]）。
- **宿主域的构造。** 主线论文 §9.4 说，宿主域构造中的大小引理归结为几条经典事实，其中包括“诱导给定特征的本原特征唯一”与“导子互素的本原特征之积的导子”（上面的第 2、5 条）；这是主线论文对归档的重构 {{status:unverified}}。改变水平不改变诱导的本原特征，使方盒估计可以在不同水平之间传递（[[level-change]]）{{status:paper}}。

## 常见误区

- **本原不等于非平凡。** \(\mathbf 1_1\) 是本原的；模 \(N>1\) 的 \(\mathbf 1_N\) 不本原。(S2) 中的条件“\(\chi\neq1\) 或 \(s\neq1\)”针对的是一切模数的平凡特征。
- **导子的素因子少于模数的素因子时，两个特征在 \(\mathbb Z\) 上不同。** 例如模 12 的“\(\chi_{-3}\) 的提升”在 \(n=4\) 处取 0，而 \(\chi_{-3}(4)=1\)。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：本原特征与导子。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：本原特征的个数与导子的性质。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`FactorsThrough`、`conductorSet`、`conductor`、`IsPrimitive`、`primitiveCharacter`、`changeLevel_primitiveCharacter`、`primitiveCharacter_isPrimitive`、`eq_one_iff_conductor_eq_one`、`conductor_inv`、`conductor_pow_dvd`、`primitive_mul`）。
- 主线论文（paper-adriazola-route）§9.4（宿主构造所用的经典事实）。
- 归档：`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean`（`PChar`、`PChar.of`）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.prim_zero`、`RHAudit.prim_reflect`）、`lean/comparator/endgame.json`。
