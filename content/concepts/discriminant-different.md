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

主线的域。设 \(K=\mathbb Q(\sqrt{-d})\)，\(d\equiv3\pmod4\) 是素数，\(\zeta\) 是 \(q_1\) 次本原单位根，\(d\nmid q_1\)，\(P\) 是 \(q_1\) 阶分圆多项式，\(E=K(\zeta)\)。\(E/K\) 的差分是 \((P'(\zeta))\)；\(\mathbb Z[\zeta]\) 是 \(\mathbb Q(\zeta)\) 的整数环，所以 \(|N_{\mathbb Q(\zeta)/\mathbb Q}(P'(\zeta))|=|d_{\mathbb Q(\zeta)}|=q_1^{\varphi(q_1)}\prod_{p\mid q_1}p^{-\varphi(q_1)/(p-1)}\)，而 \([E:\mathbb Q(\zeta)]=2\)。由 (d)，
\[
\mathrm{rd}_E=\sqrt d\cdot\mathrm{rd}_{\mathbb Q(\zeta)}=\sqrt d\cdot q_1\prod_{p\mid q_1}p^{-1/(p-1)} .
\]
例如 \(q_1=16\)、\(d=7\)：\(E=\mathbb Q(\sqrt{-7},\zeta_{16})\) 的次数是 \(16\)，\(\mathrm{rd}_E=\sqrt7\cdot16\cdot2^{-1}=8\sqrt7\approx21.17\)，\(|d_E|=(8\sqrt7)^{16}=2^{48}\cdot7^8\)。导子–判别式公式给出同一个数：\(E\) 的特征是模 \(16\) 的八个特征 \(\xi\) 与它们和 \(\chi_{-7}\) 的乘积，前者的导子之积是 \(1\cdot4\cdot8\cdot8\cdot16^4=2^{24}=|d_{\mathbb Q(\zeta_{16})}|\)，后者的每个导子再乘 \(7\)。在主线中 \(q_1=q_0T\)，\(T\) 的素因子都整除 \(q_0\)，所以 \(\mathrm{rd}_E=T\sqrt d\cdot q_0\prod_{p\mid q_0}p^{-1/(p-1)}\)，即 \(T\sqrt d\) 乘以一个只依赖于 \(q_0\) 的常数。

## 在本问题中的作用

主线用的是 \(E=K(\zeta)\) 的差分。它是主理想，由 \(\delta_E=c\,P'(\zeta)\sqrt{-d}\) 生成，其中 \(c\in\mathcal O_E\)，\(c\bar c=1\)；\(\delta_E\) 是纯虚的，\(\bar\delta_E=-\delta_E\)。由 (a)，\(\prod_v|\sigma_v(\delta_E)|=\mathrm{rd}_E^{\,f}\)，乘积取遍 \(E\) 的 \(f\) 个无穷位，\(\sigma_v\) 是位 \(v\) 处的一个嵌入，这里的绝对值是通常的、不取平方的绝对值；并且 \(|\sigma_v(\delta_E)|=|\sigma_v(P'(\zeta))|\sqrt d\)（[[prime-decomposition-e]]）。差分含有 \(q_1d\)；由 (b) 中“\(p\in\mathfrak p^2\) 则 \(\mathfrak p\) 整除差分”这一半，不整除 \(q_1d\) 的素数在 \(E\) 中不分歧，所以不分裂的素数（即惰性的素数与 \(d\)）中只有 \(d\) 分歧。根判别式满足 \(x^{10}\le\mathrm{rd}_E\le x^{12}\)，\(x\) 是素数和的长度。它进入数 \(\Omega=\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_K)\bigr)\cdot2\pi/\mathrm{rd}_E\)，这个数经由 CM 椭圆曲线周期的 Chowla–Selberg 公式出现（[[chowla-selberg-formula]]）；它也进入层 \(N\) 的下限 \(N_-=\bar\kappa^m(M\,\mathrm{rd}_E/2\pi)^{m-1}b^{-15/2}\)，并经 Minkowski 界给出类数的界 \(\log h_E\le x^{30}\)（[[sizes-of-data]]、[[minkowski-convex-body]]）。定理 B 的证明中，整有限阿代尔的体积 \(2^{r_2}/\sqrt{|d_E|}\)（(c) 中协体积的倒数）与 \(|\sigma_v(\delta_E)|\) 出现在体积与质量的计算里（[[proof-of-theorem-b]]）。

## 出处

- Neukirch 1999（判别式、差分、Dedekind 的分歧定理、协体积）；Serre 1979（差分的指数与驯分歧）；Washington 1997（导子–判别式公式，分圆域的判别式）。
- Mathlib：`NumberField.discr`、`differentIdeal`、`NumberField.absNorm_differentIdeal`、`pow_sub_one_dvd_differentIdeal`、`NumberField.abs_discr_gt_two`。
- Lean，在提交 `72fead10` 处对照，文件 `New/Derivatives/Field/PrimeDecomposition.lean`：`New.Parameters.differentIdeal_eq_span_and_adjoin_eq_top`（\(E/K\) 的差分由 \(P'(z)\) 生成）、`New.Parameters.differentIdeal_eq_span_relDifferentGen_mul`、`New.Parameters.conductor_mem_differentIdeal`（差分含 \(q_1d\)）、`New.Parameters.deltaE`、`New.Parameters.star_deltaE`、`New.Parameters.differentIdeal_eq_span_deltaE`、`New.Parameters.prod_deltaE_eq_rootDiscr_pow`（用 (a)）、`New.Parameters.infinitePlace_apply_deltaE`、`New.Parameters.natCast_notMem_sq`（用 `New.dvd_differentIdeal_of_mem_sq`，即 (b) 的界 \(v_{\mathfrak p}(\mathfrak D)\ge e_{\mathfrak p}-1\) 的推论：\(e_{\mathfrak p}\ge2\) 时 \(v_{\mathfrak p}(\mathfrak D)\ge1\)，在 `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`）；`New.Data.hasLogBound_deltaE` 与 `New.Data.rootDisc_mem_Icc`（在 `New/Derivatives/Field/ChosenPlaces.lean`）；`New.rootDiscr_mem_Icc`（在 `New/Reduction/Data/AdmissibleData.lean`：正整数 \(c\) 属于差分时 \(1\le\mathrm{rd}\le c\)）；`New.Data.log_classNumber_le` 与 `New.Data.abs_log_M_mul_rootDisc_le`（在 `New/Reduction/Data/Sizes.lean`）；`New.abs_discr_eq_rootDiscr_pow` 与 `New.volÔ_eq`（在 `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`，后者用于 `New/Spanning/` 中的体积计算）。
- Liu，*The Rhythm of Primes*，§8.2（\(\Omega\) 与 \(\mathrm{rd}_E\)），第 29–30 页；§8.4，命题 8.9，第 32 页；§10.1，命题 10.1、命题 10.2 与注记 10.3，第 40–41 页。
