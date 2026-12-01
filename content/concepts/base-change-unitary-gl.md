## 陈述

### 函子性

设 \(G,H\) 是数域 \(F\) 上的约化群，\({}^LH\to{}^LG\) 是 \(L\) 群之间的 \(L\) 同态。Langlands 的**函子性**原理预言：对 \(H\) 的每个自守表示 \(\pi\)，存在 \(G\) 的自守表示 \(\Pi\)，几乎所有位处的 Satake 参数是 \(\pi\) 的 Satake 参数经这个同态的像。已经证明的情形包括：沿循环扩张的基变换与自守诱导、酉群到 \(\mathrm{GL}_n\) 的基变换与它的下降，以及 Jacquet–Langlands 对应。

### 扭迹公式与循环基变换

对循环扩张 \(E/F\) 与 \(\operatorname{Gal}(E/F)\) 的生成元 \(\sigma\)，**扭迹公式**比较 \(\mathrm{GL}_n(\mathbb A_E)\rtimes\langle\sigma\rangle\) 上的扭迹与 \(\mathrm{GL}_n(\mathbb A_F)\) 上的迹：几何一侧是扭轨道积分，靠基变换的基本引理与 \(\mathrm{GL}_n(F)\) 的轨道积分匹配；谱一侧于是给出两边自守表示的对应（Arthur–Clozel，[[pretrace-formula]]）。酉群的情形还要用到扭迹公式的稳定化（Labesse，Mok）。

定理（Arthur–Clozel）。设 \(E/F\) 是素数 \(\ell\) 次循环扩张。(a) 对 \(\mathrm{GL}_n(\mathbb A_F)\) 的尖表示 \(\pi\)，存在 \(\mathrm{GL}_n(\mathbb A_E)\) 的自守表示 \(\operatorname{BC}(\pi)\)，在几乎所有位处是局部基变换；非分歧时，在 \(E\) 中惰性的位处它的 Satake 参数是 \(\pi_v\) 的 Satake 参数的 \(\ell\) 次幂，分裂的位处与 \(\pi_v\) 相同。\(\operatorname{BC}(\pi)\) 是尖的，除非 \(\pi\cong\pi\otimes(\eta\circ\det)\) 对 \(E/F\) 的某个非平凡特征 \(\eta\) 成立，那时它是 \(\ell\) 个共轭尖表示的同构和。(b) 满足 \(\Pi^\sigma\cong\Pi\) 的尖表示 \(\Pi\) 都是某个 \(\operatorname{BC}(\pi)\)。

### 酉群与 \(\mathrm{GL}_n\)

定理（弱基变换；Labesse，Mok，Kaletha–Minguez–Shin–White）。设 \(E/F\) 是 CM 扩张，\(U\) 是 \(E/F\) 的 \(n\) 元酉群（Mok 处理拟分裂的情形，Labesse 处理无穷处为离散序列的内形式，包括定号酉群）。对 \(U\) 的自守表示 \(\pi\)（在 Labesse 的情形要求上同调型），存在 \(\mathrm{GL}_n(\mathbb A_E)\) 的自守表示 \(\Pi=\Pi_1\boxplus\dots\boxplus\Pi_r\)，诸 \(\Pi_i\) 是共轭自对偶的离散表示，并且在一切分裂位与 \(\pi\) 非分歧的惰性位处，\(\Pi_w\) 是 \(\pi_v\) 的局部基变换（[[galois-reps-automorphic]]、[[definite-unitary-groups]]）。反过来（下降；Clozel–Harris–Labesse，Labesse），满足符号条件的正则代数共轭自对偶尖表示来自定号酉群，在分裂位与非分歧惰性位处局部匹配。

## 例子

\(n=1\)：基变换是与范数复合，\(\chi\mapsto\chi\circ N_{E/F}\)。

\(n=2\)，\(E=\mathbb Q(i)\)，\(F=\mathbb Q\)。设 \(f\) 是附于 \(y^2=x^3-x\)（导子 \(32\)）的权 \(2\) 新形式，它在 \(\mathbb Q(i)\) 上有复乘，\(\pi_f\cong\pi_f\otimes\chi_4\)，所以 \(\operatorname{BC}(\pi_f)=\chi\boxplus\chi^c\)，\(\chi\) 是 \(\mathbb Q(i)\) 上相应的 Hecke 特征，不是尖的。在惰性素数 \(p\equiv3\pmod4\) 处 \(a_p=0\)，规范化的 Satake 参数是 \(\{i,-i\}\)，平方得 \(\{-1,-1\}\)；另一边 \((p)\) 的准素生成元是 \(-p\)，\(\chi\) 与 \(\chi^c\) 在 \((p)\) 处的规范化值都是 \(-1\)，两边相符。没有复乘的新形式（例如 \(\Delta\)）的基变换是尖的。

## 在本问题中的作用

主线证明并使用定酉群之间沿素数次循环扩张 \(E'/E\) 的弱基变换：对 \(E\) 上定酉群 \(\mathrm U(n)\) 的特征形式 \(f\)，存在 \(E'\) 上 \(\mathrm U(n)\) 的特征形式 \(f'\)，在一个有限集之外是 \(f\) 的弱基变换：在完全分裂并且一个辅助特征平凡的位处 Hecke 多项式相符，驯型保持不变。它由一个扭迹恒等式得到，类和直接比较，不做稳定化，也不到 \(\mathrm{GL}_n\)；只证明存在性，并要求 \(E'/E\) 驯分歧、\(E\) 含足够多的单位根。用它，定酉群特征形式的 Galois 表示的构造经二次基变换化归到分裂情形，在 Galois 群的开子群上得到的表示再粘起来（[[galois-reps-definite-unitary]]）；Hecke 特征的 \(\ell\) 进实现在 \(\ell\) 之上的性质也经基变换化归到分裂位（[[lit-hecke-l-adic-characters]]）。上面关于 \(\mathrm{GL}_n\) 的定理不以这种形式出现。

## 出处

- Langlands 1970（函子性的问题）；Arthur–Clozel 1989（Annals of Math. Studies 120，循环基变换）；Labesse 1999（Astérisque 257）、2011（Changement de base CM et séries discrètes，Cor. 5.3）；Mok 2015（Memoirs AMS 235）；Kaletha–Minguez–Shin–White 2014；Clozel–Harris–Labesse 2011（构造与下降）；Scholze 2013（局部匹配，Prop. 2.1）。
- \(y^2=x^3-x\) 的 Hecke 特征：Silverman 1994（Advanced Topics in the Arithmetic of Elliptic Curves）。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean`（`New.IsWeakBaseChange`、`New.exists_isWeakBaseChange_of_matching`：素数次的弱基变换）；`Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean`（`New.twisted_trace_identity`）；`Lib/GaloisRep/Main/OddRank.lean`（`New.GaloisRep.sphericalCompat_of_odd`：沿弱基变换下降并粘合）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 及其出处说明，第 480 页。
