## 内容

对奇数\(m\ge1\)与整数\(v\)，\((v/m)\)是 Jacobi 符号（[[legendre-jacobi-symbol]]）。固定\(m\)时，\(v\mapsto(v/m)\)是模\(m\)的 Dirichlet 特征；符号对下面的数是积性的：\((v/m)(v/m')=(v/mm')\)。

固定复系数\(c_n\)，只有有限个非零，且只支在奇数\(n\)上，考察一族和
\[
S_v=\sum_nc_n\Bigl(\frac vn\Bigr),\qquad1\le v\le V .
\]
当\(v\)变化时，不同的无平方因子数\(n\)对应的符号\((v/n)\)像一族独立的随机符号。因此\(|S_v|^2\)的平均只剩“对角”部分，即\(nn'\)为完全平方的那些对\((n,n')\)；其余的对在对\(v\)的平均中相消。这就是对**二次扭族**（family of quadratic twists）求均方的原理：\(S_v\)是数列\(c\)被一个二次特征扭过的和，平方根抵消来自对整族的平均，而不是来自关于某一个\(L\)函数零点的任何信息。

**命题 1。** 设\(V\ge1\)，\(c_n\)如上。则
\[
\sum_{1\le v\le V}|S_v|^2\le V\sum_{nn'=\square}|c_nc_{n'}|+2\sum_{nn'\ne\square}|c_nc_{n'}|\sqrt{nn'}\,\bigl(1+\log nn'\bigr),
\]
其中的和取遍有序对。特别地，若\(n>Z\)时\(c_n=0\)，第二项至多\(2Z(1+2\log Z)\bigl(\sum_n|c_n|\bigr)^2\)。

于是\(|S_v|^2\)在\(v\le V\)上的平均至多是对角和加上\(O\bigl(V^{-1}Z\log Z(\sum|c_n|)^2\bigr)\)。若对奇数\(n\le Z\)有\(|c_n|\asymp1\)，则\(\sum|c_n|\asymp Z\)，对角和至少是\(\sum|c_n|^2\gg Z\)，于是误差项是\(O(Z^3\log Z/V)\)，它与对角和之比是\(O(Z^2\log Z/V)\)：当\(V\)相对于\(Z^2\log Z\)很大时，误差项比对角和小得多。

**引理 2。** 若奇数\(m\)不是完全平方，则\(v\mapsto(v/m)\)是模\(m\)的非主特征。

*证明。* 写\(m=k^2a\)，\(a>1\)无平方因子，取\(a\)的一个素因子\(p\)。由中国剩余定理取与\(m\)互素的\(v\)，使它是模\(p\)的二次非剩余，并且模\(m\)的其他每个素因子都余\(1\)。则\((v/m)=(v/k)^2(v/p)(v/(a/p))=1\cdot(-1)\cdot1=-1\)。\(\blacksquare\)

*命题 1 的证明。* 展开平方，并利用对下面的数的积性，
\[
\sum_{v\le V}|S_v|^2=\sum_{n,n'}c_n\overline{c_{n'}}\sum_{v\le V}\Bigl(\frac v{nn'}\Bigr).
\]
若\(nn'=k^2\)，则\((v/k^2)=(v/k)^2\in\{0,1\}\)，内层和至多\(V\)。否则由引理 2 与[[polya-vinogradov]]，内层和的绝对值至多\(2\sqrt{nn'}(1+\log nn')\)。当\(n,n'\le Z\)时这至多是\(2Z(1+2\log Z)\)，而\(\sum_{n,n'}|c_nc_{n'}|=(\sum|c_n|)^2\)。\(\blacksquare\)

在经典的应用中，和不是取遍所有整数\(v\)，而是取遍一个素数集合中的\(q\)；这时非对角项变成对素数的和\(\sum_q(s/q)\)，由二次互反律化为算术级数中的素数定理（[[quadratic-reciprocity]]）；对奇的无平方因子模，最强的形式是实特征的大筛法。对所有\(v\)求和可以绕开这两者：非对角项都是单个特征和。

## 例子

取\(c_1=c_3=c_5=c_7=1\)，于是\(S_v=1+(v/3)+(v/5)+(v/7)\)。不同下标的乘积\(nn'\)是\(3,5,7,15,21,35\)，都不是平方，所以对角部分是\(n=n'\)的四对，内层和是\(\#\{v\le V:\gcd(v,n)=1\}\)。

取\(V=105=3\cdot5\cdot7\)，每个非对角的内层和都跑遍某个非主特征的整数个周期，等于零。对角部分给出\(105+70+84+90=349\)，所以\(\sum_{v\le105}|S_v|^2=349\)恰好成立：\(|S_v|^2\)的平均是\(3.32\)，接近对角对的个数\(4\)。

取\(V=20\)，对角部分给出\(20+14+16+18=68\)。非对角的和中只有\(\sum_{v\le20}(v/15)=3\)与\(\sum_{v\le20}(v/35)=4\)非零，各计两次，所以\(\sum_{v\le20}|S_v|^2=68+14=82\)。命题 1 给出\(80+308=388\)；对这么短的和，Pólya–Vinogradov 界离真实值很远。

[[choice-of-d]]的证明中用的族把符号倒过来写成\((-v/n)\)，它包含了被素数\(d\equiv7\pmod8\)扭的二次扭\((n/d)\)：对奇数\(n\)，互反律给出\((-d/n)=(n/d)\)。取\(d=7\)：\((-7/3)=(2/3)=-1=(3/7)\)，\((-7/5)=(3/5)=-1=(5/7)\)。

## 在本问题中的作用

这条路线只在一处用到这个均方，而且是平滑的变体：[[choice-of-d]]证明的第 3 步。在那里它对\(v\)平均地界住那些 theta 积分（扭的零点迫使它们很大），从而坏素数\(d\)很少，其余的素数中有一个就是[[one-sided-criterion]]所需的素数\(d\)。在这一步中\(|\alpha_n|\le1\)，\(n^\circ\)是\(n\)的奇部，和式是 theta 级数\(\theta_v(u)=u^{1/2}\sum_n\alpha_n(-v/n^\circ)\,w(nu)\)（[[dirichlet-theta-series]]），\(v\)取遍所有整数\(1\le v\le T^2\)。那里证明的定理是
\[
\sum_{1\le v\le T^2}|\theta_v(u)|^2\ll_\delta T^2u^{-2\delta}\qquad(u\ge1/T,\ \delta>0),
\]
证明就是命题 1 的证明：对角部分现在是\((nn')^\circ\)为平方的对，即\(nn'\)或\(2nn'\)为平方，用平凡界；其余的对用 Pólya–Vinogradov 不等式。权\(w(nu)\)在\(n\approx1/u\le T\)处把和平滑地截断，\(T\)是\(v\)的范围的平方根。平滑截断取代了对\(V\)的条件：非对角的对贡献\(O_\delta(u^{-2-2\delta})\)，由于\(u\ge1/T\)，这是\(O_\delta(T^2u^{-2\delta})\)，与对角部分的界同阶。素数\(d\)通过互反律\((n/d)=(-d/n^\circ)\)（\(d\equiv7\pmod8\)）进入；由于每一项都非负，对素数\(d\le T^2\)的和被对所有\(v\)的和控制，所以既不需要算术级数中的素数，也不需要大筛法。

## 出处

- Heath-Brown 1995（奇的无平方因子模上实特征的大筛法，见命题 1 之后的说明）；Jutila 1975（带实特征的 Dirichlet 多项式的均值）。
- 用到它的地方：`Lib/Analytic/QuadraticTwist.lean`，commit `72fead10`：`New.dirichletCharacter_jacobiSym_ne_one`（引理 2）、`New.norm_sum_jacobiSym_le`、`New.norm_sum_jacobiSym_ordCompl_le`、`New.exists_summable_mul_norm_sum_jacobiSym_le`、`New.sum_sq_thetaSeries_jacobiSym_le`（平滑的均方；其说明称它是 Elliott 的一个估计的形式，取代 Heath-Brown 的二次大筛法）、`New.sum_integral_norm_thetaSeries_div_le`、`New.sum_thetaTailIntegral_le`、`New.legendreSym_eq_jacobiSym_ordCompl`（互反律）。
- Liu，*The Rhythm of Primes*，附录 B，引理 B.13、定理 B.14 与推论 B.15（第 462–463 页）。
