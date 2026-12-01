## 定义

设 \(\mathbb W\) 是局部域或数域 \(k\) 上的辛空间。\(\mathrm{Sp}(\mathbb W)\) 的一对子群 \((G,G')\) 称为**约化对偶对**（reductive dual pair），如果它们互为对方在 \(\mathrm{Sp}(\mathbb W)\) 中的中心化子，并且都在 \(\mathbb W\) 上完全可约地作用。不可约的对偶对分两型。第二型是 \((\mathrm{GL}(U),\mathrm{GL}(U'))\)，作用在 \(\mathbb W=(U\otimes U')\oplus(U\otimes U')^*\) 上。第一型来自带对合的可除代数 \(D\)、\(D\) 上的 \(\epsilon\) Hermite 空间 \(V\) 与 \(-\epsilon\) Hermite 空间 \(W\)：\(\mathbb W=V\otimes_DW\)，辛型是 \(D\) 到 \(k\) 的迹作用在两个型之积上（取适当的共轭），\(G=U(V)\)，\(G'=U(W)\)。\(D=k\) 给出 \((O(V),\mathrm{Sp}(W))\)；\(D=E\) 是二次扩张时给出**酉对偶对** \((U(V),U(W))\)，其中 \(V\) 是 Hermite 空间、\(W\) 是斜 Hermite 空间（[[hermitian-spaces]]），\(\mathbb W=\operatorname{Res}_{E/F}(V\otimes_EW)\) 的维数是 \(2\dim V\dim W\)。

同一个辛空间中的两对对偶对 \((G,G')\)、\((H,H')\) 若满足 \(H\subset G\)、\(G'\subset H'\)，称为一个 **seesaw**。例如 \(V=V_1\oplus V_2\) 时，\(\mathbb W=V\otimes W=(V_1\otimes W)\oplus(V_2\otimes W)\) 中有对偶对 \((U(V),U(W))\) 与 \((U(V_1)\times U(V_2),\,U(W)\times U(W))\)，并且 \(U(V_1)\times U(V_2)\subset U(V)\)，\(U(W)\) 对角地含于 \(U(W)\times U(W)\)（[[seesaw-duality]]）。

定理（在酉对偶对上分裂）。设 \(\eta\) 是 \(E/F\) 的二次特征，\(\chi_V,\chi_W\) 是 \(\mathbb A_E^\times/E^\times\) 的特征，满足 \(\chi_V|_{\mathbb A_F^\times}=\eta^{\dim V}\)、\(\chi_W|_{\mathbb A_F^\times}=\eta^{\dim W}\)。则亚辛覆盖在 \(U(V)\times U(W)\) 上有由 \((\chi_V,\chi_W)\) 决定的分裂，局部与整体都如此。

于是 Weil 表示 \(\omega_{\psi,\chi_V,\chi_W}\)（[[weil-representation]]）成为 \(U(V)(\mathbb A)\times U(W)(\mathbb A)\) 的真表示（[[lit-metaplectic-representation]]）。

### 紧对偶对

设 \(k=\mathbb R\)，\(V\) 是 \(n\) 维正定 Hermite 空间，\(W\) 是 \(m\) 维定号的斜 Hermite 空间（\(i\) 乘一个正定型）。则 \(U(V)\cong U(n)\)、\(U(W)\cong U(m)\) 都是紧的，二者落在 \(\mathrm{Sp}(2nm,\mathbb R)\) 的极大紧子群 \(U(nm)\) 中。Weil 表示的 Fock 模型是 \(n\times m\) 复矩阵变量的整函数，\(U(nm)\) 有限向量是多项式 \(\mathbb C[M_{n\times m}]\)，两个紧群通过左右乘法作用（再乘以行列式的半整数幂）。

定理（\((\mathrm{GL}_n,\mathrm{GL}_m)\) 对偶）。令 \(\mathrm{GL}_n\times\mathrm{GL}_m\) 按 \(((g,h)P)(z)=P(g^{\mathsf T}zh)\) 作用于 \(\mathbb C[M_{n\times m}]\)。则
\[
\mathbb C[M_{n\times m}]\cong\bigoplus_{\lambda}\pi^{(n)}_\lambda\otimes\pi^{(m)}_\lambda ,
\]
\(\lambda\) 遍历至多 \(\min(n,m)\) 行的分拆，\(\pi^{(n)}_\lambda\) 是最高权为 \(\lambda\) 的多项式表示（[[weyl-character-branching]]）；\(d\) 次部分是 \(|\lambda|=d\) 的那些项。

所以 Weil 表示限制到 \(U(n)\times U(m)\) 上是无重数的，并且给出两个紧群的不可约表示之间的一一对应：这是紧对偶对的 theta 对应（[[local-theta-correspondence]]）。

## 例子

维数核对。\(d\) 次多项式空间的维数是 \(\binom{nm+d-1}{d}\)。\(n=m=2\)、\(d=2\)：\(\binom52=10\)，右边 \(\lambda=(2)\) 给出 \(3\cdot3=9\)，\(\lambda=(1,1)\) 给出 \(1\cdot1=1\)。\(n=2\)、\(m=3\)、\(d=3\)：\(\binom83=56\)，右边是 \(\lambda=(3),(2,1)\) 的 \(4\cdot10+2\cdot8\)。\(n=m=3\)、\(d=3\)：\(\binom{11}3=165=10\cdot10+8\cdot8+1\cdot1\)。

最小的情形 \(n=m=1\)：\(\mathbb C[z]=\bigoplus_a\mathbb Cz^a\)，\(U(1)\times U(1)\) 在 \(z^a\) 上按 \((s,t)\mapsto(st)^a\)（再乘以固定的半整数幂）作用，对应把 \(U(1)\) 的特征 \(s^a\) 配给 \(t^a\)。

## 在本问题中的作用

theta 对应总是对一个对偶对说的；Rallis 内积公式与 Siegel–Weil 公式用到的倍化也是一个 seesaw（[[rallis-inner-product-formula]]、[[siegel-weil-formula]]）。主线的每一次提升都是一个酉对偶对的 theta 提升：提升链中的 \((U(Y_j),U(Y_{j+1}))\)，复合提升中的 \((U(X_j),U(X_{j+1}))\)，以及下降对中的 \((U(W_j),U(V_j))\)；Weil 表示作用在 \(\operatorname{Hom}(W,V)\) 上的数据上，并用两个 \(U(1)\) 的特征来扭，它们起上面分裂定理中特征对的作用（[[lift-chain]]、[[composite-lift]]、[[descent-pairs]]）。在每个无穷位，两个定空间之间的对偶对是紧对偶对，Fock 模型的变量是 \(n_j\times n_{j+1}\) 复矩阵（每个无穷位一份），定空间之间的提升用多项式向量。由 \((\mathrm{GL}_n,\mathrm{GL}_m)\) 对偶，两边的多项式类型由同一个 Young 图联系；主线中定空间之间的提升正是这样配权的：秩 \(n\) 与秩 \(n'\) 的权有相同的列，并且没有一列的高度严格介于 \(n\) 与 \(n'\) 之间（[[weights-and-parameters]]）。在分裂位处对偶对是第二型，Hecke 算子与 theta 提升的交换在那里计算（[[hecke-operators]]）。

## 出处

- Howe 1979（theta 级数与不变量理论）；Howe, Remarks on classical invariant theory, 1989（\((\mathrm{GL}_n,\mathrm{GL}_m)\) 对偶）；howe-1989（对偶对与阿基米德的 Howe 对偶）；Kashiwara–Vergne 1978（紧对偶对的对应与调和多项式）；Mœglin–Vignéras–Waldspurger 1987（\(p\) 进对偶对的分类）；Kudla 1984（seesaw）；Kudla 1994、Harris–Kudla–Sweet 1996（亚辛覆盖在酉对偶对上的分裂与分裂特征）；Goodman–Wallach 2009。
- 数值：维数恒等式对上面几组 \((n,m,d)\) 逐项核对。
- Lean（提交 `72fead10`）：`Lib/Weil/DualPair/Defs.lean`（`New.pairWeil`：一对 Hermite 空间的 Weil 表示）；`Lib/Weil/CompactLift/ThetaKernelDefs.lean`（`New.IsLiftWeight`：提升权的条件）；`Lib/Weil/CompactLift/DefiniteThetaLift.lean`（`New.IsHCParam.paramsCorrespond_iff`：权有相同的列时参数对应）。
- Liu，*The Rhythm of Primes*，§15.2，第 81 页；§16.1，第 90 页；附录 B.12，第 468 页。
