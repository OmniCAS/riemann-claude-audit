## 陈述

这一束是 Hermite 型的局部–整体理论，三条都是经典定理（[[hermitian-forms-local-global]]）。设 \(E/F\) 是数域或局部域的二次扩张，\(\bar{\ }\) 是非平凡的自同构，\(G,G'\in M_r(E)\) 是非退化的 Hermite 矩阵（\(\bar G^{\mathsf T}=G\)）。称 \(G\simeq G'\)，如果存在可逆的 \(P\) 使 \(G'=P^{\mathsf T}G\bar P\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L6 Hermite 型的 Hasse 原理 | \(E/F\) 为数域的二次扩张。若在 \(F\) 的每个有限位与无穷位上 \(G\simeq G'\)，则在 \(E\) 上 \(G\simeq G'\) | B8 | 忠实 | {{status:classical}} |
| L7 局部–整体分类 | (a) \(K\) 为特征不是 \(2\) 的非阿基米德局部域，\(L/K\) 为二次域扩张：\(G\simeq G'\) 当且仅当 \(\det G/\det G'\in N_{L/K}(L^\times)\)。(b) \(E\) 为 CM 域，\(E^+\) 为其全实子域：若在 \(E^+\) 的每个有限位上局部等价，在每个复嵌入 \(\tau\) 下 \(\tau(G)\) 与 \(\tau(G')\) 在 \(\mathbb C\) 上 Hermite 等价，则整体等价 | B8 | 特殊情形（(b) 只对 CM 域） | {{status:classical}} |
| L9 Landherr 定理 | \(E\) 为 CM 域。若在每个复嵌入下 \(G\) 与 \(G'\) 的符号差相同，且 \(\det G'=z\bar z\det G\)（\(z\in E\)），则存在 \(\gamma\in\mathrm{GL}_r(E)\) 使 \(G\) 经 \(\gamma\) 变为 \(G'\) | B9 | 特殊情形（CM 域） | {{status:classical}} |

### 与原陈述的差别

L6 就是 Hermite 型的 Hasse 原理，对数域的任意二次扩张陈述。L7 (a) 是局部 Hermite 型的分类在域扩张情形的形式：秩相同时，判别式模范数是完全不变量。L7 (b) 与 L6 是同一个 Hasse 原理，但只对 CM 域陈述，无穷位上的条件写成复嵌入下的等价，即符号差相同；Hasse 原理对一切二次扩张成立，所以 L7 是特殊情形。L9 把局部条件换成整体的判别式条件：判别式之比是整体范数、符号差相同，就推出处处局部等价（有限位上用 L7 (a)，无穷位上用符号差），再由 Hasse 原理得到整体等价。这个分类对数域的任意二次扩张成立，L9 只对 CM 域陈述，所以也是特殊情形。

## 例子

取 \(E=\mathbb Q(i)\)，\(F=\mathbb Q\)。

秩 \(1\)：\(\langle1\rangle\) 与 \(\langle3\rangle\) 不等价。一般地 \(\det(P^{\mathsf T}G\bar P)=N(\det P)\det G\)，所以判别式之比是范数是等价的必要条件（L9 给出的是充分性）。若 \(\langle3\rangle\simeq\langle1\rangle\)，就有 \(3=z\bar z\)，\(z\in\mathbb Q(i)\)，即 \(3\) 是两个有理数的平方和，这不可能；局部上也看得出：\(3\) 在 \(\mathbb Q_3(i)/\mathbb Q_3\)（不分歧）中赋值为奇数，不是范数，所以 L7 (a) 在 \(p=3\) 处给出不等价。

秩 \(2\)：\(\langle1,1\rangle\simeq\langle3,3\rangle\)。判别式之比 \(9=3\cdot\bar3\) 是范数，两者的符号差都是 \((2,0)\)，L9 给出等价。显式地，取
\[
P=\begin{pmatrix}1+i&-1\\1&1-i\end{pmatrix},\qquad P^{\mathsf T}\bar P=\begin{pmatrix}3&0\\0&3\end{pmatrix},
\]
因为两列 \((1+i,1)\) 与 \((-1,1-i)\) 的 Hermite 长度都是 \(2+1=3\)，内积是 \((1+i)\cdot(-1)+1\cdot(1+i)=0\)。

## 在本问题中的作用

路线中的 Hermite 空间都在 CM 域上；Hasse 原理与 Landherr 定理把它们的同构类归结为有限位上的判别式与无穷位上的符号差，这是链中定号空间与 Hermite 格的基本工具（[[hermitian-forms-local-global]]、[[genus-and-class]]、[[hermitian-lattices]]）。L6、L7 是 theta 局部输入束 B8 的字段；L9 是算术几何束 B9 的字段，经协体积界进入。三条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Landherr 1936（Hermite 型的分类）；Jacobowitz 1962（局部 Hermite 型）；Scharlau 1985（Hermite 型的局部–整体原理）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L6 `hermitian_hasse_principle_of_literature`；`GlobalTheory.Published.HermitianHassePrinciple`（`src/Development/AbelianVarietyTheory/PublishedTheorems/GlobalTheta/HermitianHassePrincipleHolds.lean`）。
  - L7 `hermitian_local_global_of_literature`；`GlobalTheory.Published.HermitianLocalGlobal`（`…/PublishedTheorems/TwistedTraceFormula/ExistsOrthonormalOfUnimodular.lean`）。
  - L9 `landherr_st_of_literature`，由 `GlobalTheory.QNorm.landherr_and_landherrSt` 的第二部分给出；`GlobalTheory.Published.LandherrSt`（`…/PublishedTheorems/Landherr₂/LandherrStIffLandherr.lean`）。
