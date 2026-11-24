## 陈述

记录的构造要比较两个 theta 积分：它们来自两个不同的 Hermite 空间，却是同一个酉群上的自守形式。这一页写出形式陈述中的比较定理与它的局部配套，说明它在路线中的位置；它没有已知的文献，也没有书面证明。

### 设定

设 \(E/F\) 是 CM 扩张，\(E\) 在 \(\mathbb Q\) 上 Galois，\(E/F\) 在有限位处不分歧；\(\psi\) 是 \(F\) 的标准加法特征，在每个惰性位处不分歧，惰性位不在 \(2\) 之上且范数大于 \(3\)。三个空间是

- \(V\)：秩 \(a\) 的 Hermite 空间，在每个无穷位的号差为 \((a-p,p)\)；
- \(V'\)：秩 \(a'\) 的 Hermite 空间，号差为 \((q,a'-q)\)；
- \(W\)：秩 \(a+a'\) 的斜 Hermite 空间，号差为 \((a+a'-p-q,\ p+q)\)；

满足 \(a'<a\)，\(a+a'\) 为偶数，\(2(p+q)+1<a'\)，\(2(p+q)+1<\tfrac{a-a'}2\)。所以 \(p+q\) 很小，三个空间都接近定号，\(U(W)\) 远不是拟分裂的。再取 \(E\) 的 Hecke 特征 \(\alpha,\beta\)（取值在单位圆上），在每个无穷位的权之差大于 \(a+a'\)，它们在 \(F\) 上的限制是给定的二次特征的幂；令 \(\nu=\alpha/\beta\)，\(S_0\cup Q\) 是有限的坏位集。\(\omega\) 是 \(U(V)\times U(W)\) 的 Weil 表示，分裂特征为 \((\beta,\beta/\alpha)\)；\(\omega'\) 是 \(U(V')\times U(W)\) 的 Weil 表示，分裂特征为 \((\alpha,\alpha/\beta)\)（[[weil-representation]]、[[reductive-dual-pairs]]）。theta 积分是 \(U(W)\) 上的函数
\[
I(\Phi)(h)=\int_{[U(V)]}\theta_\omega(g,h;\Phi)\,dg,\qquad I'(\Phi')(h)=\int_{[U(V')]}\theta_{\omega'}(g,h;\Phi')\,dg .
\]
两个 Schwartz 函数 \(\Phi,\Phi'\) 称为**匹配的**，如果它们在实位处多项式部分的像、在有限位处局部部分的像，在给定的局部余不变量空间的张量积中相同。

### 定理

陈述（theta 积分的比例关系，形式陈述中的定理）。在上述设定下：

1. 收敛：\(I(\Phi)\) 对一切 Schwartz 函数绝对收敛；对一个子空间中的 \(\Phi'\)，theta 函数在 \(g\) 方向速降，\(I'(\Phi')\) 收敛且是中等增长的。
2. 比例：存在唯一的常数 \(c\)，使对一切匹配的 \((\Phi,\Phi')\) 有 \(I(\Phi)=c\,I'(\Phi')\)（作为 \(U(W)(\mathbb A)\) 上的函数）；\(c\neq0\)，并且 \(I'\) 不恒为零。
3. 余不变量：在好的位处，局部余不变量映射的核恰是 Weil 表示的增广子空间，并且满足相应的满射与分解性质。
4. 去掉双曲平面（Rallis 型的步进关系）。从 \(V'\) 与 \(W\) 中同时去掉一个与格、Cartan 对合与基相容的双曲平面（\(a'=b+2\to b\)，\(V\) 不变），两个常数满足
\[
c\cdot L^{S_0}\Bigl(\tfrac{a-b}2,\ \nu\Bigr)=u\cdot c_1,\qquad u\cdot C\cdot\mathrm{stepFac}=1 ;
\]
从 \(V\) 与 \(W\) 中去掉一个双曲平面（\(a=b+2\to b\)，\(V'\) 定号且不变），则
\[
c=C\cdot\mathrm{stepFac}\cdot L^{S_0}\Bigl(\tfrac{a-a'}2,\ \nu\Bigr)\cdot c_1 .
\]
这里 \(L^{S_0}\) 是去掉 \(S_0\) 之上 Euler 因子的 Hecke \(L\) 函数，\(\mathrm{stepFac}\) 是 \(\nu\) 在两个分式理想上的值的 \(\pm1\) 次幂、\(\nu\) 在坏位处的局部值与局部 \(\varepsilon\) 因子之积，三个符号对一切数域相同；\(C\neq0\) 只依赖于几何数据（空间、坐标、真空向量、测度与基本域、平面以及实位处的匹配映射），不依赖于 \(\alpha,\beta\)、Weil 表示与有限位处的匹配映射。这些常数都没有显式给出。

配套的陈述（局部匹配）说：匹配所用的局部映射存在。

两个积分都是同一个群 \(U(W)\) 上的自守形式。经典上，theta 积分由 Siegel–Weil 公式写成 Eisenstein 级数（[[siegel-weil-formula]]），但那里的群是拟分裂的 \(U(n,n)\)；这里 \(U(W)\) 在每个无穷位接近定号，不是拟分裂的，\(V\) 与 \(V'\) 也不在同一个 Witt 塔里。所以这既不是 Siegel–Weil 公式的特例，也不是第一项恒等式的特例。两个积分成比例，以及去掉双曲平面时常数乘上一个部分 \(L\) 值，都没有找到文献。

## 证明

完整的证明没有书面形式。在形式陈述中，比例关系与局部匹配在最终的路径上是定理：它们由一种 Siegel–Weil 公式（秩 \(m\) 的定号空间与秩 \(n\) 的空间，\(s_0=\tfrac{m-n}2\) 处的 Siegel Eisenstein 级数等于 theta 函数的平均乘以 \(1\) 或 \(2\)）和 Siegel Eisenstein 级数的一种弱的亚纯延拓推出，中间经过球面分裂、惰性位处的 Howe 对偶、分歧位处的重数一与有限性、局部提升、Siegel 核心与 Weil 表示的存在 {{status:code-review}}。推导的结构，即对 \(p+q\) 的归纳、定号情形与去掉一个平面那一步的收尾论证以及常数的来源，现在写在 [[lit-siegel-weil-convergent]] 的 L141 小节，那里也列出了书中仍未证明的各步。

下面是步进关系中纯属经典的一点。

命题。步进关系中的部分 \(L\) 值有限且非零。因此在第一种情形，\(c\neq0\) 当且仅当 \(c_1\neq0\)（由 \(u\cdot C\cdot\mathrm{stepFac}=1\) 得 \(u\neq0\)）；在第二种情形，若还有 \(\mathrm{stepFac}\neq0\)，同样的结论成立。比例关系的非退化于是可以沿去掉双曲平面的方向传递。

证明。第一种情形中，去掉平面之后的数据满足 \(2(p+q)+1<\tfrac{a-b}2\)，所以 \(\sigma=\tfrac{a-b}2\) 是大于 \(1\) 的整数；第二种情形中，去掉之前的数据给出 \(\sigma=\tfrac{a-a'}2>1\)。\(\nu\) 取值在单位圆上，于是对 \(\operatorname{Re}s=\sigma>1\)，
\[
\prod_{\mathfrak p\notin S_0}\bigl(1+N\mathfrak p^{-\sigma}\bigr)^{-1}\le\bigl|L^{S_0}(\sigma,\nu)\bigr|\le\prod_{\mathfrak p\notin S_0}\bigl(1-N\mathfrak p^{-\sigma}\bigr)^{-1},
\]
因为每个 Euler 因子 \((1-\nu(\mathfrak p)N\mathfrak p^{-\sigma})^{-1}\) 的绝对值介于 \((1+N\mathfrak p^{-\sigma})^{-1}\) 与 \((1-N\mathfrak p^{-\sigma})^{-1}\) 之间，乘积绝对收敛。两端分别是 \(\zeta_E^{S_0}(2\sigma)/\zeta_E^{S_0}(\sigma)>0\) 与 \(\zeta_E^{S_0}(\sigma)<\infty\)。∎

关于第二种情形中的 \(\mathrm{stepFac}\)：\(\nu\) 在分式理想与坏位处的值都非零；局部 \(\varepsilon\) 因子是 \(\nu\) 的局部 Gauss 和乘以非零的因子。设定要求 \(\nu\) 在这些位处分歧、\(\psi\) 在那里不分歧，这时按经典的 Gauss 和公式，Gauss 和的绝对值是 \(N\mathfrak p^{c/2}\neq0\)（\(c\) 是导子指数）。所以 \(\mathrm{stepFac}\neq0\) 在经典上成立，但形式陈述中没有把它单列为一条陈述。

## 例子

一组满足全部条件的秩与号差。取 \(a=14\)，\(a'=6\)，\(p=0\)，\(q=1\)：\(V\) 的号差 \((14,0)\)，\(V'\) 的号差 \((1,5)\)，\(W\) 的号差 \((19,1)\)；\(2(p+q)+1=3\)，小于 \(a'=6\) 与 \(\tfrac{14-6}2=4\)。从 \(V'\) 与 \(W\) 中去掉一个号差 \((1,1)\) 的双曲平面，得到 \(b=4\)，\(q=0\)：\(V'\) 变成号差 \((0,4)\)，\(W\) 变成号差 \((18,0)\)，二者都定号；条件 \(1<4\) 与 \(1<\tfrac{14-4}2=5\) 仍然成立。步进关系中的 \(L\) 值在 \(\sigma=\tfrac{14-4}2=5\) 处。

这个 \(L\) 值的大小可以不依赖于域地估计。设 \([E:\mathbb Q]=d\)。每个有理素数 \(p\) 之上至多有 \(d\) 个素理想，范数都至少是 \(p\)，所以命题证明中的两端满足
\[
\Bigl(\frac{\zeta(2\sigma)}{\zeta(\sigma)}\Bigr)^d\le\bigl|L^{S_0}(\sigma,\nu)\bigr|\le\zeta(\sigma)^d .
\]
取 \(\sigma=5\)：\(\zeta(5)=1.0369278\)，\(\zeta(10)=1.0009946\)。\(d=4\) 时 \(0.8684\le|L^{S_0}(5,\nu)|\le1.1561\)，\(d=8\) 时 \(0.7542\le|L^{S_0}(5,\nu)|\le1.3366\)。所以去掉一个双曲平面时，\(L\) 值只把常数改变一个有界且远离零的因子，变化主要在局部因子 \(\mathrm{stepFac}\) 与几何常数 \(C\) 中。

## 在本问题中的作用

比例关系与局部匹配是主假设表元素的构造的输入（[[master-hypothesis-list]] 的“表的非空性”）：它们用于测试向量的组装（行的有理性）、Fourier 系数的拟合、求值网格，以及扭位处局部因子的匹配与两个 theta 积分的相等（[[separation-of-functionals]]）。它们还推出一个导出的形式（同一个群上来自两个空间的 theta 积分对匹配的数据成比例，陈述在另一组记号之下），用在行一侧的常数与收敛性的论证中。

它与 Bessel 恒等式的输入（theta 积分恒等式，[[bessel-identity]]）是不同的陈述，路线中两者都用到。步进关系是 Rallis 内积公式那类关系的类比（[[rallis-inner-product-formula]]）：那里常数是 \(L\) 函数在某一点的值，这里是去掉一个双曲平面时乘上的部分 \(L\) 值。它是这条路线中没有已知先例的陈述之一。

## 出处

- paper-jaswal-zenodo §4.3（ThetaIntegralsAgree 与 LocalMatching 的陈述：设定、收敛、比例常数、两种去掉双曲平面的步进关系；由 Siegel–Weil 公式与 Eisenstein 级数的弱延拓证明；\(U(W)\) 不拟分裂，不是 Siegel–Weil 公式或第一项恒等式的特例，没有找到文献），Table 1。
- paper-adriazola-route §4.7（记录的构造及其输入）。
- Weil 1965；Kudla–Rallis 1994；Ichino 2004、Yamana 2014（酉群的 Siegel–Weil 公式）；Gan–Qiu–Takeda 2014（正则化的 Siegel–Weil 公式与第一项恒等式）；Neukirch 1999（Euler 乘积与 Dedekind zeta 函数）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`（`Geo`、`Chars`、`IsTriple`、`IsConst`、`IsMatched`、`Decay`、`OneConst`、`Coinv`、`Plane.IsAdapted`、`stepFac`、`StepBeta`、`StepAlpha`、`LocalMatching`、`ThetaIntegralsAgree`）；`Development/WeilBound/ThetaLifts/Reductions/FiniteClosure/TheoremKOfMod.lean`（`PositivityTheory.ThKR.theoremK_head2`）；`Development/WeilBound/ThetaLifts/AgreeOfLeaves.lean`（`agree_of_leaves`）；`Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesS.lean`（`SiegelWeilStd`）、`HypothesesE.lean`（`EisBL`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`（`theta_integrals_agree_and_local_matching_of_literature`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`（`nonempty_hyps_definite_side_of_closed_bound`、`every_character_of_theta_integrals_local_matching`）；`Development/AbelianVarietyTheory/Statements/HeckeThetaIntegrals/ThetaIntegralsAgree.lean`（导出的形式 `GlobalTheory.SquareSt.ThetaIntegralsAgree`）；`Development/AbelianVarietyTheory/Proofs/DivisorProofs/ChainFrameTripleHaarIdentity.lean`（`theta_integrals_of_minguez`）。
- 数值：\(\zeta(5)\)、\(\zeta(10)\) 直接计算。
