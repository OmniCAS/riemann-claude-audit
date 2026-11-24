## 陈述

这一束是深度零表示的四条：深度零性质在尖支集与诱导之间的传递，以及 Moy–Prasad 意义下 Jacquet 模的同构（[[depth-zero-supercuspidals]]）。记 \(K=\mathrm{GL}_n(\mathcal O)\)，\(K_1=1+\varpi M_n(\mathcal O)\) 为第一同余子群；不可约表示 \(\pi\) 称为**深度零**，如果 \(\pi^{K_1}\neq0\)。\(P=MN\) 为标准抛物子群，\(V_N\) 为 Jacquet 模。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L81 深度零诱导 | 若 \(\pi\) 的尖支集中每个表示都是深度零的，则 \(\pi\) 是深度零的 | B1；L85（被丢弃） | 特殊情形（特征零） | {{status:classical}} |
| L90 深度零支集 | 若 \(\pi\) 是深度零的，则它的尖支集中每个表示都是深度零的 | B7 | 忠实 | {{status:classical}} |
| L93 Moy–Prasad 的 Jacquet 同构 | \(\pi\) 容许：投影 \(V\to V_N\) 把 \(V^{K_1(N\cap K)}\) 双射到 \(V_N\) 中相应的不动向量 | B1 | 忠实 | {{status:classical}} |
| L89 深度零 Jacquet 单射性 | 若 \(v\in V^{K_1(N\cap K)}\) 在 \(V_N\) 中的像为零，则 \(v=0\) | B7 | 忠实 | {{status:classical}} |

### 与原陈述的差别

四条合起来是 Moy–Prasad 理论在 \(\mathrm{GL}_n\) 的深度零情形的结论：表示的深度等于其尖支集的深度，以及 Jacquet 引理在 Moy–Prasad 滤过上的形式。L89 是 L93 的单射一半。L81 只对特征零的局部域陈述。

## 例子

\(\mathrm{GL}_2(\mathbb Q_p)\)。不分歧主序列 \(\chi_1\times\chi_2\) 有 Iwahori 不动向量，因而有 \(K_1\) 不动向量，它的尖支集 \(\{\chi_1,\chi_2\}\) 由不分歧特征组成，也是深度零的：L81 与 L90 在这里都成立。反之，若 \(\chi_1\) 在 \(1+p\mathbb Z_p\) 上非平凡（深度至少为 \(1\)），\(\chi_1\times\chi_2\) 就没有 \(K_1\) 不动向量。深度零尖表示是从 \(ZK\) 诱导的、由 \(\mathrm{GL}_2(\mathbb F_p)\) 的尖表示 \(\sigma\)（维数 \(p-1\)）膨胀得到的表示；它的 \(K_1\) 不动向量作为 \(\mathrm{GL}_2(\mathbb F_p)\) 表示包含 \(\sigma\)（[[depth-zero-supercuspidals]]）。

## 在本问题中的作用

深度零表示是路线中 Green 参数化与部分局部 Langlands 相接的地方：\((\mathrm{LLC}^{-})\) 的深度零律把深度零尖表示的惯性类型与 Green 参数联系起来（[[partial-llc]]、[[statement-g-green]]）。L81、L93 是局部表示论束 B1 的字段，L89、L90 是酉群假设束 B7 的字段；L81 还是产生 L85 的引理中被丢弃的假设（[[trivial-literature-slots]]）。四条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Moy–Prasad 1994、1996（Moy–Prasad 滤过、深度、Jacquet 引理）；Bushnell–Kutzko 1993（\(\mathrm{GL}_n\) 的类型）；Bushnell–Henniart 2006（\(\mathrm{GL}_2\) 的深度零尖表示）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L81 `depth_zero_induction_of_literature`，由 L77、L71、L80 等推出；`GlobalTheory.Published.DepthZeroInduction`（`GaloisCohomology₂/DepthZeroInduction.lean`）。
  - L90 `depth_zero_support_of_literature`；`GlobalTheory.Published.DepthZeroSupport`（`GaloisCohomology₂/DepthZeroSupport.lean`）。
  - L93 `moy_prasad_jacquet_iso_of_literature`；`GlobalTheory.Published.MoyPrasadJacquetIso`（`GaloisGeometry₂/MoyPrasadJacquetIsoTrivial.lean`）。
  - L89 `depth_zero_jacquet_injective_of_literature`；`GlobalTheory.Published.DepthZeroJacquetInjective`（`GaloisGeometry₂/DepthZeroJacquetInjective.lean`）。
