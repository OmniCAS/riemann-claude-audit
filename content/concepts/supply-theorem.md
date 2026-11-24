## 陈述

窗口不等式要在一列窗口的每个尺度上都有一个好宿主（[[good-host-conditions]]）。这一页给出“宿主的供给”的定义，证明它由 Tate–Shafarevich 群的窗口界 (V) 推出，并说明窗口的指数 \(\tfrac32\) 从哪里来。

定义 1（宿主的供给）。宿主要求 \(P\) 是关于尺度、秩、好宿主、常数 \(C_5\) 与素数 \(q_0\) 的一个性质。称 \(P\) 有指数 \(\lambda\) 的**宿主供给** \(\mathrm{Sup}_\lambda(P)\)，如果对每个 \(0<\varepsilon<\tfrac1{52}\)，存在常数 \(C_{T_2}\)、\(C_8\ge1\)、\(C_5,c_6,C_b>0\)、\(x_0\)、\(J\ge1\) 与一个含有指数 \(\lambda\) 的[[windows-of-exponent|窗口]]的集合 \(\mathcal W\)，使得对 \(\mathcal W\) 中每个 \(x\ge x_0\)，存在满足尺度关系的秩、带这些常数的好宿主与素数 \(q_0\)，满足 \(P\)。

定义 2（循环层级的要求 \(R_\psi\)，[[host-conditions]]）。对本原特征 \(\psi\)，\(R_\psi\) 要求：循环层级 \(\operatorname{cyc}\psi\) 的[[host-conditions|宿主条件]] (E1)–(E6) 在 \(x\) 处以常数 \(4\) 成立；宿主域满足参数为 \(t\) 与 \(\sqrt b\) 的 \(\text{Ш}\) 预算（[[sha-budget]]）。

假设 \((\mathrm V)_{\psi,401}\)（[[sha-window-bound-v]]）。对每个 \(0<\varepsilon<\tfrac1{52}\) 与每个满足 \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\) 的函数 \(e(x)\)，存在 \(J\ge1\) 与 \(X_0\)，使得对每个 \(X\ge X_0\) 与尺度 \(X^{1/J}\) 上的每个[[window-pair|窗口对]] \((q,d)\)，有 \(W\) 满足 \(X^{1/J}\le W\)、\(W^2\le X\)，并且对每个 \(x'\in[W,W^2]\)，由 \((\psi,e(x'),q,d)\) 构造的每个域 \(E\)（[[host-field-existence]]）满足：对 \(0<i<t\)，\(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) 有限，并且
\[
\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\le\sqrt{\exp(x'^{\varepsilon})},\qquad t=\lfloor x'^{401}\rfloor .
\]

定理（宿主的供给）。对每个本原特征 \(\psi\)，\((\mathrm V)_{\psi,401}\) 推出 \(\mathrm{Sup}_{3/2}(R_\psi)\)。

引理（缩放）。设 \(\kappa\ge1\)，\(1<\lambda<2\)，\(x\in[\kappa W,(\kappa W)^\lambda]\)，\(x'=x/\kappa\)。(a) 若 \(W\ge \kappa^{(\lambda-1)/(2-\lambda)}\)，则 \(x'\in[W,W^2]\)，即 \([\kappa W,(\kappa W)^\lambda]\subseteq \kappa\,[W,W^2]\)；\(\lambda=\tfrac32\) 时条件是 \(W\ge \kappa\)。(b) 若 \(W\ge \kappa^{\lambda/(2-\lambda)}\)，则还有 \(x\le W^2\)；\(\lambda=\tfrac32\) 时条件是 \(W\ge \kappa^3\)。\(\lambda=2\) 而 \(\kappa>1\) 时 (a) 已不成立。

## 证明

引理。(a) \(x'=x/\kappa\ge W\)；\(x'\le(\kappa W)^\lambda/\kappa=\kappa^{\lambda-1}W^\lambda\le W^2\) 当且仅当 \(\kappa^{\lambda-1}\le W^{2-\lambda}\)。(b) \(x\le(\kappa W)^\lambda\le W^2\) 当且仅当 \(\kappa^\lambda\le W^{2-\lambda}\)。\(\lambda=2\) 时 \(\kappa W^2<(\kappa W)^2\)。

为什么要缩放。(V) 用 \(2^e\approx x'^{2+8\varepsilon}\) 给域定参数，而宿主域的群阶是 \(n=c\,2^e\)，其中 \(c\ge1\) 来自 [[host-field-existence]] 命题 1 (iii)；秩的关系要求 \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)。令 \(\kappa=c^{1/(2+8\varepsilon)}\)、\(x=\kappa x'\)，则 \(c\,x'^{2+8\varepsilon}=x^{2+8\varepsilon}\)，于是 \(x'^{2+8\varepsilon}\le2^{e(x')}\le2x'^{2+8\varepsilon}\) 恰好给出 \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)。代价是 (V) 的窗口 \([W,W^2]\) 在 \(x\) 的尺度上变成 \([\kappa W,\kappa W^2]\)，它不再是 \([Z,Z^2]\) 的形状，但包含 \([Z,Z^{3/2}]\)，\(Z=\kappa W\)。

定理。固定 \(\varepsilon\)，分四步。

第一步，域的参数。由 [[host-field-existence]] 命题 3，取 \(c\ge1\) 与 \(e_0\)；令 \(\kappa=c^{1/(2+8\varepsilon)}\)。

第二步，窗口。由好素数对的存在（[[existence-of-good-pairs]]），有 \(Y_1\)，使每个 \(Y\ge Y_1\) 都有对 \((M,\varepsilon,Y,Y^J)\) 好的素数对。给定 \(y\)，取 \(M_0\ge\max(1,y,Y_1,\kappa^3,\kappa^{400})\)（\(\kappa^3\) 是引理 (b) 的需要，\(\kappa^{400}\) 是 \(\text{Ш}\) 界的参数的需要），再取 \(X\ge\max(X_0,M_0^J)\)，令 \(Y=X^{1/J}\ge M_0\)，取对 \((M,\varepsilon,Y,X)\) 好的素数对 \((q,d)\)；它是尺度 \(Y\) 上的窗口对，(V) 给出 \(W\ge Y\)、\(W^2\le X\)。令 \(Z=\kappa W\ge y\)。对 \(x\in[Z,Z^{3/2}]\)，因为 \(W\ge M_0\ge \kappa^3\)，引理 (a)(b) 给出 \(x'=x/\kappa\in[W,W^2]\) 与 \(x\le W^2\)，所以 \(Y\le W\le x\le W^2\le X\)；所以 \(x^{1/J}\le Y\le x\)，素数对在 \([Y,x]\) 上是好的；取 \(e=e(x')\)，则 \(n=c\,2^e\in[x^{2+8\varepsilon},2x^{2+8\varepsilon}]\)。(V) 在 \(x'\) 处的界推出 \(x\) 处的界：\(\kappa^{400}\le M_0\le x'\) 给出 \(\lfloor x^{400}\rfloor\le\lfloor x'^{401}\rfloor\)，\(x'\le x\) 给出 \(\sqrt{\exp(x'^\varepsilon)}\le\sqrt{\exp(x^\varepsilon)}=\sqrt b\)。

第三步，宿主。窗口对推出 (HH) 与对 \(p\le Y^{\varepsilon/5}\) 的分裂条件（[[host-field-existence]] 命题 2）；对大的 \(Y\)，\(\log q>\tfrac12Y^{\varepsilon/5}>\log3\)，\(4M\le Y^{\varepsilon/5}\)，\(c\,2^e\ge x^{2+8\varepsilon}\) 迫使 \(e\ge e_0\)。命题 3 给出域；取满足尺度关系的容许秩；[[good-host-conditions]] 的命题把它扩充为好宿主，顶有期望份额。

第四步，要求 \(R_\psi\)。(E1)–(E4)（阶、保留特征、特殊特征、份额）来自域与顶；(E5)(E6)（有界特征在 \(x\) 处的界）来自扭形式与好素数对（[[host-conditions]]）；\(\text{Ш}\) 预算来自第二步，因为宿主域正是 (V) 中的域，而秩满足 \(t\le x^{400}\)。

## 例子

取 \(\varepsilon=\tfrac1{100}\)。对 \(\psi=1\)，\(c=1\)，\(\kappa=1\)，不需要缩放，(V) 的窗口 \([W,W^2]\) 本身就是 \(\zeta\) 的窗口。对模 \(7\) 的三阶特征，[[host-field-existence]] 的例子中 \(c=3\)，于是 \(\kappa=3^{1/2.08}=1.696\)：(V) 在 \(x'\in[W,W^2]\) 上给出的宿主，在 \(x=1.696\,x'\) 处有 \(x^{2.08}\le n\le2x^{2.08}\)；窗口 \([1.696\,W,\,1.696\,W^2]\) 包含 \([Z,Z^{3/2}]\)，\(Z=1.696\,W\)，只要 \(W\ge1.696\)；这只是窗口的包含关系。证明还要求 \(x\le W^2\)（使 \(x\) 不超过素数对为好的范围 \(X\)），这需要 \(W\ge \kappa^3=4.88\)；而对 \(W\) 最强的要求 \(W\ge \kappa^{400}=10^{91.8}\) 来自 \(\text{Ш}\) 界的参数 \(t\)，不是来自窗口的形状。

指数 \(\tfrac32\) 只是一个方便的选择：任何 \(1<\lambda<2\) 都可以，带窗口的 Landau 判据对任意 \(\lambda>1\) 都适用（[[windowed-landau-criterion]]）。

## 在本问题中的作用

供给定理是接口陈述 R5，它把 (V) 变成窗口不等式所需要的宿主（[[window-inequality]]、[接口陈述与联系数据的存在](#/book/x-interface)）。依赖链是：(V) 给出窗口 \([W,W^2]\) 与 \(\text{Ш}\) 界 \(\to\) 缩放给出窗口 \([Z,Z^{3/2}]\) \(\to\) 每个尺度上有好宿主满足 \(R_\psi\) \(\to\) 在这些尺度上，联系链条件与记账给出 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\)（[[window-inequality-at-point]]）\(\to\) 带窗口的 Landau 判据。

(V) 在这里恰好被用两次：整个论证的窗口就是 (V) 的窗口（它们依赖于素数对 \((q,d)\)），以及 \(R_\psi\) 中的 \(\text{Ш}\) 预算。供给的其余部分不涉及 Tate–Shafarevich 群，也不涉及 theta 提升。在这一页中，(V) 是假设；这条路线声称在 [Tate–Shafarevich 群的窗口界](#/book/gal-sha) 一章证明它，那里 (V) 的状态是“未追踪” {{status:unverified}}。在 (V) 之下，供给的每一步在这里或[辅助素数对](#/book/h-primes)一章证明，只有好宿主中顶的条件 (Bad) 没有书面证明 {{status:unverified}}。

## 出处

- paper-adriazola-route §6（R4、R5），§9.3 末段（供给的陈述），§9.4 第 1 项与末段（(V) 进入两次：作为界与作为窗口的来源）。
- paper-jaswal-zenodo §3.4（\(c\,2^e\) 与尺度 \(x/c^{1/(2+8\varepsilon)}\) 的关系），§3.8（供给定理；(V) 的指数 \(401\) 在缩放后的点给出 \(400\)，\(t\le x^{400}\)）。
- paper-kramer-unpacking Part III。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ThinScalesIffHostBound.lean`（`HostExW`、`HostExP`、`HostReq`）；`Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean`（`GChi`、`FReq`）；`Development/AutomorphicArithmetic/CharacterBoxes/SupplyChi.lean`（`UpperTheory.Top.supplyChi`）；`Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean`（`UpperTheory.T3.supplyOfAdmOf`，四步的证明）；`Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean`（`UpperTheory.Top.winPairs`：\(\kappa=c^{1/(2+8\varepsilon)}\)，代码中记作 `k`；\(\kappa^3\le W\) 推出 \((\kappa W)^{3/2}\le W^2\)）；`Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`VWinAt`、`VWin`、`VAt`、`VVle`、`PageN`、`exists_pageN`）。
