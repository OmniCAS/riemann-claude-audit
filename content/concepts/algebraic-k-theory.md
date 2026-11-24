## 内容

设 \(F\) 是数域，\(r_1,r_2\) 是实位与复位的个数。

\(K\) 群。Quillen 用加构造定义 \(K_n(R)=\pi_n(B\mathrm{GL}(R)^+)\)（\(n\ge1\)）。对整数环，\(K_0(\mathcal O_F)=\mathbb Z\oplus\operatorname{Cl}(F)\)，\(K_1(\mathcal O_F)=\mathcal O_F^\times\)，\(K_2(\mathcal O_F)\) 是有限群（Garland）。Quillen 证明 \(K_n(\mathcal O_F)\) 都是有限生成的。

算术群的稳定上同调与 Borel 秩定理。Borel 用对称空间上的不变微分形式计算了 \(\mathrm{SL}_N(\mathcal O_F)\) 在稳定范围（\(N\) 相对于次数足够大）的实上同调：它是外代数，在每个次数 \(4m+1\)（\(m\ge1\)）有 \(r_1+r_2\) 个本原生成元，在每个次数 \(4m-1\)（\(m\ge1\)）有 \(r_2\) 个。经 Milnor–Moore 定理，\(K_n(\mathcal O_F)\otimes\mathbb Q\) 是有理同调的本原部分，于是
\[
\operatorname{rk}K_n(\mathcal O_F)=\begin{cases}r_1+r_2-1,&n=1,\\ r_1+r_2,&n\equiv1\pmod4,\ n\ge5,\\ r_2,&n\equiv3\pmod4,\\ 0,&n\ge2\ \text{偶数}.\end{cases}
\]
特别地 \(K_{2i}(\mathcal O_F)\)（\(i\ge1\)）是有限群（[[effective-finiteness-k]]）。

Borel 调节子。存在调节子映射 \(K_{2m-1}(\mathcal O_F)\to\mathbb R^{d_m}\)（\(m\ge2\)，\(d_m\) 是上面的秩），像是满秩格；它的协体积 \(R_m(F)\) 与 \(\zeta_F\) 在 \(s=1-m\) 处的首项系数只差一个非零有理数（Borel）。\(m=1\) 时这就是 Dirichlet 调节子与解析类数公式。

Soulé 的 Chern 类映射。对奇素数 \(\ell\)，Soulé 构造了满射 \(K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\to H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\)（\(i\ge1\)）与 \(K_{2i-1}(\mathcal O_F)\otimes\mathbb Z_\ell\to H^1(\mathcal O_F[1/\ell],\mathbb Z_\ell(i))\)（\(i\ge2\)；\(i=1\) 时右边还含 \(\ell\) 处的 \(S\) 单位，不是满射），并证明 \(H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\) 有限。他后来给出这些有限群的阶在 \(\ell\ge\max(4i+3,[F:\mathbb Q]+2)\) 上的乘积的双指数界。

Quillen–Lichtenbaum 与 Rost–Voevodsky。由 Rost–Voevodsky 的范数剩余同构定理，对奇素数 \(\ell\) 与 \(i\ge1\)，Soulé 的映射是同构：
\[
K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\cong H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1)),\qquad K_{2i-1}(\mathcal O_F)\otimes\mathbb Z_\ell\cong H^1(\mathcal O_F[1/\ell],\mathbb Z_\ell(i))\ (i\ge2).
\]
这原是 Quillen–Lichtenbaum 猜想。

注（Lichtenbaum 猜想）。对 \(m\ge2\)，Lichtenbaum 猜想断言
\[
\zeta_F^\ast(1-m)=\pm\frac{\#K_{2m-2}(\mathcal O_F)}{\#K_{2m-1}(\mathcal O_F)_{\mathrm{tors}}}\,R_m(F)
\]
差一个 \(2\) 的幂。对全实域与偶数 \(m\)，两边的 \(K\) 群都有限，奇部分由 Wiles 的主猜想与上面的同构推出；对交换域，它由 Dirichlet 动机的 Tamagawa 数猜想（Huber–Kings，Burns–Greither）推出，差一个 \(2\) 的幂。一般情形仍是猜想。

## 例子

\(\mathbb Z\) 的 \(K\) 群：\(K_1=\{\pm1\}\)，\(K_2=\mathbb Z/2\)，\(K_3=\mathbb Z/48\)，\(K_4=0\)，\(K_5=\mathbb Z\)，\(K_6=0\)，\(K_7=\mathbb Z/240\)；秩与 Borel 定理相符（\(r_1=1,r_2=0\)：\(K_5\) 的秩为 \(1\)，\(K_3,K_7\) 有限）。Lichtenbaum 公式在 \(F=\mathbb Q\) 上：\(m=2\) 时 \(\zeta(-1)=-\tfrac1{12}\)，\(\#K_2/\#K_3=\tfrac2{48}=\tfrac1{24}\)，比为 \(-2\)；\(m=4\) 时 \(\zeta(-3)=\tfrac1{120}\)，\(\#K_6/\#K_7=\tfrac1{240}\)，比为 \(2\)。两处都只差 \(2\) 的幂，这正是猜想允许的误差。

## 在本问题中的作用

经 Poitou–Tate 对偶，\(\text{Ш}^1_\ell(F,i)\) 的长度不超过 \(H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\) 的长度，而后者对奇数 \(\ell\) 就是 \(K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\)；所以 \(\text{Ш}\) 窗口界可以读成偶数次 \(K\) 群的界（[[sha-of-tate-twist]]）。有效有限性 (K) 是这种 \(H^2\) 在小素数 \(\ell\le[L:\mathbb Q]+1\) 处的显式界，正好在 Soulé 的定量界之外；代码从一个 Borel 型秩界 (BO)——\(\mathrm{GL}_n(\mathcal O_L)\) 整同调中本原部分的秩至多为 \(r_2\)——推出它（[[effective-finiteness-k]]）。Lichtenbaum 公式在交换域上把这些阶与 \(\zeta\) 值、调节子联系起来；要由它得到界，还需要调节子的下界，所以路线不用它。

## 出处

- Quillen 1973；Borel 1974（Ann. Sci. ENS 7，稳定实上同调与秩）；Borel 1977（调节子与 \(\zeta\) 值）；Garland 1971；Soulé 1979（Invent. Math. 55）；Soulé 2003（Doc. Math. 加藤和也五十寿辰专辑，761–788）；Voevodsky 2011，Rost；Weibel 2009（范数剩余定理）；Weibel 2013（The K-book，\(\mathbb Z\) 的 \(K\) 群）。
- Lichtenbaum 1973；Wiles 1990；Huber–Kings 2003；Burns–Greither 2003；Kolster 2004（综述）。
- paper-jaswal-zenodo §5.2（Soulé 的界与其范围；Huber–Kings 的公式要用于界还需要调节子的下界）；paper-rubinstein-zeta §III.9.3（\(K_{2i}\) 与 \(H^2\)，Kurihara 关于 Vandiver 与 \(K_{4s}(\mathbb Z)\) 的关系）。
