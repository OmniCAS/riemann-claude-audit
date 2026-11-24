## 陈述

定理（末端推导）。(ZF*) 推出下面的 (S1)、(S3)、(S4)；(S2) 就是 (ZF*) 本身（[[zf-statement]]）。

(S1) 对一切 \(s\in\mathbb C\)，若 \(\zeta(s)=0\)、\(s\notin\{-2,-4,-6,\dots\}\)、\(s\neq1\)，则 \(\operatorname{Re}s=\tfrac12\)。

(S2) 对一切 \(N\ge1\)、模 \(N\) 的 Dirichlet 特征 \(\chi\) 与 \(\operatorname{Re}s>\tfrac12\)，若 \(\chi\) 不是主特征或 \(s\neq1\)，则 \(L(s,\chi)\neq0\)。

(S3) 对一切 \(N\ge1\)、模 \(N\) 的 Dirichlet 特征 \(\chi\) 与 \(0<\operatorname{Re}s<1\)，若 \(L(s,\chi)=0\)，则 \(\operatorname{Re}s=\tfrac12\)。

(S4) 同 (S3)，但只对本原特征。

Lean 代码的五个最终定理就是这四条陈述，其中 (S1) 出现两次，一次用 Mathlib 的黎曼猜想的定义，一次把定义展开写出（[[final-statement-rh]]、[[final-statement-nonvanishing]]、[[final-statement-critical-line-all]]、[[final-statement-critical-line-primitive]]）。

推导只用下面十条标准事实，它们都在 Mathlib 中：

(M1) \(\zeta\) 的非对称函数方程：对 \(s\notin\{0,-1,-2,\dots\}\)、\(s\neq1\)，\(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)\zeta(s)\)。

(M2) \(\zeta(0)=-\tfrac12\)。

(M3) \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上没有零点（[[zeta-nonvanishing-re-one]]）。

(M4) \(\operatorname{Re}s>0\) 时 \(\Gamma(s)\neq0\)，\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\neq0\)。

(M5) \(\cos z=0\) 当且仅当 \(z\in\tfrac\pi2+\pi\mathbb Z\)。

(M6) 模 \(1\) 的特征的 \(L\) 函数是 \(\zeta\)。

(M7) 改变模数：若模 \(N\) 的 \(\chi\) 由 \(\chi^*\) 诱导，且 \(\chi^*\) 非平凡或 \(s\neq1\)，则 \(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\)。

(M8) 完全 \(L\) 函数：\(L(s,\chi)=\Lambda(s,\chi)/\gamma_\chi(s)\)（\(N=1\) 时要求 \(s\neq0\)），\(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\)；\(\chi\) 本原时 \(\Lambda(1-s,\chi)=\varepsilon(\chi)N^{s-1/2}\Lambda(s,\bar\chi)\)，\(\varepsilon(\chi)\neq0\)。

(M9) \(\bar\chi\) 与 \(\chi\) 的导子相同，特别地 \(\chi\) 本原时 \(\bar\chi\) 也本原。

(M10) \(|\chi(n)|\le1\)。

## 证明

(S1)：把 (ZF*) 用于 \(N=1\)，由 (M6) 得 \(\zeta(s)\neq0\)（\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)），再用[[rh-from-right-half-plane]]。它的第一个证明用 (M1)、(M2)、(M4)、(M5)；第二个证明还用 (M3)。

(S3) 与 (S4)：[[critical-line-all]]。Euler 因子不为零用 (M10)，过渡到本原特征用 (M7)，\(\Gamma\) 因子不为零用 (M4)，反射用 (M8) 与 (M9)。∎

推导没有用到这条路线自己的任何定义，只用 Mathlib 中的 \(\zeta\)、Dirichlet 特征、\(L\) 函数与 \(\Gamma\) 函数。从 (ZF) 到 (ZF*) 的一步也只用 (M7) 与 (M10)，但在代码中它位于深部论证之内。

## 例子

看一个具体的零点怎样被排除，可以看清每一步用到 (ZF*) 的哪个实例。设由 \(\chi_{-4}\) 诱导的模 \(12\) 的特征 \(\chi\) 在 \(s=0.3+6i\) 处有零点。

- Euler 因子：\(L(s,\chi)=L(s,\chi_{-4})(1+3^{-s})\)，而 \(|3^{-s}|=3^{-0.3}=0.7192\)，所以 \(|1+3^{-s}|\ge0.2808>0\)，于是 \(L(s,\chi_{-4})=0\)。
- \(\Gamma\) 因子：\(\Gamma_{\mathbb R}(s+1)\) 在 \(\operatorname{Re}s=0.3\) 处有限且非零，所以 \(\Lambda(s,\chi_{-4})=0\)。
- 反射：\(\chi_{-4}\) 是实的，\(\varepsilon(\chi_{-4})=1\)，函数方程给出 \(\Lambda(0.7-6i,\chi_{-4})=0\)，再除以非零的 \(\Gamma\) 因子得 \(L(0.7-6i,\chi_{-4})=0\)。

这与 (ZF*) 在 \((\chi_{-4},\,0.7-6i)\) 处的实例矛盾。同样地，(S1) 只用到 (ZF*) 在 \(N=1\) 处的实例。

反过来，四条陈述在经典事实之下彼此几乎等价：(S4) 经 Euler 因子推出 (S3)，(S3) 加上 \(L\) 函数在 \(\operatorname{Re}s\ge1\) 上不为零推出 (S2)，而 (S1) 等价于 (S2) 在 \(N=1\) 处的情形。末端推导没有丢失任何东西。

## 证据与范围

这一推导的 Lean 版本经过了 comparator 核验（[[comparator-tool]]），运行于 2026-11-22。核验分两个文件。挑战文件只导入 Mathlib，写出四个定理，每个都以 (ZF*) 为显式假设，结论分别是 Mathlib 的黎曼猜想、展开写出的 (S1)、(S3) 与 (S4)，证明留空。解答文件也只导入 Mathlib，用上面两节的论证证明这四个定理；证明改写自 Lean 代码中末端推导的几个短文件，后者本身只依赖 Mathlib。comparator 与所用的导出工具取 v4.33.0 版，用 Lean v4.33.1 构建，Mathlib 取与归档相同的 v4.33.1 版。它确认了三件事：解答中的陈述与挑战中的陈述完全相同；Lean 内核接受这些证明；证明只用到命题外延、选择公理与商的可靠性这三条标准公理（[[standard-axioms]]）。程序以退出码 \(0\) 结束。

另一个 Lean 文件确认覆盖：以归档的陈述文件中逐字抄录的 (ZF*) 为假设，上面四个已认证的定理恰好给出归档的五条最终陈述，第五条就是假设本身。

这项核验说明：从 (ZF*) 到最终陈述的推导是对的；最终陈述的意思就是本章写出的意思，前提是 Mathlib 对 \(\zeta\)、特征与 \(L\) 函数的定义是读者所理解的那样（[[mathlib-riemann-hypothesis]]）；这条路线的全部深度都在 (ZF*) 里。

它不说明 (ZF*) 本身。无论 (ZF*) 是真是假，这项检查都同样成立。(ZF*) 只有第三方对整个 Lean 代码的构建与内核检查 {{status:third-party}}。对整个 Lean 代码运行同样检查的配置已经写好，但需要约 170 GB 以上 内存，没有运行（[[full-development-config]]）{{status:unverified}}。macOS 上没有 comparator 要求的沙箱，运行时用了一个不做隔离的替身；这只在解答文件是自己写的代码时可以接受。

## 在本问题中的作用

末端推导是这条路线与最终陈述相接的地方。它表明一切都归结为 (ZF)，书的其余部分讲这条路线怎样声称证明 (ZF)：从[平滑 Chebyshev 函数](#/book/s-chebyshev)开始的解析框架把它归结为[[window-inequality]]，后面各部讲路线对窗口不等式的论证。comparator 核验是本书唯一的认证；他人所做的各项检查见[核验现状](#/verification-status)，核验的文件与复现步骤见[本书的 comparator 核验](#/our-check)。

在原始代码中，最终定理上方的依赖链只有三步：黎曼猜想由“每个特征的 \(L\) 函数在临界线右侧无零点”得到；后者由弱局部–整体陈述 (LG) 的一个证明 \(h\) 得到；再把文献模块的最终蕴含用于开放文献陈述 \(O=\langle h,\ \text{部分局部 Langlands 的存在},\ h\rangle\) 与由 \(h\) 推出的 (V)。所以最终定理不带任何假设；深部陈述、文献模块与 (V) 的推导都在这条链之下（[[zf-statement]]、[[literature-module]]、[[sha-window-bound-v]]）{{status:code-review}}。

## 出处

- paper-jaswal-zenodo §2.1（Lemma 2.1）、§2.2（Lemma 2.2）。
- alpoge-lean-archive：`src/Main.lean`、`src/Statements.lean`（五条最终陈述与四个定义）；`src/Supplements/Kernels/MainTheorems.lean`（`allChi`、`rhOfAll`、`critAll`、`claimAll`）；`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`、`src/Formalism/GammaFactorNonvanishing/CritLine.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（末端推导的证明）。
- Mathlib（提交 0df444a360eaa60ab8c11dca51a86af692955474，tag v4.33.1）：`riemannZeta_one_sub`、`riemannZeta_zero`、`RiemannHypothesis`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）；`riemannZeta_ne_zero_of_one_le_re`（`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`）；`Complex.Gamma_ne_zero_of_re_pos`（`Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean`）；`Complex.Gammaℝ_ne_zero_of_re_pos`（`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean`）；`Complex.cos_eq_zero_iff`；`DirichletCharacter.LFunction_modOne_eq`、`LFunction_changeLevel`、`LFunction_eq_completed_div_gammaFactor`、`IsPrimitive.completedLFunction_one_sub`（`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`）；`DirichletCharacter.conductor_inv`（`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`）；`DirichletCharacter.norm_le_one`（`Mathlib/NumberTheory/DirichletCharacter/Bounds.lean`）。
- 本仓库：`lean/Challenge/Endgame.lean`（命名空间 `RHAudit` 中的 `endgame_riemannHypothesis`、`endgame_zeta_zeros_on_line`、`endgame_zeros_on_line_all`、`endgame_zeros_on_line_primitive`）、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`（输出 `[propext, Classical.choice, Quot.sound]`）、`lean/Challenge/Final.lean`、`lean/comparator/full-development.json`、`lean/README.md`。覆盖检查是 `lean/Checks/EndgameCoversFinal.lean`：导入 `Challenge.Final` 与 `Solution.Endgame`，写出五个 example；2026-11-22 首次检查通过，2026-11-24 收入本仓库，用 `lake build Checks` 重跑。
- comparator：tag v4.33.0（提交 3927ad38）；lean4export：tag v4.33.0（提交 15f6055e）；均用 Lean v4.33.1 构建。
- 原始代码中最终定理上方的链：`UpperTheory.FinalTheorems.riemannHypothesis := riemannHypothesis_of_everyCharacter everyCharacter`；`everyCharacter := everyCharacter_of_row galoisLocalGlobalStrong_recParameter`；`everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)`（`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`）。
