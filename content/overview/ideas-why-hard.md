上一页把黎曼猜想归结为平滑素数和的一个上界，误差的指数必须恰好是 \(\tfrac12\)。这一页说明三件事：无条件的结果离这个目标有多远；为什么人们普遍认为单靠解析方法不够；有限域上的类似问题为什么已经解决。有限域上的解法正是这条路线所模仿的模型，最后用椭圆曲线上的点数把它算出来。

## 已知结果离二分之一有多远

无条件的结果都离 \(\tfrac12\) 很远。[[zero-free-region-zeta|零点无区域]]的宽度随高度 \(t\) 以 \((\log t)^{-2/3}(\log\log t)^{-1/3}\) 的速度趋于 0，所以至今没有任何固定的半平面 \(\operatorname{Re}s>1-\delta\) 被证明不含零点；它给出的素数定理误差是 \(x\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\)，比任何 \(x^{1-\delta}\) 都大。[[zero-density-estimates|零点密度估计]]只说偏离临界线的零点很少；[[critical-line-zeros-proportion|临界线上的零点]]只证明了占超过 \(5/12\) 的比例；[[numerical-verification-rh|数值验证]]到高度 \(3\cdot10^{12}\) 为止 {{status:classical}}。这些方法估计的是 \(\zeta\) 的大小或零点的个数，每一步都有损失；黎曼猜想要的却是一个在指数上没有损失的结论：误差的指数是 \(\tfrac12\)，不是 \(\tfrac12+\delta\)。这些结果在[已知的部分结果](#/book/p-known)一章中逐条讲述。

## 为什么人们认为解析方法不够

两个经典事实说明，只用 \(\zeta\) 的解析性质（Dirichlet 级数、函数方程、增长阶）是不够的。

第一个是 Davenport 与 Heilbronn 的例子：模 5 的两个共轭 Dirichlet \(L\) 函数的一个线性组合，满足与 \(L\) 函数同样形状的函数方程，却有偏离临界线的零点，其中一些甚至在 \(\operatorname{Re}s>1\) 中。它具备 \(L\) 函数的这些解析性质，唯独没有 Euler 乘积 {{status:classical}}。所以任何证明都必须在某处用到 [[euler-product]]，也就是素数的算术。

第二个是 de Bruijn–Newman 常数。把 [[completed-zeta]] 写成 Fourier 积分 \(H_0(z)=\tfrac18\xi(\tfrac12+\tfrac{iz}2)=\int_0^\infty\Phi(u)\cos(zu)\,du\)，在被积函数里插入因子 \(e^{tu^2}\) 得到一族函数 \(H_t\)，它们满足倒向的热方程。存在常数 \(\Lambda\)，使 \(H_t\) 只有实零点当且仅当 \(t\ge\Lambda\)；黎曼猜想等价于 \(\Lambda\le0\)，而 \(\Lambda\ge0\) 已经被证明 {{status:classical}}。所以黎曼猜想若成立，只是“刚好成立”：沿热方程倒退任意小的一段时间，就有零点离开实轴，也就是离开临界线。任何有损失的估计都没有余地。

一位数学家在博客评论中概括了传统的看法：纯解析的方法被认为不够，主要的路线在自守形式、代数数论与算术几何之中；而这份声称的证明看来把这些工具都用上了。这条路线的解析部分确实只是一个外壳（第一页的窗口判据），承重的是一个算术的不等式，以及它背后的自守形式与 Galois 上同调（[[argument-architecture]]）。历史上的各条进路见[历史上的主要思路](#/book/p-approaches)。

## 函数域里为什么能做

设 \(C\) 是 \(\mathbb F_q\) 上亏格为 \(g\) 的曲线（[[curves-over-finite-fields]]）。它的 zeta 函数是有理函数 \(Z(C,T)=P(T)/\bigl((1-T)(1-qT)\bigr)\)，\(P(T)=\prod_{j=1}^{2g}(1-\alpha_jT)\)，并且
\[
\#C(\mathbb F_{q^r})=q^r+1-\sum_{j=1}^{2g}\alpha_j^r\qquad(r\ge1)
\]
（[[zeta-function-of-curve]]）。这里的黎曼猜想是 \(|\alpha_j|=\sqrt q\)，等价于 [[hasse-weil-bound]] \(|\#C(\mathbb F_{q^r})-q^r-1|\le2gq^{r/2}\) 对一切 \(r\) 成立。它能被证明，靠的是整数上没有的三样结构。

第一，零点只有 \(2g\) 个，整个 zeta 函数是一个有理函数。第二，Frobenius 是曲线自身的映射：有理点就是它的不动点。Weil 在曲面 \(C\times C\) 上用相交理论数这些不动点；Stepanov 则用 Frobenius 让一个辅助函数在所有有理点上高阶消失（[下一页](#/ideas-stepanov)）。第三，有限扩张 \(\mathbb F_{q^r}\) 构成一座塔，而对整座塔取界时常数无关紧要：若 \(|\#C(\mathbb F_{q^r})-q^r-1|\le Kq^{r/2}\) 对一切 \(r\) 成立、\(K\) 与 \(r\) 无关，则 \(\sum_r\bigl(\sum_j\alpha_j^r\bigr)T^r=\sum_j\alpha_jT/(1-\alpha_jT)\) 在 \(|T|<q^{-1/2}\) 内收敛，于是 \(|\alpha_j|\le\sqrt q\)；函数方程把 \(\alpha\) 与 \(q/\alpha\) 配对，给出等号 {{status:classical}}。

历史上，Hasse 证明了椭圆曲线的情形，Weil 证明了一切曲线的情形；Stepanov 对超椭圆曲线给出初等证明，Bombieri 与 Schmidt 把它推广到一切曲线，唯一的几何输入是 [[riemann-roch-curves]]；Deligne 推广到一切维数（[[weil-conjectures]]）。整数上，\(\zeta\) 有无穷多个零点，没有 Frobenius，也没有可以充当 \(C\times C\) 的曲面（[[function-field-analogy]]）。这条路线声称用 theta 提升链代替 Frobenius 带来的重数，用分圆域的塔代替有限扩张的塔 {{status:reconstruction}}；见[用 theta 提升链代替重数](#/ideas-chain-slopes)与[从 zeta 函数到整个特征族](#/ideas-family)两页。

## 椭圆曲线上的数

椭圆曲线的亏格是 1，记 \(a_p=p+1-\#E(\mathbb F_p)\)，Hasse 界是 \(|a_p|\le2\sqrt p\)。对四条曲线与 \(5\le p<2000\) 的全部好素数精确地数点，得到下表。

| 曲线 | 复乘 | 好素数 | \(a_p=0\) 的素数 | \(\max\lvert a_p\rvert/2\sqrt p\) |
|---|---|---|---|---|
| \(y^2=x^3-x\) | \(\mathbb Z[i]\) | 301 | 154 | 0.9985（\(p=1373\)） |
| \(y^2=x^3+1\) | \(\mathbb Z[\omega]\) | 301 | 153 | 0.9990（\(p=1447\)） |
| \(y^2=x^3+x+1\) | 无 | 300 | 5 | 0.9917（\(p=1627\)） |
| \(y^2=x^3-2x+3\) | 无 | 300 | 8 | 0.9918（\(p=367\)） |

界处处成立，而比值的最大值接近 1：误差确实是 \(\sqrt p\) 的量级，指数 \(\tfrac12\) 是误差的真实大小，不是方法的损耗。两条有复乘（[[complex-multiplication]]）的曲线在大约一半的素数上 \(a_p=0\)：\(y^2=x^3-x\) 在 \(p\equiv3\pmod4\) 处，\(y^2=x^3+1\) 在 \(p\equiv2\pmod3\) 处。这些正是在 \(\mathbb Q(i)\) 与 \(\mathbb Q(\sqrt{-3})\) 中保持为素数的**惰性素数**；在那里约化是超奇异的，形式群的高度为 2（[[formal-groups-height]]）。没有复乘的曲线只有 5 个和 8 个这样的素数。这条路线声称它的可除性增益正来自这类惰性素数 {{status:reconstruction}}，见[新的“整数”](#/ideas-cm-integers)一页。数据见[计算一栏](#/computations?at=toy-finite-field)。

![一个有限域上全部椭圆曲线的迹的分布](figures/sato-tate.svg)

*图：\(\mathbb F_{199}\) 上全部 39,402 条椭圆曲线的 \(a_p/2\sqrt p\) 的分布，与 Sato–Tate 密度 \(\tfrac2\pi\sqrt{1-t^2}\) 对照；所有值都落在 \([-1,1]\) 中，这就是 Hasse 界。见[计算一栏](#/computations?at=hasse-weil)。*

## 出处

- 零点无区域、零点密度、临界线上的比例与数值验证：Titchmarsh 1986；Iwaniec–Kowalski 2004；各结果的原始文献见相应概念页的出处。
- Davenport–Heilbronn 的例子：H. Davenport 与 H. Heilbronn 1936（*On the zeros of certain Dirichlet series*）；Titchmarsh 1986 中有讨论。
- de Bruijn–Newman 常数：N. G. de Bruijn 1950；C. M. Newman 1976（猜想 \(\Lambda\ge0\)）；B. Rodgers 与 T. Tao，*The de Bruijn–Newman constant is non-negative*，Forum Math. Pi 8（2020）。
- 传统看法的概括：T. Tao 在其 2026-11-20 博客帖下的评论 699598（[forum-tao-comments](#/paper/forum-tao-comments)），本页为转述。
- 函数域一线：Hasse 1936；Weil 1948；Stepanov 1969；Bombieri 1974；W. M. Schmidt 1973；Deligne 1974。主线论文（[paper-adriazola-route](#/paper/paper-adriazola-route)）§1 与[代码地图导读](#/paper/paper-jaswal-zenodo) §1 有同样的历史叙述。
- 有限扩张对应分圆塔：公告（[alpoge-remark](#/paper/alpoge-remark)）时间线第 11 项；[架构导读](#/paper/paper-naskrecki-guide)第 1 页的对照表。
- 数值：本书的玩具计算 `scripts/computations/toy_finite_field.py` 第 1 部分；\(\mathbb F_{199}\) 上的分布：`scripts/computations/hasse_weil.py`。
