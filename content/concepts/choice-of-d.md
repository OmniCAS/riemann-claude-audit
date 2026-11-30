## 陈述

对素数\(d\)记\(\chi_d=(\cdot/d)\)；对模\(N\)的特征\(\xi\)，记\(\xi\chi_d\)为模\(Nd\)的乘积特征。

**定理 1（\(d\)的选取）。** 设\(N\ge1\)，\(\beta>\tfrac12\)，\(H\ge0\)，\(a\)是模\(N\)的可逆剩余类，其中的素数都\(\equiv7\pmod8\)且不整除\(N\)。则存在素数\(d\equiv a\pmod N\)，使得
\[
L(s,\xi\chi_d)\ne0\qquad\text{对模 }N\text{ 的每个特征 }\xi\text{ 以及每个满足 }\operatorname{Re}s\ge\beta,\ |\operatorname{Im}s|\le H\text{ 的 }s .
\]

这是[[one-sided-criterion]]的输入，它把扭转 L 函数的零点从留数中去掉。它由对例外素数的计数推出。

**定理 2（二次扭的零点密度）。** 设\(N\)、\(a\)、\(H\)如上，\(\beta=\tfrac12+9\delta\)，\(\delta>0\)。若某个\(L(s,\xi\chi_d)\)（\(\xi\)模\(N\)）在\(\operatorname{Re}s\ge\beta\)，\(|\operatorname{Im}s|\le H\)中有零点，则称素数\(d\equiv a\pmod N\)为*坏素数*。则坏素数\(d\le X\)的个数为\(O(X^{1-\delta/2})\)，常数依赖于\(N\)、\(\delta\)、\(H\)。

*由定理 2 证明定理 1。* 若该类中的每个素数都是坏素数，则分部求和与定理 2 将给出\(\sum_{d\equiv a\,(N)}\log d/d<\infty\)。而由定量形式的 Dirichlet 定理，这个和发散（[[dirichlet-theorem-primes-ap]]）。\(\blacksquare\)

## 坏素数的计数

定理 2 的证明只用到 Pólya–Vinogradov 不等式，而通常的工具是实特征的大筛法；theta 级数使每个和都保持很短。证明分四步。

**第 1 步：检测大小的积分。** 对奇偶性\(j\in\{0,1\}\)令\(w_j(z)=z^je^{-\pi z^2}\)，对序列\(c\)令\(\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)w_j(nu)\)。对导子为\(q\)、奇偶性为\(j\)的本原特征\(\chi\ne1\)，\(\theta_\chi\)在\(s-\tfrac12\)处的 Mellin 变换是\(\Gamma_j(s)L(s,\chi)\)，其中\(\Gamma_j\)是\(w_j\)的 Mellin 变换；函数方程使\(|\theta_\chi(u)|\,du/u\)在\(u<q^{-1/2}\)上的积分等于在\(u>q^{-1/2}\)上的积分。对\(q\le T^2\)令
\[
J(\chi,T)=\int_{1/T}^\infty\bigl(|\theta_\chi(u)|+|\theta_{\mu\chi}(u)|\bigr)\frac{du}{u},
\]
其中\(\mu\)是 Möbius 函数。\(\theta_{\mu\chi}\)的截断变换\(\mathcal M\)在直线\(\operatorname{Re}s=2\)上逼近\(\Gamma_j/L\)。

**第 2 步：零点迫使\(J\)很大。** 当\(T\)充分大时，若\(L(s,\chi)\)在矩形中有零点，则\(J(\chi,T)>T^{2\delta}\)。否则\(\Gamma_jL\mathcal M-\Gamma_j^2\)在\(\operatorname{Re}s=\tfrac12\)上\(\ll T^{4\delta}\)，在\(\operatorname{Re}s=2\)上\(\ll1/T\)，由三线定理它在零点处很小；但在\(L\)的零点处它等于\(-\Gamma_j^2\)，并不小。

**第 3 步：\(J\)平均而言很小。** 对系数\(\alpha_n\)以及\(n\)的奇部\(n^\circ\)，以\(\alpha_n(-v/n^\circ)\)为系数的 theta 级数在\(v\le T^2\)上的均方很小：把平方展开后，\((nn')^\circ\)为平方数的那些对\((n,n')\)用平凡估计，其余的对用关于非主特征\(v\mapsto(-v/(nn')^\circ)\)的[[polya-vinogradov]]不等式估计。因此对整个族求和，\(J\)之和\(\ll T^{2+\delta}\)。

**第 4 步：互反律。** 对素数\(d\equiv7\pmod8\)以及与\(d\)互素的\(n\)，二次互反律给出\((n/d)=(-d/n^\circ)\)（[[quadratic-reciprocity]]）。所以扭\(\xi\chi_d\)正是第 3 步中处理的形式，其中\(v=d\)；取\(T^2=NX\)，并从\(\xi\)过渡到诱导它的本原特征，第 2 步与第 3 步就把坏素数\(d\le X\)的个数界为\(T^{2+\delta}/T^{2\delta}\ll X^{1-\delta/2}\)。

第 2 步与第 3 步在这里只陈述，不加证明。

## 在本问题中的作用

素数\(d\)确定了整个构造所用的虚二次域\(K=\mathbb Q(\sqrt{-d})\)。定理 1 只用到一次：在单侧判据的证明中，取\(N=q_0\)，\(H=|\operatorname{Im}\rho|\)，其中\(\rho\)是要证明不为零的那个点。条件\(d\equiv7\pmod8\)正是第 4 步的互反律所需要的，它还使\(2\)在\(K\)中分裂。

这类估计已有更强的形式，来自实特征和的均值；这里的形式是对一个固定模的特征之扭的较弱的密度界。

## 出处

- Lean：`New.zero_density_quadTwist`（定理 2），`New.exists_entireL_quadTwist_ne_zero`（定理 1），以及用于第 1–3 步的`thetaTailIntegral`、`mollifier`、`eventually_rpow_lt_thetaTailIntegral`、`sum_sq_thetaSeries_jacobiSym_le`。这四步依循证明它们的那个文件开头的说明；第 2 步与第 3 步只作为陈述阅读过。
- Liu，*The Rhythm of Primes*，定理 5.6 与附录 B。
- Jutila 1975；Heath-Brown 1995（实特征和的均值及由此得到的零点密度估计）。
