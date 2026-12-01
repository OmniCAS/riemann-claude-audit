写给自守形式、Poincaré 级数与迹公式方向的读者。这一块证明定理 B：Poincaré 映射的少数几个平移就张成目标空间的几乎全部。证明是一个二阶矩的论证：把 Poincaré 级数的 Petersson 内积展开成 Bessel 周期，用 Siegel 公式与对所有位的筛法估计主项，用 Schur 检验估计余项；目标空间的维数由一个比较两个酉群的简单迹公式控制。本书目前只读了这一块的陈述。

## 这一块证明了什么

记号见[导言](#/expert-intro)。本页中线性映射的范数是 Hilbert–Schmidt 范数：\(\|A\|^2=\operatorname{tr}(A^*A)\)。线性映射 \(A\colon S\to T\) 是误差为 \(\varepsilon\) 的**均方近等距**，若对每个子空间 \(U\subseteq S\) 有 \(\|A\,\mathrm{pr}_U\|^2\ge\dim U-\varepsilon\dim S\)。一族映射 \(B_s\colon V\to W\) 以误差 \(\eta\) **铺开**，若对每个维数为 \(\alpha\dim W\) 的子空间 \(F\subseteq W\)，有某个 \(B_s\) 使 \(\dim B_s^{-1}(F)\le\bigl(\tfrac{1+\alpha}2+\eta\bigr)\dim V\)（[[near-isometry]]，[[hilbert-schmidt-frames]]）。

**定理 1（一个平移）。** 设有限群 \(\Gamma\) 在 \(T\) 上酉作用，\(\mathrm{pr}_0\) 是到一个稳定子空间 \(T_0\) 的正交投影，\(B\colon S\to T\)。若 \(\mathrm{pr}_0B\) 是误差为 \(\varepsilon\ge0\) 的近等距，并且
\[
\dim T_0\cdot\sum_{s\in\Gamma}\|B^*sB\|^2\le\#\Gamma\,(1+\varepsilon)(\dim S)^2 ,
\]
则映射 \(\mathrm{pr}_0sB\colon S\to T_0\)（\(s\in\Gamma\)）以误差 \(3\varepsilon/2\) 铺开（[[few-translates-fill]]）{{status:statement}}。

**定理 2（少数平移）。** 设 \(0<\varepsilon<\tfrac1{16}\)，映射 \(B_s\colon V\to W\) 以误差 \(3\varepsilon/2\) 铺开。则其中一个满足 \(\#\Sigma\cdot\dim V\le\tfrac52\bigl(1+\log(1/(16\varepsilon))\bigr)\dim W\) 的子族 \(\Sigma\) 的像，张成维数至少 \((1-16\varepsilon)\dim W\) 的子空间（[[few-translates-fill]]）{{status:statement}}。

定理 1 中的条件，右边是 Cauchy–Schwarz 不等式允许的最小值：二阶矩几乎最小，近等距几乎精确，就能铺开。定理 B 由下面的输入与定理 1、2 得到，取 \(\varepsilon=(8b^2)^{-1}\)：定理 3 中的误差 \(5b^{-4}\) 与 \(9b^{-4}\) 都不超过 \((8b^2)^{-1}\)，所以定理 1 适用；定理 2 给出维数至少 \((1-16\varepsilon)D=(1-2/b^2)D\) 的张成；限制到分歧的源形式，再损失至多 \(2D/b^2\)。合起来就是定理 B 中的 \((1-4/b^2)D\)，而 \(\tfrac52\bigl(1+\log(1/(16\varepsilon))\bigr)\le5\log(1+2b^2)\) 给出平移个数的界（[[proof-of-theorem-b]]）。

**定理 3（张成定理的输入）。** 令 \(P\) 为按体积缩放的 Poincaré 映射，\(\mathcal D_{\mathrm{main}}=D_X^2/(\deg\cdot\mathrm{mass}_r)\)，其中 \(D_X=\dim\mathcal S\)，\(\deg\) 是各无穷位处 Bessel 系统的形式次数之积，\(\mathrm{mass}_r\) 是秩 \(r\) 的标准格的类的质量。则 (a) \(D\le\#\bar G\cdot\deg\cdot\mathrm{mass}_r\)；(b) \(e_0=g_0\otimes g_1\) 是 \(p_0,p_1\) 之上中心幂等元的张量积，\(1-g_i\) 在单位元处的系数实部至多为 \(b^{-8}/2\)；(c) \(e_0P\) 是误差为 \(5b^{-4}\) 的近等距；(d) \(\sum_{s\in\bar G}\|P^*sP\|^2\le(1+9b^{-4})\,\mathcal D_{\mathrm{main}}\)（[[second-moment]]）{{status:statement}}。

**定理 4（重数相等）。** 设 \(V,V'\) 是 \(E\) 上秩 \(r\) 的 Hermite 空间，符号使加倍的参数在每个无穷位处有间隙 \(\Delta\)。则在好形式上，离开层的分裂位处的每个 Hecke 算子在 \(V\) 与 \(V'\) 上有相同的迹，从而每个本征系统有相同的重数；特别地 \(D=\dim e_0\mathcal A(W_j)\)（\(1\le j\le m\)）；Rallis 内积公式中的级数在两边作为同一个 Hecke 代数元素作用（[[equal-multiplicities]]）{{status:statement}}。

**定理 5（Poincaré 级数与 Bessel 周期）。** 对可容许的填充数据，Poincaré 级数绝对收敛到所给类型与主层的形式；它们在 Petersson 内积中表示 Bessel 周期；\(P^*sP\) 的块是振幅和，即实位处 Bessel 函数的轨道积分在有理点上的和（[[unfolding-second-moment]]，[[filling-data]]）{{status:statement}}。

**定理 6（填充定理）。** 对可容许的填充数据，\(\sum_{s\in\bar G}\|P^*\rho(s)P\|^2\le(1+9b^{-4})\,\mathcal D_{\mathrm{main}}\)，\(\|P^*P-1\|^2\le b^{-12}D_X\)，并且 \(e_0P\) 是误差为 \(5b^{-4}\) 的近等距。证明把和分成单位元附近的主项与余项：主项的轨道和是 Kloosterman 和，由有限个位上的 Siegel 公式与一个对所有位的筛法估计；余项由轨道上的 Schur 检验与 Siegel 引理估计（[[energy-estimate]]，[[remaining-terms-bound]]，[[kloosterman-orbital]]，[[global-sieve]]）{{status:statement}}。

## 与其他块的接口

它从[酉群与 theta 对应](#/expert-unitary-theta)一块拿空间、源形式、目标形式与 Poincaré 映射的定义，交回定理 B，以及 \(W_j\) 与 \(Y_0\) 上重数相等（定理 4）：后者让定理 C 中单次提升 \(W_j\to V_j\) 的体积能用目标空间的维数 \(D\) 来量。它从[解析数论](#/expert-analytic)拿数据：\(b\) 远大于其他各量，所以二阶矩中 \(b^{-4}\) 量级的误差远小于 \(\varepsilon=(8b^2)^{-1}\)，定理 B 只损失维数的 \(4/b^2\)。附录中“大间隙的离散序列”的周期下界同时供这一块与定理 C 使用。

## 用到的标准结果

- 酉群的简单迹公式的比较：对只在实位处不同的两个酉群，带尖点分量的检验函数，Hecke 迹相同。这里用非常正则的离散序列的可积幂等核代替伪系数，要求 \(E\) 含 \(5040\) 次单位根且无穷位个数为偶数，没有截断，也没有内窥；轨道积分在椭圆集之外为零的 Selberg 原则也以这种形式证明（[[simple-trace-formula]]）{{status:statement}}。Poincaré 级数的内积沿双陪集的展开，即预迹公式（[[pretrace-formula]]）{{status:classical}}。
- 尖点核的形式是尖形式、快速衰减、在固定层上张成有限维空间；阿代尔约化理论，Mahler–Godement 判据，有限体积（[[automorphic-forms-adelic]]）{{status:classical}}。
- \(\mathrm U(p,q)\) 的离散序列：可积离散序列的系数是尖形式，最低 \(K\) 型与 Casimir 值决定系数，Harish-Chandra 的形式次数与 Schur 正交关系，Flensted-Jensen 的函数（[[discrete-series]]，[[unitary-groups-upq]]）{{status:classical}}。
- Bessel 周期与 Gan–Gross–Prasad 型的周期；Petersson 的 Poincaré 级数（[[bessel-periods]]）{{status:classical}}。
- 数域上的 Siegel 引理，Siegel 关于二次型的解析理论（[[siegel-lemma-number-fields]]）{{status:classical}}。
- 有限一般线性群的 Green 特征与 Plancherel 测度，用于“坏类型”的份额（[[green-characters]]）{{status:classical}}。

## 看起来新的地方

用 Poincaré 级数张成自守形式的空间、最小二阶矩与紧框架的联系，文件头说都是已知的。新的是把它做到误差 \(b^{-4}\) 的精度并对一族平移成立：Bessel 周期的展开到“项、胞腔与近项”的结构，主项的一侧 Poisson 求和与对所有位的筛法，两个标架在一个位处的局部带限，以及大间隙离散序列的周期下界；文件头为它们列出相对迹公式、Bessel 周期、Kloosterman 积分与轨道方法方面的相关工作（见出处）。迹公式的比较本身是文献中一个定理的变体（见上节）。

## 从哪里读起

背景在[U(p,q)、离散序列与 Poincaré 级数](#/book/a-bg-automorphic)（第 42 章）。然后是[二阶矩与张成定理](#/book/b-moment)（第 43 章）与[重数相等](#/book/b-multiplicities)（第 44 章）；二阶矩的证明在[实位处的 Bessel 函数](#/book/b-bessel)、[填充数据与二阶矩的展开](#/book/b-unfolding)、[余项](#/book/b-remaining)、[主项](#/book/b-mainterm)、[局部带限：一处的两个标架](#/book/b-frames)（第 45–49 章），离散序列的周期下界在[大间隙的离散序列](#/book/b-discrete)（第 50 章）。习题讲义中有一个模型：小指标的 Poincaré 级数由 Petersson 公式与 Bessel 函数的界近乎正交。

## 还没有可读证明的步骤

这一块的各步，习题讲义照录而不证：间隙条件下形式空间的有限维性；块恒等式与 Bessel 函数的各项估计；单位元附近的量与主量之间的两个不等式；哪些项保留下来，截断块的大小、同余节省与对的计数；开胞腔上的主项与 Bessel 子群的性质；重数相等背后的迹公式的比较。

除迹公式的比较外，主线文本第四部分与附录 A 写出了这些证明；所引的背景结果，即尖点形式的快速衰减与有限维性、Siegel 公式与有限一般线性群的特征，代码的文件头都给出了出处。迹公式的比较（定理 4 的输入）是[待读清单](#/expert-questions)的第 1 条：代码证明的是文献中一个定理的变体，主线文本只在附录中陈述它，不给证明。主线文本中张成与定理 B 的证明，本书对照代码精读过（[[mainline-text]]）：少数平移张成的计数没有写出所用的 \(\dim V\le\tfrac52\dim W\)，它由一个平移铺开的结论取 \(F=0\) 得到，所以不列入；其余证明还没有对照代码读过。本书相应的页面目前只读了陈述。

## 出处

- Lean，提交 `72fead10`：`New.IsNearIsometry`、`New.IsSpread`（定义），`New.Data.enough_forms`（定理 B），`New.Data.targetDim_le_card_mul_besselDegree_mul_mass`、`New.Data.isNearIsometry_e₀_comp_scaledPoincare`、`New.Data.sum_hilbertSchmidtNorm_scaledPoincare_sq_le`（定理 3），`New.Data.trace_heckeOnGood_eq` 与 `New.Data.finrank_goodForms_inf_eigenPart_eq`（定理 4），`New.trace_comparison`（迹的比较），`New.Data.isSpread_goodPoincare`（取 \(\varepsilon=(8b^2)^{-1}\) 的铺开）与 `New.Data.exists_le_finrank_iSup_range_normalizedPoincare`（定理 B 的证明：\(16\varepsilon=2/b^2\)，分歧的源形式再损失 \(2/b^2\)）。
- 文件头的文献说明：`New/Spanning/SecondMoment/SpanningTheorem.lean`（Petersson 1932；Benedetto–Fickus 2003；Muić 2010），`New/Spanning/Multiplicities/EqualMultiplicities.lean`（Harris–Labesse 2004；Labesse 2011），`Lib/Adelic/TraceFormula/TraceComparison.lean`（Labesse 2011，定理 5.4、5.5；Arthur–Clozel 1989；Harish-Chandra 1966），`New/Spanning/MainTerm/EnergyEstimate.lean` 与 `New/Spanning/RemainingTerms/Sum.lean`；汇总见 `INDEX.md`。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§2.5；第四部分：定理 22.2 与 22.3（第 157 页），定理 22.6（第 159 页），定理 23.2（第 161 页），定理 25.6（第 182 页），定理 26.7 与 26.8（第 190–191 页），定理 27.26（第 215 页），定理 28.17（第 230 页）；附录 A；附录 B 的迹公式部分（第 472 页）。
- 文件头所列的相关工作：Petersson（1932）、Benedetto–Fickus（2003）、Muić（2010）；Y. Liu（2014）、Michel–Ramakrishnan–Yang（2023）、Jacquet（2003，2004）、Nelson–Venkatesh（2021）。数域上的 Siegel 引理：Bombieri–Vaaler（1983）。
- 照录而未证的清单：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)），总览“What is taken on trust”一节，第六、第七与第九部分。
