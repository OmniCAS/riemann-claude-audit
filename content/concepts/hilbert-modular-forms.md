## 内容

### 新形式

设 \(k\ge2\)，\(N\ge1\)。\(S_k(\Gamma_1(N))\) 分解为新部分与旧部分，旧部分来自较低水平经 \(f(z)\mapsto f(dz)\) 的像。**新形式**是新部分中对一切 Hecke 算子都是本征形式、并且 \(a_1=1\) 的形式（Atkin–Lehner，Li）。新形式由几乎所有素数处的 \(a_p\) 决定（强重数一）。每个新形式 \(f\) 给出 \(\mathrm{GL}_2(\mathbb A_{\mathbb Q})\) 的尖表示 \(\pi_f\)：\(\pi_{f,\infty}\) 是权 \(k\) 的离散序列，\(p\nmid N\) 时 \(\pi_{f,p}\) 非分歧，Hecke 多项式为 \(X^2-a_pX+\chi(p)p^{k-1}\)，\(\pi_f\) 的导子是 \(N\)（[[modular-forms]]、[[hecke-operators]]）。Galois 表示（Eichler–Shimura，Deligne）：存在 \(\rho_f\colon G_{\mathbb Q}\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\)，在 \(N\ell\) 之外不分歧，\(\rho_f(\operatorname{Frob}_p)\) 的特征多项式是 Hecke 多项式；并且 \(|a_p|\le2p^{(k-1)/2}\)（[[galois-reps-automorphic]]）。

### Hilbert 模形式

设 \(F\) 是 \(d\) 次全实域，各 \(k_v\ge2\) 且奇偶性相同。权为 \((k_v)\) 的 Hilbert 模形式对应于 \(\mathrm{GL}_2(\mathbb A_F)\) 的尖表示 \(\pi\)，它在每个实位处是权 \(k_v\) 的离散序列；奇偶性相同保证 \(\pi\) 扭上一个特征之后是正则代数的（[[regular-algebraic-representations]]）。它们有 Galois 表示 \(\rho_\pi\colon G_F\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\)，在 \(\ell\) 与 \(\pi\) 的导子之外不分歧，与 \(\pi\) 局部–整体相容（Carayol，Taylor，Blasius–Rogawski；ordinary 情形 Wiles）。

### 四元数代数与 Jacquet–Langlands 对应

数域 \(F\) 上的四元数代数 \(B\) 在有限个位处分歧，分歧位的个数是偶数，并且分歧位的集合决定 \(B\)；复位永远不分歧；反过来，每个由偶数个实位或有限位组成的集合都恰是某个 \(B\) 的分歧集（Hasse–Brauer–Noether）。特别地，偶数次全实域上存在只在全部实位处分歧的**完全定号**四元数代数。

定理（Jacquet–Langlands）。\(B^\times(\mathbb A_F)\) 的维数大于 \(1\) 的自守表示 \(\pi'\)，与 \(\mathrm{GL}_2(\mathbb A_F)\) 的、在 \(B\) 的每个分歧位处为离散序列的尖表示 \(\pi\) 一一对应；在 \(B\) 不分歧的位处 \(\pi'_v\cong\pi_v\)，在分歧位处由局部 Jacquet–Langlands 对应相联系。对完全定号的 \(B\)，\(B^\times\) 上的自守形式是有限集合 \(B^\times\backslash\widehat B^\times/U\) 上（带权）的函数，这给出 Hilbert 模形式的一个有限的组合模型。

## 例子

水平 \(11\)、权 \(2\) 的新形式 \(f=q\prod_{n\ge1}(1-q^n)^2(1-q^{11n})^2\)：\(a_2=-2\)，\(a_3=-1\)，\(a_5=1\)，对应椭圆曲线 \(y^2+y=x^3-x^2-10x-20\)；\(|a_2|=2\le2\sqrt2\)。

四元数代数。Hamilton 四元数 \((-1,-1)_{\mathbb Q}\) 在 \(\{2,\infty\}\) 处分歧。\(\mathbb Q\) 只有一个实位，所以不存在只在 \(\infty\) 处分歧的四元数代数，这说明“偶数次”的条件不能去掉。在 \(F=\mathbb Q(\sqrt5)\) 上，\(2\) 惰性，\(F_2/\mathbb Q_2\) 是二次非分歧扩张，Hilbert 符号 \((-1,-1)_{F_2}=(-1,-1)_{\mathbb Q_2}^2=1\)；所以 \((-1,-1)_F\) 只在两个实位处分歧，是完全定号、在一切有限位不分歧的四元数代数。

## 在本问题中的作用

这些对象出现在扩展假设表 \(H'\) 中（[[lg-to-counting-chain]]）：新形式与 \(\mathrm{GL}_2(\mathbb A_{\mathbb Q})\) 尖表示的对应（代码给出无穷小特征 \(\{\tfrac12+j,\tfrac32-k+j\}\) 的扭）、全实域上 \(\mathrm{GL}_2\) 正则代数极化尖表示的 Galois 表示（代码由 (LG) 与二次基变换推出，而不是作为文献输入接受，见 [[base-change-unitary-gl]]）、偶数次全实域上定号四元数代数的存在，以及全实域上的强重数一、可容许性与尖形式的半单性。新形式还出现在加部的计数中：情形 \(\mathrm{I}\) 的可容许表示的第二类是 \(1\oplus W\)，其中 \(W\otimes\chi_{\mathrm{cyc}}^{-i}\) 附于权 \(2i+1\) 的新形式，Kato 消失陈述 (Ka) 就是关于这类 \(W\) 的（[[one-character-congruence-oc]]）。Jacquet–Langlands 对应作为代码较早的假设束中的一项出现；定号四元数代数在最终路线上的具体用处没有追踪。

## 出处

- Atkin–Lehner 1970；Li 1975；Miyake 1989（模形式，新形式与强重数一）；Deligne 1971, 1974；Diamond–Shurman 2005（水平 \(11\) 的例子）。
- Carayol 1986；Taylor 1989；Blasius–Rogawski 1993；Wiles 1988（Hilbert 模形式的 Galois 表示）。
- Vignéras 1980；Voight 2021（四元数代数）；Jacquet–Langlands 1970（Lecture Notes in Math. 114）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/GelfandKazhdanReal.lean`（`NewformRep`、`StrongMultOneReal`、`AdmissibleReal`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PublishedTheorems/CuspSemisimpleReal.lean`（`DefQuatExists`、`CuspSemisimpleReal`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/RankTwoPatching/GaloisRepExistsTotallyRealGL2.lean`（`GaloisRepExistsTotallyRealGL2`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/HypothesesV.lean`（较早的假设束 `HypothesesV`，含 `JacquetLanglands`）。
