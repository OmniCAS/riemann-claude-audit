## 内容

Mathlib 的函数是全函数，在经典数学没有定义的地方取约定值（[[mathlib-junk-values]]）。一条形式陈述若在这些点上取值，它的含义就取决于约定。本页逐条检查五个最终陈述 (S1)–(S4) 碰到的边界情形，结论是：约定值只在两处出现，一处被陈述的条件排除，另一处不为零而使条件变得多余；其余边界情形是经典数学本身的情形，陈述的写法与经典陈述一致。

| 边界情形 | 出现在 | 处理方式 | 对含义的影响 |
|---|---|---|---|
| \(\zeta\) 在极点 \(s=1\) 的约定值 | (S1) | 条件 \(s\neq1\) 排除；约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\neq0\)，所以排除与否结论相同 | 无 |
| 平凡特征的 \(L\) 函数在 \(s=1\) 的约定值 | (S2) | 条件“\(\chi\neq1\) 或 \(s\neq1\)”排除 | 无 |
| 模 \(N=0\) | (S2)–(S4) | 实例参数 `NeZero N` 排除 | 无 |
| 模 \(N=1\) | (S2)–(S4) | 唯一的特征是平凡特征，\(L\) 函数就是 `riemannZeta` | 陈述包含 \(\zeta\) 的情形 |
| 非本原特征 | (S2)、(S3) | 多出的 Euler 因子只在 \(\operatorname{Re}s=0\) 上为零 | (S3) 与 (S4) 等价 |
| 平凡零点 | (S1) | 写作 \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\)，即 \(-2,-4,\dots\) | 与经典陈述一致 |
| 常数 \(\tfrac12\) | 全部 | `s.re : ℝ`，所以 `1 / 2` 是实数 \(0.5\) | 无 |

下面逐条说明。

### \(\zeta(1)\)

Mathlib 的 \(\zeta\) 由完全 \(\zeta\) 函数除以 \(\Gamma_{\mathbb R}\) 定义，在 \(s=1\) 处的值是 \(\zeta(s)-\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 在 \(s\to1\) 时的极限，Mathlib 证明它等于 \((\gamma-\log4\pi)/2\)，并证明它不为零（推导见[[mathlib-junk-values]]）。这不是 Laurent 展开的常数项 \(\gamma\)。(S1) 写了 \(s\neq1\)，所以陈述不依赖这个值；即使不写，因为值不为零，\(s=1\) 也不满足 \(\zeta(s)=0\) 这一假设。

### 平凡特征与 \(s=1\)

对模 \(N\) 的平凡特征 \(\mathbf 1_N\)，当 \(s\neq1\) 时 \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\)；Mathlib 只对 \(s\neq1\) 陈述这一等式，\(s=1\) 处是约定值。(S2) 用“\(\chi\neq1\) 或 \(s\neq1\)”恰好排除这一点。对非平凡特征，\(s=1\) 留在陈述中，\(L(1,\chi)\neq0\) 是经典定理，Mathlib 也证明了它。(S3) 与 (S4) 只看开带 \(0<\operatorname{Re}s<1\)，不含 \(s=1\)。

### 模数与特征

`NeZero N` 使模数取遍正整数。模 \(1\) 的唯一特征是平凡的，Mathlib 证明它的 \(L\) 函数在每一点都等于 `riemannZeta`（包括 \(s=1\)），所以 (S2) 在 \(N=1\) 时就是 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\)、\(s\neq1\) 上无零点；模 \(1\) 的平凡特征是本原的，所以 (S4) 也包含 \(\zeta\)。`DirichletCharacter ℂ N` 在与 \(N\) 不互素的剩余类上取 \(0\)，与教科书一致。非本原特征的 \(L\) 函数没有补回缺少的 Euler 因子，这正是 (S3) 只看开带的原因（[[final-statement-critical-line-all]]）。

### 开发内部的 (ZF)

深部论证内部的半平面陈述 (ZF) 对一切本原特征 \(\psi\) 与一切 \(\operatorname{Re}s>\tfrac12\) 断言 \(L(s,\psi)\neq0\)，对模 \(1\) 的平凡特征也不排除 \(s=1\)。所以它在字面上还包含 \(\zeta(1)\neq0\)，而这只因为约定值不为零才成立。经典的 (ZF) 对平凡特征排除 \(s=1\)；两者之差恰好是 Mathlib 已经证明的一条关于约定值的事实，所以两者等价（[[endgame-reduction]]）。这一约定只在开发内部出现，不进入五个最终陈述。

## 例子

在 \(s=1\) 附近看约定值与经典值的区别。取 \(s=1.001\)，\(\zeta(s)\approx1000.5772\)，减去 \(\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 后约为 \(-0.9774\)，当 \(s\to1\) 时趋于 \(-0.9769\)，而不是 \(\gamma\approx0.5772\)：两者相差 \(\tfrac{\gamma+\log4\pi}{2}\approx1.5541\)，来自 \(1/\Gamma_{\mathbb R}(s)\) 在 \(s=1\) 处的一阶项。这个数无论是多少，都不改变 (S1)：\(s=1\) 已被排除。

再看模 \(2\) 的平凡特征：\(L(s,\chi_0)=(1-2^{-s})\zeta(s)\)，因子 \(1-2^{-s}\) 在 \(s=2\pi ik/\log2\) 处为零，即 \(0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\)，全在 \(\operatorname{Re}s=0\) 上。这些点不在开带内，(S3) 不涉及它们；在 \(\operatorname{Re}s>\tfrac12\) 上 \(|2^{-s}|<1\)，因子不为零，所以对 \(\chi_0\) 的 (S2) 就是 \(\zeta\) 的 (S2)。

## 在本问题中的作用

这是[[statement-faithfulness]]第四问在本问题中的答案：五个最终陈述只在 \(s=1\) 的两处触及约定值，而陈述的条件使它们无关紧要。因此最终陈述的数学含义就是经典的黎曼猜想与 Dirichlet L 函数的广义黎曼猜想，逐条见[五条最终陈述](#/book/s-statements)。开发内部的 (ZF) 依赖 \(\zeta(1)\) 的约定值，这一点在读[[endgame-reduction]]与[[top-condition-implies-zf]]时需要记住。

## 出处

- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）；`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`RiemannHypothesis`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_modOne_eq`、`LFunctionTrivChar_eq_mul_riemannZeta`、`LFunction_changeLevel`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_apply_one_ne_zero`）。
- 归档：`src/Statements.lean`；`src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Formalism.HC.ZeroFreeAll`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）。
- Davenport 2000：诱导特征与 Euler 因子。数值由本书用 mpmath 计算（脚本 `projects/11-22-riemann-claude-audit/playground/writing/event-calc/s2_examples.py`）。
