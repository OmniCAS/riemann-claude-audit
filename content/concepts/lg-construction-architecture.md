## 陈述

弱局部–整体陈述 (LG) 在代码中是一个定理（[[weak-local-global-lg]]）。它的证明由七个阶段组成，每个箭头都是代码中有名字的定理，每个出发点本身也是代码中的定理，没有剩下的假设：
\[
\begin{aligned}
&\text{(1)}\ (\mathrm{Geo})\Rightarrow(\mathrm{Init}),\qquad\text{(2)}\ (\mathrm{Lac})\Rightarrow(\mathrm{Cong}),\qquad\text{(3)}\ (\mathrm{Init})\wedge(\mathrm{Cong})\Rightarrow(\mathrm{Lim}),\\
&\text{(4)}\ (\mathrm{Lim})\wedge(\mathrm{Cl})\wedge(\theta)\wedge(\mathrm{Desc})\Rightarrow(\mathrm{Core}),\qquad\text{(5)}\ (\mathrm{Core})\Rightarrow(\mathrm{Core}_{\mathrm{all}}),\\
&\text{(6)}\ (\mathrm{Core}_{\mathrm{all}})\Rightarrow(\mathrm{R1})\Rightarrow(\mathrm{R2}),\qquad\text{(7)}\ (\mathrm{Core}_{\mathrm{all}})\wedge(\mathrm{R1})\wedge(\mathrm{R2})\Rightarrow(\mathrm{LG}_0)\Rightarrow(\mathrm{LG}).
\end{aligned}
\]
(Geo) 与 (Init) 见 [[geometric-statement-geo]]，(Lac)、(Cong)、(Lim)、(Cl) 见 [[limit-statement-lim]]，\((\theta)\) 是定号酉群之间 theta 提升的存在性（[[theta-lift-nonvanishing]]），(Desc) 见 [[isobaric-base-change-bc]]，坏位处的 (R1)、(R2) 见 [[bad-places-r1-r2]]；后两者不要与 \((\mathrm{LLC}^{-})\) 的律 1–律 8 混淆，它们也不是接口陈述 R1、R2。七个阶段依次是：(1) 几何陈述给出初始形式的 Galois 表示；(2) 缺项权同余给出同余陈述；(3) 两者合起来给出奇秩的极限陈述；(4) 加上闭性、theta 提升与下降，得到作用域 csd 中球表示位处的相容 (Core)；(5) 推广到一切作用域与一切位；(6) 由此得到坏位处的 (R1)，再由 (R1) 得到 (R2)；(7) 三者合成 \((\mathrm{LG}_0)\)，再减弱为 (LG)。这个结构已在代码中逐个箭头读过；各阶段的证明只读到陈述。

### 定号酉群上的自守形式

设 \(E\) 是 CM 域，\(U_a\) 是 \(E^+\) 上与标准定号 Hermite 形式相伴的酉群，在每个实位紧（[[definite-unitary-groups]]）。\(U_a\) 的自守表示是 \(U_a(E^+)\backslash U_a(\mathbb A_f)\) 上函数空间中的不可约子表示，在每个嵌入 \(\tau\) 处有最高权 \(\lambda_\tau\)（[[automorphic-forms-definite-unitary]]）。在 \(E/E^+\) 分裂的位 \(w\) 处 \(U_a(E^+_v)\cong\mathrm{GL}_a(E_w)\)，局部分量若是球表示，就有 Satake 参数 \(\beta_1,\dots,\beta_a\)（[[smooth-representations]]）；算术归一化是 \(q_w^{(a-1)/2}\beta_i\)，这些数应当是 Frobenius 特征值。

### 作用域与 (Core)

对 \(\pi\in A_0(E,a)\) 与 \(E^+\) 的 Hecke 特征 \(\chi\)，三个作用域是：**all**，即 \(\pi\) 正则代数且 \((\pi,\chi)\) 是极化对；**good**，再要求 \(E\) 含一个虚二次域，\([E^+:\mathbb Q]\) 是偶数，\(E\) 的每个不分裂的位与 \(\ell\) 互素、在 \(E^+\) 上不分歧，并且 \(\pi\) 在那里是球表示；**csd**，再要求 \(\chi=\eta^a\)，\(\eta\) 是 \(E/E^+\) 的二次特征。称 \(r\) **弱附于** \(\pi\)，如果 \(r\) 连续，并在几乎所有位上 Frobenius 特征多项式由 Satake 参数给出。**(Core)** 断言：对作用域 csd 中的每个 \(\pi\)，存在弱附于它的 \(r\)；并且对每个这样的 \(r\) 与每个使 \(\pi\) 为球表示的分裂位 \(w\)，\(w\nmid\ell\) 时 Frobenius 特征值由 Satake 参数给出，\(w\mid\ell\) 时 \(r\) 是 de Rham 的、晶体的，晶体 Frobenius 的特征多项式由 Satake 参数给出。**\((\mathrm{Core}_{\mathrm{all}})\)** 是把作用域换成 all、把分裂位换成一切位的同一陈述。

### 减法原理

设 \(n\) 是偶数，\(U\) 是 \(U_n\) 的权为 \(\lambda\) 的自守表示。**两个奇秩扩张**是：奇数 \(n+t\)；代数 Hecke 特征 \(\kappa\)；两族代数 Hecke 特征 \(\psi_k=(\psi_{k,i})_{1\le i\le t}\)（\(k=1,2\)），任意 \(i,j\) 有 \(\psi_{1,i}\ne\psi_{2,j}\)；以及 \(U_{n+t}\) 的自守表示 \(U_1,U_2\)，使在每个 \(\kappa,\psi_k\) 都不分歧、\(U\) 有 Satake 参数的分裂位 \(w\) 处，\(U_k\) 的算术 Satake 参数是 \(U\) 的算术 Satake 参数乘以 \(\kappa(w)^{-1}\)，再并上 \(\psi_{k,1}(w),\dots,\psi_{k,t}(w)\)；权也按相应的公式变化。

命题（减法原理）。设奇秩定号酉群的每个自守表示都有弱附于它的半单 Galois 表示，\(U\) 有两个奇秩扩张。则有半单表示 \(r\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\)，使在几乎所有分裂位 \(w\) 处，\(r(\operatorname{Frob}_w)\) 的特征多项式是 \(\prod_i\bigl(X-q_w^{(n-1)/2}\beta_i\bigr)\)。

## 证明

减法原理的证明。设 \(r_k\) 弱附于 \(U_k\)，\(\psi_{k,i}^{\mathrm{gal}}\)、\(\kappa^{\mathrm{gal}}\) 是代数 Hecke 特征所附的 \(\ell\) 进特征。记 \(P_w(X)=\prod_i\bigl(X-q_w^{(n-1)/2}\beta_i\kappa(w)^{-1}\bigr)\)。对几乎所有分裂位 \(w\)，
\[
\det\bigl(X-r_k(\operatorname{Frob}_w)\bigr)=P_w(X)\prod_{i=1}^{t}\bigl(X-\psi_{k,i}(w)\bigr).
\]
于是半单表示 \(r_1\oplus\bigoplus_i\psi_{2,i}^{\mathrm{gal}}\) 与 \(r_2\oplus\bigoplus_i\psi_{1,i}^{\mathrm{gal}}\) 在几乎所有分裂位上有相同的 Frobenius 特征多项式。\(E\) 中在 \(E^+\) 上分裂的位的 Dirichlet 密度是 \(1\)（惰性位的范数是平方），由 Chebotarev 定理与 Brauer–Nesbitt 定理，两者同构（[[l-adic-galois-representations]]）。不同的代数 Hecke 特征给出不同的 \(\ell\) 进特征，所以没有一个 \(\psi_{1,i}^{\mathrm{gal}}\) 等于某个 \(\psi_{2,j}^{\mathrm{gal}}\)；比较两边一维成分的重数，多重集 \(\{\psi_{1,i}^{\mathrm{gal}}\}\) 包含在 \(r_1\) 的成分中。于是 \(r_1\cong R\oplus\bigoplus_i\psi_{1,i}^{\mathrm{gal}}\)，\(R\) 半单、\(n\) 维，\(\det(X-R(\operatorname{Frob}_w))=P_w(X)\)。取 \(r=R\otimes\kappa^{\mathrm{gal}}\)。∎

同样的分解把局部性质从 \(r_1\) 传给它的直和项 \(R\)：晶体表示的直和项是晶体的，晶体 Frobenius 的特征多项式随之分解。代码中的“减法”陈述包括这些局部条件，我们只读了它的陈述。

### 机制

奇秩由 (Lim) 处理：(Geo) 在上同调中给出 Galois 表示，(Init) 从中切出 \(a\) 维的部分，(Lac) 与 (Cong) 说明每个特征系都是缺项权初始形式特征系的 \(\ell\) 进极限，(Lim) 取迹的极限，(Cl) 把晶体 Frobenius 带到极限。偶秩由减法原理处理，两个奇秩扩张由 theta 提升给出：代码取 \(t=2(d_0+n)+1\)，\(d_0\) 是 theta 提升存在的阈值，用两组不同的分裂特征把 \(U\) 提升到 \(U_{n+t}\)，所得的辅助特征互不相同。(Desc) 把 \(\mathrm{GL}_a\) 上作用域 csd 中的 \(\pi\) 下降到定号酉群，于是得到 (Core)。\((\mathrm{Core})\Rightarrow(\mathrm{Core}_{\mathrm{all}})\) 经过作用域 good，用到 Jacquet–Shalika 刚性、Gelfand–Kazhdan 定理与 CM 域上的强基变换。最后 (R1)、(R2) 补上非球的位。

域的变换。theta 提升与减法原理要求 \(E\) 的惰性位与 \(2\) 互素、范数大于 \(3\)，(Lim) 要求 \(\ell\) 在适当的位分裂；一般的 \(E\) 不满足这些条件。所以 (Core) 的推导先过渡到辅助的 CM 域：对给定的位，取 \(E\) 的二次 CM 扩张 \(K\)，使 \(K\) 的惰性位满足上述条件、并使需要的位在 \(K\) 中分裂；把 \(\pi\) 二次基变换到 \(K\)，只在 \(K\) 上运行 (Lim)、theta 提升与减法原理。对每个位都有无穷多个这样的 \(K\)，它们给出的表示在限制下彼此相容，一条拼接引理把它们下降为 \(E\) 上的表示。

与文献中构造这些表示的经典路线相比，这里没有 Igusa 簇，我们在所读的陈述中也没有找到稳定化的迹公式；所有自守输入都在全定号酉群上；内窥转移的位置由 theta 提升占据。用两个带互不相交辅助特征的奇秩扩张来处理偶秩，与经典中把 \(\pi\) 与若干特征作同构和、过渡到奇秩的手法相似。

## 例子

为什么要两个扩张。设一个群 \(G\) 的半单表示 \(r_1\) 的每个元素都满足 \(\det(X-r_1(g))=(X-1)Q_g(X)\)。这并不推出 \(r_1\) 含平凡表示：交错群 \(A_5\) 作为正二十面体的旋转群作用在 \(\mathbb C^3\) 上，每个旋转都有特征值 \(1\)（旋转轴），但这个三维表示不可约。所以只有一个扩张时，逐个元素地从特征多项式中“除掉”辅助特征，得不到一个表示。两个扩张把问题变成两个真正的表示 \(r_1\oplus\Psi_2\) 与 \(r_2\oplus\Psi_1\) 的比较，Brauer–Nesbitt 定理才能用上。

域的条件。\(E=\mathbb Q(\zeta_{12})\)，\(E^+=\mathbb Q(\sqrt3)\)。\(E\) 的判别式是 \(144\)，\(E^+\) 的判别式是 \(12\)，\(144=12^2\cdot N(\mathfrak d_{E/E^+})\) 给出 \(N(\mathfrak d_{E/E^+})=1\)：\(E/E^+\) 在一切有限位不分歧；\(E\) 含 \(\mathbb Q(i)\)，\([E^+:\mathbb Q]=2\) 是偶数。这样的域满足作用域 good 中关于域的条件，也满足 (BC) 的条件。但它不满足 theta 提升陈述的条件：\(E^+\) 在 \(2\) 上方的位（范数 \(2\)）与在 \(3\) 上方的位（范数 \(3\)）在 \(E\) 中都是惰性的，而那里要求每个惰性位与 \(2\) 互素、范数大于 \(3\)。上面讲的域的变换正是为此。

## 在本问题中的作用

这一页是 (LG) 的证明的总图：它说明这条路线用自己的方式得到 CM 域上的 Galois 表示，所有自守输入都放在全定号酉群上。哪些阶段有书面证明、哪些只读到陈述，在承重点 (E) 中汇总（[[load-bearing-e-galois-bc]]）。

## 出处

- paper-kramer-unpacking Ch. 8（两个扩张的恢复：Prop. 8.1；按奇偶的归约：Thm 8.2；它描述的是最终定理不使用的那个变体，作用域的条件也属于那个变体）。
- paper-jaswal-zenodo §5.3（(LG) 由几何陈述与 theta 提升两条定理合成）。
- Chenevier–Harris 2013；Harris–Taylor 2001（经典路线）。Jacquet–Shalika 1981；Arthur–Clozel 1989（强基变换）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean`（`coreAll_of`、`rest`、`galoisLocalGlobal_of_geometry_lift`、`galoisLocalGlobalStrong_of_geometry_lift`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CrystallineDescent/ToCoreK.lean`（`toCoreK`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CrystallineDescent/LimOddOfLimFinOdd.lean`（`toCore`、`rowCsd_of`）；`src/Development/AbelianVarietyTheory/Proofs/SatakeParameters/CoreAllOfCore.lean`（`coreAll_of_core`）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/CyclicStrongAtCusp.lean`（`Core`、`CoreAll`、`Ex`、`SphericalLevelCondition`、`Inputs`）；`src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/IsWeight.lean`（`InScope`、`Good`、`Weak`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/SplitLineSubtraction/RowDefOfOdd.lean`（`TwoUp`；同一文件中的 `Subtract`、`rowDef_of_odd` 与带“\(\ell\) 上方至少三个位”条件的 `Scope` 形状相同，但最终定理不使用它们）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/CoreAtQIffRowQ.lean`（`CoreAtQ`、`SubtractQ`、`subtractQ_of`：路线实际使用的减法原理）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/TwoUpOKOfSteps.lean`（`twoUpOK_of_steps`：\(t=2(d_0+n)+1\)）。
