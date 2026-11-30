## 定义

**数域**（number field）是 \(\mathbb Q\) 的有限扩张 \(K\)，\(n_K=[K:\mathbb Q]\) 称为它的次数。由本原元定理，\(K=\mathbb Q(\alpha)\)，\(\alpha\) 的极小多项式 \(f\in\mathbb Q[x]\) 次数为 \(n_K\)，在 \(\mathbb C\) 中有 \(n_K\) 个不同的根 \(\alpha_1,\dots,\alpha_{n_K}\)。域同态 \(\sigma\colon K\to\mathbb C\) 由 \(\sigma(\alpha)\) 决定，而 \(\sigma(\alpha)\) 必须是 \(f\) 的根；反之每个根给出一个同态。所以 \(K\) 恰有 \(n_K\) 个**嵌入**（embedding），\(\sigma_i(\alpha)=\alpha_i\)。

像落在 \(\mathbb R\) 中的嵌入称为实嵌入，设有 \(r_1\) 个；其余的嵌入与它们的复共轭 \(\bar\sigma=c\circ\sigma\) 成对出现，设有 \(r_2\) 对。于是 \(n_K=r_1+2r_2\)，\((r_1,r_2)\) 称为 \(K\) 的**签名**。\(r_2=0\) 时 \(K\) 称为**全实域**，\(r_1=0\) 时称为**全复域**（totally complex，也称全虚域）。一个实嵌入，或一对共轭的复嵌入，称为 \(K\) 的一个**无穷位**（infinite place），分别称为实位与复位，共 \(r_1+r_2\) 个。有限位与完备化见[[places-completions]]。

\(x\in K\) 的**迹**与**范数** \(\operatorname{Tr}_{K/\mathbb Q}(x)\)、\(N_{K/\mathbb Q}(x)\) 是乘以 \(x\) 这个 \(\mathbb Q\) 线性映射 \(K\to K\) 的迹与行列式。它们属于 \(\mathbb Q\)，迹是加性的，范数是乘性的。

命题。(a) 对每个 \(x\in K\)，
\[
\operatorname{Tr}_{K/\mathbb Q}(x)=\sum_\sigma\sigma(x),\qquad N_{K/\mathbb Q}(x)=\prod_\sigma\sigma(x),
\]
其中 \(\sigma\) 取遍 \(K\) 的 \(n_K\) 个嵌入。(b) 在每个复位取定一个嵌入，映射 \(x\mapsto(\sigma(x))_\sigma\) 诱导 \(\mathbb R\) 代数的同构
\[
K\otimes_{\mathbb Q}\mathbb R\;\cong\;\mathbb R^{r_1}\times\mathbb C^{r_2}.
\]
右边称为 \(K\) 的 Minkowski 空间。整数环在其中成为一个格，它的协体积由判别式给出（[[discriminant-different]]）。

## 证明

\(K\otimes_{\mathbb Q}\mathbb R\cong\mathbb R[x]/(f)\)。\(f\) 在 \(\mathbb R\) 上分解为 \(r_1\) 个一次因子 \(x-\alpha_i\)（\(\alpha_i\) 为实数）与 \(r_2\) 个不可约二次因子 \((x-\alpha_j)(x-\bar\alpha_j)\)，它们两两互素。由中国剩余定理，\(\mathbb R[x]/(f)\) 是各 \(\mathbb R[x]/(f_i)\) 之积；一次因子给出 \(\mathbb R\)，二次因子给出 \(\mathbb C\)，同构由 \(x\mapsto\alpha_i\) 给出，也就是由嵌入给出。这是 (b)。

同样，\(K\otimes_{\mathbb Q}\mathbb C\cong\mathbb C[x]/(f)\cong\mathbb C^{n_K}\)，同构为 \(y\otimes z\mapsto(z\,\sigma(y))_\sigma\)。在这个同构下，乘以 \(x\) 变成对角矩阵 \(\operatorname{diag}(\sigma(x))_\sigma\)；线性映射的迹与行列式在扩张系数域后不变，所以得到 (a)。∎

## 例子

\(K=\mathbb Q(\sqrt[3]2)\)。\(f=x^3-2\) 的根是 \(\sqrt[3]2\) 与 \(\sqrt[3]2\,e^{\pm2\pi i/3}\)，所以 \(r_1=1\)，\(r_2=1\)，Minkowski 空间是 \(\mathbb R\times\mathbb C\)。取 \(x=1+\sqrt[3]2\)。它满足 \((x-1)^3=2\)，即 \(x^3-3x^2+3x-3=0\)，所以 \(\operatorname{Tr}(x)=3\)，\(N(x)=3\)。用 (a) 核对：实嵌入给出 \(1+\sqrt[3]2\approx2.259921\)；一个复嵌入给出 \(1+\sqrt[3]2\,e^{2\pi i/3}\approx0.370039+1.091124\,i\)，它与共轭之积是模的平方 \(1.327480\)；而 \(2.259921\times1.327480\approx3.000000\)。

\(\mathbb Q(\sqrt2)\) 是全实域；\(\mathbb Q(i)\) 与一切虚二次域是全复域。\(\mathbb Q(\zeta_5)\) 是次数为 \(4\) 的全复域（\(r_1=0\)，\(r_2=2\)），它包含全实域 \(\mathbb Q(\sqrt5)\)。后面这一对是 [[cm-fields|CM 域]]的典型例子。

## 在本问题中的作用

证明路线中的数域是 \(K=\mathbb Q(\sqrt{-d})\) 与 \(E=K(\zeta)\)，其中 \(\zeta\) 是 \(q_1\) 次本原单位根（[[quadratic-fields]]、[[cyclotomic-fields]]）。\(E\) 是次数为 \(2f\) 的全复域，\(f=\varphi(q_1)\)，签名是 \((0,f)\)。取定 \(E\) 在 \(K\) 上的一个嵌入 \(\iota_0\colon E\to\mathbb C\)：\(K\) 上的嵌入恰是 \(\iota_0\circ g\)（\(g\in\operatorname{Gal}(E/K)\)），每个复位恰含其中一个，所以 \(g\mapsto\iota_0\circ g\) 把 \(\operatorname{Gal}(E/K)\cong(\mathbb Z/q_1)^\times\) 一一地映到无穷位的集合上，无穷位因此成为一个群。在每个无穷位 \(v\) 取嵌入 \(\Phi_v=\iota_0\circ g_v\)；这些嵌入构成 \(E\) 的一个 CM 型（[[cm-fields]]），命题 (a) 的相对形式 \(\prod_v\Phi_v(y)=N_{E/K}(y)\) 成立。数据的权 \(\kappa\) 是无穷位上的函数，a-位是模 \(q_0\) 余 \(1\) 的那 \(T\) 个无穷位（[[sizes-of-data]]）。Gram 行列式的两边估计在每个嵌入处读数：上界在每个共轭处界住 Gram 行列式（[[gram-determinant-squeeze]]），而乘积公式的阿基米德一侧就是命题 (a)，用于一个代数数的范数（[[product-formula]]）。

## 出处

- Neukirch 1999；Marcus 1977（嵌入、签名、迹与范数，Minkowski 空间）。
- Mathlib：`NumberField.InfinitePlace`、`NumberField.IsTotallyComplex`、`NumberField.mixedEmbedding`。
- Lean，在提交 `72fead10` 处对照，文件 `New/Reduction/Data/FieldsAndPlaces.lean`：`New.Parameters.galOfPlace` 与 `New.Parameters.placeMulEquiv`（无穷位构成的群，同构于 \(\operatorname{Gal}(E/K)\) 与 \((\mathbb Z/q_1)^\times\)），`New.Parameters.numInfPlaces_E`（\(f=T\varphi(q_0)\)），`New.Parameters.prod_phi_eq_norm`（\(\prod_v\Phi_v(y)=N_{E/K}(y)\)），以及 \(E\) 的 `New.CMType` 实例；`New.HeightLe.nonneg_of_one`（在 `New/Reduction/Lattices/Heights.lean`：乘子 \(H\) 的范数是它的共轭之积，再对这个有理数用 `New.log_product_formula`）。
- Liu，*The Rhythm of Primes*，§8.2，命题 8.3 (b)(c)(e)，第 29 页。
