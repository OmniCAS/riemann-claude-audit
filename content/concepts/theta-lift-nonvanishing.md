## 陈述

设 \(E\) 是 CM 域，\(E^+\) 是其最大全实子域，\(\eta\) 是 \(E/E^+\) 的二次特征。基本数据包括 \(\mathbb A_{E^+}/E^+\) 的标准加法特征 \(\psi\) 与实位处的嵌入，要求满足：\(E/E^+\) 在一切有限位不分歧；\(E\) 含某个 \(\sqrt{-D}\)（\(D\) 是正整数）；在 \(E^+\) 的每个于 \(E\) 中惰性的位 \(v\) 处，\(v\nmid2\)，\(Nv>3\)，\(\psi\) 在 \(v\) 处不分歧。设 \(X\) 是 \(E\) 上 Gram 矩阵为单位矩阵的 \(n\) 维 Hermite 空间（标准定号空间），\(W\) 是 Gram 矩阵为 \(\delta\cdot1_d\) 的 \(d\) 维斜 Hermite 空间（\(\delta\in E\)，\(\bar\delta=-\delta\)），\(\chi_X,\chi_W\) 是 \(E\) 的 Hecke 特征，在 \(\mathbb A_{E^+}^\times\) 上的限制分别是 \(\eta^n\) 与 \(\eta^d\)（Weil 表示的分裂特征，[[weil-representation]]），无穷型分别是 \(m_X,m_W\)。

定理（定号酉群之间 theta 提升的存在性，代码中的形式）。在上述条件下，对每个 \(n\ge1\) 与 \(X\)，存在 \(d_0\)，使对每个 \(d\ge d_0\)、上述的 \(W,\chi_X,\chi_W\)，以及 \(\mathrm U(X)\) 的每个自守表示 \(U\)，只要它在每个实位 \(v\) 处的最高权 \(\lambda_v\) 满足
\[
2\lambda_{v,k}\ge d+m_W(v)\qquad(1\le k\le n),
\]
就存在 \(\mathrm U(W)\) 的自守表示 \(U'\)，使得：

(i) 在每个实位 \(v\)，\(U'\) 的最高权 \(\lambda'\) 满足
\[
2\lambda'_k=2\lambda_{v,k}-d-m_W(v)+n+m_X(v)\quad(k\le n),\qquad2\lambda'_k=n+m_X(v)\quad(n<k\le d);
\]

(ii) 在 \(E^+\) 的每个于 \(E\) 中分裂的位 \(v\)（\(E_w\cong E^+_v\)），对 \(U\) 与 \(U'\) 在 \(w\) 处的任意局部分量 \(\tau,\tau'\)，有从 Schwartz 空间 \(\mathcal S(M_{n\times d}(E^+_v))\) 到 \(\tau\to\tau'\) 的共轭线性映射空间的非零线性映射 \(\beta\)，它把分裂对偶对 \((\mathrm{GL}_n,\mathrm{GL}_d)\) 的 Weil 表示（以 \(\chi_W^{-1},\chi_X\) 扭）的作用变成 \(\tau\) 与 \(\tau'\) 的作用。

这是一个非零性陈述：\(U'\) 实质上是 \(U\) 的整体 theta 提升，(i) 是实位处紧对偶对的对应，(ii) 说 \(\tau\) 与 \(\tau'\) 被分裂对偶对的 Weil 表示配对（[[local-theta-correspondence]]）。它不是 Howe 对偶：(ii) 不断言 \(\tau'\) 被 \(\tau\) 唯一决定，在惰性位处也不断言任何事。

### 在路线中的位置

这条定理在路线中只用一次：给减法原理造出两个奇秩扩张（[[lg-construction-architecture]]）。设 \(n\) 是偶数，代码取 \(t=2(d_0+n)+1\)，把 \(U\) 提升到 \(\mathrm U(n+t)\)，用一个关于特征对的引理选两组分裂特征 \((\chi_X,\chi_W)\)，并选 \(m_W\) 使权的条件成立；两次提升在分裂位处的 Satake 参数是 \(U\) 的参数加上一组辅助特征，两组辅助特征互不相同。它是构造 Galois 表示的那些定理的假设，并在代码中被证明，所以最终定理不依赖它作为假设。

非零性在路线中以三种形式出现，不要混淆：这一条，在 Galois 侧；格对的 theta 函数本身非零而单个导数可能为零，在可除性一侧（[[column-chain]]）；Poincaré 级数的非零性，来自其 Gram 矩阵的对角占优，在阿基米德侧（[[frame-theorem]]）。

### 经典对应

在稳定范围内，整体 theta 提升非零：这可以由 theta 塔的理论得到，也可以由 Rallis 内积公式与倍增法得到，[[theta-towers-stable-range]]、[[rallis-inner-product-formula]]。对两个都定号的空间，\(d\ge2n+2\) 时一切有限位都在稳定范围内，实位处的条件则是权的条件，即上面的不等式。代码中的 \(d_0\) 是存在性的，没有给出它与 \(2n+2\) 的关系。

### 追踪到哪里

我们核对了证明的第一层：它由两部分推出，一部分是一个工具包，另一部分是稳定子的紧性（经由高度函数的存在性）。工具包汇集了：Siegel–Weil 公式的完整形式（由各向异性情形、标准形式、标架共轭、有限水平与稳定子紧性得到）、Eisenstein 级数的延拓、由 Schwartz 函数的张量积经倍增的 Weil 表示得到倍增群上的 Siegel–Weil 截面（指数 \((d-n)/2\)）、倍增法、稳定子与商空间的紧性（Siegel 集、有限体积、幺模性）、theta 函数的基本性质、Schrödinger 模型中的多项式、展开、塔中 Weil 模型的存在、分裂模型、真空向量的不动性、局部 Weil 表示在 Schwartz 空间上的作用（有定义、唯一并且光滑），以及实位处 Lie 代数的提升。工具包的各分量与稳定子紧性之下的证明都没有追踪 {{status:unverified}}。

## 例子

权的公式。\(n=2\)，\(d=5\)，\(m_X=0\)，\(m_W=1\)，\(\lambda=(6,4)\)。条件 \(2\lambda_k\ge d+m_W=6\) 成立（\(12\ge6\)，\(8\ge6\)）。由 (i)，\(2\lambda'_1=12-6+2=8\)，\(2\lambda'_2=8-6+2=4\)，其余 \(2\lambda'_k=2\)，所以 \(\lambda'=(4,2,1,1,1)\)，是 \(\mathrm U(5)\) 的支配权。若把 \(d\) 换成 \(9\)，条件变成 \(2\lambda_k\ge10\)，\(\lambda=(6,4)\) 不再满足：对固定的 \(U\)，\(d\) 越大，需要的权越大，这就是代码要同时选 \(m_W\) 的原因。

秩的例子。若 \(n=2\)，\(d_0=10\)，则 \(t=2(10+2)+1=25\)，两个扩张都在 \(\mathrm U(27)\) 上，秩是奇数。

## 在本问题中的作用

在这条路线中，theta 提升占据了经典路线中内窥转移的位置：偶秩的 Galois 表示由奇秩经两次 theta 提升与减法得到。它与链的 theta 提升是两回事：链的各步是否是 Weil 表示的 theta 提升是条件 (W)，见 [[column-chain]]；这里的 theta 提升是代码中明确用 Weil 表示写出的。

## 出处

- 稳定范围的非零性：Rallis 1984；Li 1992。紧对偶对的对应：Kashiwara–Vergne 1978。Howe 对偶：Howe 1989；Waldspurger 1990；Gan–Takeda 2016。
- paper-jaswal-zenodo §5.3（theta 提升的陈述：对标准定号 \(\mathrm U(n)\) 的自守表示与阈值以上的每个 \(d\)，给出 \(\mathrm U(d)\) 的自守表示，权是 theta 提升的权，在每个分裂位局部分量由 Weil 表示的非零映射相联）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean`（`UpperTheory.TP.TLiftK`：陈述）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TLiftK.lean`（`UpperTheory.TP.K.tLiftK`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TPGHolds.lean`（第 39 行 `tools_holds_k`；第 58 行 `tLift_holds_k := tLift_of_tools_k tools_holds_k (hgtEx_of_k stab2Cpt_k)`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/GalTPDefs.lean`（`Tools_k`、`TLift_k`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TPGTop.lean`（`tLift_of_tools_k`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/Stab2CptK.lean`（`stab2Cpt_k`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/ThkBaseHgtInt.lean`（`hgtEx_of_k`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/SchurStep.lean`（`IsLift`、`IsLiftWt`、`LocPair`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/SplitStab.lean`（`GoodK`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/TwoUpOKOfSteps.lean`（`twoUpOK_of_steps`）。
