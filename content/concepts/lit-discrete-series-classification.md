## 陈述

设 \(n=p+q\)，\(\varepsilon\in\{\pm\}^n\) 是符号差，\(\mathrm U_\varepsilon=\{g:g^{*}J_\varepsilon g=J_\varepsilon\}\)，\(K=\mathrm U(p)\times\mathrm U(q)\)（[[discrete-series]]、[[unitary-groups-upq]]）。**Harish-Chandra 参数**是严格递减的 \(\lambda\in\mathbb R^n\)，各分量属于 \(\mathbb Z+\tfrac{n-1}2\)；\(\rho_n,\rho_c\) 是非紧与紧正根的半和。

**定理**（Harish-Chandra；Schmid；Vogan）。(a) 对每个 \(\varepsilon\) 与参数 \(\lambda\)，有 \(\mathrm U_\varepsilon\) 的离散序列表示 \(\pi_{\varepsilon,\lambda}\)，无穷小特征为 \(\lambda\)；\(\mathrm U(p,q)\) 的每个离散序列都酉等价于其中之一（\(\varepsilon\) 跑遍有 \(p\) 个正号的符号差，各 \(\mathrm U_\varepsilon\) 经置换与 \(\mathrm U(p,q)\) 共轭）。(b) \(\pi_{\varepsilon,\lambda}\) 含最高权为 \(\Lambda=\lambda+\rho_n-\rho_c\) 的 \(K\) 型恰一次，其余 \(K\) 型的最高权是 \(\Lambda\) 加上正的非紧根的非负整组合，\(\Lambda\) 决定 \(\pi_{\varepsilon,\lambda}\)；在 \(\pi_{\varepsilon,\lambda}\) 的 \(K\) 型 \(\mu\) 中，\(\Lambda\) 使 Vogan 的范数 \(\|\mu+2\rho_c\|\) 最小。(c) 以紧对偶 \(\mathrm U(n)\) 规范化 Haar 测度，\(\pi_{\varepsilon,\lambda}\) 的形式维数是 \(\prod_{a<b}|\lambda_a-\lambda_b|\big/\prod_{a<b}(b-a)\)。(d) 参数在全纯 Weyl 室中时，离散序列是最低权表示，实现在对称域上的全纯函数上。(e) 与 \(J_\varepsilon\) 等价的两个 Hermite 型给出共轭的群，同一参数的离散序列在共轭下对应。

### 主线所用的形式

主线不构造离散序列表示，而是直接处理它们的系数，并且只对 \(\mathrm U(p,q)\) 与带间隙的参数。(i) Flensted-Jensen 的函数 \(c_\lambda\)，经典上是最低 \(K\) 型的系数，用主子式写出；主线证明它的初步性质、它在各 \(K\) 型上的投影、衰减与平方可积，不假设离散序列存在。(ii) 最低 \(K\) 型与 Casimir 值决定离散序列的系数（Parthasarathy 的定理）；主线只证明沿滤链的紧 Casimir 的增长估计，以及一个用显式的范数界代替解析向量的消没判别，不假设不可约。(iii) (c) 的形式维数公式与紧 Cartan 上的特征，只对间隙至少 \(500n^3+10n^5\) 的参数，由轨道积分与 Weyl 特征的比较得到。(iv) 全纯离散序列最高向量的系数及其再生性质。(v) 可积离散序列的系数是尖形式（Godement）。(vi) 实酉对偶对之间离散序列参数的 theta 对应及联合调和多项式（J.-S. Li、A. Paul）。

## 例子

\(n=2\)，\(\varepsilon=(+,-)\)，\(\mathrm U(1,1)\)。参数 \(\lambda=\bigl(\tfrac{k-1}2,-\tfrac{k-1}2\bigr)\)，\(k\ge2\) 为偶数（使分量属于 \(\mathbb Z+\tfrac12\)），对应（限制到 \(\mathrm{SU}(1,1)\cong\mathrm{SL}_2(\mathbb R)\) 上）权为 \(k\) 的全纯离散序列；这时 \(\rho_c=0\)，\(\rho_n=\bigl(\tfrac12,-\tfrac12\bigr)\)，最低 \(K\) 型 \(\lambda+\rho_n=\bigl(\tfrac k2,-\tfrac k2\bigr)\) 在 \(\mathrm{SO}(2)\) 上的权是 \(k\)。(c) 给出形式维数 \(\lvert\lambda_1-\lambda_2\rvert/(2-1)=k-1\)；经典公式中权 \(k\) 的离散序列对测度 \(dx\,dy/y^2\) 的形式维数是 \(\tfrac{k-1}{4\pi}\)，与 \(k-1\) 只差测度的规范化常数。

## 在本问题中的作用

主线在不定号空间 \(Y_0\)、\(W_j\) 上只用带大间隙参数的离散序列（[[discrete-series]]）。系数 \(c_\lambda\) 给出的幂等元是目标形式的尖核（[[target-forms]]）；形式维数与 Schur 正交关系进入实位处的 Bessel 系统与定理 B 的二阶矩（[[bessel-systems]]、[[proof-of-theorem-b]]）；间隙至少为 \(500n^3+10n^5\) 的幂等元代替伪系数，用在简单迹公式的比较中（[[equal-multiplicities]]）；离散序列的 theta 对应决定单次提升两边的参数（[[descent-pairs]]）；全纯离散序列用于比较算子中 theta 核的估计（[[products-span]]）。

## 出处

- Harish-Chandra 1965、1966（离散序列，形式维数）；Schmid 1975（最低 \(K\) 型与 Blattner 公式）；Vogan 1981（最低 \(K\) 型的范数刻画）；Knapp 1986（\(\mathrm{SL}_2(\mathbb R)\) 的离散序列与形式维数）；Flensted-Jensen 1980（函数 \(c_\lambda\)）；Parthasarathy 2015（由最低 \(K\) 型分类离散序列）；Li 1990、Paul 1999（离散序列的 theta 对应）。
- Lean（提交 `72fead10`）：`Lib/DiscreteSeries/FlenstedJensen/PsiKTypes.lean` 与 `Lib/DiscreteSeries/FlenstedJensen/SquareIntegrability.lean`（\(c_\lambda\)、它的 \(K\) 型与平方可积）；`Lib/DiscreteSeries/Rigidity/HighestVectorsAndFiltration.lean`（最低 \(K\) 型与 Casimir 值决定系数）；`Lib/DiscreteSeries/Character/FormalDegree.lean`（`New.Orbital.formalDegree_eq_weylDimensionPoly`、`New.Orbital.harish_chandra_degree_and_orbital`）；`Lib/DiscreteSeries/Holomorphic/HighestVectorExtension.lean`（全纯离散序列）；`Lib/DiscreteSeries/CuspKernel.lean`（`New.DiscreteSeries.integral_idempotentKernel_mul_eq_zero`）；`Lib/DiscreteSeries/Theta/LocalCorrespondence.lean` 与 `Lib/DiscreteSeries/Theta/BlockRule.lean`（离散序列的 theta 对应）。
- Liu，*The Rhythm of Primes*，附录 B.12，定理 B.24，第 468 页；附录 A，第 451–457 页。
