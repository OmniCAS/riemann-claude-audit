## 内容

### 数学内容

近正交定理（Theorem S，[[near-orthogonality-theorem-s]]）的第三个结论是维数条款 \(D\le(1+\eta_1)D_\ast\)：目标空间的维数不超过期望维数。期望维数 \(D_\ast\) 是一个体积、两个辅助素数处水平子群的指标与各个权的离散序列的形式维数之积；维数本身由预迹公式中离散序列的重数计数给出。这个包是计数引擎的底层：

1. 亏格上本原子格的平均计数；
2. 计数核的局部分解；
3. 离散序列重数计数背后的计数引擎的叶子（近处、远处、深处与稀少区域的各项估计）。

机制已知：Siegel 均值定理与 Schmidt 的子格计数。

### 读到了哪里

预迹公式、它分成的几个区域，以及后面各个阈值对计数常数的依赖关系，都有书面重构；行计数的一致性与沿族的行界读完了，计数常数只以“对族一致的下界”进入。计数引理本身没有读，最早一条是各个回路计数引理共用的第一步。本书读了它的陈述文件（10 行，证明交给另一个 267 行的模块），没有读证明。另有一处常数相容性检查未完成：维数条款中的水平幂等元，要与一条关于近幂幺元的假设相容；与 PC-6 共用的另一处检查见 [[internal-packages-overview]]。

## 例子

Siegel 均值定理是这一类计数的原型。设 \(n\ge2\)，\(X_n=\mathrm{SL}_n(\mathbb R)/\mathrm{SL}_n(\mathbb Z)\) 是 \(\mathbb R^n\) 中协体积为 \(1\) 的格的空间，带不变的概率测度 \(\mu\)。对 \(\mathbb R^n\) 上的可积函数 \(f\)，
\[
\int_{X_n}\sum_{v\in L\setminus\{0\}}f(v)\,d\mu(L)=\int_{\mathbb R^n}f(x)\,dx,\qquad \int_{X_n}\sum_{v\in L\ \text{本原}}f(v)\,d\mu(L)=\frac1{\zeta(n)}\int_{\mathbb R^n}f(x)\,dx .
\]
取 \(f\) 为面积为 \(A\) 的圆盘的示性函数、\(n=2\)：一个“平均的”幺模平面格在这个圆盘里有 \(A\) 个非零格点，其中本原的约占 \(6/\pi^2\approx0.608\)。包中的计数把这种平均从格点换成子格，从 \(\mathbb R^n\) 换成 Hermite 空间的亏格（[[siegel-mass-formula]]、[[genus-and-class]]）。

## 在本问题中的作用

它给出近正交的维数条款与配套条件 (LIRR)，二者处在配对顺序的起点：近正交给出框架定理的假设，框架定理给出记账中的 (A3)（[[near-orthogonality-theorem-s]]、[[frame-theorem]]）。路线上不同提升链之间的近正交没有已知的文献（[[ten-no-reference-statements]] 第 5 条）。重构把它的规模评为中等、风险为中等。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第五个包与常数检查），§4.6（预迹公式及其四个区域），§11 表格（“离散序列计数”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-5、§4；`audit/Post_Closure_Internal_Residuals.md` PC-5（已读的部分、计数引理、引擎的叶子、开放的检查）。
- 归档（alpoge-lean-archive）：`Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublatticeStatement.lean`（`GlobalTheory.T.count_terms_gramClass_over_sublattice`）与 `Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublattice.lean`。
- Siegel 1945（均值定理）；Schmidt 1968（子格的计数）。
