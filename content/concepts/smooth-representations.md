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

这条路线用到这里的三类事实。第一，秩 \(n\) 文献假设的局部组：不可约光滑表示的容许性与有限长度、几何引理及其滤链形式、酉表示之积的不可约性，都以代码中的定理形式出现（[[lg-to-counting-chain]]、[[lit-bernstein-zelevinsky-finiteness]]、[[lit-geometric-lemma]]、[[lit-unitary-products-irreducible]]），酉群假设束 \(P\) 中也有同样的项（[[unitary-group-hypotheses]]）。第二，尖支集是部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 各条规律的出发点：哪些表示算“好”，按尖支集判断（[[partial-llc]]）。第三，Satake 参数是整体比较的语言：(LG) 在非分歧位处要求 Frobenius 特征值等于规范化的 Satake 参数（[[weak-local-global-lg]]），(BC) 在惰性位处比较 Satake 参数的基变换，Jacquet–Shalika 刚性比较几乎所有位处的 Satake 参数（[[isobaric-base-change-bc]]），Hecke 算子的特征值也由它们给出（[[hecke-operators]]）。分类本身见 [[zelevinsky-segments]]。

## 出处

- Bernstein–Zelevinsky 1976（Russian Math. Surveys 31）；Bernstein–Zelevinsky 1977（Ann. Sci. ENS 10，几何引理与尖支集）；Cartier 1979（Corvallis，Satake 同构）；Bushnell–Henniart 2006（\(\mathrm{GL}_2\) 的例子）。
- paper-rubinstein-zeta §III.9.4（局部组十八项中读取十一项）。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/HasFiniteLengthOfIsIrreducible.lean`（`BernsteinZelevinskyFiniteness`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`（`GeometricLemma`）；`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/BernsteinUnitaryProductIrreducible.lean`（`BernsteinUnitaryProductIrreducible`）。
