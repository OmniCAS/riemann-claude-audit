## 陈述

### 形变

设 \(\mathcal O\) 是 \(\mathbb Q_\ell\) 的有限扩张的整数环，剩余域为 \(k\)；\(\mathrm{CNL}_{\mathcal O}\) 是剩余域为 \(k\) 的完备局部 Noether \(\mathcal O\) 代数的范畴。设 \(\Gamma\) 是满足 \(\ell\) 有限性条件的射有限群，例如 \(G_{F,S}\)（数域 \(F\) 在有限位集 \(S\) 外不分歧的最大扩张的 Galois 群），\(\bar r\colon\Gamma\to\mathrm{GL}_n(k)\) 连续（[[l-adic-galois-representations]]）。\(\bar r\) 到 \(A\in\mathrm{CNL}_{\mathcal O}\) 的**提升**是约化为 \(\bar r\) 的连续表示 \(r\colon\Gamma\to\mathrm{GL}_n(A)\)；**形变**是提升在 \(\ker(\mathrm{GL}_n(A)\to\mathrm{GL}_n(k))\) 共轭下的等价类。

定理（Mazur）。若 \(\operatorname{End}_{k[\Gamma]}(\bar r)=k\)（例如 \(\bar r\) 绝对不可约），形变函子由一个**泛形变环** \(R^{\mathrm{univ}}\in\mathrm{CNL}_{\mathcal O}\) 表示。它的约化切空间是 \(H^1(\Gamma,\operatorname{ad}\bar r)\)，障碍落在 \(H^2(\Gamma,\operatorname{ad}\bar r)\) 中。

在 \(S\) 的各位处加上局部条件（不分歧、极小、给定 Hodge–Tate 权的晶体、普通等）得到商环 \(R^{\mathrm{cond}}\)；它的切空间是带相应局部条件的 Selmer 群 \(H^1_{\mathrm{cond}}(F,\operatorname{ad}\bar r)\)（[[selmer-groups]]）。

### \(R=\mathbb T\)

设 \(\bar r\) 来自某个自守形式，\(\mathbb T\) 是作用在适当水平与权的自守形式空间上的 Hecke 代数，在 \(\bar r\) 对应的极大理想 \(\mathfrak m\) 处局部化（[[hecke-operators]]）。特征形式的 Galois 表示与局部–整体相容给出满射 \(R^{\mathrm{cond}}\twoheadrightarrow\mathbb T_{\mathfrak m}\)。**\(R=\mathbb T\) 定理**断言这是同构。它的推论是：满足局部条件、取值于 \(\bar{\mathbb Q}_\ell\) 的每个提升都经过 \(\mathbb T_{\mathfrak m}\)，即都是自守的。Wiles 与 Taylor–Wiles 对 \(\mathrm{GL}_2/\mathbb Q\) 证明了它；证明的核心是 **Taylor–Wiles 补丁**：取一族辅助素数 \(q\equiv1\pmod{\ell^N}\)，在这些素数处放开水平，得到在幂级数环上的一族模，用维数与深度的比较把 \(R\) 与 \(\mathbb T\) 同时“补”成自由模。Kisin 用带标架的局部形变环推广了这一方法。

### 自守性提升

定理的典型形状。设 \(E\) 是 CM 域，\(\ell\) 是奇素数，\(r\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) 连续、不可约、极化、几乎处处不分歧，在 \(\ell\) 上方晶体（或潜可对角化）且 Hodge–Tate 权正则；剩余表示在 \(G_{E(\zeta_\ell)}\) 上的像是“充分的”（大像条件）；并且 \(\bar r\cong\bar r_{\ell,\iota}(\pi)\) 对某个正则代数共轭自对偶尖表示 \(\pi\) 成立，局部条件相容。则 \(r\) 是自守的（[[galois-reps-automorphic]]）。大像条件排除了剩余可约的 \(\bar r\)；那一情形见 [[residually-reducible-automorphy]]。

## 例子

一维的情形。取 \(\ell\) 为奇素数，\(\Gamma=G_{\mathbb Q,\{\ell\}}\)，\(\bar r\) 是平凡特征。到 \(A\) 的形变是连续特征 \(\Gamma\to1+\mathfrak m_A\)，所以经过 \(\Gamma^{\mathrm{ab}}\) 的最大 pro-\(\ell\) 商。由 Kronecker–Weber 定理，\(\Gamma^{\mathrm{ab}}=\operatorname{Gal}(\mathbb Q(\mu_{\ell^\infty})/\mathbb Q)\cong\mathbb Z_\ell^\times=\mu_{\ell-1}\times(1+\ell\mathbb Z_\ell)\)，它的 pro-\(\ell\) 部分是 \(1+\ell\mathbb Z_\ell\cong\mathbb Z_\ell\)。于是
\[
R^{\mathrm{univ}}=\mathcal O\llbracket 1+\ell\mathbb Z_\ell\rrbracket \cong\mathcal O\llbracket T\rrbracket ,\qquad T=[1+\ell]-1,
\]
切空间 \(H^1(\Gamma,k)=\operatorname{Hom}(\Gamma,k)\) 是一维的，对应唯一的分圆 \(\mathbb Z_\ell\) 扩张。另一边，\(\mathrm{GL}_1\) 的“自守形式”是在 \(\ell\) 外不分歧的 Hecke 特征，它们的 Hecke 代数也是这个 Iwasawa 代数：一维的 \(R=\mathbb T\) 就是类域论。

## 在本问题中的作用

这条路线在 \(\text{Ш}\) 的加部用到这一页的方法，方向与经典用法相反：不是用 \(R=\mathbb T\) 证明某个表示是自守的，而是用“形变环的每个点都是自守的”来界定 Selmer 群的长度。虚二次域上三维、剩余为 Eisenstein 型的表示的 \(R=\mathbb T\) 型陈述 (RT3) 进入计数 (CV)；同一条定理还给出一个伴随陈述：对主要情形（情形一）的形变数据，形变环的端点有限并且是自守的，它进入单特征同余 (OC)（[[r-equals-t-rt3]]、[[one-character-congruence-oc]]）。另外两种情形需要 \(\mathrm{GSp}_4\) 值形变环的不可约点都是自守的（[[gsp4-automorphy-sp4]]）；这些都属于承重点 (D)（[[load-bearing-d-sha-plus]]）。构造弱局部–整体陈述 (LG) 时只走“自守到 Galois”的方向，不用自守性提升（[[lg-construction-architecture]]）。

## 出处

- 形变理论：Mazur 1989。\(R=\mathbb T\) 与补丁：Wiles 1995；Taylor–Wiles 1995；Kisin 2009（Ann. of Math.）；综述：Darmon–Diamond–Taylor 1995。
- 自守性提升：Clozel–Harris–Taylor 2008；Taylor 2008；Thorne 2012（充分像）。
- paper-adriazola-route §4.6（三维剩余可约情形的证明所用的工具）；paper-rubinstein-zeta §III.9（主要情形需要 \(R=\mathbb T\) 型的比较）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/AdjointLiftingOfCohomology.lean`（`adjoint_lifting_of_cohomology`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/PublishedHypothesesFromPatching.lean`（`published_hypotheses_from_patching_alt`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/WeilGroupCharacters/UniversalOrdinaryDeterminantRing.lean`（`P3core`）。
