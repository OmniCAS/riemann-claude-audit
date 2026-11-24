## 定义

只用一个二次域只能控制差 \(G-G_\chi\)（[[inert-difference-bound]]）。为了碰到任意本原特征 \(\psi\) 的各次幂，这条路线在一个交换的 CM 域 \(E\) 上做惰性素数的记账，\(E\) 称为**宿主**（host）。宿主域的构造在[[host-field-existence]]；这一页给出记账真正用到的东西：它的 Galois 群的一个组合模型，以及每个素数处的惯性群与 Frobenius 元。

定义 1（框架）。**框架**（frame）由整数 \(e\ge0\)、阶为 \(n\) 的有限交换群 \(H\)（加法记号）、满同态 \(h\colon H\to(\mathbb Z/2^{e+2})^\times/\{\pm1\}\)（右边是 \(2^e\) 阶循环群）以及元素 \(a_0\in H\) 组成，要求 \(h\) 在循环子群 \(A_0=\langle a_0\rangle\) 上是单射。

定义 2（群模型）。令 \(\mathcal G=(\mathbb Z/2)^2\times H\)，元素记为 \(g=(e_1,e_2,h)\)，并令
\[
\Phi=\{g:e_1=0\},\qquad f=|\Phi|=2n,\qquad c=(1,1,0),\qquad p_t(g)=g+c+(0,0,t)\quad(t\in H).
\]
\(c\) 扮演复共轭的角色；\(p_t\) 称为**伙伴映射**（partner map）。**顶**的位处是 \((0,0,\tau)\)，\(\tau\in T\)；对平移 \(u_0\in A_0\) 与厚集 \(T_2\subseteq A_0\)，**厚**的位处是 \((0,1,s+u_0)\)，\(s\in T_2\)。

引理 1（伙伴双射）。对每个 \(t\in H\)，\(p_t\) 是 \(\mathcal G\setminus\Phi\) 到 \(\Phi\) 的双射。

定义 3（算术数据与宿主事实）。**算术数据**由素数 \(q,d\) 以及对每个素数 \(p\) 的子群 \(I_p\le\mathcal G\)（“惯性”）与元素 \(\sigma_p\in\mathcal G\)（“Frobenius”）组成。设 \(S\) 是有限素数集。称算术数据满足**宿主事实** \((\mathrm{HF})_S\)，若

1. \(d\) 是素数，\(2,q\in S\)，\(d\notin S\)；
2. \(p\notin S\cup\{d\}\) 时 \(I_p=0\)；
3. \(p\in S\) 时 \(I_p\subseteq\Phi\) 且 \(\sigma_p\in\Phi\)；
4. \(I_d=\{0,(1,0,0)\}\)。

素数 \(p\notin S\cup\{d\}\) 称为（群论意义下）**惰性的**，若 \(\sigma_p\notin\Phi\)。

命题 2（宿主域满足宿主事实）。设 \(\psi\) 是导子为 \(M\)、阶为 \(o\) 的 Dirichlet 特征，\(e\ge0\)，\(q\ne d\) 是不整除 \(M\) 的素数，\(q\equiv3\pmod8\)，\(d\equiv7\pmod{16}\)，并且对 \(qM\) 的每个奇素因子 \(p\)，\(-d\) 是模 \(p\) 的平方。令 \(N_1=\operatorname{lcm}(2^{e+2},M)\)，\(N=N_1qd\)，\(U_1=\{a\bmod N_1:\ a\equiv\pm1\pmod{2^{e+2}},\ \psi(a)=1\}\)，\(H=(\mathbb Z/N_1)^\times/U_1\)；\(E\subset\mathbb Q(\zeta_N)\) 是[[host-field-existence]]中的宿主域，即 \(\zeta_N\mapsto\zeta_N^a\)（\(a\bmod N_1\in U_1\)，\(a\) 是模 \(q\) 与模 \(d\) 的平方）的固定域。把 \(a\in(\mathbb Z/N)^\times\) 送到
\[
\Bigl(e_1,e_2,\bigl[(-1)^{e_2}a\bmod N_1\bigr]\Bigr),\qquad(-1)^{e_1}=\Bigl(\frac ad\Bigr),\qquad(-1)^{e_2}=\Bigl(\frac aq\Bigr),
\]
给出同构 \(\operatorname{Gal}(E/\mathbb Q)\cong\mathcal G\)，在其下 \(\Phi=\operatorname{Gal}(E/\mathbb Q(\sqrt{-d}))\)，它作为嵌入的集合是一个 CM 型。取 \(I_p\) 为惯性群、\(\sigma_p\) 为一个 Frobenius 元（在模 \(I_p\) 的意义下确定），\(S=\{2,q\}\cup\{p:p\mid M\}\)。则

(i) 算术数据满足 \((\mathrm{HF})_S\)；

(ii) 对 \(p\notin S\cup\{d\}\)，\(\sigma_p\notin\Phi\) 当且仅当 \((p/d)=-1\)，当且仅当 \(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中惰性。

所以群论意义下的“惰性”就是 \(\mathbb Q(\sqrt{-d})\) 中的惰性；惰性素数 \(p\) 的 \(i\) 次幂满足 \(i\sigma_p\notin\Phi\) 当且仅当 \(i\) 是奇数，因为 \(\Phi\) 的指数是 \(2\)。

## 证明

引理 1。\(p_t(e_1,e_2,h)=(e_1+1,e_2+1,h+t)\)，它是 \(\mathcal G\) 的双射（逆映射是减去 \(c+(0,0,t)\)），并且把 \(e_1=1\) 的元素送到 \(e_1=0\) 的元素。两边各有 \(f\) 个元素。

命题 2。\(\mathbb Q(\sqrt{-d})\) 是 \(\mathbb Q(\zeta_d)\) 的二次子域（\(d\equiv3\pmod4\)），\(\zeta_N\mapsto\zeta_N^a\) 在 \(\sqrt{-d}\) 上的作用是乘以 \((a/d)\)；对 \(q\) 同样。所以 \(\Phi=\{e_1=0\}\) 是固定 \(\sqrt{-d}\) 的子群。因为 \(a\mapsto(a/q)\,a\) 是乘法的，这个映射是同态，核与不加扭的映射相同，所以 \(E\) 不变。复共轭是 \(a=-1\)，\((-1/d)=(-1/q)=-1\)，第三个分量是 \([(-1)(-1)]=[1]\)，所以它的像是 \((1,1,0)=c\)，不在 \(\Phi\) 中；\(\Phi\) 的指数是 \(2\)，所以 \(g\in\Phi\) 当且仅当 \(g\) 与复共轭之和不在 \(\Phi\) 中，即 \(\Phi\) 从每对复共轭嵌入中恰取一个，是 CM 型。第三个分量乘以 \((a/q)\) 正是为了让复共轭对每个 \(\psi\) 都是 \(c\)：不加这个扭时复共轭的像是 \((1,1,[-1])\)，只有 \(\psi\) 为偶特征（\(-1\in U_1\)）时它才等于 \(c\)。于是伙伴映射 \(p_t\) 就是复共轭接平移 \((0,0,t)\)。

(a) \(E\subset\mathbb Q(\zeta_N)\)，只有 \(N\) 的素因子分歧，\(N_1\) 的素因子是 \(2\) 与 \(M\) 的素因子，都在 \(S\) 中。所以 \(p\notin S\cup\{d\}\) 时 \(I_p=0\)。

(b) 设 \(p\mid N\)，\(p^v\Vert N\)。惯性群是 \(\{a:a\equiv1\pmod{N/p^v}\}\) 的像，Frobenius 是满足 \(a\equiv p\pmod{N/p^v}\)、\(a\equiv1\pmod{p^v}\) 的 \(a\) 的像。若 \(p\in S\)，则 \(d\mid N/p^v\)：惯性群中的 \(a\equiv1\pmod d\)，\(e_1=0\)，所以 \(I_p\subseteq\Phi\)；Frobenius 的 \(e_1\) 由 \((p/d)\) 决定。\(p=2\) 时 \((2/d)=1\)，因为 \(d\equiv7\pmod8\)。\(p\) 为奇数时，由二次互反律与 \(d\equiv3\pmod4\)，\((p/d)=(-d/p)\)（[[quadratic-reciprocity]]），而 \(-d\) 是模 \(p\) 的平方，所以 \((p/d)=1\)。于是 \(\sigma_p\in\Phi\)。

(c) \(p=d\)：惯性群中的 \(a\equiv1\pmod{N/d}\)，所以 \(e_2=0\)、\([a\bmod N_1]=0\)，而 \((a/d)\) 取遍 \(\pm1\)：\(I_d=\{0,(1,0,0)\}\)。\(d\notin S\) 因为 \(d\ne q\) 且 \(d\nmid M\)。

(d) \(p\nmid N\)：\(\sigma_p\) 是 \(a=p\) 的像，\(\sigma_p\notin\Phi\) 当且仅当 \((p/d)=-1\)。这样的 \(p\) 是奇素数，由 (b) 中的同一个互反关系，\((p/d)=(-d/p)\)，而 \((-d/p)=-1\) 正是 \(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中惰性的判别（[[prime-splitting-ramification]]）。

## 例子

\(\zeta\) 的宿主。取 \(\psi=1\)，\(e=2\)，\(q=3\)，\(d=23\)：\(3\equiv3\pmod8\)，\(23\equiv7\pmod{16}\)，\(3\mid24\)。这时 \(N_1=16\)，\(U_1=\{\pm1\}\)，
\[
H=(\mathbb Z/16)^\times/\{\pm1\}=\{[1],[3],[5],[7]\},
\]
由 \([3]\) 生成（这里 \(H\) 的元素用代表元写出，运算是乘法：\([3]^2=[9]=[7]\)，\([3]^3=[27]=[11]=[5]\)），\(n=4\)，\(f=8\)，\(E=\mathbb Q(\zeta_{16}+\zeta_{16}^{-1},\sqrt{-3},\sqrt{-23})\)，次数 \(16\)。\(S=\{2,3\}\)：\((2/23)=1\)，\((3/23)=1\)，两者的 Frobenius 都在 \(\Phi\) 中。

几个 Frobenius 元。模 \(23\) 的平方是 \(\{1,2,3,4,6,8,9,12,13,16,18\}\)。\(p=7\)：\((7/23)=-1\)，\((7/3)=1\)，\(\sigma_7=(1,0,[7])\)，惰性；伙伴 \(p_0(\sigma_7)=(0,1,[7])\)。\(p=5\)：\((5/23)=-1\)，\((5/3)=-1\)，\(\sigma_5=(1,1,[5])\)，伙伴 \((0,0,[5])\)。\(p=13\)：\((13/23)=1\)，分裂，\(\sigma_{13}\in\Phi\)，不出现在记账中。按伙伴 \(p_0(\sigma_p)=(0,v,[c])\) 把不超过 \(61\) 的惰性素数与 \(d=23\) 排进一张两行四列的表：

| \(v\) \ 列 | \([1]\) | \([3]\) | \([5]\) | \([7]\) |
|---|---|---|---|---|
| \(0\) | \(17\) | — | \(5,11,53\) | \(23\) |
| \(1\) | — | \(19,61\) | \(37,43\) | \(7\) |

对 \(d=23\)，\(\sigma_{23}=(0,1,[7])\)（\((23/3)=-1\)），陪集 \(\sigma_{23}+I_{23}\) 中不在 \(\Phi\) 里的元素是 \((1,1,[7])\)，伙伴是 \((0,0,[7])\)。

对另外四个宿主（\(\psi=1\) 与 \((q,d)=(11,263),(3,71)\)，\(\psi=(\tfrac\cdot5)\) 与 \((3,359)\)，模 \(7\) 的三阶特征与 \((3,167)\)），从分圆域的描述直接算出全部 \(p\le2000\) 的惯性群与 Frobenius 元，\((\mathrm{HF})_S\) 与命题 2 (ii) 都成立（[计算一栏](#/computations?at=balance-identity)）。

## 在本问题中的作用

群模型是[[balance-identity|平衡恒等式]]所用的全部 Galois 信息：恒等式对满足 \((\mathrm{HF})_S\) 的任何算术数据成立，命题 2 说明宿主域的惯性群与 Frobenius 元满足它。伙伴映射是“\(p^i\) 的 Frobenius 再接复共轭”：一个惰性素数幂 \(p^i\) 落在 \(\Phi\) 之外的类 \(i\sigma_p\)，伙伴把它送回 CM 型中的一个位处，那里的节点决定这个素数幂在什么尺度上被检验（[[inert-prime-credit]]）。顶与厚位处用于对平移与顶的平均（[[core-inequality]]、[[core-inequality]]）；\(H\) 中在 \(A_0\) 上平凡的特征恰是 \(\psi\) 的各次幂，顶的份额（[[host-conditions]]）因而给出层级函数中的权重 \(\tfrac1{3o+1}\)（[[level]]）。宿主的次数 \(4n\) 随尺度增长，\(n\approx x^{2+8\varepsilon}\)（[[rank-scale-relation]]），各尺度上数据的存在在[宿主域与窗口各尺度上的数据](#/book/h-hosts)一章。

## 出处

- paper-adriazola-route §7.2（群 \(\mathcal G\)、\(\Phi\)、\(p_t\)、厚类），§9.2（位处的编码 \((s_1,s_2,h)\mapsto(e_1,e_2,h)\)、CM 型、顶与厚位处），§9.4 Proposition 9.5（宿主域）及其后对 \(-d\) 为平方的说明。
- paper-rubinstein-zeta §I.5（式 (I.24)–(I.27)：\(q=3\)、\(d=23\)、\(N=16\) 的表）。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ZsmulGeneratorEqZeroOfProjection.lean`（`Frame`）；`Formalism/ThickAverageLoss/PartnersToFactorsAt.lean`（`E0`、`InPhi`、`cconj`、`topPl`、`thickPl`、`PhiSet`）；`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`ArithData`、`HostFacts`、`partner`、`IsInert`、`PartnerBij`、`DCosetSingle`）；`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`HostFactsS`）；`Development/AutomorphicArithmetic/PrimitiveCosets/hostFactsS.lean`（`hostFactsS`）。
