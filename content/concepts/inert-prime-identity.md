## 陈述

记 \(\Lambda\) 为 [[von-mangoldt-function]]，\(\gamma\) 为 Euler 常数，\(G\) 与 \(G_\chi\) 为[[smoothed-chebyshev-functions]]：
\[
G(y)=\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)-y\log y+(1+\gamma)y,\qquad G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)+\frac{L'}L(1,\chi)\,y .
\]
对实特征 \(\chi\)，\(G_\chi\) 就是这个实值函数。

定理（惰性素数恒等式）。设 \(d>3\) 是素数，\(d\equiv3\pmod4\)，\(\chi=(\tfrac\cdot d)\)，称 \(\chi(p)=-1\) 的素数为惰性的（[[inert-prime-credit]]）。对一切实数 \(a\ge w>0\)，
\[
2\sum_{p\ \text{惰性}}\log p\sum_{i\ \text{奇}}\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+
=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}L(1,\chi)\Bigr)+w\Bigl(G\Bigl(\frac aw\Bigr)-G_\chi\Bigl(\frac aw\Bigr)\Bigr).
\]

左边是惰性素数的截断信用之和（以 \(2\log p\) 加权）加上分歧素数 \(d\) 处的一项，是一个可除性的量；右边是一个显式的主项加上 \(w(G-G_\chi)(a/w)\)。去掉特征，同样的计算给出：

推论（不带特征的形式）。对 \(a\ge w>0\)，记 \(S(a,w)=\sum_{n\le a/w}\Lambda(n)\bigl(\frac an-w\bigr)\)，则
\[
S(a,w)=a\Bigl(\log\frac aw-1-\gamma\Bigr)+w\,G\Bigl(\frac aw\Bigr).
\]

两个等式都是恒等式，不是估计。左边只含 \(n<a/w\) 的素数幂，所以把对素数与 \(i\) 的求和截断在任何 \(N\ge a/w\) 处都不改变它。

## 证明

记 \(y=a/w\)。由 [[inert-prime-credit]] 的命题 3，左边等于
\[
\sum_{n\le y}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=w\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)-w\sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr),
\]
这里用了 \(\frac an-w=w\bigl(\frac yn-1\bigr)\)。按 \(G\) 与 \(G_\chi\) 的定义，
\[
\sum_{n\le y}\Lambda(n)\Bigl(\frac yn-1\Bigr)=G(y)+y\log y-(1+\gamma)y,\qquad \sum_{n\le y}\Lambda(n)\chi(n)\Bigl(\frac yn-1\Bigr)=G_\chi(y)-\frac{L'}L(1,\chi)\,y .
\]
代入并用 \(wy=a\)，得
\[
w\bigl(G(y)-G_\chi(y)\bigr)+a\log y-(1+\gamma)a+a\,\frac{L'}L(1,\chi),
\]
这就是右边。推论是同一计算去掉 \(\chi\) 的部分。

证明只用到两件事：\(1-\chi(p^i)\) 在惰性素数的奇次幂上为 \(2\)、偶次幂上为 \(0\)、在 \(d\) 的幂上为 \(1\)；以及 \(G\)、\(G_\chi\) 定义中的线性项与 \(y\log y\) 项。恒等式中的常数 \(-1-\gamma+\frac{L'}L(1,\chi)\) 正是使 \(G\) 与 \(G_\chi\) 的 Mellin 变换在 \(s=1\) 处全纯的那些常数（[[mellin-transform-chebyshev]]）：它们一旦取错，\(G-G_\chi\) 就会多出一个线性项。

## 例子

\(d=7\)。这时 \(\chi(2)=1\)（\(7\equiv7\pmod8\)），惰性素数是 \(p\equiv3,5,6\pmod7\)：\(3,5,13,17,19,\dots\)，而 \(\frac{L'}L(1,\chi)=0.0156357\ldots\)。

取 \(a=10\)，\(w=1\)，\(y=10\)。左边的项：\(n=3\)（惰性，奇次）权 \(2\)，\(n=5\) 权 \(2\)，\(n=7\)（分歧）权 \(1\)；\(n=2,4,8\)（分裂）与 \(n=9=3^2\)（偶次）权 \(0\)。所以
\[
2\log3\cdot\tfrac73+2\log5\cdot1+\log7\cdot\tfrac37=5.1267+3.2189+0.8340=9.1797 .
\]
右边：主项 \(10(\log10-1-\gamma+0.0156357)=7.4101\)，\(G(10)=1.8608\)，\(G_\chi(10)=0.0912\)，\(w(G-G_\chi)(10)=1.7696\)，和为 \(9.1797\)。

取 \(a=54321\)，\(w=3.7\)：左边是 \(436331.1166\)，主项是 \(436347.1962\)，\(w(G-G_\chi)(a/w)=-16.0796\)，两边之差 \(4.5\times10^{-10}\)，在浮点精度之内。主项约为 \(4\times10^5\)，差项只有 \(16\)：在 \(10^3\le y\le2\times10^6\) 上 \((G-G_\chi)(y)/\sqrt y\) 落在 \([-0.144,\,0.180]\) 中。对 \(d\le83\) 的十二个素数与 \(108\) 组 \((a,w)\) 的逐项核对见[计算一栏](#/computations?at=inert-identity)。

## 在本问题中的作用

这个初等恒等式是格与零点之间的桥：自守对象在惰性素数处的可除性，在这里变成了函数 \(G-G_\chi\)。记账（[[seven-inequalities]]）给出左边的上界：主项加误差，其中主项与这里的主项逐项相同；两边相减，主项完全相消，剩下的是 \(G-G_\chi\) 在各个节点处取值的加权和不超过误差（[[main-term-cancellation]]）。主项中的 \(\frac{L'}L(1,\chi)\) 与大小一侧 CM 周期中的同一项相消，这是相消能够完全的原因。

只用一个二次域只能控制差 \(G-G_\chi\)，而带窗口的判据作用于差时只能把 \(\zeta\) 的零点与 \(L(s,\chi)\) 的零点配平（[[inert-difference-bound]]）。所以这条路线在宿主域上做同样的计算：节点随位处变化，特征换成宿主 Galois 群的全部特征，恒等式的一般形式是[[balance-identity|平衡恒等式]]，再经过对平移与顶的平均得到正组合 \(G_{\operatorname{cyc}\psi}\)（[[level]]、[[core-inequality]]）。

## 出处

- paper-adriazola-route §1（Result 3，式 (1.2)），§5.1 Proposition 5.1 及其证明（含 \(a=54321\)、\(w=3.7\) 的数值核对与 \(d=7\) 时 \((G-G_\chi)/\sqrt x\) 的图），§4.1 Proposition 4.2（不带特征的形式）。
- paper-rubinstein-zeta §I.4.4（式 (I.22)：系数 \(1-\chi_d\)）。
- alpoge-lean-archive：`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`AskMainBalance`，一般形式；`askP`、`askD`）；`Formalism/LocalRingCardinality/DataParams₂.lean`（`Gfun`、`dlogL`）。
- 数值：\(\frac{L'}L(1,\chi)\) 由 Hurwitz zeta 函数在 \(s=1\) 处的 Laurent 展开（双伽马函数与第一个广义 Stieltjes 常数）以 30 位有效数字计算；\(G\)、\(G_\chi\) 由素数幂直接累加。
