## 内容

设 \(K\) 是次数为 \(n\) 的数域，\(p\) 是素数。在 Dedekind 整环 \(\mathcal O_K\) 中（[[ring-of-integers]]）
\[
p\mathcal O_K=\mathfrak p_1^{e_1}\cdots\mathfrak p_g^{e_g},
\]
\(\mathfrak p_i\) 两两不同。\(e_i\) 称为 \(\mathfrak p_i\) 的**分歧指数**（ramification index），\(f_i=[\mathcal O_K/\mathfrak p_i:\mathbb F_p]\) 称为**剩余次数**（residue degree），于是 \(N(\mathfrak p_i)=p^{f_i}\)。若某个 \(e_i>1\)，称 \(p\) 在 \(K\) 中**分歧**；若 \(g=n\)（从而一切 \(e_i=f_i=1\)），称 \(p\) **完全分裂**；若 \(p\mathcal O_K\) 本身是素理想（\(g=1\)，\(e_1=1\)，\(f_1=n\)），称 \(p\) **惯性**。由 Dedekind 定理，分歧的素数恰是判别式 \(d_K\) 的素因子，只有有限多个（[[discriminant-different]]）。

命题。(a) \(\sum_{i=1}^ge_if_i=n\)。

(b) 若 \(K/\mathbb Q\) 是 Galois 扩张，则 \(\operatorname{Gal}(K/\mathbb Q)\) 在 \(\mathfrak p_1,\dots,\mathfrak p_g\) 上的作用是传递的；因此一切 \(e_i\) 相等、一切 \(f_i\) 相等，记作 \(e,f\)，并且 \(efg=n\)。

(c)（Dedekind–Kummer）设 \(\mathcal O_K=\mathbb Z[\alpha]\)（或只要 \(p\nmid[\mathcal O_K:\mathbb Z[\alpha]]\)），\(\alpha\) 的极小多项式 \(h\) 模 \(p\) 分解为 \(\bar h=\prod_i\bar h_i^{e_i}\)，\(\bar h_i\) 是两两不同的首一不可约多项式，\(h_i\) 是它们的整系数提升。则 \(\mathfrak p_i=(p,h_i(\alpha))\) 两两不同，\(p\mathcal O_K=\prod\mathfrak p_i^{e_i}\)，\(f_i=\deg\bar h_i\)。

## 证明

(a)：理想的范数是乘性的，\(N(p\mathcal O_K)=\#(\mathcal O_K/p\mathcal O_K)=p^n\)，而右边是 \(\prod_iN(\mathfrak p_i)^{e_i}=p^{\sum e_if_i}\)。

(b)：设 \(\mathfrak q\) 是 \(p\) 上的素理想，但不等于任何 \(\sigma(\mathfrak p_1)\)。由中国剩余定理取 \(x\in\mathcal O_K\)，使 \(x\in\mathfrak q\)，并且 \(x\equiv1\) 模每个 \(\sigma(\mathfrak p_1)\)。则 \(N_{K/\mathbb Q}(x)=\prod_\sigma\sigma(x)\) 属于 \(\mathfrak q\cap\mathbb Z=p\mathbb Z\subset\mathfrak p_1\)，所以某个 \(\sigma(x)\in\mathfrak p_1\)，即 \(x\in\sigma^{-1}(\mathfrak p_1)\)，与 \(x\) 的取法矛盾。\(\sigma\) 保持 \(p\mathcal O_K\)，所以把 \(\mathfrak p_i\) 的指数与剩余域都搬到 \(\sigma(\mathfrak p_i)\) 上；再由 (a) 得 \(efg=n\)。(c) 的证明见出处所列的教材。∎

## 例子

\(K=\mathbb Q(\sqrt{-23})\)，\(\mathcal O_K=\mathbb Z[\alpha]\)，\(\alpha^2-\alpha+6=0\)（[[quadratic-fields]]）。模 \(2\)，\(x^2+x=x(x+1)\)，所以 \(2=\mathfrak p\bar{\mathfrak p}\) 分裂，\(\mathfrak p=(2,\alpha)\)；模 \(3\)，\(x^2-x=x(x-1)\)，\(3\) 也分裂。模 \(5\)，\(x^2-x+1\) 的判别式 \(-3\equiv2\) 不是平方，多项式不可约，\(5\) 惯性，\(\mathcal O_K/5\mathcal O_K\cong\mathbb F_{25}\)。模 \(23\)，\(x^2-x+6\equiv(x-12)^2\)（\(144=6\cdot23+6\)），\(23=\mathfrak p_{23}^2\) 分歧。这些结果都由 \(\chi_{-23}(p)\) 读出（[[quadratic-character-field]]）。

Galois 的情形：\(K=\mathbb Q(\sqrt{-3},\sqrt{-23})\)，\(n=4\)，三个二次子域是 \(\mathbb Q(\sqrt{-3})\)、\(\mathbb Q(\sqrt{-23})\)、\(\mathbb Q(\sqrt{69})\)。\(p=13\) 在三个子域中都分裂，所以 \(e=f=1\)，\(g=4\)。\(p=5\) 在 \(\mathbb Q(\sqrt{-3})\) 与 \(\mathbb Q(\sqrt{-23})\) 中惯性，在 \(\mathbb Q(\sqrt{69})\) 中分裂（\((69/5)=(4/5)=1\)），所以 \(e=1\)，\(f=2\)，\(g=2\)。\(p=3\) 在 \(\mathbb Q(\sqrt{-3})\) 中分歧，在 \(\mathbb Q(\sqrt{-23})\) 中分裂，所以 \(e=2\)，\(f=1\)，\(g=2\)。\(p=23\) 在 \(\mathbb Q(\sqrt{-23})\) 中分歧，在 \(\mathbb Q(\sqrt{-3})\) 中惯性（\((-3/23)=-1\)），所以 \(e=2\)，\(f=2\)，\(g=1\)。每种情形都有 \(efg=4\)。

## 在本问题中的作用

主线把这一页用于 \(K=\mathbb Q(\sqrt{-d})\) 与 \(E=K(\zeta)\)。在 \(K\) 中，奇素数 \(p\neq d\) 按 \((p/d)=1\) 或 \(-1\) 分裂或惯性，\(2\) 分裂，\(d\) 分歧；惯性素数的剩余域是 \(\mathbb F_{p^2}\)。素数和的权 \(1-\chi_K(p^i)\) 在 \(p\) 惯性且 \(i\) 为奇数时是 \(2\)，在 \(p=d\) 时是 \(1\)，在其余情形是 \(0\)：只有不分裂的素数（即惰性的素数与 \(d\)）计入（[[quadratic-fields]]、[[total-remainder]]）。在 Galois 扩张 \(E/\mathbb Q\) 中，不整除 \(q_1d\) 的素数不分歧，由命题 (b)，它之上的素理想个数乘以剩余次数等于 \([E:\mathbb Q]\)，而剩余次数是 Frobenius 元的阶；对惯性素数 \(p\)，剩余域有 \(p^{\operatorname{lcm}(o,2)}\) 个元素，\(o\) 是 \(-p\) 在 \((\mathbb Z/q_1)^\times\) 中的阶（[[decomposition-inertia-groups]]、[[prime-decomposition-e]]）。数据中的素数 \(p_0,p_1,N\equiv1\pmod{q_2^2}\) 都 \(\equiv1\pmod{q_1d}\)，在 \(E\) 中完全分裂；\(p_i\) 之上的 \(2f\) 个素理想中恰有一半含 \(\pi_M\)，它们是选定位（[[chosen-places]]）。复合提升在不分裂的素数处的可除性在这些素数之上的素理想处取得（[[valuation-non-split]]）。

## 出处

- Neukirch 1999；Marcus 1977（分歧指数与剩余次数，\(\sum e_if_i=n\)，Galois 情形的传递性，Dedekind–Kummer 定理）。
- Mathlib：`Ideal.sum_ramification_inertia`、`Ideal.ramificationIdx`、`Ideal.inertiaDeg`。
- Lean，在提交 `72fead10` 处对照：`New.FinPlace.q_eq_pow_inertiaDeg`、`New.QuadField.span_eq_or_exists_span_eq_mul` 与 `New.QuadField.prime_inert_or_eq_mul`（在 \(K\) 中，\(p\) 惯性，或者是两个次数为 \(1\) 的素理想之积），在 `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`；`New.Parameters.exists_gal_smul_mem_iff`（\(\operatorname{Gal}(E/\mathbb Q)\) 在 \(p\) 之上的素理想上传递）、`New.Parameters.exists_smul_eq_or_star`、`New.Parameters.q_eq_pow_orderOf_frobElem`、`New.Parameters.intValuation_natCast_eq_exp_neg_one`、`New.Parameters.q_eq_pow_lcm_of_inert`，在 `New/Derivatives/Field/PrimeDecomposition.lean`；`New.Parameters.q_eq_of_modEq_one` 与 `New.Parameters.nonempty_infinitePlace_equiv_finPlace`（在 `New/Derivatives/Field/WeilData.lean`）；`New.Data.IsChosen`（在 `New/Derivatives/Field/ChosenPlaces.lean`）。
- Liu，*The Rhythm of Primes*，§10.2，命题 10.5、推论 10.6 与命题 10.7，第 42 页；§10.4，引理 10.13，第 44 页。
