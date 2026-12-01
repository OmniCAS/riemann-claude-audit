## 陈述

Hermite 型的局部–整体理论由下面三条经典定理组成（[[hermitian-forms-local-global]]）。设 \(E/F\) 是数域或局部域的二次扩张，\(\bar{\ }\) 是非平凡的自同构，\(G,G'\in M_r(E)\) 是非退化的 Hermite 矩阵（\(\bar G^{\mathsf T}=G\)）。称 \(G\simeq G'\)，如果存在可逆的 \(P\) 使 \(G'=P^{\mathsf T}G\bar P\)。

**定理 1**（Hasse 原理）。设 \(E/F\) 是数域的二次扩张。若在 \(F\) 的每个位上 \(G\simeq G'\)，则在 \(E\) 上 \(G\simeq G'\)。

**定理 2**（局部分类）。设 \(K\) 是特征不是 \(2\) 的非阿基米德局部域，\(L/K\) 是二次域扩张，\(G,G'\) 的秩相同。则 \(G\simeq G'\) 当且仅当 \(\det G/\det G'\in N_{L/K}(L^\times)\)。在 \(\mathbb C/\mathbb R\) 上，Hermite 型由符号差分类。

**定理 3**（Landherr）。设 \(E/F\) 是数域的二次扩张，\(G,G'\) 的秩相同。若 \(\det G'/\det G=z\bar z\)（\(z\in E^\times\)），并且在 \(F\) 的每个在 \(E\) 中变成复位的实位处两者的符号差相同，则 \(G\simeq G'\)。

定理 3 由前两条推出：判别式之比是整体范数，所以在每个有限位是局部范数，由定理 2 局部等价（在 \(E\) 中分裂的位处一切同秩的型都等价）；在实位处由符号差等价；再由定理 1 得到整体等价。

### 主线所用的形式

主线只用 Landherr 定理的一个特殊情形，并给出自己的证明。\(E\) 是含 \(5040\) 次本原单位根的 CM 域，于是 \(E/E^+\) 在一切有限位不分歧；所比较的空间在每个有限位都有正交规范标架，即在有限 adele 上与单位矩阵等价。这时一个空间由它在各无穷位处的符号差决定：符号差相同的两个空间相差一个有理的基变换。证明不经过定理 1，而用 Hasse 范数定理与 adele 的强逼近：先证明在 adele 上表示 \(1\) 的 Hermite 矩阵在 \(E\) 上也表示 \(1\)，再对列数归纳。同一处还证明了定号酉群中素数阶循环 Galois 群的余循环的 Hasse 原理：在有限 adele 上分裂的余循环在有理点上分裂，证明用 \(\mathrm{GL}_n\) 的 Hilbert 90 与 Landherr 定理。

## 例子

取 \(E=\mathbb Q(i)\)，\(F=\mathbb Q\)。

秩 \(1\)：\(\langle1\rangle\) 与 \(\langle3\rangle\) 不等价。一般地 \(\det(P^{\mathsf T}G\bar P)=N(\det P)\det G\)，所以判别式之比是范数是等价的必要条件（定理 3 给出的是充分性）。若 \(\langle3\rangle\simeq\langle1\rangle\)，就有 \(3=z\bar z\)，\(z\in\mathbb Q(i)\)，即 \(3\) 是两个有理数的平方和，这不可能；局部上也看得出：\(3\) 在 \(\mathbb Q_3(i)/\mathbb Q_3\)（不分歧）中赋值为奇数，不是范数，所以定理 2 在 \(p=3\) 处给出不等价。

秩 \(2\)：\(\langle1,1\rangle\simeq\langle3,3\rangle\)。判别式之比 \(9=3\cdot\bar3\) 是范数，两者的符号差都是 \((2,0)\)，定理 3 给出等价。显式地，取
\[
P=\begin{pmatrix}1+i&-1\\1&1-i\end{pmatrix},\qquad P^{\mathsf T}\bar P=\begin{pmatrix}3&0\\0&3\end{pmatrix},
\]
因为两列 \((1+i,1)\) 与 \((-1,1-i)\) 的 Hermite 长度都是 \(2+1=3\)，内积是 \((1+i)\cdot(-1)+1\cdot(1+i)=0\)。

## 在本问题中的作用

主线的 Hermite 空间都在 \(E\) 上，并且在每个有限位都是标准的，所以由各无穷位处的符号差决定。用到这一点的地方有四处。比较 \(\mathrm U(Y_0)\) 与 \(\mathrm U(W_j)\) 的简单迹公式时，要把这两个只在无穷位处符号不同的空间的有理点对应起来（[[equal-multiplicities]]、[[simple-trace-formula]]）。交换恒等式中去掉双曲平面时，要把空间写成双曲空间与标准空间之和（[[exchange-identity]]、[[matched-functions]]）。Weil 表示的 theta 泛函不依赖于从标准空间搬运它所用的群元，酉群的 Iwasawa 分解也用到它（[[lit-metaplectic-representation]]）。定号酉群之间素数阶循环基变换中余循环的 Hasse 原理用于构造 Galois 表示（[[base-change-unitary-gl]]）。

## 出处

- Landherr 1936（Hermite 型的分类）；Jacobowitz 1962（局部 Hermite 型）；Scharlau 1985（Hermite 型的局部–整体原理）；Kneser 1969（§5.5，Hasse 原理）。
- Lean（提交 `72fead10`）：`Lib/Adelic/Landherr.lean`（`New.Core.exists_form_eq_one`、`New.Core.exists_rat_frame_of_adelic`、`New.Space.landherr`、`New.Space.exists_x_eq_and_ratEmbed_conj_eq`：符号差相同的两个空间相差一个有理基变换与点的移动；`New.U.hasse_principle_coboundary`）。用处：`Lib/Adelic/TraceFormula/TraceComparison.lean`、`Lib/Adelic/Witt/IwasawaDecomposition.lean`、`Lib/Weil/Construction/CanonicalTheta.lean`、`Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean`、`New/Determinant/Exchange/RemovingPlanes.lean`、`New/Determinant/Exchange/StableSpacesStandardData.lean`。
- Liu，*The Rhythm of Primes*，附录 B.10，第 467 页（theta 泛函与 Landherr 定理）；附录 B.17，第 472 页。
