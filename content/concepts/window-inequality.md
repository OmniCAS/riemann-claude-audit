## 陈述

**窗口不等式**（window inequality）是证明路线留给解析框架之外各部去证明的唯一陈述。设 \(\psi\) 是本原特征，\(G_{\operatorname{cyc}\psi}\) 是它的循环层级的加权平滑 Chebyshev 函数（[[level]]）：
\[
G_{\operatorname{cyc}\psi}(x)=G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\ \xi\neq1}G_\xi(x),
\]
\(o\) 是 \(\psi\) 的阶，\(K_\psi\) 是诱导 \(\psi\) 各次幂的本原特征。

陈述（窗口不等式）。对每个本原特征 \(\psi\) 与每个足够小的 \(\varepsilon>0\)，存在一个有指数 \(\tfrac32\) [[windows-of-exponent|窗口]]的尺度集合 \(W_\varepsilon\)，使得
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\qquad\text{对 }W_\varepsilon\text{ 中一切足够大的 }x .
\]

在路线中它分成两半来证明。

(I) 条件形式。设 \(\mathcal D\) 是尺度 \(\varepsilon\) 的一个数据族：在它的窗口集 \(\operatorname{Win}(\mathcal D)\) 的每个尺度 \(x\) 上，有宿主域、格的链与辅助特征。若 \(\mathcal D\) 满足关于层级 \(\operatorname{cyc}\psi\) 的宿主条件（[[host-conditions]]），并且在 \(\operatorname{Win}(\mathcal D)\) 的大尺度上满足带参数 \(e_D,e_L\) 的联系链条件（[[tied-chain-condition]]），则对 \(\operatorname{Win}(\mathcal D)\) 中一切足够大的 \(x\)，
\[
G_{\operatorname{cyc}\psi}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]

(II) 供给。对每个足够小的 \(\varepsilon\)，存在满足 (I) 的假设的数据族 \(\mathcal D\)，其窗口集有指数 \(\tfrac32\) 的窗口，参数为 \(e_D=2\)、\(e_L=0\)。

由 (I) 与 (II)，取 \(W_\varepsilon=\operatorname{Win}(\mathcal D)\)，即得上面的陈述，指数 \(\tfrac12+(2+0+7)\varepsilon=\tfrac12+9\varepsilon\)。这条路线声称 (I) 与 (II) 都成立；它们在归档中的 Lean 证明为独立的核验程序所接受 {{status:third-party}}，但还没有经人审阅的完整书面证明。

## 直观理解

窗口不等式与相应的广义黎曼猜想一样强。一方面，若 \(K_\psi\) 中每个 \(L(s,\xi)\) 都满足广义黎曼猜想，平滑显式公式给出 \(G_{\operatorname{cyc}\psi}(x)=O(\sqrt x+\log x)\) 对一切 \(x\) 成立（[[chebyshev-normalisation-heuristic]]），窗口不等式对任何 \(\varepsilon>0\) 都成立。另一方面，由[[main-theorem-analytic]]，窗口不等式推出 \(K_\psi\) 中的 \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上没有零点。指数 \(\tfrac12\) 也不能再降：\(\zeta\) 在临界线上有零点，由判据的逆否形式，对 \(\theta<\tfrac12\)，上界 \(G_{\operatorname{cyc}\psi}(x)\le x^\theta\) 在每个足够远的窗口里都会失败。所以窗口形式与单侧形式只是让陈述适应路线能提供的东西，并没有让问题变容易（[[window-inequality-strength]]）。

指数 \(\tfrac12+(e_D+e_L+7)\varepsilon\) 汇总了记账中的损失，每一项都只是 \(x^{O(\varepsilon)}\)：\(e_D\) 界住数据族在可除性一侧的损失指数，\(e_L\) 界住其余各项的损失指数（[链的记账](#/book/part-chain)），常数 \(7\) 不依赖于数据族。

## 证据与范围

数值上 \(G_{\operatorname{cyc}\psi}\) 远在界内。对 \(\psi=\chi_{-4}\)，\(G_{\operatorname{cyc}\chi_{-4}}(x)\) 在 \(x=10^4,10^5,10^6,2\cdot10^6\) 处约为 \(2.75\)、\(6.25\)、\(8.35\)、\(-4.59\)；对模 \(5\) 的四阶特征约为 \(3.23\)、\(2.82\)、\(12.01\)、\(-28.31\)；同一处 \(\sqrt x\) 是 \(100\) 到 \(1414\)（[[level]] 的例子）。对 \(\psi=1\)，归一化的量 \((G(x)-\log2\pi+T(x))/\sqrt x\)（\(T(x)=\sum_{k\ge1}x^{-2k}/(2k(2k+1))\)，即平凡零点的贡献取反号）在 \(2\le x\le10^7\) 上的绝对值不超过 \(0.0227\)（[计算一栏](#/computations?at=g-function-bound)）。这些数与广义黎曼猜想相容，但窗口不等式说的是任意大的窗口，有限个数值不能代替证明。无条件地，由经典的零点区域（[[zero-free-region-zeta]]）只能得到 \(G(x)=O(x\,e^{-c\sqrt{\log x}})\) 一类的界，离 \(x^{1/2+\varepsilon}\) 很远。

## 在本问题中的作用

此后的各部都在证明这一条。它的证明有三层。在窗口中的每个尺度 \(x\)，有一组算术数据：宿主域、长度约为 \(\sqrt x\) 的格链与一组辅助特征（[链的记账](#/book/part-chain)、[宿主域与辅助素数](#/book/part-host)）。这些数据满足斜率、高度与大小之间的一列不等式，记账由此控制一个惰性素数上的和：可除性不超过大小（[[balance-identity]]、[[core-inequality]]）。对宿主域作特征平均，把这个和变成 \(G_{\operatorname{cyc}\psi}(x)\) 加上辅助扭的项，后者由宿主条件控制（[[window-inequality-at-point]]、[组装](#/book/part-assembly)）。窗口的指数 \(\tfrac32\) 来自 Tate 扭的 Tate–Shafarevich 群的窗口界，经由宿主的供给进入（[[sha-window-bound-v]]、[[window-exponent-three-halves]]、[[supply-of-hosts]]）。导读[唯一的深部陈述](#/deep-statement)给出整条依赖链。

## 常见误区

窗口不等式不是比广义黎曼猜想弱的命题，见上面的“直观理解”。条件形式 (I) 本身并不说明任何东西已被证明：它的数学分量全在假设中，即实际构造的数据族是否满足联系链条件与宿主条件，这正是 (II) 与此后各部的内容。还要注意 (I) 与 (II) 必须用同一个数据族：两个分别在窗口上成立的命题，窗口可以互不相交（[[windows-of-exponent]] 的性质 (iv)）；路线把窗口集做成数据族的一部分，不等式就在这个族自己的窗口集上陈述。

## 出处

- paper-adriazola-route §1.1（式 (1.1) 的窗口界）、§6（接口陈述 R1–R6，其中 R6 是窗口上的单侧不等式）、§7.4（组装）。
- paper-jaswal-zenodo Proposition 3.4（族上的窗口不等式）、Theorem 3.5 与 §3.9（组装；\(e_D=2\)、\(e_L=0\)，指数 \(\tfrac12+9\varepsilon\)）、§3.8（窗口上的宿主）。
- paper-kramer-unpacking Part III（辅助数域与分裂条件）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean`（`EFamC`）、`TopWin.lean`（`ChebyshevInequalityOnWindows`、`ChebyshevInequalityOnFamilyWindows`、`ChebyshevInequalityAtWindowScale`）；`Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean`（`level_gm_le_on_family_scales`，即 (I)）；`Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.TopG`）、`DivinNOfHypV.lean`（`FamilyClassConnected`，即 (II) 的形式）、`DesWin.lean`（`topDesWin`）、`ShapeWin.lean`（以 \(e_D=2\)、\(e_L=0\) 调用）、`EveryCharacter.lean`（\(\lambda=3/2\)）。构造中的引理普遍要求 \(\varepsilon<1/52\)。
- MIT 的核验记录（verify-mit-sutherland）：全部模块的内核重放。
