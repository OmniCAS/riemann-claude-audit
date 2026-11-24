## 定义

设 \(d\equiv3\pmod4\) 是素数，\(\chi=(\tfrac\cdot d)\)。素数 \(p\ne d\) 称为**惰性的**，若 \(\chi(p)=-1\)，即 \(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中保持素（[[prime-splitting-ramification]]、[[quadratic-character-field]]）。

对素数 \(p\) 与整数 \(a\ge1\)，把 \(a!\) 的 \(p\) 进赋值按幂次的奇偶分成两半：
\[
v_p(a!)=O_p(a)+E_p(a),\qquad O_p(a)=\sum_{i\ \text{奇}}\Bigl\lfloor\frac a{p^i}\Bigr\rfloor,\qquad E_p(a)=\sum_{i\ \text{偶},\ i\ge2}\Bigl\lfloor\frac a{p^i}\Bigr\rfloor .
\]
惰性素数 \(p\) 在权 \(a\) 处的**信用**（credit）是奇数半部分去掉取整之后的值
\[
c_p(a)=\sum_{i\ \text{奇}}\frac a{p^i}=\frac{ap}{p^2-1}.
\]
给定**节点**（node）\(w>0\)，**截断信用**是 \(\sum_{i\ \text{奇}}\bigl(\frac a{p^i}-w\bigr)_+\)，其中 \(y_+=\max(y,0)\)。记 \(x=a/w\)，则有斜坡恒等式
\[
\Bigl(\frac a{p^i}-w\Bigr)_+=w\Bigl(\frac x{p^i}-1\Bigr)_+ ,
\]
所以截断信用只看 \(p^i<x\) 的素数幂，权重正是[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]中的斜坡 \((x/n-1)_+\)。

命题 1（Legendre）。\(v_p(a!)=\sum_{i\ge1}\lfloor a/p^i\rfloor=\dfrac{a-s_p(a)}{p-1}\)，其中 \(s_p(a)\) 是 \(a\) 的 \(p\) 进数字之和。

命题 2（两半的大小）。\(\dfrac a{p-1}=\dfrac{ap}{p^2-1}+\dfrac a{p^2-1}\)，并且
\[
0\le c_p(a)-O_p(a)<\tfrac12\bigl(\log_pa+1\bigr)+\tfrac43 .
\]

命题 3（奇数半部分是惰性素数的标志）。对素数幂 \(p^i\)（\(p\ne d\)），\(1-\chi(p^i)\) 在 \(p\) 惰性且 \(i\) 为奇数时等于 \(2\)，其余情形等于 \(0\)；\(1-\chi(d^i)=1\)。因此对 \(a\ge w>0\)，
\[
\sum_{n\le a/w}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=2\sum_{p\ \text{惰性}}\log p\sum_{i\ \text{奇}}\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+ .
\]

右边就是[[inert-prime-identity|惰性素数恒等式]]的左边：截断信用以 \(2\log p\) 加权，对惰性素数求和。

## 证明

命题 1。\(1,\dots,a\) 中被 \(p^i\) 整除的数有 \(\lfloor a/p^i\rfloor\) 个；一个数 \(n\) 恰被 \(p^{v_p(n)}\) 整除，在 \(i=1,\dots,v_p(n)\) 处各被数一次，所以 \(v_p(a!)=\sum_{n\le a}v_p(n)=\sum_i\lfloor a/p^i\rfloor\)。写 \(a=\sum_ja_jp^j\)（\(0\le a_j<p\)），则 \(\lfloor a/p^i\rfloor=\sum_{j\ge i}a_jp^{j-i}\)，对 \(i\ge1\) 求和得 \(\sum_ja_j(p^j-1)/(p-1)=(a-s_p(a))/(p-1)\)。

命题 2。几何级数给出 \(\sum_{i\ \text{奇}}p^{-i}=\frac{p^{-1}}{1-p^{-2}}=\frac p{p^2-1}\) 与 \(\sum_{i\ \text{偶},i\ge2}p^{-i}=\frac1{p^2-1}\)，两者之和是 \(\frac1{p-1}\)。上界 \(O_p(a)\le c_p(a)\) 来自 \(\lfloor y\rfloor\le y\)。下界：设 \(I\) 是满足 \(p^i\le a\) 的奇数 \(i\) 的个数，\(I\le\frac12(\log_pa+1)\)；用 \(\lfloor y\rfloor>y-1\)，
\[
O_p(a)>\sum_{i\ \text{奇},\ p^i\le a}\frac a{p^i}-I=c_p(a)-\sum_{i\ \text{奇},\ p^i>a}\frac a{p^i}-I .
\]
设 \(i_0\) 是满足 \(p^{i_0}>a\) 的最小奇数，则尾部至多 \(\frac a{p^{i_0}}\cdot\frac1{1-p^{-2}}<\frac{p^2}{p^2-1}\le\frac43\)。

命题 3。\(p\ne d\) 时 \(\chi(p^i)=\chi(p)^i\)：\(p\) 分裂时为 \(1\)；\(p\) 惰性时为 \((-1)^i\)。\(\chi(d)=0\)。\(n\le a/w\) 时 \(a/n-w\ge0\)，而 \(n>a/w\) 时斜坡为零，所以左边的和可以写成对一切素数幂的斜坡之和，再按 \(1-\chi(n)\) 的取值分组即得。

## 直观理解

信用为什么恰好是 \(a!\) 的赋值的奇数半部分，来自 CM 椭圆曲线在惰性素数处的形式群。惰性素数处约化是超奇异的，形式群的高为 \(2\)，对数形如 \(X+X^{p^2}/p+X^{p^4}/p^2+\cdots\)；它的逆级数的 \(a\) 次系数损失约 \(a/(p^2-1)\) 的赋值，而 \(a\) 阶导数乘上 \(a!\)，赋值约为 \(a/(p-1)\)。两者之差是
\[
a\Bigl(\frac1{p-1}-\frac1{p^2-1}\Bigr)=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\cdots\Bigr),
\]
只出现 \(p\) 的奇数次幂。在分裂素数处形式群的高为 \(1\)，逆级数损失约 \(a/(p-1)\)，把 \(a!\) 的赋值全部抵消，没有增益（[[valuation-estimate-inert]]）。

节点为什么出现，有两种读法。在赋值估计的证明中，求导用的多项式是各个位处的子式之积；节点决定一个位处的列数，也就是子式的个数，每个子式在被 Frobenius 联到的方向上至多吸收一次求导，所以在尺度 \(p^i\) 上的损失至多是 \(\min(a/p^i,w)\)，留下的是 \((a/p^i-w)_+\)。另一种读法是斜坡恒等式：节点决定检验素数幂的尺度 \(x=a/w\)。在一个位处，惰性素数 \(p\) 的指数形如 \(\sum_{h\ \text{奇}}(a/p^h-w_h)_+\) 减去小的损失，\(w_h\) 是 \(p^h\) 的 Frobenius 再接复共轭所到达的位处的节点（[[host]] 中的伙伴映射）。

节点取两种大小。在区分出来的位处 \(w\approx b=\exp(x^\varepsilon)\)，\(a\approx xb\)：求导约 \(xb\) 次，却只有不超过 \(x\) 的素数幂起作用；每个素数幂贡献约 \(b\) 倍的斜坡值，取整的误差除以 \(b\) 之后看不见了。在其余位处节点很小，检验的尺度 \(a/w\) 至少是 \(\tfrac13\exp(x^{\varepsilon/3})\)，在那么大的尺度上算术级数中素数的分布有好于 \(x\) 的任何幂的无条件误差。节点是正整数，所以 \(a\ge\tfrac13\exp(x^{\varepsilon/3})\)，这迫使 \(b\) 是 \(x\) 的幂的指数（[[rank-scale-relation]]）。

## 例子

\(p=3\)，\(a=100\)：\(100=10201_3\)，\(s_3(100)=4\)，\(v_3(100!)=33+11+3+1=48=(100-4)/2\)。奇数半部分 \(O_3=33+3=36\)，信用 \(c_3(100)=37.5\)；偶数半部分 \(E_3=11+1=12\)，对应 \(100/8=12.5\)。\(p=7\)，\(a=100\)：\(v_7(100!)=14+2=16\)，\(O_7=14\) 对 \(c_7=14.58\)，\(E_7=2\) 对 \(2.08\)。

节点。\(a=81\)，\(p=3\)，\(w=2\)：\(a/3-w=25\)，\(a/27-w=1\)，\(a/243-w<0\)，截断信用是 \(26\)，而不截断的信用是 \(30.375\)。用斜坡写，\(x=40.5\)，\(w(x/3-1)=25\)，\(w(x/27-1)=1\)：只有 \(p^i<40.5\) 的项留下。

一个显示信用的例子。双纽线正弦 \(\operatorname{sl}\) 满足 \(\operatorname{sl}''=-2\operatorname{sl}^3\)，\(\operatorname{sl}(0)=0\)，\(\operatorname{sl}'(0)=1\)；曲线 \(y^2=1-x^4\) 有 \(\mathbb Z[i]\) 的复乘，惰性素数是 \(p\equiv3\pmod4\)。导数 \(A_n=\operatorname{sl}^{(n)}(0)\) 是整数，只在 \(n\equiv1\pmod4\) 时非零：\(A_5=-12\)，\(A_9=3024\)，\(A_{13}=-4390848\)。由递推精确算到 \(n=201\)：对 \(p=3,7,11,19,23,31\) 与 \(5\le n\le201\)、\(n\equiv1\pmod4\)（其余的 \(A_n\) 为零），
\[
\frac{np}{p^2-1}-1<v_p(A_n)\le\frac{np}{p^2-1}+1.65 ;
\]
例如 \(n=101\) 时 \(v_3,v_7,v_{11}\) 分别是 \(37,14,9\)，信用是 \(37.88,14.73,9.26\)。分裂素数 \(5,13,17,29\) 不整除其中任何一个 \(A_n\)。见[计算一栏](#/computations?at=inert-credit)。

## 在本问题中的作用

信用是这条路线中可除性的主项。惰性素数处修正的 theta 核是整的（[[theta-kernel-integrality-inert]]），赋值估计给出以信用为主项的整除指数（[[valuation-estimate-inert]]）；复合映射的可除性在惰性位处整条链的一个模型上一次得到，指数是各次提升之和减去损失，[[column-chain]] 的命题 1 是它的初等形式（[[divisibility-link-condition]]）。命题 3 把截断信用对惰性素数的和换成 \(\Lambda(n)(1-\chi(n))\) 加权的斜坡和，这就是[[inert-prime-identity]]把可除性变成函数 \(G-G_\chi\) 的第一步；在宿主域上，节点随位处变化，同样的计算给出[[balance-identity|平衡恒等式]]。记账中的不等式 (A1) 说可除性的增益在每个惰性位处支配这些截断信用之和，只差显式的损失（[[seven-inequalities]]、[[link-condition-lg]]）。

## 出处

- Legendre 1808；Hardy–Wright 1979：\(n!\) 中素数的幂。
- paper-rubinstein-zeta §I.3（双纽线正弦的导数 \(A_n\)、式 (I.8)–(I.11)、表与 \(1.65\) 的上限），§I.4.3（式 (I.19)–(I.21)：带节点的指数、子式的读法、\(a=81\) 的例子、节点的两种大小）。
- paper-adriazola-route §4.5（阶乘的赋值减去参数的重标度代价，得到信用），§5.2（\(O_p\)、\(E_p\) 的分解）。
- alpoge-lean-archive：`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`askP`、`IsInert`）；`Formalism/LocalRingCardinality/DataParams₂.lean`（`Gfun`）。
- 数值：\(A_n\) 由 \(\operatorname{sl}''=-2\operatorname{sl}^3\) 的整数递推精确计算。
