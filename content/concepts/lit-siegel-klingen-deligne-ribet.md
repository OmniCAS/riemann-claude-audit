## 陈述

这一束是全实域部分 \(\zeta\) 函数在负整数处的值：Siegel–Klingen 的有理性与 Deligne–Ribet 的 \(\ell\) 进同余（[[hecke-characters]]、[[bernoulli-numbers]]），以及用它们证明的一条定制陈述。设 \(F\) 全实，\(\varepsilon\) 是与模 \(\mathfrak f\) 互素的理想上、在射线类上取常值的有理值函数，\(L(s,\varepsilon)=\sum_{(\mathfrak a,\mathfrak f)=1}\varepsilon(\mathfrak a)N\mathfrak a^{-s}\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L17 Deligne–Ribet 同余 | 设 \(\ell\) 为素数，\(n\ge1\)，\(\mathfrak f=\ell^n\mathcal O_F\)，\(\varepsilon\) 的值都是 \(\ell\) 整的，\(\mathfrak c\) 与 \(\ell\) 互素，\(k\ge1\)。则 \(L(1-k,\varepsilon)-N\mathfrak c^{\,k}L(1-k,\varepsilon_{\mathfrak c})\in\mathbb Z_{(\ell)}\)，其中 \(\varepsilon_{\mathfrak c}(\mathfrak a)=\varepsilon(\mathfrak c\mathfrak a)\) | 经 L18 | 特殊情形 | {{status:classical}} |
| L18 Siegel–Klingen 与 Deligne–Ribet | Siegel–Klingen：对任意 \(\mathfrak f\neq0\)，\(L(s,\varepsilon)\) 延拓为 \(\mathbb C\setminus\{1\}\) 上的全纯函数，且对 \(k\ge1\)，\(L(1-k,\varepsilon)\in\mathbb Q\)；与 L17 合取 | 经 L19 | 忠实 | {{status:classical}} |
| L19 五部分 CM 陈述 | 五个路线自己的命题的合取：类 \(\zeta\) 值的环面分母界、格范数的传递、扭传递、\(\zeta\) 值理想的分母、一个反射性质 | B4 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L18 的 Siegel–Klingen 部分与原定理一致。L17 只对模为 \(\ell\) 的幂的射线类函数陈述；Deligne–Ribet 的定理对模 \(\mathfrak f\ell^\infty\) 上的任意局部常值函数成立，所以这是特殊情形（\(\mathfrak f=1\)）。

L19 没有对应的已发表定理。它的名字来自它的证明：代码用五条文献定理推出它，即椭圆曲线的复乘主定理（L25）、Hilbert 类域与 \(j\)（L1）、L18、部分 \(\zeta\) 函数的函数方程（L16）与 Hecke–Tate 函数方程（L15）。它的五个合取项是构造主假设表时用到的陈述，本页不展开它们的数学内容；它们由这五条经典定理推出，这一点只在代码的证明中成立，没有书面论证 {{status:code-review}}。

## 例子

取 \(F=\mathbb Q\)，\(\ell=5\)，\(n=1\)，\(\varepsilon\equiv1\)（在与 \(5\) 互素的理想上），\(\mathfrak c=(2)\)。这时 \(L(s,\varepsilon)=(1-5^{-s})\zeta(s)\)，\(\varepsilon_{\mathfrak c}=\varepsilon\)，同余式中的量是
\[
(1-2^k)(1-5^{k-1})\zeta(1-k),\qquad \zeta(1-k)=-\frac{B_k}k .
\]
\(k=2\)：\(\zeta(-1)=-\tfrac1{12}\)，量为 \((-3)(-4)(-\tfrac1{12})=-1\)。\(k=4\)：\(\zeta(-3)=\tfrac1{120}\)，量为 \((-15)(-124)/120=\tfrac{31}2\)，是 \(5\) 进单位。若去掉因子 \(1-2^k\)，\(k=4\) 时得到 \(-\tfrac{124}{120}=-\tfrac{31}{30}\)，不是 \(5\) 进整数：正是 \(\mathfrak c\) 的这个因子消去了分母中的 \(5\)。

## 在本问题中的作用

L19 是非内窥束 B4 的字段，与 Hecke–Tate 函数方程 L15 一起，被主假设表定号一侧的构造读取：测试向量的组装、Fourier 系数的拟合与求值网格都用到这两项（[[master-hypothesis-list]]）。L17 与 L18 只用来证明 L19，不直接进入任何束。三条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。Bernoulli 数的 \(\ell\) 进性质在路线的 Galois 侧另有用处（[[bernoulli-numbers]]）。

## 出处

- Siegel 1969、Klingen 1962（部分 \(\zeta\) 值的有理性）；Deligne–Ribet 1980（\(\ell\) 进同余与 \(p\) 进 \(L\) 函数）；Cassou-Noguès 1979；Washington 1997（\(\mathbb Q\) 上的 Kummer 同余与例子中的 Bernoulli 数）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L17 `deligne_ribet_of_literature`；`GlobalTheory.Published.DeligneRibet`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/SiegelKlingenDeligneRibet.lean`，模为 `powMod F l n`）。
  - L18 `siegel_klingen_deligne_ribet_of_literature`，由 `PositivityTheory.Prw.siegelKlingen_holds` 与 L17 合成；`GlobalTheory.Published.SiegelKlingenDeligneRibet := SiegelKlingen ∧ DeligneRibet`（同一文件）。
  - L19 `join_out_of_literature`，证明 `GlobalTheory.JoinFun.joinOut_of_five`（L25、L1、L18、L16、L15）；`GlobalTheory.Mem.LiteralAutomorphy.JoinOut`（`…/Definitions/Divisors/HypothesisBundleConversions.lean`）。B4 中它与 L15 由 `UpperTheory.Lit.nonempty_hyps_definite_side_of_closed_bound` 读取（`C.join`、`C.fe`）。
