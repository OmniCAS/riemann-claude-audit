## 定义

设 \(L/K\) 是 Galois 扩张，次数可以无限。对 \(L/K\) 的每个有限 Galois 子扩张 \(M/K\)，限制给出满同态 \(\operatorname{Gal}(L/K)\to\operatorname{Gal}(M/K)\)，合起来是群同构
\[
\operatorname{Gal}(L/K)\xrightarrow{\ \sim\ }\varprojlim_{M}\operatorname{Gal}(M/K).
\]
给每个有限群离散拓扑，右边取乘积拓扑的子空间拓扑；搬到左边的拓扑称为 **Krull 拓扑**（Krull topology），单位元的开邻域基是子群 \(\operatorname{Gal}(L/M)\)。于是 \(\operatorname{Gal}(L/K)\) 是**射有限群**（profinite group）：紧、Hausdorff、完全不连通。

固定代数闭包 \(\bar K\)（\(K\) 的特征为 \(0\)）。\(K\) 的**绝对 Galois 群**（absolute Galois group）是 \(G_K=\operatorname{Gal}(\bar K/K)\)。设 \(K\) 是数域，\(S\) 是有限位的有限集，\(K_S\subset\bar K\) 是在 \(S\) 之外的有限位处都不分歧的最大扩张，记 \(G_{K,S}=\operatorname{Gal}(K_S/K)\)。这里 \(S\) 只含有限位，在无穷位处不加条件：实位可以变成复位。等价地，\(G_{K,S}\) 是 \(G_K\) 除以 \(S\) 之外各位的惯性群所生成的闭正规子群得到的商。

对有限位 \(v\)，取 \(\bar K\) 上的一个位 \(\bar v\mid v\)。分解群 \(D_{\bar v}=\{\sigma\in G_K:\sigma\bar v=\bar v\}\) 同构于局部域的绝对 Galois 群 \(G_{K_v}\)，惯性群 \(I_{\bar v}\) 是其中在剩余域上作用平凡的部分，\(D_{\bar v}/I_{\bar v}\cong\operatorname{Gal}(\bar{\mathbb F}_v/\mathbb F_v)\cong\widehat{\mathbb Z}\) 由 Frobenius \(x\mapsto x^{Nv}\) 拓扑生成（[[decomposition-inertia-groups]]）。换一个 \(\bar v\)，三者一起共轭。\(v\notin S\) 时 \(I_{\bar v}\) 在 \(G_{K,S}\) 中的像平凡，于是 \(\operatorname{Frob}_v\in G_{K,S}\) 在共轭的意义下确定。

定理（无限 Galois 理论的基本定理）。\(H\mapsto L^H\) 是 \(\operatorname{Gal}(L/K)\) 的闭子群与 \(L/K\) 的中间域之间的反序双射，逆映射是 \(F\mapsto\operatorname{Gal}(L/F)\)。开子群恰好对应 \(K\) 的有限扩张；闭正规子群对应 Galois 子扩张，并且 \(\operatorname{Gal}(L/K)/\operatorname{Gal}(L/F)\cong\operatorname{Gal}(F/K)\)。

## 证明

对中间域 \(F\)，\(\operatorname{Gal}(L/F)=\bigcap_{x\in F}\{\sigma:\sigma x=x\}\)。每个 \(\{\sigma:\sigma x=x\}\) 是开子群 \(\operatorname{Gal}(L/M_x)\)（\(M_x\) 是 \(K(x)\) 的 Galois 闭包）的陪集之并，所以是闭的，\(\operatorname{Gal}(L/F)\) 也是闭的。\(L^{\operatorname{Gal}(L/F)}=F\)：若 \(x\notin F\)，在包含 \(x\) 的某个有限 Galois 子扩张 \(M\) 上用有限 Galois 理论，得到 \(\operatorname{Gal}(M/M\cap F)\) 中移动 \(x\) 的元素，再把它提升到 \(\operatorname{Gal}(L/F)\)：由有限 Galois 理论的平移定理，限制给出同构 \(\operatorname{Gal}(MF/F)\cong\operatorname{Gal}(M/M\cap F)\)，而由逆极限的描述，\(\operatorname{Gal}(L/F)\) 到有限 Galois 子扩张 \(MF/F\) 的限制是满的。

反过来，设 \(H\) 闭，\(F=L^H\)，显然 \(H\subseteq\operatorname{Gal}(L/F)\)。取 \(\sigma\in\operatorname{Gal}(L/F)\) 与它的基本开邻域 \(\sigma\operatorname{Gal}(L/M)\)。\(H\) 在 \(\operatorname{Gal}(M/K)\) 中的像 \(H_M\) 的固定域是 \(M\cap F\)，由有限 Galois 理论 \(H_M=\operatorname{Gal}(M/M\cap F)\ni\sigma|_M\)，所以这个邻域与 \(H\) 相交。于是 \(\sigma\) 在 \(H\) 的闭包中，即 \(\sigma\in H\)。开子群由紧性有有限指数，对应有限扩张；其余断言与有限情形相同。

## 例子

\(\operatorname{Gal}(\bar{\mathbb F}_p/\mathbb F_p)\cong\widehat{\mathbb Z}\)，由 Frobenius \(\varphi\) 拓扑生成。子群 \(\langle\varphi\rangle\cong\mathbb Z\) 不是闭的，它的固定域是 \(\mathbb F_p\)，与整个群的固定域相同：基本定理只对闭子群成立。

分圆特征。\(G_{\mathbb Q}\) 作用在 \(\ell\) 的幂次单位根上，\(\sigma(\zeta)=\zeta^{\chi_\ell(\sigma)}\)，给出连续满同态 \(\chi_\ell\colon G_{\mathbb Q}\to\mathbb Z_\ell^\times\)，它经过 \(G_{\mathbb Q,\{\ell\}}\) 分解（[[cyclotomic-fields]]）。对 \(p\ne\ell\)，\(\chi_\ell(\operatorname{Frob}_p)=p\)。取 \(\ell=3\)：\(\mathbb Z_3^\times/(1+9\mathbb Z_3)\cong(\mathbb Z/9)^\times\) 是 \(6\) 阶循环群，这个商对应的子扩张是 \(\mathbb Q(\zeta_9)\)；\(\operatorname{Frob}_2\) 映到 \(2\bmod9\)，它的阶是 \(6\)，所以 \(2\) 在 \(\mathbb Q(\zeta_9)\) 中惰性。

## 在本问题中的作用

定理 C 的同余一侧（[第 59–68 章](#/book/gal-bg-cohomology)）在 \(\mathbb Q\) 的一个取定的代数闭包 \(\Omega\) 中工作。Galois 群取成作用在 \(\Omega/K\) 上、稳定子为开子群的射有限群，这同时涵盖 \(\operatorname{Gal}(\Omega/K)\) 与它的闭子群（作用在各自的固定域上）；基本定理以“中间域与闭子群一一对应，次数等于指标”的形式证明。位是 \(\Omega\) 的赋值子环，分解群、惯性群与 Frobenius 元按上面的定义：Frobenius 元是稳定这个赋值环、在剩余域上作用为 \(x\mapsto x^{q}\) 的元素，只在惯性群的意义下确定。用到它们的地方有：辅助素数处驯顺惯性的生成元与 Frobenius 元之间的线性关系（[[ties]]）；Tate 扭中的分圆特征与按复共轭分出的偶类、奇类（[[even-odd-classes]]）；附于定号酉群特征形式的 Galois 表示，它只对“大多数” Frobenius 元与 Hecke 多项式相符（[[galois-reps-definite-unitary]]）。

## 出处

- Neukirch 1999（无限 Galois 理论与 Krull 拓扑）；Neukirch–Schmidt–Wingberg 2008（\(G_{K,S}\)、分解群与惯性群）。
- Lean（提交 `72fead10`）：`Lib/ClassField/Places/ProfiniteGalois.lean`（`New.fixedFieldOf_fixingSubgroup`、`New.fixingSubgroup_fixedFieldOf`、`New.finrank_fixedFieldOf`：抽象射有限群的 Galois 对应）；`Lib/ClassField/Places/GaloisDefs.lean`（`New.IsProGalois`、`New.decompGroup`、`New.inertiaGroup`、`New.IsFrob`、`New.cyclotomicChar`）；`New/Congruences/Selmer/AuxiliaryPrimes.lean`（`New.Selmer.tieRelations`）。
- Liu，*The Rhythm of Primes*，附录 B.22，第 479 页；§43.2，第 425–426 页。
