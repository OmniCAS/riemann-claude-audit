几份重构都把这条路线描述为换上一个好得多的“整数”之后的 Chebyshev 论证。这一页讲这个经典论证：一个整数被哪些素数整除、它有多大，两相比较就得到素数和的上界。然后说明它为什么只能给出常数级的精度，以及一个更好的“整数”必须满足哪些条件。

## 一个整数的两种信息

设 \(N=\binom{2n}n\)。每个满足 \(n<p\le2n\) 的素数 \(p\) 整除 \((2n)!\) 而不整除 \((n!)^2\)，所以整除 \(N\)；另一方面 \(N\le(1+1)^{2n}=4^n\)。一个被若干不同素数整除的正整数不小于它们的乘积，于是
\[
\theta(2n)-\theta(n)=\sum_{n<p\le2n}\log p\le\log\binom{2n}n\le n\log4 ,
\]
其中 \(\theta(x)=\sum_{p\le x}\log p\)。把这一论证稍加改写（用 \(\binom{2m+1}m\)）并逐次折半，得到对一切 \(x\ge1\) 成立的 \(\theta(x)\le x\log4\approx1.386x\) {{status:classical}}（[[chebyshev-erdos-divisibility]]）。

一般的原理是：若非零整数 \(\Delta\) 对集合 \(S\) 中每个素数 \(p\) 被 \(p^{e_p}\) 整除，则
\[
\sum_{p\in S}e_p\log p\le\log|\Delta| .
\]
对非零代数整数，这就是乘积公式 \(\sum_v\log|\Delta|_v=0\)：在有限位处可除得越多，在阿基米德位处就必须越大（[[divisibility-versus-size]]）{{status:classical}}。可除性是逐个素数的陈述，大小是关于实数的陈述，这个不等式是两者之间的桥。它总是指向同一个方向：给素数一个上界，这正是[第一页](#/ideas-primes-zeros)的单侧判据需要的方向。它也是 Stepanov 方法中“零点数不超过极点数”在整数上的版本。

## 数值

| \(n\) | \(\theta(2n)-\theta(n)\) | \(\log\binom{2n}n\) | \(n\log4\) | \((\theta(2n)-\theta(n))/n\) |
|---|---|---|---|---|
| 10 | 10.74 | 12.13 | 13.86 | 1.0740 |
| 100 | 104.84 | 135.75 | 138.63 | 1.0484 |
| 1000 | 983.59 | 1382.27 | 1386.29 | 0.9836 |
| \(10^4\) | 9909.32 | 13857.77 | 13862.94 | 0.9909 |
| \(10^5\) | 99833.58 | 138623.11 | 138629.44 | 0.9983 |
| \(10^6\) | 1000103.55 | 1386286.88 | 1386294.36 | 1.0001 |

不等式处处成立，但永远差一个常数因子：由素数定理，左边约为 \(n\)，界却是 \(1.386n\)；而 RH 说的是误差为 \(O(\sqrt n\log^2n)\)。大小这一侧其实几乎没有损失：\(\log\binom{2n}n\) 与 \(n\log4\) 只差 \(O(\log n)\)。损失全在可除性一侧：\(N\) 还被许多不大于 \(n\) 的素数整除，这些素数的指数没有进入左边。数据见[计算一栏](#/computations?at=toy-finite-field)。

## 卡在哪里

\(N\) 的可除性是精确知道的，问题在于它的形状。由 Legendre 公式，\(p\) 在 \(n!\) 中的指数是 \(\sum_{h\ge1}\lfloor n/p^h\rfloor\)，所以
\[
\log n!=\sum_{r\le n}\Lambda(r)\Bigl\lfloor\frac nr\Bigr\rfloor .
\]
左边由 Stirling 公式等于 \(n\log n-n+O(\log n)\)。如果没有取整，右边就是 \(n\sum_{r\le n}\Lambda(r)/r=S(n)+\psi(n)\)，其中 \(S(n)=\sum_{r\le n}\Lambda(r)(n/r-1)\) 正是[第一页](#/ideas-primes-zeros)的平滑素数和的主体。可是取整在那里：写 \(\lfloor n/r\rfloor=n/r-\{n/r\}\)，小数部分贡献 \(\sum_{r\le n}\Lambda(r)\{n/r\}\)，大小是 \(n\) 的量级，与左边的 \(-n\) 一样大。关于 \(\psi(n)-n\) 的全部信息都藏在这些小数部分里，这个恒等式分不出来。所以 Chebyshev 的方法只给出 \(c_1n\le\psi(n)\le c_2n\) {{status:classical}}。阶乘之比也一样：\(p^h\) 在 \(\binom{2n}n\) 中的贡献 \(\lfloor2n/p^h\rfloor-2\lfloor n/p^h\rfloor\) 只取 0 与 1，是一个阶梯，永远不是平滑的。

同一原理也给出下界。Hilbert 矩阵 \(H_n=\bigl(1/(i+j+1)\bigr)_{0\le i,j<n}\) 乘以 \(\operatorname{lcm}(1,\dots,2n-1)\) 后是整数矩阵，行列式非零，所以至少为 1；由 \(\det H_n\) 的闭式得到 \(\psi(N)\ge(\log2)N-O(1)\)。整数的行列式给出一个方向的不等式，常数同样比素数定理的 1 差；[上一页](#/ideas-stepanov)说过，把辅助多项式取幂也提不高这个常数。

![Hilbert 矩阵行列式的对数随阶数的变化](figures/hilbert-det.svg)

*图：\(-\log\det H_n/n^2\) 对 \(n\le400\)，趋向 \(\log4\)。\(1/\det H_n\) 是整数：整系数多项式的格 \(\mathbb Z[x]_{<n}\) 在 \(L^2[0,1]\) 中的协体积极小，整性与大小在这里正面相遇。见[计算一栏](#/computations?at=chebyshev-hilbert)。*

## 更好的“整数”要满足什么

由上面的分析，一个能把比较做到 \(\sqrt x\) 精度的非零“整数” \(\Delta\) 至少要满足三条：

1. \(p^h\) 在 \(\Delta\) 中的指数是 \(p^h\) 的平滑函数，例如斜坡 \((x/p^h-1)_+\)，没有取整，或者取整的影响可以忽略；
2. \(\log|\Delta|\) 的误差远小于它的线性项，大约要小一个因子 \(x^{-1/2}\)；
3. 出现的素数是全部素数，或者是一个能与全部素数联系起来的素数集合。

没有哪个单独的整数同时满足这三条。这条路线声称的回答是：复乘椭圆曲线上函数的导数，在惰性素数 \(p\) 处可除到平滑的指数 \(a/p+a/p^3+\cdots\)；减去一个权 \(w\)，每一项 \(a/p^h\) 变成 \((a/p^h-w)_+=w(x/p^h-1)_+\)，\(x=a/w\)，恰好是 \(G\) 用的斜坡；为了把大小控制到线性项，单个数要换成由 theta 级数构造的格之间的映射 {{status:reconstruction}}。一份重构给出了一个玩具模型：可除性 \(D(a)=\sum_{n\le a}\Lambda(n)(1-\chi(n))(a/n-1)\)，大小 \(M(a)=a\bigl(\log a-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)\)，两者的主项都是 \(a\log a\)，而恰好
\[
D(a)-M(a)=G(a)-G_\chi(a).
\]
所以“可除性不超过大小”在这里是 \(G-G_\chi\) 的一个单侧上界，只要扭过的和 \(G_\chi\) 很小，它就给出 \(G\) 的上界 {{status:reconstruction}}。这些构造是[新的“整数”](#/ideas-cm-integers)一页的内容，经典部分见 [Chebyshev 的整除论证与整数行列式](#/book/o-chebyshev)一章，路线中的对应见 [[inert-prime-identity]] 与 [[balance-identity]]。

## 出处

- Chebyshev 1852；P. Erdős 1932（中间二项式系数的形式）；Legendre 1808（\(n!\) 中素数的指数）；Hardy–Wright（*An Introduction to the Theory of Numbers*）中 \(\theta(x)<x\log4\) 的证明。
- 论证的形式、取整函数为什么使方法停在常数、更好的“整数”的三个条件，以及“用好得多的整数跑 Chebyshev 论证”的说法：[\(\zeta\) 情形导读](#/paper/paper-rubinstein-zeta) §I.0、§I.2（不等式 (I.5)–(I.7) 与条件 (W1)–(W3)）、§I.3。
- 玩具模型 \(D(a)\)、\(M(a)\) 与恒等式 \(D(a)-M(a)=G(a)-G_\chi(a)\)：[代码地图导读](#/paper/paper-jaswal-zenodo) §1（M. Jaswal），该导读称之为“用周期代替阶乘之比的 Chebyshev 论证”。
- Hilbert 行列式给出的下界与 Selberg 积分的检验：主线论文（[paper-adriazola-route](#/paper/paper-adriazola-route)）§3.3 Proposition 3.4、§4.2 Proposition 4.3。
- 把核心归结为乘积公式：[架构导读](#/paper/paper-naskrecki-guide) §4；[长篇讲解](#/paper/paper-kramer-unpacking) §5.7；[文献归属笔记](#/paper/paper-zhang-ihes) §1.3。
- 数值：本书的玩具计算 `scripts/computations/toy_finite_field.py` 第 4 部分；Hilbert 行列式：`scripts/computations/chebyshev_hilbert.py`。
