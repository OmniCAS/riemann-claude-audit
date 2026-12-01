## 定义

设 \(f=\sum_na_nq^n\) 是 \(\mathrm{SL}_2(\mathbb Z)\) 的权 \(k\) 模形式（[[modular-forms]]），\(p\) 是素数。**Hecke 算子**（Hecke operator）\(T_p\) 定义为
\[
T_pf=\sum_{n\ge0}\bigl(a_{np}+p^{k-1}a_{n/p}\bigr)q^n,
\]
约定 \(p\nmid n\) 时 \(a_{n/p}=0\)。把 \(f\) 看成格上 \(-k\) 次齐次的函数 \(F\)，\(F(\mathbb Z+\mathbb Z\tau)=f(\tau)\)，\(F(c\Lambda)=c^{-k}F(\Lambda)\)，则
\[
(T_pF)(\Lambda)=p^{k-1}\sum_{\Lambda'\subset\Lambda,\ [\Lambda:\Lambda']=p}F(\Lambda'),
\]
即对 \(\Lambda\) 的 \(p+1\) 个指数为 \(p\) 的子格求和。

定理。(a) \(T_p\) 保持模形式空间 \(M_k\) 与尖形式空间 \(S_k\)，不同的 \(T_p\) 两两交换；在 \(S_k\) 上它们关于 Petersson 内积自伴（[[pretrace-formula]]）。(b) \(S_k\) 有一组由同时本征形式组成的基。规范化（\(a_1=1\)）的本征形式满足 \(T_pf=a_pf\)，系数是乘性的：\(a_{mn}=a_ma_n\)（\(\gcd(m,n)=1\)），\(a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}\)。

同样的构造适用于有限的类集合。设群 \(G\) 的类集合 \(G(F)\backslash G(\mathbb A_{F,f})/\mathcal K\) 是有限集 \(\{L_1,\dots,L_c\}\)，例如定号酉群的一个亏格中格的类（[[genus-and-class]]、[[automorphic-forms-definite-unitary]]）。对一个位 \(v\) 与双陪集 \(\mathcal K_vg\mathcal K_v\)，Hecke 算子作用在类上的函数上：
\[
(T\varphi)(L)=\sum_{L'}m(L,L')\,\varphi(L'),
\]
\(L'\) 取遍在 \(v\) 处与 \(L\) 处于相对位置 \(g\) 的格（\(v\) 处的“邻居”），\(m(L,L')\) 是计数。不分歧位处的 Hecke 代数交换，它的特征由 Satake 参数描述（[[smooth-representations]]）。

## 证明

格的写法与 \(q\) 展开的写法一致：\(\mathbb Z+\mathbb Z\tau\) 的指数为 \(p\) 的子格是 \(\mathbb Zp+\mathbb Z(\tau+j)\)（\(0\le j<p\)）与 \(\mathbb Z+\mathbb Zp\tau\)。由齐次性，\(F(\mathbb Zp+\mathbb Z(\tau+j))=p^{-k}f\bigl(\tfrac{\tau+j}p\bigr)\)，所以
\[
(T_pf)(\tau)=p^{k-1}f(p\tau)+\frac1p\sum_{j=0}^{p-1}f\Bigl(\frac{\tau+j}p\Bigr).
\]
第二项把 \(q^n\) 保留当且仅当 \(p\mid n\)，给出 \(\sum_na_{np}q^n\)；第一项给出 \(p^{k-1}\sum_na_nq^{pn}\)。定理的 (a) 由双陪集的计算与 Petersson 内积在 \(\mathrm{GL}_2^+(\mathbb Q)\) 下的不变性得到，(b) 由有限维空间上一族交换的自伴算子可以同时对角化得到；系数关系来自 \(T_mT_n\) 的乘法公式。完整证明见出处。

## 例子

\(S_{12}\) 由 \(\Delta=q-24q^2+252q^3-1472q^4+\cdots\) 张成，一维，所以 \(\Delta\) 是本征形式，\(T_2\Delta=\tau(2)\Delta=-24\Delta\)。核对：\(T_2\Delta\) 的 \(q\) 系数是 \(a_2=-24\)；\(q^2\) 系数是 \(a_4+2^{11}a_1=-1472+2048=576=(-24)^2\)。这也就是 \(\tau(4)=\tau(2)^2-2^{11}\)。

有限类集合上的例子。\(K=\mathbb Q(\sqrt{-23})\) 的类群是 \(3\) 阶群，由 \(\mathfrak p_2=\bigl(2,\tfrac{1+\sqrt{-23}}2\bigr)\) 生成。在 \(\operatorname{Cl}(K)\) 上的函数上，\((T_{\mathfrak p_2}\varphi)([\mathfrak a])=\varphi([\mathfrak p_2\mathfrak a])\) 是循环置换，本征向量是类群的特征 \(\chi\)，本征值 \(\chi(\mathfrak p_2)\in\{1,\zeta_3,\zeta_3^2\}\)。与类域论对照：Hilbert 类域是 \(K(\alpha)\)，\(\alpha^3-\alpha-1=0\)；\(\mathfrak p_2\) 不是主理想，在其中惰性，这对应于 \(x^3+x+1\) 在 \(\mathbb F_2\) 上不可约。

## 在本问题中的作用

主线中的 Hecke 算子都在酉群的分裂位处（对 \(E/E^+\) 分裂），那里 \(U\cong\mathrm{GL}_n\)。对 \(j\le n\)，\(T_{w,j}\) 是 \(\operatorname{diag}(\varpi1_j,1_{n-j})\) 的双陪集给出的算子，作用在 \(w\) 处球形的向量上，\(T_{w,1}\) 就是上面有限类集合上的邻格求和；不同分裂位的算子交换，\(T_{\bar w,j}\) 是 \(T_{w,j}\) 的伴随，酉表示中有限维的稳定子空间由公共本征向量张成。主线用到四件事。其一，不分歧的 theta 对应写成算子的形式：Hecke 多项式 \(H_w(X)=\sum_{j\le n}(-X)^jq^{\binom j2}T_{w,j}\) 在真空向量上满足 \(H^T_w(X)=\prod_{l<k}(1-q^lcX)\,H^S_{\bar w}(cX)\)，所以球形式的 theta 提升的 Hecke 多项式是原形式的 Hecke 多项式重新标度后再乘以一个 \(q\)-Pochhammer 因子；这用于下降对与伪提升（[[descent-pairs]]、[[false-lifts]]）。其二，一个标度的 Hecke 算子在整的源形式上的初等因子控制非分裂素数处复合提升的可除性所在子模的余长度（[[scaled-hecke-operator]]、[[elementary-divisor-theorem]]）。其三，分裂位处 Hecke 本征系的重数在 \(W_j\) 与 \(Y_0\) 上的好形式中相等（[[hecke-eigensystems-away]]）。其四，酉不分歧表示的 Satake 根成链，用于辅助位处的联系（[[ties]]）；Galois 表示与 Hecke 多项式在大多数 Frobenius 处相合（[[galois-reps-automorphic]]）。

## 出处

- Serre 1973（\(T_p\) 的格的写法与 \(q\) 展开）；Diamond–Shurman 2005（Hecke 算子的交换性、自伴性与本征形式）；Gross 1999（有限类集合上的代数模形式与 Hecke 算子）；Cox 1989（\(\mathbb Q(\sqrt{-23})\) 的 Hilbert 类域）。
- Lean（提交 `72fead10`）：`Lib/Weil/Unramified/SplitHecke.lean`（`New.heckeSplit`、`New.heckePolyOp`）；`Lib/Weil/Unramified/HeckeTransfer.lean`（`New.SiegelWeil.hecke_transfer_of_pairing`、`New.SiegelWeil.hasHeckePolynomial_formLift`）；`Lib/LocalGL/SphericalChainLemma.lean`（`New.Patching.chain_lemma`）；`New/UpperBound/Divisibility/MarkOperator.lean`（`New.Data.IsMarked.isOntoUpToColength_scaledHeckeOperator`）。
- Liu，*The Rhythm of Primes*，附录 B.16，定理 B.28，第 471–472 页；§19，引理 19.6，第 128 页；§23，命题 23.1，第 160 页。
