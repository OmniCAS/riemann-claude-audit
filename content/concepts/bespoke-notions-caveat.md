## 内容

本部对每条文献定理给出一个初步判定，把代码中的陈述 \(S\) 与名字所指的已发表定理 \(T\) 比较。判定有五种，另有一个独立的标记。

- **忠实**：\(S\) 就是 \(T\)，写法可以不同，但能用经典事实证明二者等价，假设与量词范围相同。
- **特殊情形**：\(S\) 是 \(T\) 限制到一个子类上的结果，例如只对 \(\mathrm U(p,q)\)、只对素数 \(q\)、只对特征零的局部域、只对被 \(\ell^r\) 零化的有限模。即使一般情形可以由这一类经例行的论证得到（例如有限模分解为准素部分），或者路线只用到这一类，判定仍是特殊情形。
- **较弱**：\(S\) 由 \(T\) 推出，但说得更少，例如只断言存在一个满足条件的素位，而 \(T\) 给出这类素位的密度；或者只有亚纯延拓，没有函数方程。
- **定制**：\(S\) 是为路线裁出的陈述，借用了一条经典定理的名字，却不能从 \(T\) 直接读出；或者把几条互不相干的事实合成一条。
- **平凡槽位**：\(S\) 是恒真命题（[[trivial-literature-slots]]）。

个别条目没有给出这五种判定之一，标为**未判定**，页面写明原因，例如代码的陈述比已知的文献更一般，而它所用的概念没有与经典的比较。

**概念未展开**是判定之外的标记，与判定并列写出。陈述所用的核心概念（例如周期环、阿贝尔概形的 de Rham 上同调、成对 \(\varepsilon\) 因子、典范丛）是代码自己的定义，而页面没有把它展开、与经典定义比较时，判定栏加上这个标记；这时判定只在这些定义忠实的前提下成立。代码自己定义概念这件事本身不使判定成为“定制”。

前三种与后两种有本质的区别。若判定是忠实、特殊情形或较弱，那么接受文献中的 \(T\) 的读者，也就接受了 \(S\)，前提是 \(S\) 所用的概念忠实；代码中的证明可以换成一句引文。若判定是定制，就没有这样的保证，必须读代码中的证明。无论哪一种，\(S\) 在代码中都有证明，他人已用独立内核做过机器检查；判定衡量的不是 \(S\) 对不对，而是它的证明能不能换成文献引用，以及路线实际用到了文献的哪一部分。

### 定制概念

Mathlib 没有路线需要的大部分对象，所以许多文献陈述是用代码自己定义的概念写成的：Hecke 特征及其 \(\ell\) 进实现、完全 \(L\) 函数与局部因子、成对 \(\varepsilon\) 因子、Weil–Deligne 表示、de Rham 与晶体表示、周期环与棱镜 \(F\) 晶体、酉群的自守表示与基变换、实群的离散序列与 Harish-Chandra 模、Siegel Eisenstein 级数与 Weil 表示、Shimura 簇及其环面紧化、算术相交理论。一条这样的陈述是否忠实，取决于它用到的定义是否忠实。例如整体 Artin 互反律（L2）断言每个数域 \(E\) 有一个从理想元群到 \(\operatorname{Gal}(\bar E/E)^{\mathrm{ab}}\) 的同态，满足代码对“整体 Artin 映射”的定义；它是否就是经典定理，取决于这个定义是否写出了经典的刻画。

最终陈述只用 Mathlib 的定义，所以这些定制概念不影响最终陈述的含义（[[statement-faithfulness]]）。它们影响的是中间步骤的读法。本部各页在判定时读了陈述本身与它直接用到的定义；凡是没有一直展开到 Mathlib 的定义，页面上都写明。路线自己的两条开放陈述 (LG) 与 \((\mathrm{LLC}^{-})\) 正是用定制概念写成、并刻意弱于文献的陈述，它们的读法见 [[lg-vs-literature]]。

## 例子

五种判定各举一例，都出自本部各章。

- 忠实：L2，整体 Artin 互反律。代码对“整体 Artin 映射” \(\mathrm{art}\colon\mathbb A_E^\times\to\operatorname{Gal}(\bar E/E)^{\mathrm{ab}}\) 的定义要求五件事：\(\mathrm{art}\) 是开的满射；核是 \(E^\times\) 与无穷部分单位连通分支之积的闭包；每个有限位 \(v\) 处的局部单位恰好映满惯性群的像；一致化元映到 Frobenius 的逆，即几何 Frobenius；局部理想元的像在分解群的像中稠密。这正是经典的整体互反律与存在定理，取几何 Frobenius 的规范化（[[global-class-field-theory]]、[[lit-global-artin-reciprocity]]）。
- 特殊情形：Green 对有限一般线性群尖表示的参数化，代码只对素数阶的域 \(\mathbb F_q\)（\(q\) 为素数）形式化（[[lit-green-parametrisation]]）。
- 较弱：L20，Chebotarev 定理的一次素位形式。代码断言：对数域的有限 Galois 扩张 \(L/F\)、\(g\in\operatorname{Gal}(L/F)\) 与有限素位集 \(S\)，存在 \(S\) 之外、在 \(L\) 中不分歧、剩余次数为 \(1\) 的素位 \(v\)，其 Frobenius 为 \(g\)。由 Chebotarev 密度定理，这样的素位的 Dirichlet 密度是 \(\#C(g)/[L:F]\)，\(C(g)\) 是 \(g\) 的共轭类；剩余次数大于 \(1\) 的素位密度为零，所以这样的素位有无穷多。代码只要“存在一个”（[[lit-chebotarev-degree-one]]）。
- 定制：L19，以“五部分 CM 陈述”命名的一条，是五个路线自己的命题的合取：类数 \(\zeta\) 值的赋值界、格范数的传递、扭传递、\(\zeta\) 值理想的分母与一个反射性质。它在代码中由 L25、L1、L18、L16、L15 五条文献定理推出，本身没有对应的已发表定理（[[lit-siegel-klingen-deligne-ribet]]）。
- 平凡槽位：L132，名为 Siegel Eisenstein 级数的单极点，陈述为“真”（[[trivial-literature-slots]]）。

## 在本问题中的作用

这是本部各页“判定”一栏的标准。读者若接受经典文献，判为忠实、特殊情形或较弱的条目就不需要再读代码中的证明；判为定制的条目，是路线依赖代码自身证明、而不只是依赖文献的地方。各判定的条数、定制与未判定条目的清单，以及各页状态一栏怎样由判定得出，见 [[literature-module]] 的判定统计。目前的判定是初步的：本书读了陈述与直接用到的定义，没有把每个定义展开到 Mathlib，也没有读完每条的证明；判定为“较弱”或“特殊情形”的条目，还需要核对路线在使用它们时确实只需要较弱的形式，这一点由代码中的证明保证，但没有写成书面论证。

## 出处

- 判定：忠实、特殊情形、较弱沿用 repo-community-issue39 的分类（faithful、special case、weakened；那张表另有 undetermined 一类，相当于本书的“未判定”），“定制”与“平凡槽位”是本书加的；paper-jaswal-zenodo §6 表 2 用 Full、Special、Weak、Different 四类，与本书的忠实、特殊情形、较弱、定制对应。paper-rubinstein-zeta §III.9 把 Galois 上同调一步的输入分为有已发表对应的、已发表对应覆盖较少的与看来是新的三类。
- alpoge-lean-archive：`GlobalTheory.Published.GlobalArtinReciprocity`（`src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/ExistsUniqueHcharOfFiniteOrder.lean`，`∃ art : Ideles E →* Gab E Ω, IsGlobalArtin art`；`GlobalTheory.HeckeGal.IsGlobalArtin` 的字段 `quot`、`ker`、`ine`、`frob`、`dec`）；`GlobalTheory.Published.ChebotarevDegreeOne`（`…/GaloisCohomology₂/ChebotarevDegreeOneIffCheb.lean`）；`GlobalTheory.Mem.LiteralAutomorphy.JoinOut`（`Definitions/Divisors/HypothesisBundleConversions.lean`，五个合取项 `ToricDenominator`、`Transport`、`TwistedTransport`、`ZetaDenominators`、`Refl`），由 `GlobalTheory.JoinFun.joinOut_of_five` 证明。
- Neukirch 1999（整体类域论、Chebotarev 密度定理）。
