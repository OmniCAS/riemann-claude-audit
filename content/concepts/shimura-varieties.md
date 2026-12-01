## 内容

**Shimura 资料** \((G,X)\) 由 \(\mathbb Q\) 上的约化群 \(G\) 与同态 \(h\colon\operatorname{Res}_{\mathbb C/\mathbb R}\mathbb G_m\to G_{\mathbb R}\) 的一个 \(G(\mathbb R)\) 共轭类 \(X\) 组成，满足 Deligne 公理：\(h\) 在 Lie 代数上的伴随作用只有 Hodge 型 \((-1,1),(0,0),(1,-1)\)；\(\operatorname{Ad}h(i)\) 是伴随群的 Cartan 对合；伴随群在 \(\mathbb Q\) 上没有紧因子。这时 \(X\) 是有限个 Hermite 对称域的并。对开紧子群 \(K\subset G(\mathbb A_f)\)，
\[
\operatorname{Sh}_K(G,X)(\mathbb C)=G(\mathbb Q)\backslash\bigl(X\times G(\mathbb A_f)/K\bigr)
\]
是有限个算术商 \(\Gamma\backslash X^+\) 的并；它是拟射影簇（Baily–Borel），在反射域上有典范模型（Shimura、Deligne）。**Shimura 簇**指这一族簇，连同各水平 \(K\) 之间的 Hecke 对应。

### Siegel 模空间

对 \(G=\mathrm{GSp}_{2g}\)、\(X\) 为 Siegel 双半空间，\(\operatorname{Sh}_K\) 是带水平 \(n\) 结构的 \(g\) 维主极化阿贝尔簇的模空间 \(\mathcal A_{g,n}\)（[[abelian-varieties]]），维数 \(g(g+1)/2\)。Hodge 丛 \(\omega=\det e^*\Omega^1_{\mathcal A/\mathcal A_{g,n}}\) 在 Baily–Borel 紧化上丰沛，权 \(k\) 的 Siegel 模形式就是 \(\omega^{\otimes k}\) 的截面。

### 酉 Shimura 簇

设 \(E/F\) 是 \(f\) 次全实域上的 CM 扩张，\(V\) 是 \(n\) 维 Hermite \(E\) 空间，在 \(F\) 的实位 \(v\) 处签名为 \((p_v,q_v)\)。\(V\) 的酉相似群给出一个 Shimura 资料，\(X\cong\prod_v\mathcal D_{p_v,q_v}\)（[[unitary-groups-upq]]）；\(\operatorname{Sh}_K\) 的维数是 \(\sum_vp_vq_v\)，它是带 \(\mathcal O_E\) 作用、极化、水平结构与签名条件的阿贝尔簇的模空间。在 \(K\) 为超特殊的素数处，它有光滑的整模型（Kottwitz）。有两种情形要紧。若 \(V\) 在一个实位处签名为 \((p,q)\)、在其余实位处定号，且 \(F\neq\mathbb Q\)，则群在 \(\mathbb Q\) 上各向异性，\(\operatorname{Sh}_K\) 是射影的。若 \(V\) 在每个实位处都是同一个签名 \((p,q)\)，\(p,q\ge1\)，则 \(\operatorname{Sh}_K\) 的维数是 \(fpq\)；若再有 \(n\ge3\)，则 \(V\) 迷向，因为 \(h(x,x)\) 是 \(F\) 上 \(2n\ge6\) 维的二次型，在每个有限位处迷向，在每个实位处不定，由 Hasse–Minkowski 定理整体迷向；这时 \(\operatorname{Sh}_K\) 不紧。

### 环面紧化

非紧的 \(\operatorname{Sh}_K\) 有光滑射影的环面紧化 \(\operatorname{Sh}_K^\Sigma\)，每个容许的锥分解族 \(\Sigma\) 给出一个，边界是正规交叉除子（Ash–Mumford–Rapoport–Tai）；自守向量丛有典范的延拓（Mumford）。\(\mathcal A_{g,n}\) 在 \(\mathbb Z[1/n]\) 上有整的环面紧化（Faltings–Chai），PEL 型的簇在好素数处也有（Lan）。

## 例子

模曲线。对 \(G=\mathrm{GL}_2\)、\(K=\mathrm{GL}_2(\widehat{\mathbb Z})\)，\(\operatorname{Sh}_K(\mathbb C)=\mathrm{SL}_2(\mathbb Z)\backslash\mathbb H\)，即 Siegel 空间 \(g=1\) 的情形。\(\omega^{\otimes k}\) 的截面就是权 \(k\) 的模形式；\(\Delta\) 是 \(\omega^{\otimes12}\) 的截面，在 \(\mathrm{SL}_2(\mathbb Z)\backslash\mathbb H\) 上没有零点，在紧化的尖点处有单零点。

主线中的情形。构造定酉群特征形式的 Galois 表示时，主线取一个真包含 \(K_0=\mathbb Q(\sqrt{-d})\) 的 CM 域 \(E\)，用酉相似群在一个基实位 \(v_0\) 处签名为 \((1,n-1)\)、在其余实位处定号的 Shimura 资料。由上面的公式，它的 Shimura 簇维数是 \(1\cdot(n-1)=n-1\)；\(E^+\neq\mathbb Q\)，并且群在其余实位处定号，所以它在 \(\mathbb Q\) 上各向异性，簇是射影的。\(n=2\) 时它是一条紧的 Shimura 曲线。

## 在本问题中的作用

主线只用一种酉 Shimura 簇，即上面例子中签名 \((1,n-1)\) 的情形，作为定酉群特征形式的 Galois 表示的几何来源（[[shimura-in-lib]]、[[galois-reps-definite-unitary]]）。它不表示模函子，也不用典范模型与环面紧化：底是 PEL 阿贝尔簇的 theta-null 点的闭包，在 \(\mathcal O_E\) 的一个局部化上光滑射影，上面是阿贝尔概形族与水平覆盖构成的 Kuga–Sato 型整模型，在好的分裂位处有同余关系（[[kuga-sato-varieties]]、[[congruence-relation]]）。定号酉群上的特征系统经一个只在实位处不同的内形式转移到这个簇的上同调中，用的是两个简单迹公式的比较，不经 \(\mathrm{GL}_n\)（[[simple-trace-formula]]）。主线的其他部分（定理 B 中的 \(\mathrm U(p,q)\)）只把对称域与自守形式当作分析的对象，不用 Shimura 簇（[[unitary-groups-upq]]）。

## 出处

- Deligne 1971、1979（Shimura 资料与典范模型）；Landherr 1936、Serre 1973（数域上的 Hermite 型与二次型，Hasse–Minkowski 定理）；Milne 2005（Shimura 簇导引）；Baily–Borel 1966；Kottwitz 1992（PEL 型的簇及其整模型）；Harris–Taylor 2001（酉 Shimura 簇）；Ash–Mumford–Rapoport–Tai 1975；Mumford 1977（自守丛的延拓）；Faltings–Chai 1990；Lan 2013。
- Lean（提交 `72fead10`）：`Lib/Shimura/IntegralModel/TowerExistence.lean`（`New.Variety.exists_model`：签名 \((1,n-1)\) 的 Kuga–Sato 型整模型，带水平覆盖与同余关系）；`Lib/Shimura/Eigenspace.lean`（`New.Variety.Model.exists_galois_rep`：由 Hecke 特征系统切出的 Galois 表示）；`Lib/Shimura/CongruenceRelation/EichlerShimura.lean`（`New.Variety.ellAdicCohom.congruence_relation`）；`Lib/Shimura/Transfer/WeightOccurs.lean`（在实位处不同的酉内形式之间特征系统的转移）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 及其出处说明，第 480 页。
