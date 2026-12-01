## 陈述

有限 Galois 模的上同调有下面这些经典定理（[[poitou-tate-duality]]、[[selmer-groups]]）。设 \(F\) 为数域，\(S\) 为包含 \(\ell\) 之上全部素位的有限素位集，\(G_{F,S}\) 为 \(S\) 外不分歧的最大扩张的 Galois 群；\(M\) 是被 \(\ell^r\) 零化的有限离散模，连续作用，\(M^\vee(1)=\operatorname{Hom}(M,\mu_{\ell^r})\)。\(F_v\) 表示 \(F\) 在有限位 \(v\) 处的完备化；下面关于 \(F_v\) 的局部陈述对 \(\mathbb Q_\ell\) 的任意有限扩张同样成立。

**定理 1**（局部有限性与局部 Euler 示性数）。\(H^0,H^1,H^2(F_v,M)\) 有限，\(n\ge3\) 时 \(H^n(F_v,M)=0\)。\(v\mid\ell\) 时 \(\#H^1(F_v,M)=\#H^0\,\#H^2\,(\#M)^{[F_v:\mathbb Q_\ell]}\)；\(v\nmid\ell\) 时 \(\#H^1=\#H^0\,\#H^2\)。

**定理 2**（局部 Tate 对偶）。\(H^2(F_v,\mu_{\ell^r})\cong\mathbb Z/\ell^r\)，杯积 \(H^i(F_v,M)\times H^{2-i}(F_v,M^\vee(1))\to H^2(F_v,\mu_{\ell^r})\)（\(i=0,1,2\)）是完全配对。若 \(v\nmid\ell\) 且 \(M\) 在 \(v\) 处不分歧，则不分歧类 \(H^1_{\mathrm{ur}}(F_v,M)\) 与 \(H^1_{\mathrm{ur}}(F_v,M^\vee(1))\) 在这个配对下互为零化子。

**定理 3**（整体有限性与 Euler 示性数）。\(H^0,H^1,H^2(G_{F,S},M)\) 有限，\(\ell\ne2\) 时 \(n\ge3\) 的 \(H^n\) 为零，并且
\[
\#H^0\,\#H^2\,(\#M)^{[F:\mathbb Q]}=\#H^1\prod_{v\mid\infty}\#H^0(F_v,M),
\]
上同调取 \(G_{F,S}\) 的。

**定理 4**（Poitou–Tate）。设 \(\ell\) 奇或 \(F\) 全复。Poitou–Tate 的九项序列正合，\(\text{Ш}^1(M)\cong\text{Ш}^2(M^\vee(1))^\vee\)，\(n\ge3\) 时 \(H^n(G_{F,S},M)=0\)；局部不变量 \(H^2(F_v,\mu_{\ell^r})\to\mathbb Z/\ell^r\) 可以按 \(\zeta_{\ell^r}\) 统一地归一化。

**定理 5**（Greenberg–Wiles 公式）。设 \(\ell\) 奇，\(L=(L_v)_{v\in S}\) 是局部条件，\(L^\perp\) 是对偶条件。则
\[
\frac{\#H^1_L(M)}{\#H^1_{L^\perp}(M^\vee(1))}=\frac{\#H^0(M)}{\#H^0(M^\vee(1))}\prod_{v\in S}\frac{\#L_v}{\#H^0(F_v,M)}\prod_{v\mid\infty}\frac1{\#H^0(F_v,M)} .
\]

**定理 6**（局部 Bloch–Kato）。设 \(K/\mathbb Q_\ell\) 有限，\(V\) 是 \(G_K\) 的 de Rham 表示。则 \(\dim H^1_f(K,V)=\dim H^0(K,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0\)，并且 \(H^1_f(K,V)\) 与 \(H^1_f(K,V^\vee(1))\) 在局部 Tate 配对下互为零化子；对 \(V\) 中的格也有整的形式。

### 主线所用的形式

主线不证明 Poitou–Tate 序列、两个 Euler 示性数公式与对偶的完全性，只用下面这些不等式与计数。(a) 局部对偶的不等式一半：设 \(k\) 是局部域，赋值环为 \(O\)，\(\#(O/l)=l^d\)，\(M\) 被 \(l\) 的幂零化，\(G_k\) 经 \(l\) 幂阶的元素作用；若 \(\operatorname{Hom}(M,\bar k^\times)\) 与 \(M\) 中的余循环群 \(X\)、\(W\) 在杯积下正交，则 \(\#X\cdot\#W\le\#M^{2+d}\)。对一般的 \(M\) 只有由指数与 \(\#M\) 互素的开子群下降得到的整除关系。它由 Kummer 理论与 dévissage 证明；其中被 \(n\) 零化的 Kummer 余循环恰有 \(n^2\cdot\#(O/n)\) 个，这是定理 1 对 \(\mu_n\) 的余循环形式。(b) Greenberg–Wiles 公式的不等式一半：设 \(F\) 全复，\(M\) 在 \(S\) 外不分歧，\(S\) 处的局部条件包含上边缘。若某个元素模一个开正规子群 \(U\) 是中心的、固定 \(\ell\) 幂次单位根、不固定非零向量，则 \(U\) 中分裂的素位上的“关系”的个数，被 Selmer 余循环的个数除以局部项从下面界住。这些关系是分裂位上满足互反律的线性关系，代替对偶 Selmer 群；由此得到平凡化余循环个数的上界。证明用等变的 \(S\) 单位定理与分裂位上的幂剩余互反律，其中有素数阶循环作用下的 Tate 指数公式。(c) 定理 6 的余循环形式：对潜晶体表示中秩 \(d\) 的格 \(T\)，晶体余循环构成的 \(\mathbb Z_\ell\) 模的秩是 \(d+n\cdot(\text{负 Hodge–Tate 跳跃的个数})\)（\(n\) 是局部次数），以及晶体余循环模 \(\ell^m\) 的约化；在潜晶体的格上，局部对偶给出晶体余循环模 \(\ell^m\) 的大小与指数的整除关系。

## 例子

定理 1 在 \(F_v=\mathbb Q_p\)（\(p\) 奇）、\(\ell=p\)、\(M=\mu_p\) 时：\(H^0(\mathbb Q_p,\mu_p)=0\)，因为 \(\mathbb Q_p\) 不含 \(p\) 次本原单位根；\(H^2(\mathbb Q_p,\mu_p)=\operatorname{Br}(\mathbb Q_p)[p]\cong\mathbb Z/p\)。公式给出 \(\#H^1=1\cdot p\cdot p^{1}=p^2\)。直接验证：由 Kummer 理论 \(H^1(\mathbb Q_p,\mu_p)=\mathbb Q_p^\times/(\mathbb Q_p^\times)^p\)，而 \(\mathbb Q_p^\times=p^{\mathbb Z}\times\mu_{p-1}\times(1+p\mathbb Z_p)\)，模 \(p\) 次幂后是 \(\mathbb Z/p\times\mathbb Z/p\)，阶为 \(p^2\)。

同一个公式在 \(v\nmid\ell\) 时：取 \(F_v=\mathbb Q_p\)，\(M=\mu_\ell\)，\(\ell\neq p\) 且 \(\ell\nmid p-1\)。这时 \(H^0=0\)，\(H^2=\operatorname{Br}(\mathbb Q_p)[\ell]\cong\mathbb Z/\ell\)；\(H^1=\mathbb Q_p^\times/(\mathbb Q_p^\times)^\ell\cong\mathbb Z/\ell\)，因为单位部分 \(\mu_{p-1}\times(1+p\mathbb Z_p)\) 是 \(\ell\) 可除的，只剩下 \(p^{\mathbb Z}\)。等式 \(\#H^1=\#H^0\,\#H^2\) 读作 \(\ell=1\cdot\ell\)。

## 在本问题中的作用

主线在定理 C 的 Galois 一侧用这些形式。(b) 界住 Selmer 数据中有联系的 Selmer 群，是对偶与计数一节以及下降的核心（[[greenberg-wiles-counts]]、[[selmer-count]]、[[descent]]）。(a) 与 (c) 界住 \(\ell\) 之上的局部损失与 Tate 对偶格（[[local-loss]]、[[tate-dual-bound]]），也用于晶体类的杯积界与 Ribet 元（[[cup-product-bound]]、[[ribet-element]]）；(c) 还给出 Tate 扭的余循环在 \(\ell\) 处的局部条件（[[kummer-maps]]）。定理 3、定理 4 与定理 5 的等式形式不用。

## 出处

- Tate 1962（整体与局部的 Euler 示性数与对偶）；Poitou 1967；Neukirch–Schmidt–Wingberg 2000（Poitou–Tate 序列）；Milne 2006（不分歧类的正交性；I 2.3、2.8、4.10、5.1）；Serre 1997（*Galois Cohomology*，II §5.2、§5.7）；Wiles 1995（Greenberg–Wiles 公式）；Darmon–Diamond–Taylor 1995（定理 2.18–2.19）；Bloch–Kato 1990（局部的 \(H^1_f\) 与对偶，Prop. 3.8）。
- Lean（提交 `72fead10`）：`Lib/ClassField/LocalDuality/DualityInequality.lean`（`New.card_mul_card_le_of_le_pairingAnnihilator`、`New.DiscreteModule.local_duality_card_dvd`：(a)）；`Lib/ClassField/LocalDuality/KummerFiniteness.lean`（`New.IsLocalGalois.card_kummer_cocycles`）；`Lib/ClassField/GreenbergWiles/Relations.lean`（`New.RelationSetting.exists_card_cocycles_le`：(b)）；`Lib/ClassField/GreenbergWiles/CocycleCounts.lean`（`New.IsLargeLevel.SplitPlaces.hasFewCocycles_of_central`）；`Lib/ClassField/GaloisCohomology/TateIndexFormula.lean`（`New.Tate.index_formula`）；`Lib/PadicHodge/BlochKato.lean`（`New.Period.crysCocycles.finrank_eq`：(c)）；`Lib/ClassField/LocalDuality/CrystallineDuality.lean`（`New.Period.IsPotentiallyCrystalline.index_mul_index_dual`、`New.Period.IsPotentiallyCrystalline.relIndex_dvd_of_orthogonal`）。
- Liu，*The Rhythm of Primes*，附录 B.24，定理 B.37，第 480 页；附录 B.25，定理 B.39，第 482 页。
