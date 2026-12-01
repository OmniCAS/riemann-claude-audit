## 内容

Mathlib 的函数是全函数，在经典数学没有定义的地方也取一个约定值（[[mathlib-junk-values]]）。一条形式陈述若在这些点上取值，它的含义就取决于约定。本页逐条检查四条最终陈述 (S1)–(S4) 碰到的边界情形。结论是：约定值只在 \(s=1\) 的两处出现，一处被陈述的条件排除，另一处的值不为零，使条件变得多余；其余边界情形是经典数学本身的情形，陈述的写法与经典陈述一致。

| 边界情形 | 出现在 | 处理方式 | 对含义的影响 |
|---|---|---|---|
| \(\zeta\) 在极点 \(s=1\) 的约定值 | (S1) | 条件 \(s\neq1\) 排除；约定值 \((\gamma-\log4\pi)/2\neq0\)，排除与否结论相同 | 无 |
| 主特征的 \(L\) 函数在 \(s=1\) 的约定值 | (S2) | 条件“\(\chi\neq1\) 或 \(s\neq1\)”排除 | 无 |
| 模 \(N=0\) | (S2)–(S4) | 实例参数 `NeZero N` 排除 | 无 |
| 模 \(N=1\) | (S2)–(S4) | 唯一的特征是主特征，它的 \(L\) 函数就是 `riemannZeta` | 陈述包含 \(\zeta\) 的情形 |
| 非本原特征 | (S2)、(S3) | 多出的 Euler 因子只在 \(\operatorname{Re}s=0\) 上为零 | (S3) 与 (S4) 等价 |
| 偶特征在 \(s=0\) 的零点 | (S3) | 开带不含 \(\operatorname{Re}s=0\) | 与经典陈述一致 |
| 平凡零点 | (S1) | 写作 \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\)，即 \(-2,-4,\dots\) | 与经典陈述一致 |
| 常数 \(\tfrac12\) | 全部 | `s.re` 的类型是 \(\mathbb R\)，`1 / 2` 是实数 \(0.5\) | 无 |

### \(\zeta(1)\)

Mathlib 的 \(\zeta\) 由完全 \(\zeta\) 函数除以 \(\Gamma_{\mathbb R}\) 定义，在 \(s=1\) 处的值是 \(\zeta(s)-\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 在 \(s\to1\) 时的极限，Mathlib 证明它等于 \((\gamma-\log4\pi)/2\) 并且不为零（推导见[[mathlib-junk-values]]）。它不是 Laurent 展开的常数项 \(\gamma\)。(S1) 写了 \(s\neq1\)，所以陈述不依赖这个值；即使不写，\(s=1\) 也不满足 \(\zeta(s)=0\) 这一假设。

### 主特征与 \(s=1\)

对模 \(N\) 的主特征 \(\mathbf 1_N\)，当 \(s\neq1\) 时 \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\)；Mathlib 只对 \(s\neq1\) 陈述这一等式，\(s=1\) 处是约定值。(S2) 用“\(\chi\neq1\) 或 \(s\neq1\)”恰好排除这一点。对非主特征，\(s=1\) 留在陈述中，\(L(1,\chi)\neq0\) 是经典定理，Mathlib 也证明了它；形式化在 (S2) 的证明中正是用这条定理处理 \(s=1\) 的情形（[[final-statement-nonvanishing]]）。(S3) 与 (S4) 只看开带 \(0<\operatorname{Re}s<1\)，不含 \(s=1\)。

### 模数与特征

`NeZero N` 使模数取遍正整数；`ZMod 0` 是 \(\mathbb Z\)，对它求和没有意义，Mathlib 的 \(L\) 函数本来就要求 \(N\ge1\)（[[mathlib-dirichlet-l-function]]）。模 \(1\) 的唯一特征是主特征，Mathlib 证明它的 \(L\) 函数在每一点都等于 `riemannZeta`（包括 \(s=1\)）；它是本原的，所以 (S2) 与 (S4) 都包含 \(\zeta\) 的情形。`DirichletCharacter ℂ N` 在不与 \(N\) 互素的剩余类上取 \(0\)，与教科书一致。非本原特征的 \(L\) 函数没有补回缺少的 Euler 因子，这正是 (S3) 只看开带的原因（[[final-statement-critical-line-all]]）。

## 例子

在 \(s=1\) 附近比较约定值与经典的展开。取 \(s=1.001\)：\(\zeta(s)\approx1000.5772\)，减去 \(\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) 后约为 \(-0.9774\)，当 \(s\to1\) 时趋于 \(-0.9769\)，而不是 \(\gamma\approx0.5772\)：两者相差 \(\tfrac{\gamma+\log4\pi}{2}\approx1.5541\)，来自 \(1/\Gamma_{\mathbb R}(s)\) 在 \(s=1\) 处的一阶项。这个数无论是多少，都不改变 (S1)，因为 \(s=1\) 已被排除。

再看模 \(2\) 的主特征：\(L(s,\chi_0)=(1-2^{-s})\zeta(s)\)。因子 \(1-2^{-s}\) 在 \(s=2\pi ik/\log2\) 处为零，即 \(0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\)，全在 \(\operatorname{Re}s=0\) 上。这些点不在开带内，(S3) 不涉及它们；在 \(\operatorname{Re}s>\tfrac12\) 上 \(|2^{-s}|<1\)，因子不为零，所以对 \(\chi_0\) 的 (S2) 就是 \(\zeta\) 的 (S2)。

## 在本问题中的作用

这是[[statement-faithfulness]]中“约定值是否被触及”一问在本书所讲的四条陈述上的答案：约定值只在 \(s=1\) 的两处出现，陈述的条件使它们无关紧要。所以最终陈述的数学含义就是经典的黎曼猜想与 Dirichlet \(L\) 函数的广义黎曼猜想。

## 出处

- Lean，在提交 `72fead10` 处对照：`Statements.lean`；`New/Reduction/OneSidedBound.lean`（`New.grh` 用 `DirichletCharacter.LFunction_ne_zero_of_one_le_re` 处理 \(s=1\)）。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`（`riemannZeta_one`、`riemannZeta_one_ne_zero`）；`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`riemannZeta`、`riemannZeta_neg_two_mul_nat_add_one`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`LFunction_modOne_eq`、`LFunctionTrivChar_eq_mul_riemannZeta`、`LFunction_changeLevel`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_apply_one_ne_zero`、`LFunction_ne_zero_of_one_le_re`）。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页：条件 \(s\neq1\) 的来由与 \(\operatorname{Re}s\le0\) 的零点）。
- Davenport 2000：诱导特征与 Euler 因子。数值用双精度计算。
