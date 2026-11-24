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

酉群的局部结构由二次扩张的局部类型决定：对 CM 扩张 \(E/F\) 与 \(F\) 的有限位 \(v\)，\(E\otimes_FF_v\) 或者是 \(F_v\times F_v\)（分裂），或者是非分歧二次扩张（惯性），或者是分歧二次扩张；分裂位处酉群同构于 \(\mathrm{GL}_n(F_v)\)（[[hermitian-spaces]]）。这条路线所用的 CM 扩张在一切有限位不分歧，所以只出现前两种（[[definite-unitary-groups]]）。在 \(\mathbb Q(\sqrt{-d})\) 中惯性的素数 \(p\) 处，整数环的完备化是 \(\mathbb Q_p\) 的非分歧二次扩张的整数环，记作 \(\mathbb Z_{p^2}\)，复共轭在其上作为 Frobenius 作用，复乘椭圆曲线的形式群在这里是高为 \(2\) 的 Lubin–Tate 群，这是惯性素数处信用的来源（[[formal-groups-height]]、[[inert-prime-credit]]）。\(p\) 进群的光滑表示定义在这些域上（[[smooth-representations]]）。局部域的分歧滤链、驯分歧与 Weil 群只在 Galois 一侧用到（[[weil-deligne-representations]]、[[weil-deligne-representations]]）。

## 出处

- Serre 1973（\(\mathbb Q_p\)、Hensel 引理与平方的判别）；Serre 1979（局部域、非分歧扩张、范数群）；Neukirch 1999。
- Mathlib：`Padic`、`PadicInt`、`hensels_lemma`。
