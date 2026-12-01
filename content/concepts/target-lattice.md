## 陈述

取定可容许数据（[[sizes-of-data]]）。**目标空间**\(\mathcal T\)是酉群\(\mathrm U(Y_0)\)上主层的好形式构成的有限维内积空间（[[target-forms]]）。\(Y_0\)有\(\lfloor m/2\rfloor\)个负号，\(\mathrm U(Y_0)\)不是定的，所以这些形式没有明显的整结构；下面的扭转格经由定酉群\(\mathrm U(Y_m)\)上的提升给出它们的整性。对每个\(m\)重扭\(\xi\)（[[sizes-of-data]]，定义 3），\(\Theta_\xi\)是\(m\)次 theta 提升的链\(Y_0\to Y_1\to\dots\to Y_m\)，其中第\(j\)次提升用\(\xi^j\)扭转（[[lift-chain]]）。扭转格、它的整向量与体积\(Z(\xi)\)取[[twist-for-each-prime]]的定义 1 与定义 2，这里沿用那里的记号：空间\(V_\xi\)，映射\(\Theta_\xi\)，模\(\Lambda_{\xi,\iota}\)，以及坐标\(\operatorname{coord}\colon V_1\to\mathbb C^C\)，内积在其中有有理的正定矩阵\(\Gamma\)。素位\(\iota\mid\ell\)、共轭素位\(\bar\iota\)、绝对值\(|\cdot|_\iota\)与环\(\mathcal O_\iota\)见[[product-formula]]。

记\(G=\mathrm U(Y_m)\)，\(G(\mathbb Q)\)是它的有理点群，\(G(\mathbb A_f)\)是有限 adele 点群。空间\(Y_m\)是\(E\)上秩为\(n=r+mt<n_m\)的标准定 Hermite 空间，所以\(G(\mathbb Q)\)由满足\(\gamma^*\gamma=1\)的矩阵\(\gamma\in\mathrm{GL}_n(E)\)组成。对\(g\in G(\mathbb A_f)\)与\(\iota\mid\ell\)，\(g_\iota\)是\(g\)经\(\iota\)得到的\(\ell\)进矩阵。

**定义（目标形式的扭转格）。** \(\mathcal T\)上的扭转格\(L_{\mathcal T}\)由以下资料组成。

- 扭是\(m\)重扭，平凡扭记为\(1\)；\(\xi\)在\(\ell\)处**被允许**，当且仅当\(\ell\nmid\mathrm{Nm}\,Q(\xi)\)。
- \(V_\xi\)是\(G\)上层为\(K_\xi\)的代数模形式的空间（[[algebraic-modular-forms]]），这个层由\(G(\mathbb A_f)\)中在每个有限位为整、在选定位处（[[chosen-places]]）约化为\(1\)、在\(Q(\xi)\)的位处约化为分块上三角矩阵的元组成；特征由各次提升的驯顺特征在对角块上组成，权是链的最后一个空间的权。映射是\(\Theta_\xi\)。
- \(\Lambda_{\xi,\iota}\)由在\(\iota\)处为整的形式组成：对每个\(g\)，向量\(\rho(g_\iota)^{-1}\,\iota(\varphi(g))\)的坐标都在\(\mathcal O_\iota\)中，其中\(\rho\)是权所对应的 Weyl 模。
- \(C\)是由类\(c\in G(\mathbb Q)\backslash G(\mathbb A_f)/K_1\)与 Weyl 模标准基的指标组成的对的集合；\(\operatorname{coord}(\varphi)\)列出形式在各类的取定代表元\(g_c\)处的值\(\varphi(g_c)\)的坐标；\(\Gamma\)是分块对角的，每个类一块，每块都是 Weyl 模的不变型的 Gram 矩阵\(G_W\)。

**命题。**

- (a) 上面的资料构成一个扭转格：对任何\(m\)重扭\(\xi\)、任何素位\(\iota\)、\(\varphi\in\Lambda_{\xi,\bar\iota}\)与\(\varphi'\in\Lambda_{\xi,\iota}\)，\(|\langle\varphi,\varphi'\rangle|_\iota\le1\)；对\(\varphi,\varphi'\in V_1\)，\(\langle\varphi,\varphi'\rangle=\sum_c\varphi(g_c)^*G_W\varphi'(g_c)=\operatorname{coord}(\varphi)^*\,\Gamma\,\operatorname{coord}(\varphi')\)，并且\(\Gamma\)是有理的正定矩阵。
- (b) \(y\in\mathcal T\)在\(\iota\mid\ell\)处为整，当且仅当对每个满足\(\ell\nmid\mathrm{Nm}\,Q(\xi)\)的\(m\)重扭\(\xi\)，\(\Theta_\xi y\in\Lambda_{\xi,\iota}\)。
- (c) 对\(y\in\mathcal T\)与\(\sigma\in\operatorname{Aut}\mathbb C\)，\(\|\Theta_1y\|_\sigma^2=\sum_c\|\sigma(\Theta_1y(g_c))\|_{G_W}^2\)，其中\(\|v\|_{G_W}^2=v^*G_Wv\)；这就是代数模形式\(\Theta_1y\)的\(\sigma\)范数的平方。

*与这个格一起使用的一个输入。* 每个\(\Theta_\xi\)都是单射，所以\(Z(\xi)=\det(\Theta_\xi^*\Theta_\xi)\)是正实数（[[twist-for-each-prime]]的引理 4）。在定理 C 的证明中把[[twist-for-each-prime]]的定理 3 用于\(L_{\mathcal T}\)时（[[proof-of-theorem-c]]），这就是那里的假设 1。它陈述在[[chain-norm-factorisation]]，本书不证明：Liu（命题 20.6）经由链的范数分解论证，这个分解把\(\|\Theta_\xi y\|^2\)写成一些非零常数之积乘以\(\|y\|^2\)；代码的论证见出处。

[[main-inequality]]中的指标与协体积，以及定理 C，都是相对于这个格说的：协体积只读平凡扭的提升\(\Theta_1\)（由 (c)），整性则在每个素数\(\ell\)处由所有在\(\ell\)处被允许的扭一起决定（由 (b)）。

## 证明

**引理 0（经典）。** 对层为\(K\)的代数模形式\(\varphi,\varphi'\)，
\[
\langle\varphi,\varphi'\rangle=\sum_c\frac{\varphi(g_c)^*G_W\varphi'(g_c)}{\#\operatorname{St}_c},\qquad\|\varphi\|_\sigma^2=\sum_c\frac{\|\sigma(\varphi(g_c))\|_{G_W}^2}{\#\operatorname{St}_c},
\]
其中\(\operatorname{St}_c=G(\mathbb Q)\cap g_cKg_c^{-1}\)是有限群；Weyl 模的 Gram 矩阵\(G_W\)是整的、正定的，并且是反变的：对每个可逆矩阵\(A\)，\(\rho(A^{\mathsf T})^{\mathsf T}G_W=G_W\rho(A)\)。

带权\(1/\#\operatorname{St}_c\)的内积公式是代数模形式上的标准内积；\(G_W\)的这些性质是整 Weyl 模上反变型的性质。两者都是经典结果，本书不证明（见出处）。

**引理 1**（Minkowski 型）。对每个\(m\)重扭\(\xi\)与每个\(g\in G(\mathbb A_f)\)，群\(G(\mathbb Q)\cap gK_\xi g^{-1}\)是平凡的。

*证明。* 由于\(q_1d\mid p_0-1\)（[[sizes-of-data]]，定理 4）且\(E\subseteq\mathbb Q(\zeta_{q_1d})\)，素数\(p_0\)在\(E\)中完全分裂（[[cyclotomic-fields]]，定理 1 (b)）；\(p_0\)之上的选定位是其中的\(f\)个位\(w_1,\dots,w_f\)，两两不共轭，范数都是\(p_0\)（[[chosen-places]]）。设\(\gamma\in G(\mathbb Q)\cap gK_\xi g^{-1}\)，\(k=g^{-1}\gamma g\in K_\xi\)。数\(\operatorname{tr}\gamma=\operatorname{tr}k\)属于\(E\)，且在每个有限位处为整，所以属于\(\mathcal O_E\)；又因为\(k\)在每个\(w_i\)处约化为\(1\)，\(\operatorname{tr}\gamma-n=\operatorname{tr}(k-1)\)属于每个\(w_i\)，从而属于范数为\(p_0^{\,f}\)的理想\(\mathfrak a=w_1\cdots w_f\)。因为\(E\)是 CM 域，每个嵌入\(\sigma\colon E\to\mathbb C\)都与复共轭交换，所以\(\sigma(\gamma)\)是酉矩阵，它的元素的绝对值至多为\(1\)；于是\(|\sigma(\operatorname{tr}\gamma-n)|\le\sum_i|\sigma(\gamma_{ii})-1|\le2n\)。若\(\operatorname{tr}\gamma\ne n\)，则\(\mathfrak a\)整除由\(\operatorname{tr}\gamma-n\)生成的理想，而\([E:\mathbb Q]=2f\)，所以
\[
p_0^{\,f}=N\mathfrak a\le\bigl|N_{E/\mathbb Q}(\operatorname{tr}\gamma-n)\bigr|=\prod_\sigma|\sigma(\operatorname{tr}\gamma-n)|\le(2n)^{2f}.
\]
但\(n<n_m\le e^{12}x^{5.5}\)，所以\((2n)^2\le4e^{24}x^{11}<b^{10}\le p_0\)（[[sizes-of-data]]，定理 4），矛盾。所以\(\operatorname{tr}\gamma=n\)。在任一嵌入\(\sigma\)处，\(\sigma(\gamma)-1\)的各元素的绝对值平方之和是
\[
\operatorname{tr}\bigl((\sigma(\gamma)-1)^*(\sigma(\gamma)-1)\bigr)=2n-2\operatorname{Re}\sigma(\operatorname{tr}\gamma)=0,
\]
所以\(\gamma=1\)。\(\blacksquare\)

*(a) 的证明。* 层\(K_1\)是平凡扭的\(K_\xi\)，所以由引理 1，每个\(\#\operatorname{St}_c\)都是\(1\)，这就给出\(V_1\)上内积的公式；\(\Gamma\)是有理的正定矩阵，因为\(G_W\)是。对整性，固定\(g\)，记\(A=g_\iota\)。因为\(g\)是酉的，\(g^{-1}\)经\(\bar\iota\)得到的矩阵是\(A^{\mathsf T}\)，于是由假设，\(v=\rho(A^{\mathsf T})\,\bar\iota(\varphi(g))\)与\(v'=\rho(A)^{-1}\iota(\varphi'(g))\)的坐标都在\(\mathcal O_\iota\)中。由反变性，\(\rho(A^{\mathsf T})^{\mathsf T}G_W\rho(A)^{-1}=G_W\)，所以
\[
v^{\mathsf T}G_W\,v'=\bar\iota(\varphi(g))^{\mathsf T}\rho(A^{\mathsf T})^{\mathsf T}G_W\rho(A)^{-1}\iota(\varphi'(g))=\iota\bigl(\varphi(g)^*G_W\varphi'(g)\bigr),
\]
而因为\(G_W\)是整的，左边属于\(\mathcal O_\iota\)。对类求和（由引理 1，每个\(\#\operatorname{St}_c\)都是\(1\)），\(\langle\varphi,\varphi'\rangle\)属于\(\mathcal O_\iota\)，即\(|\langle\varphi,\varphi'\rangle|_\iota\le1\)。这里没有用到\(\xi\)被允许。

*(b) 的证明。* 这是扭转格的整向量的定义（[[twist-for-each-prime]]，定义 1），取\(L_{\mathcal T}\)的允许关系。

*(c) 的证明。* 按定义，\(\|\Theta_1y\|_\sigma^2=(\sigma\Theta_1y)^*\,\Gamma\,(\sigma\Theta_1y)\)，对分块对角的\(\Gamma\)，它就是\(\sum_c\|\sigma(\Theta_1y(g_c))\|_{G_W}^2\)。由引理 1，每个\(\#\operatorname{St}_c\)都是\(1\)，所以这就是\(\Theta_1y\)的\(\sigma\)范数的平方。\(\blacksquare\)

## 出处

- 引理 0：B. H. Gross，*Algebraic modular forms*，Israel J. Math. 113（1999），层为\(K\)的形式上带权\(1/\#\operatorname{St}_c\)的内积；J. C. Jantzen，*Representations of Algebraic Groups*，第 2 版（2003），第 II 部分第 8 章，Weyl 模上的反变型及其整形式。
- Lean，commit `72fead10`：`New.Data.targetLattice`（定义；`norm_inner_le_one` 与 `inner_eq` 两个字段是 (a)），`New.Data.mem_integralVectors_targetLattice`（(b)），`New.Data.normSqAt_targetLattice`（(c)），`New.Data.volume_targetLattice` 与 `New.Data.injective_lift_targetLattice`（上述输入），在 `New/Reduction/IntegralTargetForms.lean`。引理 1：`New.Data.classAut_lastResidueLevel_eq_bot`，经由 `New.Data.levelOf_lastResidueLevel_le_chosenLevel` 与 `New.Data.classAut_eq_bot_of_le_chosenLevel`（`New/UpperBound/Objects/LiftChains.lean`），后者用到 `New.Variety.classAut_eq_bot` 与 `New.Variety.eq_one_of_reduceAt_eq_one`（`Lib/Shimura/HeckeTower/HeckeData.lean`）。代码要求这些位的范数之积大于\((2n)^{[E:\mathbb Q]}\)，并验证\((8n_m)^2<p_0\)，这对秩至多为\(4n_m\)的情形都适用；\(Y_m\)的秩至多为\(n_m\)（`New.Data.card_Y_le`），\(p_0\)之上的选定位共\(f\)个（`New.Data.card_chosenPlace`）。与上文的证明一样，代码用的是\(\gamma\)对一个定型是酉的，而不是它有有限阶。整性与坐标：`New.LevelPlaces.LevelForm.integralForms`，`New.LevelPlaces.LevelForm.norm_nsmul_inner_le_one`，`New.gramForm_mem_embValRing`，`New.LevelPlaces.LevelForm.inner_eq_valueCoord`，`New.LevelPlaces.LevelForm.normSqAt_eq_re_valueCoord`，`New.LevelPlaces.LevelForm.posDef_valueMetric`（`Lib/Adelic/AutomorphicForms/PAdicGauge.lean`）。上述输入：`New.Data.lowerChainAtLevel_injective`（`New/Determinant/Chain/ChainNorms.lean`），它由提升链的单射性推出\(\Theta_\xi\)的单射性，以及 `New.Data.chainDeterminant_pos`（`New/Determinant/Chain/NormOfChain.lean`）。扭转格的结构：`New.TwistedLattice`（`New/Reduction/Lattices/TwistedLattice.lean`）。\(Y_0\)的负号个数：`New.Data.negCount_gridSigns`（`New/UpperBound/Objects/Parameters.lean`）；`New/Reduction/IntegralTargetForms.lean` 的文件头说目标形式没有明显的整结构，所以按其提升定义整性。陈述已与这些声明对照。
- Liu，*The Rhythm of Primes*，§20.4（第 141 页），命题 20.6 及其证明；本页依循它。引理 1 是引理 16.3（定酉群的 Minkowski 引理，第 91 页），用法同命题 16.2 的证明。扭转格的定义：§7.3，定义 7.7（第 26 页）。§9.2 开头有目标与扭的简述。
- 引理 1 是 Minkowski 1887 年关于\(\mathrm{GL}_n(\mathbb Z)\)的有限子群的引理及其数域上推广的酉形式（[[minkowski-finite-subgroups]]）。
