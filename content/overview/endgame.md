整条路线要证明的只有一条陈述：本原 Dirichlet 特征的 \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 上都不为零。本章说明最终陈述，即黎曼猜想与 Dirichlet L 函数的广义黎曼猜想的几种形式，怎样由它推出。用到的只是函数方程、Euler 乘积与 \(\Gamma\) 函数的经典性质，证明都很短，下面完整给出；各节的细节与例子在本章的各页。其中从 (ZF*) 到最终陈述的一段，Lean 版本经过了 comparator 核验；从 (ZF) 到 (ZF*) 的一步不在这项核验之内。核验不涉及那条深部陈述本身，后者的来历见[唯一的深部陈述](#/deep-statement)。

## 要推出什么

(ZF) 是陈述：对每个本原特征 \(\psi\) 与 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\psi)\neq0\)，\(\psi\) 是模 \(1\) 的平凡特征时除去 \(s=1\)。(ZF*) 是同一陈述对一切 Dirichlet 特征 \(\chi\)（本原与否）的形式，除去的是“\(\chi\) 为主特征且 \(s=1\)”（[[endgame-reduction]]）。

最终陈述有四条：(S1) 黎曼猜想，即 \(\zeta\) 在平凡零点与 \(s=1\) 之外的零点都在 \(\operatorname{Re}s=\tfrac12\) 上；(S2) 就是 (ZF*)；(S3) 对一切特征，\(L(s,\chi)\) 在 \(0<\operatorname{Re}s<1\) 中的零点都在 \(\operatorname{Re}s=\tfrac12\) 上；(S4) 同 (S3)，限于本原特征。Lean 代码的五个最终定理就是这四条，(S1) 写了两遍（[[endgame-reduction]]）。本章证明 (ZF) \(\Rightarrow\) (ZF*) 与 (ZF*) \(\Rightarrow\) (S1)、(S3)、(S4)。

## 用到的标准事实

推导只用十条经典事实，它们都在 Mathlib 中，编号为 (M1)–(M10)，列在[[endgame-reduction]]中：\(\zeta\) 的非对称函数方程，\(\zeta(0)=-\tfrac12\)，\(\zeta\) 在 \(\operatorname{Re}s\ge1\) 上没有零点，\(\Gamma\) 与 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) 在 \(\operatorname{Re}s>0\) 上不为零，余弦的零点，模 \(1\) 的特征给出 \(\zeta\)，诱导特征的 Euler 因子关系，本原特征的完全 \(L\) 函数 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\) 的函数方程
\[
\Lambda(1-s,\chi)=\varepsilon(\chi)\,N^{s-1/2}\,\Lambda(s,\bar\chi),\qquad\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a),
\]
\(\bar\chi\) 与 \(\chi\) 同为本原，以及 \(|\chi(n)|\le1\)。推导不用这条路线自己的任何定义。

## Euler 因子与伽马因子

引理 1。若 \(\operatorname{Re}s>0\)，则对每个特征 \(\psi\) 与素数 \(p\)，\(1-\psi(p)p^{-s}\neq0\)：\(|\psi(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\)。

引理 2。若 \(\operatorname{Re}s>0\)，则 \(\gamma_\chi(s)\) 有限且不为零：\(\Gamma\) 没有零点，极点只在非正整数处，而 \(\operatorname{Re}\tfrac{s+\mathfrak a}2>0\)。

## 从本原特征到全部特征

设 \(\chi\) 模 \(N\)，由本原特征 \(\chi^*\) 诱导。比较 Euler 乘积，\(L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}(1-\chi^*(p)p^{-s})\)。\(\chi\) 是主特征当且仅当 \(\chi^*\) 是模 \(1\) 的平凡特征，所以 (ZF*) 中允许的 \((\chi,s)\) 对应 (ZF) 中允许的 \((\chi^*,s)\)；第一个因子由 (ZF) 不为零，其余因子由引理 1 不为零。所以 (ZF) 推出 (ZF*)；反方向是显然的。在 Lean 代码中，这一步位于深部论证之内。证明与模 \(12\) 的例子见[[endgame-reduction]]。

## 右半平面推出 RH

设 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上不为零，\(\zeta(s)=0\)，\(s\neq1\)，\(s\) 不是平凡零点，并设 \(\operatorname{Re}s<\tfrac12\)。由 \(\zeta(0)=-\tfrac12\) 得 \(s\neq0\)。在 \(t=1-s\) 处用函数方程：
\[
0=\zeta(s)=2(2\pi)^{-t}\,\Gamma(t)\cos\Bigl(\frac{\pi t}2\Bigr)\zeta(t).
\]
因为 \(\operatorname{Re}t>\tfrac12\) 且 \(t\neq1\)，\(\Gamma(t)\) 与 \(\zeta(t)\) 都不为零，所以 \(\cos(\pi t/2)=0\)，\(s=-2k\)；\(k<0\)、\(k=0\)、\(k>0\) 分别与 \(\operatorname{Re}s<\tfrac12\)、\(s\neq0\) 与 \(s\) 不是平凡零点矛盾。所以 \(\operatorname{Re}s=\tfrac12\)。把 (ZF*) 用于模 \(1\) 的特征就得到 (S1)。经由完备的 \(\Lambda=\Gamma_{\mathbb R}\zeta\) 的另一个证明，以及 \(s=-2\) 与 \(s=0\) 处的数值例子，见[[endgame-reduction]]。

## 临界线

设 (ZF*) 成立，\(\chi\) 本原，\(L(s,\chi)=0\)，\(0<\operatorname{Re}s<\tfrac12\)。由引理 2，\(\Lambda(s,\chi)=0\)；对 \(\bar\chi\) 用函数方程得 \(\Lambda(1-s,\bar\chi)=0\)，再由引理 2 得 \(L(1-s,\bar\chi)=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与 (ZF*) 矛盾。\(\operatorname{Re}s>\tfrac12\) 的情形直接与 (ZF*) 矛盾。这是 (S4)。对一般的 \(\chi\)，开带中的零点由引理 1 是 \(L(s,\chi^*)\) 的零点，于是得到 (S3)。完整的证明与例子见[[endgame-reduction]]。

## Lean 中的核验

挑战文件只导入 Mathlib，写出四个定理，以 (ZF*) 为显式假设，结论是 (S1) 的两种写法、(S3) 与 (S4)；解答文件只用 Mathlib 证明它们。comparator 确认两边的陈述完全相同，Lean 内核接受证明，证明只用三条标准公理；另一个文件确认这四个定理以 (ZF*) 为假设恰好给出 Lean 代码的五条最终陈述。所以这项核验认证的只是从 (ZF*) 到最终陈述的推导；无论 (ZF*) 是真是假，它都同样成立。(ZF*) 本身只有第三方的机器检查。它说明了什么、没有说明什么，见[[endgame-reduction]]；文件与复现步骤见[本书的 comparator 核验](#/our-check)。

## 出处

- Davenport 2000；Montgomery–Vaughan 2007（本原特征、Euler 乘积与 \(L\) 函数的函数方程）；Titchmarsh 1986（\(\zeta\) 的函数方程）。
- paper-jaswal-zenodo §2.1（Lemma 2.1）、§2.2（Lemma 2.2）；paper-adriazola-route §2.4。
- 归档：`src/Main.lean`、`src/Statements.lean`、`src/Supplements/Kernels/MainTheorems.lean`、`src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`、`src/Formalism/GammaFactorNonvanishing/CritLine.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`。
- Mathlib 中的函数方程：`riemannZeta_one_sub`（`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`）与 `DirichletCharacter.IsPrimitive.completedLFunction_one_sub`（`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`）。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`、`lean/comparator/endgame-axioms.txt`，运行日期 2026-11-22。
- comparator：<https://github.com/leanprover/comparator>，tag v4.33.0，提交 3927ad38；lean4export tag v4.33.0，提交 15f6055e；均用 Lean v4.33.1 构建。
- Mathlib：官方仓库提交 0df444a360eaa60ab8c11dca51a86af692955474（tag v4.33.1）。
