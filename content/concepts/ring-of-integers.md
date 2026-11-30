## 定义

复数 \(x\) 称为**代数整数**，如果它是某个首一整系数多项式的根。数域 \(K\)（[[number-field]]）的**整数环**（ring of integers）\(\mathcal O_K\) 是 \(K\) 中代数整数的全体。

命题 1。(a) \(x\) 是代数整数当且仅当 \(\mathbb Z[x]\) 是有限生成 \(\mathbb Z\) 模；因此代数整数的和与积仍是代数整数，\(\mathcal O_K\) 是环。(b) 对每个 \(x\in K\)，有正整数 \(m\) 使 \(mx\in\mathcal O_K\)，并且 \(\mathcal O_K\cap\mathbb Q=\mathbb Z\)。(c) \(\mathcal O_K\) 是秩为 \(n_K\) 的自由 \(\mathbb Z\) 模；它的一组 \(\mathbb Z\) 基称为**整基**（integral basis）。

整环 \(R\) 称为 **Dedekind 整环**，如果它是 Noether 环、在分式域中整闭，并且每个非零素理想都是极大理想。

定理 2。\(\mathcal O_K\) 是 Dedekind 整环。在 Dedekind 整环中，每个非零理想唯一地写成素理想之积；分式理想（分式域中非零的有限生成 \(R\) 子模）在乘法下构成以非零素理想为基的自由交换群。

由此得到后文常用的局部语言。每个非零素理想 \(\mathfrak p\) 位于唯一的素数 \(p\) 之上（\(\mathfrak p\cap\mathbb Z=p\mathbb Z\)），剩余域 \(\mathcal O_K/\mathfrak p\) 是有限域，元素个数 \(N(\mathfrak p)=p^{f}\)。一般地，非零理想的**范数** \(N(\mathfrak a)=\#(\mathcal O_K/\mathfrak a)\) 是乘性的，主理想满足 \(N(x\mathcal O_K)=|N_{K/\mathbb Q}(x)|\)。\(\mathfrak p\) 处的赋值 \(v_{\mathfrak p}\) 是 \(x\mathcal O_K\) 的分解中 \(\mathfrak p\) 的指数，规范化的 \(\mathfrak p\) 进绝对值是 \(|x|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(x)}\)。

有限生成的无挠 \(\mathcal O_K\) 模都是投射模，并且同构于 \(\mathcal O_K^{\,r-1}\oplus\mathfrak a\)，其中 \(r\) 是秩，\(\mathfrak a\) 是分式理想；\(\mathfrak a\) 在理想类群（[[adeles-ideles]]）中的类决定这个模的同构类（Steinitz 定理）。所以类数大于 \(1\) 时，投射 \(\mathcal O_K\) 模不一定是自由模。

## 证明

(c)：由 (b)，可以取 \(K\) 的一组 \(\mathbb Q\) 基 \(\omega_1,\dots,\omega_n\subset\mathcal O_K\)。迹形式 \((x,y)\mapsto\operatorname{Tr}_{K/\mathbb Q}(xy)\) 在 \(K\) 上非退化（\(\operatorname{Tr}(x\cdot x^{-1})=n\neq0\)），设 \(\omega_i^*\) 是对偶基。若 \(x\in\mathcal O_K\)，则 \(x\omega_i\) 是代数整数，它的迹是代数整数之和（[[number-field]] 的命题 (a)），又是有理数，所以是整数。于是 \(x=\sum_i\operatorname{Tr}(x\omega_i)\,\omega_i^*\in\bigoplus_i\mathbb Z\omega_i^*\)。这样 \(\bigoplus\mathbb Z\omega_i\subset\mathcal O_K\subset\bigoplus\mathbb Z\omega_i^*\)，秩为 \(n\) 的自由交换群的子群仍是自由的，秩至多为 \(n\)；它又包含秩为 \(n\) 的子群，所以秩恰为 \(n\)。

定理 2 的前半：由 (c)，\(\mathcal O_K\) 的理想都是有限生成的，所以它是 Noether 环。若 \(x\in K\) 在 \(\mathcal O_K\) 上整，则由整性的传递性它在 \(\mathbb Z\) 上整，所以 \(x\in\mathcal O_K\)。非零素理想 \(\mathfrak p\) 含有非零整数（任一非零元的范数），所以 \(\mathcal O_K/\mathfrak p\) 是有限整环，从而是域。理想的唯一分解是 Dedekind 整环的一般定理，证明见出处所列的教材。∎

## 例子

\(K=\mathbb Q(\sqrt{-5})\)，\(\mathcal O_K=\mathbb Z[\sqrt{-5}]\)（[[quadratic-fields]]）。元素 \(a+b\sqrt{-5}\) 的范数是 \(a^2+5b^2\)，它取不到 \(2\) 与 \(3\)。所以在
\[
6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})
\]
中四个因子（范数 \(4,9,6,6\)）都不可约，也互不相伴：元素的分解不唯一。理想的分解是唯一的。令
\[
\mathfrak p_2=(2,1+\sqrt{-5}),\qquad\mathfrak p_3=(3,1+\sqrt{-5}),\qquad\mathfrak p_3'=(3,1-\sqrt{-5}),
\]
它们的范数是 \(2,3,3\)。直接计算，\(\mathfrak p_2^2\) 含有 \(4\) 与 \((2+2\sqrt{-5})-(-4+2\sqrt{-5})=6\)，从而含 \(2\)，而它的生成元都被 \(2\) 整除，所以 \(\mathfrak p_2^2=(2)\)；同样 \((3)=\mathfrak p_3\mathfrak p_3'\)。\(1+\sqrt{-5}\) 属于 \(\mathfrak p_2\cap\mathfrak p_3=\mathfrak p_2\mathfrak p_3\)，范数都是 \(6\)，所以 \((1+\sqrt{-5})=\mathfrak p_2\mathfrak p_3\)；同理 \((1-\sqrt{-5})=\mathfrak p_2\mathfrak p_3'\)。两种分解都细化成 \((6)=\mathfrak p_2^2\mathfrak p_3\mathfrak p_3'\)。

\(\mathfrak p_2\) 不是主理想（没有范数为 \(2\) 的元素），所以它是一个秩为 \(1\) 而不自由的投射 \(\mathcal O_K\) 模。另一方面，由 Steinitz 定理 \(\mathfrak p_2\oplus\mathfrak p_2\cong\mathcal O_K\oplus\mathfrak p_2^2=\mathcal O_K\oplus(2)\cong\mathcal O_K^2\) 是自由的。

## 在本问题中的作用

主线在三处用到整数环。其一是生成元：\(\mathcal O_K=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2\bigr]\)，\(\mathcal O_E=\mathcal O_K[\zeta]=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2,\zeta\bigr]\)。所以从 \(\mathcal O_E\) 到奇特征 \(p\) 的环的同态由 \(\zeta\) 与 \(\sqrt{-d}\) 的像决定，素数在 \(E\) 中的分解与 Frobenius 元由此算出（[[prime-decomposition-e]]）。其二是理想的唯一分解与类群有限：数据中的素数 \(p_i\equiv1\pmod{q_2^2}\) 在 \(K\) 中分裂，\(p_i\mathcal O_K=I_i\bar I_i\)；在 \(h_K+1\) 个这样的素数中有两个 \(I_i,I_j\) 同类，于是 \(I_i\bar I_j\) 是主理想，它的生成元 \(\bar\pi_M\) 满足 \(\pi_M\bar\pi_M=p_ip_j\)，这就是 \(M=p_0p_1\)（[[existence-of-data]]）。其三是整性：坐标在整数环中的一族线性无关向量指标为 \(0\)，它的 Gram 行列式是非零代数整数，范数的绝对值至少为 \(1\)（[[gram-determinant-squeeze]]）。证明的形式化版本不在素理想处、而在同构 \(\iota\colon\mathbb C\simeq\overline{\mathbb Q}_\ell\) 下读整性，\(\mathcal O_{\mathfrak p}\) 换成 \(\iota\) 的赋值环（[[product-formula]]）。

## 出处

- Neukirch 1999；Samuel 1970（整数环、Dedekind 整环、理想的唯一分解、Steinitz 定理）。
- Mathlib：`NumberField.RingOfIntegers`、`IsDedekindDomain`、`Ideal.absNorm`、`NumberField.classNumber`。
- Lean，在提交 `72fead10` 处对照：`New.QuadField.different_eq_span_and_adjoin_betaK`（\(\mathcal O_K=\mathbb Z[\tfrac{1+\sqrt{-d}}2]\)，在 `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`）；`New.Parameters.differentIdeal_eq_span_and_adjoin_eq_top` 与 `New.Parameters.adjoin_betaKInE_zetaInt_eq_top`（\(\mathcal O_E=\mathcal O_K[\zeta]=\mathbb Z[\beta_K,\zeta]\)）、`New.Parameters.ringHom_ext_zetaInt_betaKInE`，在 `New/Derivatives/Field/PrimeDecomposition.lean`；`New.Parameters.exists_prime_pair_norm` 与 `New.exists_ne_isPrincipal_mul`（类的鸽笼论证，在 `New/Reduction/Data/Existence.lean`）。
- Liu，*The Rhythm of Primes*，§8.5，引理 8.12，第 33 页；§10.1，命题 10.1，第 40 页；§10.2，引理 10.4，第 41 页。
