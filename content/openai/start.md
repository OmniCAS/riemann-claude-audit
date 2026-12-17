## 从一条直线到所有数域

先写出[黎曼的函数](#/c/riemann-zeta-function)。在 \(\Re s>1\) 时，

\[
\zeta(s)=\sum_{n\ge1}n^{-s}=\prod_{p}(1-p^{-s})^{-1}.
\]

左边逐个数整数，右边逐个数素数。把右边的每个几何级数展开，每个正整数恰好出现一次。这个等式的算术内容就是唯一分解。在开带 \(0<\Re s<1\) 中谈零点，要用这个函数的[解析延拓](#/c/analytic-continuation)。原级数在这里已经不能照抄。

把 \(\mathbb Q\) 换成一个[数域](#/c/number-field) \(K\)，整数环里的元素未必有唯一分解。非零整理想仍能唯一分成素理想的乘积。用商环的大小 \(N\mathfrak a=|\mathcal O_K/\mathfrak a|\) 代替正整数，就得到

\[
\zeta_K(s)=\sum_{\mathfrak a\ne0}(N\mathfrak a)^{-s}
=\prod_{\mathfrak p}(1-(N\mathfrak p)^{-s})^{-1},\qquad\Re s>1.
\]

[OpenAI 第 384 组的定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L91-L122)断言，**对每一个数域**，\(\zeta_K\) 在开带中的零点都满足 \(\Re s=1/2\)。这就是本专题所说的 ERH。

**取回经典 RH 只要一步。** 在 \(\mathbb Z\) 里，每个非零理想恰好是一个 \(n\mathbb Z\)，其中 \(n>0\)，范数正是 \(n\)。因此 \(\zeta_{\mathbb Q}\) 和 \(\zeta\) 在收敛域相等，由延拓唯一性，在开带也相等。平凡零点、边界上的非消失和 \(s=1\) 的极点要另外处理。想核对 Lean 里这个细节，见[如何回到 Mathlib 的命题](#/openai/lean)。

## 亲手拆开一个欧拉因子

选 \(K=\mathbb Q(i)\)，整数环是 \(\mathbb Z[i]\)。从 \(i^2=-1\) 得到
\(\mathbb Z[i]/p\mathbb Z[i]\simeq \mathbb F_p[t]/(t^2+1)\)。因此一切都取决于 \(t^2+1\) 在模 \(p\) 下怎样分解。下面可以换素数，直接看根、商环和局部因子。

{{SPLIT}}

例如 \(5=(2+i)(2-i)\)，两个不同素理想的范数都是 5，欧拉因子要出现两次。3 则只给一个素理想，范数为 9。把这三种情况与模 4 的非平凡特征 \(\chi_{-4}\) 逐项对照，便得到 \(\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4})\)。两个因子在开带内都全纯，任何一边的零点都无法被另一边的极点抵消。更多见[从二次域到 Artin 函数](#/openai/consequences)。

**为什么不能直接反推一般数域？** 有的数域需要高维表示才能描述素数的分解。即使知道所有 Dirichlet 特征的结论，也还缺少这部分信息。这就是从 Dirichlet 的 GRH 走向数域 ERH 时多出来的问题。

## 零点为什么会影响素数计数

对欧拉乘积取对数导数，会把乘积改写成素理想幂的和。为了先看清指数，退回 \(K=\mathbb Q\)，令 \(\psi(x)=\sum_{p^k\le x}\log p\)。对数导数配合 Mellin 反演得到[显式公式](#/c/explicit-formula)。在 \(x>1\) 且不是素数幂时，

\[
\psi(x)=x-\lim_{T\to\infty}\sum_{|\Im\rho|\le T}\frac{x^\rho}{\rho}
-\log(2\pi)-\frac12\log(1-x^{-2}).
\]

和中按重数计入非平凡零点，并按高度对称截断。写 \(\rho=\beta+i\gamma\)，那么 \(x^\rho=x^\beta e^{i\gamma\log x}\)。实部是振幅的指数，虚部决定振荡频率。若 \(\beta=0.6\)，当 \(x=10^{20}\) 时，仅比较幂次就比 \(\sqrt{x}\) 大 100 倍。但公式还有系数和其他零点，可能相消。**不能由单项变大直接断定整段素数偏多。**

第 384 组要处理的恰是这段距离。它从反面假设出发，选出一批能同时使用的取样区间。下一章先用三行矩阵解释一位数字的价值，再看这种素数偏差怎样与张量的几何下界冲突。

## 如果读到这里卡住了

1. 不熟悉解析数论，可复习[临界带](#/c/critical-strip-line)、[函数方程](#/c/functional-equation-zeta)和[素数定理](#/c/prime-number-theorem)。先问函数方程给出的对称性为什么允许离线成对零点。
2. 不熟悉代数数论，可复习[数域上的扩展黎曼猜想](#/c/extended-riemann-hypothesis)，再把上图的 \(3,5\) 两项手算一次。对照 [MIT 的数论讲义](https://math.mit.edu/classes/18.785/2019fa/LectureNotes18.pdf)阅读欧拉乘积。
3. 进入张量部分前，只需先了解[张量的分组与秩](https://atg.lookeng.cn/?lang=zh#/read/tensor-basics)和[局部量与整体量](https://atg.lookeng.cn/?lang=zh#/read/local-basics)。可以带着“在哪一步允许把两个指标合并”这个问题读下一章。
