## 陈述

关于素数分布有下面两条经典定理（[[global-class-field-theory]]、[[linnik-theorem]]）。

**定理 1**（Chebotarev 密度定理）。设 \(L/F\) 是数域的有限 Galois 扩张，\(C\subset\operatorname{Gal}(L/F)\) 在共轭下稳定。在 \(L\) 中不分歧、Frobenius 落在 \(C\) 中的素位的 Dirichlet 密度（也是自然密度）是 \(\#C/[L:F]\)。剩余次数大于 \(1\) 的素位的密度为零，所以对每个 \(g\in\operatorname{Gal}(L/F)\) 与有限素位集 \(S\)，存在 \(v\notin S\)，在 \(L\) 中不分歧，在 \(\mathbb Q\) 上的剩余次数为 \(1\)，并且 \(v\) 之上某个素位的 Frobenius 等于 \(g\)。用 \(G_F\) 的语言：对开正规子群 \(U\subset G_F\)、\(g\in G_F\) 与有限素位集 \(A\)，存在 \(v\notin A\)，在 \(\mathbb Q\) 上的剩余次数与分歧指数都为 \(1\)，\(v\) 之上某个素位的惯性群含于 \(U\)，Frobenius \(\sigma\) 满足 \(\sigma g^{-1}\in U\)。

**定理 2**（Linnik）。存在 \(C,A>0\)，使对一切 \(q\ge1\) 与 \(\gcd(a,q)=1\)，满足 \(p\equiv a\pmod q\) 的最小素数 \(p\le Cq^{A}\)。

### 主线所用的形式

主线只证明并使用 Chebotarev 定理的存在形式：设 \(W\) 是数域 \(K\) 的绝对 Galois 群中的非空开集，\(S\) 是有限素位集，则有 \(v\notin S\)，其范数是素数（即在 \(\mathbb Q\) 上剩余次数为 \(1\)），以及 \(v\) 之上的一个位，使这个位处的每个算术 Frobenius 都落在 \(W\) 中。它不给出密度的值。证明用 Deuring 的约化化归到循环扩张，再由类域论的第二不等式得到，第二不等式来自 Hecke \(L\) 函数给出的一次素位的密度（[[lit-global-artin-reciprocity]]、[[lit-hecke-tate-functional-equation]]）。

## 例子

取 \(F=\mathbb Q\)，\(L=\mathbb Q(\zeta_8)\)，\(\operatorname{Gal}(L/\mathbb Q)\cong(\mathbb Z/8)^\times\)，奇素数 \(p\) 的 Frobenius 是 \(p\bmod8\)。取 \(g=7\)、\(S=\varnothing\)：定理 1 的存在形式要求一个 \(p\equiv7\pmod8\)，最小的是 \(7\)；若 \(S=\{7\}\)，下一个是 \(23\)。每个剩余类的密度都是 \(\tfrac14\)，这是密度定理的内容，存在形式不说。

定理 2 在 \(q=8\)、\(a=7\) 时给出最小素数 \(7\le C\cdot8^{A}\)；已知可取 \(A=5\)，这里的 \(p\) 当然远小于界。

## 在本问题中的作用

主线在定理 C 的 Galois 一侧用 Chebotarev 定理的存在形式选取辅助素位：Selmer 数据中的辅助素数，带一个接近给定元素的 Frobenius 元与一个来自理想元类特征的反分圆特征（[[selmer-data-tied]]）；三角中带规定 Frobenius 的 Taylor–Wiles 位（[[triangle-primes]]）；奇类的界中检测余循环的点（[[odd-class-bound]]）。定酉群特征形式的 Galois 表示只对“大多数 Frobenius”与 Hecke 多项式相符，这个说法的意义也来自它：在一个稠密的 Frobenius 集合上成立（[[galois-rep-in-lib]]）。主线不用 Linnik 定理。

## 出处

- Chebotarev 1926；Neukirch 1999（Chebotarev 密度定理，Dirichlet 密度）；Milne，*Class Field Theory*，VIII 7.4（Deuring 的约化）；Stevenhagen–Lenstra 1996；Linnik 1944；Xylouris 2011（Linnik 常数 \(5\)）。
- Lean（提交 `72fead10`）：`Lib/ClassField/Global/Chebotarev.lean`（`New.chebotarev`：存在形式）；`Lib/ClassField/Global/AlbertBrauerHasseNoether.lean`（`New.second_inequality`）；用在 `New/Congruences/Selmer/AuxiliaryPrimes.lean`（`New.Selmer.exists_isAuxPrimeDataAt`）。
- Liu，*The Rhythm of Primes*，附录 B.22，定理 B.35 (d)，第 479 页；§43.2，第 425 页。
