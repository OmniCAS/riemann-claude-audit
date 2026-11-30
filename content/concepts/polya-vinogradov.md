## 陈述

记\(e(x)=e^{2\pi ix}\)。对模\(q\ge1\)的 Dirichlet 特征\(\chi\)（[[dirichlet-character]]），其 **Gauss 和**（Gauss sum）为
\[
\tau(\chi)=\sum_{a\bmod q}\chi(a)\,e(a/q).
\]

**定理 1（Pólya–Vinogradov）。** 设\(\chi\)是模\(q\)的非主 Dirichlet 特征。则对每个整数\(X\ge0\)，
\[
\Bigl|\sum_{1\le v\le X}\chi(v)\Bigr|\le2\sqrt q\,(1+\log q).
\]
若\(\chi\)是本原的且\(q\ge2\)，去掉因子\(2\)后结论仍成立。

平凡界是\(\min(X,q)\)，所以只要\(X\)与\(q\)都超过\(2\sqrt q(1+\log q)\)，定理就有内容。经典的陈述是对任意区间都有\(\sum_{M<v\le M+X}\chi(v)\ll\sqrt q\log q\)；这里只对从\(1\)开始的区间证明，常数是显式的。

## Gauss 和

模\(q\)的特征\(\chi\)称为本原的，如果它不是从\(q\)的真因子诱导来的：对\(q\)的每个因子\(q_1<q\)，存在与\(q\)互素的整数\(c\equiv1\pmod{q_1}\)使\(\chi(c)\ne1\)（[[primitive-character-conductor]]）。

**引理 2。** 设\(\chi\)是模\(q\)的本原特征。则对每个整数\(k\)，
\[
\sum_{a\bmod q}\chi(a)\,e(ak/q)=\overline{\chi}(k)\,\tau(\chi),
\]
并且\(|\tau(\chi)|=\sqrt q\)。

*证明。* 若\(k\)与\(q\)互素，把\(a\)换成\(a\bar k\)，其中\(k\bar k\equiv1\pmod q\)：和变为\(\chi(\bar k)\tau(\chi)=\overline{\chi}(k)\tau(\chi)\)。若\(g=\gcd(k,q)>1\)，令\(q_1=q/g<q\)，按本原的定义取\(c\)。因为\(q_1\mid c-1\)且\(g\mid k\)，数\((c-1)ak/q=\frac{c-1}{q_1}\,a\,\frac kg\)是整数，所以\(e(cak/q)=e(ak/q)\)。把\(a\)换成\(ca\)使和乘以\(\chi(c)\ne1\)，而和本身不变；所以和为\(0=\overline{\chi}(k)\tau(\chi)\)。

关于绝对值，把两边的平方对\(k\bmod q\)求和。右边的\(|\overline{\chi}(k)|^2\)在与\(q\)互素的\(\varphi(q)\)个类上为\(1\)，其余为\(0\)，得\(\varphi(q)|\tau(\chi)|^2\)。左边由加法特征的正交性得\(\sum_k\bigl|\sum_a\chi(a)e(ak/q)\bigr|^2=q\sum_a|\chi(a)|^2=q\,\varphi(q)\)。\(\blacksquare\)

## 本原的情形

**引理 3。** 设\(q\ge2\)，\(1\le k\le q-1\)，\(X\ge0\)。则
\[
\Bigl|\sum_{v=1}^{X}e(kv/q)\Bigr|\le\frac q2\Bigl(\frac1k+\frac1{q-k}\Bigr).
\]

*证明。* 令\(x=k/q\in(0,1)\)，\(z=e(x)\ne1\)。几何级数给出\(\sum_{v=1}^Xz^v=(z^{X+1}-z)/(z-1)\)，分子的绝对值至多\(2\)。弦长满足\(|z-1|=2\sin\pi x=4\sin\frac{\pi x}2\cos\frac{\pi x}2\ge4x(1-x)\)：在\([0,1]\)上\(\sin\frac{\pi x}2\)与\(\cos\frac{\pi x}2\)都是凹函数，所以分别位于其弦\(x\)与\(1-x\)之上。于是和至多\(\frac1{2x(1-x)}=\frac12\bigl(\frac1x+\frac1{1-x}\bigr)\)，即所要的界。\(\blacksquare\)

**命题 4。** 设\(\chi\)是模\(q\ge2\)的本原特征，\(X\ge0\)。则
\[
\Bigl|\sum_{1\le v\le X}\chi(v)\Bigr|\le\sqrt q\,H_{q-1}\le\sqrt q\,(1+\log q),\qquad H_n=\sum_{m=1}^n\frac1m .
\]

*证明。* 共轭\(\overline\chi\)也是模\(q\)的本原特征，对\(\overline\chi\)用引理 2 得\(\chi(v)=\tau(\overline\chi)^{-1}\sum_{k\bmod q}\overline\chi(k)e(kv/q)\)，且\(|\tau(\overline\chi)|=\sqrt q\)。对\(1\le v\le X\)求和。因为\(q\ge2\)时\(\overline\chi(0)=0\)，\(k=0\)的项为零，又\(|\overline\chi(k)|\le1\)，由引理 3，
\[
\Bigl|\sum_{v\le X}\chi(v)\Bigr|\le\frac1{\sqrt q}\sum_{k=1}^{q-1}\frac q2\Bigl(\frac1k+\frac1{q-k}\Bigr)=\sqrt q\,H_{q-1}.
\]
最后\(H_{q-1}\le1+\int_1^{q-1}dt/t\le1+\log q\)。\(\blacksquare\)

## 一般的情形

**引理 5。** 正整数\(r\)至多有\(2\sqrt r\)个因子。

*证明。* 因子两两配成\(\{d,r/d\}\)，每一对中有一个不超过\(\sqrt r\)，而这样的数至多\(\sqrt r\)个。\(\blacksquare\)

*定理 1 的证明。* 设\(\psi\)是诱导\(\chi\)的模\(M\mid q\)本原特征（[[induced-character]]），记\(q=Mr\)。因为\(\chi\)不是主特征，\(\psi\)不是模\(1\)的平凡特征，所以\(M\ge2\)。对\(v\ge1\)，当\(\gcd(v,q)=1\)时\(\chi(v)=\psi(v)\)，否则\(\chi(v)=0\)。由于\(\gcd(v,q)=1\)当且仅当\(\gcd(v,M)=1\)且\(\gcd(v,r)=1\)，而\(\gcd(v,M)>1\)时\(\psi(v)=0\)，
\[
\chi(v)=\psi(v)\sum_{d\mid\gcd(v,r)}\mu(d),
\]
其中\(\mu\)是 Möbius 函数。对\(v\le X\)求和并写\(v=de\)，
\[
\sum_{v\le X}\chi(v)=\sum_{d\mid r}\mu(d)\,\psi(d)\sum_{e\le X/d}\psi(e).
\]
由命题 4，每个内层和至多\(\sqrt M(1+\log M)\le\sqrt M(1+\log q)\)，且\(|\mu(d)\psi(d)|\le1\)。由引理 5 至多有\(2\sqrt r\)项，所以和至多\(2\sqrt r\sqrt M(1+\log q)=2\sqrt q(1+\log q)\)。\(\blacksquare\)

## 例子

取 Legendre 符号\(\chi=(\cdot/7)\)。它在\(1,\dots,6\)处的值是\(1,1,-1,1,-1,-1\)，部分和\(1,2,1,2,1,0\)以\(7\)为周期重复；最大是\(2\)，而命题 4 给出\(\sqrt7\,H_6=6.48\)。Gauss 和是\(\tau(\chi)=i\sqrt7\)，故\(|\tau|^2=7\)。在引理 3 中取\(q=7\)、\(k=1\)，\(|\sum_{v\le X}e(v/7)|\)的最大值是\(2.247\)，界是\(\tfrac72(1+\tfrac16)=4.08\)；用弦不等式之前的估计\(2/|z-1|=1/\sin(\pi/7)=2.305\)几乎是精确的。

设\(\chi\)是由\(\psi=(\cdot/7)\)诱导的模\(21\)特征，于是\(M=7\)，\(r=3\)。由于\(\mu(3)\psi(3)=(-1)(-1)=1\)，证明给出\(\sum_{v\le X}\chi(v)=S(X)+S(\lfloor X/3\rfloor)\)，其中\(S(Y)=\sum_{v\le Y}\psi(v)\)。取\(X=4\)，与\(21\)互素的整数是\(1,2,4\)，都是模\(7\)的二次剩余，左边为\(3=S(4)+S(1)=2+1\)。在\(X\le21\)的范围内部分和的绝对值从不超过\(3\)，而界是\(2\sqrt{21}(1+\log21)=37.1\)。

## 在本问题中的作用

定理 1 是证明[[choice-of-d]]时唯一需要的特征和估计；那个证明给出[[one-sided-criterion]]所用的素数\(d\)。它用在二次族上 theta 级数的均方中，即那个证明的第 3 步（[[quadratic-twist-families]]）：对不是平方数的奇数\(m\)，\(v\mapsto(-v/m)\)是\(\pm\)一个模\(m\)的非主特征，所以它的部分和至多\(2\sqrt m(1+\log m)\)。路线用的正是上面的形式：只对从\(1\)开始的区间，常数也相同。引理 2 还通过\(|\tau(\chi)|=\sqrt q\)用于 theta 级数的变换公式（[[dirichlet-theta-series]]），它在同一个证明中给出完备\(L\)函数在直线\(\operatorname{Re}s=\tfrac12\)上的界。通常要用实特征的大筛不等式的地方，theta 级数让每个和都足够短，这个界就够用了。

## 出处

- Lean，在 commit `72fead10` 处对照，文件 `Lib/Analytic/PolyaVinogradov.lean`：`New.norm_gaussSum_of_isPrimitive`（\(|\tau(\chi)|=\sqrt q\)），`New.four_mul_le_norm_stdAddChar_sub_one`（弦不等式），`New.norm_sum_stdAddChar_pow_le`（引理 3），`New.norm_sum_le_of_isPrimitive`（命题 4），`New.card_divisors_le_two_mul_sqrt`（引理 5），`New.apply_eq_sum_moebius_smul_of_changeLevel_eq` 与 `New.sum_eq_sum_divisors_of_changeLevel_eq`（Möbius 筛），`New.polya_vinogradov`（定理 1）。代码用 Fourier 反演写出\(\chi(v)=q^{-1}\sum_ke(kv/q)\,\overline\chi(-k)\tau(\chi)\)，引理 2 的第一个恒等式取自 Mathlib 的 `DirichletCharacter.IsPrimitive.fourierTransform_eq_inv_mul_gaussSum`；上文用\(\tau(\overline\chi)\)的写法与之等价。
- 用到它的地方：`Lib/Analytic/QuadraticTwist.lean`（`New.norm_sum_jacobiSym_le`、`New.norm_sum_jacobiSym_ordCompl_le`，用于 `New.sum_sq_thetaSeries_jacobiSym_le`）；`Lib/Analytic/DirichletTheta.lean`（`New.norm_thetaSeries_inv` 用到 `New.norm_gaussSum_of_isPrimitive`）。
- Liu，*The Rhythm of Primes*，附录 B，引理 B.9（第 461 页）；上文的证明依循此书。
- Pólya 1918；Vinogradov 1918；Davenport 2000，第 9、23 章（本原特征的 Gauss 和与该不等式）；Montgomery–Vaughan 2007，定理 9.18。
