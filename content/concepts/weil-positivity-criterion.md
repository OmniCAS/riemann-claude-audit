## 陈述

上一节用积分变换观察逼近空间，这里用它建立检验函数上的二次型。设 \(\rho\) 遍历非平凡零点，按重数计，并令 \(t_\rho=-i(\rho-\tfrac12)\)。对 \(g\in C_c^\infty(\mathbb R)\)，写 \(\widehat g(t)=\int_{\mathbb R}g(u)e^{itu}\,du\)，定义
\[
W(g)=\sum_\rho\widehat g(t_\rho).
\]
变换在固定的水平带内迅速衰减，故该和绝对收敛。由对称性，可以把 \(g\) 换成它的偶部再应用 [[guinand-weil-explicit-formula|显式公式]]。令 \(h=\widehat g\)。具体的公式为
\[
\begin{aligned}
W(g)={}&h(i/2)+h(-i/2)-g(0)\log\pi\\
 &+\frac1{2\pi}\int_{\mathbb R}h(t)
 \operatorname{Re}\frac{\Gamma'}{\Gamma}(\tfrac14+it/2)\,dt\\
 &-\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}
 \bigl(g(\log n)+g(-\log n)\bigr).
\end{aligned}
\]
最后一行只在素数幂上取值，并且由于 \(g\) 的支撑紧，非零项只有有限多个。即使 \(g\) 不是偶函数，伽马因子也可用上面这个偶核来积分。

对 \(k\in C_c^\infty(\mathbb R)\)，写 \(\widetilde k(u)=\overline{k(-u)}\)，并以 \(*\) 表示卷积。[[riemann-hypothesis]] 成立，当且仅当每个这样的复值 \(k\) 都满足 \(W(k*\widetilde k)\ge0\)。

## 证明

卷积的变换为 \(\widehat k(t)\overline{\widehat k(\bar t)}\)。在黎曼猜想下，所有 \(t_\rho\) 都是实数，故 \(W(k*\widetilde k)=\sum_\rho|\widehat k(t_\rho)|^2\ge0\)。

反过来，设上述二次型半正定。由零点对称性，配对 \(W(k*\widetilde l)\) 是厄米的，因而满足 Cauchy–施瓦茨不等式。令 \(k_v(u)=k(u-v)\)。因为 \(k_v*\widetilde k_v=k*\widetilde k\)，所以 \(F(v)=W(k_v*\widetilde k)\) 在实轴上的模不超过 \(W(k*\widetilde k)\)。其在正半轴上的 Laplace 变换因此在 \(\operatorname{Re}s>0\) 中全纯。在 \(\operatorname{Re}s>1/2\) 中逐项积分，得
\[
\int_0^\infty F(v)e^{-sv}\,dv
 =\sum_\rho\frac{\widehat k(t_\rho)\overline{\widehat k(\bar t_\rho)}}{s-it_\rho}.
\]
右边在去掉分母为零的点后于紧集上一致收敛，给出亚纯延拓。若有一个零点的实部大于 \(1/2\)，则相应的 \(it_\rho\) 位于右半平面。取积分为 \(1\)、支撑足够靠近原点的光滑 \(k\)，就能使 \(\widehat k(t_\rho)\) 与 \(\widehat k(\bar t_\rho)\) 都接近 \(1\)。该点于是给出非零留数，同一零点的重数只把留数乘以一个正整数。这与变换的全纯性矛盾。函数方程再排除临界线左边的零点。

## 例子

取 \(a=\tfrac12\log2\)，用 \(k=\mathbf 1_{[-a,a]}\) 说明如何计算。此处的结果可由光滑化得到，因为其卷积 \(g(u)=(2a-|u|)_+\) 的变换 \(h(t)=4\sin^2(at)/t^2\) 在有界水平带内已有 \(O((1+|t|)^{-2})\) 的衰减。具体可将 \(k\) 与一族积分为 \(1\) 的偶光滑核卷积，核的支撑逐渐缩到原点。在变换侧，这给 \(h\) 乘上趋于 \(1\) 的有界因子。原有的二次衰减足以保证零点求和与极限可以交换。由于 \(g\) 的支撑在 \([-\log2,\log2]\) 且端点值为零，素数幂项全消失。极点项相加等于 \(32\sinh^2(a/2)=12\sqrt2-16\approx0.97056\)，而 \(-g(0)\log\pi\approx-0.79347\)。

伽马因子的积分可以用其对数导数的积分表示直接计算，得到
\[
-\gamma g(0)+\int_0^\infty
\frac{e^{-u}g(0)-e^{-u/4}g(u/2)}{1-e^{-u}}\,du
\approx-0.04999.
\]
三项相加给出 \(W(g)\approx0.12711\)。随着支撑变宽，素数幂项进入计算。判据要求对于任意支撑与任意检验函数都得到非负值。

## 在本问题中的作用

显式公式把关于全部零点的条件转成由素数幂与伽马因子给出的正性。[等价形式与推论](#/book/p-equivalents) 中的系数判据也要求一整族非负性。这里的检验函数还能平移，平移后的有界性足以约束零点的位置。[证明路线](#/book/part-statement)经 [[windowed-landau-criterion|窗口判据]] 排除零点，其中用到的符号来自 [[positive-residue-real-zeros|实零点处的留数]]。下一章转向无条件的结果，先考察能从右端排除多宽的零点区域。

## 常见误区

要检验的是二次型的半正定性。条件 \(g(u)\ge0\) 与此处的卷积结构是两回事。譬如区间 \([-1,1]\) 的指示函数本身非负，但其变换 \(2\sin t/t\) 在 \(t=3\pi/2\) 处等于 \(-4/(3\pi)\)。对这个指示函数作足够小的光滑化仍保留变换的负值。因此，点态非负的光滑函数也未必能写成 \(k*\widetilde k\)。

## 出处

- Weil 1952，《Sur les “formules explicites” de la théorie des nombres premiers》：显式公式与正性判据。
- Bombieri 2000，《Remarks on Weil's quadratic functional in the theory of prime numbers》：二次型与局部正性。
- Iwaniec 与 Kowalski 2004，《Analytic Number Theory》：显式公式与检验函数。
