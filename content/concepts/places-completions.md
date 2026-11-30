## 内容

域 \(K\) 上的**绝对值**是乘性的函数 \(|\cdot|\colon K\to\mathbb R_{\ge0}\)，\(|x|=0\) 当且仅当 \(x=0\)，并满足三角不等式。两个绝对值等价，如果其中一个是另一个的正数次幂；非平凡绝对值（在 \(K^\times\) 上不恒为 \(1\)）的等价类称为 \(K\) 的**位**（place）。Ostrowski 定理说 \(\mathbb Q\) 的位恰是通常的绝对值 \(|\cdot|_\infty\) 与 \(p\) 进绝对值 \(|x|_p=p^{-v_p(x)}\)。对数域 \(K\)（[[number-field]]），**有限位**与非零素理想 \(\mathfrak p\) 一一对应，**无穷位**与实嵌入以及复嵌入的共轭对一一对应。取规范化的代表：
\[
|x|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(x)},\qquad|x|_v=|\sigma(x)|\ (v\ \text{实}),\qquad|x|_v=|\sigma(x)|^2\ (v\ \text{复}).
\]
复位处的 \(|\sigma(x)|^2\) 不满足三角不等式，它不是绝对值，而是绝对值的平方；这样规范化是为了下面的乘积公式。\(K\) 关于 \(v\) 的**完备化** \(K_v\) 是 \(\mathbb R\)、\(\mathbb C\) 或 \(\mathbb Q_p\) 的有限扩张（[[local-fields]]）。

命题。(a)（乘积公式）对 \(x\in K^\times\)，\(\prod_v|x|_v=1\)，乘积取遍 \(K\) 的一切位，只有有限多个因子不等于 \(1\)。

(b) \(K\otimes_{\mathbb Q}\mathbb Q_p\cong\prod_{\mathfrak p\mid p}K_{\mathfrak p}\)，\([K_{\mathfrak p}:\mathbb Q_p]=e_{\mathfrak p}f_{\mathfrak p}\)；同样 \(K\otimes_{\mathbb Q}\mathbb R\cong\prod_{v\mid\infty}K_v\)。

(c)（弱逼近）对有限个两两不同的位 \(v_1,\dots,v_r\)，\(K\) 在 \(\prod_iK_{v_i}\) 中稠密。

推论。设 \(K\) 全复，次数为 \(n\)，\(\beta\in\mathcal O_K\) 非零且 \(\beta\in p^\nu\mathcal O_K\)。则
\[
\frac1n\sum_{\sigma\colon K\to\mathbb C}\log|\sigma(\beta)|^2\ \ge\ 2\nu\log p .
\]

## 证明

(a)：无穷位的乘积是 \(\prod_\sigma|\sigma(x)|=|N_{K/\mathbb Q}(x)|\)，每个复位因规范化取两个共轭嵌入。有限位的乘积是 \(\prod_{\mathfrak p}N(\mathfrak p)^{-v_{\mathfrak p}(x)}=N(x\mathcal O_K)^{-1}=|N_{K/\mathbb Q}(x)|^{-1}\)（[[ring-of-integers]]）。两者相乘为 \(1\)。(b) 由中国剩余定理与 \(\mathcal O_K\otimes\mathbb Z_p\cong\prod_{\mathfrak p\mid p}\mathcal O_{K_{\mathfrak p}}\) 得到；(c) 的证明见出处所列的教材。

推论：\(\beta\) 是整数，所以每个 \(|\beta|_{\mathfrak p}\le1\)；在 \(p\) 上的 \(\mathfrak p\) 处 \(v_{\mathfrak p}(\beta)\ge\nu\,e_{\mathfrak p}\)，于是 \(-\log|\beta|_{\mathfrak p}\ge\nu\,e_{\mathfrak p}f_{\mathfrak p}\log p\)，对 \(\mathfrak p\mid p\) 求和得 \(\nu n\log p\)。由 (a)，\(\sum_{v\mid\infty}\log|\beta|_v=-\sum_{\mathfrak p}\log|\beta|_{\mathfrak p}\ge\nu n\log p\)。\(K\) 有 \(n/2\) 个复位，\(\log|\beta|_v=\log|\sigma(\beta)|^2\)，每个复位对应两个嵌入，除以 \(n/2\) 即得。∎

## 例子

\(K=\mathbb Q(\sqrt{-23})\)，\(\alpha=\tfrac{1+\sqrt{-23}}2\)，\(N(\alpha)=\tfrac{1+23}4=6\)。\(\alpha\) 属于 \(\mathfrak p=(2,\alpha)\) 与 \(3\) 之上的一个素理想 \(\mathfrak q\)，范数相乘为 \(6\)，所以 \((\alpha)=\mathfrak p\mathfrak q\)（[[prime-splitting-ramification]]）。于是 \(|\alpha|_\infty=|\alpha|^2=6\)，\(|\alpha|_{\mathfrak p}=\tfrac12\)，\(|\alpha|_{\mathfrak q}=\tfrac13\)，其余为 \(1\)，乘积是 \(1\)。局部地，\(2\) 分裂，\(K\otimes\mathbb Q_2\cong\mathbb Q_2\times\mathbb Q_2\)，因为 \(-23\equiv1\pmod8\) 是 \(\mathbb Q_2\) 中的平方（例如 \(13^2\equiv-23\pmod{64}\)）；\(5\) 惯性，\(K\otimes\mathbb Q_5\) 是 \(\mathbb Q_5\) 的非分歧二次扩张；\(23\) 分歧，\(K\otimes\mathbb Q_{23}=\mathbb Q_{23}(\sqrt{-23})\) 是分歧二次扩张。

## 在本问题中的作用

主线以两种方式使用位。无穷位：\(E\) 的 \(f\) 个复位构成一个与 \((\mathbb Z/q_1)^\times\) 同构的群，权、a-位与 b-位都定义在它们上面（[[sizes-of-data]]）。有限位：主线在素位 \(\iota\colon\mathbb C\simeq\overline{\mathbb Q}_\ell\) 处、而不是在素理想处读整性（[[product-formula]]）。素位是素数 \(\ell\) 与这样一个同构组成的对，不依赖于取定的数域；\(\iota\) 限制到数域 \(F\subset\mathbb C\) 上，给出 \(F\) 在 \(\ell\) 之上的一个素理想，即满足 \(\|\iota(x)\|<1\) 的整数 \(x\) 组成的理想，并且延拓到这个素理想处的完备化上。高度与乘积公式都对素位写出，乘积公式的证明就是 (a) 用于一个代数数的范数。推论是单个数的“可除性不超过大小”：被 \(p^\nu\) 整除的非零代数整数，各共轭绝对值的几何平均至少是 \(p^\nu\)；[[gram-determinant-squeeze]] 的推论 2 把它推广到一族向量。在不分裂的素数与层素数处，复合提升的可除性通过一个嵌入 \(E\to\overline{\mathbb Q}_p\) 所诱导的素理想来读（[[valuation-non-split]]、[[valuation-at-level]]）。完备化也是阿代尔与局部–整体原理的出发点（[[adeles-ideles]]、[[hermitian-forms-local-global]]）。

## 出处

- Neukirch 1999；Cassels–Fröhlich 1967（绝对值、Ostrowski 定理、完备化、乘积公式、弱逼近）。
- Mathlib：`NumberField.InfinitePlace`、`IsDedekindDomain.HeightOneSpectrum.adicCompletion`、`Padic`。
- Lean，在提交 `72fead10` 处对照：`New.PrimePadicIso`（素位）、`New.log_product_formula` 与 `New.HeightLe.nonneg_of_one`（在 `New/Reduction/Lattices/Heights.lean`）；`New.placeOfEmb`、`New.mem_placeOfEmb`、`New.exists_placeOfEmb_extension` 与 `New.adeleExtension`（嵌入诱导的素理想及其向完备化与有限阿代尔的延拓，在 `Lib/ClassField/Places/ValuationSubrings.lean`；用于 `New/UpperBound/Divisibility/` 与 `New/Derivatives/Vacuum/`）；`New.eq_zero_of_forall_norm_lt_one`（各无穷位上绝对值都小于 \(1\) 的代数整数为 \(0\)，(a) 的推论，在 `Lib/General/NumberTheory/SUnitsAndClassNumber.lean`，用于 `New/Spanning/` 中的计数）。
- Liu，*The Rhythm of Primes*，§7.1，定义 7.1 与命题 7.4，第 24 页。
