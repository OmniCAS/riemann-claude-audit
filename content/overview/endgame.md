本章把最终陈述归结为一条陈述：所有 Dirichlet L 函数在 \(\operatorname{Re}s>\tfrac12\) 上不为零。推导只用经典事实，下面给出完整的短证明。这一推导在 Lean 中的形式版本已由本站的 comparator 核验 {{status:certified}}；它说明的只是从深部陈述到最终陈述这一段，深部陈述本身见[唯一的深部陈述](#/deep-statement)。

## 要推出什么

记

- (ZF)：对每个本原特征 \(\psi\) 与 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\psi)\neq0\)（\(\psi=1\) 时 \(s\neq1\)）；
\(- (\mathrm{ZF}\ast)\)：对每个 Dirichlet 特征 \(\chi\)（本原与否）与 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\chi)\neq0\)，除非 \(\chi=1\) 且 \(s=1\)。

\((\mathrm{ZF}\ast)\) 字面上就是第三个最终定理 (S2) {{status:code-review}}。下面证明 (ZF) \(\Rightarrow (\mathrm{ZF}\ast)\)，以及 \((\mathrm{ZF}\ast) \Rightarrow\) (S1)、(S3)、(S4)。

## 用到的标准事实

\(\zeta\) 的函数方程 \(\zeta(1-s)=2(2\pi)^{-s}\Gamma(s)\cos(\tfrac{\pi s}{2})\zeta(s)\)（\(s\notin\{0,-1,-2,\dots\}\)，\(s\neq1\)）；\(\zeta(0)=-\tfrac12\) 且 \(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上不为零；\(\Gamma(s)\) 与 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) 在 \(\operatorname{Re}s>0\) 上不为零；模 1 的特征给出 \(\zeta\)；诱导特征的 Euler 因子关系；本原特征的完全 \(L\) 函数 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) 满足 \(\Lambda(1-s,\chi)=\epsilon(\chi)N^{s-1/2}\Lambda(s,\chi^{-1})\)，其中 \(\gamma_\chi\) 是 \(\Gamma_{\mathbb R}(s)\) 或 \(\Gamma_{\mathbb R}(s+1)\)；\(\chi^{-1}\) 本原当且仅当 \(\chi\) 本原；\(\lvert\chi(n)\rvert\le1\)。这些都在 Mathlib 中 {{status:code-review}}。

## Euler 因子与伽马因子

**引理 1.** 若 \(\operatorname{Re}s>0\)，则对每个特征 \(\psi\) 与素数 \(p\)，\(1-\psi(p)p^{-s}\neq0\)。因为 \(\lvert\psi(p)p^{-s}\rvert\le p^{-\operatorname{Re}s}<1\) {{status:certified}}。

**引理 2.** 若 \(\operatorname{Re}s>0\)，则 \(\gamma_\chi(s)\neq0\)：它是 \(\Gamma_{\mathbb R}(s)\) 或 \(\Gamma_{\mathbb R}(s+1)\)，两者的自变量实部都为正 {{status:certified}}。

## 从本原特征到全部特征

**命题 3.** (ZF) \(\Rightarrow (\mathrm{ZF}\ast)\)。设 \(\chi\) 模 \(N\)，由导子 \(f\mid N\) 的本原特征 \(\psi\) 诱导。若 \(\chi\neq1\) 则 \(\psi\neq1\)，所以“\(\chi\neq1\) 或 \(s\neq1\)”推出“\(\psi\neq1\) 或 \(s\neq1\)”。由 \(L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\)，第一个因子由 (ZF) 不为零，其余因子由引理 1 不为零 {{status:paper}}。

这一步在开发中位于深部论证之内（深部论证直接给出 \((\mathrm{ZF}\ast)\)），不在本站核验的范围里。开发中的 (ZF) 对 \(\psi=1\) 不排除 \(s=1\)，而是同时断言约定值 \(\zeta(1)\neq0\)，这是对的，所以与上面的说法等价 {{status:paper}}。

## 右半平面推出 RH

**命题 4.** 若 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零，则 RH 成立 {{status:certified}}。

*证明.* 设 \(\zeta(s)=0\)，\(s\neq1\)，\(s\) 不是平凡零点。若 \(\operatorname{Re}s>\tfrac12\)，与假设矛盾；若 \(\operatorname{Re}s=\tfrac12\)，已证完。设 \(\operatorname{Re}s<\tfrac12\)。由 \(\zeta(0)=-\tfrac12\) 得 \(s\neq0\)。令 \(t=1-s\)，则 \(\operatorname{Re}t>\tfrac12\)，\(t\) 不是非正整数，且 \(t\neq1\)。在 \(t\) 处用函数方程：

\[0=\zeta(s)=\zeta(1-t)=2(2\pi)^{-t}\,\Gamma(t)\cos\!\Bigl(\frac{\pi t}{2}\Bigr)\zeta(t).\]

\(2(2\pi)^{-t}\neq0\)；\(\Gamma(t)\neq0\)；\(\zeta(t)\neq0\) 由假设。若 \(\cos(\pi t/2)=0\)，则 \(t=2k+1\)，\(s=-2k\)（\(k\in\mathbb Z\)）：\(k<0\) 给出 \(\operatorname{Re}s\ge2\)，矛盾；\(k=0\) 给出 \(s=0\)，已排除；\(k\ge1\) 给出平凡零点，也已排除。右边不为零，矛盾。∎

**推论.** 把 \((\mathrm{ZF}\ast)\) 用于 \(N=1\) 与平凡特征，得到 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零，再用命题 4 得 (S1) {{status:certified}}。

## 临界线

**命题 5（本原特征）.** 设 \((\mathrm{ZF}\ast)\)，\(\chi\) 模 \(N\) 本原，\(L(s,\chi)=0\)，\(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\) {{status:certified}}。

*证明.* 若 \(\operatorname{Re}s>\tfrac12\)，与 \((\mathrm{ZF}\ast)\) 矛盾。设 \(\operatorname{Re}s<\tfrac12\)。由引理 2，\(\gamma_\chi(s)\neq0\)，所以 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)=0\)。\(\chi^{-1}\) 也本原；对 \(\chi^{-1}\) 在 \(s\) 处用函数方程，\(\Lambda(1-s,\chi^{-1})\) 是 \(\Lambda(s,\chi)=0\) 的倍数，所以 \(L(1-s,\chi^{-1})=0\)。而 \(\operatorname{Re}(1-s)>\tfrac12\)、\(1-s\neq1\)，与 \((\mathrm{ZF}\ast)\) 对 \(\chi^{-1}\) 矛盾。∎

**命题 6（全体特征）.** 设 \((\mathrm{ZF}\ast)\)。对任意 Dirichlet 特征 \(\chi\)，若 \(L(s,\chi)=0\) 且 \(0<\operatorname{Re}s<1\)，则 \(\operatorname{Re}s=\tfrac12\) {{status:certified}}。

*证明.* 设 \(\psi\) 是诱导 \(\chi\) 的本原特征。\(s\neq1\)，所以 \(0=L(s,\chi)=L(s,\psi)\prod_{p\mid N}(1-\psi(p)p^{-s})\)；由引理 1，各 Euler 因子不为零，故 \(L(s,\psi)=0\)，再用命题 5。∎

## Lean 中的核验

本站在 `lean/` 目录里用 comparator 核验了这一推导 {{status:certified}}：

- 版本：comparator 与 lean4export 取 tag v4.33.0，用 Lean v4.33.1 构建；Mathlib 取 tag v4.33.1，与归档的固定版本相同（提交号见本页出处）。
- `Challenge/Endgame.lean` 只导入 Mathlib，在命名空间 `RHAudit` 中写出四个定理 `endgame_riemannHypothesis`、`endgame_zeta_zeros_on_line`、`endgame_zeros_on_line_all`、`endgame_zeros_on_line_primitive`，每个都以“所有 Dirichlet L 函数在半平面 \(\operatorname{Re}s>\tfrac12\) 上不为零”为显式假设；`Solution/Endgame.lean` 只用 Mathlib 证明它们，证明改写自开发中的 `RhOfRight.lean`、`CritLine.lean` 与 `ClaimStrip.lean`。
- comparator 以退出码 0 结束，报告 Lean 默认内核接受解答；`#print axioms` 给出 `[propext, Classical.choice, Quot.sound]`。

第五个最终定理就是这一假设本身。所以这项核验只认证了**从唯一的深部陈述到最终陈述的归约**；深部陈述本身仍然只有第三方核验，本站没有复现 {{status:third-party}}。核验细节见[本站的 comparator 核验](#/our-check)。

## 出处

- 经典事实：Davenport 2000，第 5 章（本原特征）与第 9 章（\(L\) 函数的函数方程）；Mathlib 中的函数方程 `riemannZeta_one_sub`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）与 `DirichletCharacter.IsPrimitive.completedLFunction_one_sub`（`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`）。
- 主线论文：§2.4（窗口判据给出 \(\zeta\) 与 \(L\) 函数在半平面上的非零；末端本身没有单独写出）。
- 归档：`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`、`src/Formalism/GammaFactorNonvanishing/CritLine.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`。
- comparator：<https://github.com/leanprover/comparator>，tag v4.33.0，提交 `3927ad38`；lean4export tag v4.33.0，提交 `15f6055e`；均用 Lean v4.33.1 构建。
- Mathlib：官方仓库提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）。
