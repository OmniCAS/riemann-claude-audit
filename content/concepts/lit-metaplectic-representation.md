## 陈述

这一束是 Weil 表示与 Howe 对偶的九条：实与非阿基米德的 Weil（亚辛）表示、Stone–von Neumann 定理、亚辛覆盖在酉群上的分裂、整体 Weil 表示、Howe 对偶，以及一条定制的 theta 有理性陈述（[[weil-representation]]、[[reductive-dual-pairs]]、[[local-theta-correspondence]]）。设 \((W,\langle\,,\rangle)\) 为辛空间，\(H(W)\) 为 Heisenberg 群，\(\psi\) 为非平凡加法特征。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L134 Stone–von Neumann | 非阿基米德、特征不是 \(2\)：中心特征为 \(\psi\) 的 \(H(W)\) 的光滑不可约表示存在，且在同构下唯一 | B8 | 忠实 | {{status:classical}} |
| L127 亚辛表示 | 存在 \(\mathrm{Sp}_{2m}(\mathbb R)\) 的二重覆盖 \(\mathrm{Mp}\) 与 \(L^2(\mathbb R^m)\) 上的酉表示 \(\Omega\)：保持 Schwartz 空间，与 Heisenberg 作用相容，覆盖的非平凡中心元作用为 \(-1\)；Gauss 函数 \(e^{-\pi\lvert x\rvert^2}\) 是极大紧子群的特征向量，特征值 \(c\) 满足 \(c^2\det(\text{全纯部分})=1\) | B8 | 忠实 | {{status:classical}} |
| L131 实亚辛表示 | 同 L127，并且光滑向量上 \(\mathfrak{sp}\) 的作用由二次微分算子给出 | B8 | 忠实 | {{status:classical}} |
| L126 Kudla 分裂 | 非阿基米德、特征零，\(E/F\) 二次，\(Q\) 为 \(\alpha\) 维 Hermite 型，\(\chi\) 为 \(E^\times\) 的特征且 \(\chi|_{F^\times}=\eta_{E/F}^{\alpha}\)：在 \(S(\mathrm{Mat}_{\alpha\times\nu}(E))\) 上存在分裂的 \(\mathrm U(\nu,\nu)\) 的光滑酉表示，与 Heisenberg 作用相容，在 Levi 上 \(\omega(m(a))\varphi(x)=\chi(\det a)\lvert N\det a\rvert^{\alpha/2}\varphi(xa)\) | B8 | 特殊情形 | {{status:classical}} |
| L136 整体 Weil 表示 | CM 扩张 \(E/F\)、Hermite 空间 \(X\)、斜 Hermite 空间 \(W\)、满足 \(\chi_X|_{\mathbb A_F^\times}=\eta^{\dim X}\)、\(\chi_W|_{\mathbb A_F^\times}=\eta^{\dim W}\) 的 Hecke 特征：存在 \(\mathrm U(X)\times\mathrm U(W)\) 的 Weil 表示 | B8 | 忠实 | {{status:classical}} |
| L137 酉对偶对的 Weil 数据 | 对路线的数据中的两个 Hermite 空间与满足同样限制条件的特征，存在相应的 Weil 表示 | B5、B7、B8 | 特殊情形 | {{status:classical}} |
| L124 多项式 Howe 对偶 | \((\mathrm{GL}_n(\mathbb C),\mathrm{GL}_{n'}(\mathbb C))\) 在 \(\mathbb C[M_{n\times n'}]\) 上、\((\mathrm U(n),\mathrm U(n'))\) 在相应空间上的作用满足 Howe 对偶：分解为 \(\bigoplus_\lambda V_\lambda\otimes V'_\lambda\)，\(\lambda\mapsto\lambda'\) 单射 | B8 | 忠实 | {{status:classical}} |
| L125 阿基米德 Howe 对偶 | 在 CM 扩张的无穷位，Fock 模型中“theta 子空间”的严格递增链长度有界，两个真 theta 子空间之和仍是真子空间 | B8 | 定制 | {{status:unverified}} |
| L135 theta 函数的有理不变性 | 用路线的数据（CM 曲线、标准格、Weil 数据）写成：存在整数 \(a,a'\)，满足由符号与无穷型给出的线性关系，以及陈述中列出的不变性条件 | B8 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L134、L127、L131、L136 与经典陈述一致；L127 把 Gauss 函数的特征值写成平方的形式，正好反映二重覆盖的符号。L126 只对 \(W\) 分裂（\(\mathrm U(\nu,\nu)\)）的情形写出 Schrödinger 模型，这种分裂对一切酉对偶对存在，所以是特殊情形；L137 是路线数据上的整体 Weil 表示，也是特殊情形。L124 是经典的不变量理论，即多项式形式的 Howe 对偶。

L125 以 Howe 对偶命名，陈述的是无穷位 Fock 模型中 theta 子空间格的两个性质；Howe 对偶定理断言 theta 对应是双射，并给出它与 \(K\) 型的关系，二者不能直接互推，所以判为定制 {{status:code-review}}。L135 是用路线数据写成的陈述，没有对应的已发表定理 {{status:code-review}}。

## 例子

\(m=1\)，\(\mathrm{Sp}_2(\mathbb R)=\mathrm{SL}_2(\mathbb R)\)。极大紧子群 \(\mathrm{SO}(2)\) 中的旋转 \(k_\theta\) 的全纯部分是 \(e^{i\theta}\)，所以 L127 的条件 \(c^2e^{i\theta}=1\) 给出 \(c=\pm e^{-i\theta/2}\)：Gauss 函数 \(e^{-\pi x^2}\) 是权 \(\tfrac12\) 的向量，符号 \(\pm\) 正是 \(k_\theta\) 在二重覆盖中的两个提升。\(\theta=\pi\) 时 \(k_\pi=-1\)，两个提升给出 \(c=\pm(-i)\)，平方为 \(-1\)，与 \(c^2\cdot(-1)=1\) 一致。

L124 在 \(n=2\)、\(n'=1\) 时：\(\mathbb C[x_1,x_2]\) 的 \(k\) 次齐次部分是 \(\mathrm{Sym}^k\mathbb C^2\otimes(t\mapsto t^k)\)，不同的 \(k\) 给出互不同构的对，这是最简单的 Howe 对偶。

## 在本问题中的作用

Weil 表示是路线中 theta 提升链的发动机：每一步提升都是一对酉对偶对上的 theta 积分，需要整体 Weil 表示与分裂特征（[[weil-representation]]、[[global-theta-lift]]、[[column-chain]]）。九条都在 theta 局部输入束 B8 中，L137 也在解析束 B5 与酉群假设束 B7 中；最终蕴含的消费引理直接读取 B8 中的阿基米德 Howe 对偶 L125。都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Weil 1964（亚辛表示）；Stone 1930、von Neumann 1931；Kudla 1994（酉对偶对上的分裂）；Howe 1989（不变量理论与阿基米德 Howe 对偶）；Shimura 1976（theta 函数的有理性）；Lion–Vergne 1980（Weil 表示的例子）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L134 `stone_von_neumann_of_literature`；`StoneVonNeumann`（`GlobalTheta/PlaneFormNondegenerate.lean`）。
  - L127 `metaplectic_representation_of_literature`；`MetaplecticRepresentation`（`TwistedTraceFormula/MetaplecticRepresentation.lean`）。L131 `real_metaplectic_representation_of_literature`；`GlobalTheory.Published.RealMetaplecticRepresentation`（`TwistedTraceFormula/RealMetaplecticRepresentation.lean`）。
  - L126 `kudla_splitting_split_unitary_of_literature`；`GlobalTheory.Published.KudlaSplittingSplitUnitary`（`TwistedTraceFormula/KudlaSplittingSplitUnitary.lean`）。
  - L136 `weil_representation_exists_of_literature`；`GlobalTheory.Published.WeilRepresentationExists`（`Divisors₂/WeilRepresentationExists.lean`）。L137 `weil_representation_unitary_pair_of_literature`；`GlobalTheory.Published.WeilRepresentationUnitaryPair`（`AutomorphicForms₂/WeilRepresentationUnitaryPair.lean`）。
  - L124 `gl_howe_duality_of_literature`；`GlobalTheory.Published.GLHoweDuality`（`TwistedTraceFormula/IrreducibleDistinctUnitary.lean`）。L125 `howe_duality_real_of_literature`；`GlobalTheory.Published.HoweDualityReal`（`Divisors₂/HoweDualityReal.lean`），由消费引理以 `F.howeDualityReal` 读取。
  - L135 `theta_rational_invariance_of_literature`；`GlobalTheory.Published.ThetaRationalInvariance`（`GlobalTheta/ThetaRationalInvarianceHolds.lean`）。
