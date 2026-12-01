## 内容

复数域上的椭圆曲线是 \(E=\mathbb C/\Lambda\)，\(\Lambda\) 是格（[[elliptic-curves]]）。它的自同态是满足 \(\alpha\Lambda\subset\Lambda\) 的复数 \(\alpha\)。若有这样的 \(\alpha\notin\mathbb Z\)，则 \(\alpha\) 在 \(\Lambda\cong\mathbb Z^2\) 上的作用满足它的特征多项式，\(\alpha\) 是二次代数整数；\(\alpha\) 也不是实数：写 \(\Lambda=\mathbb Z\omega_1+\mathbb Z\omega_2\)，若 \(\alpha\) 是实数，由 \(\alpha\omega_1=a\omega_1+b\omega_2\) 与 \(\omega_2/\omega_1\notin\mathbb R\) 得 \(b=0\)，\(\alpha=a\in\mathbb Z\)。所以 \(\operatorname{End}(E)\) 是虚二次域 \(K\) 中的一个序 \(\mathcal O\)。这时称 \(E\) 有**复乘**（complex multiplication，简称 CM），复乘环为 \(\mathcal O\)。

本书只用 \(\mathcal O=\mathcal O_K\) 的情形（[[quadratic-fields]]）。这时 \(\Lambda=\Omega\mathfrak a\)，\(\mathfrak a\) 是 \(K\) 的分式理想，\(\Omega\in\mathbb C^\times\) 称为**周期**。\(\mathbb C/\mathfrak a\cong\mathbb C/\mathfrak b\) 当且仅当 \(\mathfrak a,\mathfrak b\) 位似，即 \([\mathfrak a]=[\mathfrak b]\) 在类群 \(\operatorname{Cl}(K)\) 中，所以在 \(\mathbb C\) 上恰有 \(h_K\) 条以 \(\mathcal O_K\) 为复乘环的曲线。它们的 \(j\) 不变量 \(j(\mathfrak a)=j(\mathbb C/\mathfrak a)\) 称为**奇异模**（singular moduli）。

命题 1（奇异模）。(a) \(j(\mathfrak a)\) 是代数整数。(b) \(h_K\) 个数 \(j(\mathfrak a)\)（\([\mathfrak a]\in\operatorname{Cl}(K)\)）两两不同，构成 \(\operatorname{Aut}(\mathbb C/K)\) 的一个轨道；特别地 \([K(j(\mathfrak a)):K]=[\mathbb Q(j(\mathfrak a)):\mathbb Q]=h_K\)。

命题 2（惰性素数处的约化）。设 \(E\) 定义在包含 \(K\) 的数域 \(L\) 上，复乘环为 \(\mathcal O_K\)，自同态都在 \(L\) 上定义；设 \(\mathfrak P\mid p\) 是 \(L\) 的素理想，\(E\) 在 \(\mathfrak P\) 处有好约化 \(\tilde E\)，并且 \(p\) 在 \(K\) 中惰性。则

(a) \(\tilde E\) 是超奇异的：\(\tilde E[p](\bar{\mathbb F}_p)=0\)，形式群的高为 \(2\)（[[formal-groups-height]]）；

(b) \(\mathcal O_K\otimes\mathbb Z_p\cong\mathbb Z_{p^2}\) 是 \(\mathbb Q_p\) 的不分歧二次扩张的整数环，\(K\) 的复共轭延拓成 \(\mathbb Q_{p^2}\) 的 Frobenius 自同构；在剩余域 \(\mathbb F_{p^2}\) 上它就是 \(x\mapsto x^p\)。

若 \(p\) 在 \(K\) 中分裂，\(\tilde E\) 是常的，形式群的高为 \(1\)。这是 Deuring 的判别法。

## 证明

命题 1。(b) 对 \(\sigma\in\operatorname{Aut}(\mathbb C/K)\)，把 \(E\) 的方程系数作用 \(\sigma\) 得到 \(E^\sigma\)，它的自同态环同构于 \(\mathcal O_K\)，所以 \(j(E)^\sigma=j(E^\sigma)\) 落在有限集 \(\{j(\mathfrak a)\}\) 中。于是 \(j(\mathfrak a)\) 只有有限个共轭，是代数数。不同的类给出不同构的曲线，\(j\) 值不同；轨道是可迁的，由[[main-theorem-cm]]中 \(j(\mathfrak a)^{\sigma}=j(\mathfrak b^{-1}\mathfrak a)\) 得到。(a) 取本原的 \(\alpha\in\mathcal O_K\)（不被大于 \(1\) 的整数整除），使 \(m=N(\alpha)\) 不是平方数。写 \(K=\mathbb Q(\sqrt{-d})\)，\(d\) 无平方因子：\(d>1\) 时取 \(\alpha=\sqrt{-d}\)，范数 \(d\) 不是平方数；\(d=1\) 时取 \(\alpha=1+i\)，范数 \(2\)。乘以 \(\alpha\) 是 \(\mathbb C/\mathfrak a\) 到自身的、核为循环群的 \(m\) 次同源，所以 \(\Phi_m(j(\mathfrak a),j(\mathfrak a))=0\)，其中 \(\Phi_m\in\mathbb Z[X,Y]\) 是模多项式；\(m\) 不是平方数时 \(\Phi_m(X,X)\) 的首项系数是 \(\pm1\)，所以 \(j(\mathfrak a)\) 是代数整数。

命题 2。(a) 约化映射 \(\operatorname{End}(E)\to\operatorname{End}(\tilde E)\) 是单射。若 \(\tilde E\) 是常的，\(\tilde E[p](\bar{\mathbb F}_p)\cong\mathbb Z/p\)，\(\mathcal O_K\) 在这个一维 \(\mathbb F_p\) 向量空间上的作用给出环同态 \(\mathcal O_K\to\mathbb F_p\)，它的核是 \(p\) 上方剩余域为 \(\mathbb F_p\) 的素理想。\(p\) 惰性时 \(p\) 上方只有 \((p)\)，剩余域是 \(\mathbb F_{p^2}\)，矛盾。所以 \(\tilde E\) 超奇异；超奇异等价于形式群的高为 \(2\)。分裂情形的证明见出处中的教材，主线不用它。(b) \(p\) 惰性时 \(p\) 在 \(K/\mathbb Q\) 中的分解群是整个 \(\operatorname{Gal}(K/\mathbb Q)\)，所以 \(K\) 在 \(p\) 处的完备化是 \(\mathbb Q_p\) 的二次扩张，不分歧是因为 \(p\nmid\operatorname{disc}K\)；复共轭是这个分解群的非平凡元，延拓到完备化上就是 \(\operatorname{Gal}(\mathbb Q_{p^2}/\mathbb Q_p)\) 的生成元，即 Frobenius。∎

## 例子

\(y^2=x^3-x\)：\([i](x,y)=(-x,iy)\)，复乘环 \(\mathbb Z[i]\)，\(j=1728\)。\(p\equiv3\pmod4\) 时 \(\bigl(\tfrac{-1}p\bigr)=-1\)，\(x\mapsto-x\) 把 \(x^3-x\) 变成它的相反数，Legendre 符号成对相消，所以 \(\#E(\mathbb F_p)=p+1\)，即 \(a_p=0\)：\(p=3,7,11,19,23\) 给出 \(4,8,12,20,24\) 个点。分裂素数 \(p=5,13,17,29\) 给出 \(a_p=-2,6,2,-10\)。命题 2(b) 在这里看得见：Frobenius \(\pi(x,y)=(x^p,y^p)\) 满足 \(\pi\circ[i]=[-i]\circ\pi\)，因为 \(i^p=-i\)。复乘被 Frobenius 搬过去时变成它的复共轭。

\(y^2=x^3+1\)：\([\zeta_3](x,y)=(\zeta_3x,y)\)，复乘环 \(\mathbb Z[\zeta_3]\)，\(j=0\)。\(p\equiv2\pmod3\) 时 \(x\mapsto x^3\) 是 \(\mathbb F_p\) 的双射，\(x^3+1\) 取遍 \(\mathbb F_p\)，于是 \(\#E(\mathbb F_p)=p+1\)：\(p=5,11,17,23,29\) 给出 \(6,12,18,24,30\)。分裂素数 \(7,13,19\) 给出 \(a_p=-4,2,8\)。

奇异模。\(j\bigl(\tfrac{1+\sqrt{-7}}2\bigr)=-3375\)。\(K=\mathbb Q(\sqrt{-15})\) 的类数是 \(2\)，约化二次型 \((1,1,4)\) 与 \((2,1,2)\) 给出
\[
j\Bigl(\tfrac{-1+\sqrt{-15}}2\Bigr)=-191657.8328\ldots,\qquad j\Bigl(\tfrac{-1+\sqrt{-15}}4\Bigr)=632.8328\ldots,
\]
两者之和是 \(-191025\)，积是 \(-121287375\)：它们是 \(X^2+191025X-121287375\) 的两个根 \(\tfrac{-191025\mp85995\sqrt5}2\)，是代数整数，彼此共轭。

## 在本问题中的作用

主线固定 \(K=\mathbb Q(\sqrt{-d})\)（\(d\equiv7\pmod8\) 是素数）与以 \(\mathcal O_K\) 为复乘的 CM 格，所有 theta 函数都由这些格的 \(\theta\) 函数构造（[[elliptic-curves]]）。这一页的内容以三种形式进入。其一，以 \(\mathcal O_K\) 为复乘的格在位似下与理想类一一对应：CM 格的格都是分式理想的倍数 \(u\mathfrak a\)，只有有限多个，平移的值 \((T_u\theta)(0)\) 对格与 \(u\) 一致有界（[[integral-vacuum]]）。其二，命题 2 在非分裂素数处的内容：惰性时乘以 \(\pi_p=p\) 是形式群上高为 \(2\) 的 Lubin–Tate 自同态；主线不经过超奇异性，而由“\(\pi_p\) 的约化的不可分次数不超过它的次数”直接证明（[[formal-groups-height]]、[[frobenius-congruence-theta]]）。命题 2(b) 使复共轭在 \(p\) 进上成为 Frobenius，所以在惰性素数处位 \(\tau\) 与 \(-p^e\tau\)（\(e\) 为奇数）配对，只有 \(p\) 的奇数次幂贡献可除性（[[derivative-count]]）。其三，命题 1 (a) 的整性在主线中以更具体的形式出现：\(a_1\) 在每个素数处是整的，CM 曲线 \(y^2+a_1xy=x^3+x\) 的判别式 \(a_1^4-64\) 是单位（Weber 类不变量的整性），所以这个模型在每个素数处有好约化。

## 出处

- Silverman 1994（复乘、奇异模的整性）；Silverman 2009（超奇异曲线与形式群的高）；Deuring 1941（约化的判别法）；Cox 1989（奇异模、模多项式与 \(\mathbb Q(\sqrt{-15})\) 的类多项式）；Ireland–Rosen 1990（\(y^2=x^3-x\) 与 \(y^2=x^3+1\) 上的点数）；Birch 1969（Weber 类不变量）。
- Lean（提交 `72fead10`）：`Lib/CM/GoodReduction.lean`（`New.CMLattice.exists_latticeModule_eq_scaledIdeal`：CM 格是分式理想的倍数；`New.CMLattice.norm_disc_eq_one`）；`Lib/CM/FiniteLattices.lean`（`New.CMLattice.finite_range_latticeModule`、`New.CMLattice.exists_norm_twistedTranslate_theta_le`）；`Lib/CM/FormalGroup/InseparableDegree.lean` 与 `Lib/CM/FormalGroup/FormalParameter.lean`（`New.CMLattice.insepDegree_piPrime_le`、`New.CMLattice.exists_rescale_piPrime_formalParam_eq`、`New.CMLattice.isUnit_coeff_primeNorm_of_rescale_formalParam_eq`）。
- Liu，*The Rhythm of Primes*，§11.2，定理 11.3，第 47 页；附录 B.9，定理 B.20，第 465–466 页。
- 数值：点数逐点计算；\(j\) 值由 Eisenstein 级数的 \(q\) 展开用 mpmath 计算，40 位有效数字。
