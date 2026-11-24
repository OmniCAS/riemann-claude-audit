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

定理。(a) \(T_p\) 保持模形式空间 \(M_k\) 与尖形式空间 \(S_k\)，不同的 \(T_p\) 两两交换；在 \(S_k\) 上它们关于 Petersson 内积自伴（[[petersson-inner-product]]）。(b) \(S_k\) 有一组由同时本征形式组成的基。规范化（\(a_1=1\)）的本征形式满足 \(T_pf=a_pf\)，系数是乘性的：\(a_{mn}=a_ma_n\)（\(\gcd(m,n)=1\)），\(a_{p^{r+1}}=a_pa_{p^r}-p^{k-1}a_{p^{r-1}}\)。

同样的构造适用于有限的类集合。设群 \(G\) 的类集合 \(G(F)\backslash G(\mathbb A_{F,f})/\mathcal K\) 是有限集 \(\{L_1,\dots,L_c\}\)，例如定号酉群的一个亏格中格的类（[[genus-and-class]]、[[automorphic-forms-definite-unitary]]）。对一个位 \(v\) 与双陪集 \(\mathcal K_vg\mathcal K_v\)，Hecke 算子作用在类上的函数上：
\[
(T\varphi)(L)=\sum_{L'}m(L,L')\,\varphi(L'),
\]
\(L'\) 取遍在 \(v\) 处与 \(L\) 处于相对位置 \(g\) 的格（\(v\) 处的“邻居”），\(m(L,L')\) 是计数。不分歧位处的 Hecke 代数交换，它的特征由 Satake 参数描述（[[unramified-satake]]）。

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

Hecke 本征值是自守形式、Satake 参数与 Galois 表示中 Frobenius 的迹之间的桥（[[galois-reps-automorphic]]）。在这条路线中，定号酉群上的自守形式是有限类集合上的函数，局部 Hecke 算子就是对邻近格求和。在惰性位处，与 Frobenius 轨道相伴的 Hecke 算子控制可除性所在子格的余长度（[[hecke-nondegeneracy]]）；在被服务的轨道上，一次提升的目标上的 Hecke 算子是源上 Hecke 算子的提升的三角组合，系数由离散赋值环上格的计数（Gauss 二项式系数）给出，这使增益可以在付出一个显式代价之后改进（[[valuation-estimate-inert]]）。在水平 \(T_u\) 之上的位处，Hecke 算子与提升交换时带来 \(T_u\) 的幂，代码用与 [[column-chain]] 命题 1 同形的一个引理界住列映射在那里的分母；惰性位处复合的可除性则在整条链的一个模型上一次得到（[[divisibility-link-condition]]）。

## 出处

- Serre 1973（\(T_p\) 的格的写法与 \(q\) 展开）；Diamond–Shurman 2005（Hecke 算子的交换性、自伴性与本征形式）；Gross 1999（有限类集合上的代数模形式与 Hecke 算子）；Cox 1989（\(\mathbb Q(\sqrt{-23})\) 的 Hilbert 类域）。
- paper-adriazola-route §4.5（与 Frobenius 轨道相伴的 Hecke 算子 \(y_o\)；目标上的 Hecke 算子是源上 Hecke 算子的提升的三角组合）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GrowthBounds/MultisetValuation/HeckeConditionOfAdm.lean`（`hk_point`）；`Formalism/SharpRestriction/GrowthBounds/MultisetValuation/SmulPsiGUp.lean`（`countLoc`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`Uprod_comm`、`chain_into`：水平之上的位处 Hecke 算子与提升的交换及分母的界）。
