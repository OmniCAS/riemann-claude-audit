整数上与“零点数不超过极点数”对应的是乘积公式：若非零整数 \(\Delta\) 对每个素数 \(p\) 被 \(p^{e_p}\) 整除，则 \(\sum_pe_p\log p\le\log|\Delta|\)。本页给出它的格形式，即 Bost 斜率不等式，以及路线实际使用的“可除性对大小”形式，再说明这一比较为什么必须精确到一次项，为什么取幂不能代替重数。

## Bost 斜率不等式

设 \(k\) 是数域，\(\mathcal O_k\) 是它的整数环。对 \(\mathcal O_k\) 上的 Hermite 向量丛 \(\overline E\)，记 \(\widehat{\deg}\,\overline E\) 为 Arakelov 次数，\(\widehat\mu=\widehat{\deg}/\operatorname{rk}\) 为斜率，二者都按 \([k:\mathbb Q]\) 归一化；\(\widehat\mu_{\max}\) 是子丛斜率的最大值。\(k\) 线性映射 \(\varphi\) 的高度是 \(h(\varphi)=[k:\mathbb Q]^{-1}\sum_vn_v\log\|\varphi\|_v\)。

定理（Bost）。设 \(\varphi\colon E_k\to F_k\) 是单射，则 \(\widehat\mu_{\max}(\overline E)\le\widehat\mu_{\max}(\overline F)+h(\varphi)\)。更一般地，设 \(F_k=F_0\supset F_1\supset\dots\supset F_J\) 是子空间，\(\varphi^{-1}(F_J)=0\)，\(E_i=E\cap\varphi^{-1}(F_i)\) 是饱和的，\(\varphi_i\colon E_i/E_{i+1}\to F_i/F_{i+1}\) 是带商度量的诱导映射，则
\[
\widehat{\deg}\,\overline E\le\sum_{i:\,E_i\neq E_{i+1}}\operatorname{rk}(E_i/E_{i+1})\Bigl(\widehat\mu_{\max}\bigl(\overline{F_i/F_{i+1}}\bigr)+h(\varphi_i)\Bigr)
\]
{{status:classical}}。

在超越数论中，这个滤过就是按消失阶的滤过，所以第二种形式就是“零点对极点”：按重数计的零点个数被斜率与高度界住。路线使用的形式直接比较可除性与大小。代码中的斜率与映射高度是这里的两倍（[[normalised-slopes]]），不等式两边同乘 \(2\) 即可。

## 可除性对大小

推论（可除性对大小）。设 \(T\colon L\to M\) 是同秩 Hermite 格之间的单射，\(T(L)\subset\prod_pp^{e_p}M\)。则
\[
\sum_pe_p\log p\le\log\|T\|+\widehat\mu_{\max}(\overline M)-\widehat\mu(\overline L)
\]
{{status:classical}}。

证明：令 \(D=\prod_pp^{e_p}\)。\(D^{-1}T\) 把 \(L\) 整地映到 \(M\) 中，在有限位上范数不超过 \(1\)，在无穷位上范数是 \(\|T\|/D\)，所以 \(h(D^{-1}T)\le\log\|T\|-\sum_pe_p\log p\)。对 \(D^{-1}T\) 用定理，再用 \(\widehat\mu(\overline L)\le\widehat\mu_{\max}(\overline L)\)。

取 \(L=M=\mathbb Z\)、\(T=\Delta\)，这就是乘积公式。Chebyshev 的上界是这一情形：\((n,2n]\) 中的每个素数整除 \(\binom{2n}n\le4^n\)，所以 \(\sum_{n<p\le2n}\log p\le2n\log2\)。同一机制在秩 \(n\) 中给出下界：设 \(d=\operatorname{lcm}(1,\dots,2n-1)\)，\(H_n\) 是 Hilbert 矩阵，则 \(dH_n\) 是整数矩阵，\(d^n\det H_n\ge1\)，由 \(\det H_n\) 的渐近式得到
\[
\psi(2n-1)\ge2n\log2-\log2\pi+o(1).
\]
这是推论用于 \(L^2(0,1)\) 中次数小于 \(n\) 的整系数多项式之格的情形 {{status:classical}}。

## 为什么比较必须精确到一次项

Legendre 公式给出 \(\log n!=\sum_{r\le n}\Lambda(r)\lfloor n/r\rfloor\)。左边是 \(n\log n-n+O(\log n)\)。右边去掉取整是 \(n\sum_{r\le n}\Lambda(r)/r\)，它带着 \(G\)；小数部分贡献 \(\sum_r\Lambda(r)\{n/r\}\)，落在 \([0,\psi(n)]\) 中，确实是 \(n\) 的量级。所以单个整数只能把 \(\psi(n)-n\) 确定到 \(O(n)\)，信息藏在小数部分里。比较因此需要三样东西。

- (W1) 平滑的指数。可除性要用斜坡 \((a/n-w)_+\) 而不是取整来度量，才不会在取整上损失。
- (W2) 精确到一次项的大小。两边的主项都是 \(a\log a\) 加一个线性项 \(ca\)。常数 \(c\) 差 \(\delta\)，代价就是 \(\delta a\)，远大于要检测的亏量 \(G(a)=O(a^{1/2+\varepsilon})\)。所以阿基米德的大小必须算到一次项系数精确，误差必须是 \(o(a)\)，最终是 \(O(a^{1/2+\varepsilon})\)。
- (W3) 全部素数。一个二次域的惰性素数只占素数的一半，它们的和只检测到 \(G-G_\chi\)。可除性必须出现在这样一些素数集合上：它们的加权和能组合成诸 \(G_\xi\) 的正组合（[记账与指数二分之一](#/expert-accounting)、[控制损失的输入](#/expert-inputs)）。

取整是对象必须是格之间的映射、而不能是单个整数的原因：映射的指数与大小都被平均了。

## 幂不是重数

在整数上，消失阶的朴素替代品是辅助多项式的幂。Selberg 积分 \(I_{n,m}=\int_{[0,1]^n}\prod_{i<j}(x_i-x_j)^{2m}\,dx\) 给出 \(n\,\psi(2m(n-1)+1)\ge\log(1/I_{n,m})\)。以 \(N=2m(n-1)+1\) 为横坐标，\(m=1,2,4,8\) 的曲线都从下方趋于 \(\log2\)，幂越大的曲线略低一些；这是计算，不是证明。幂把次数与消失阶按同一比例抬高，起决定作用的比值不动。Stepanov 靠 Frobenius 逃出这一点，即[模板](#/expert-stepanov)中的第三个要素。整数上的替代品必须以低于抬高次数的代价抬高消失阶；[提升链给出的重数](#/expert-chain)一页说明 theta 提升链为什么做得到。

## 书中对应的章节

- [Chebyshev 的整除论证与整数行列式](#/book/o-chebyshev)：[[chebyshev-erdos-divisibility]]、[[divisibility-versus-size]]。
- [格的斜率与 Bost 斜率不等式](#/book/o-slopes)：[[normalised-slopes]]、[[bost-slope-inequality]]、[[bost-type-slope-inequality]]、[[bost-method-transcendence]]。
- 思想的概述：[证明的想法](#/book/g-idea)中的 [[stepanov-determinant-idea]] 与 [[bost-slope-idea]]。
- 一般读者的版本：[Chebyshev：可除性对大小](#/ideas-chebyshev)。

## 出处

- Bost 1996（斜率不等式与它在超越数论中的用法）；Chebyshev 1852；Legendre 1808（\(n!\) 中素数的指数）；Selberg 1944（Selberg 积分）。
- 主线论文（paper-adriazola-route）§3.2（\(\mathbb Z\) 上的斜率不等式）、§3.3 与图 3（Hilbert 矩阵给出的下界）、§4.2 与图 5（Selberg 积分：取幂不改进）。
- 架构导读（paper-naskrecki-guide）§4（高度可除的非零代数整数不能小）。
- 代码中斜率的归一化：正文 [[normalised-slopes]]。
