## 陈述

设 \(F\subset\mathbb C\) 是数域，复共轭把它映到自身，并且在其上复共轭与每个嵌入 \(\sigma\colon F\to\mathbb C\) 交换；例如全实域，或者 \(K(\zeta)\) 这样的 CM 域。设 \(G\in M_N(\mathbb Z)\) 是对称正定矩阵，在 \(\mathbb C^N\) 上令 \(\langle v,w\rangle={}^t\bar v\,G\,w\)。对 \(\mathbb C^N\) 中的一族 \(v=(v_1,\dots,v_n)\)，令
\[
\operatorname{Gram}(v)=\det\bigl(\langle v_i,v_k\rangle\bigr)_{1\le i,k\le n}.
\]
对 \(v_i\in F^N\) 与嵌入 \(\sigma\)，\(\sigma v_i\) 是对各坐标施加 \(\sigma\) 所得的向量。对 \(F\) 在素数 \(\ell\) 之上的素理想 \(\mathfrak p\)，记 \(\mathcal O_{\mathfrak p}\subset F\) 为 \(\mathfrak p\) 进赋值非负的元素构成的环，并规范化 \(|z|_{\mathfrak p}=\ell^{-v_{\mathfrak p}(z)/e_{\mathfrak p}}\)，使 \(|\ell|_{\mathfrak p}=\ell^{-1}\)；这里 \(e_{\mathfrak p}\) 与 \(f_{\mathfrak p}\) 是分歧指数与剩余次数。

**定义**。设 \(v_1,\dots,v_n\in F^N\)。

- 若对每个嵌入 \(\sigma\colon F\to\mathbb C\) 都有 \(\operatorname{Gram}(\sigma v)\le e^c\)，就说这一族的**协体积至多为 \(c\)**。
- 若有实数 \(\delta_\ell\ge0\)（每个素数 \(\ell\) 一个），\(\sum_\ell\delta_\ell\log\ell\le\delta\)，并且对每个素理想 \(\mathfrak p\mid\ell\) 有矩阵 \(u\in M_n(\mathcal O_{\mathfrak p})\)，\(|\det u|_{\mathfrak p}\ge\ell^{-\delta_\ell}\)，使向量 \(\sum_ku_{ik}v_k\) 的坐标都在 \(\mathcal O_{\mathfrak p}\) 中，就说这一族的**指标至多为 \(\delta\)**。

协体积通过每个共轭的 Gram 行列式在阿基米德位处度量这一族；指标度量它离坐标为整还有多远。坐标在 \(F\) 的整数环中的一族，指标至多为 \(0\)。本页沿用代码的叫法：“协体积至多为 \(c\)”指每个共轭的 Gram 行列式至多为 \(e^c\)，所以 \(c\) 界定的是协体积平方的对数；[[bost-slope-inequality]] 中的 \(\operatorname{covol}\) 是 Gram 行列式的平方根。

**定理 1**（Gram 行列式的两边）。设 \(v_1,\dots,v_n\in F^N\) 线性无关。

(a) 若对每个 \(i\) 与每个嵌入 \(\sigma\) 有 \(\langle\sigma v_i,\sigma v_i\rangle\le e^\beta\)，则这一族的协体积至多为 \(n\beta\)。

(b) 若这一族的协体积至多为 \(c\)、指标至多为 \(\delta\)，则 \(c+2\delta\ge0\)。

**推论 2**（一族向量的可除性对大小）。设 \(v_1,\dots,v_n\in F^N\) 线性无关，对每个 \(i\) 与 \(\sigma\) 有 \(\langle\sigma v_i,\sigma v_i\rangle\le e^\beta\)；又设整数 \(Q\ge1\) 使一族 \(v_1/Q,\dots,v_n/Q\) 的指标至多为 \(\delta\)。则
\[
\log Q\le\frac\beta2+\frac\delta n .
\]

上界 (a) 来自向量的大小，下界 (b) 来自它们的整性。推论 2 是一族向量的 Chebyshev 原则：短向量的公因子 \(Q\) 的对数，至多是向量长度的对数的上界 \(\beta/2\) 加上每个向量摊到的指标 \(\delta/n\)。取 \(n=1\)、\(F=\mathbb Q\)、\(G=(1)\)，它说：整除非零整数 \(v\) 的整数 \(Q\) 满足 \(\log Q\le\log|v|\)。

## 证明

**引理 3**（Hadamard）。对半正定 Hermite 矩阵 \(A\)，\(\det A\le\prod_ia_{ii}\)。

*证明。* 若 \(\det A=0\)，无需证明。否则 \(A\) 正定，\(a_{ii}>0\)。令 \(D=\operatorname{diag}(a_{ii}^{-1/2})\)，矩阵 \(B=DAD\) 正定、对角元为 \(1\)；它的特征值 \(\lambda_j>0\) 之和为 \(\operatorname{tr}B=n\)，所以 \(\det B=\prod\lambda_j\le\bigl(\tfrac1n\sum\lambda_j\bigr)^n=1\)，而 \(\det A=\det B\prod_ia_{ii}\)。\(\blacksquare\)

**引理 4**（乘积公式）。对 \(z\in F^\times\)，
\[
\sum_{\sigma\colon F\to\mathbb C}\log|\sigma z|+\sum_{\mathfrak p}e_{\mathfrak p}f_{\mathfrak p}\log|z|_{\mathfrak p}=0 ,
\]
第二个和取遍 \(F\) 的素理想，只有有限多项非零。

*证明。* 第一个和是 \(\log|N_{F/\mathbb Q}(z)|\)。对素数 \(\ell\)，\(\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}\log|z|_{\mathfrak p}=-\sum_{\mathfrak p\mid\ell}f_{\mathfrak p}v_{\mathfrak p}(z)\log\ell\)，而 \(\sum_{\mathfrak p\mid\ell}f_{\mathfrak p}v_{\mathfrak p}(z)\) 是分式理想 \(z\mathcal O_F\) 的范数中 \(\ell\) 的指数，这个范数就是 \(|N_{F/\mathbb Q}(z)|\)。所以这个恒等式就是对有理数 \(q=N_{F/\mathbb Q}(z)\) 的 \(\log|q|=\sum_\ell v_\ell(q)\log\ell\)。\(\blacksquare\)

**引理 5**（Gram 行列式的共轭与赋值）。设 \(v_1,\dots,v_n\in F^N\)，\(\Delta=\operatorname{Gram}(v)\)。

(a) 对每个嵌入 \(\sigma\)，\(\sigma(\Delta)=\operatorname{Gram}(\sigma v)\)。

(b) 设 \(\mathfrak p\) 是素理想，\(\bar{\mathfrak p}\) 是它的复共轭。若 \(u\in M_n(\mathcal O_{\mathfrak p})\) 把 \(v\) 变成坐标在 \(\mathcal O_{\mathfrak p}\) 中的向量，\(u'\in M_n(\mathcal O_{\bar{\mathfrak p}})\) 把 \(v\) 变成坐标在 \(\mathcal O_{\bar{\mathfrak p}}\) 中的向量，则 \(|\overline{\det u'}|_{\mathfrak p}\,|\Delta|_{\mathfrak p}\,|\det u|_{\mathfrak p}\le1\)。

*证明。* (a) 由于对 \(z\in F\) 有 \(\sigma(\bar z)=\overline{\sigma(z)}\)，且 \(G\) 是有理矩阵，\(\sigma\langle v_i,v_k\rangle={}^t\overline{\sigma v_i}\,G\,\sigma v_k=\langle\sigma v_i,\sigma v_k\rangle\)，而 \(\sigma\) 与行列式交换。(b) 令 \(w_i=\sum_ku_{ik}v_k\)，\(w'_i=\sum_ku'_{ik}v_k\)。复共轭把 \(\mathcal O_{\bar{\mathfrak p}}\) 映成 \(\mathcal O_{\mathfrak p}\)，所以 \(\overline{w'_i}\) 与 \(w_k\) 的坐标都在 \(\mathcal O_{\mathfrak p}\) 中；又因 \(G\) 是整矩阵，\(\langle w'_i,w_k\rangle={}^t\overline{w'_i}\,G\,w_k\) 也是如此。矩阵 \(\bigl(\langle w'_i,w_k\rangle\bigr)\) 等于 \(\bar u'\bigl(\langle v_i,v_k\rangle\bigr){}^tu\)，所以它的行列式 \(\overline{\det u'}\,\Delta\,\det u\) 属于 \(\mathcal O_{\mathfrak p}\)。\(\blacksquare\)

*定理 1 的证明。* (a) 对每个 \(\sigma\)，\(\bigl(\langle\sigma v_i,\sigma v_k\rangle\bigr)\) 是一族向量关于正定型 \(G\) 的 Gram 矩阵，因而半正定，引理 3 给出 \(\operatorname{Gram}(\sigma v)\le\prod_i\langle\sigma v_i,\sigma v_i\rangle\le e^{n\beta}\)。

(b) 令 \(\Delta=\operatorname{Gram}(v)\)。对每个 \(\sigma\)，向量 \(\sigma v_i\) 在 \(\sigma(F)\) 上线性无关，从而在 \(\mathbb C\) 上线性无关，而 \(G\) 正定，所以 \(\operatorname{Gram}(\sigma v)>0\)；由引理 5 (a)，\(\Delta\ne0\) 且 \(\log|\sigma\Delta|\le c\)。设 \(\mathfrak p\) 在 \(\ell\) 之上。共轭 \(\bar{\mathfrak p}\) 也在 \(\ell\) 之上，所以指标给出 \(\mathfrak p\) 处的 \(u\) 与 \(\bar{\mathfrak p}\) 处的 \(u'\)，满足 \(|\det u|_{\mathfrak p}\ge\ell^{-\delta_\ell}\) 与 \(|\overline{\det u'}|_{\mathfrak p}=|\det u'|_{\bar{\mathfrak p}}\ge\ell^{-\delta_\ell}\)。引理 5 (b) 给出 \(|\Delta|_{\mathfrak p}\le\ell^{2\delta_\ell}\)。由于 \(\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}=[F:\mathbb Q]\)，引理 4 给出
\[
0=\sum_\sigma\log|\sigma\Delta|+\sum_\ell\sum_{\mathfrak p\mid\ell}e_{\mathfrak p}f_{\mathfrak p}\log|\Delta|_{\mathfrak p}\le[F:\mathbb Q]\Bigl(c+2\sum_\ell\delta_\ell\log\ell\Bigr)\le[F:\mathbb Q]\,(c+2\delta) .\qquad\blacksquare
\]

*推论 2 的证明。* 向量 \(w_i=v_i/Q\) 满足 \(\langle\sigma w_i,\sigma w_i\rangle\le e^{\beta-2\log Q}\)，由 (a)，它们的协体积至多为 \(n(\beta-2\log Q)\)，再由 (b) 得 \(n(\beta-2\log Q)+2\delta\ge0\)。\(\blacksquare\)

指标前的因子 \(2\) 来源很初等：用矩阵变换这一族，Gram 行列式就乘上两个行列式 \(\det u\) 与 \(\overline{\det u'}\)。形式化的陈述是对坐标为复数的向量写的：素理想换成同构 \(\iota\colon\mathbb C\to\overline{\mathbb Q}_\ell\)，嵌入换成 \(\mathbb C\) 的自同构，Gram 行列式的范数换成它所定义的一族数的高度（[[product-formula]]）。那里内积的矩阵只是有理的，而引理 5 (b) 由 \(G\in M_N(\mathbb Z)\) 推出的“两个整向量的内积为整”，在扭转格中是一条单独的公理（[[twist-for-each-prime]]，定义 1），所以 \(G\in M_N(\mathbb Z)\) 只是一个特例。\(\mathbb C\) 的自同构不一定与复共轭交换，所以引理 5 (a) 的对应物把 \(\sigma\) 与 \(z\mapsto\overline{\sigma(\bar z)}\) 配对，并用外幂中的 Cauchy–Schwarz 不等式。证明走的是同样的三步。

## 例子

*一个向量：双纽线。* 双纽线正弦 \(\operatorname{sl}\) 是 \(\operatorname{sl}''=-2\operatorname{sl}^3\)、\(\operatorname{sl}(0)=0\)、\(\operatorname{sl}'(0)=1\) 的解；它满足 \(\operatorname{sl}'^2=1-\operatorname{sl}^4\)，是 \(t\mapsto\int_0^t du/\sqrt{1-u^4}\) 的反函数。曲线 \(y^2=1-x^4\) 有 \(\mathbb Z[i]\) 的复乘，在 \(\mathbb Q(i)\) 中惰性的素数正是 \(p\equiv3\pmod4\) 的素数（[[complex-multiplication]]）。记 \(A_n=\operatorname{sl}^{(n)}(0)\)。

**命题 6**。(a) \(A_n\in\mathbb Z\)；\(n\not\equiv1\pmod4\) 时 \(A_n=0\)，\(n\equiv1\pmod4\) 时 \((-1)^{(n-1)/4}A_n>0\)。前几个值是 \(A_1=1\)，\(A_5=-12\)，\(A_9=3024\)，\(A_{13}=-4390848\)。

(b) 对每个奇素数 \(p\) 与每个 \(a\ge1\)，\(A_{a+p-1}\equiv A_pA_a\pmod p\)；并且 \(p\equiv3\pmod4\) 时 \(A_p\equiv0\pmod p\)，\(p\equiv1\pmod4\) 时 \(A_p\equiv(-1)^{(p-1)/4}\binom{(p-1)/2}{(p-1)/4}\not\equiv0\pmod p\)。特别地，对每个素数 \(p\equiv3\pmod4\) 与每个 \(n\ge p\)，\(p\mid A_n\)。

*证明。* (a) 设 \(\mathcal D\) 是 \(\mathbb Z[x,y]\) 上满足 \(\mathcal Dx=y\)、\(\mathcal Dy=-2x^3\) 的导子。代入 \(x=\operatorname{sl}\)、\(y=\operatorname{sl}'\) 把 \(\mathcal D\) 变成 \(d/dz\)，所以 \(A_n\) 是 \(\mathcal D^nx\) 在 \((0,1)\) 处的值，是整数。在 \(\mathbb Z/4\) 中给 \(x\) 权 \(1\)、给 \(y\) 权 \(0\)；则 \(\mathcal D\) 把权降低 \(1\)，因为 \(\mathcal D(x^ay^b)=ax^{a-1}y^{b+1}-2bx^{a+3}y^{b-1}\) 而 \(a+3\equiv a-1\)。所以 \(\mathcal D^nx\) 的权是 \(1-n\)，在 \((0,1)\) 处只有权为 \(0\) 的单项式 \(y^b\) 留下；因此除非 \(n\equiv1\pmod4\)，\(A_n=0\)。写 \(\operatorname{sl}=z+\alpha z^5+\beta z^9+\gamma z^{13}+\cdots\)，比较 \(\operatorname{sl}''=-2\operatorname{sl}^3\) 中 \(z^3,z^7,z^{11}\) 的系数，得 \(20\alpha=-2\)，\(72\beta=-6\alpha\)，\(156\gamma=-6(\beta+\alpha^2)\)，所以 \(\alpha=-\tfrac1{10}\)，\(\beta=\tfrac1{120}\)，\(\gamma=-\tfrac{11}{15600}\)，而 \(A_n=n!\) 乘以 \(z^n\) 的系数。符号：令 \(g(t)=e^{-\pi i/4}\operatorname{sl}(e^{\pi i/4}t)\)。则 \(g''=2g^3\)，\(g(0)=0\)，\(g'(0)=1\)，而 \(g\) 中 \(t^n\) 的系数 \(g_n=e^{\pi i(n-1)/4}A_n/n!\) 在 \(n=4k+1\) 时是 \((-1)^kA_n/n!\)。比较 \(g''=2g^3\) 中 \(t^{4k-1}\) 的系数，\((4k+1)4k\,g_{4k+1}=2\sum g_{i}g_{j}g_{l}\)，和取遍 \(i+j+l=4k-1\)；对 \(k\) 归纳，右边各项非负，并且其中有正项 \(g_1^2g_{4k-3}\)，所以 \(g_{4k+1}>0\)。

(b) 令 \(Y=(1-x^4)^{1/2}\in\mathbb F_p[\![x]\!]\)，常数项为 \(1\)，\(D=Y\,d/dx\)，于是 \(Dx=Y\)，\(DY=YY'=-2x^3\)。环同态 \(\mathbb Z[x,y]\to\mathbb F_p[\![x]\!]\)，\(x\mapsto x\)，\(y\mapsto Y\)，把 \(\mathcal D\) 变成 \(D\)，因为两者在 \(x\) 与 \(y\) 上一致；因此 \(A_n\equiv(D^nx)(0)\pmod p\)。

由于 \(0<i<p\) 时 \(\binom pi\equiv0\)，Leibniz 法则表明 \(D^p\) 是导子。计算得 \(D(Yx^k)=kx^{k-1}-(k+2)x^{k+3}\)，从而 \(D^2(Yx^k)=Y\bigl(k(k-1)x^{k-2}-(k+2)(k+3)x^{k+2}\bigr)\)；从 \(Dx=Y\) 出发归纳，得 \(D^{2r+1}x=YP_r(x)\)，\(\deg P_r\le2r\)。所以 \(D^px=YP\)，\(\deg P\le p-1\)。把 \(D^p\) 作用于 \(Y^2=1-x^4\)，得 \(2Y\,D^pY=-4x^3\,YP\)，所以 \(D^pY=-2x^3P\)。\(D\) 与 \(D^p\) 交换，所以 \(D(YP)=D^p(Dx)=D^pY\)；而 \(D(YP)=-2x^3P+(1-x^4)P'\)，于是 \((1-x^4)P'=0\)，\(P'=0\)；又 \(\deg P\le p-1\)，所以 \(P\) 是常数 \(\kappa\)。导子 \(D^p\) 与 \(\kappa D\) 在 \(x\) 与 \(Y\) 上一致，因而在 \(\mathbb F_p[x,Y]\) 上一致。在 \(0\) 处（那里 \(Y=1\)）取值，得 \(\kappa\equiv A_p\)，以及 \(A_{a+p-1}\equiv\bigl(D^{a-1}D^px\bigr)(0)=\kappa A_a\)。

计算 \(\kappa\)：写 \(Y^{-1}=\sum_jb_jx^j\)，令 \(\Phi=\sum_{j=0}^{p-2}b_jx^{j+1}/(j+1)\in\mathbb F_p[x]\)。则 \(D\Phi=Y\bigl(Y^{-1}-\sum_{j\ge p-1}b_jx^j\bigr)=1-b_{p-1}x^{p-1}+O(x^p)\)。\(D\) 每作用一次，在 \(0\) 处的消失阶至多降低一，而 \(D^{p-1}(x^{p-1})\) 在 \(0\) 处的值是 \((p-1)!\)；所以由 Wilson 定理 \((D^p\Phi)(0)=-b_{p-1}(p-1)!\equiv b_{p-1}\)，而 \(D^p\Phi=\kappa D\Phi\) 在 \(0\) 处的值是 \(\kappa\)。最后 \(Y^{-1}=\sum_r\binom{2r}r4^{-r}x^{4r}\)，所以 \(p\equiv3\pmod4\) 时 \(b_{p-1}=0\)；\(p=4r+1\) 时，因为 \(-\tfrac12\equiv2r\)，\(b_{p-1}=\binom{2r}r4^{-r}=(-1)^r\binom{-1/2}r\equiv(-1)^r\binom{2r}r\pmod p\)，又因 \(2r<p\)，它不被 \(p\) 整除。对 \(p\equiv3\pmod4\) 与 \(n\ge p\)，取 \(a=n-p+1\)。\(\blacksquare\)

手算：\(A_5=-2^2\cdot3\)，\(A_9=2^4\cdot3^3\cdot7\)，\(A_{13}=-2^6\cdot3^4\cdot7\cdot11^2\)。不超过 \(n\) 的素数 \(p\equiv3\pmod4\) 都整除 \(A_n\)，正如 (b) 所说。对 \(p=5\)，(b) 预言 \(A_5\equiv-\binom21=-2\)，\(A_9\equiv A_5^2\equiv4\)，\(A_{13}\equiv A_5A_9\equiv2\pmod5\)，与这些值相符；对 \(p=13\)，它预言 \(A_{13}\equiv-\binom63\equiv6\pmod{13}\)，同样相符。素数 \(p\equiv1\pmod4\) 也可能整除某些 \(A_n\)（由 \(n\) 模 \(p-1\) 的余数决定），但只是零星地整除；惰性素数则系统地整除，而且是高次幂：

**定理 7**（只陈述，本页不证明）。对每个素数 \(p\equiv3\pmod4\) 与每个 \(a\ge1\)，\(p^{\lfloor ap/(p^2-1)\rfloor}\) 整除 \(A_a\)。

指数来自超奇异约化。对奇素数 \(p\)，\(\operatorname{sl}\) 的加法律是 \(p\) 整有理数上的一个形式群，\(\operatorname{sl}\) 是它的指数函数；\(p\equiv3\pmod4\) 时它的高是 \(2\)。启发式地说，\(A_a\) 中的因子 \(a!\) 给赋值贡献约 \(\tfrac a{p-1}\)，高为 \(2\) 的形式群的指数函数的第 \(a\) 个系数损失约 \(\tfrac a{p^2-1}\)，两者之差是 \(\tfrac{ap}{p^2-1}\)（[[formal-groups-height]]）。带取整的确切形式，本书没有核对过证明。\(\lfloor ap/(p^2-1)\rfloor=1\) 的情形就是命题 6 (b)，因为这个取整恰在 \(a\ge p\) 时至少为 \(1\)。上面的值与它相符：\(\lfloor13\cdot3/8\rfloor=4\) 与 \(\lfloor13\cdot7/48\rfloor=1\) 正是 \(A_{13}\) 中 \(3\) 与 \(7\) 的指数，\(\lfloor13\cdot11/120\rfloor=1\) 小于 \(11\) 的指数 \(2\)。此外
\[
\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
只含 \(p\) 的奇数次幂：这些恰是使权 \(1-\chi_{-4}(p^h)\) 为 \(2\) 而不为 \(0\) 的素数幂。对 \(\mathbb Q(i)\) 而言，这就是素数余项的权 \(1-\chi_d(n)\)（[[one-sided-criterion]]）。

*一个向量能给出什么。* 承认定理 7。取 \(a\equiv1\pmod4\)，令 \(P_a=\prod_{p\equiv3\,(4)}p^{\lfloor ap/(p^2-1)\rfloor}\)。由命题 6 (a)，\(A_a\ne0\)，所以单个向量 \(v_1=A_a\) 线性无关。对 \(F=\mathbb Q\)、\(N=n=1\)、\(G=(1)\)、\(v_1=A_a\)、\(Q=P_a\) 应用推论 2：\(A_a/P_a\) 是整数，所以指标为 \(0\)，于是 \(\log P_a\le\log|A_a|\)。函数 \(\operatorname{sl}\) 在圆盘 \(|z|<\varpi/\sqrt2\) 上全纯，其中 \(\varpi=2\int_0^1dt/\sqrt{1-t^4}=2.622\ldots\)（离 \(0\) 最近的极点是 \((\pm1\pm i)\varpi/2\)），所以圆 \(|z|=1\) 上的 Cauchy 估计给出 \(\log|A_a|\le\log a!+O(1)\)。由于 \(\lfloor ap/(p^2-1)\rfloor\ge a/p-1\)，且 \(\theta(a)<a\log4\)，对 \(a\equiv1\pmod4\) 有
\[
\sum_{\substack{p\le a\\ p\equiv3\,(4)}}\frac{\log p}p\le\log a+O(1).
\]
左边随 \(a\) 不减，而每个 \(a\ge1\) 都有 \(a'\equiv1\pmod4\)，\(a\le a'\le a+3\)，所以这对一切 \(a\ge1\) 成立。真值是 \(\tfrac12\log a+O(1)\)，这是算术级数中素数的 Mertens 定理，由 \(L(1,\chi_{-4})\ne0\) 推出（[[mertens-estimates]]，[[dirichlet-theorem-primes-ap]]）。一个向量丢掉了主项的一半：\(\log|A_a|\) 约为 \(a\log a\)，惰性素数只占约 \(\tfrac a2\log a\)，\(A_a\) 的其余部分是由别的素数组成的余因子，而“非零整数至少为 \(1\)”对它什么也说不出。若用 Gauss 范数 \(\|\sum c_jz^j\|^2=\sum|c_j|^2j!\) 来量，单项向量 \(\tfrac{A_a}{a!}z^a\) 的长度平方是 \(A_a^2/a!\)，它的对数在主项 \(a\log a\) 上与 \(2\log P_a\) 一致；但 \(A_a^2/a!\) 不是整数，对单个导数得不出任何不等式。

## 在本问题中的作用

主不等式就是把定理 1 用于目标形式的提升，两边各作一处改动（[[main-inequality]]）。

- *上界。* 定理 A 给出一组张成源空间的整源形式，它们在目标中的像的提升在每个共轭处长度平方至多为 \(\exp(h-m\,\mathrm{rem}+fa\log^4b)\)，其中 \(h\) 是主量；由 (a)，其中 \(n\) 个构成的一族协体积至多为 \(n(h-m\,\mathrm{rem}+fa\log^4b)\)（[[hadamard-inequality]]）。余项之所以出现，是因为 \(x_1\) 以下的非分裂素数处的可除性已经被除掉，就像推论 2 中的 \(Q\)。
- *下界。* (b) 只给出 \(c+2\delta\ge0\)：在双纽线的模型里，这就是“余因子至少为 \(1\)”。定理 C 把 \(0\) 换成 \(D(h-3fa\log^4b)\)，其中 \(D\) 是目标空间的维数。先用辅助向量 \(z\) 把这一族补全成目标空间的一组基 \(w\)，这些向量乘上使其扭过的提升为整的标量 \(\gamma\)；补全的代价是 \(n'(b_{\mathrm{short}}+b_{\mathrm{den}})\le Db\)。乘积公式用于 \(w\) 的未扭提升的 Gram 行列式，而在每个素位 \(\iota\) 处，赋值通过一条用在 \(\iota\) 的素数处允许的特征 \(\xi_\iota\) 扭过的链 \(\Theta_{\xi_\iota}\) 来读，每个素位一个扭；由于 \(\operatorname{Gram}(\Theta_\xi w)=Z(\xi)\operatorname{Gram}(w)\)，未扭的行列式等于 \(Z(1)/Z(\xi_\iota)\) 乘以扭过的行列式，而 \(Z(1)/Z(\xi_\iota)\) 的高度约为 \(-Dh\)（[[twist-for-each-prime]]）。

两边都有 \(h\)，主量相消，留下余项。\(h\) 与双纽线模型中余因子的对数之间只是类比：主量是大小减去保证的可除性的一个显式的和（[[total-remainder]]），从来不需要算出它的值。

## 出处

- Lean，在提交 `72fead10` 处对照：`New.TwistedLattice.CovolumeLe` 与 `New.TwistedLattice.IndexLe`（定义，对复坐标与素位写出；`CovolumeLe y c` 说 Gram 行列式的绝对值至多为 \(e^c\)）；`New.TwistedLattice.covolumeLe_of_normSqAt_le`（定理 1 (a)）；`New.TwistedLattice.CovolumeLe.norm_map_det_gram_le`（引理 5 (a)，对 \(\mathbb C\) 的自同构）；`New.TwistedLattice.norm_det_mul_det_gram_le_one` 与 `New.TwistedLattice.heightLe_pow_mul_det_gram`（引理 5 (b) 与界 \(2\delta\)）；`New.log_product_formula`、`New.HeightLe.nonneg_of_one` 与 `New.HeightLe.neg_le_of_norm_map_le`（引理 4 与结论）；`New.TwistedLattice.covolume_add_index_nonneg`（每个素数一个扭的版本。在每个素数处都取平凡扭、没有补全向量时，比值 \(Z(1)/Z(\xi_\iota)\) 等于 \(1\)，它的结论就是定理 1 (b)；这还要求平凡扭在每个素数处都被允许（假设 `hθ`），\(y\) 线性无关且是 \(V\) 的一组基（`h_indep` 与 `h_card`），\(\gamma\equiv1\)（`hγ_ne`，以及 \(b_{\mathrm{den}}=0\) 时的 `hγ`），并且每个 \(\Theta_\xi\) 都是单射（`h_inj`））。
- Liu，*The Rhythm of Primes*，§7.1–7.4（命题 7.4，引理 7.10–7.12，推论 7.13，定理 7.14）与 §2（由每个素数一个扭得到定理 C）。
- J. Hadamard，*Résolution d'une question relative aux déterminants*，Bull. Sci. Math. 17（1893）；J. Neukirch，*Algebraic Number Theory*，Springer（1999）（乘积公式）。
- M. O. Rubinstein，*An outline of the shortened proof of the Riemann Hypothesis*，Hexagon 2611.01258v2：“Complex multiplication forces divisibility by the inert primes”一节（双纽线模型，定理 7 的陈述，以及命题 6 (b) 的同余和它的证明），“A Gaussian norm and the period”一节，“Why a single number fails”一节（素数 \(p\equiv3\pmod4\) 占 \(\log|A_{2001}|\) 的 \(51.7\%\)），以及附录 A.1。它把定理 7 归于下一项。
- Rubinstein 的 \(\zeta\) 情形导读：*The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*，由 Claude Fable 5.2、Codex Astra 6.2 与 Gemini Carbon 应 M. O. Rubinstein 之请写成（2026-11-21 版；上一项引的是 Hexagon 2611.00832v1）。本书所存的 2026-11-21 版在 §I.3 给出 \(p\le31\)、\(n\le201\) 的数值检验与形式群的启发式解释，第二部分 §2 对一个模型级数证明了 \(a\,p/(p^2-1)-O(1+\log_pa)\) 形式的下界；带取整的定理 7，本书没有核对过证明。
- A. Hurwitz，*Über die Entwicklungskoeffizienten der lemniskatischen Funktionen*，Math. Ann. 51（1899）（双纽线函数的展开系数）。
