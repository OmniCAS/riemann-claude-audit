这是设计的中心。要界住的解析量 \(G-G_\chi\)，恰好是 CM 点处 theta 函数的 Taylor 系数所满足的一个乘积公式不等式的亏量：一边是惰性素数处的可除性，一边是阿基米德的大小，两者之差是素数定理的误差减去它被 \(\chi\) 扭过的误差，都积分一次。

## 惰性素数恒等式

设 \(d>3\) 是素数，\(d\equiv3\pmod4\)，\(\chi=\chi_{-d}\) 是二次特征，\(\chi(p)=-1\) 时称 \(p\) 惰性。对 \(a\ge1\) 令
\[
D(a)=\sum_{n\le a}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-1\Bigr),\qquad M(a)=a\Bigl(\log a-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr).
\]
对素数幂 \(n=p^i\)，\(1-\chi(n)\) 在 \(p\) 惰性且 \(i\) 为奇数时是 \(2\)，在 \(p=d\) 时是 \(1\)，其余情形是 \(0\)。所以
\[
D(a)=2\sum_{p\ \text{惰性}}\log p\sum_{i\ \text{奇}}\Bigl(\frac a{p^i}-1\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-1\Bigr)_+ .
\]

命题（惰性素数恒等式）。对一切实数 \(a\ge w>0\)，
\[
2\sum_{p\ \text{惰性}}\sum_{i\ \text{奇}}\log p\Bigl(\frac a{p^i}-w\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w\Bigr)_+=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}{L}(1,\chi)\Bigr)+w\Bigl(G\bigl(\tfrac aw\bigr)-G_\chi\bigl(\tfrac aw\bigr)\Bigr).
\]
特别地，\(D(a)-M(a)=G(a)-G_\chi(a)\) {{status:paper}}。

证明：令 \(y=a/w\)。左边是 \(\sum_{n\le y}\Lambda(n)(1-\chi(n))(a/n-w)\)，即 \(w\sum_{n\le y}\Lambda(n)(y/n-1)-w\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)\)。按定义，这是 \(w\bigl(G(y)+y\log y-(1+\gamma)y\bigr)-w\bigl(G_\chi(y)-\frac{L'}{L}(1,\chi)y\bigr)\)，就是右边。

证明只有两行，内容在读法里。左边是 \(p\) 进指数之和，是可除性一侧；主项是 \(a\log a\) 减去一个线性项，是大小一侧；亏量是素数定理的误差与它的 \(\chi\) 扭的误差之差，都积分一次。对一族 \(a\) 成立的 \(D(a)\le M(a)+O(a^{1/2+\varepsilon})\)，就是 \(G-G_\chi\) 的上界。

下表取 \(w=1\)，列出两边的大小。恒等式本身是精确的，最后两列按两种方式算出，逐位一致。这是计算，不是证明；\(\frac{L'}{L}(1,\chi_{-d})\) 由 Hurwitz zeta 函数的值以 25 位精度算出，\(d=7\) 时是 \(0.015636\ldots\)。亏量是黎曼猜想预言的 \(\sqrt a\) 量级，而主项是 \(a\log a\) 量级。

| \(d\) | \(a\) | \(D(a)\) | \(M(a)\) | \(D(a)-M(a)=G(a)-G_\chi(a)\) | \(\sqrt a\) |
|---|---|---|---|---|---|
| 7 | \(10^4\) | 76493.871 | 76487.604 | 6.267 | 100 |
| 7 | \(10^6\) | 12253853.518 | 12253930.583 | \(-77.065\) | 1000 |
| 11 | \(10^6\) | 12154354.601 | 12154076.589 | 278.012 | 1000 |
| 19 | \(10^5\) | 985004.059 | 985079.612 | \(-75.553\) | 316 |
| 23 | \(10^6\) | 11816282.803 | 11816173.945 | 108.858 | 1000 |
| 31 | \(10^6\) | 11787702.582 | 11787137.741 | 564.841 | 1000 |

## 可除性从哪里来

设椭圆曲线 \(C\) 有 \(\mathcal O_K\) 的复乘，\(K=\mathbb Q(\sqrt{-d})\)，\(p\ge5\) 惰性。则 \(C\) 在 \(p\) 处有超奇异约化，它的形式群是 \(\mathbb Z_{p^2}\) 上高为 \(2\) 的 Lubin–Tate 群，在适当的参数下对数是 \(\ell(X)=\sum_{j\ge0}X^{p^{2j}}/p^j\)。

引理（信用）。设 \(F(X)\) 是系数在 \(\mathbb Z_{p^2}\) 中的形式幂级数，写 \(F(\ell^{-1}(z))=\sum_ac_az^a\)。则
\[
v_p\bigl(a!\,c_a\bigr)\ \ge\ \frac{a-s_p(a)}{p-1}-\frac{a-1}{p^2-1}\ =\ \frac{ap}{p^2-1}-O(\log a),
\]
其中 \(s_p(a)\) 是 \(a\) 的 \(p\) 进数字和。在分裂素数处，对数是 \(\sum_jX^{p^j}/p^j\)，同样的计算没有增益 {{status:paper}}。

证明：令 \(\varpi^{p^2-1}=p\)。则 \(\varpi^{-1}\ell(\varpi Y)=\sum_jp^{e_j}Y^{p^{2j}}\)，\(e_j=\frac{p^{2j}-1}{p^2-1}-j=\sum_{i<j}p^{2i}-j\ge0\)，所以它是 \(Y\) 的整系数级数，线性项是 \(Y\)，它的复合逆 \(\epsilon(z)\) 也是整的。于是 \(\ell^{-1}(z)=\varpi\,\epsilon(z/\varpi)\)，\(\ell^{-1}(z)\) 的任一整系数级数中 \(z^a\) 的系数的赋值至少是 \(-(a-1)v_p(\varpi)=-(a-1)/(p^2-1)\)；而由 Legendre 公式 \(v_p(a!)=(a-s_p(a))/(p-1)\)。在分裂素数处 \(\varpi^{p-1}=p\)，损失是 \((a-1)/(p-1)\)，净的界是 \((1-s_p(a))/(p-1)\)，没有增益。

信用 \(ap/(p^2-1)=\sum_{i\ \text{奇}}a/p^i\) 是 \(v_p(a!)\) 奇数半部分的平滑形式。按 \(\log Np=2\log p\) 加权，它就是 \(D(a)\) 的惰性部分，只是减去了节点 \(w\)、去掉了取整。这解释了为什么出现的是惰性素数与奇次幂：信用是阶乘的赋值与高为 \(2\) 的形式群重新标度参数的代价之差。对一条曲线、一个变量，经典的可除性定理恰好给出这个指数。它的一种形式是：若 \(p\) 惰性且与一个整 Weierstrass 模型的判别式互素，\(b\in\mathcal O_K\) 与 \(p\) 互素，则 \(\wp(z)-z^{-2}\) 在 \(0\) 处的 \(n\) 阶导数乘以 \((1-b^{n+2})(1-p^n)\) 被 \(p^{\lfloor np/(p^2-1)\rfloor}\) 整除 {{status:classical}}。这一形式取自二手的转述，没有与原始文献对照过（见页末）。

## 模型与实际用到的对象

公告的模型对象是 \((\partial^a\vartheta)(0)/\Omega^a\)，其中 \(\vartheta\) 是 CM 曲线的归一化 sigma 函数，\(\partial\) 是不变导子（公告记作 \(D\)，这里换一个字母，以免与上面的 \(D(a)\) 混淆），\(\Omega\) 是 CM 周期。设想它是一个代数整数，在每个惰性素数处对形式参数是整的，在每个嵌入处的阿基米德大小是 \(\exp\bigl(\tfrac12\mathrm{ph}(a)-\tfrac a2\log\Omega+O(a^{1/2+\varepsilon})\bigr)\)，其中 \(\mathrm{ph}(y)=y\log y-y\)，正如 Fock 空间的界 \(|F^{(a)}(0)|\le S\,a!\,(e/a)^{a/2}\) 所提示的。这里 \(\Omega\) 取类平均的归一化：对判别式 \(-d\) 的约化型，记它们在上半平面中的根为 \(\tau_{\mathfrak a}\)，
\[
\log\Omega:=\frac1h\sum_{[\mathfrak a]}\log\bigl(4\pi\operatorname{Im}\tau_{\mathfrak a}\,|\eta(\tau_{\mathfrak a})|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}{L}(1,\chi),
\]
第二个等号是对类群求和的 Kronecker 第一极限公式，即 Kronecker 形式的 Chowla–Selberg 公式 {{status:classical}}。代码用的是曲线在宿主域 \(E\) 上的周期，按相对差分归一化：\(\log\Omega_E=\gamma+\log(2\pi/\mathrm{rd}_E)-\operatorname{Re}\frac{L'}{L}(1,\chi)\)，\(\mathrm{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\)。两者相差 \(\log(\mathrm{rd}_E/\sqrt d)=[E:\mathbb Q]^{-1}\log N_{E/\mathbb Q}\mathfrak D_{E/K}\)，即 \(E\) 在 \(K\) 上的相对差分的贡献。两个恒等式都是代码中的定理；类平均的恒等式在 \(d=7,11,19,23,31,43,47,67\) 上数值核对过，两边之差小于 \(10^{-39}\)，这是计算，不是证明。

在这样的设想下，\(K\) 上的乘积公式加上惰性素数处的信用，会把 \(D(a)\) 的惰性部分界在 \(\mathrm{ph}(a)-a\log\Omega\) 加上由 \(\partial\) 与 \(\Omega\) 的归一化决定的线性项、再加误差之内。其中 \(a\log a\) 与 \(a\frac{L'}{L}(1,\chi)\) 两项正是 \(M(a)\) 的项。在记账中，只要周期按宿主域的根判别式归一化，其余的线性项恰好相消（[记账与指数二分之一](#/expert-accounting)）。但对单个对象，结论只是差 \(G-G_\chi\) 的上界，判据不经排除实零点就不能接受它；它的误差也不能小于 \(O(a)\)，原因是取整（[数域上的零点对极点](#/expert-bost)）。这一段是启发式的说明，不是代码中的陈述。

模型要受三条事实的限制。

- 照字面，它在最简单的情形就不成立。对 \(\mathbb Z[i]\) 的 theta 级数，\(120\) 阶导数除去周期的幂之后是有理数 \(r_{30}\)，其中 \(3\) 的指数是 \(14\)，模型要求 \(120\cdot3/8=45\)；对 Weierstrass sigma 函数的导数，\(n=101\) 时 \(3\) 的指数是 \(13\)，模型要求 \(37.9\)。\(E_4\) 在 \(i\) 处的单个 Taylor 系数只有速率 \(2n/(p^2-1)\)。这些都是计算。
- theta 函数本身在超奇异素数处不是整的：它的幂级数的收敛半径小于 \(1\)。代码中整的对象是修正过的核：一对格的 theta 函数在 \(0\) 处的 Taylor 展开写成 \(\exp(-\Upsilon)\cdot U\)，\(U\) 是整的；\(\Upsilon\) 是 \(-\log\bigl(\vartheta(z(t))/(z'(0)t)\bigr)\) 关于形式群律的上边缘之和，对 \(\mathbb Q_{p^2}\) 的 Frobenius 是半线性的 {{status:paper}}。
- 在代码中，信用来自链的顶端处很大的权重 \(\alpha_s\)，经过一个带上限与损失的赋值估计得到，而不是来自一个 CM 点处的一次求导（[[valuation-estimate-inert]]）{{status:paper}}。

所以惰性素数恒等式是精确的桥，信用引理是机制，修正核的整性是深层的局部输入（[[theta-kernel-integrality-inert]]）。这一输入在素数 \(3\) 处数值检验到总次数 \(84\)；在它之下，对长度为 \(2\) 的轨道有一个完整的可除性定理；它有从代码出发的书面重构，但没有找到文献出处（各份文本的说法见页末）。\(\zeta\) 情形导读把它记作假设 (B)。它与正文的承重点 (B) 不是同一条陈述：承重点 (B) 是沿整条链的可除性不等式与损失界（[[load-bearing-b-divisibility]]），修正核的整性是它的上游输入。

## 书中对应的章节

- [惰性素数上的和](#/book/c-inert)：[[inert-prime-credit]]、[[inert-prime-identity]]、[[balance-identity]]。
- [形式群与 \(p\) 可除群](#/book/i-bg-formal)：[[formal-groups-height]]；[复乘与 Hecke 算子](#/book/i-bg-cm)：[[complex-multiplication]]。
- [惰性素数处的增益](#/book/i-gain)：[[theta-kernel-integrality-inert]]、[[valuation-estimate-inert]]、[[load-bearing-b-divisibility]]。
- [周期映射的高度与 CM 周期](#/book/a-heights)：[[cm-mean-period]]。
- 思想的概述：[[invariant-derivation-cm-idea]]；一般读者的版本：[新的“整数”：CM 曲线与惰性素数](#/ideas-cm-integers)。

## 出处

- Lubin–Tate 1965（高为 \(2\) 的形式群与它的对数）；Katz 1981（一条曲线、一个变量的可除性）；Bannai–Kobayashi 2010（正文所引的形式取自代码地图导读 §4.4 的转述，本书未与 Katz 或 Bannai–Kobayashi 的原文核对）；Chowla–Selberg 1967 与 Kronecker 第一极限公式。
- 公告（alpoge-remark）第 3 页，时间线第 2 条（模型对象与它的指数）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.4.1（\(\mathbb Z[i]\) 的 theta 级数：\(r_{30}\) 中 \(3\) 的指数是 \(14\)）、Part II §6.5 第 45 页（Weierstrass sigma 函数：\(n=101\) 时 \(3\) 的指数是 \(13\)）、§III.5（假设 (B)、它在素数 \(3\) 处到总次数 \(84\) 的检验与长度为 \(2\) 的轨道上的定理）。
- 主线论文（paper-adriazola-route）§4.4 与图 6（\(E_4\) 在 \(i\) 处的 Taylor 系数，速率 \(2n/(p^2-1)\)）、§4.5（从代码重构的增益机制，包括修正核的整性）、§5.1 Proposition 5.1（惰性素数恒等式）、§5.2（惰性素数处的赋值）。
- 代码地图导读（paper-jaswal-zenodo）§4.4（Bannai–Kobayashi 的形式；theta 级数的收敛半径；修正核的整性没有文献）、表 1。
- 归档（alpoge-lean-archive）：`logOmVal_eq`、`meanLogPeriod_chowlaSelberg`（两个周期恒等式）；`first_kernel_law_global_small`、`lubin_tate_transfer_integral`（修正核）；`kernel_bounds_generic`（赋值估计）。
- 数值：表中的值由不超过 \(10^6\) 的素数幂直接累加，\(\frac{L'}{L}(1,\chi_{-d})\) 由 mpmath 的 Stieltjes 常数算出；另见[计算一栏](#/computations?at=inert-identity)。类平均恒等式的核对是本书的计算：对 \(d=7,11,19,23,31,43,47,67\)（类数 \(1,1,1,3,3,1,5,1\)）在约化型上求和，eta 函数由 \(q\) 乘积算出，以 40 位精度，两边之差小于 \(10^{-39}\)；正文 [[bost-slope-idea]] 的例子对 \(d=7,11,19,43\) 核对到 \(10^{-11}\)。
