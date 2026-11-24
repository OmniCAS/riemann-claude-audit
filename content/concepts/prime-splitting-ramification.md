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

这条路线的可除性落在 \(\mathbb Q(\sqrt{-d})\) 中惯性的素数 \(p\) 上：\(p\mathcal O_K\) 是素理想，剩余域是 \(\mathbb F_{p^2}\)，复共轭在剩余域上诱导 \(x\mapsto x^p\)。惯性素数在权 \(a\) 处的信用 \(ap/(p^2-1)\) 来自这一点（[[inert-prime-credit]]、[[formal-groups-height]]）。\(\mathbb Q(\sqrt{-d})\) 中唯一分歧的素数是 \(d\)（\(-d\equiv1\pmod4\)，所以 \(2\) 不分歧），它在[[inert-prime-identity|惰性素数恒等式]]里单独贡献一项 \(\log d\sum_i(a/d^i-w)_+\)；分裂的素数系数为零。在宿主域这样的 Galois 数域中，由命题 (b) 与下一页，一个不分歧素数的分解只取决于它的 Frobenius 元的阶（[[decomposition-inertia-groups]]）。记账中的有限位就是这些素理想，素理想 \(\mathfrak P\) 处的可除性按 \(\log N(\mathfrak P)=f\log p\) 计入次数（[[arakelov-degree]]）。

## 出处

- Neukirch 1999；Marcus 1977（分歧指数与剩余次数，\(\sum e_if_i=n\)，Galois 情形的传递性，Dedekind–Kummer 定理）。
- Mathlib：`Ideal.sum_ramification_inertia`、`Ideal.ramificationIdx`、`Ideal.inertiaDeg`。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/DataHost.lean`（`primeClass`：素数按在 \(\mathbb Q(\sqrt{-d})\) 中分裂或惯性、以及是否为宿主域的分歧素数分类）。
