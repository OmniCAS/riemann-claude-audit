## 定义

设 \(N\ge3\)，\(\zeta_N\) 是本原 \(N\) 次单位根。\(\mathbb Q(\zeta_N)\) 称为**分圆域**（cyclotomic field）。\(\zeta_N\) 的极小多项式是分圆多项式 \(\Phi_N\)，次数 \(\varphi(N)\)，整数环是 \(\mathbb Z[\zeta_N]\)。\(\mathbb Q\) 的有限扩张称为**交换域**（abelian field），如果它是 Galois 扩张且 Galois 群交换。

定理 1。(a) \(a\mapsto\sigma_a\)，\(\sigma_a(\zeta_N)=\zeta_N^a\)，给出同构 \((\mathbb Z/N)^\times\cong\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\)；复共轭是 \(\sigma_{-1}\)，它的固定域是最大实子域 \(\mathbb Q(\zeta_N)^+=\mathbb Q(\zeta_N+\zeta_N^{-1})\)，次数 \(\varphi(N)/2\)。

(b)（分解律）设 \(N=p^kN'\)，\(p\nmid N'\)。则 \(p\) 的惯性群是 \(\{\sigma_a:a\equiv1\pmod{N'}\}\cong(\mathbb Z/p^k)^\times\)，分歧指数是 \(\varphi(p^k)\)；Frobenius 模惯性群是 \(\sigma_a\)，\(a\equiv p\pmod{N'}\)，剩余次数是 \(p\) 模 \(N'\) 的阶。特别地 \(p\nmid N\) 时 \(p\) 不分歧，\(\operatorname{Frob}_p=\sigma_p\)。

定理 2（子域与特征）。\(\mathbb Q(\zeta_N)\) 的子域 \(E\) 与 \((\mathbb Z/N)^\times\) 的子群 \(U\) 一一对应，\(E\) 是 \(\{\sigma_a:a\in U\}\) 的固定域，\(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/N)^\times/U\)。\(\operatorname{Gal}(E/\mathbb Q)\) 的特征就是在 \(U\) 上平凡的模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]；对每个这样的 \(\psi\)，诱导它的[[primitive-character-conductor|本原特征]] \(\chi_\psi\) 在素数 \(p\) 处的值等于 [[decomposition-inertia-groups]] 中 (d) 的惯性陪集平均，并且
\[
\zeta_E(s)=\prod_{\psi}L(s,\chi_\psi),\qquad|d_E|=\prod_\psi\mathfrak f(\chi_\psi),
\]
其中 \(\mathfrak f\) 是导子（导子–判别式公式）。\(E\) 全实当且仅当 \(-1\in U\)；否则 \(E\) 全复，从而是 [[cm-fields|CM 域]]。

定理 3（Kronecker–Weber）。\(\mathbb Q\) 的每个交换域都含于某个分圆域。

## 证明

定理 1 (a)：\(\sigma\) 由 \(\sigma(\zeta_N)=\zeta_N^a\) 决定，\(a\) 与 \(N\) 互素，所以 \(\sigma\mapsto a\) 是单的群同态；\(\Phi_N\) 在 \(\mathbb Q\) 上不可约，所以它是满射。不可约性的证明见出处所列的教材。(b) 在 \(p\nmid N\) 的情形：在 \(\mathbb Z[\zeta_N]\) 中 \(\sigma_p(x)\equiv x^p\pmod p\)，因为 \(\sigma_p\bigl(\sum c_i\zeta^i\bigr)=\sum c_i\zeta^{pi}\equiv\bigl(\sum c_i\zeta^i\bigr)^p\)；\(p\nmid N\) 时 \(\Phi_N\) 模 \(p\) 无重根，\(p\) 不分歧，所以 \(\sigma_p\) 就是 Frobenius 元。一般情形由 \(\mathbb Q(\zeta_N)=\mathbb Q(\zeta_{p^k})\mathbb Q(\zeta_{N'})\) 与 \(p\) 在 \(\mathbb Q(\zeta_{p^k})\) 中完全分歧得到。定理 2 是 Galois 对应与特征的对偶；乘积公式比较 Euler 因子即得。定理 3 的证明用到类域论或局部的论证（[[global-class-field-theory]]）。∎

## 例子

主线的域的一个小模型：\(q_1=16\)，\(d=7\)，\(K=\mathbb Q(\sqrt{-7})\)，\(E=K(\zeta_{16})\)。由 Gauss 和，\(\sqrt{-7}=\sum_{a\bmod7}(a/7)\zeta_7^a\in\mathbb Q(\zeta_7)\)，所以 \(E\subset\mathbb Q(\zeta_{112})\)，它对应的子群是
\[
U=\Bigl\{a\bmod112:\ a\equiv1\pmod{16},\ \Bigl(\frac a7\Bigr)=1\Bigr\},
\]
\(|U|=3\)，\(\varphi(112)=48\)，所以 \([E:\mathbb Q]=16\)，并且 \(a\mapsto(a\bmod16,(a/7))\) 给出 \(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/16)^\times\times\{\pm1\}\)。由于 \(\mathbb Q(\zeta_{16})\cap\mathbb Q(\zeta_7)=\mathbb Q\)，\(\Phi_{16}\) 在 \(K\) 上不可约，\(\operatorname{Gal}(E/K)\cong(\mathbb Z/16)^\times\)。复共轭是 \((-1,-1)\)；\(-1\notin U\)，所以 \(E\) 是 CM 域。由定理 1，\(p\nmid14\) 的 Frobenius 是 \((p\bmod16,(p/7))\)。例如 \(p=3\)：\((3/7)=-1\)，\(3\) 在 \(K\) 中惯性，\(\operatorname{Frob}_3=(3,-1)\)；\(3\) 模 \(16\) 的阶是 \(4\)，所以剩余次数是 \(\operatorname{lcm}(4,2)=4\)，\(3\) 在 \(E\) 中分成 \(16/4=4\) 个素理想。写成 \(\operatorname{Gal}(E/K)\) 的元素与复共轭的复合，\(\operatorname{Frob}_3=g_{-3}\circ c\)，其中 \(g_{-3}(\zeta_{16})=\zeta_{16}^{-3}=\zeta_{16}^{13}\)：这正是主线中惰性素数的 Frobenius 元 \((-p,-1)\) 的形状（[[decomposition-inertia-groups]]）。\(p=113\equiv1\pmod{112}\) 在 \(E\) 中完全分裂。按定理 2，\(E\) 的十六个特征是模 \(16\) 的八个特征 \(\xi\) 与 \(\xi\chi_{-7}\)，\(\zeta_E(s)=\prod_\xi L(s,\xi^*)L(s,\xi^*\chi_{-7})\)，导子–判别式公式给出 \(|d_E|=2^{48}\cdot7^8\)（[[discriminant-different]]）。

## 在本问题中的作用

主线的域 \(E=K(\zeta)\) 是 \(\mathbb Q(\zeta_{q_1d})\) 的子域，形状与上面的例子相同：\(q_1=q_0T\) 与 \(d\) 互素，\(q_1\) 阶分圆多项式在 \(K\) 上不可约，\(\operatorname{Gal}(E/K)\cong(\mathbb Z/q_1)^\times\)，类 \(a\) 对应 \(\zeta\mapsto\zeta^a\)；\(E\) 的单位根都是 \(\zeta\) 的幂（[[sizes-of-data]]）。所以不需要 Kronecker–Weber 定理：Galois 群、Frobenius 元与素数的分解都由定理 1 从 \((\mathbb Z/q_1)^\times\times\{\pm1\}\) 读出（[[prime-decomposition-e]]）。无穷位与 \((\mathbb Z/q_1)^\times\) 的元素一一对应，权按位在模 \(q_0\) 的类分配：a-位是类为 \(1\) 的位，b-位取自类为 \(-1\) 的位。\(T\) 的素因子都整除 \(q_0\)，所以 \(\Phi_{q_1}(X)=\Phi_{q_0}(X^T)\)，\(f=\varphi(q_1)=T\varphi(q_0)\)，类为 \(1\) 的位恰有 \(T\) 个。惰性素数 \(p\) 是例外的，只有当某个位 \(-p^e\)（\(e\) 为奇数）是 a-位。完整的条件是：\(p\not\equiv\pm1\pmod m\)（\(m\) 是提升的个数），并且 \(-p\) 在 \((\mathbb Z/q_0)^\times\) 中的阶 \(o\) 是奇数且至多为 \(\mathfrak r\)，\(\mathfrak r\) 是使 \(p^{\mathfrak r}\ge m\) 的最小整数。阶为奇数，等价于有奇数 \(e\) 使位 \(-p^e\) 的类为 \(1\)，此时可取 \(e=o\)（[[exceptional-marked-primes]]）。

## 出处

- Washington 1997（分圆域的 Galois 群与分解律，交换域与 Dirichlet 特征的对应，导子–判别式公式，Kronecker–Weber 定理）；Neukirch 1999。
- Mathlib：`IsCyclotomicExtension`、`IsPrimitiveRoot.autToPow`、`Polynomial.cyclotomic.irreducible_rat`。
- Lean，在提交 `72fead10` 处对照，文件 `New/Reduction/Data/FieldsAndPlaces.lean`：`New.Parameters.irreducible_cyclotomic`（\(q_1\) 阶分圆多项式在 \(K\) 上不可约）、`New.Parameters.toCycloField`（\(E\) 嵌入 \(\mathbb Q(\zeta_{q_1d})\)）、`New.Parameters.expand_towerDeg_cyclotomic`（\(\Phi_{q_1}(X)=\Phi_{q_0}(X^T)\)）、`New.Parameters.card_placeClass_eq_one_eq_towerDeg`、`New.Parameters.exists_zeta_pow_eq`（单位根都是 \(\zeta\) 的幂）；`New.IsFrob.cyclotomicCharMod_eq` 与 `New.cyclotomicCharMod_surjective`（Frobenius 在单位根上的作用，分圆特征是满射；在 `Lib/ClassField/Places/DecompositionCyclotomic.lean`）。
- Liu，*The Rhythm of Primes*，§8.2，命题 8.3，第 29 页。
