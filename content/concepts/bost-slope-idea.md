## 内容

上一节的整数 \(A_n\) 还有两个缺陷。第一是取整：每个素数处的指数差 \(1\)，在可除性不等式里就要付 \(\sum_{p\le n}\log p\approx n\)，又和线性项一样大。第二是大小：\(\log|A_n|\) 约为 \(n\log n\)，而惰性素数只贡献约 \(\tfrac12n\log n\)，不等式成立却没有用，主项就差了一倍。

补救的办法是把一个数换成格之间的映射。设 \(T\colon L\to M\) 是同秩 \(r\) 的 Euclid 格之间的单射，斜率 \(\mu=\widehat\deg/r\)，\(\widehat\deg=-\log(\text{余体积})\)，\(\mu_{\max}(M)\) 是 \(M\) 的子格的最大斜率（[[normalised-slopes]]）。若 \(T(L)\subset p^eM\)，则 \(T=p^eT'\)，\(T'\) 仍是单射，\(\|T'\|=p^{-e}\|T\|\)。斜率不等式 \(\widehat\deg L\le r\bigl(\mu_{\max}(M)+\log\|T'\|\bigr)\) 于是给出
\[
e\log p\le\log\|T\|+\mu_{\max}(M)-\mu(L) .
\]
秩为 \(1\) 时这就是“被 \(p^e\) 整除的非零整数至少为 \(p^e\)”。在数域上，有限位的可除性进入映射的高度，这就是 [[bost-slope-inequality]]，它在超越数论中称为斜率方法 {{status:classical}}。

用什么格？这条路线的对象是全定号酉群之间的提升。对这种群，自守形式是有限多个格类上的函数，提升是矩阵，矩阵元是一对格的 theta 函数在原点处的导数。theta 级数是格上的和，系数是有算术意义的整数；它又是 Gauss 型的，大小由 Gauss 积分算出：在权 \(\pi^{-1}e^{-|z|^2}\) 下单项式两两正交，
\[
\|z^a\|^2=\int_{\mathbb C}|z|^{2a}\,\pi^{-1}e^{-|z|^2}\,dz=\int_0^\infty t^ae^{-t}\,dt=a! .
\]
由 Cauchy–Schwarz 不等式（见下面的例子），\(a\) 阶导数的大小的对数至多是 \(\tfrac12\log a!\) 加上一个 theta 函数的 Gauss 范数的对数，主项 \(\tfrac12a\log a\) 与惰性素数的可除性 \(\sum_{p\le a\ \text{惰性}}\frac ap\log p\) 一致（后者由算术级数中的 Mertens 定理，是 \(\tfrac12a\log a+O(a)\)），上一段的“差一倍”消失了；比较落到一次项上。一次项中的常数是 CM 曲线的周期的类平均。设 \(\mathbb Q(\sqrt{-d})\) 的类数是 \(h\)，\(\tau_{\mathfrak a}\) 是理想类 \([\mathfrak a]\) 对应的约化 CM 点，\(\eta\) 是 Dedekind eta 函数，令 \(\log\Omega=\frac1h\sum_{[\mathfrak a]}\log\bigl(4\pi\operatorname{Im}\tau_{\mathfrak a}\,|\eta(\tau_{\mathfrak a})|^4\bigr)\)。由 Kronecker 极限公式，即 Chowla–Selberg 公式的 Kronecker 形式（[[chowla-selberg-formula]]），
\[
\log\Omega=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}{L}(1,\chi) .
\]
惰性素数恒等式里出现的也是 \(\frac{L'}{L}(1,\chi)\)，二者在比较中恰好抵消。可除性一侧与大小一侧产生相同的线性项，这是方法能成立的原因。实际的记账用宿主域归一化的形式，\(\sqrt d\) 换成宿主域的根判别式，差是相对差分的贡献，它在记账的结论里消去。

还有秩的问题。单个映射只控制目标格的最大斜率，它可能远大于平均斜率。路线对一个很大的词的集合中每个词 \(u\) 用一个映射 \(B_u\colon N_u\to R^\vee\)，用它们 Gram 算子的 Hilbert–Schmidt 界证明像在目标中分布均匀；一个平均的斜率不等式，即框架定理，再控制平均斜率（[[frame-theorem]]、[[hilbert-schmidt-frames]]）{{status:unverified}}。

## 例子

双纽线数的两个缺陷可以直接算出。对 \(n=101\)、\(401\)、\(1001\)：

| \(n\) | \(\log\lvert A_n\rvert\) | 惰性素数 \(p\le n\) 的贡献 | 若无取整（\(\sum np\log p/(p^2-1)\)） | \(p=2\) 的贡献 |
|---|---|---|---|---|
| \(101\) | \(306.8\) | \(167.7\) | \(180.6\) | \(34.7\) |
| \(401\) | \(1759.7\) | \(920.0\) | \(995.1\) | \(138.6\) |
| \(1001\) | \(5301.8\) | \(2753.8\) | \(2952.3\) | \(346.6\) |

惰性素数只解释了大小的一半左右；不超过 \(n\) 的分裂素数在这三个 \(A_n\) 中的指数都是 \(0\)，其余来自大于 \(n\) 的素数。第三列与第四列之差就是取整的代价，与 \(n\) 同阶。

Gauss 范数：\(\|z^3\|^2=\int_0^\infty t^3e^{-t}dt=6=3!\)。若一个多项式 \(P=\sum_aP_az^a\) 与 \(\Theta=\sum_ac_az^a\)，则 \(P(\partial)\Theta(0)=\sum_aa!\,P_ac_a\)，由 Cauchy–Schwarz 不等式 \(|P(\partial)\Theta(0)|^2\le\|P\|^2\sum_aa!\,|c_a|^2\)：矩阵元的平方大小至多是 \(a!\) 乘以一个 Gauss 范数。

CM 周期的公式可以在 \(d=7\) 上核对。这时 \(h=1\)，\(\tau=(1+\sqrt{-7})/2\)，左边 \(\log\bigl(4\pi\operatorname{Im}\tau\,|\eta(\tau)|^4\bigr)=1.426502\)；右边 \(\gamma+\log(2\pi/\sqrt7)-\frac{L'}{L}(1,\chi)=0.577216+0.864922-0.015636=1.426502\)，两边一致。\(d=11,19,43\)（类数都是 \(1\)）同样到 \(10^{-11}\) 一致。

## 在本问题中的作用

斜率与斜率不等式的完整证明在[格的斜率与 Bost 斜率不等式](#/book/o-slopes)一章，所需的格论背景在[格、Hermite 丛与 Arakelov 次数](#/book/o-bg-lattices)。记账一章的七个不等式 (A1)–(A7) 是这一比较在一族格上的形式（[[seven-inequalities]]），其中 (A3) 就是框架定理，(A4) 是提升的阿基米德大小，大小与 CM 周期的精确估计在[阿基米德侧](#/book/part-archimedean)。

## 出处

- Bost 1996（斜率不等式）；Stuhler 1976、Grayson 1984（格的斜率与 Harder–Narasimhan 滤过）；Chowla–Selberg 1967；Kronecker 极限公式按 Siegel 1961 的讲法。
- paper-adriazola-route §3.2（整数上的斜率不等式）、§4.3、§4.6（阿基米德侧）。
- paper-rubinstein-zeta §I.3（缺陷 (D1)–(D3)，\(n=101\) 的数值）、§I.4、§I.7（CM 周期的抵消）。
- alpoge-remark，时间线第 13 条（Bost 斜率不等式）。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/Statement.lean`、`src/Formalism/HarderNarasimhan/StatementPl.lean`（Bost 型斜率不等式）。
- 数值：\(A_n\) 由 Python 的有理数精确计算；CM 周期与 \(\frac{L'}{L}(1,\chi)\) 用 mpmath 计算，后者经 Hurwitz zeta 函数。
