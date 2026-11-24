## 陈述

记号同 [[plus-part-to-characters]] 与 [[case-split]]，\(\Psi=\eta\chi_{\mathrm{cyc}}^i\)。

### 情形 \(\mathrm{II}\)、\(\mathrm{III}\) 的形变数据

在情形 \(\mathrm{II}\) 与 \(\mathrm{III}\) 中 \((\ell-1)\mid2i\) 或 \(\ell\in B_\psi\)，\(\bar\Psi^2\) 可能在 \(\ell\) 处不分歧，三维的 \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\) 不再处于一般位置（[[case-split]]）。路线改用 \(\mathbb Q\) 上取值于 \(\mathrm{GSp}_4\) 的四维表示。一组**形变数据** \(D\) 记录：扭 \(i\)、特征 \(\eta\)、一个辅助特征 \(\xi=\xi_0\xi'\)、一组允许分歧的素数 \(S\) 与若干选定的 Galois 元；由 \(\Psi\) 与 \(\xi\) 组成四个特征的直和作为剩余表示，\(D\) 的点是它取值于 \(\mathrm{GSp}_4\) 的提升。在情形 \(\mathrm{II}\)，\(\xi_0=1\)，\(\xi'\) 是模 \(2^{n}\) 的本原奇特征，\(S\) 是 \(2\ell N_h\) 的素因子；在情形 \(\mathrm{III}\)，\(\xi_0\) 是模 \(p_1\)、阶等于 \(\operatorname{ord}\eta\) 的特征（\(p_1\equiv1\) 模 \(o\) 的奇部正是为了它存在），\(S\) 是 \(2\ell N_hp_1\) 的素因子。\(n\) 由 \(\ell\)、\(N_h\) 与 \(\eta\) 显式给出。

### 陈述 (Sp4)

对 \(t\) 大的宿主数据、奇素数 \(\ell\)、\(0<i<t\)、情形 \(\mathrm{II}\) 或 \(\mathrm{III}\) 中的 \((\ell,i,\eta)\)，以及每组相应情形的“好”形变数据 \(D\)：

1. 形变环的权零部分在 \(\mathcal O\) 上有限；
2. 没有像为分块对角、并且张满第一块全矩阵代数的可约点；
3. 存在 \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，使每个不可约的 \(\bar{\mathbb Q}_\ell\) 点 \(r\) 都是自守的：对每个使 \(r\) 保持不可约的虚二次域 \(K\)，\(r|_{G_K}\) 附于 \(\mathrm{GL}_4(\mathbb A_K)\) 的一个正则代数尖自守表示。

### 推出 \((\mathrm{CII})\wedge(\mathrm{CIII})\)

命题。扩展假设表 \(H'\)（[[lg-to-counting-chain]]）、有效有限性 (K)（[[effective-finiteness-k]]）与 (Sp4) 推出计数 (CII) 与 (CIII)：存在 \(C\)，使情形 \(\mathrm{II}\)、\(\mathrm{III}\) 中每个特征有 \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^C\)（[[pointwise-plus-bound]]）。

(Sp4) 与这个命题在代码中都是定理，(Sp4) 本身也由 \(H'\) 推出 {{status:code-review}}。

## 证明

没有可读的书面证明。下面是机制与追踪的情况。

命题的形状与情形 \(\mathrm{I}\) 相同（[[one-character-congruence-oc]]）：Selmer 类给出剩余可约表示的非平凡形变；若形变环有限、可约点不吸收这些形变（第 2 条），并且一切不可约点自守（第 3 条），Selmer 长度就被自守点上迹与 Eisenstein 迹之差的赋值控制，后者由自守形式的个数与 (K) 界住。辅助特征 \(\xi\) 的作用是把重合的剩余特征分开：在情形 \(\mathrm{III}\)，\(\xi_0\) 的阶与 \(\eta\) 相同，导子 \(p_1\) 与一切相关素数互素。每个特征的界只是 \((\ell N_h i)^C\)：这两种情形只出现在 \((\ell-1)\mid2i\)（于是 \(\ell\le2i+1\)）或 \(\ell\in B_\psi\) 时，对每个 \(i\le t\) 至多有 \(2t+|B_\psi|\) 个这样的素数，个数关于 \(t\) 是多项式，由外和与内和吸收；不需要像情形 \(\mathrm{I}\) 那样对一切 \(\ell\) 同时求和的界。

从代码中各引理的陈述看，(Sp4) 的证明是这样组织的：特征 \(\ell\) 中的 Hida 族有常值的伪特征；自守性沿不可约曲线在形变环的极小素理想之间传播，靠可约轨迹的维数界与关系个数由整体 Euler 示性数控制的环的表示；维数界来自切空间的界、沿余特征退化到分裂点与奇根的计数；辅助位处的框架条件由 Chebotarev 密度定理给出。这一层（秩四论证的小叶子与拼接引理）没有读完。

## 例子

\(\psi=1\) 时情形 \(\mathrm{III}\) 是空的（[[case-split]] 的例子），只剩情形 \(\mathrm{II}\)。在 [[pointwise-plus-bound]] 的小宿主（\(N_h=4048\)，\(t=4\)）中，(CII) 用于 \((\ell,i)=(5,2)\) 的 \(7\) 个非平凡偶特征，以及 \(\ell\in\{3,7\}\)、\(i=2,3\) 时的非平凡特征。以 \((5,2)\) 为例：\(\omega^4=1\)，所以 \(\bar\Psi=\bar\eta\omega^2\)，\(\bar\Psi^2=\bar\eta^2\)；对 \(2\) 阶的 \(\eta\)，\(\bar\Psi^2=1\)，三维剩余表示 \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\) 中 \(\bar\Psi=\bar\Psi^{-1}\)，情形 \(\mathrm{I}\) 的“一般位置”失效，这就是需要秩四的原因。

## 在本问题中的作用

\((\mathrm{CII})\wedge(\mathrm{CIII})\) 进入外和（\((\ell-1)\mid2i\) 的有限个素数）与内和（\(B_\psi\) 的素数）（[[pointwise-plus-bound]]），从而进入加部界 (P)（[[plus-part-bound-p]]）。(Sp4) 是承重点 (D) 的一部分（[[load-bearing-d-sha-plus]]）。

与文献的对照。\(\mathrm{GSp}_4\) 尖表示的 Galois 表示由 Taylor、Laumon 与 Weissauer 构造（[[residually-reducible-automorphy]]）；Skinner–Urban 用 \(\mathrm{GSp}_4\) 与 \(\mathrm U(2,2)\) 上的 Eisenstein 同余构造 Selmer 类，给出下界。(Sp4) 要的是相反方向：剩余为四个特征之和的 \(\mathrm{GSp}_4\) 值表示的自守性提升，并且对一切不可约点、在一切保持不可约的虚二次域上成立。没有找到对应的已发表定理，它看来是新的陈述。

## 出处

- paper-jaswal-zenodo §5.2（秩四输入：\(\mathbb Q\) 上四个特征之和的 \(\mathrm{GSp}_4\) 值提升的形变问题；系数代数有限、一个对角块的真张成、不可约点在保持不可约的虚二次域上附于 \(\mathrm{GL}_4\) 的正则代数尖表示；由与计数相同的假设束证明）。
- paper-rubinstein-zeta §III.9.4（分解表中情形 \(\mathrm{II}\)、\(\mathrm{III}\) 的一行：“not identified”；\(\zeta\) 的情形 \(\mathrm{III}\) 为空；最终定理依赖 SymplecticFourImageDense 而不依赖 Sp4In），列表 (C)。
- paper-adriazola-route §4.6（秩四：特征 \(\ell\) 中的 Hida 族、沿不可约曲线传播自守性、可约轨迹的维数界 \(\dim\mathrm{Tan}\le d+20C\)、Chebotarev），§1.3（内部包 PC-7：秩四自守性论证与拼接引理中的小叶子尚未读完）。
- Taylor 1991；Laumon 2005；Weissauer 2005；Skinner–Urban 2006, 2014。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`ModularityArgument/ThresholdArguments/DenseThresholdCases/IsAut4.lean`（`SymplecticFourImageDense`、`IsAut4Alt`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/Sp4In0.lean`（`sp4In0_alt`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/AdjointLiftingOfCohomology.lean`（`countII_and_countIII_of_printsH_of_sp4In`）；`AutomorphicCases/SymplecticGSp4.lean`（`OfChar`、`OfCase`、`Sp4In`，后者不在最终路线上）；`SymplecticGSp4/DecompSigmaOrd.lean`（`Raw`、`Raw.Fin0`、`Raw.NoEnd`、`Raw.AllIrr`）；`HeightAndVanishing/Counts.lean`（`CountII`、`CountIII`）。
