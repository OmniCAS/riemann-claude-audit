## 陈述

这一束是 Arakelov 几何的九条：Hermite 线丛的算术相交演算与循环的高度、算术次数的双有理不变性、Chow 形式、算术 Hilbert–Samuel 与算术体积、一般纤维上的渐近 Riemann–Roch，以及积分形式的 Poincaré–Lelong 公式。算术簇、算术相交数、高度、Chow 形式与算术体积的定义，以及经典的算术 Hilbert–Samuel 定理，见 [[arithmetic-hilbert-samuel]]；这里只写代码的陈述与经典陈述的差别。

代码中的**算术簇**是整概形 \(X\)，在一个数域的整数环的某个序 \(\mathcal O\) 上射影且平坦，维数为 \(D+1\)，即一般纤维的维数为 \(D\)；不要求 \(X\) 正则。**Hermite 线丛** \(\overline L\) 在每个复嵌入的复点上带光滑度量，并与复共轭相容。\(\overline L\) 的**高度函数**按下面的递推定义在 \(X\) 的整闭子概形 \(Z\) 上：竖直的 \(Z\)（在有限域上）取几何自交数乘以 \(\log q\)；水平曲线取算术次数；更高维时
\[
m\,h_{\overline L}(Z)=\sum_{z}\operatorname{mult}_z(\operatorname{div}s)\,h_{\overline L}(z)-\int_{Z(\mathbb C)}\log\|s\|\,c_1(\overline L)^{\dim Z-1},
\]
\(s\) 是 \(L^{m}|_Z\) 的有理截面。\(X\) 自身的高度就是**自交数** \(\widehat c_1(\overline L)^{D+1}\)。若度量半正，并且 \(\overline L\) 在每条竖直曲线与每条水平曲线上的次数非负，称 \(\overline L\) 为 **nef**。递推中的积分来自 Poincaré–Lelong 公式：对 \(L\) 的全纯截面 \(s\)，作为流有
\[
dd^c\log\|s\|^2=\delta_{\operatorname{div}s}-c_1(\overline L),
\]
这里 \(d^c=\frac1{4\pi i}(\partial-\bar\partial)\)，所以 \(dd^c=\frac{i}{2\pi}\partial\bar\partial\)，Chern 形式的总质量是次数。算术 Riemann–Roch 定理计算上同调行列式（带含解析挠率的 Quillen 度量）的算术次数；算术 Hilbert–Samuel 定理最初由它推出。这一束中没有它。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L167 算术相交演算 | (i) 每个 Hermite 线丛有高度函数，每一族 \(\overline L_1,\dots,\overline L_r\) 有多重线性的算术相交形式（在 \(\sum_in_i\overline L_i\) 的 \(D+1\) 次幂上取自交数）与几何相交形式；(ii) 平凡丛带度量 \(e^{-u}\) 与 \(\overline L^D\) 的相交数是 \(\tfrac12\int u\,c_1(\overline L)^D\)，把一个丛的度量乘以 \(e^{-u}\)，相交数改变同样的量；(iii) 度量按常数 \(t\) 平移，自交数改变 \((D+1)t\deg L_{\mathbb Q}\)；(iv) 对一个丛的有理截面的除子的递推公式；(v) 投射公式：沿 \(\pi\) 拉回，相交数乘以 \(\pi\) 在一般点的次数；(vi) 在等距下不变 | B9；经 L172 | 忠实 | {{status:classical}} |
| L171 循环的高度 | L167 的 (i) 与 (iv)，以及高度的投射公式：对 \(\pi\colon Y\to X\)，\(\pi^*\overline L\) 在 \(Y\) 上的自交数等于 \(\pi(Y)\) 的高度乘以 \(\pi\) 在一般点的次数 | B9 | 忠实 | {{status:classical}} |
| L168 算术次数 | 双有理不变性：两个一般光滑的算术簇之间的态射 \(\pi\) 若在一个非空开集上是同构，则 \(\pi^*\overline L\) 与 \(\overline L\) 的自交数相同；Chern–Weil：光滑度量的第一 Chern 形式的 \(\dim Y\) 次幂在 \(Y(\mathbb C)\) 上的积分，等于相应除子的几何自交数 | 协体积界 | 忠实 | {{status:classical}} |
| L170 Chow 形式 | \(k\) 特征零，\(I\subset k[x_1,\dots,x_N]\) 是齐次理想，在 \(\bar k\) 上仍为素理想，商的 Krull 维数为 \(D+1\)：存在 Chow 形式，即 \(D+1\) 组变量的多项式 \(f\)，在 \(D+1\) 个超平面与 \(V(I)\) 有公共点的地方为零，并整除一切在那里为零的多项式；它在相差非零常数的意义下唯一 | B9 | 忠实 | {{status:classical}} |
| L169 算术 Hilbert–Samuel | \(\overline L\) nef，自交数为 \(a\)，\(\overline N\) 任意：对大的 \(m\)，\(L^{m}\otimes N\) 的小截面（在每个复嵌入处 \(\sup\|s\|\le1\)）只有有限个，并且 \(\log\#=\frac{a}{(D+1)!}m^{D+1}+o(m^{D+1})\) | B9；经 L172、L173 | 忠实 | {{status:classical}} |
| L173 nef 丛的体积 | \(\overline L\) nef，自交数为 \(a\)：\(\widehat{\operatorname{vol}}(\overline L)=a\) | B9 | 忠实 | {{status:classical}} |
| L172 体积的下界 | \(\overline L\) 在每条竖直曲线上次数非负，度量半正，自交数为 \(a\)：\(\widehat{\operatorname{vol}}(\overline L)\ge a\) | B9 | 忠实 | {{status:classical}} |
| L174 nef 权的渐近 Riemann–Roch | \(X\subset\prod_k\mathbb P^{n_k}_{\mathbb Z}\) 是算术子簇（由一般点的坐标给出），一般纤维 \(X_{\mathbb Q}\) 的维数为 \(D\)，权 \(a\) 使 \(\mathcal O(a)\) 在 \(X_{\mathbb Q}\) 的每条曲线上次数非负：\(H^0(X_{\mathbb Q},\mathcal O(\tau a))\) 有限维，且 \(D!\dim H^0(X_{\mathbb Q},\mathcal O(\tau a))/\tau^D\to(\mathcal O(a)^D\cdot X_{\mathbb Q})\) | 协体积界 | 特殊情形 | {{status:classical}} |
| L175 积分形式的 Poincaré–Lelong | \(X\subset\prod_k\mathbb P^{n_k}_{\mathbb Z}\) 是算术子簇，一般纤维维数为 \(n+1\)；\(\overline L_1,\dots,\overline L_n,\overline A\) 是光滑、共轭不变的 Hermite 线丛，\(h\) 是 \(X(\mathbb C)\) 上光滑、共轭不变的函数，\(s\) 是 \(A\) 的截面。记 \(\omega=c_1(\overline L_1)\wedge\cdots\wedge c_1(\overline L_n)\)：\(\log\|s\|^2\) 对 \(dd^ch\wedge\omega\) 的积分，等于 \(h\omega\) 在 \(\operatorname{div}s\) 的各水平分支上带重数的积分之和，减去 \(h\) 对 \(c_1(\overline A)\wedge\omega\) 的积分 | 协体积界 | 忠实 | {{status:classical}} |

### 与原陈述的差别

L174 的名字说“nef 的算术 Riemann–Roch”，内容却不是算术的：它比较的是一般纤维上截面空间的维数，是 nef 除子的渐近 Riemann–Roch，\(h^0(mL)=\frac{(L^D)}{D!}m^D+O(m^{D-1})\)，只对乘积射影空间中子簇上的 \(\mathcal O(a)\) 陈述，所以是特殊情形。与算术 Riemann–Roch 定理无关。

L169 是算术 Hilbert–Samuel 定理的 nef 形式。经典定理对正则算术簇上相对丰沛、度量为正的 \(\overline L\) 给出渐近式；对 nef 的 \(\overline L\)，算术体积等于自交数，并且算术体积连续，后者给出对任意固定 \(\overline N\) 的扭。代码不要求 \(X\) 正则；它的算术相交数由上面的高度递推定义，这是一般射影算术簇上的通常做法。L173 是 L169 的直接推论。L172 是相对半正线丛的下界不等式 \(\widehat{\operatorname{vol}}\ge\widehat c_1^{D+1}\)；一般纤维不必丰沛的情形由算术体积的连续性得到。

L167 与 L171 是高度理论的基本公式；高度的存在、递推与投射公式在两条中都出现。L168 是算术相交数在双有理态射下的投射公式，加上光滑度量的 Chern–Weil 公式。L170 是 Chow 形式的存在与唯一性定理。L175 是把 Poincaré–Lelong 公式对光滑函数与 \(\omega\) 积分、再用 Stokes 公式交换 \(\log\|s\|^2\) 与 \(h\) 所得的恒等式；代码把它写成 \(\log\|s\|\) 与相应归一化的 Monge–Ampère 测度，这个归一化没有逐项核对。

## 例子

用 L167 的递推算出 \(\mathbb P^1_{\mathbb Z}\) 上带 Fubini–Study 度量的 \(\overline{\mathcal O(1)}\) 的自交数。取 \(s=x_0\)，在坐标 \(w=x_1/x_0\) 下 \(\|x_0\|^2=1/(1+|w|^2)\)，\(c_1=dd^c\log(1+|w|^2)\)，总质量为 \(1\)。\(\operatorname{div}s\) 是点 \(P=[0:1]\)；用在 \(P\) 处不为零的截面 \(x_1\) 计算，\(\|x_1(P)\|=1\)，所以 \(h(P)=-\log\|x_1(P)\|=0\)。于是
\[
\widehat c_1(\overline{\mathcal O(1)})^2=h(P)-\int_{\mathbb P^1(\mathbb C)}\log\|x_0\|\,c_1
=\frac12\int_0^\infty\frac{\log(1+u)}{(1+u)^2}\,du=\frac12 ,
\]
这里用了 \(u=|w|^2\) 与 \(\int_1^\infty t^{-2}\log t\,dt=1\)。[[arithmetic-hilbert-samuel]] 的例子从截面一侧算出了同一个数：截面格的算术次数按 \(\frac{N^2}{2!}\cdot\frac12\) 增长，这是 L169 在 \(\mathbb P^1_{\mathbb Z}\) 上的情形。

## 在本问题中的作用

这一束是协体积界的算术部分：链上的格是酉 Shimura 簇上自守线丛截面的格，它们的大小由 Hodge 丛的算术体积与自交数控制（[[cusp-form-covolume-bound]]、[[arakelov-slope]]）。L168、L174、L175 是协体积界的十五个输入中的三个，直接进入最终蕴含（[[open-literature-statements]]）；其余六条是算术几何束 B9 的字段。代码中 L169 的证明用到主化 L176（[[lit-resolution-char-zero]]），L172 由 L169、L167 与 nef 的数值性质 L181 推出（[[lit-kawamata-viehweg]]），L173 由 L169 推出。九条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。协体积界还用到两条不是文献条目的算术陈述：上界形式的算术 Hilbert–Samuel 与算术 Kleiman 不等式，以及乘积射影空间中子簇的算术 big 性；它们在文献模块之外无条件地证明。

## 出处

- Gillet–Soulé 1990（算术相交理论）、1992（算术 Riemann–Roch 定理）；Bost–Gillet–Soulé 1994（高度与 Chow 形式）；Zhang 1995（正线丛，相对半正线丛的下界）；Moriwaki 2009（算术体积的连续性，nef 线丛的体积）；Yuan 2008（算术 big 线丛）；Chow–van der Waerden 1937（Chow 形式）；Kleiman 1966、Lazarsfeld 2004（nef 除子的渐近 Riemann–Roch）；Lelong 1957、Griffiths–Harris 1978（Poincaré–Lelong 公式）。
- paper-jaswal-zenodo §6 表 2（Jaswal 把协体积输入中的上界形式判为与已发表定理形状不同，并指出 nef 线丛的渐近式另作为算术几何束的一个字段证明；输入 (8) 是 nef 权的渐近 Riemann–Roch，(13) 是算术次数的双有理不变性与 Chern–Weil 次数公式）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）；下列路径除注明者外都在 `src/Development/AbelianVarietyTheory/PublishedTheorems/` 下：
  - L167 `ar_calc_of_literature`；`GlobalTheory.Published.ArCalc := ArExists ∧ ArChange ∧ ArShift ∧ ArMix ∧ ArProj ∧ ArIso ∧ ArMetric`（`Divisors₂/EqOfIsometricTrivShift.lean`）。
  - L171 `cycle_heights_of_literature`；`GlobalTheory.Published.CycleHeights := ArExists ∧ ArMix ∧ HeightProjection`（`Divisors₂/ResidueDegreeOfIsClosedImmersion.lean`）。
  - L168 `ar_degree_of_literature`；`GlobalTheory.Published.ArDegree := ArBirational ∧ ChernDegree`（`AutomorphicForms₂/ArBirational.lean`）。
  - L170 `chow_form_exists_of_literature`；`GlobalTheory.Published.ChowFormExists`（`Divisors₂/IsMultiHomogeneousFixFirstBlock.lean`）。
  - L169 `arith_hilbert_samuel_of_literature`，证明经 `GlobalTheory.arithHilbertSamuel_of_principalisation` 用到 L176；`GlobalTheory.Published.ArithHilbertSamuel`（`Divisors₂/SmallSecTensTriv.lean`）。
  - L173 `vol_nef_of_literature`；`GlobalTheory.Published.VolNef`（`Divisors₂/VolHomog.lean`）。
  - L172 `vol_ge_of_literature`，由 L169、L167、L181 经 `GlobalTheory.VolBr.volGe_of_hilbertSamuel` 推出；`GlobalTheory.Published.VolGe`（`Divisors₂/VolGe.lean`）。
  - L174 `nef_rr_of_literature`；`GlobalTheory.CompanionTheory.Ar.Pub.NefRR`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Geometry₂/NefRR.lean`）。
  - L175 `poincare_lelong_inv_of_literature`；`GlobalTheory.CompanionTheory.Hypotheses₂.PoincareLelongInv`（`src/Development/AutomorphicSpectrum/PublishedTheorems/Metrics₂/PoincareLelongInv.lean`）。
  - 算术簇、Hermite 线丛、高度、nef 与体积：`IsArithVar`、`HermLB`、`IsArithHeight`、`IsSelfInter`、`IsNef`、`smallSec`（`src/Development/AbelianVarietyTheory/Definitions/Divisors/ExistsIsClosedImmersionGenericPoint.lean`），`NefFib`、`arVol`（同目录 `NefFibOfIsNef.lean`）。
