## 定义

设 \(F\) 是非阿基米德局部域，整数环 \(\mathcal O_F\)，素元 \(\varpi\)，剩余域的阶 \(q\)；\(G=\mathrm{GL}_n(F)\)，\(K=\mathrm{GL}_n(\mathcal O_F)\)（[[local-fields]]）。

\(G\) 在复向量空间 \(V\) 上的表示 \(\pi\) 称为**光滑的**，如果每个向量的稳定子群是开子群；称为**容许的**，如果对每个开紧子群 \(K'\)，\(V^{K'}\) 是有限维的。不可约光滑表示都是容许的（Jacquet，Bernstein）。

抛物诱导。设 \(P=MU\) 是标准抛物子群，Levi 子群 \(M=\mathrm{GL}_{n_1}\times\dots\times\mathrm{GL}_{n_r}\)，\(\delta_P\) 是模特征。对 \(M\) 的光滑表示 \(\sigma\)，**正规化诱导** \(i_P^G\sigma\) 是满足 \(f(mug)=\delta_P(m)^{1/2}\sigma(m)f(g)\) 的光滑函数 \(f\colon G\to V_\sigma\) 构成的空间，\(G\) 以右平移作用；\(\sigma=\sigma_1\otimes\dots\otimes\sigma_r\) 时记作 \(\sigma_1\times\dots\times\sigma_r\)。**Jacquet 模** \(r_P\pi\) 是 \(U\) 的余不变量 \(V/\langle\pi(u)v-v\rangle\) 再扭以 \(\delta_P^{-1/2}\)。两者都是正合函子，保持容许性与有限长度，并有 Frobenius 互反 \(\operatorname{Hom}_G(\pi,i_P^G\sigma)=\operatorname{Hom}_M(r_P\pi,\sigma)\)。

尖表示与尖支集。不可约 \(\pi\) 称为**尖的**，如果对一切真抛物子群 \(r_P\pi=0\)；等价地，它的矩阵系数模中心紧支。定理（Bernstein–Zelevinsky）：每个不可约 \(\pi\) 是某个 \(\rho_1\times\dots\times\rho_r\)（\(\rho_i\) 尖）的子表示，多重集 \(\{\rho_1,\dots,\rho_r\}\) 由 \(\pi\) 唯一决定，称为 \(\pi\) 的**尖支集**。

几何引理（Bernstein–Zelevinsky）。对标准抛物子群 \(P=MU\)、\(Q=LV\)，函子 \(r_Q\circ i_P^G\) 有一个以双陪集 \(W_L\backslash W/W_M\) 为指标的滤链，逐次商是 \(i^L_{L\cap wPw^{-1}}\circ w\circ r^M_{M\cap w^{-1}Qw}\)。推论：对尖表示 \(\rho_i\)，\(\rho_1\times\dots\times\rho_r\) 的 Jacquet 模的半单化是各种重排 \(\rho_{w(1)}\otimes\dots\otimes\rho_{w(r)}\) 之和（只取块大小相符的重排）。

非分歧表示与 Satake 同构。不可约 \(\pi\) 称为**非分歧的**，如果 \(\pi^K\ne0\)。这当且仅当 \(\pi\) 是某个非分歧主序列 \(\chi_1\times\dots\times\chi_n\)（\(\chi_i\) 是 \(F^\times\) 的非分歧特征）的唯一非分歧子商；这时 \(\dim\pi^K=1\)，\(\pi\) 由多重集 \(\{\chi_1(\varpi),\dots,\chi_n(\varpi)\}\)（**Satake 参数**）决定。Satake 同构给出球 Hecke 代数 \(\mathcal H(G,K)\cong\mathbb C[X_1^{\pm1},\dots,X_n^{\pm1}]^{S_n}\)，它在 \(\pi^K\) 上的特征就是在 Satake 参数处取值。

## 例子

\(\mathrm{GL}_2\)，\(\nu=|\cdot|\)。\(\chi_1\times\chi_2\) 不可约当且仅当 \(\chi_1\chi_2^{-1}\ne\nu^{\pm1}\)。\(\nu^{-1/2}\times\nu^{1/2}\) 含常值函数，所以平凡表示是它的子表示，商是 Steinberg 表示 \(\mathrm{St}\)；\(\nu^{1/2}\times\nu^{-1/2}\) 反过来以 \(\mathrm{St}\) 为子、平凡表示为商。由几何引理，\(r_B(\chi_1\times\chi_2)\) 的半单化是 \(\chi_1\otimes\chi_2+\chi_2\otimes\chi_1\)；平凡表示的 Jacquet 模是 \(\nu^{-1/2}\otimes\nu^{1/2}\)，\(\mathrm{St}\) 的是 \(\nu^{1/2}\otimes\nu^{-1/2}\)。平凡表示的 Satake 参数是 \(\{q^{1/2},q^{-1/2}\}\)，St 不是非分歧的。水平 \(1\)、权 \(12\) 的 \(\Delta\) 在 \(p=2\) 处的局部分量非分歧，Satake 参数 \(\alpha,\beta\) 满足 \(\alpha+\beta=\tau(2)/2^{11/2}=-24/2^{11/2}\approx-0.530\)，\(\alpha\beta=1\)。

## 在本问题中的作用

主线只在分裂位 \(w\) 上用到这里的一小部分，那里 \(\mathrm U(V)(E^+_w)\cong\mathrm{GL}_n(E_w)\)。它用球向量上的 Hecke 算子 \(T_{w,j}\)（\(\mathrm{diag}(\varpi1_j,1_{n-j})\) 的双陪集）与 Hecke 多项式 \(H_w(X)=\sum_{j\le n}(-X)^jq^{\binom j2}T_{w,j}\)；在特征向量上，它的根由 Satake 参数决定（差一个规范化）。非分歧 theta 对应写成两个 Hecke 多项式之间的恒等式，用于下降对与一阶的范数形变（[[descent-pairs]]、[[first-order-norm]]）。在 pro-\(p\) Iwahori 级上，主线用 \(U\) 算子的特征向量代替 Jacquet 模，Casselman 关于指数与球向量的结果只在这种形式下证明。对带不变内积的表示，球向量的 Hecke 多项式的根成链 \(c,cq,\dots,cq^{k-1}\)；这是 Tadić 对酉对偶的分类与几何引理的推论，主线用超平面计数直接证明，用于辅助位上的联系（[[ties]]）。尖支集、几何引理与有限长度不以上面的一般形式出现。

## 出处

- Bernstein–Zelevinsky 1976（Russian Math. Surveys 31）；Bernstein–Zelevinsky 1977（Ann. Sci. ENS 10，几何引理与尖支集）；Cartier 1979（Corvallis，Satake 同构）；Casselman 1980（Compositio 40，非分歧主序列，Prop. 2.4、2.5、3.6）；Tadić 1986；Bushnell–Henniart 2006（\(\mathrm{GL}_2\) 的例子）。
- Lean（提交 `72fead10`）：`Lib/LocalGL/SphericalChainLemma.lean`（`New.Patching.chain_lemma`、`New.Patching.isRoot_chain_of_norm`：Satake 根成链）；`Lib/LocalGL/Iwahori/SphericalExponents.lean`（`New.IsExponent.eq_zero_of_eq_zero_on_spherical`）；`Lib/LocalGL/Iwahori/HeckeDegrees.lean`（Iwahori 次数与 Satake 公式）；`Lib/Weil/Unramified/HeckeTransfer.lean`（非分歧 theta 对应的算子形式）。
- Liu，*The Rhythm of Primes*，附录 B.16，定理 B.28，第 472 页；§40.2，第 385 页。
