## 陈述

对本原特征 \(\psi\) 与实数 \(\theta\)，称 \(\psi\) 在 \(\theta\) 之上无零点，如果 \(L(s,\psi)\neq0\) 对一切 \(\operatorname{Re}s>\theta\) 成立（\(\psi=1\) 时要求 \(s\neq1\)）。对本原特征的一个性质 \(Q\)，记
\[
(\mathrm{ZF})_Q:\quad\text{每个满足 }Q\text{ 的本原特征都在 }\tfrac12\text{ 之上无零点}.
\]
\(Q\) 恒真时就是 [[zf-statement]] 中的 (ZF)。层级与循环层级 \(\operatorname{cyc}\psi\) 见 [[level]]。

定理（解析框架的主定理）。设对每个满足 \(Q\) 的本原特征 \(\psi\)，有 \(\lambda>1\)、实数 \(e_D,e_L\) 与 \(\varepsilon_1>0\)，使得对每个 \(0<\varepsilon<\varepsilon_1\)，都有一个有指数 \(\lambda\) [[windows-of-exponent|窗口]]的集合 \(W_\varepsilon\) 与 \(x_1(\varepsilon)\)，满足
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\qquad(x\in W_\varepsilon,\ x\ge x_1(\varepsilon)).
\]
则 \((\mathrm{ZF})_Q\) 成立。特别地，若这对每个本原特征成立，则 (ZF) 成立，从而由 [[zf-statement]] 得 (ZF*)，再由末端推导（[[endgame-reduction]]）得五条最终陈述。

证明路线把假设拆成两部分来提供：(I) 窗口不等式：对每个满足宿主条件、并在自己的窗口集上满足联系链条件的数据族，在它的窗口集上的大 \(x\) 处有上面的上界；(II) 对每个小的 \(\varepsilon\)，存在这样的数据族，它的窗口集有指数 \(\lambda\) 的窗口。两者合起来，取 \(W_\varepsilon\) 为这个族的窗口集，就是定理的假设（[[window-inequality]]）。在最终组装中 \(\lambda=\tfrac32\)，\(e_D=2\)，\(e_L=0\)，指数是 \(\tfrac12+9\varepsilon\)。

## 证明

第一步，归结到层级。若每个满足 \(Q\) 的 \(\psi\) 都属于某个无零点的层级，则 \((\mathrm{ZF})_Q\) 成立：层级无零点就是说它的每个特征都在 \(\tfrac12\) 之上无零点。因为 \(\psi\in K_\psi\)，只需证明每个 \(\operatorname{cyc}\psi\) 无零点。

第二步，选取 \(\theta\) 与 \(\varepsilon\)。固定 \(\psi\) 与 \(\operatorname{Re}s>\tfrac12\)。令
\[
m=\min\bigl(\operatorname{Re}s-\tfrac12,\ \tfrac12\bigr)>0,\qquad\theta=\tfrac12+\tfrac m2 .
\]
则 \(\tfrac12<\theta\le\tfrac34<1\)，且 \(\theta<\operatorname{Re}s\)。取 \(\varepsilon\in(0,\varepsilon_1)\) 使 \((e_D+e_L+7)\varepsilon\le\tfrac m2\)，例如 \(\varepsilon=\min\bigl(\tfrac{\varepsilon_1}2,\ \tfrac m{2(|e_D+e_L+7|+1)}\bigr)\)。对 \(x\in W_\varepsilon\)、\(x\ge\max(x_1(\varepsilon),1)\)，
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\le x^\theta .
\]
所以集合 \(\{x:G_{\operatorname{cyc}\psi}(x)\le x^\theta\}\) 包含 \(W_\varepsilon\cap[\max(x_1,1),\infty)\)，由窗口的性质 (i) 有指数 \(\lambda\) 的窗口。

第三步，判据。由 [[level]] 的命题 1，即[[windowed-landau-criterion]]用于循环层级，\(\operatorname{cyc}\psi\) 在 \(\theta\) 之上无零点。特别地每个 \(\xi\in K_\psi\) 在 \(s\) 处不为零。\(s\) 是 \(\operatorname{Re}s>\tfrac12\) 中任意的点，所以 \(\operatorname{cyc}\psi\) 无零点。由第一步，\((\mathrm{ZF})_Q\) 成立。

选取的顺序值得注意：先由 \(s\) 定出 \(\theta\)，再由 \(\theta\) 定出 \(\varepsilon\)。假设中的上界只对固定的 \(\varepsilon\) 给出 \(\tfrac12+O(\varepsilon)\) 的指数，而判据需要一个固定的 \(\theta<1\)；让 \(\varepsilon\) 随 \(s\) 变小，就把“对每个 \(\varepsilon\) 指数是 \(\tfrac12+O(\varepsilon)\)”变成了“对每个 \(\theta>\tfrac12\) 无零点”。

## 例子

取 \(s=0.6+10i\)。则 \(m=0.1\)，\(\theta=0.55\)；在最终组装的指数 \(\tfrac12+9\varepsilon\) 下，需要 \(9\varepsilon\le0.05\)，即 \(\varepsilon\le\frac1{180}\)。于是要排除 \(s\) 处的零点，只需在一列指数 \(\tfrac32\) 的窗口上有 \(G_{\operatorname{cyc}\psi}(x)\le x^{0.55}\)。作为比较，\(\psi=\chi_{-4}\) 时 \(G_{\operatorname{cyc}\chi_{-4}}(10^6)\approx8.35\)，而 \((10^6)^{0.55}\approx1995\)；数值远在界内，但定理需要的是对任意大的窗口的证明，而不是有限个数值。

两个最简单的情形。\(\psi=1\)：\(o=1\)，\(G_{\operatorname{cyc}1}=G\)，定理说只要对每个小 \(\varepsilon\)，\(G(x)\le x^{1/2+9\varepsilon}\) 在一列窗口上成立，\(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上就没有零点（[[rh-from-right-half-plane]]）。\(\psi=\chi_{-4}\)：\(o=2\)，组合是 \(G+\tfrac17G_{\chi_{-4}}\)，结论同时给出 \(\zeta\) 与 \(L(s,\chi_{-4})\) 的半平面非零。

## 在本问题中的作用

这条定理是[证明路线](#/book/part-statement)的解析框架与其余部分之间的接口。它左边的一切（[[smoothed-chebyshev-functions]]、[[mellin-transform-chebyshev]]、[[windowed-landau-pole-data]]、[[windowed-landau-criterion]]、[[level]]）都是经典式的分析，有完整的证明；右边要提供的只有一件事：循环层级在指数 \(\tfrac32\) 的窗口上的单侧上界，即 [[window-inequality]]。导读[唯一的深部陈述](#/deep-statement)从最终陈述往下说明这条依赖链。

若数据族在一切大尺度上都存在，也可以改用不带窗口的判据（[[non-windowed-criterion]]）；路线不走这一支。

## 出处

- paper-adriazola-route §1.1（Result 1）、§6（接口陈述 R6）、§7.4（组装）。
- paper-jaswal-zenodo §3.9（选取的顺序：先 \(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\)，再 \(\varepsilon\)）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`PChar.ZeroFreeAbove`、`ZeroFreeOn`、`ZeroFreeEven`（\(Q=\) 偶特征）、`ZeroFreeAll`、`Level.ZeroFreeLevel`、`zeroFreeOn_of_levels`、`zeroFreeOn_of_cyc`）；`TopWin.lean`（`exists_small_eps`、`level_of_tiedWin`、`zeroFreeOn_of_tiedWin`、`zeroFreeOn_of_tiedWin_cyc`、`ChebyshevInequalityAtWindowScale`）；`TopDefs.lean`；`Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.zeroFreeAll_of_topG`）、`EveryCharacter.lean`（`UpperTheory.Top.plugWin`，\(\lambda=3/2\)）；`CharacterBoxes/ShapeWin.lean` 与 `CharacterBoxes/DesWin.lean`（`topDesWin`，以 \(e_D=2\)、\(e_L=0\) 调用）。
