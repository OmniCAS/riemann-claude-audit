## 陈述

设 \(R>0\)，\(f\) 在开圆盘 \(|s-c|<R\) 上全纯，在闭圆盘上连续。令
\[
M=\max_{|s-c|=R}\operatorname{Re}f(s)-\operatorname{Re}f(c).
\]
由实部的最大值原理可知 \(M\ge0\)。Borel–Carathéodory 不等式（Borel–Carathéodory inequality）断言，对 \(0<r<R\)，
\[
\max_{|s-c|\le r}|f(s)-f(c)|\le \frac{2r}{R-r}\,M .
\]
圆周上只需要实部的上界，便可控制较小圆盘上整个复函数相对于中心值的变化。若 \(f=\log L\) 是某个无零点全纯函数的对数，则 \(\operatorname{Re}f=\log|L|\)。因此，只掌握 \(|L|\) 的上界，也能控制这个对数在较小圆盘上的变化。

## 证明

置 \(h(s)=f(s)-f(c)\)，则 \(h(c)=0\)，且在圆盘上 \(\operatorname{Re}h\le M\)。若 \(M=0\)，实部在内点取得最大值，故为常数。由全纯性，\(h\) 也是常数，只能恒为零。

若 \(M>0\)，令 \(q(s)=h(s)/(2M-h(s))\)。分母的实部至少为 \(M\)，所以 \(q\) 在圆盘内全纯。由
\[
|2M-h|^2-|h|^2=4M(M-\operatorname{Re}h)\ge0
\]
可知 \(|q|\le1\)。又 \(q(c)=0\)，在半径为 \(R\) 的圆盘上应用 Schwarz 引理，得到 \(|q(s)|\le |s-c|/R\)。解出 \(h=2Mq/(1+q)\)，再用 \(|1+q|\ge1-|q|\)，便得到所需的不等式。

## 例子

取 \(c=3\)、\(R=1\)。在闭圆盘 \(|s-3|\le1\) 内，\(\operatorname{Re}s\ge2\)，所以 \(\zeta\) 全纯且无零点。取 \(f(s)=\log\zeta(s)\) 的全纯分支，使 \(f(3)\) 为实数。由绝对收敛的级数可知 \(|\zeta(s)|\le\zeta(2)=\pi^2/6\)。因此 \(M\le\log(\zeta(2)/\zeta(3))\)，取 \(r=1/2\) 便得到
\[
\max_{|s-3|\le1/2}|\log\zeta(s)-\log\zeta(3)|
\le 2\log\frac{\zeta(2)}{\zeta(3)}\approx0.6273.
\]
用半径 \(1/2\) 的[[cauchy-estimates|导数估计]]，还得到 \(|\zeta'(3)/\zeta(3)|\le4\log(\zeta(2)/\zeta(3))\approx1.2547\)。换一个对数分支只会加上常数，因而不改变这两个估计。

同一方法还可在含有零点的较大圆盘上使用。取 \(c=2+it\)，其中 \(|t|\ge3\)，把圆盘 \(|s-c|\le3/2\) 中的零点按重数列出，记总数为 \(N\)。令 \(Q(s)\) 为 \(\zeta(s)\) 除以这些因子 \(s-\rho\) 所得的全纯函数。它在该闭圆盘上无零点。为了估计它的模，改在较大的圆周 \(|s-c|=7/4\) 上计算，每个被除去的因子的模至少为 \(1/4\)。由最大模原理和减去极点后的积分表示 \(\zeta(s)=1/(s-1)+1-s\int_1^\infty\{x\}x^{-s-1}\,dx\)，得到 \(\max_{|s-c|\le3/2}|Q(s)|\le C(1+|t|)4^N\)。另一方面，圆心处有 \(|Q(c)|\ge \zeta(2)^{-1}(3/2)^{-N}\)，因为绝对收敛的乘积给出 \(|\zeta(c)|\ge1/\zeta(2)\)。

单位高度内的零点计数给出 \(N=O(\log(2+|t|))\)。于是对 \(\log Q\) 使用本节不等式，在半径 \(5/4\) 的圆盘上所得模界为 \(O(\log(2+|t|))\)，这里对数已减去圆心处的值。再用半径 \(1/8\) 的导数估计，就可以在 \(|s-c|\le9/8\) 内得到 \(\zeta'/\zeta(s)=\sum_\rho(s-\rho)^{-1}+O(\log(2+|t|))\)，等式在非零点处成立。

## 在本问题中的作用

在 \(\zeta\) 或 Dirichlet \(L\) 函数的研究中，先在局部圆盘内去掉已知的零点和极点，剩下的全纯无零点因子才可以取全纯对数。若这个因子的模有上界，而且已知圆心处的值，就可以用本节的不等式和导数估计控制它的对数导数。把去掉的因子加回去，各个零点便以简单分式出现。这是[[zero-free-region-zeta|经典无零点区域]]和显式公式的移线估计中常用的局部分析。

例如，利用对数导数的素数幂展开和非负三角多项式 \(3+4\cos v+\cos(2v)=2(1+\cos v)^2\)，可以把实点 \(\sigma>1\) 与 \(\sigma+it,\sigma+2it\) 处的估计合在一起。若 \(\beta+it\) 是靠近直线 \(\operatorname{Re}s=1\) 的零点，则极点与零点分别贡献 \(3/(\sigma-1)\) 和 \(-4/(\sigma-\beta)\)，其余零点项均非正。所以 \(4/(\sigma-\beta)\le3/(\sigma-1)+C\log|t|\)，其中 \(C>0\)。取 \(\sigma-1\) 为 \(1/\log|t|\) 的一个充分小的正倍数，使得 \(C(\sigma-1)\log|t|\le1/2\)，便可得到 \(1-\beta\) 的正下界，其数量级为 \(1/\log|t|\)。

[证明路线](#/book/part-statement)以[[l-nonvanishing-re-one|直线上的不消失]]为经典输入，并在[[mellin-transform-chebyshev|平滑和的变换]]中使用 \(L'/L\) 的亚纯分解。窗口论证的圆盘估计则直接作用于减去最近极点后的 Mellin 变换，见[[windowed-landau-pole-data]]。本节给出同类局部问题的另一种起点，即只有某个解析对数的实部上界时，怎样先取得可用于导数估计的模上界。

## 出处

Titchmarsh 1939，*The Theory of Functions*，Borel–Carathéodory 不等式。Titchmarsh 1986，*The Theory of the Riemann Zeta-Function*，零点附近的对数导数估计及经典无零点区域。
