## 陈述

这一束是酉群 \(\mathrm U(J)\) 的整体表示的两件基本事实：不可约酉表示分解为局部表示的限制张量积，以及特殊酉群的强逼近（[[automorphic-forms-adelic]]、[[genus-and-class]]）。设 \(E/F\) 为 CM 扩张，\(J\in M_n(E)\) 为非退化 Hermite 矩阵，\(G=\mathrm U(J)\)，\(G_v\) 为它在 \(F\) 的位 \(v\) 处的点。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L156 酉推出容许 | 有限位 \(v\)：\(G_v\) 的不可约酉表示对每个紧开子群 \(K\) 有有限维的 \(K\) 不动向量 | 经 L157 | 特殊情形（\(\mathrm U(J)\)） | {{status:classical}} |
| L155 Flath 定理 | \(G(\mathbb A_F)\) 的不可约酉表示 \(\pi\) 分解为局部不可约酉表示 \(\pi_v\) 对一族向量 \(\xi_v\) 的限制张量积 | 经 L157 | 特殊情形（\(\mathrm U(J)\)） | {{status:classical}} |
| L157 归一化的 Flath 分解 | 同 L155，并且几乎所有 \(\pi_v\) 不分歧，\(\xi_v\) 取为不分歧向量 | B5、B7、B8 | 特殊情形（\(\mathrm U(J)\)） | {{status:classical}} |
| L162 强逼近 | \(M\ge2\)，\(S=S_\infty\cup S_f\) 为一组位，若 \(\mathrm{SU}(J)\) 在 \(S\) 上的分量不是紧的，则 \(\mathrm{SU}(J)(F)\cdot\mathrm{SU}(J)(F_S)\) 在 \(\mathrm{SU}(J)(\mathbb A_F)\) 中稠密 | B7、B8、B9 | 特殊情形（\(\mathrm{SU}(J)\)） | {{status:classical}} |

### 与原陈述的差别

L155–L157 是 Flath 定理与“酉推出容许”在 \(\mathrm U(J)\) 上的形式；这两个定理对一般的约化群成立，这里只对路线用到的群陈述，所以是特殊情形。L162 是强逼近定理对单连通群 \(\mathrm{SU}(J)\) 的情形；强逼近对一般的单连通几乎单群成立，所以也是特殊情形，非紧的假设不可省（[[unitary-group-hypotheses]] 的例子）。

## 例子

强逼近对 \(\mathrm U(J)\) 本身不成立，差别在行列式：\(\det\colon\mathrm U(J)\to\mathrm U(1)\) 的像 \(\{z\in E^\times:z\bar z=1\}\) 是一个环面，\(\mathrm U(1)(F)\backslash\mathrm U(1)(\mathbb A_F)/\mathrm U(1)(F_\infty)\widehat K\) 一般不是单点，这正是定号情形一个亏格中可以有多个类的来源。取 \(E=\mathbb Q(i)\)、\(J=1\)（\(M=1\)，\(\mathrm U(1)\)）：\(\mathrm U(1)(\mathbb Q)=\{a+bi:a^2+b^2=1\}\) 由勾股数给出，例如 \(\tfrac35+\tfrac45i\)；它在 \(\mathrm U(1)(\mathbb A_{\mathbb Q,f})\) 中不稠密，因为 \(\mathrm U(1)(\mathbb R)\) 是紧的。\(M\ge2\) 而 \(J\) 不定（例如 \(\mathrm{diag}(1,-1)\)）时，\(\mathrm{SU}(J)(\mathbb R)\cong\mathrm{SU}(1,1)\) 非紧，L162 给出稠密性。

## 在本问题中的作用

Flath 分解把自守表示的问题化为局部问题，是路线中每一处“在每个位上”论证的前提（[[automorphic-forms-adelic]]）；强逼近控制酉群的类数，用于 Hermite 格与协体积的计算（[[genus-and-class]]）。L157 在解析束 B5、酉群假设束 B7 与 theta 局部输入束 B8 中，L162 在 B7、B8 与算术几何束 B9 中；L155、L156 只用来证明 L157。四条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Flath 1979（限制张量积分解）；Bernstein 1974（酉推出容许）；Kneser 1966、Platonov–Rapinchuk 1994（强逼近）；Shimura 1964（酉群的算术）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/` 下：
  - L156 `unitary_irreducible_admissible_of_literature`；`GlobalTheory.Published.UnitaryIrreducibleAdmissible`（`UnitaryIrreducibleAdmissible.lean`）。
  - L155 `flath_tensor_product_of_literature`；`GlobalTheory.Published.FlathTensorProduct`（`FlathTensorProduct.lean`）。
  - L157 `flath_factorisation_of_literature`，由 L155、L156 推出；`Published.FlathFactorisation`（`ExistsFactorisationCuspidal.lean`）。
  - L162 `strong_approx_su_of_literature`；`GlobalTheory.Published.StrongApproxSU`（`NotIsCompactUnivFv.lean`）。
