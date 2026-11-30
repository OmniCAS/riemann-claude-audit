有限域上曲线的黎曼猜想有一个初等证明：Stepanov 的辅助函数方法，经 Bombieri 改写后适用于一切曲线。它是这条证明路线自己承认的模型。这一页按五步讲这个证明，用一个可以算的例子说明重数为什么必须便宜、两项误差为什么在 \(\sqrt q\) 处平衡，最后列出这条路线声称在整数上模仿的是哪几样东西。

## 五个步骤

设 \(X\) 是 \(\mathbb F_q\) 上亏格为 \(g\) 的光滑射影曲线，\(q=q_0^2\) 是平方数，\(N\) 是有理点的个数，\(P_0\) 是一个有理点。记 \(L(k)\) 为只在 \(P_0\) 处有至多 \(k\) 阶极点的有理函数的空间；由 [[riemann-roch-curves]]，\(k\ge2g-1\) 时 \(\dim L(k)=k+1-g\)。取特征 \(p\) 的一个幂 \(M\le q\) 与正整数 \(\ell,n\)，使 \(\ell M<q\)。

1. 辅助空间：取 \(L(\ell)\) 中极点阶两两不同的基 \(a_1,\dots,a_r\)，考虑 \(f=\sum_ia_i^Mb_i^q\)，\(b_i\in L(n)\)。因为 \(\ell M<q\)，各项的极点阶不会相消，所以 \(f\) 决定各个 \(b_i\)，这些 \(f\) 构成的空间维数是 \(\dim L(\ell)\cdot\dim L(n)\)。
2. 比较映射：\(\delta(f)=\sum_ia_i^Mb_i\) 是到 \(L(\ell M+n)\) 的线性映射。当 \((\ell+1-g)(n+1-g)>\ell M+n+1-g\) 时，它有非零的核。
3. 重数：取核中的 \(f\neq0\)。在每个有理点 \(P\neq P_0\) 上 \(b_i(P)^q=b_i(P)\)，所以 \(f(P)=\delta(f)(P)=0\)。又因为 \(M\) 是 \(p\) 的幂，\(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\) 是一个 \(M\) 次方，所以 \(f\) 在 \(P\) 处消失到至少 \(M\) 阶。
4. 零点对极点：非零有理函数的零点数（按重数计）等于极点数。\(f\) 的极点只在 \(P_0\)，至多 \(\ell M+nq\) 个，于是 \(M(N-1)\le\ell M+nq\)，即 \(N-1\le\ell+nq/M\)。
5. 选参数：取 \(n=M+2g\)，\(\ell\) 约为 \(gM/(g+1)\)，再取 \(M=q_0=\sqrt q\)，得到 \(N\le q+(2g+1)\sqrt q\) {{status:classical}}。

这样得到的只是点数的上界。对超椭圆曲线，把同一个上界用于它的二次扭曲就得到下界；对一般曲线，下界也可以由覆盖曲线的上界推出。再对所有有限扩张取界，就得到[上一页](#/ideas-why-hard)所说的 \(|\alpha_j|=\sqrt q\)。证明的细节在[有限域上的 Stepanov 方法](#/book/o-stepanov)一章（[[stepanov-method]]、[[bombieri-stepanov]]）。

## 重数必须便宜

在最后一步之前，误差是 \(\ell+2gq/M\)，其中 \(\ell\) 与 \(M\) 同阶：第一项随重数增长，第二项是一次性的代价 \(q\) 除以重数。两者在 \(M=\sqrt q\) 处平衡，指数 \(\tfrac12\) 就是这样来的。若 \(M=1\)，即没有重数，同一个论证只给出 \(N-1\le(2g+1)q+g+1\)，主项已经太大。

关键在第 3 步。Frobenius 使 \(f\) 在每个有理点上与小得多的 \(\delta(f)\) 一致，所以 \(M\) 阶的消失只需付出空间 \(L(\ell M+n)\) 的维数，而不必付出 \(M\) 倍的次数。把一个辅助函数升到 \(M\) 次方并不能代替这一点：例如 \((x^p-x)^m\) 在 \(\mathbb F_p\) 的每一点上消失到 \(m\) 阶，次数却是 \(mp\)，零点与次数同比例增长，什么也没有赢得。整数上的同一现象见[下一页](#/ideas-chebyshev)：一份重构用 Selberg 积分检验过，把 Chebyshev 型论证中的辅助多项式取幂，常数不会超过 \(\log2\)。

## 一个可以算的例子

设 \(f\in\mathbb F_p[x]\) 无平方因子、次数为 \(d\)、在 \(\mathbb F_p\) 中有 \(r\) 个根，\(S\) 是使 \(f(x)\) 为非零平方的 \(x\in\mathbb F_p\) 的个数，\(\chi\) 是 Legendre 符号。则 \(2S=p-r+\sum_x\chi(f(x))\)，而 Weil 对特征和的界 \(|\sum_x\chi(f(x))|\le(d-1)\sqrt p\)（[[weil-bound-character-sums]]）给出 \(S\le p/2+(d-1)\sqrt p/2\) {{status:classical}}。

Stepanov 论证中参数计数的主项可以写成
\[
U(m)=\frac p2+d+\underbrace{\frac{p(d-1)}{2m}}_{A}+\underbrace{\frac{md}{2}}_{B} .
\]
\(A\) 是一次性的次数代价（\(f^{(p-1)/2}\) 的次数约为 \(pd/2\)）除以重数 \(m\)，\(B\) 是 \(m\) 个消失条件的代价，随 \(m\) 增长。\(A+B\) 在 \(m^*=\sqrt{p(d-1)/d}\approx\sqrt p\) 处最小。这是启发式的参数计数，不是定理；常数只是示意，要紧的只是 \(c_1/m+c_2m\) 的形状与平衡点。取 \(p=1009\)、\(f=x^3+x+1\)：

| \(m\) | \(A\) | \(B\) | \(U(m)\) |
|---|---|---|---|
| 1 | 1009.0 | 1.5 | 1518.0 |
| 4 | 252.2 | 6.0 | 765.8 |
| 16 | 63.1 | 24.0 | 594.6 |
| 26 | 38.8 | 39.0 | 585.3 |
| 64 | 15.8 | 96.0 | 619.3 |
| 256 | 3.9 | 384.0 | 895.4 |

最优的 \(m=26\) 接近 \(\sqrt p=31.8\)，给出 \(S\le p/2+80.8\)；Weil 界是 \(p/2+31.8\)，实际值是 \(S=516=p/2+11.5\)。\(m=1\) 时给出 \(p/2+1013.5\)，比平凡的 \(S\le p\) 还差。对 \(p=1999\) 与 \(d=4,6\)，最优的 \(m\) 是 39 与 41，同样接近 \(\sqrt p=44.7\)，上界比 Weil 界松 2.2 到 2.5 倍。把同一个上界用于 \(cf\)（\(c\) 为二次非剩余）就界住了非平方的个数 \(p-r-S\)，从而得到两侧的界：这里也是只要上界就够。数据见[计算一栏](#/computations?at=toy-finite-field)。

## 整数上缺什么

整数上没有 Frobenius，也没有沿算术方向的求导；公告把这说成“重数在整数上很难找到”，相当于要对整数求导。几份重构对这条路线的读法可以并成下面的对照，右栏都是这条路线的声称 {{status:reconstruction}}：

| 曲线上的 Stepanov 方法 | 这条路线在整数上的对应 |
|---|---|
| 在每个有理点上消失到 \(M\) 阶 | \(m\) 次迭代 theta 提升在惰性素数处的可除性 |
| 零点数等于极点数 | Bost 斜率不等式 |
| 所有有限扩张 \(\mathbb F_{q^r}\) | 分圆域塔的各层 |
| 只需上界 | Landau 型的单侧判据 |
| 重数 \(M\approx\sqrt q\) 的平衡 | 链长 \(m\approx\sqrt x\) 的平衡 |

前两行见 [[iterated-lifts-multiplicity-idea]] 与 [[bost-slope-idea]]，平衡见 [[three-error-shapes]]，后面的[用 theta 提升链代替重数](#/ideas-chain-slopes)一页专门讲它们。公告还提到一个“Stepanov 行列式”，并把另一项工作中的一个 Siegel 型论证认作“没有重数的 Stepanov 论证”；前者至今没有哪份重构在代码中找到 {{status:statement}}，后者只有公告一处来源（[[stepanov-determinant-idea]]）。

> 说法不一。这个类比有多字面，各份重构读法不同。一种读法把它落实为具体的量：复合 \(m\) 次提升时矩阵相乘、可除性的指数相加，在归档中表现为一个阶乘对数前的因子 \(m\)，是“消失到 \(m\) 阶”的直接类比。另一种读法只把它当作约束强度上的类比，明确反对把一次提升等同于一次求导，强调需要的是每重复一次就更强的构造，加上一个限制成功次数的全局记账。两种读法都同意：提升必须以低于提高次数的代价提高可除性，否则就像取幂那样毫无收益。

## 出处

- Stepanov 1969；E. Bombieri 1974（*Counting points on curves over finite fields (d'après S. A. Stepanov)*，Séminaire Bourbaki 1972/73）；W. M. Schmidt 1976（*Equations over Finite Fields*）。
- 五个步骤、参数的选择与 \(M=1\) 时的界：主线论文（[paper-adriazola-route](#/paper/paper-adriazola-route)）§3.1 Theorem 3.1；重数必须比次数便宜、取幂的 Selberg 积分检验：§4.2 Proposition 4.3 与图 5。
- \((x^p-x)^m\) 的例子与“约束强度上的类比”：[长篇讲解](#/paper/paper-kramer-unpacking) §3.1–3.3、§4.2（B. Kramer 与 ChatGPT）。
- 对照表：[架构导读](#/paper/paper-naskrecki-guide)第 1 页（B. Naskręcki）；主线论文摘要与 §1.2；公告（[alpoge-remark](#/paper/alpoge-remark)）第 1 页（重数在整数上难找、链长 \(\sqrt X\)）与第 2 页（Siegel 型论证）。
- 说法不一框：把类比落实为指数相加的是 [\(\zeta\) 情形导读](#/paper/paper-rubinstein-zeta) §I.7 与 Part II §2，以及主线论文 §4.2（因子 \(m\)）；[文献归属笔记](#/paper/paper-zhang-ihes) §4 同样把提升次数看作消失阶；只作约束强度类比的是长篇讲解 §3.1–3.3。
- Stepanov 行列式未在代码中找到：[代码地图导读](#/paper/paper-jaswal-zenodo) §7 表 3。
- 数值：本书的玩具计算 `scripts/computations/toy_finite_field.py` 第 2 部分（启发式的参数计数）。
