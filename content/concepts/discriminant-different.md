## 定义

设 \(\omega_1,\dots,\omega_n\) 是数域 \(K\) 的整基（[[ring-of-integers]]），\(\sigma_1,\dots,\sigma_n\) 是它的嵌入。\(K\) 的**判别式**（discriminant）是
\[
d_K=\det\bigl(\operatorname{Tr}_{K/\mathbb Q}(\omega_i\omega_j)\bigr)_{i,j}=\det\bigl(\sigma_j(\omega_i)\bigr)_{i,j}^{\,2}.
\]
两组整基相差 \(\mathrm{GL}_n(\mathbb Z)\) 中的矩阵，行列式为 \(\pm1\)，所以 \(d_K\) 与整基的选取无关。它是非零整数，符号为 \((-1)^{r_2}\)。

迹形式下 \(\mathcal O_K\) 的对偶
\[
\mathfrak D_K^{-1}=\{x\in K:\operatorname{Tr}_{K/\mathbb Q}(x\mathcal O_K)\subset\mathbb Z\}
\]
是包含 \(\mathcal O_K\) 的分式理想，称为**逆差分**；它的逆 \(\mathfrak D_K\) 是整理想，称为**差分**（different）。对数域的扩张 \(L/K\)，相对的逆差分 \(\mathfrak D_{L/K}^{-1}=\{x\in L:\operatorname{Tr}_{L/K}(x\mathcal O_L)\subset\mathcal O_K\}\)，相对判别式是 \(\mathfrak d_{L/K}=N_{L/K}(\mathfrak D_{L/K})\)。差分满足传递性：对 \(M\supset L\supset K\)，\(\mathfrak D_{M/K}=\mathfrak D_{M/L}\,\mathfrak D_{L/K}\mathcal O_M\)。\(K\) 的**根判别式**是 \(\mathrm{rd}_K=|d_K|^{1/n_K}\)。

定理。(a) \(N(\mathfrak D_K)=|d_K|\)。

(b)（Dedekind）素数 \(p\) 整除 \(d_K\) 当且仅当 \(p\) 在 \(K\) 中分歧，即 \(p\mathcal O_K=\prod\mathfrak p^{e_{\mathfrak p}}\) 中有某个 \(e_{\mathfrak p}>1\)。更精确地，\(\mathfrak p\mid\mathfrak D_K\) 当且仅当 \(e_{\mathfrak p}>1\)，这时 \(v_{\mathfrak p}(\mathfrak D_K)\ge e_{\mathfrak p}-1\)，等号成立当且仅当 \(p\nmid e_{\mathfrak p}\)（驯分歧）。

(c) 在 Minkowski 空间 \(\mathbb R^{r_1}\times\mathbb C^{r_2}\)（[[number-field]]）中，按通常的 Lebesgue 测度（\(\mathbb C=\mathbb R^2\)），\(\mathcal O_K\) 的协体积是 \(2^{-r_2}\sqrt{|d_K|}\)；若改用迹度量 \(\|x\|^2=\sum_\sigma|\sigma(x)|^2\)，协体积是 \(\sqrt{|d_K|}\)。分式理想 \(\mathfrak a\) 的协体积是 \(\mathcal O_K\) 的 \(N(\mathfrak a)\) 倍。

(d) 对扩张 \(L/K\)，\(|d_L|=|d_K|^{[L:K]}\,N_{K/\mathbb Q}(\mathfrak d_{L/K})\)，等价地
\[
\log\mathrm{rd}_L=\log\mathrm{rd}_K+\frac{1}{[L:\mathbb Q]}\log N_{L/\mathbb Q}(\mathfrak D_{L/K}).
\]

## 证明

(a)：设 \(\omega_i^*\) 是 \(\omega_i\) 关于迹形式的对偶基，则 \(\mathfrak D_K^{-1}=\bigoplus\mathbb Z\omega_i^*\)，并且 \(\omega_i=\sum_j\operatorname{Tr}(\omega_i\omega_j)\,\omega_j^*\)。所以 \([\mathfrak D_K^{-1}:\mathcal O_K]=|d_K|\)。另一方面，对整理想 \(\mathfrak a\) 有 \([\mathfrak a^{-1}:\mathcal O_K]=[\mathcal O_K:\mathfrak a]=N(\mathfrak a)\)。

(b) 的第一句：把整基模 \(p\) 约化，\(d_K\bmod p\) 就是 \(\mathbb F_p\) 代数 \(A=\mathcal O_K/p\mathcal O_K\) 的迹形式的判别式，而 \(A\cong\prod_{\mathfrak p\mid p}\mathcal O_K/\mathfrak p^{e_{\mathfrak p}}\)。若某个 \(e_{\mathfrak p}>1\)，\(A\) 有非零的幂零元 \(u\)；对一切 \(a\in A\)，\(ua\) 幂零，乘以 \(ua\) 的映射幂零，迹为 \(0\)，所以 \(u\) 在迹形式的核中，判别式为 \(0\)。若一切 \(e_{\mathfrak p}=1\)，\(A\) 是有限域之积，有限域的扩张可分，迹形式非退化，判别式不为 \(0\)。关于 \(v_{\mathfrak p}(\mathfrak D_K)\) 的精确陈述，证明见出处所列的教材。

(c)：令 \(B=(\sigma_j(\omega_i))\)。在迹度量下 \(\omega_i\) 的 Gram 矩阵是 \(\bigl(\sum_\sigma\sigma(\omega_i)\overline{\sigma(\omega_j)}\bigr)=BB^*\)，行列式为 \(|\det B|^2=|d_K|\)。一对共轭嵌入在迹度量中贡献 \(2|\sigma(x)|^2\)，即把这个复坐标的长度乘以 \(\sqrt2\)，所以 Lebesgue 测度下的协体积是迹度量下的 \(2^{-r_2}\) 倍。最后一句是 \([\mathcal O_K:\mathfrak a]=N(\mathfrak a)\)。

(d)：由传递性 \(\mathfrak D_L=\mathfrak D_{L/K}\mathfrak D_K\mathcal O_L\)。取 \(N_{L/\mathbb Q}\) 并用 (a)：\(|d_L|=N_{L/\mathbb Q}(\mathfrak D_{L/K})\,N_{K/\mathbb Q}(\mathfrak D_K)^{[L:K]}\)，而 \(N_{L/\mathbb Q}(\mathfrak D_{L/K})=N_{K/\mathbb Q}(\mathfrak d_{L/K})\)。取对数并除以 \([L:\mathbb Q]\)。∎

## 例子

\(K=\mathbb Q(i)\)，整基 \(1,i\)。\(\operatorname{Tr}(1)=2\)，\(\operatorname{Tr}(i)=0\)，\(\operatorname{Tr}(i^2)=-2\)，所以 \(d_K=\det\begin{pmatrix}2&0\\0&-2\end{pmatrix}=-4\)。对 \(x=a+bi\)，\(\operatorname{Tr}(x)=2a\)，\(\operatorname{Tr}(xi)=-2b\)，所以 \(\mathfrak D_K^{-1}=\tfrac12\mathbb Z[i]\)，\(\mathfrak D_K=(2)=(1+i)^2\)，范数 \(4=|d_K|\)。唯一分歧的素数是 \(2=-i(1+i)^2\)；\(v_{(1+i)}(\mathfrak D_K)=2>e-1=1\)，这是野分歧，因为 \(p=e=2\)。\(\mathbb Z[i]\subset\mathbb C\) 的基本区域是单位正方形，协体积 \(1=2^{-1}\sqrt4\)。

\(K=\mathbb Q(\sqrt{-7})\)，\(\mathcal O_K=\mathbb Z[\alpha]\)，\(\alpha=\tfrac{1+\sqrt{-7}}2\)，\(\alpha^2=\alpha-2\)。\(\operatorname{Tr}(1)=2\)，\(\operatorname{Tr}(\alpha)=1\)，\(\operatorname{Tr}(\alpha^2)=1-4=-3\)，所以 \(d_K=\det\begin{pmatrix}2&1\\1&-3\end{pmatrix}=-7\)，\(\mathfrak D_K=(\sqrt{-7})\)，\(7\) 是驯分歧的（\(v=1=e-1\)）。基本区域是以 \(1,\alpha\) 为边的平行四边形，面积 \(\operatorname{Im}\alpha=\tfrac{\sqrt7}2=2^{-1}\sqrt7\)。

一个塔：\(E=\mathbb Q(\sqrt{-3},\sqrt{-7})\supset K_0=\mathbb Q(\sqrt{-7})\)。\(E\) 的三个二次子域是 \(\mathbb Q(\sqrt{-3})\)、\(\mathbb Q(\sqrt{-7})\)、\(\mathbb Q(\sqrt{21})\)，判别式分别为 \(-3,-7,21\)；由导子–判别式公式，\(d_E=(-3)(-7)(21)=441\)，\(\mathrm{rd}_E=\sqrt{21}\approx4.5826\)。由 (d)，\(\tfrac14\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})=\log\sqrt{21}-\log\sqrt7=\tfrac12\log3\approx0.5493\)，即 \(N(\mathfrak d_{E/K_0})=9\)：\(E/K_0\) 只在 \(3\) 之上分歧。核对：\(|d_{K_0}|^2N(\mathfrak d_{E/K_0})=49\cdot9=441\)。

## 在本问题中的作用

判别式给出斜率的规范化。由 (c)，把 \(\mathcal O_K\) 看成迹度量下的 Euclid 格，它的斜率是 \(-\log|d_K|/(2n_K)=-\tfrac12\log\mathrm{rd}_K\)；为了使平凡的格 \(\mathcal O_K\) 斜率为 \(0\)，路线的规范化斜率里有一项 \(\log|d_K|/n_K\)（[[arakelov-degree]]、[[normalised-slopes]]）。Hermite 格的对偶若用迹形式来定义，就要经过逆差分（[[dual-lattice]]、[[hermitian-lattices]]）。宿主域 \(E\) 的根判别式出现在阿基米德侧：按宿主域规范化的 CM 周期把 \(\sqrt d\) 换成 \(\mathrm{rd}_E\)，二者之差 \(\log(\mathrm{rd}_E/\sqrt d)\) 正是 (d) 中 \(E\) 对 \(\mathbb Q(\sqrt{-d})\) 的相对差分的贡献（[[cm-mean-period]]）。分歧素数在惰性素数的和中单独处理，\(\mathbb Q(\sqrt{-d})\) 中唯一分歧的奇素数 \(d\) 给出[[inert-prime-identity|惰性素数恒等式]]里的一项。

## 出处

- Neukirch 1999（判别式、差分、Dedekind 的分歧定理、协体积）；Serre 1979（差分的指数与驯分歧）；Washington 1997（导子–判别式公式）。
- Mathlib：`NumberField.discr`、`differentIdeal`、`NumberField.absNorm_differentIdeal`、`NumberField.abs_discr_gt_two`。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/StatementPl.lean`（`logDisc`、`muDef`：规范化斜率中的 \(\log|d_K|/n_K\)）。
