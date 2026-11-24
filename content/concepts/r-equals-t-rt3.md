## 陈述

记号同 [[plus-part-to-characters]]，\(\Psi=\eta\chi_{\mathrm{cyc}}^i\)。

### 宿主框架与 (RT3)

设 \(K=\mathbb Q(\sqrt{-1})\)，\(S\) 是整除 \(\ell N\) 的素位（连同无穷位）构成的集合，\(\Gamma_S\) 是 \(G_{\mathbb Q}\) 在 \(S\) 之外不分歧的商。考虑取值于 \(\mathrm{GL}_3\rtimes\{\pm1\}\) 的表示：这是把 \(G_K\) 的共轭自对偶三维表示延拓到 \(G_{\mathbb Q}\) 所用的群，符号部分经 \(K\) 的二次特征 \(\chi_4\) 给出。一个**宿主框架**是这样的形变问题：剩余对象是 Eisenstein 型的 \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\)，带有 \(S\) 中各位处选定的分解群与局部条件，以及一个复共轭元（[[l-adic-galois-representations]]）。点按剩余结构分型；\(\mathrm{I}\) 型点是剩余结构与情形 \(\mathrm{I}\) 中由 Selmer 类得到的结构相同的点。

(RT3)：对奇素数 \(\ell\)、\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)、系数环 \(\mathcal O\)、\(N\)、\(i\)、\(\eta\) 与满足宿主条件的数据，以及每个宿主框架，存在一个**标记元** \(g_1\in\Gamma_S\)，使得对每个泛形变 \((R,u)\)：

1. \(R\) 的权零部分在 \(\mathcal O\) 上有限；
2. 每个 \(\mathrm{I}\) 型 \(\bar{\mathbb Q}_\ell\) 点 \(r\) 都是自守的：\(r|_{G_K}\) 扭以 \(\chi_{\mathrm{cyc}}^{-1}\) 后附于 \(\mathrm{GL}_3(\mathbb A_K)\) 的正则代数共轭自对偶尖表示。

这是 \(R=\mathbb T\) 型的结论：形变环有限，并且它的 \(\mathrm{I}\) 型点都来自自守表示（[[r-equals-t]]）。代码中同一个定理同时给出一个姊妹陈述：对情形 \(\mathrm{I}\) 的形变数据，存在标记元，使“端点”有限且在秩三与秩二上自守；它经“带不分歧系数的自守性”进入 (OC)（[[one-character-congruence-oc]]）。

### 推出 (CV)

命题。扩展假设表 \(H'\)（[[lg-to-counting-chain]]）、有效有限性 (K)（[[effective-finiteness-k]]）与 (RT3) 推出计数 (CV)：存在 \(C\)，使得对 \(t\) 大的宿主数据、\(\ell\in B_\psi\)、\(i=1\) 与 \(R_1(\ell,\eta)\le2^{c_2(\eta)}\) 的 \(\eta\in X_1\)，\(\log\ell\cdot V(1,\eta)\le(\ell N_h)^C\)。

另一支 \(2^{c_2(\eta)}<R_1(\ell,\eta)\) 是 \((\mathrm C'\mathrm V)\)，只用 (K) 与 Poitou–Tate 对偶，在 [[pointwise-plus-bound]] 的命题 2 中证明。(RT3) 与这个命题在代码中都是定理 {{status:code-review}}。

## 证明

没有可读的书面证明。代码中 (CV) 的推导用到：由 (RT3) 得到的一个酉群提升陈述；局部有限性、局部 Tate 对偶、局部与整体 Euler 示性数、整体有限性与 Poitou–Tate 对偶（[[poitou-tate-duality]]）；由 (K) 得到的宿主域上的消失陈述；一个关于 Bernoulli 数剩余非零的陈述；以及从 \(H'\) 得到的宿主刚性与宿主计数。这些证明都没有读。

从代码中各引理的陈述看，(RT3) 的证明是这样组织的：一阶形变由带显式局部条件的 Greenberg–Wiles 公式界住（[[selmer-groups]]），经计数与 Artin–Rees 引理过渡到极限；剩余可约的情形用 Bellaïche–Chenevier 意义下的广义矩阵代数；一阶界来自 Mazur 用障碍理论给出的形变环表示与 Euler 示性数不等式 \(h^2+h^0+2d\le h^1\)，它给出 \(b+2+2d\le a+2g\)；框架条件所需的辅助位由 Chebotarev 密度定理给出。这些是秩三陈述的假设所在。拼接引理的小叶子没有读完。

## 例子

情形 \(\mathrm{V}\) 中两支的分界。取 \(\psi=1\)，\(B_\psi=\{3,7\}\)。对 \(\ell=3\)：\(\theta'\) 的阶至多为 \(2\)，\(f\) 是 \(3\) 模 \(4\) 的阶 \(2\)，\(n_0=v_2(3^2-1)=3\)，\(R_1=16\cdot3^2\cdot4^3=9216\)，所以 (CV) 处理 \(2\) 分量导子至少为 \(2^{14}\) 的特征。对 \(\ell=7\)：\(n_0=v_2(7^2-1)=4\)，\(R_1=16\cdot7^2\cdot4^4=200704\)，门槛是 \(2^{18}\)。\(\chi\) 域的 \(2\) 部分导子可到 \(2^{e+2}\)，而窗口上 \(2^e\approx x^{2+8\varepsilon}\)，所以绝大多数特征落在 (CV) 一支，\((\mathrm C'\mathrm V)\) 只处理 \(2\) 部分导子有界的有限个特征。

## 在本问题中的作用

(CV) 进入内和（[[pointwise-plus-bound]] 的命题 4），从而进入加部界 (P)（[[plus-part-bound-p]]）；(RT3) 与它的姊妹陈述是承重点 (D) 中“剩余可约自守性提升”的秩三部分（[[load-bearing-d-sha-plus]]）。

与文献的对照。剩余可约的自守性提升，\(\mathrm{GL}_2\) 上有 Skinner–Wiles；CM 域上 \(\mathrm{GL}_n\) 有 Thorne 的定理，它处理剩余表示半单化为两个绝对不可约的共轭自对偶成分之和、在 \(\ell\) 处 ordinary 并满足若干 Selmer 群条件的情形（[[residually-reducible-automorphy]]）。(RT3) 的剩余表示有三个一维成分 \(1,\bar\Psi,\bar\Psi^{-1}\)；Bellaïche–Chenevier 在 \(\mathrm U(3)\) 上研究的正是这种剩余结构，但用它构造 Selmer 类。是否有已发表的定理覆盖 (RT3) 所需的情形，没有判定。

## 出处

- paper-adriazola-route §4.6（一阶形变的 Greenberg–Wiles 界、Mazur 的表示、广义矩阵代数、Chebotarev；秩三陈述的假设；\(b+2+2d\le a+2g\)），§1.3（内部包 PC-7 中拼接引理的小叶子）。
- paper-jaswal-zenodo §5.2（情形 \(\mathrm{V}\) 的两支：酉群提升与 Lemma K）。
- paper-rubinstein-zeta §III.9.4（CountV 与 CountII 同形，另有一个未抄录的条件；情形 \(\mathrm{I}\) 需要形变环与 Hecke 代数的比较）。
- Skinner–Wiles 1999；Thorne 2015（J. Amer. Math. Soc.）；Bellaïche–Chenevier 2009（Astérisque 324）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`ModularityArgument/ThresholdArguments/DenseThresholdCases/ThmS6CoreS.lean`（`ThmS6Core_s`、`ThmS6_s`、`BPrime_s`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/AutEnd3AltAlt.lean`（`GdEndAlt`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/DnEndsTop.lean`（`ends0_alt`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/CohInp.lean`（`automorphyUnramified_of_litN_of_gdEnd`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/LinkedUnlE.lean`（`count_v_of_printed_bound_k_reduced_unitary_lift`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/AfBridge.lean`（`AutOnAlt`）；`UnitaryThreeDeformations/IsHostFrame.lean`（`IsHostFrame`、`eta4`）；`AutomorphicCases/AutomorphyClauseStatement.lean`（`IsQi`）；`UnitaryThreeGroups/UnitaryThreeReflectionRight.lean`（`GG`：\(\mathrm{GL}_m\rtimes\{\pm1\}\)）；`WeilGroupCharacters/UniversalOrdinaryDeterminantRing.lean`（`P3core`）；`HeightAndVanishing/Counts.lean`（`CountV`、`CountVs`）；`HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean`（`Host.R1`、`c2`、`n0`）。
