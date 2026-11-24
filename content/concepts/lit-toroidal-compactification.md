## 陈述

这一束是 Shimura 簇的环面紧化的四条：Mumford 的好度量与 Chern 形式，Siegel 模簇的整环面紧化，以及酉 PEL 型 Shimura 簇的环面紧化与它的图卡（[[shimura-varieties]]）。环面紧化 \(\bar X\supset X\) 的边界是简单正规交叉除子 \(D\)，泛阿贝尔概形延拓为 \(\bar X\) 上的半阿贝尔概形 \(G\)，Hodge 丛 \(\omega=\det\operatorname{Lie}(G)^\vee\)；**对数 Kodaira–Spencer 同构**把 \(\Omega^1_{\bar X}(\log D)\) 与 Hodge 丛的对称部分等同起来。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L163 好 Chern 形式 | 不变度量是 Mumford 意义下“好”的：Chern 数可由 \(X\) 上的 Chern 形式积分算出，并与旗簇上的推前相容 | B9 | 忠实 | {{status:classical}} |
| L164 Siegel 环面整性 | \(g\ge1\)，奇数 \(n\ge3\)，给定多面体扇：水平 \(n\) 的 Siegel 模簇在 \(\mathbb Z[\zeta_n,1/n]\) 上有光滑射影的环面紧化 \(S\)，相对维数 \(g(g+1)/2\)，泛阿贝尔概形延拓为半阿贝尔概形，处处有图卡；\(\omega^{N}\) 由整体截面生成，且 \(k\) 充分大时 \(\omega^{Nk}(-D)\) 丰富 | 协体积界 | 特殊情形 | {{status:classical}} |
| L165 环面紧化 | CM 域 \(E\)、符号差 \((p,q)\) 的酉 PEL 数据、水平与特征零的系数域：存在光滑的环面紧化，边界是简单正规交叉，并有对数 Kodaira–Spencer 同构 | B9 | 特殊情形 | {{status:classical}} |
| L166 扇的环面图卡 | 同上，对给定的无自交多面体扇：每个边界点有图卡，并且由 Hodge 丛与边界给出的线丛丰富 | 协体积界 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

L164 是 Siegel 模簇的整环面紧化在奇数水平 \(n\ge3\) 的情形；整环面紧化对一切水平 \(n\ge3\) 存在，所以是特殊情形。L165、L166 是酉 PEL 型 Shimura 簇的环面紧化，只在特征零的系数域上陈述；在不整除水平的素数处也有整的环面紧化，所以是特殊情形。L163 是 Mumford 的好度量理论（含比例原理所需的部分），写在代码自己的 Chern 形式与旗簇推前的定义上。

## 例子

\(g=1\)，\(n=3\)：水平 \(3\) 的模曲线 \(X(3)\) 亏格为 \(0\)，有 \(4\) 个尖点，环面紧化就是添上尖点，\(\bar X(3)\cong\mathbb P^1\)。在尖点处泛椭圆曲线退化为 Néron 多边形，单位分支是 \(\mathbb G_m\)，即半阿贝尔概形。对数 Kodaira–Spencer 同构是 \(\omega^{\otimes2}\cong\Omega^1_{\bar X}(\log D)\)，所以 \(2\deg\omega=2g(X)-2+\#D=-2+4=2\)，\(\deg\omega=1\)。于是 \(\deg\omega^{k}(-D)=k-4\)，\(k\ge5\) 时丰富，这正是 L164 中“\(k\) 充分大时 \(\omega^{Nk}(-D)\) 丰富”的一维情形。

## 在本问题中的作用

酉 Shimura 簇上尖形式格的协体积界在环面紧化上用 Arakelov 几何估计 Hodge 丛的算术体积（[[cusp-form-covolume-bound]]、[[arithmetic-hilbert-samuel]]）。L164 与 L166 是协体积界的十五个输入中的两个，直接进入最终蕴含（[[open-literature-statements]]）；L163、L165 是算术几何束 B9 的字段。四条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Mumford 1977（好度量与比例原理）；Ash–Mumford–Rapoport–Tai 1975（环面紧化）；Faltings–Chai 1990（Siegel 模簇的整环面紧化）；Lan 2013（PEL 型 Shimura 簇的环面紧化）；Diamond–Shurman 2005（\(X(3)\) 的亏格与尖点）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；陈述在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L163 `good_chern_weil_of_literature`；`GlobalTheory.Published.GoodChernWeil := GoodChernNumbers ∧ FlagPushForward`（`AutomorphicForms₂/MumfordProportionality.lean`）。
  - L164 `siegel_toroidal_integral_of_literature`；`GlobalTheory.Published.SiegelToroidalIntegral`（`AutomorphicForms₂/SiegelToroidalIntegral.lean`）。
  - L165 `toroidal_compactification_of_literature`；`GlobalTheory.Published.ToroidalCompactification`（`Divisors₂/DenseInterior.lean`）。
  - L166 `toroidal_for_fan_ks_of_literature`；`GlobalTheory.Published.ToroidalForFanKS`（`Divisors₂/ToroidalCompactificationBis.lean`）。
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V7（协体积分支的已发表输入：Faltings–Chai、Lan）。
