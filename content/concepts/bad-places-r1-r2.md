## 陈述

构造弱局部–整体陈述 (LG) 的最后一步，是把只在球表示的位处成立的相容 \((\mathrm{Core}_{\mathrm{all}})\)（定义见 [[lg-construction-architecture]]）推广到弱相容所要求的那些坏位。代码用两条陈述完成这一步，这里称为坏位处的 (R1) 与 (R2)；它们不是 \((\mathrm{LLC}^{-})\) 的律 (R1)–(R8)，也不是接口陈述 R1–R6。

两个局部概念。\(\mathrm{GL}_n(F)\) 的不可约表示 \(x\) 称为**素环面型**的，如果它的尖支集由特征组成，且两两不相连；这时 \(x\) 就是由这些特征诱导的不可约主序列（[[zelevinsky-segments]]）。\(x\) 称为**深度零**的，如果它在主同余子群 \(K(1)\) 下有非零不动向量。

坏位处的 (R1)。设 \(\pi\) 属于作用域 all，\(r\) 弱附于 \(\pi\)，\(w\) 是有限位，\(\sigma\) 是 \(\pi\) 在 \(w\) 处的局部分量，\(\sigma'=\sigma\otimes|\det|^{(1-n)/2}\) 是素环面型的。则对每个部分互反映射 \(\mathrm{rc}\)（[[partial-llc]]）：若 \(w\nmid\ell\)，\(\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\) 的 \(N=0\) 且等于 \(\mathrm{rc}(\sigma')\)；若 \(w\mid\ell\)，\(r|_{G_{E_w}}\) 是 de Rham 的（跳跃由无穷小特征给出）与潜半稳定的，\(D_{\mathrm{pst}}\) 的 Weil–Deligne 表示的 \(N=0\)，在每个 Weil 群元素上与 \(\mathrm{rc}(\sigma')\) 有相同的特征多项式。

坏位处的 (R2)。设定相同，但要求 \(\sigma\) 是深度零的，并且 \(\sigma'\) 是素环面型的，或者 \(E_w\cong\mathbb Q_g\)（某个素数 \(g\)）且 \(\sigma'\) 的尖支集中维数至少 \(2\) 的成员两两**分离**，即没有两个互为不分歧特征的扭。则对每个使 \(\mathrm{rc}(\sigma')\) 的 \(N=0\) 的部分互反映射：若 \(w\nmid\ell\)，\(\mathrm{WD}(r|_{G_{E_w}})\) 的 \(N=0\)，在惯性群的每个元素上与 \(\mathrm{rc}(\sigma')\) 有相同的特征多项式；若 \(w\mid\ell\)，\(r|_{G_{E_w}}\) 是 de Rham 与潜半稳定的，\(D_{\mathrm{pst}}\) 的表示 \(N=0\)，惯性特征多项式相同。

定理（代码中的三条）。\((\mathrm{Core}_{\mathrm{all}})\) 推出坏位处的 (R1)；(R1) 推出 (R2)；\((\mathrm{Core}_{\mathrm{all}})\)、(R1) 与 (R2) 合起来推出 \((\mathrm{LG}_0)\)，从而推出 (LG)。这三条都是代码中的定理，我们只读到陈述。

## 证明

最后一条在数学上的道理如下，我们没有把它与代码中的证明逐步对照。(LG) 的非平凡比较只在 \(\mathrm{rc}(\sigma')\) 的 \(N=0\) 且交换或驯时触发。交换时，\(\sigma'\) 的尖支集由特征组成（[[partial-llc]] 命题 3）；尖自守表示的局部分量是一般的，而一般表示的片段两两不相连（[[local-langlands-gln]]）；\(N=0\) 又迫使片段长为 \(1\)，所以 \(\sigma'\) 是素环面型的，(R1) 给出 (ii) 要的全部相容。驯时（\(E_w\cong\mathbb Q_p\)），尖支集由深度零尖表示的扭组成，扭的特征必须是驯的（否则参数不驯），所以 \(\sigma\) 是深度零的；“无平方”条件给出尖支集成员的分离，(R2) 给出 (iii) 要的惯性特征多项式与 \(N=0\)。球表示的位由 \((\mathrm{Core}_{\mathrm{all}})\) 处理。

(R1) 与 (R2) 本身的证明在代码中用到尖支集的驯基变换、由驯性与无平方条件推出的尖支集分离、一条拼接引理与 CM 域上的二次基变换；经典的思路是先作一个可解扩张使局部分量变成球表示，在扩张上用 \((\mathrm{Core}_{\mathrm{all}})\)，再下降。这些证明没有读。(R2) 的推导还用到部分局部 Langlands 陈述的存在性。

## 例子

\(\mathrm{GL}_2\) 的三种局部分量。主序列 \(\chi_1\times\chi_2\)（\(\chi_1\chi_2^{-1}\ne\nu^{\pm1}\)，\(\chi_i\) 可以分歧）是素环面型的，(R1) 给出 \(\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\) 是两个特征之和、\(N=0\)。Steinberg 表示的尖支集 \(\{\nu^{-1/2},\nu^{1/2}\}\) 是相连的，不是素环面型的，参数的 \(N\ne0\)，(R1)、(R2) 都不涉及它，(LG) 在那里只断言维数。\(E_w\cong\mathbb Q_p\) 上的深度零尖表示是深度零的，尖支集只有它自己，分离条件自动成立，(R2) 给出惯性特征多项式与 \(N=0\)。

## 在本问题中的作用

这是 (LG) 证明的最后一步，也是 (LG) 在坏位处的全部内容的来源：(LG) 在分歧位处断言的东西，恰是这两条陈述覆盖的范围。它是承重点 (E) 中只读到陈述的阶段之一（[[load-bearing-e-galois-bc]]）。

## 出处

- 一般表示与片段：Zelevinsky 1980；尖自守表示局部分量的一般性：Shalika 1974。二次基变换与强基变换：Arthur–Clozel 1989。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Statements/EllipticCurveLevels/IsQg.lean`（`GlobalTheory.DeRhamOfPlainTorus.R1`、`R2`、`Top`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/SphericalGaloisCompatibility/PAdicSplitting/LocalGlobalCompatAtIwahoriFixedPlaces.lean`（`LocalGlobalCompatAtIwahoriFixedPlaces`、`Apart`：路线所用的 (R2)）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/CyclicStrongAtCusp.lean`（`PlainTor`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/SphericalGaloisCompatibility/GaloisCompatUnlinkedSupportOfSpherical.lean`（`galoisCompat_unlinkedSupport_of_spherical`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/SphericalGaloisCompatibility/PAdicSplitting/LocalGlobalCompatAtIwahoriFixedOfUnlinked.lean`（`localGlobalCompatAtIwahoriFixed_of_unlinked`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/InertCharpoly/GaloisLocalGlobalOfLocalGlobalCompatibility.lean`（`galoisLocalGlobal_of_localGlobalCompatibility`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean`（`rest`）。
