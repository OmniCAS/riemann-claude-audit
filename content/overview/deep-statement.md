五条最终陈述的证明都经过同一条陈述：每个 Dirichlet \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上不为零。本章从这条陈述出发，沿依赖链往下走，直到它在解析框架中被归结成的那一个不等式：循环层级的加权平滑 Chebyshev 函数在窗口上的单侧上界。前三章建立的分析在这里汇合；此后各部所做的一切，都是为了这个不等式。

## 陈述

深部陈述 (ZF*) 是：对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\) 与每个 \(\operatorname{Re}s>\tfrac12\) 的复数 \(s\)，只要 \(\chi\) 不是主特征或 \(s\neq1\)，就有
\[
L(s,\chi)\neq0 .
\]
这里 \(L(s,\chi)\) 是 Mathlib 定义的 \(L\) 函数，对非本原特征也有定义，在主特征的 \(s=1\) 处取约定值（[[mathlib-junk-values]]）。(ZF*) 字面上就是第三条最终陈述 (S2) 的命题 {{status:code-review}}；在形式化中它以三个名字出现，三者是同一个命题。由非本原特征多出的 Euler 因子，(ZF*) 等价于它对本原特征的情形 (ZF)（[[zf-statement]]）；由函数方程，(ZF) 推出黎曼猜想与其余最终陈述（[末端推导](#/endgame)）。

## 顶层依赖链

从最终陈述往下，每一步都是一个蕴含，箭头左边由右边推出。

1. (S1)–(S4) \(\Leftarrow\) (ZF*)：函数方程、\(\Gamma\) 因子不为零与 \(\zeta(0)=-\tfrac12\)，见[[endgame-reduction]]。这一步的 Lean 版本经 comparator 认证 {{status:certified}}。
2. (ZF*) \(\Leftarrow\) (ZF)：非本原特征的 \(L\) 函数是本原特征的 \(L\) 函数乘以有限个在 \(\operatorname{Re}s>0\) 上不为零的 Euler 因子。
3. (ZF) \(\Leftarrow\) 每个循环层级无零点：本原特征 \(\psi\) 属于它自己的循环层级 \(\operatorname{cyc}\psi\)（[[level]]）。
4. 循环层级无零点 \(\Leftarrow\) 窗口上的单侧上界：这是[[main-theorem-analytic]]，由[[windowed-landau-criterion]]与对 \(\varepsilon\) 的选取组成。它要求对每个小 \(\varepsilon\)，在一列指数 \(\tfrac32\) 的窗口上 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\)，即[[window-inequality]]。
5. 窗口不等式 \(\Leftarrow\) (I) 记账与特征平均：在满足宿主条件、沿窗口联系起来的数据族上，可除性不超过大小，平均后得到上界；(II) 供给：对每个小 \(\varepsilon\) 存在这样的数据族，其窗口集有指数 \(\tfrac32\) 的窗口。
6. (I) 与 (II) \(\Leftarrow\) 下面的三个输入，加上形式化的文献（[形式化的文献](#/book/part-literature)）与数据族的构造（[链的记账](#/book/part-chain)、[宿主域与辅助素数](#/book/part-host)、[组装](#/book/part-assembly)）。

第 1–4 步是经典式的分析，有完整的书面证明。第 5、6 步是路线的实质，也是此后各部的内容。

## 三个输入

最终组装从三个陈述出发，它们都在 [Galois 上同调与 \(p\) 进 Hodge 理论](#/book/part-galois)中讨论。

弱局部–整体陈述 (LG)：对 CM 域上正则代数、极化的尖点自守表示，存在相应的 Galois 表示，但只在两种受限的情形下要求它与局部对应相容（[[weak-local-global-lg]]）。组装中它被用了两次（[[weak-local-global-lg]]）。

部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)：一个满足若干规则的局部参数映射。满足这些规则的映射不必是局部 Langlands 对应，所以不能把它当作经典定理来读（[[partial-llc]]）。

\(\text{Ш}\) 窗口界 (V)：Tate 扭的 Tate–Shafarevich 群在窗口上的一致界。窗口不等式的指数 \(\tfrac32\) 就从这里来（[[sha-window-bound-v]]）。

此外，记账与宿主的构造中还有四个承重点：辅助素数与扭特征的平方根界、沿链的可除性与损失界、格数据与素数和之间的识别、\(\text{Ш}\) 窗口界的正部（[[load-bearing-a-twisted-bounds]]、[[load-bearing-b-divisibility]]、[[load-bearing-c-identification]]、[[load-bearing-d-sha-plus]]）。

## 核验状态

依赖链的上半段中，只有末端推导经 comparator 认证；解析框架（平滑 Chebyshev 函数、带窗口的 Landau 判据、对循环层级的归约）在它的各章中有完整的书面证明，尚未经独立审阅 {{status:paper}}。下半段是整个论证的实质。窗口不等式与三个输入在 Lean 内核意义下成立，依据是第三方对整个归档的核验，这里没有复现 {{status:third-party}}。它们背后的数学还没有经人审阅的完整证明：四个承重点中只有第一个有书面证明，其余三个只有从 Lean 文本的重构，七个内部包也没有读完 {{status:unverified}}。所以这条路线声称 (ZF*) 成立，而这一声称的分量全在窗口不等式上。

## 最终组装多载入的文件

最终组装除了证明所需的模块，还载入了关于小类数的一部分；最终证明用不到它：小类数的界只出现在这条未用的分支里。构建因此比证明需要的略多，不影响逻辑 {{status:code-review}}。社区整理版改为只载入证明所需的部分，去掉了这些文件（[原始代码与社区精简版](#/community-version)）。

## 出处

- 归档（alpoge-lean-archive）：`src/Main.lean`；`Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`UpperTheory.EveryCharacter`、`UpperTheory.Top.plugWin`、`UpperTheory.Top.plugAll`，\(\lambda=3/2\)）；`CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.zeroFreeAll_of_topG`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean`（`zeroFreeOn_of_tiedWin_cyc`）；`Formalism.VW.rh_of_every`、`Formalism.VW.critLine`；最终组装载入的 `MainTheoremsAll` 与社区版的 `MainTheorems`。顶层依赖链按源码读出。
- paper-adriazola-route §1（Results 1–5 与当前状态）、§6（接口陈述 R1–R6）、§7.4（组装）、§9（存在性陈述 R5 与它的输入）。
- paper-jaswal-zenodo §3.9 与 Theorem 3.5（组装）；局部参数映射不必是局部 Langlands 对应（`RecTExists`、`IsRecT`）。
- 小类数界只在未用的分支里：zulip-main，2026-11-21 19:51 UTC 的消息。
- 社区仓库（repo-community）：`Main.lean` 的导入。
