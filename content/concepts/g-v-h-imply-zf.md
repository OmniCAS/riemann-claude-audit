## 陈述

最终组装从三个顶层假设出发：Green 参数化 (G)（[[statement-g-green]]），\(\text{Ш}\) 窗口界 (V)（[[sha-window-bound-v]]），以及主假设表非空（[[master-hypothesis-list]]）。

定理。若 (G) 成立，对每个本原特征 \(\psi\) 窗口界 (V) 在 \(\psi\) 处以指数 \(401\) 成立，并且 \(H(N_{\mathrm{LN}},\mathrm{DS})\) 有元素，则 (ZF) 成立，从而 (ZF*) 成立：对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\) 与每个 \(\operatorname{Re}s>\tfrac12\)，只要 \(\chi\) 不是主特征或 \(s\neq1\)，就有 \(L(s,\chi)\neq0\)（[[zf-statement]]）。

## 证明

第一步，顶条件。由[[shape-theorem]]，(G) 推出形状 \(S(\top,\top,N_{\mathrm{LN}},(\mathrm T))\)；由桥引理，加上 \(H(N_{\mathrm{LN}},\mathrm{DS})\neq\varnothing\)，得到 (T)。

第二步，供给。对每个本原 \(\psi\)，由[[supply-theorem]]，(V) 在 \(\psi\) 处推出 \(\mathrm{Sup}_{3/2}(R_\psi)\)。

第三步，(ZF)。由[[top-condition-implies-zf]]，取 \(\lambda=\tfrac32>1\)，(T) 与第二步给出 (ZF)。

第四步，(ZF*)。设 \(\chi\) 是模 \(N\) 的特征，由本原特征 \(\chi^*\) 诱导，\(\operatorname{Re}s>\tfrac12\)，且 \(\chi\) 非主或 \(s\neq1\)。若 \(\chi^*\) 平凡，则 \(\chi\) 是主特征，于是 \(s\neq1\)；所以总有 \(\chi^*\) 非平凡或 \(s\neq1\)，由 (ZF)，\(L(s,\chi^*)\neq0\)。又
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
每个因子不为零，因为 \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\)。所以 \(L(s,\chi)\neq0\)。∎

指数 \(\tfrac32\) 的来历（[[supply-theorem]]）：(V) 在一列窗口 \([W,W^2]\) 上给出 \(\text{Ш}\) 的界，而宿主的构造要把尺度乘以一个常数 \(k\)。若 \(k^3\le W\)，则 \((kW)^{3/2}\le W^2\)，所以 \([kW,(kW)^{3/2}]\) 中的每个 \(x\) 都是 \(kx'\)，\(x'\in[W,W^2]\)。指数从 \(2\) 降到 \(\tfrac32\)，不影响判据：任何大于 \(1\) 的指数都可以。

## 例子

取 \(k=10\)，\(W=10^6\)：\(k^3=10^3\le W\)，\(Z=kW=10^7\)，\(Z^{3/2}=10^{10.5}\le W^2=10^{12}\)，所以 \([10^7,10^{10.5}]\) 中的每个尺度除以 \(10\) 都落在 \([10^6,10^{12}]\) 中。

第四步的一个实例：模 \(12\) 的特征 \(\chi\) 由 \(\chi_{-4}\) 诱导，\(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\)；在 \(\operatorname{Re}s>\tfrac12\) 上 \(|3^{-s}|<3^{-1/2}=0.577\)，第二个因子不为零（[[zf-statement]]的例子）。

## 在本问题中的作用

这是从三个顶层假设到 (ZF*) 的组装。它之后是末端推导（[[endgame-reduction]]），由 (ZF*) 得到最终陈述 (S1)–(S4)；它之前是这三个假设本身怎样从文献输入、弱局部–整体陈述 (LG)（[[weak-local-global-lg]]）与 \((\mathrm{LLC}^-)\) 得到（[[deep-statement-route]]）。这条路线声称三个假设都成立，从而声称 (ZF*) 成立；三者都还没有经人审阅的完整书面证明。

形式陈述中有一对平行的包装，结论相同，但用另一种形式的主假设表与另一个定号行条件，并调用形状定理的另一个版本；最终定理的路线不经过它们 {{status:code-review}}。

## 出处

- paper-jaswal-zenodo §2.3–§2.4（三个输入与归约；plugAll 与 everyE2 不在路线上），Lemma 2.2（由本原特征到一切特征）。
- paper-adriazola-route §7.4、§9。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/TopPlug.lean`（`UpperTheory.Top.zero_free_all_of_green_v_win`、`UpperTheory.Top.every_character_of_green_v_win`，\(\lambda=3/2\)）；`Development/AutomorphicArithmetic/CharacterBoxes/SupplyChi.lean`（`UpperTheory.Top.supplyChi`）；`Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）；`ShapeOf.lean`（`forall_goal_of_shape_of_hyps`）；`TopShape.lean`（`shape_closed_link_n_of_green`）；平行的包装：`Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`UpperTheory.Top.plugWin`、`UpperTheory.Top.plugAll`，用 `Hyps`、`DRS` 与 `shapeWin`）。
