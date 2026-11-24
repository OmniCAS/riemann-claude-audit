## 陈述

这一束是素数分布的三条定性陈述：Chebotarev 定理的两种“存在一个素位”的形式，以及 Linnik 关于算术级数中最小素数的定理（[[global-class-field-theory]]、[[linnik-theorem]]）。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L20 Chebotarev（一次素位） | 设 \(L/F\) 为数域的有限 Galois 扩张，\(g\in\operatorname{Gal}(L/F)\)，\(S\) 为有限素位集。存在 \(v\notin S\)，在 \(L\) 中不分歧，剩余次数（在 \(\mathbb Q\) 上）为 \(1\)，且 \(v\) 之上某个素位的 Frobenius 限制到 \(L\) 上等于 \(g\) | B7 | 较弱 | {{status:classical}} |
| L24 Chebotarev（开子群） | 设 \(U\subset G_F\) 为开正规子群，\(g\in G_F\)，\(A\) 为有限素位集。存在 \(v\notin A\)，剩余次数与分歧指数（在 \(\mathbb Q\) 上）都为 \(1\)，\(v\) 之上某个素位的惯性群含于 \(U\)，Frobenius \(\sigma\) 满足 \(\sigma g^{-1}\in U\) | B7 | 较弱 | {{status:classical}} |
| L23 Linnik 定理 | 存在 \(C,A>0\)，使对一切 \(q\ge1\) 与 \(\gcd(a,q)=1\)，满足 \(p\equiv a\pmod q\) 的最小素数 \(p\le Cq^{A}\) | B8 | 忠实 | {{status:classical}} |

### 与原陈述的差别

Chebotarev 密度定理断言：Frobenius 落在共轭类 \(C\) 中的素位的 Dirichlet 密度（也是自然密度）是 \(\#C/[L:F]\)。L20 与 L24 只断言这样的素位在任意有限集之外存在一个，并且可以取剩余次数为 \(1\)；这由密度定理推出，因为剩余次数大于 \(1\) 的素位密度为零，所以它们是较弱的形式。L24 是 L20 换成 \(G_F\) 的开正规子群 \(U\) 的写法，即 \(L=\bar F^{U}\)，另外要求 \(v\) 在 \(\mathbb Q\) 上不分歧，这只去掉了有限个素位。

代码中另有 Chebotarev 密度定理的完整形式（Dirichlet 密度），在类域论的基础部分证明；它不是文献模块的条目。L23 与 Linnik 的定理一致，常数 \(C\) 与指数 \(A\) 没有给出数值。

## 例子

取 \(F=\mathbb Q\)，\(L=\mathbb Q(\zeta_8)\)，\(\operatorname{Gal}(L/\mathbb Q)\cong(\mathbb Z/8)^\times\)，奇素数 \(p\) 的 Frobenius 是 \(p\bmod8\)。取 \(g=7\)、\(S=\varnothing\)：L20 要求一个 \(p\equiv7\pmod8\)，最小的是 \(7\)；若 \(S=\{7\}\)，下一个是 \(23\)。每个剩余类的密度都是 \(\tfrac14\)，这是密度定理的内容，L20 不说。

L23 在 \(q=8\)、\(a=7\) 时给出最小素数 \(7\le C\cdot8^{A}\)；已知可取 \(A=5\)，这里的 \(p\) 当然远小于界。

## 在本问题中的作用

Chebotarev 定理在路线的 Galois 侧用来选取具有给定 Frobenius 的素位，例如比较两个 Galois 表示的 Frobenius 特征多项式（[[l-adic-galois-representations]]）。L20、L24 只给出“存在一个素位”，它们是酉群假设束 B7 的字段，B7 的消费者需要的也是这种形式。Linnik 定理是 theta 局部输入束 B8 的字段；宿主域与辅助素数一部也用到算术级数中的小素数（[[linnik-theorem]]）。三条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Chebotarev 1926；Neukirch 1999（Chebotarev 密度定理，Dirichlet 密度）；Linnik 1944；Xylouris 2011（Linnik 常数 \(5\)）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L20 `chebotarev_degree_one_of_literature`；`GlobalTheory.Published.ChebotarevDegreeOne`（`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/ChebotarevDegreeOneIffCheb.lean`）。
  - L24 `cheb_of_literature`，证明 `GlobalTheory.Published.cheb_holds`；`GlobalTheory.TwSys.Cheb`（`…/Definitions/NonGaloisDescent/GaloisSideTwistedSelmerAuxiliaryPrimes.lean`）。
  - L23 `linnik_of_literature`；`GlobalTheory.Published.Linnik`（`…/PublishedTheorems/PublishedFoundations/PrimesInProgressionNonempty.lean`）。
- 密度形式：`src/GroundTheory/GlobalFields/TateThesis/Chebotarev.lean`（`hasDirichletDensity_chebotarevSet`）。paper-jaswal-zenodo §6 表 2（Chebotarev：Full，Dirichlet 密度）。
