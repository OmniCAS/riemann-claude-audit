Chebyshev 的论证比较一个整数的可除性与它的大小，但中间二项式系数只能给出常数（[Chebyshev：可除性对大小](#/ideas-chebyshev)）。这条路线的出发点是换一个更好的“整数”：它来自有复乘的椭圆曲线，在惰性素数处被迫高度可除，而且可除的指数恰好量出平滑素数和 \(G\) 的核。形式群与恒等式是经典的或初等的；把单个数换成格之间的映射，是这条路线声称的做法。

## 惰性素数处的形式群

设椭圆曲线 \(E\) 有复乘 \(\mathcal O_K\)，\(K\) 是虚二次域（[[complex-multiplication]]）。按 Deuring 的判别法，对好约化的素数 \(p\ge5\)，\(E\) 模 \(p\) 超奇异当且仅当 \(p\) 在 \(K\) 中不分裂；这时 \(a_p\equiv0\pmod p\)，又 \(|a_p|\le2\sqrt p<p\)，所以在惰性素数处 \(a_p=0\) {{status:classical}}。[计算一栏](#/computations?at=toy-finite-field)中，有复乘 \(\mathbb Z[i]\) 的 \(y^2=x^3-x\) 在 \(5\le p<2000\) 的 301 个素数里有 154 个 \(a_p=0\)，恰好是 \(p\equiv3\pmod4\) 的那些；没有复乘的 \(y^2=x^3+x+1\) 只有 5 个。

超奇异性在局部上的表现是形式群的高（[[formal-groups-height]]）。惰性素数处形式群的高为 2，对数可以取成
\[
l(X)=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots .
\]
归纳可证，反函数中 \(X^a\) 的系数的 \(p\) 进赋值不小于 \(-(a-1)/(p^2-1)\)。函数在 0 处的 \(a\) 阶导数是这个系数乘以 \(a!\)，而 \(v_p(a!)=a/(p-1)-O(\log a)\)，所以净得的可除指数是
\[
\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
减去 \(O(\log a)\)。分裂素数处形式群的高为 1，反函数的分母几乎吃掉 \(a!\) 的全部可除性，没有净增益 {{status:classical}}。公告第 2 步写下的正是这个指数：对 CM 曲线上的 theta 函数 \(\theta\) 与周期 \(\Omega\)，\(D^a\theta(0)/\Omega^a\) 被 \(p^{a/p+a/p^3+\cdots-O(\log a)}\) 整除（[[invariant-derivation-cm-idea]]）。最简单的例子是双纽线正弦：它的导数 \(A_n=\mathrm{sl}^{(n)}(0)\) 是整数，\(v_3(A_{101})=37\) 而 \(3\cdot101/8=37.875\)，\(v_7(A_{101})=14\) 而 \(7\cdot101/48\approx14.73\)，分裂素数 5 与 13 都不整除它。

## 可除的指数恰好是平滑素数和的核

把每一项截断成 \(\max(a/p^i-w,0)\) 并令 \(y=a/w\)，它就是 \(w\,(y/p^i-1)_+\)，正是[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]] \(G(y)=\sum_{n\le y}\Lambda(n)(y/n-1)-y\log y+(1+\gamma)y\) 的核。设 \(d\equiv3\pmod4\) 是素数，\(\chi\) 是模 \(d\) 的二次特征。惰性素数的奇次幂上 \(1-\chi(p^i)=2\)，偶次幂上为 0，在 \(p=d\) 处为 1，于是惰性素数处的截断信用（[[inert-prime-credit]]）满足
\[
\sum_{n\le y}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac an-w\Bigr)=a\Bigl(\log\frac aw-1-\gamma+\frac{L'}L(1,\chi)\Bigr)+w\,(G-G_\chi)(y),
\]
其中 \(G_\chi(y)=\sum_{n\le y}\Lambda(n)\chi(n)(y/n-1)+y\,\tfrac{L'}L(1,\chi)\)（[[inert-prime-identity]]）。这是一个初等恒等式，[计算一栏](#/computations?at=inert-identity)对 12 个 \(d\) 与 108 组参数逐项核对过。

左边是可除性，右边的主项是大小量级的项，二者之差恰好是 \(w(G-G_\chi)\)。所以只要有一个对象在惰性素数处恰好被这么多整除、大小又恰好是右边的主项，比较两者就给出 \(G-G_\chi\) 的上界。大小一侧的一次项来自 CM 周期：按 Chowla–Selberg 公式，平均对数周期是 \(\log\Omega=\gamma+\log(2\pi/\sqrt d)-\tfrac{L'}L(1,\chi)\)（[[cm-mean-period]]），同一个常数 \(\tfrac{L'}L(1,\chi)\) 在两侧出现并相消 {{status:paper}}。主项是 \(a\log a\) 量级，要证的误差是 \(\sqrt a\) 量级，所以比较必须精确到 \(a\) 的一次项（[[engine-square-root-saving]]）。

## 一个数为什么不够

双纽线数这样的单个整数有三个缺陷 {{status:paper}}。其一是取整：每个素数的实际指数与平滑指数可以相差 1，对 \(p\le n\) 累计约为 \(\sum_{p\le n}\log p\approx n\)，与一次项同量级。其二，只有惰性素数出现，权重是 \(1-\chi(p)\)，量出的是 \(G-G_\chi\) 而不是 \(G\)。其三是大小：\(\log|A_n|\approx n\log n\)，而惰性素数只贡献约 \(\tfrac12n\log n\)，“可除性不超过大小”成立，却差了一倍。

换成 \(\mathbb Z[i]\) 的 theta 级数，大小降到约 \(\sqrt{n!}\)，正合所需，可除性却不够：\(n=120\) 时 3 的指数是 14，模型要求 \(120\cdot3/8=45\)；Weierstrass \(\sigma\) 函数在 \(n=101\) 时也只有 13，对 37.9 {{status:paper}}。小的大小与高的可除性同时成立，是关于路线中一个特定 theta 核的陈述（[[theta-kernel-integrality-inert]]、[[valuation-estimate-inert]]），目前只有 Lean 证明，没有人写出常规证明 {{status:unverified}}。

> 说法不一。公告第 2 步的可除指数，在不同对象上核对的结果不同。一种核对在最简单的例子 \(\mathbb Z[i]\) 的 theta 函数上算出的指数比公告的小；另一种读法说，对 CM 曲线的 Weierstrass 函数，这个指数是一条已知的定理；第三种在 CM 点 \(\tau=i\) 处算 \(E_4\) 的 Taylor 系数，得到的速率只有 \(2n/(p^2-1)\)，达不到每个素数 \(a/p\) 的量级。三者算的不是同一个函数，所以不是正面冲突；但第 2 步照字面对哪个对象成立，没有一致的说法。

## 换成格之间的映射

路线的修补逐一针对这三个缺陷 {{status:paper}}。针对取整，把单个数换成格之间的线性映射，可除性按秩平均，不再对每个素数各取整一次；映射的矩阵元是定号酉群上 theta 级数在原点的导数（[[theta-series]]、[[iterated-theta-lifts]]）。针对只有惰性素数，在宿主域上对特征求平均，把 \(G-G_\chi\) 换成所需的正组合（[从 zeta 函数到整个特征族](#/ideas-family)）。针对大小，theta 级数是 Gauss 型的，范数由 Gauss 积分算出，例如 Fock 模型中 \(\|z^a\|^2=a!\)，于是大小约为 \(\sqrt{a!}\)；格的体积由 [[siegel-mass-formula|Siegel 质量公式]]与 CM 周期控制。可除性与大小的比较由斜率不等式完成，重数由提升的链提供，见[用 theta 提升链代替重数](#/ideas-chain-slopes)。一份只讲 \(\zeta\) 的导读把这一比较写成一条主不等式（[[main-inequality-m-exposition]]），它本身仍取自 Lean（[[load-bearing-b-divisibility]]）{{status:unverified}}。

这些机制在第四部展开：[需要的背景：复乘与 Hecke 算子](#/book/i-bg-cm)、[需要的背景：形式群与 \(p\) 可除群](#/book/i-bg-formal)、[惰性素数处的可除性](#/book/i-gain)；惰性素数上的和见[惰性素数上的和](#/book/c-inert)，CM 周期与高度见[周期映射的高度与 CM 周期](#/book/a-heights)。

## 出处

- 经典结果按标准文献：CM 曲线在惰性素数处的超奇异约化（Deuring 1941；Silverman 1986，*The Arithmetic of Elliptic Curves*）；形式群的高与对数（Lubin–Tate 1965、Honda 1970）；Chowla–Selberg 公式（Chowla–Selberg 1967）；Siegel 质量公式。
- 公告（alpoge-remark）第 3 页，时间线第 2 条（惰性素数处的可除指数）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.0–I.3（Chebyshev 的论证换上更好的“整数”；双纽线数与形式群模型；三个缺陷）、§I.4.1（\(\mathbb Z[i]\) 的 theta 函数与 Weierstrass \(\sigma\) 函数的数值；“大小与可除性兼得”是最深的局部陈述）、§I.7、§I.9。
- 代码地图导读（paper-jaswal-zenodo）§1 与第 5 页（模型 \((D^a\vartheta)(0)/\Omega^a\)：可除性减大小等于 \(G-G_\chi\)；第 2 步的指数对 Weierstrass 函数是 Katz 的定理）、表 1（惰性素数处 theta 核的整性无文献）。
- 架构导读（paper-naskrecki-guide）§4（高度可除的非零代数整数不能小）。
- 主线论文（paper-adriazola-route）§4.4（\(E_4\) 在 CM 点的 Taylor 系数）、§4.5（赋值估计与信用）、§5 Proposition 5.1（惰性素数恒等式）。
- 长篇讲解（paper-kramer-unpacking）§5.7（有限处的整性与无穷处的范数由乘积公式比较）。
- 说法不一框：在 \(\mathbb Z[i]\) 的 theta 函数上核不出的是 \(\zeta\) 情形导读 §I.4.1 与 §I.9；“对 Weierstrass 函数是已知定理”是代码地图导读的读法；\(E_4\) 的速率见主线论文 §4.4。
- 数值：计算一栏的 toy-finite-field（第 1 部分，CM 曲线的 \(a_p\)）与 inert-identity；双纽线数的赋值是本书的精确计算，见 [[invariant-derivation-cm-idea]] 一页。
