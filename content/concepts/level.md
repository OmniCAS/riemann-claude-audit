## 定义

本原特征（[[primitive-character-conductor]]）记作对 \((N,\chi)\)：\(\chi\) 是模 \(N\) 的特征，导子恰为 \(N\)。平凡的本原特征是 \((1,1)\)；\((N,\chi)\) 的逆是 \((N,\bar\chi)\)，导子不变；每个特征 \(\chi\) 由唯一的本原特征 \(\chi^*\) 诱导（[[induced-character]]），且 \((\chi^{-1})^*=(\chi^*)^{-1}\)。称本原特征是实的，若它只取实值；是奇的，若 \(\chi(-1)=-1\)（[[character-parity]]）。

定义 1。一个**层级**（level）\(\Lambda\) 由三样数据组成：本原特征的有限集 \(K\)，含平凡特征且在取逆下封闭；至多一个**特殊特征** \(\psi_K\in K\)，要求是奇的实特征；以及自然数 \(o\)。权重是
\[
w(\psi_K)=1,\qquad w(\xi)=\frac1{3o+1}\quad(\xi\in K,\ \xi\neq\psi_K),
\]
层级的**加权平滑 Chebyshev 函数**是
\[
G_\Lambda(x)=G(x)+\sum_{\xi\in K,\ \xi\neq1}w(\xi)\,G_\xi(x),
\]
其中 \(G\)、\(G_\xi\) 是[[smoothed-chebyshev-functions]]。下标 \(\Lambda\) 表示层级，不是 von Mangoldt 函数。定义不要求 \(o\) 与 \(K\) 之间有任何关系。称 \(\Lambda\) 在 \(\theta\) 之上**无零点**，如果对每个 \(\xi\in K\) 与每个 \(\operatorname{Re}s>\theta\)，\(L(s,\xi)\neq0\)（对 \(\xi=1\) 要求 \(s\neq1\)）；在 \(\tfrac12\) 之上无零点时简称 \(\Lambda\) 无零点。

定义 2。设 \(\psi\) 是本原特征，阶为 \(o\)，即 \(\langle\psi\rangle=\{\psi^j:0\le j<o\}\) 有 \(o\) 个元素。\(\psi\) 的**循环层级**（cyclotomic level）\(\operatorname{cyc}\psi\) 取 \(K_\psi=\{(\psi^j)^*:0\le j<o\}\)，没有特殊特征，\(o\) 取 \(\psi\) 的阶。于是
\[
G_{\operatorname{cyc}\psi}(x)=G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\ \xi\neq1}G_\xi(x).
\]
\(\psi\in K_\psi\)，\(|K_\psi|=o\)（不同的幂诱导不同的本原特征）。对 \(\psi=1\)，\(o=1\)，\(K_1=\{1\}\)，\(G_{\operatorname{cyc}1}=G\)。

命题 1。\(G_\Lambda\) 是一个特征族的加权函数：成员是 \(K\) 中的特征，权重 \(1\)（平凡特征）与 \(w(\xi)>0\)。因此由[[windowed-landau-criterion]]：若对某个 \(0<\theta<1\) 与 \(\lambda>1\)，集合 \(\{x:G_\Lambda(x)\le x^\theta\}\) 有指数 \(\lambda\) 的[[windows-of-exponent|窗口]]，则 \(\Lambda\) 在 \(\theta\) 之上无零点。

命题 2。把 \(G_{\operatorname{cyc}\psi}\) 写成 \(\sum_nc(n)(x/n-1)_+\) 加上 \(x\) 的线性项与 \(x\log x\) 项，则对每个素数幂 \(p^k\)
\[
c(p^k)\ge\frac{3o}{3o+1}\,\Lambda(p^k)>0 .
\]

## 证明

命题 1：平凡特征是模 \(1\) 的，其余 \(\xi\in K\) 非平凡且本原，因而非主；它们都是容许的，权重为正。

命题 2：记 \(w=\frac1{3o+1}\)。则 \(c(n)=\Lambda(n)\bigl(1+w\sum_{\xi\in K_\psi,\xi\neq1}\operatorname{Re}\xi(n)\bigr)=\Lambda(n)\bigl(1-w+w\operatorname{Re}\Sigma(n)\bigr)\)，其中 \(\Sigma(n)=\sum_{\xi\in K_\psi}\xi(n)\)。只需证明 \(\Sigma(p^k)\) 是非负实数。设 \(\psi\) 的导子是 \(N\)，按中国剩余定理把 \(\psi\) 分解为 \(\psi=\psi_p\psi'\)，\(\psi_p\) 的导子是 \(N\) 的 \(p\) 部分，\(\psi'\) 的导子与 \(p\) 互素。\((\psi^j)^*\) 在 \(p\) 处不为零当且仅当它的导子与 \(p\) 互素，当且仅当 \(\psi_p^j=1\)，即 \(j\) 是 \(\psi_p\) 的阶 \(e\) 的倍数；这时 \((\psi^j)^*(p)=\psi'(p)^j\)。所以
\[
\Sigma(p^k)=\sum_{\substack{0\le j<o\\ e\mid j}}\bigl(\psi'(p)^k\bigr)^j ,
\]
这是一个单位根在一个有限循环群上的幂和，等于项数 \(o/e\) 或 \(0\)。于是 \(c(p^k)\ge(1-w)\Lambda(p^k)=\frac{3o}{3o+1}\Lambda(p^k)\)。

## 直观理解

由命题 2 的证明，\(\sum_{\xi\in K_\psi}\Lambda(n)\xi(n)\) 正是 \(\psi\) 的核所对应的 \(o\) 次循环域 \(E\) 的 Dedekind zeta 函数的 von Mangoldt 系数：\(\zeta_E(s)=\prod_{\xi\in K_\psi}L(s,\xi)\)，系数是对 \(E\) 的素理想幂求和（[[abelian-fields-and-characters]]）。所以
\[
G_{\operatorname{cyc}\psi}=(1-w)\,G+w\Bigl(G+\sum_{\xi\in K_\psi,\xi\neq1}G_\xi\Bigr)
\]
是 \(G\) 与 \(E\) 的平滑素理想和的凸组合。权重 \(\frac1{3o+1}\) 不是为了方便而取的：它是对宿主域作特征平均时自然出现的系数。在每个尺度上，路线在宿主域的 Galois 群 \(H\)（一个有限交换群）中取一个指数为 \(o\) 的子群 \(A_0\)，并选一个有限集 \(T\subset H\)，使 \(T\) 落在 \(A_0\) 中的比例是 \(\frac4{3o+1}\)，落在其余 \(o-1\) 个陪集中的比例各是 \(\frac3{3o+1}\)，误差很小（[[expected-shares]]）。\(H\) 中在 \(A_0\) 上平凡的特征恰好对应 \(\psi\) 的各次幂。对这样一个非平凡的特征 \(\chi\)，\(\chi\) 在每个陪集上是常数，在 \(o\) 个陪集上的值之和为零，所以在份额精确时
\[
\frac1{|T|}\sum_{t\in T}\chi(t)=\frac4{3o+1}+\frac3{3o+1}\sum_{\gamma\neq A_0}\chi(\gamma)=\frac4{3o+1}-\frac3{3o+1}=\frac1{3o+1},
\]
其中 \(\gamma\) 遍历 \(A_0\) 以外的陪集。这就是 \(G_{\operatorname{cyc}\psi}\) 中每个非平凡幂的权重。

## 例子

取模 \(5\) 的四阶特征 \(\psi\)，\(\psi(2)=i\)（\(2\) 是模 \(5\) 的原根）。\(K_\psi=\{1,\psi,\psi^2,\psi^3\}\)，其中 \(\psi^2\) 是模 \(5\) 的 Legendre 符号，\(\psi^3=\bar\psi\)；\(o=4\)，\(w=\frac1{13}\)。由 \(G_{\bar\psi}=G_\psi\)，
\[
G_{\operatorname{cyc}\psi}=G+\tfrac1{13}\bigl(2G_\psi+G_{\psi^2}\bigr).
\]
系数 \(c(p^k)/\log p\)：\(p^k\equiv1\pmod5\) 时是 \(1+\frac3{13}=\frac{16}{13}\)；\(p^k\equiv2,3,4\pmod 5\) 时是 \(1-\frac1{13}=\frac{12}{13}\)；\(p=5\) 时是 \(1\)（只有平凡特征在 \(5\) 处不为零，\(\Sigma(5^k)=1\)）。最小值 \(\frac{12}{13}=\frac{3o}{3o+1}\) 被取到，命题 2 的界是精确的。用 \(\frac{L'}{L}(1,\psi)\approx0.157865-0.088336\,i\) 与 \(\frac{L'}{L}(1,\psi^2)\approx0.827679\) 算得
\[
\begin{array}{lcccc}
x & 10^4 & 10^5 & 10^6 & 2\cdot10^6\\
G_{\operatorname{cyc}\psi}(x) & 3.230 & 2.817 & 12.014 & -28.307\\
\sqrt x & 100 & 316.2 & 1000 & 1414.2
\end{array}
\]

对 \(\chi_{-4}\)，\(o=2\)，\(w=\frac17\)，\(G_{\operatorname{cyc}\chi_{-4}}=G+\frac17G_{\chi_{-4}}\)；系数是 \(p\equiv1\pmod4\) 时 \(\frac87\)，\(p\equiv3\pmod 4\) 时奇次幂 \(\frac67\)、偶次幂 \(\frac87\)，\(p=2\) 时 \(1\)。在 \(x=10^4,10^5,10^6,2\cdot10^6\) 处它分别约为 \(2.749\)、\(6.254\)、\(8.348\)、\(-4.589\)。

## 在本问题中的作用

循环层级是[证明路线](#/book/part-statement)实际处理的对象。对本原特征 \(\psi\)，(ZF)（[[zf-statement]]）在 \(\psi\) 处成立，只要 \(\operatorname{cyc}\psi\) 无零点，因为 \(\psi\in K_\psi\)；由命题 1，这又归结为 \(G_{\operatorname{cyc}\psi}\) 在窗口上的单侧上界（[[main-theorem-analytic]]、[[window-inequality]]）。把 \(\zeta\) 与 \(\psi\) 的各次幂放在同一个组合里，是因为路线的算术部分通过宿主域上的特征平均产生的正是这个组合。命题 2 的正性成立，但带窗口的判据并不用它：判据用的只是权重为正与实零点处留数为正。

一般的层级允许一个权重为 \(1\) 的特殊奇实特征；循环层级没有特殊特征，所以路线中每个非平凡的幂都以权重 \(\frac1{3o+1}\) 出现。

## 出处

- paper-adriazola-route §7.4，式 (7.9)（\(G_\Xi\) 与权重 \(c_\xi=1/(3o+1)\)，至多一个实奇特征权重为 \(1\)）。
- paper-adriazola-route Lemma 9.6（份额给出权重 \(1/(3o+1)\)）。
- paper-jaswal-zenodo §3.2，式 (3.3)（循环层级没有特殊特征，权重为 \(1/(3o+1)\)）。
- paper-kramer-unpacking 式 (2.17)（权重 \(1\) 与 \(1/(3o+1)\) 的正组合及陪集份额 \(4/(3o+1)\)、\(3/(3o+1)\)）。
- Washington 1997：交换域的 Dedekind zeta 函数分解为本原特征的 \(L\) 函数之积。
- alpoge-lean-archive：`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean`（`PChar`、`KSet`）；`ExplicitFormulaErrorOfHostConditions.lean`（`Level`、`Level.wt`、`Level.Gm`、`Level.ofSub`、`Level.cyc`、`Level.mem_cyc`、`Level.ZeroFreeAbove`）；`Development/AutomorphicArithmetic/PrimitiveCosets/LevelFamily.lean`（`level_family`）。
- 数值：\(L'/L(1,\cdot)\) 由 mpmath 的 Stieltjes 常数算出，\(G\) 与 \(G_\xi\) 由不超过 \(2\cdot10^6\) 的素数幂累加。
