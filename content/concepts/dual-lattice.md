## 定义

设 \(\overline E\) 是秩为 \(n\) 的 Euclid 格（[[euclidean-lattice]]）。它的**对偶格**（dual lattice）是
\[
E^\vee=\{y\in E_{\mathbb R}:\ \langle y,x\rangle\in\mathbb Z\ \text{对一切}\ x\in E\},
\]
配以 \(E_{\mathbb R}\) 的范数；等价地，\(E^\vee=\operatorname{Hom}(E,\mathbb Z)\) 配以对偶范数。若 \(e_1,\dots,e_n\) 是 \(E\) 的基，对偶基 \(e_i^*\)（\(\langle e_i^*,e_j\rangle=\delta_{ij}\)）是 \(E^\vee\) 的基，Gram 矩阵为 \(G^{-1}\)。\(E\) 称为**整格**，如果 \(\langle E,E\rangle\subset\mathbb Z\)，即 \(E\subset E^\vee\)；称为**幺模格**（unimodular）或自对偶格，如果 \(E=E^\vee\)。

命题。(a) \((E^\vee)^\vee=E\)，\(\operatorname{covol}(\overline{E^\vee})=\operatorname{covol}(\overline E)^{-1}\)，即 \(\widehat{\deg}\,\overline{E^\vee}=-\widehat{\deg}\,\overline E\)。

(b) 若 \(F\subset E\) 饱和，则 \(F^\perp=E^\vee\cap F_{\mathbb R}^\perp\) 是 \(E^\vee\) 的饱和子格，并且有等距同构
\[
\overline{F^\perp}\cong\bigl(\overline{E/F}\bigr)^\vee,\qquad\overline{E^\vee/F^\perp}\cong\overline F^{\,\vee}.
\]

(c) \(\widehat\mu_{\max}(\overline{E^\vee})=-\widehat\mu_{\min}(\overline E)\)，\(\widehat\mu_{\min}(\overline{E^\vee})=-\widehat\mu_{\max}(\overline E)\)，其中 \(\widehat\mu_{\max}\) 是非零子格的斜率的上确界（[[bost-slope-inequality]]），\(\widehat\mu_{\min}\) 是非零商格 \(\overline{E/F}\)（\(F\neq E\) 饱和）的斜率的下确界。

(d)（转移定理）对 \(1\le i\le n\)，
\[
1\;\le\;\lambda_i(\overline E)\,\lambda_{n+1-i}(\overline{E^\vee})\;\le\;n,
\]
其中 \(\lambda_i\) 是逐次极小（[[successive-minima]]）。

## 证明

(a)：对偶基的 Gram 矩阵是 \(G^{-1}\)，行列式是 \(\det G\) 的倒数；\(E^\vee\) 的对偶基就是 \(e_i\)。

(b)：\(F\) 是 \(E\) 的直和项，所以限制映射 \(E^\vee\to F^\vee\)，\(y\mapsto\langle y,\cdot\rangle|_F\)，是满射，核是 \(F^\perp\)；于是 \(E^\vee/F^\perp\) 无挠，\(F^\perp\) 饱和。对 \(y\in F_{\mathbb R}^\perp\) 与 \(x\in E\)，\(\langle y,x\rangle=\langle y,\pi(x)\rangle\)，其中 \(\pi\) 是到 \(F_{\mathbb R}^\perp\) 的投影，而 \(\pi(E)\) 正是商格 \(\overline{E/F}\)（[[covolume-gram-determinant]]）；所以 \(F^\perp\) 就是 \(\pi(E)\) 在 \(F_{\mathbb R}^\perp\) 中的对偶。商 \(E^\vee/F^\perp\) 由 \(E^\vee\) 到 \(F_{\mathbb R}\) 的正交投影 \(p\) 实现；\(\langle p(y),f\rangle=\langle y,f\rangle\)，所以 \(p(E^\vee)\) 落在 \(F^\vee\) 中，由满射性等于 \(F^\vee\)。

(c)：由 (b)，\(F\mapsto F^\perp\) 是两边饱和子格之间的一一对应，\(\widehat\mu(\overline{F^\perp})=-\widehat\mu(\overline{E/F})\)。最大斜率总在饱和子格上取到，对 \(F\) 取上确界即得第一式；第二式由第一式与 (a) 得到。

(d) 的下界：设 \(v_1,\dots,v_i\) 实现 \(\overline E\) 的前 \(i\) 个逐次极小，\(w_1,\dots,w_{n+1-i}\) 实现 \(\overline{E^\vee}\) 的前 \(n+1-i\) 个。两组张成的空间维数之和是 \(n+1>n\)，所以 \(w\) 不能都与 \(v\) 张成的空间正交：有某个 \(\langle v_j,w_k\rangle\neq0\)。它是整数，所以 \(1\le|\langle v_j,w_k\rangle|\le\|v_j\|\|w_k\|\le\lambda_i(\overline E)\lambda_{n+1-i}(\overline{E^\vee})\)。上界要用 Gauss 测度与 Poisson 求和，证明见出处所列的文献；由 Minkowski 第二定理可以得到较弱的上界 \(n!\)。∎

## 例子

六角格 \(A_2=\mathbb Z[\omega]\subset\mathbb C\)，内积 \(\langle z,w\rangle=\operatorname{Re}(z\bar w)\)。在基 \(1,\omega\) 下 \(G=\begin{pmatrix}1&-1/2\\-1/2&1\end{pmatrix}\)，\(G^{-1}=\tfrac43\begin{pmatrix}1&1/2\\1/2&1\end{pmatrix}\)：对偶格仍是六角格，最短向量长 \(\tfrac2{\sqrt3}\approx1.1547\)；实际上 \(A_2^\vee=\tfrac{2}{\sqrt{-3}}\mathbb Z[\omega]\)，是 \(A_2\) 旋转 \(90^\circ\) 再放大 \(\tfrac2{\sqrt3}\) 倍。\(\operatorname{covol}(A_2^\vee)=\tfrac43\cdot\tfrac{\sqrt3}2=\tfrac2{\sqrt3}\)，正是 \(\operatorname{covol}(A_2)=\tfrac{\sqrt3}2\) 的倒数。转移定理：\(\lambda_1(A_2)\lambda_2(A_2^\vee)=\tfrac2{\sqrt3}\)，在 \([1,2]\) 中。

\(E=\mathbb Ze_1\oplus\mathbb Z\,2e_2\subset\mathbb R^2\)（\(e_i\) 为标准基）。\(E^\vee=\mathbb Ze_1\oplus\mathbb Z\,\tfrac12e_2\)。\(E\) 的最大斜率 \(0\) 由 \(\mathbb Ze_1\) 取到，最小斜率是商 \(E/\mathbb Ze_1\) 的斜率 \(-\log2\)；\(E^\vee\) 的最大斜率 \(\log2\) 由 \(\mathbb Z\tfrac12e_2\) 取到，最小斜率是 \(0\)。这与 (c) 一致。

幺模格的例子：\(\mathbb Z^n\)；秩为 \(8\) 的 \(E_8\) 格，它的元素是坐标全为整数或全为半奇数、坐标和为偶数的向量，有 \(240\) 个长度为 \(\sqrt2\) 的最短向量。

## 在本问题中的作用

主线在三处用到对偶格。其一，(d) 的一个弱形式：若 \(m\) 维 Euclid 空间中的子群 \(\Lambda\) 的对偶没有长度小于 \(\rho\) 的非零向量，则 \(\Lambda\) 有长度小于 \(2m/\rho\) 的非零向量，并且每个向量到 \(\Lambda\) 的距离至多为 \(m^2/\rho\)。把它用于 \(E^n\) 中带整 Hermite 型的格 \(L\)：关于迹形式，\(L\) 的对偶是 \(\mathfrak D_E^{-1}L^\sharp\)（[[hermitian-lattices]]）；若 \(L\) 幺模，正整数 \(N\) 属于差分，则对偶含于 \(N^{-1}L\)，在定号空间中它的非零向量长度至少为 \(N^{-1}\)，于是 \(L\) 含有 \(n\) 个线性无关的短向量。它们是 \(E^n\) 的一组基，不一定是 \(L\) 的基：幺模的 \(\mathcal O_E\) 格不一定是自由模（[[discriminant-different]]、[[short-forms-span]]）。其二，(b) 与 [[covolume-gram-determinant]] 中的乘法性合起来说：在幺模格中，饱和子格与它的正交补有相同的协体积（Jacobi 恒等式）；定理 B 的余项估计用它的阿代尔形式比较子格与其正交补的判别式（[[remaining-terms-bound]]）。其三，上界一侧的初等因子定理在格的边 \(L'\subset L\)（\(pL\subset L'\)）上工作，用到对偶格 \(L^*\) 与半程格 \(L'+wL\)（\(w^2=p\)），一条边与它的对偶边的半程格由一个配对联系（[[edges-halfway]]、[[elementary-divisor-theorem]]）。

## 出处

- Cassels 1959；Conway–Sloane 1999（对偶格、幺模格、\(E_8\)）；Banaszczyk 1993（常数为 \(n\) 的转移定理）；Lagarias–Lenstra–Schnorr 1990（覆盖半径的转移定理）；Bost 2020（对偶与斜率）。
- Lean，在提交 `72fead10` 处对照：`New.weak_transference` 与 `New.weak_transference_covering_radius`（常数为维数的平方，弱于 (d)），`New.Space.exists_short_basis`，在 `Lib/Adelic/Reduction/FirstMinimumShortBases.lean`；`New.genIndex_det_orthogonal_mul_submoduleIndex_sq` 与 `New.Filling.jacobi_perp_discriminant`（在 `Lib/General/NumberTheory/LatticeCovolumes.lean`，用于 `New/Spanning/RemainingTerms/`）；`New.FrobeniusCycle.allEdgesForms`、`New.FrobeniusCycle.IsEdgePairing` 与 `New.FrobeniusCycle.IsEdgePairing.pairing_mul_eq_pow_mul_dotProduct`（在 `New/UpperBound/ElementaryDivisors/Edges.lean`）。
- Liu，*The Rhythm of Primes*，§20.1，命题 20.1 的证明（短向量），第 137 页；§21.2，命题 21.2，第 144 页；§27.1，命题 27.3，第 195 页。
