这条路线不直接处理零点，而是要证明平滑素数和的一个单侧上界，并且只在稀疏的窗口上。本页给出这个上界的形状、把它变成零点自由的判据，以及为什么单侧、窗口上的界已经足够。

## 平滑 Chebyshev 函数与 Mellin 变换

对 \(x\ge1\) 与非主 Dirichlet 特征 \(\chi\)，令
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x,\qquad
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .
\]
于是 \(G(x)=x\int_1^x(\psi(t)-t)t^{-2}\,dt+(1+\gamma)x\) 是 Chebyshev 误差积分一次的版本；线性项的选取使 Mellin 变换在 \(s=1\) 处全纯。对 \(\operatorname{Re}s>1\)，
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1},
\]
而 \(\int_1^\infty G_\chi(x)x^{-s-1}\,dx=\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\)，其中
\[
F_\chi(s)=-\frac{L'}{L}(s,\chi)\frac1{s(s-1)}+\frac{L'}{L}(1,\chi)\frac1{s-1}.
\]
这些函数亚纯延拓到 \(\mathbb C\)。在 \(\operatorname{Re}s>0\) 中它们的极点都是单的，恰在零点 \(\rho\) 处，留数为 \(-m(\rho)/(\rho(\rho-1))=m(\rho)/(\rho(1-\rho))\) {{status:classical}}。在黎曼猜想下，显式公式给出 \(G(x)=O(x^{1/2})\)。路线声称的只是这类界的上方一侧，而且只在稀疏的窗口上。

## 窗口上的单侧界

定义（极点数据）。三元组 \((H,A,Z)\) 称为极点数据（pole datum），如果：\(H\colon[1,\infty)\to\mathbb R\) 可测，且有常数 \(B\) 使 \(|H(x)|\le Bx^2\)；\(Z\subset\{\operatorname{Re}s>0\}\) 在 \(\{\operatorname{Re}s>0\}\) 中没有聚点；\(A\) 在 \(\{\operatorname{Re}s>0\}\setminus Z\) 上全纯，且对 \(\operatorname{Re}s>2\) 有 \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\)；每个 \(\rho\in Z\) 是 \(A\) 的单极点，留数 \(c_\rho\neq0\)，并且 \(\rho\) 是实数时 \(c_\rho>0\)。

定义（积分窗口假设）。设 \(0<\theta<1\)，\(\lambda>1\)。称 \(H\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)，如果对每个 \(\eta>0\) 与每个 \(Y_0\)，都有 \(Y\ge Y_0\) 与可测函数 \(R\colon[Y,Y^\lambda]\to[0,\infty)\)，使 \(H\le R\) 在 \([Y,Y^\lambda]\) 上成立，并且
\[
\int_Y^{Y^\lambda}R(x)\,x^{-\theta-1}\,dx\le Y^\eta .
\]

定理（窗口上的单侧界）。设 \((H,A,Z)\) 是极点数据，\(H\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)。则每个 \(\rho\in Z\) 都满足 \(\operatorname{Re}\rho\le\theta\) {{status:reconstruction}}。

逐点的窗口界是特例：若对任意大的 \(Y\)，\(H(x)\le Cx^\theta\) 对一切 \(x\in[Y,Y^\lambda]\) 成立，取 \(R(x)=|C|x^\theta\)，积分等于 \(|C|(\lambda-1)\log Y\)，对大的 \(Y\) 不超过 \(Y^\eta\)。积分形式允许窗口上的界带 \(Y^{o(1)}\) 的损失，它也正是证明中直接用到的量。

证明的设计如下。令 \(u=\log x\)，\(g(u)=H(e^u)\)，\(U=\log Y\)，\(\lambda=1+\delta\)。对 \(\operatorname{Re}s>2\)，
\[
T_k(s):=\frac{(-1)^k}{k!}A^{(k)}(s)=\int_0^\infty g(u)\,\frac{u^k}{k!}\,e^{-su}\,du .
\]

1. 单侧性只在一处进入。对实数 \(\sigma>2\) 与 \(t\)，
\[
|T_k(\sigma+it)|+T_k(\sigma)\le2\int_0^\infty g_+(u)\,\frac{u^k}{k!}\,e^{-\sigma u}\,du ,
\]
右边只含 \(g\) 的正部。
2. 一个高阶 Taylor 系数只看见一个对数窗口。核 \(u^ke^{-\sigma u}/k!\) 是 \(\sigma^{-k-1}\) 乘以一个均值为 \((k+1)/\sigma\)、相对宽度约 \(k^{-1/2}\) 的 Gamma 密度。取 \(k=\lceil(1+\tfrac\delta2)\sigma U\rceil\)，它集中在 \([U,\lambda U]\) 的中点。在窗口上用 \(g_+\le R(e^u)\)，得到 \((\sigma-\theta)^{-k}e^{\eta U}\)；在窗口外只用 \(|g(u)|\le Be^{2u}\)，得到 \(BC_1\sigma^{-k}\)，其中 \(\sigma\) 是只依赖于 \(\delta\) 的大常数。于是对 \((\mathrm{IW})\) 给出的任意大的 \(U\) 与每个实数 \(t\)，
\[
|T_k(\sigma+it)|+T_k(\sigma)\le C_2\,e^{\eta U}(\sigma-\theta)^{-k}.\qquad(\star)
\]
3. 设有 \(\rho_0\in Z\)，\(\operatorname{Re}\rho_0>\theta\)。令 \(D\le\sigma-\theta\) 为 \(\sigma\) 到闭圆盘 \(\bar B(\sigma,\sigma-\theta)\) 中极点的距离。若每个极点的实部都不超过 \(\sigma-D\)，最近的极点只能是实数 \(\beta=\sigma-D>\theta\)，Cauchy 估计给出 \(T_k(\sigma)\ge c_\beta D^{-k-1}-Md'^{-k}\)，其中 \(d'>D\)，这与 \((\star)\) 矛盾；这一步用到 \(c_\beta>0\)。否则有极点的实部大于 \(\sigma-D\)，沿竖直方向平移到 \(z=\sigma+i\gamma\)，使离 \(z\) 最近的极点 \(\rho\) 唯一，距离 \(d<D\)。\(A\) 在 \(B(\sigma,D)\) 上全纯，所以 \(T_k(\sigma)=O(d'^{-k})\)，\((\star)\) 取 \(t=\gamma\) 界住 \(|T_k(z)|\)，而主部给出 \(|T_k(z)|\ge|c_\rho|d^{-k-1}-Md'^{-k}\)，同样矛盾；这里不需要留数的符号。
4. 两种情形的矛盾都只用到 \(e^{\eta U}\le(d'/d)^{k/2}\)；因为 \(k\ge U\)，只要 \(\eta\le\tfrac12\log(d'/d)\) 即可。\(\eta\) 在极点确定之后才选，所以积分窗口假设必须对每个 \(\eta>0\) 成立。

另一种证明在实轴上一个很大的 \(\sigma_1\) 处展开，使离它最近的极点是一个实极点或一对共轭极点。对共轭对，第 \(k\) 个系数的主项是 \(2|R_1|r^{-k-1}\cos(\alpha+(k+1)\varphi)\)，\(0<\varphi<\pi/2\)；角度每步前进 \(\varphi<2\pi/3\)，所以任意 \(\lceil2\pi/\varphi\rceil\) 个相邻的 \(k\) 中总有一个使余弦至少为 \(\tfrac12\)。这种证明假设 \(|H(x)|\le Bx\)，并要求 \(Z\) 关于共轭对称。

实极点处留数为正这一条不能去掉：\(H(x)=-x^{0.8}\) 的变换是 \(-1/(s-0.8)\)，在 \(0.8\) 处留数为 \(-1\)，而 \(H\le0\le x^\theta\) 处处成立。

## 正组合

一个特征族 \(\mathcal F\) 由有限个容许的特征 \(\chi_i\)（模 \(1\) 的平凡特征，或非主特征）与正的权重 \(a_i\) 组成，记 \(G_{\mathcal F}=\sum_ia_iG_{\chi_i}\)，平凡特征给出 \(G\)。

定理（带窗口的 Landau 判据）。设 \(0<\theta<1\)，\(\lambda>1\)。若对任意大的 \(Y\)，\(G_{\mathcal F}(x)\le Cx^\theta\) 对一切 \(x\in[Y,Y^\lambda]\) 成立，或者更一般地 \(G_{\mathcal F}\) 满足 \((\mathrm{IW})_{\theta,\lambda}\)，则每个 \(L(s,\chi_i)\) 在 \(\operatorname{Re}s>\theta\) 上不为零；对平凡特征，即 \(\zeta(s)\neq0\)，\(s\neq1\) {{status:reconstruction}}。

证明：\(H=G_{\mathcal F}\) 满足 \(|H(x)|\le Bx^2\)；它的变换的极点是族中 \(L\) 函数的零点及其共轭，在零点 \(\rho\) 处的留数是
\[
c_\rho=\frac{S_\rho}{\rho(1-\rho)},\qquad S_\rho=\sum_ia_i\cdot\tfrac12\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr)>0 .
\]
\(L\) 函数在 \(\operatorname{Re}s\ge1\) 上不为零，所以实零点落在 \((0,1)\) 中，\(\rho(1-\rho)>0\)，\(c_\rho>0\)。于是 \((H,A,Z)\) 是极点数据，上面的定理给出 \(\operatorname{Re}\rho\le\theta\)。

## 为什么一侧就够

实部大于 \(\theta\) 的零点 \(\rho\) 产生两个方向上大小为 \(x^{\operatorname{Re}\rho}\) 的振荡。只有上界时，零点之间的相消也打不破这一点：在正组合中，公共零点的留数以非负的重数相加。在实零点处，留数 \(-1/(\rho(\rho-1))>0\) 的符号正是危险的方向，也恰好是判据所假设的符号，所以可能的 Siegel 零点不需要另外处理。一次惰性素数的计算给出的是差 \(G-G_\chi\)（[新的整数](#/expert-integer)），差的变换在实零点处的留数可以是负的，必须另外排除实零点；这就是路线使用正组合的原因。

## 为什么窗口就够

实点处 Mellin 变换的一个高阶 Taylor 系数只看见函数在一个对数窗口上的值，它的大小由最近的奇点决定。所以只要 \(Y\) 足够大，一个窗口 \([Y,Y^\lambda]\) 就已经与一个零点矛盾。路线需要这一点，因为它的算术数据只在窗口 \([Y,Y^{3/2}]\) 中的尺度 \(x\) 上存在（[控制损失的输入](#/expert-inputs)）。端点比固定的区间 \([Y,cY]\) 不够：\(H(x)=x^{0.8}\cos(\log x)\) 在每个 \(\cos(\log x)\le0\) 的区间上不超过 \(x^{0.6}\)，它的变换却在 \(0.8\pm i\) 处有极点；而指数 \(\tfrac32\) 的窗口在对数尺度上的长度 \(\tfrac12\log Y\) 趋于无穷，迟早含有 \(\cos(\log x)=1\) 的点。

## 剩下要证的不等式

设 \(\psi\) 是阶为 \(o\) 的本原特征，\(K_\psi\) 是诱导各次幂 \(\psi^j\)（\(0\le j<o\)）的本原特征的集合。它的循环层级的函数是
\[
G_{\operatorname{cyc}\psi}=G+\frac1{3o+1}\sum_{1\neq\xi\in K_\psi}G_\xi .
\]
权重 \(\frac1{3o+1}\) 是对宿主域作特征平均时自然出现的系数（[控制损失的输入](#/expert-inputs)）。

陈述（窗口不等式）。对每个本原特征 \(\psi\) 与每个足够小的 \(\varepsilon>0\)（构造中 \(0<\varepsilon<\tfrac1{52}\)），存在一个有指数 \(\tfrac32\) 窗口的尺度集合 \(W_\varepsilon\)，即对任意大的 \(Y\) 包含某个 \([Y,Y^{3/2}]\)，使 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+9\varepsilon}\) 对 \(W_\varepsilon\) 中一切足够大的 \(x\) 成立 {{status:statement}}。

代码中的指数是 \(\tfrac12+(e_D+e_L+7)\varepsilon\)，取 \(e_D=2\)、\(e_L=0\)；证明分为两半：在满足宿主条件与联系链条件的数据族的窗口集上成立的条件形式，以及这样的数据族的存在。由正组合的判据（取 \(\theta=\tfrac12+9\varepsilon\)，再令 \(\varepsilon\to0\)），窗口不等式对每个 \(\psi\) 成立时推出 (ZF)，因为 \(\psi\in K_\psi\)；由多出的 Euler 因子不为零，(ZF) 推出 (ZF*)；末端推导再由 (ZF*) 推出最终定理。所以这条路线对黎曼猜想与广义黎曼猜想的声称，全部落在窗口不等式上。

## 书中对应的章节

- [平滑 Chebyshev 函数](#/book/s-chebyshev)：[[smoothed-chebyshev-functions]]、[[mellin-transform-chebyshev]]。
- [带窗口的 Landau 判据](#/book/s-landau)：[[windows-of-exponent]]；[[windowed-landau-pole-data]] 给出全部常数与两种证明；[[windowed-landau-criterion]] 给出正组合的判据及其变体。
- [循环层级与窗口不等式](#/book/s-reduction)：[[level]]、[[main-theorem-analytic]]、[[window-inequality]]。
- [末端推导](#/book/s-endgame)：[[zf-statement]]、[[endgame-reduction]]。

## 出处

- Landau 1905（系数非负的 Dirichlet 积分的奇点定理）。
- 主线论文（paper-adriazola-route）§2.1（\(G\)、\(G_\chi\) 与它们的 Mellin 变换）、§2.3（Theorem 2.4，即上面的另一种证明）、§2.4（Corollary 2.5，正组合）。
- 文献归属笔记（paper-zhang-ihes）§0 与 §2，Proposition 2.1、Lemma 2.2（把判据放在 Landau、Guinand、Turán 与 Weil 的传统中；尾部引理，同样取 \(k\approx(1+\delta/2)\sigma U\)）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）Part II §1（正部不等式与粗界 \(|g(u)|\ll e^{2u}\)）。
- 代码地图导读（paper-jaswal-zenodo）§3.3 与 Theorem 3.2（窗口判据形式化证明的步骤）；Theorem 3.5 与 §3.9（\(e_D=2\)、\(e_L=0\)，指数 \(\tfrac12+9\varepsilon\)）。
- 长篇讲解（paper-kramer-unpacking）§§2.3–2.7。
- 归档（alpoge-lean-archive），目录 `Development/AutomorphicArithmetic/DedekindLFunctions/`：`LandauTheorems/landauWindow.lean`（`landau_window`）、`LandauZeroFreeCriterion.lean`（`PoleData`、`WindowHypU`）、`CharFamily.lean`（`CharFamily`、`WindowHyp`）、`LandauTheorems/ZeroFreeOfRpowWindow.lean`（`zeroFree_of_rpow_window`）。
- 判据在这里按代码的积分窗口形式陈述，先验增长界取 \(|H(x)|\le Bx^2\)，与正文 [[windowed-landau-pole-data]] 一致。上面的另一种证明是主线论文 Theorem 2.4 的写法：它假设更强的增长界 \(|H(x)|\le Bx\)，并使用窗口上逐点的界 \(H(x)\le Cx^\theta\)。
