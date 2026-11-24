## 内容

链的两端做的是不同的事。按这条路线的构造，可除性在链的第一次提升处得到，而记账所比较的格 \(N_u\) 与周期配对 \(B_u\) 是用最后一次提升处的周期定义的。把两端连起来的是一族 seesaw 恒等式。

先说周期。设 \(U(V)\) 是酉群，\(V'\subset V\) 是余维数为 \(1\) 的子空间，\(H\subset U(V)\) 是相应的子群。形式 \(\varphi\) 沿 \(H\) 对形式 \(F\) 的 **Bessel 周期**是 \(\varphi\cdot\overline F\) 在 \([H]\) 上的积分（[[bessel-periods]]）。对全定号的群，\([H]\) 是有限多个格类，积分就是带权 \(1/|\mathrm{Aut}|\) 的有限和，整座塔里没有解析的周期积分。这样的周期在每一对不可约表示上至多相差一个常数，原因是分支律的重数一：

命题（分支律）。对 \(U(n)\subset U(n+1)\)，两个不可约表示之间的缠结算子空间在最高权交错时是一维的，否则为零 {{status:classical}}。

所以“相差一个非零常数而相等”是这里的恒等式的自然形式。

再说 seesaw。若 \(G\subset H\) 与 \(H'\subset G'\) 组成两对对偶对，theta 对应满足 \(\langle\theta(f),g\rangle_{H'}=\langle f,\theta(g)\rangle_G\)：一个提升的周期等于另一个提升的周期（[[seesaw-duality]]）。沿着链反复使用，路线断言：

一个形式 \(\varphi\) 经过链上全部 \(m\) 次提升的像 \(\Theta_m\circ\dots\circ\Theta_1(\varphi)\) 称为它的**列**。

断言（沿链的 seesaw）。列在链顶处的 Bessel 周期可以写成链上逐步的周期的迭代积分，相差一个由局部数据显式给出的非零常数；这个周期与用来扭的 Hecke 特征无关。

与 Hecke 特征无关这一点有用处。在局部类型被扭过的位处，格会失去整性；可以换用不同的特征去扭，而周期不变，于是只有用扭消不掉的那部分分母需要另外控制，那就是下一节的 Tate–Shafarevich 群。

这里有一处要小心。可除性一侧的提升是一对格的 theta 函数在原点处的导数构成的矩阵；定义 \(N_u\) 与 \(B_u\) 的周期一侧用的则是一个公理化给出的 Weil 表示，带有 theta 核、theta 积分与 Bessel 周期，它的存在有形式证明。两侧由“联系链条件”连起来：链的映射按定义就是同一个 theta 函数的导数算子；配对 \(B_u\) 等于与一个 Poincaré 级数的内积的常数倍，这由一个已经证明的 theta 积分恒等式推出。但可除性一侧的核或配对与 Weil 表示的 theta 核的等同没有被证明。把链读成经典的 theta 提升是一种解释，凡用到这种等同的地方都应当读作条件陈述。

## 例子

分支律可以在小的情形里数出来。\(U(3)\) 的最高权为 \((2,1,0)\) 的表示是 \(8\) 维的（伴随表示）。交错条件 \(2\ge\mu_1\ge1\ge\mu_2\ge0\) 给出 \(U(2)\) 的四个最高权 \((2,1)\)、\((2,0)\)、\((1,1)\)、\((1,0)\)，维数分别是 \(\mu_1-\mu_2+1=2,3,1,2\)，和为 \(8\)。限制到 \(U(2)\) 时每个不可约成分恰好出现一次，所以对每个成分，\(U(2)\) 不变的双线性泛函在相差常数的意义下唯一，这就是 Bessel 周期的唯一性的最小例子。

全定号群上的周期是有限和。若 \([H]\) 只有两个格类 \(L_1,L_2\)，自同构群的阶是 \(|\mathrm{Aut}(L_1)|\)、\(|\mathrm{Aut}(L_2)|\)，则周期是 \(\varphi(L_1)\overline{F(L_1)}/|\mathrm{Aut}(L_1)|+\varphi(L_2)\overline{F(L_2)}/|\mathrm{Aut}(L_2)|\)，权重之和 \(\sum_i1/|\mathrm{Aut}(L_i)|\) 就是 Siegel 质量公式中的质量（[[siegel-mass-formula]]）。

## 在本问题中的作用

沿链的 seesaw 恒等式、theta 积分的比例关系与 Bessel 恒等式在[沿链的 seesaw 恒等式](#/book/w-seesaw)一章，Weil 表示与 seesaw 对偶的背景在[Howe 对偶与 seesaw 对偶](#/book/w-bg)，整结构与记录在[整结构与记录](#/book/w-records)。在记账中，配对 \(B_u\) 的整性与它的平均斜率不等式是 (A3)，seesaw 恒等式是 (A3) 与可除性 (A1)、(A2) 能放在同一批格上比较的原因（[[seesaw-along-chain]]、[[bessel-identity]]）。

## 出处

- Kudla 1984（seesaw 对偶对）；Rallis 1984（theta 提升的塔）；Gan–Gross–Prasad 2012（Bessel 周期与重数一）；分支律按 Weyl 的经典结果与 Goodman–Wallach 2009。
- paper-rubinstein-zeta §I.7（“Denominators”：周期与扭的特征无关）、§I.9 的对照表第 12 条。
- paper-adriazola-route §4.7（全定号群上的周期是有限和；记录与 seesaw 恒等式）。
- paper-jaswal-zenodo §4、§4.3、Table 1（theta 积分的比例关系，找不到文献）、Table 3 第 7 条（`comult_unitary`）。
- alpoge-remark，时间线第 7、12 条。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/BranchesAlongOfIrreducible.lean`（`comult_unitary`，分支律）；`src/Development/AbelianVarietyTheory/Statements/HeckeThetaIntegrals/ThetaIntegralsAgree.lean`（`ThetaIntegralsAgree`）。
