## 定义

设 \(N\ge1\)，\(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]：同态 \((\mathbb Z/N\mathbb Z)^\times\to\mathbb C^\times\)，延拓到 \(\mathbb Z\) 时在 \(\gcd(n,N)>1\) 处取 0。模 \(N\) 共有 \(\varphi(N)\) 个特征，其中**平凡特征** \(\mathbf 1_N\) 在与 \(N\) 互素的整数上恒为 1。对 \(\operatorname{Re}s>1\)，**Dirichlet L 函数**是

\[
L(s,\chi)=\sum_{n\ge1}\chi(n)\,n^{-s}=\prod_p\bigl(1-\chi(p)p^{-s}\bigr)^{-1},
\]

级数与乘积都绝对收敛（\(|\chi(n)|\le1\)，Euler 乘积来自 \(\chi\) 的完全积性）。

**延拓。** 把 \(n\) 按模 \(N\) 的同余类分组，\(L(s,\chi)=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta(s,a/N)\)，\(\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}\) 是 [[hurwitz-zeta|Hurwitz \(\zeta\) 函数]]。由此 \(L(s,\chi)\) 延拓为 \(\mathbb C\) 上的亚纯函数：

- \(\chi\neq\mathbf 1_N\) 时是整函数（各 Hurwitz \(\zeta\) 在 \(s=1\) 的极点留数都是 1，乘以 \(\sum_a\chi(a)=0\) 后抵消）；
- \(\chi=\mathbf 1_N\) 时 \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\)，在 \(s=1\) 有单极点，留数 \(\prod_{p\mid N}(1-p^{-1})=\varphi(N)/N\)；模 1 时就是 \(\zeta(s)\)。

**本原特征与 Euler 因子。** 每个 \(\chi\) 由唯一的[[primitive-character-conductor|本原特征]] \(\chi^*\)（模它的导子 \(N^*\mid N\)）[[induced-character|诱导]]：两者在与 \(N\) 互素的整数上相同。比较 Euler 乘积，

\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr),
\]

当 \(p\mid N^*\) 时 \(\chi^*(p)=0\)，对应的因子为 1（[[l-function-imprimitive-factors]]）。由于 \(|\chi^*(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\)，这些因子在 \(\operatorname{Re}s>0\) 上都不为零。

**完全 \(L\) 函数与函数方程。** 记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)，按[[character-parity|奇偶性]]取 \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s)\)（\(\chi(-1)=1\)）或 \(\Gamma_{\mathbb R}(s+1)\)（\(\chi(-1)=-1\)），令 \(\Lambda(s,\chi)=\gamma_\chi(s)L(s,\chi)\)（[[completed-dirichlet-l-function]]）。对**本原**的 \(\chi\)，

\[
\Lambda(1-s,\chi)=N^{\,s-1/2}\,\varepsilon(\chi)\,\Lambda(s,\chi^{-1}),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{a}\sqrt N},\quad |\varepsilon(\chi)|=1,
\]

其中 \(a\in\{0,1\}\) 是奇偶指标，\(\tau(\chi)=\sum_{a\bmod N}\chi(a)e^{2\pi ia/N}\) 是 [[gauss-sum|Gauss 和]]（[[functional-equation-dirichlet]]）。这里沿用 Mathlib 的归一化：经典写法把 \((N/\pi)^{(s+a)/2}\) 放进完全 \(L\) 函数，因而函数方程里没有 \(N^{s-1/2}\)。Mathlib 对任意 \(N\ge1\) 与任意（不必本原的）\(\chi\) 定义 `DirichletCharacter.LFunction`，函数方程只对本原特征陈述。

## 直观理解

Dirichlet 特征是把同余类分开的 Fourier 基：由[[character-orthogonality|正交关系]]，\(\frac1{\varphi(N)}\sum_\chi\overline{\chi(a)}\chi(n)\) 是“\(n\equiv a\bmod N\)”的指示函数，所以算术级数中的素数由 \(\sum_\chi\overline{\chi(a)}\bigl(-L'/L(s,\chi)\bigr)\) 控制，每个 \(L(s,\chi)\) 的零点都是一组误差项。平凡特征带来主项（\(s=1\) 的极点），非平凡特征给出振荡项；\(L(1,\chi)\neq0\) 保证主项不被抵消，这就是 [[dirichlet-theorem-primes-ap|Dirichlet 定理]]。

本原与非本原的区别是“少乘了几个 Euler 因子”：非本原特征只是把整除 \(N\) 却不整除导子的那些素数从乘积里拿掉。这些因子只在虚轴 \(\operatorname{Re}s=0\) 上有零点，所以在临界带 \(0<\operatorname{Re}s<1\) 内两者的零点完全相同。真正的数学对象是本原特征的 \(L\) 函数，函数方程与对称性只对它们成立。

## 例子

**模 4 的特征 \(\chi_4\)。** \(\chi_4(n)=0,1,0,-1\) 对应 \(n\equiv0,1,2,3\pmod 4\)。它是奇特征（\(\chi_4(-1)=-1\)），导子为 4，所以本原。

- \(L(1,\chi_4)=1-\tfrac13+\tfrac15-\tfrac17+\cdots=\arctan1=\tfrac\pi4\)（Leibniz 级数；级数在 \(s=1\) 条件收敛，其和就是延拓在 1 处的值）。
- Euler 乘积：\(L(s,\chi_4)=\prod_{p\equiv1(4)}(1-p^{-s})^{-1}\prod_{p\equiv3(4)}(1+p^{-s})^{-1}\)；\(\zeta(s)L(s,\chi_4)\) 是 \(\mathbb Q(i)\) 的 Dedekind \(\zeta\) 函数，Dirichlet 系数是 \(n=a^2+b^2\) 的表示数除以 4。
- Gauss 和与根数：\(\tau(\chi_4)=e^{2\pi i/4}-e^{6\pi i/4}=i-(-i)=2i\)，\(|\tau|=2=\sqrt4\)；\(\varepsilon(\chi_4)=2i/(i\cdot2)=1\)。
- 特殊值：\(L(0,\chi_4)=-B_{1,\chi_4}=-\tfrac14(1\cdot1+3\cdot(-1))=\tfrac12\)；作为奇特征，平凡零点在 \(s=-1,-3,-5,\dots\)（Mathlib 的 `Odd.LFunction_neg_two_mul_nat_sub_one`）。

**一个非本原的例子。** 设 \(\chi\) 是模 12 的特征 \(\chi(n)=\chi_4(n)\)（\(\gcd(n,3)=1\)），\(\chi(n)=0\)（\(3\mid n\)）。它由 \(\chi_4\) 诱导，导子 4，不本原。由上面的公式（\(p=2\) 的因子为 1，因为 \(\chi_4(2)=0\)）：
\[
L(s,\chi)=L(s,\chi_4)\bigl(1-\chi_4(3)3^{-s}\bigr)=L(s,\chi_4)\bigl(1+3^{-s}\bigr).
\]
多出的因子在 \(3^{-s}=-1\)，即 \(s=(2k+1)\pi i/\log3\)（\(k\in\mathbb Z\)）处为零，全部落在 \(\operatorname{Re}s=0\) 上。所以 \(L(s,\chi)\) 比 \(L(s,\chi_4)\) 多出无穷多个零点，但临界带内的零点一个也不多。

**模 3 的平凡特征。** \(L(s,\mathbf 1_3)=\zeta(s)(1-3^{-s})\)。因子 \(1-3^{-s}\) 在 \(s=2\pi ik/\log3\) 处为零，包括 \(s=0\)：虽然 \(\zeta(0)=-\tfrac12\)，却有 \(L(0,\mathbf 1_3)=0\)。这同样是虚轴上的零点。

**模 1。** \(L(s,\mathbf 1_1)=\zeta(s)\)，Mathlib 中是 `LFunction_modOne_eq` {{status:mathlib}}。

## 在本问题中的作用

- **最终陈述 (S2)–(S4)。** 后三条最终陈述都用 Mathlib 的 `DirichletCharacter.LFunction`，对一切 \(N\ge1\)（`[NeZero N]`）与一切模 \(N\) 的特征 \(\chi\) 量化，不要求本原 {{status:code-review}}：(S2) 若 \(\operatorname{Re}s>\tfrac12\) 且（\(\chi\neq1\) 或 \(s\neq1\)），则 \(L(s,\chi)\neq0\)（[[final-statement-nonvanishing]]）；(S3) 对一切特征，\(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\) 推出 \(\operatorname{Re}s=\tfrac12\)（[[final-statement-critical-line-all]]）；(S4) 同上，限于本原特征（[[final-statement-critical-line-primitive]]）。合起来就是 Dirichlet L 函数的[[grh-dirichlet|广义黎曼猜想]]。这些定理在 Lean 内核下成立只有第三方报告 {{status:third-party}}。
- **为什么非本原特征不添加带内零点。** 末端推导由 (S2) 推出 (S3)：若 \(0<\operatorname{Re}s<1\) 且 \(L(s,\chi)=0\)，则因为 Euler 因子在 \(\operatorname{Re}s>0\) 上不为零（[[euler-factor-nonvanishing]]），诱导 \(\chi\) 的本原特征 \(\chi^*\) 也在 \(s\) 处为零；若 \(\operatorname{Re}s<\tfrac12\)，函数方程（\(\Gamma\) 因子在 \(\operatorname{Re}s>0\) 上不为零）给出 \(L(1-s,(\chi^*)^{-1})=0\)，而 \(\operatorname{Re}(1-s)>\tfrac12\)，与 (S2) 矛盾；\(\operatorname{Re}s>\tfrac12\) 直接与 (S2) 矛盾。本站用 comparator 核验了这一推导（`RHAudit.factor_ne_zero`、`RHAudit.prim_zero`、`RHAudit.prim_reflect`、`RHAudit.endgame_zeros_on_line_all`），只用 Mathlib 的 `LFunction_changeLevel` 与 `IsPrimitive.completedLFunction_one_sub` 等事实 {{status:certified}}。反方向，开发的深部论证只针对本原特征（陈述 (ZF)，[[zf-statement]]），再用同一个因子关系推到一切特征（[[zf-implies-zf-star]]）：归档中的 `UpperTheory.Top.imprimitive` 的类型就是“本原特征的半平面非零 \(\Rightarrow\) 一切特征的半平面非零” {{status:code-review}}。
- **在解析归约中。** 平滑函数 \(G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)(x/n-1)+x\operatorname{Re}\tfrac{L'}{L}(1,\chi)\)（[[smoothed-chebyshev-functions]]）要求 \(L(1,\chi)\neq0\)（[[l-nonvanishing-re-one]]，Mathlib 的 `LFunction_apply_one_ne_zero`）；它的 Mellin 变换的极点恰好在 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点 {{status:paper}}。层级把 \(\zeta\) 与一组本原特征的 \(G_\chi\) 以正权重加在一起（[[weighted-g-lambda]]），带窗口的 Landau 判据对这个组合同时排除所有成员的零点。

## 常见误区

- **`LFunction` 不是本原 \(L\) 函数。** 对非本原的 \(\chi\)，Mathlib 的 `LFunction χ` 是 \(\chi\) 作为模 \(N\) 特征的 \(L\) 函数，比本原的少若干 Euler 因子；在虚轴上它有额外的零点，在临界带内与本原的相同。所以 (S3) 对一切特征陈述，既没有变弱也没有变强。
- **`LFunction` 也不是 `LSeries`。** Mathlib 的 `LSeries χ s` 在级数不收敛处（\(\operatorname{Re}s\le1\)）取 0；两者只在 \(\operatorname{Re}s>1\) 上相等（`LFunction_eq_LSeries`）。
- **“\(\chi\neq1\)”指模 \(N\) 的平凡特征。** 对 \(N>1\)，`(1 : DirichletCharacter ℂ N)` 是平凡（主）特征，它不本原（由模 1 的特征诱导），它的 \(L\) 函数在 \(s=1\) 有极点。条件“\(\chi\neq1\) 或 \(s\neq1\)”只排除这一个极点。
- **函数方程只对本原特征成立。** 对非本原特征，多出的 Euler 因子破坏 \(s\leftrightarrow1-s\) 的对称；末端推导因此总是先换到诱导它的本原特征。
- **平凡零点随奇偶性而定。** 偶特征在 \(s=-2,-4,\dots\) 为零（非平凡的偶本原特征还在 \(s=0\) 为零），奇特征在 \(s=-1,-3,\dots\) 为零；模 \(N>1\) 的平凡特征在虚轴上另有零点。它们都不在 \(0<\operatorname{Re}s<1\) 内。
- **范围。** 这里的 GRH 只涉及 Dirichlet L 函数，不包括 Dedekind \(\zeta\) 函数、Hecke L 函数或一般自守 \(L\) 函数。实特征的 \(L\) 函数在 \((0,1)\) 内是否有实零点（[[exceptional-zero-landau-page|例外零点]]）是经典方法无法排除的问题；GRH 包含对它的否定。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：模 \(N\) 的特征与 \(L(s,\chi)\)，\(L(1,\chi)\neq0\)、本原特征与导子、完全 \(L\) 函数与函数方程。
- Washington 1997（*Introduction to Cyclotomic Fields*）：\(L(1-n,\chi)=-B_{n,\chi}/n\)。
- Mathlib（本站固定版本：提交 `0df444a360eaa60ab8c11dca51a86af692955474`，tag v4.33.1）：`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`DirichletCharacter.LFunction`、`LFunction_modOne_eq`、`LFunction_eq_LSeries`、`LFunction_changeLevel`、`LFunctionTrivChar_eq_mul_riemannZeta`、`LFunctionTrivChar_residue_one`、`gammaFactor`、`completedLFunction`、`LFunction_eq_completed_div_gammaFactor`、`rootNumber`、`IsPrimitive.completedLFunction_one_sub`、`Even.LFunction_neg_two_mul_nat_add_one`、`Odd.LFunction_neg_two_mul_nat_sub_one`）；`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`LFunction_ne_zero_of_one_le_re`、`LFunction_apply_one_ne_zero`）；`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`conductor`、`IsPrimitive`、`primitiveCharacter`、`changeLevel_primitiveCharacter`、`Even`、`Odd`）；`Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean`（`DirichletCharacter.LSeries_eulerProduct_hasProd`）。
- 主线论文（paper-adriazola-route）§2.1（\(G_\chi\) 的定义 (2.2) 与其 Mellin 变换 (2.4)–(2.5)）。
- 归档：`src/Statements.lean`、`src/Main.lean`；`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.factor_ne_zero`、`Claim.prim_zero`、`Claim.prim_reflect`、`Claim.strip`）；`src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean`（`UpperTheory.Top.imprimitive`）。
- 本仓库：`lean/Solution/Endgame.lean`、`lean/comparator/endgame.json`。
