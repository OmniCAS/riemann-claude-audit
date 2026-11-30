## 内容

\(\mathbb Q\) 关于 \(p\) 进绝对值的完备化是 **\(p\) 进数域** \(\mathbb Q_p\)（[[places-completions]]）；\(\mathbb Z_p=\{x:|x|_p\le1\}\cong\varprojlim\mathbb Z/p^k\) 是它的赋值环，每个 \(x\in\mathbb Q_p^\times\) 唯一地写成 \(p^ku\)，\(u\in\mathbb Z_p^\times\)。**非阿基米德局部域**是 \(\mathbb Q_p\) 的有限扩张 \(F\)（或 \(\mathbb F_q((t))\)，本书不用）。它的整数环 \(\mathcal O_F=\{|x|\le1\}\) 是离散赋值环，极大理想 \(\mathfrak p_F=(\varpi)\) 由**一致化元** \(\varpi\) 生成，剩余域 \(k_F=\mathcal O_F/\mathfrak p_F\) 是有限域；\(p\mathcal O_F=\mathfrak p_F^{e}\)，\([k_F:\mathbb F_p]=f\)，\(ef=[F:\mathbb Q_p]\)。

命题。(a)（Hensel 引理）设 \(h\in\mathcal O_F[X]\)，\(a\in\mathcal O_F\)，\(|h(a)|<|h'(a)|^2\)。则 \(h\) 有唯一的根 \(b\) 满足 \(|b-a|<|h'(a)|\)。特别地，\(p\) 为奇数时 \(u\in\mathbb Z_p^\times\) 是平方当且仅当 \(u\bmod p\) 是平方；\(u\in\mathbb Z_2^\times\) 是平方当且仅当 \(u\equiv1\pmod8\)。

(b) 对每个 \(f\ge1\)，\(F\) 有唯一的 \(f\) 次**非分歧扩张** \(F(\zeta_{|k_F|^f-1})\)，它的剩余域是 \(k_F\) 的 \(f\) 次扩张，Galois 群是由 Frobenius（剩余域上 \(x\mapsto x^{|k_F|}\) 的提升）生成的 \(f\) 阶循环群。

(c) 对二次扩张 \(E/F\)，范数群 \(N(E^\times)\) 在 \(F^\times\) 中的指数是 \(2\)。若 \(E/F\) 非分歧，则 \(x\in F^\times\) 是范数当且仅当 \(v_F(x)\) 是偶数。

## 证明

(a)：Newton 迭代 \(a_{k+1}=a_k-h(a_k)/h'(a_k)\) 满足 \(|h(a_{k+1})|\le|h(a_k)|^2/|h'(a)|^2\)，收敛到根；唯一性由 \(h(b)-h(b')=(b-b')(h'(a)+\cdots)\) 得到。对 \(h=X^2-u\)：\(p\) 为奇数时 \(|h'(a)|=|2a|=1\)，只需 \(a^2\equiv u\pmod p\)；\(p=2\) 时 \(|h'(a)|^2=\tfrac14\)，需要 \(a^2\equiv u\pmod8\)，而奇数的平方都 \(\equiv1\pmod8\)。

(c) 的非分歧情形：\(F\) 的一致化元 \(\varpi\) 也是 \(E\) 的一致化元，\(N(\varpi)=\varpi^2\)，所以范数的赋值都是偶数。反之，剩余域上的范数 \(k_E^\times\to k_F^\times\)，\(x\mapsto x^{|k_F|+1}\)，是满射；由 (a) 的逐次逼近，每个单位都是单位的范数。于是 \(N(E^\times)=\varpi^{2\mathbb Z}\mathcal O_F^\times\)，指数为 \(2\)。(b) 与 (c) 的一般情形见出处所列的教材；(c) 也是局部类域论的特例（[[global-class-field-theory]]）。∎

## 例子

在 \(K=\mathbb Q(\sqrt{-23})\) 中（[[prime-splitting-ramification]]）。\(p=2\)：\(-23\equiv1\pmod8\)，由 (a) 它是 \(\mathbb Z_2\) 中的平方；逐步提升，\(3^2=9\equiv-23\pmod{32}\)，\(13^2=169\equiv-23\pmod{64}\)。所以 \(K\otimes\mathbb Q_2\cong\mathbb Q_2\times\mathbb Q_2\)，\(2\) 分裂。\(p=7\)：\(-23\equiv5\) 不是模 \(7\) 的平方，\(K_7=\mathbb Q_7(\sqrt{-23})\) 是 \(\mathbb Q_7\) 的非分歧二次扩张，剩余域 \(\mathbb F_{49}\)，整数环是 \(\mathbb Z_7[\zeta_{48}]\)。由 (c)，\(7\) 不是 \(K_7\) 中的范数（赋值为 \(1\)），\(49=N(7)\) 是。\(p=23\)：\(K_{23}=\mathbb Q_{23}(\sqrt{-23})\) 分歧，\(e=2\)，\(f=1\)。

## 在本问题中的作用

主线在两处用到局部域。其一，\(E\) 含 \(5040\) 次本原单位根，所以 \(E/E^+\) 在一切有限位不分歧：在 \(E^+\) 的每个有限位 \(v\)，\(E\otimes_{E^+}E^+_v\) 或者是 \(E^+_v\times E^+_v\)，或者是非分歧二次扩张，不出现分歧的情形（[[cm-fields]]）。定理 B 中的 Siegel 引理与格的计数都对标准 Hermite 格的亏格写出，并以此为前提（[[hermitian-lattices]]、[[proof-of-theorem-b]]）。其二，在 \(K=\mathbb Q(\sqrt{-d})\) 中惯性的素数 \(p\) 处，\(K\otimes\mathbb Q_p\) 是 \(\mathbb Q_p\) 的非分歧二次扩张，它的 Frobenius 在 \(K\) 上就是复共轭；搬到 \(E\) 上，就是同余 \(y^{p^n}\equiv g_{-p^n}(\bar y)\pmod p\)（\(n\) 为奇数），惰性素数处的可除性由它而来（[[decomposition-inertia-groups]]、[[frobenius-congruence-theta]]）。局部域的 Frobenius、惯性与非分歧特征还用在定理 C 的 Galois 表示一侧（[[galois-reps-automorphic]]），\(p\) 进群的光滑表示定义在这些域上（[[smooth-representations]]）。

## 出处

- Serre 1973（\(\mathbb Q_p\)、Hensel 引理与平方的判别）；Serre 1979（局部域、非分歧扩张、范数群）；Neukirch 1999。
- Mathlib：`Padic`、`PadicInt`、`hensels_lemma`。
- Lean，在提交 `72fead10` 处对照：`New.IsLocalGalois`（在 `Lib/ClassField/Places/GaloisDefs.lean`）；`New.IsLocalGalois.frobenius_spec`、`New.IsLocalGalois.of_finite`（\(ef=[k':k]\)）与 `New.existsUnique_unramified_char`，在 `Lib/ClassField/Places/LocalFields.lean`；那里的局部域只要求 Hensel、剩余域有限，不要求完备。`New.HasPrimitiveRoot5040`（在 `Lib/Adelic/Adeles/Basic.lean`）与 `New.differentIdeal_eq_top`（在 `Lib/General/NumberTheory/EmbeddingsAndDifferent.lean`）；`New.Parameters.natCast_dvd_pow_sub_galOfPlaceInt_star`（在 `New/Derivatives/Field/PrimeDecomposition.lean`）；`New.Filling.siegel_lemma`（在 `New/Spanning/RemainingTerms/SiegelLemma.lean`）。
- Liu，*The Rhythm of Primes*，§10.2，推论 10.6，第 42 页。
