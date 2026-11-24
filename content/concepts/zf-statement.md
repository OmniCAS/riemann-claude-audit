## 陈述

设 \(N\ge1\)，\(\chi\) 是模 \(N\) 的 Dirichlet 特征（[[dirichlet-character]]）。\(L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}\) 在 \(\operatorname{Re}s>1\) 上绝对收敛，并延拓为 \(\mathbb C\) 上的亚纯函数：\(\chi\) 不是主特征时它是整函数，\(\chi\) 是主特征时它只在 \(s=1\) 有一个单极点（[[dirichlet-l-function]]）。模 \(1\) 的唯一特征给出 \(\zeta(s)\)。

定义。下面两个陈述记作 (ZF) 与 (ZF*)。

(ZF)：对每个本原 Dirichlet 特征 \(\psi\)（[[primitive-character-conductor]]）与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)，\(L(s,\psi)\neq0\)；\(\psi\) 是模 \(1\) 的平凡特征时除去 \(s=1\)。

(ZF*)：对每个 \(N\ge1\)、每个模 \(N\) 的 Dirichlet 特征 \(\chi\)（本原与否）与每个满足 \(\operatorname{Re}s>\tfrac12\) 的 \(s\)，只要 \(\chi\) 不是主特征或 \(s\neq1\)，就有 \(L(s,\chi)\neq0\)。

命题。(ZF) 与 (ZF*) 等价 {{status:classical}}。

(ZF*) 是 Dirichlet L 函数的广义黎曼猜想在半平面上的形式，也是最终陈述 (S2) 的字面内容（[[final-statement-nonvanishing]]）。函数方程把 \(L(s,\psi)\) 在 \(s\) 处的零点换成 \(L(s,\bar\psi)\) 在 \(1-s\) 处的零点，所以对单个 \(\psi\)，要 \(\psi\) 与 \(\bar\psi\) 都满足 (ZF)，才能推出 \(L(s,\psi)\) 在临界带中的零点都在临界线上（[[critical-line-all]]）。

## 证明

主特征的导子是 \(1\)，所以本原的主特征只有模 \(1\) 的平凡特征。于是 (ZF*) 限制到本原特征上恰好是 (ZF)，除去的点也一致：(ZF*) 推出 (ZF)。下面证明反方向。

引理（Euler 因子）。设 \(\psi\) 是任意 Dirichlet 特征，\(p\) 是素数，\(\operatorname{Re}s>0\)。则 \(1-\psi(p)p^{-s}\neq0\)。

证明。\(\psi(p)\) 是 \(0\) 或单位根，所以 \(|\psi(p)|\le1\)；又 \(|p^{-s}|=p^{-\operatorname{Re}s}<1\)。因此 \(|\psi(p)p^{-s}|<1\)。∎

设 (ZF) 成立，\(\chi\) 是模 \(N\) 的特征，由导子 \(f\mid N\) 的本原特征 \(\chi^*\) 诱导：\((n,N)=1\) 时 \(\chi(n)=\chi^*(n)\)，否则 \(\chi(n)=0\)（[[induced-character]]）。在 \(\operatorname{Re}s>1\) 上比较 Euler 乘积：
\[
L(s,\chi)=\prod_{p\nmid N}\bigl(1-\chi^*(p)p^{-s}\bigr)^{-1}=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)p^{-s}\bigr),
\]
其中 \(p\mid f\) 的因子等于 \(1\)，因为那里 \(\chi^*(p)=0\)。两边都是 \(\mathbb C\) 上的亚纯函数，由唯一性定理，等式在两边都有定义的地方处处成立（[[l-function-imprimitive-factors]]）。

\(\chi\) 是主特征当且仅当 \(\chi^*\) 是模 \(1\) 的平凡特征，这时 \(L(s,\chi^*)=\zeta(s)\)。现在设 \(\operatorname{Re}s>\tfrac12\)，并且 \(\chi\) 不是主特征或 \(s\neq1\)。于是 \(\chi^*\) 不是平凡特征或 \(s\neq1\)，\(s\) 不是任何一边的极点。由 (ZF)，\(L(s,\chi^*)\neq0\)；由引理，每个 Euler 因子不为零。所以 \(L(s,\chi)\neq0\)。∎

在形式化中，深部论证给出的 (ZF) 对平凡特征不除去 \(s=1\)。Mathlib 在极点处给 \(\zeta\) 一个约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\)（[[mathlib-junk-values]]），它不为零，所以形式陈述在 \(s=1\) 处多断言的是一个关于约定值的真命题，与上面的 (ZF) 等价。上面的证明在形式化中照样成立；那里的改变模数的恒等式要求 \(\chi^*\) 非平凡或 \(s\neq1\)，正是 (ZF*) 除去的点。

## 例子

模 \(12\) 的四个特征、它们的取值与 \(L\) 函数如下，其中 \(\chi_{-4}\)、\(\chi_{-3}\) 是模 \(4\)、模 \(3\) 的非平凡特征，\(\chi_{12}\) 是模 \(12\) 的本原偶特征：

| 诱导它的本原特征 | 在 \(1,5,7,11\) 上的取值 | \(L\) 函数 |
|---|---|---|
| 模 \(1\) 的平凡特征（主特征） | \(1,1,1,1\) | \(\zeta(s)(1-2^{-s})(1-3^{-s})\) |
| \(\chi_{-4}\) | \(1,1,-1,-1\) | \(L(s,\chi_{-4})(1+3^{-s})\) |
| \(\chi_{-3}\) | \(1,-1,1,-1\) | \(L(s,\chi_{-3})(1+2^{-s})\) |
| \(\chi_{12}\)（本身本原） | \(1,-1,-1,1\) | \(L(s,\chi_{12})\) |

第二行用到 \(\chi_{-4}(3)=-1\)，第三行用到 \(\chi_{-3}(2)=-1\)。多出的 Euler 因子只在虚轴上为零：\(1+3^{-s}=0\) 当且仅当 \(s=(2k+1)\pi i/\log3\)，最近的是 \(\pm2.8596\,i\)；\(1+2^{-s}\) 的零点最近是 \(\pm4.5324\,i\)；\(1-2^{-s}\) 与 \(1-3^{-s}\) 在 \(s=0\) 与 \(\pm9.0647\,i\)、\(\pm5.7192\,i\) 等处为零。所以这里三个非本原特征的 \(L\) 函数都比诱导它们的本原特征的多出无穷多个零点，它们都在 \(\operatorname{Re}s=0\) 上，与半平面 \(\operatorname{Re}s>\tfrac12\) 无关。主特征的 \(L\) 函数在 \(s=0\) 有二阶零点（虽然 \(\zeta(0)=-\tfrac12\)），在 \(s=1\) 有极点，这就是 (ZF*) 要除去“主特征且 \(s=1\)”的原因。

## 在本问题中的作用

(ZF) 是整条路线要证明的唯一陈述。[[main-theorem-analytic]] 把它归结为对每个本原 \(\psi\) 在窗口上界住 \(G_{\mathrm{cyc}\,\psi}\)，即[[window-inequality]]；全书从[平滑 Chebyshev 函数](#/book/s-chebyshev)一章到[组装](#/book/part-assembly)都在为它服务。在 Lean 代码中，深部论证对一切本原特征给出 (ZF)，再用上面的论证得到 (ZF*)，即最终陈述 (S2)；其余四条最终陈述由[[rh-from-right-half-plane]]与[[critical-line-all]]推出，汇总在[[endgame-reduction]]。(ZF) 与 (ZF*) 在归档中的 Lean 证明已由他人用独立内核检查过，但还没有完整的书面证明；页头的“未追踪”指的是后者。

## 常见误区

(ZF) 不只是关于 \(\zeta\) 的陈述。路线的判据对每个 \(\psi\) 同时排除 \(\zeta\) 与 \(\psi\) 各次幂的 \(L\) 函数的零点，但最终要的是对一切本原特征成立。

不要把 (ZF*) 改成“\(\operatorname{Re}s>0\)”或把它和临界带上的陈述混为一谈：上面的例子说明，非本原特征的 \(L\) 函数可以在 \(\operatorname{Re}s=0\) 上有零点。

## 出处

- Davenport 2000；Montgomery–Vaughan 2007（Dirichlet 特征、本原特征与 Euler 乘积）。
- paper-jaswal-zenodo §2.1（Theorem 1.1 (b)）、§2.2（Lemma 2.2：由本原特征到一切特征）。
- paper-adriazola-route §2.4。
- alpoge-lean-archive：`src/Statements.lean`（`DirichletLNonvanishingRightOfHalf`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`（`UpperTheory.EveryCharacter`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（ZeroFreeAll）。
- Mathlib：`DirichletCharacter.LFunction_changeLevel`（`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`）、`DirichletCharacter.norm_le_one`（`Mathlib/NumberTheory/DirichletCharacter/Bounds.lean`）、`riemannZeta_one`（`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`）。
- 数值用 mpmath 计算。
