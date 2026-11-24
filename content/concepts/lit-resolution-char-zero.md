## 陈述

这一束是奇点解消与代数化的五条：Hironaka 的奇点解消与主化的三种形式、Grothendieck 的形式代数化，以及截面的 GAGA。Hironaka 定理的经典陈述见 [[kawamata-viehweg-vanishing]]。

代码中的**爆破**用泛性质定义：\(\pi\colon X'\to X\) 是沿理想层 \(I\) 的爆破，若 \(I\cdot\mathcal O_{X'}\) 局部由一个非零因子生成（即是有效 Cartier 除子），并且每个使 \(I\) 的拉回成为有效 Cartier 除子的态射 \(W\to X\) 都唯一地经过 \(\pi\)。理想层 \(D\) 是**简单正规交叉**的，若在每一点局部环正则，且 \(D\) 局部由一个正则参数系中若干元素之积生成。GAGA 定理说：对复射影概形，解析化是凝聚层范畴的等价，并保持上同调；特别地，线丛的代数截面就是它的全纯截面。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L185 特征零的奇点解消 | \(k\) 特征零，\(X/k\) 约化、局部有限型、拟紧、分离：存在一串爆破 \(s\colon X'\to X\)，\(X'\) 光滑，\(s\) 在 \(X\) 的光滑轨迹之上是同构，非光滑轨迹的原像（取约化结构）是简单正规交叉的 | 协体积界 | 较弱 | {{status:classical}} |
| L184 带简单正规交叉边界的主化 | \(k\) 特征零，\(X/k\) 光滑、拟紧、分离，理想层 \(I\) 的零点集不含 \(X\) 的不可约分支，\(E\) 是简单正规交叉的闭集：存在一串爆破，每个中心光滑并与已有的边界成简单正规交叉，使 \(X'\) 光滑，\(I\cdot\mathcal O_{X'}\) 是有效 Cartier 除子且其支集是简单正规交叉的，\(s\) 在 \(I\) 的零点集之外是同构 | 协体积界 | 忠实 | {{status:classical}} |
| L176 主化 | \(k\) 特征零，\(Y/k\) 光滑、射影、整，维数 \(d\)，\(I\neq0\) 是理想层：存在一串爆破 \(s\colon Y'\to Y\)，中心光滑且落在 \(I\) 的零点集之上，\(Y'\) 光滑、射影、整，\(s\) 在 \(I\) 的零点集之外是同构，\(I\cdot\mathcal O_{Y'}\) 是有效 Cartier 除子且其支集是简单正规交叉的 | B9；经 L169 | 特殊情形（射影簇） | {{status:classical}} |
| L177 形式代数化 | \(R\) 是 Noether 环，对理想 \(I\) 完备：(i) \(X/R\) 真，\(Z/R\) 分离、有限型，从各个 \(X_e=X\times_RR/I^{e+1}\) 到 \(Z\) 的一族相容态射唯一地来自一个态射 \(X\to Z\)；(ii) 一列相容的真概形 \(Y_e/(R/I^{e+1})\)，带相容的线丛 \(N_e\)，\(N_0\) 相对丰沛：存在真的 \(X/R\) 与相对丰沛的线丛 \(M\)，使 \(Y_e=X\times_RR/I^{e+1}\)，\(N_e\cong M|_{Y_e}\) | B9 | 忠实 | {{status:classical}} |
| L183 截面的 GAGA | \(Y/\mathbb C\) 光滑射影，\(B\) 是线丛：\(B\) 的代数截面到 \(B^{\mathrm{an}}\) 的全纯截面的映射是双射 | B9 | 特殊情形 | {{status:classical}} |

### 与原陈述的差别

L185 比 Hironaka 定理弱：定理中的解消由沿光滑中心、且中心落在非光滑轨迹之上的爆破组成，代码只断言是一串爆破，复合在光滑轨迹之上是同构，不断言中心光滑。L184 是带给定简单正规交叉边界的主化，中心光滑并与边界成简单正规交叉，与 Hironaka 定理的主化形式相同。L176 是同一定理对光滑射影簇的情形，并断言 \(Y'\) 仍是射影的，所以是特殊情形。

代码中的爆破与简单正规交叉都是自己的定义；上面写出的正是它们，与经典的定义一致：用泛性质刻画爆破是经典的命题，简单正规交叉的定义是通常的局部定义。

L177 是 Grothendieck 存在定理的两部分：真形式概形之间态射的代数化，以及带丰沛线丛的真形式概形的代数化。代码用一列相容的无穷小加厚代替形式概形，内容相同。L183 是 GAGA 对光滑射影簇上线丛的整体截面的情形；全纯截面在代码自己定义的复解析结构上取。

## 例子

尖点理想的主化。设 \(I=(y^2-x^3)\subset k[x,y]\)，\(C=V(I)\)。逐次在原点爆破，记录全变换：

1. 在原点爆破，坐标卡 \(y=xy_1\)：\(y^2-x^3=x^2(y_1^2-x)\)，例外曲线 \(E_1=\{x=0\}\) 的重数为 \(2\)，严格变换 \(y_1^2=x\) 光滑，但在原点与 \(E_1\) 相切，不是简单正规交叉。
2. 在这一点爆破，坐标卡 \(x=x_2y_1\)：全变换是 \(x_2^2y_1^3(y_1-x_2)\)，\(E_2=\{y_1=0\}\) 的重数为 \(3\)；\(E_1\)、\(E_2\) 与 \(C\) 的严格变换三条曲线经过同一点，仍不是简单正规交叉。
3. 再在这一点爆破，坐标卡 \(y_1=x_2y_3\)：全变换是 \(x_2^6y_3^3(y_3-1)\)，\(E_3=\{x_2=0\}\) 的重数为 \(6\)。

现在 \(E_3\) 与 \(E_2\)、\(C\) 的严格变换、\(E_1\) 分别横截地交于三个不同的点，\(I\cdot\mathcal O_{X'}=\mathcal O(-\tilde C-2E_1-3E_2-6E_3)\) 是有效 Cartier 除子，支集是简单正规交叉的：这是 L176 与 L184 对 \(I\) 的结论，三次爆破，中心都是点。顺便得到偏差：相对 \(K\) 的系数是 \(1,2,4\)，所以 \(\mathbb C^2\) 上的偶对 \((\mathbb C^2,c\,C)\) 是 klt 的当且仅当 \(c<\min\{\tfrac22,\tfrac33,\tfrac56,1\}=\tfrac56\)（[[lit-kawamata-viehweg]]）。只要严格变换光滑，第一次爆破就够了；要全变换是简单正规交叉，需要三次。

## 在本问题中的作用

协体积界中的平坦次数陈述在路线上由嵌入解消与截面的 GAGA 推出，主化也用于算术 Hilbert–Samuel 的证明（[[cusp-form-covolume-bound]]、[[kawamata-viehweg-vanishing]]）。L184 与 L185 是协体积界的十五个输入中的两个，直接进入最终蕴含（[[open-literature-statements]]）；L176、L177、L183 是算术几何束 B9 的字段，L176 还用于证明算术 Hilbert–Samuel L169（[[lit-arithmetic-hilbert-samuel]]）。五条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Hironaka 1964（特征零的奇点解消与主化）；Bierstone–Milman 1997、Villamayor 1989、Włodarczyk 2005、Kollár 2007（构造性的解消与主化）；Hartshorne 1977（爆破的泛性质）；Grothendieck，EGA III（1961，形式函数与存在定理）；Illusie 2005（Grothendieck 存在定理的讲解）；Serre 1956（GAGA）。
- 尖点的解消与偏差：直接计算。
- paper-jaswal-zenodo §6 表 2（解消未断言中心光滑，主化的中心光滑；解消、主化的陈述用 Mathlib 的概形与态射写成，爆破与简单正规交叉是代码自己的定义），§4.6（平坦次数由嵌入解消与截面的 GAGA 推出）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L185 `resolution_char_zero_of_literature`；`ResolutionCharZero`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Geometry₂/ConclusionOfSmooth.lean`，爆破序列 `IsBlowupSeq` 在同一文件）。
  - L184 `principalisation_char_zero_of_literature`；`PrincipalisationCharZero`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Geometry₂/NotSubsetOfDenseCompl.lean`，`IsSncBlowupSeq` 在同一文件）。
  - L176 `principalisation_of_literature`；`Published.Principalisation`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/GeometricallyConnectedOfIsIsoRestrict.lean`，`IsSmoothBlowupSeq` 在同一文件）。
  - L177 `formal_algebraisation_of_literature`；`FormalAlgebraisation.FormalAlgebraisation := Morphisms ∧ Schemes`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/FormalAlgebraisation.lean`）。
  - L183 `serre_holomorphic_sections_of_literature`；`GlobalTheory.Published.SerreHolomorphicSections`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/SerreHolomorphicSections.lean`）。
  - 爆破、简单正规交叉与有效 Cartier 除子：`ReciprocityTheory.AnForm.R.FinalTheorems.Blowup`、`Snc`、`EffCartier`（`src/ReciprocityTheory/AnalyticForms/RegularLocalRings/FinalTheorems.lean`）。
