## 定义

设 \(G\) 是射有限群（例如数域的绝对 Galois 群，[[absolute-galois-group]]），\(M\) 是**离散 \(G\) 模**：带离散拓扑的交换群，\(G\) 的作用连续，即每个 \(m\in M\) 的稳定子是开子群。\(n\) 次**连续上链**是连续映射 \(f\colon G^n\to M\)，边缘算子与离散群的情形相同：
\[
(df)(g_1,\dots,g_{n+1})=g_1f(g_2,\dots,g_{n+1})+\sum_{i=1}^n(-1)^if(\dots,g_ig_{i+1},\dots)+(-1)^{n+1}f(g_1,\dots,g_n).
\]
它的上同调记作 \(H^n(G,M)\)，称为**连续上同调**（continuous cohomology）。\(H^0(G,M)=M^G\)；\(H^1(G,M)\) 是连续交叉同态 \(f(gh)=f(g)+gf(h)\) 模主交叉同态 \(g\mapsto gm-m\)；\(H^2\) 分类以 \(M\) 为核的群扩张。离散模的连续上同调是有限商的上同调的正向极限：\(H^n(G,M)=\varinjlim_UH^n(G/U,M^U)\)，\(U\) 取遍开正规子群。对 \(\mathbb Z_\ell\) 这样的紧模，同样用连续上链定义；当各个 \(H^{n-1}(G,\mathbb Z/\ell^r)\) 有限时，\(H^n(G,\mathbb Z_\ell)=\varprojlim_rH^n(G,\mathbb Z/\ell^r)\)。

### 分圆特征与 Tate 扭

设 \(K\) 是特征 \(0\) 的域，\(\ell\) 是素数。\(G_K\) 作用在 \(\ell\) 幂次单位根上，\(\sigma(\zeta)=\zeta^{\chi_{\mathrm{cyc}}(\sigma)}\)，这定义了连续同态 \(\chi_{\mathrm{cyc}}\colon G_K\to\mathbb Z_\ell^\times\)，称为 \(\ell\) 进**分圆特征**。对 \(n\in\mathbb Z\)，\(\mathbb Z_\ell(n)\) 是 \(\mathbb Z_\ell\) 带上作用 \(\sigma\cdot x=\chi_{\mathrm{cyc}}(\sigma)^nx\)；对 \(\mathbb Z_\ell\) 模 \(M\)，\(M(n)=M\otimes_{\mathbb Z_\ell}\mathbb Z_\ell(n)\) 称为 \(M\) 的 \(n\) 次 **Tate 扭**。于是 \(\mathbb Z/\ell^r(1)=\mu_{\ell^r}\)，\(\mathbb Q_\ell/\mathbb Z_\ell(1)=\mu_{\ell^\infty}\)，而这一部反复出现的离散模是 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\)（\(\sigma\) 作用为乘以 \(\chi_{\mathrm{cyc}}(\sigma)^{-i}\)）与它的有限层 \(\mathcal O/\ell^\nu(-e)\)，其中 \(\mathcal O\) 是 \(\mathbb Q_\ell\) 的有限扩张的整数环。它的 Pontryagin 对偶的 Tate 扭是 \(\operatorname{Hom}(\mathbb Q_\ell/\mathbb Z_\ell(-i),\mu_{\ell^\infty})=\mathbb Z_\ell(i+1)\)。

### 这一部用到的性质

命题。设 \(H\) 是 \(G\) 的闭正规子群。

(a)（膨胀–限制）\(0\to H^1(G/H,M^H)\to H^1(G,M)\to H^1(H,M)^{G/H}\to H^2(G/H,M^H)\) 正合。

(b)（限制–余限制）若 \(H\) 是开子群，则 \(\operatorname{cor}\circ\operatorname{res}\) 是乘以 \([G:H]\)。所以若 \(M\) 是 \(\ell\) 准素的且 \(\ell\nmid[G:H]\)，限制映射是单射；若又 \(H\) 正规，则 \(H^n(G,M)\cong H^n(H,M)^{G/H}\)。

(c)（Shapiro 引理）若 \(H\) 是开子群，\(H^n(H,M)\cong H^n(G,\operatorname{Ind}_H^GM)\)。

(d)（按特征分解）若 \(\Delta=G/H\) 是阶与 \(\ell\) 互素的交换群，\(\mathcal O\) 是含 \(\Delta\) 的特征值的 \(\mathbb Z_\ell\) 上的有限扩张环，则 \(H^n(H,M)\otimes\mathcal O=\bigoplus_\eta e_\eta\bigl(H^n(H,M)\otimes\mathcal O\bigr)\)，\(e_\eta=|\Delta|^{-1}\sum_{\delta\in\Delta}\eta(\delta)^{-1}\delta\)，\(\eta\) 取遍 \(\Delta\) 的特征。

(e)（Kummer 理论）若 \(n\) 不被 \(K\) 的特征整除，则 \(H^1(G_K,\mu_n)\cong K^\times/K^{\times n}\)，\(H^2(G_K,\mu_n)\cong\operatorname{Br}(K)[n]\)。若 \(\mu_n\subset K\)，则 \(K\) 的循环 \(n\) 次扩张都形如 \(K(\sqrt[n]a)\)。

## 证明

(a) 一个限制到 \(H\) 为零的类可以用在 \(H\) 上为零的交叉同态代表，后者对 \(H\) 的陪集为常值并取值于 \(M^H\)，即来自 \(G/H\)；最后一个映射（迁移）的构造见出处。(b) 对有限商作通常的计算，再取极限；若 \(\ell\nmid[G:H]\)，乘以 \([G:H]\) 在 \(\ell\) 准素模上是同构，所以 \(\operatorname{res}\) 是单射。若又 \(H\) 正规，\(\operatorname{res}\) 的像落在 \(G/H\) 不变量中，并且 \(\operatorname{res}\circ\operatorname{cor}\) 在 \(H^n(H,M)\) 上等于 \(\sum_{\sigma\in G/H}\sigma\)，在不变量上就是乘以 \([G:H]\)，也可逆，所以 \(\operatorname{res}\) 映满不变量；对一切 \(n\) 得到同构。另一种说法是 Hochschild–Serre 谱序列 \(H^p(G/H,H^q(H,M))\Rightarrow H^{p+q}(G,M)\) 中 \(p\ge1\) 的项都为零（它们同时被 \(|G/H|\) 与 \(\ell\) 的幂零化）。(d) \(e_\eta\) 是两两正交、和为 \(1\) 的幂等元，因为 \(|\Delta|\) 在 \(\mathcal O\) 中可逆。(e) 由 Kummer 正合列 \(1\to\mu_n\to\bar K^\times\xrightarrow{n}\bar K^\times\to1\) 的长正合列与 Hilbert 定理 90（\(H^1(G_K,\bar K^\times)=0\)）得到；\(H^2(G_K,\bar K^\times)=\operatorname{Br}(K)\)。

## 例子

设 \(\ell\) 是奇素数，\(\Gamma=\mathbb Z_\ell^\times\)，它是射有限循环群，取拓扑生成元 \(\gamma\)。对 \(W_i=\mathbb Q_\ell/\mathbb Z_\ell(-i)\)（\(\Gamma\) 经恒等映射作为 \(\chi_{\mathrm{cyc}}\) 作用），\(H^0(\Gamma,W_i)=\ker(\gamma^{-i}-1)\)，\(H^1(\Gamma,W_i)=W_i/(\gamma^{-i}-1)W_i\)。若 \(i\ne0\)，\(u=\gamma^{-i}-1\) 是 \(\mathbb Z_\ell\) 中的非零元，而 \(\mathbb Q_\ell/\mathbb Z_\ell\) 可除，所以 \(H^1=0\)；\(H^0\) 是 \(\mathbb Z/\ell^{v_\ell(u)}\)。若 \((\ell-1)\nmid i\)，\(u\) 是单位，\(H^0=0\)；若 \((\ell-1)\mid i\)，\(v_\ell(u)=1+v_\ell(i)\)，例如 \(\ell=5\)、\(i=4\) 时 \(H^0=\mathbb Z/5\)。这个区别决定了下面许多计算中 \((\ell-1)\mid i\) 的情形要单独处理（[[tate-shafarevich-groups]]）。

Kummer 理论的一个例子：\(H^1(G_{\mathbb Q},\mu_2)=\mathbb Q^\times/\mathbb Q^{\times2}\)，\(-1\) 的类对应 \(\mathbb Q(\sqrt{-1})\) 的二次特征，\(5\) 的类对应 \(\mathbb Q(\sqrt5)\)。

## 在本问题中的作用

主线的同余部分（[第 61–68 章](#/book/cg-lifts)）处理的都是 CM 域 \(E\) 的绝对 Galois 群的连续上同调，系数是离散模：Tate 扭 \(\mathcal O/\ell^\nu(-e)\)，以及 \(\ell\) 进格 \(T\) 的约化 \(T/aT\)。它用的是这一页的显式形式：只用连续余循环，度数只到 \(2\)，一个类常常就用它的一个余循环代表，例如在一个以标量作用的元素处为零的那个余循环（[[selmer-data-tied]]）。命题的各条以这样的形式出现。Shapiro 引理 (c) 只用它在 \(H^0\)、\(H^1\) 上的部分与 \(H^2\) 上的单射性；(b) 的论证，即经过指标与模的阶互素的开子群，用来下降局部对偶的不等式（[[poitou-tate-duality]]）。Hilbert 定理 90 与 Kummer 余循环 (e) 给出 Kummer 映射及其互反律，用来在辅助位处逐个消去偶类（[[kummer-maps]]、[[triangle-primes]]）。按特征分解 (d) 把奇类分成 Dirichlet 特征的分量，各分量由 Gauss 和的 Euler 系界住（[[odd-class-bound]]）。偶类与奇类本身是 \(\mathcal O/\ell^\nu(-e)\) 的余循环在 \(z\mapsto z(c\,\cdot\,c)\) 下的两个本征部分，\(c\) 是复共轭（[[even-odd-classes]]）。

## 出处

- 连续上同调、膨胀–限制、Shapiro 引理、限制–余限制、Hochschild–Serre 谱序列：Neukirch–Schmidt–Wingberg 2008，第一、二章；Serre 1979（*Local Fields*）；Milne 2006（*Arithmetic Duality Theorems*）第 0 章。
- Kummer 理论与 Hilbert 定理 90：Neukirch–Schmidt–Wingberg 2008；Serre 1979；Serre 1997（*Galois Cohomology*）。
- Lean（提交 `72fead10`）：`Lib/ClassField/GaloisCohomology/ContinuousCocycles.lean`（`New.DiscreteModule`、`New.Z2`、`New.H2`：离散模、连续 \(2\) 余循环与 \(H^2\)）；`Lib/ClassField/GaloisCohomology/ShapiroCorestriction.lean`（`New.DiscreteModule.shapiro_H0`、`New.DiscreteModule.shapiro_H1`、`New.DiscreteModule.shapiroH2_injective`：所用的 Shapiro 引理的部分）；`Lib/ClassField/GaloisCohomology/KummerCyclicClasses.lean`（`New.hilbert90_unitsRep`、`New.exists_kummer_cocycle`）；`Lib/Cyclotomic/OddSha.lean`（`New.exists_character_components`：按特征分解）；`Lib/GaloisRep/Main/SelmerModules.lean`（`New.Selmer.tateTwist`：\(\mathcal O(-e)\)）；`New/Congruences/FirstOrder/EvenClasses.lean`（`New.Selmer.evenClasses`）；`New/Congruences/FirstOrder/TateTwistCocycles.lean`（`New.Selmer.add_conjGal_mem_evenClasses`：余循环的偶部分是偶类）。
- Liu，*The Rhythm of Primes*，§39.1，第 379 页；§43.1，第 423 页；附录 B.24，第 480–481 页。
