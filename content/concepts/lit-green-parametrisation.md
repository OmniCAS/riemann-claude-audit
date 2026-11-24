## 陈述

这一束是有限群与紧群的七条：度为零的 Brauer 诱导、有限一般线性群的尖表示与 mirabolic 子群、Green 对尖表示的参数化及其级数、特征 \(p\) 中最低 alcove 的诱导模，以及 Weyl 的分支律（[[depth-zero-supercuspidals]]、[[weyl-character-branching]]）。记 \(G_d=\mathrm{GL}_d(\mathbb F_q)\)，\(\mathbb F_{q^d}^\times\) 的特征 \(\theta\) 称为**正则的**，如果 \(\theta,\theta^q,\dots,\theta^{q^{d-1}}\) 两两不同。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L99 度为零的 Brauer 诱导 | 有限群 \(G\) 的表示 \(\rho\)：\(\chi_\rho-\dim\rho=\sum_ic_i\bigl(\operatorname{Ind}_{H_i}^G\chi_i-\operatorname{Ind}_{H_i}^G\mathbf 1\bigr)\)，\(c_i\in\mathbb Z\)，\(\chi_i\) 为子群 \(H_i\) 的一维特征 | B1；L85（被丢弃） | 忠实 | {{status:classical}} |
| L100 尖表示与 mirabolic 子群 | \(G_d\) 有尖表示，且尖表示在 mirabolic 子群上的限制同构于由非退化特征诱导的 Gelfand–Graev 表示 | B8 | 忠实 | {{status:classical}} |
| L101 Green 参数化 | 对素数 \(q\)：正则特征的 Frobenius 轨道与 \(G_d\) 的尖表示一一对应（组装中的陈述 (G)） | B7 | 特殊情形（\(q\) 为素数） | {{status:classical}} |
| L102 Green 正则特征 | 对素数 \(q\)：存在 \(\theta\mapsto\tau_\theta\)，正则 \(\theta\) 给出尖特征标，\(\tau_\theta(1)=\prod_{i=1}^{d-1}(q^i-1)\)，在特征多项式不可约、有根 \(z\) 的元素上 \(\tau_\theta=(-1)^{d-1}\sum_{i<d}\theta(z^{q^i})\)；\(\tau_\theta=\tau_{\theta'}\) 当且仅当 \(\theta'=\theta^{q^i}\)；每个尖特征标都是某个 \(\tau_\theta\) | B1、B7 | 特殊情形（\(q\) 为素数） | {{status:classical}} |
| L103 Green 级数 | 对素数 \(q\) 与 \(N\)：存在以 \(\mathbb F_q[X]\) 的多项式为指标、满足 Green 级数关系的一族类函数 | B8、B9 | 特殊情形（\(q\) 为素数） | {{status:classical}} |
| L104 最低 alcove 中的诱导模 | \(k\) 特征 \(p\)，\(\lambda\) 为 \(\mathrm{GL}_N\) 的支配权，满足 \(\lambda_i-\lambda_j+j-i\le p\)（\(i<j\)）：诱导模 \(\nabla(\lambda)\) 非零且单 | B9 | 忠实 | {{status:classical}} |
| L105 Weyl 分支律 | \(N=n+1\)：\(\mathrm{GL}_N(\mathbb C)\) 的不可约表示 \(V_\lambda\) 限制到 \(\mathrm{GL}_n(\mathbb C)\)（以及 \(\mathrm U(n)\)）上是 \(\bigoplus V_\mu\)，\(\mu\) 取遍与 \(\lambda\) 交错的 \(\lambda_1\ge\mu_1\ge\lambda_2\ge\cdots\ge\mu_n\ge\lambda_N\)，各一次 | B8 | 忠实 | {{status:classical}} |

### 与原陈述的差别

Green 的三条只对素数 \(q\)（即素域 \(\mathbb F_p\)）形式化；Green 的参数化及其级数对一切有限域成立，所以是特殊情形。路线只在素域上用到它们：深度零的 \(p\) 进表示的约化是 \(\mathrm{GL}_d(\mathbb F_p)\)，因为路线的好表示只在 \(E_w\cong\mathbb Q_p\) 处出现（[[partial-llc]]）。L99 是 Brauer 诱导定理的度为零的推论；L100 是 Gelfand–Graev 表示的经典性质；L104 是最低 alcove 闭包内诱导模为单的经典结论；L105 是 Weyl 的交错律。

## 例子

Green（L102）在 \(d=2\)：尖表示的维数是 \(q-1\)；正则特征有 \((q^2-1)-(q-1)=q^2-q\) 个，按 \(\theta\sim\theta^q\) 成对，所以 \(G_2\) 有 \((q^2-q)/2\) 个尖表示。\(q=2\) 时 \(G_2=\mathrm{GL}_2(\mathbb F_2)\cong S_3\)，只有一个尖表示，维数 \(1\)：它是符号特征。验证特征标公式：三阶元的特征多项式 \(x^2+x+1\) 不可约，根 \(z\in\mathbb F_4\) 是三次本原单位根；\(\theta\) 是 \(\mathbb F_4^\times\) 的三阶特征，\(\tau_\theta=-(\theta(z)+\theta(z^2))=-(\omega+\omega^2)=1\)，正是三轮换的符号。

Weyl 分支律（L105）在 \(\lambda=(2,1,0)\)：交错的 \(\mu\) 是 \((2,1),(2,0),(1,1),(1,0)\)，维数 \(2+3+1+2=8=\dim V_{(2,1,0)}\)（\(\mathrm{GL}_3\) 的伴随表示）。

## 在本问题中的作用

Green 的参数化是路线组装中的陈述 (G)：最终蕴含的消费引理正是从酉群假设束 \(P\) 中的 L102 得到 (G)（[[statement-g-green]]、[[open-literature-statements]]）。它也给出 \((\mathrm{LLC}^{-})\) 的深度零型律（[[partial-llc]]）。L99、L102 在局部表示论束 B1 中，L101、L102 在酉群假设束 B7 中，L100、L103、L105 在 theta 局部输入束 B8 中，L103、L104 在算术几何束 B9 中。七条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Brauer 1947；Serre 1977（Brauer 定理及其推论）；Gelfand–Graev 1962；Green 1955（有限一般线性群的特征标）；Jantzen 2003（代数群的表示，最低 alcove）；Weyl 1939（分支律）；Fulton–Harris 1991（分支律的例子）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L99 `brauer_degree_zero_of_literature`；`GlobalTheory.Published.BrauerDegreeZero`（`GaloisCohomology₂/BrauerDegreeZero.lean`）。
  - L100 `cuspidal_mirabolic_of_literature`；`GlobalTheory.Published.CuspidalMirabolic := CuspidalExists ∧ CuspidalRestrictsToInduced`（`PublishedFoundations/BlockTriangularOfSubOne.lean`）。
  - L101 `green_cuspidal_of_literature`；`GlobalTheory.Published.GreenCuspidal := GlobalTheory.GLq.Green`（`GaloisCohomology₂/GreenCuspidalIff.lean`）。
  - L102 `green_regular_characters_of_literature`；`GlobalTheory.Published.GreenRegularCharacters`（`GaloisCohomology₂/GreenRegularCharacters.lean`）；消费引理中 `GlobalTheory.GreenBridge.green_of_regular P.greenRegularCharacters`。
  - L103 `green_series_st_of_literature`，由 Green 参数化推出；`GlobalTheory.Published.GreenSeriesSt`（`PublishedFoundations/GreenSeriesSt.lean`）。
  - L104 `induced_simple_lowest_alcove_of_literature`；`GlobalTheory.Published.InducedSimpleLowestAlcove`（`GlobalTheta/WeylDualWeylLatticesAgreeOfLowestAlcove.lean`）。
  - L105 `weyl_branching_of_literature`；`GlobalTheory.Published.WeylBranching`（`PublishedFoundations/FiniteIntertwining.lean`）。
