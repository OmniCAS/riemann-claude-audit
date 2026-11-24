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

路线中的维数。对 \(1\le j\le m\)，seesaw 空间 \(W_j\) 在每个实位处的签名都是 \((k+j-1,\,m-j)\)，所以它的 Shimura 簇维数是 \(f(k+j-1)(m-j)\)，\(j<m\) 时不紧。对最小的秩向量 \(k=6\)、\(m=2\)，第 \(1\) 层维数是 \(6f\)；在路线的尺度 \(k\approx x^{9/2}\)、\(m\approx x^{1/2}\)、\(f=2n\approx2x^{2+8\varepsilon}\) 下，第 \(1\) 层的维数约为 \(x^7\)。

## 在本问题中的作用

阿基米德侧的形式格，即中间的格 \(M_j\) 与链的目标格，是深水平酉 Shimura 簇上整自守形式的格，用 Petersson 度量成为 Hermitian 格。它们的斜率经由整模型上的算术相交理论来界（[[arithmetic-hilbert-samuel]]、[[cusp-form-covolume-bound]]）：好的深覆盖上的有效 Hilbert–Samuel 不等式，以及按素数截断编号的整模型塔上的平均体积斜率。路线中的酉空间在每个实位处都不定，秩至少为 \(3\)，所以它们的 Shimura 簇不紧，环面紧化与半负性也在有名字的协体积输入之中；代码怎样构造整的环面模型没有追踪。链的 theta 核在这类簇的 CM 点处取值（[[cm-point-theta-kernels]]）。

## 出处

- Deligne 1971、1979（Shimura 资料与典范模型）；Landherr 1936、Serre 1973（数域上的 Hermite 型与二次型，Hasse–Minkowski 定理）；Milne 2005（Shimura 簇导引）；Baily–Borel 1966；Kottwitz 1992（PEL 型的簇及其整模型）；Harris–Taylor 2001（酉 Shimura 簇）；Ash–Mumford–Rapoport–Tai 1975；Mumford 1977（自守丛的延拓）；Faltings–Chai 1990；Lan 2013。
- paper-adriazola-route §4.6（按截断编号的整模型塔，好的深覆盖）；paper-jaswal-zenodo §4.6（深水平的整环面模型），§6（协体积的输入，其中有环面紧化与半负性）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/DataSpaces.lean`（`Spaces`，字段 `W_sigval` 与 `baseSpace_signature_eq`：每个嵌入处的签名）；`Formalism/LocalRingCardinality/Params.lean`（`sigW`、`sigY0`）；`Development/AbelianVarietyTheory/BlockTheory/CMModuli/HostConjugateIdeal.lean`（`Datum`，CM 型的所有嵌入共用一个签名 \((p,q)\)）。
