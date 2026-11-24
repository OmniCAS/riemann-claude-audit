## 陈述

引理 1（例外扭）。设 \(\ell\) 是素数，\(K\supseteq\mathbb Q_\ell\) 是带非阿基米德绝对值 \(|\cdot|\)（延拓 \(\mathbb Q_\ell\) 的绝对值）的域，\(s_1,\dots,s_r\in K\)，\(Z\ge1\) 是整数，\(B=\lfloor\log_\ell Z\rfloor\)。令
\[
\mathrm{Exc}=\{1\le i\le Z:\ |s_j-i|<\ell^{-B}\ \text{对某个}\ j\}.
\]
则 \(\#\mathrm{Exc}\le r\)，并且每个 \(1\le i\le Z\)、\(i\notin\mathrm{Exc}\) 对一切 \(j\) 满足 \(|s_j-i|\ge\ell^{-B}\)。

引理 2（窗口引理）。设 \(R\ge0\) 是整数，\(0<\eta\le C\)，\(X>1\)，\(\mathrm{Exc}\) 是至多 \(R\) 个正整数的集合，
\[
J=2^{R+2}(C/\eta)^R .
\]
则存在 \(Y\) 满足 \(X^{1/J}\le Y\)、\(Y^2\le X\)，使对每个 \(x\in[Y,Y^2]\) 与每个 \(i\in\mathrm{Exc}\)：若 \(i\le x^C\)，则 \(i\le x^\eta\)。

## 证明

引理 1。第二句就是 \(\mathrm{Exc}\) 的定义。对固定的 \(j\)，若两个不同的整数 \(1\le a,b\le Z\) 都满足 \(|s_j-a|<\ell^{-B}\)、\(|s_j-b|<\ell^{-B}\)，则由超度量不等式 \(|a-b|<\ell^{-B}\)，即 \(\ell^{B+1}\mid a-b\)；但 \(0<|a-b|<Z<\ell^{B+1}\)，矛盾。所以每个 \(s_j\) 至多贡献一个元素，\(\#\mathrm{Exc}\le r\)。

引理 2。令 \(L=\log X\)，\(\beta=C/\eta\ge1\)，\(u_j=\tfrac L2(2\beta)^{-j}\)（\(0\le j\le R\)）。若 \(x\in[e^{u_j},e^{2u_j}]\) 而 \(x^\eta<i\le x^C\)，则 \(\log i\in(\eta u_j,\,2Cu_j]\)。区间 \(I_j=(\eta u_j,2Cu_j]\) 两两不交，因为 \(2Cu_{j+1}=2Cu_j/(2\beta)=\eta u_j\)。\(R+1\) 个区间中至多 \(R\) 个含有某个 \(\log i\)（\(i\in\mathrm{Exc}\)），所以某个 \(I_j\) 不含任何 \(\log i\)；取 \(Y=e^{u_j}\)。则对 \(x\in[Y,Y^2]\)，没有 \(i\in\mathrm{Exc}\) 满足 \(x^\eta<i\le x^C\)，即结论成立。最后 \(Y^2=e^{2u_j}\le e^L=X\)，并且
\[
u_j\ge u_R=\frac L{2(2\beta)^R}=\frac L{2^{R+1}\beta^R}\ge\frac LJ ,
\]
所以 \(Y\ge X^{1/J}\)。（证明给出的常数 \(2^{R+1}(C/\eta)^R\) 比陈述中的 \(J\) 小一半。）

## 直观理解

在对数尺度 \(u=\log x\) 上，一个例外扭 \(i\) 只在 \(u\in[\log i/C,\log i/\eta)\) 时有害：\(u\) 更小时 \(i\) 超出要用的扭的范围 \(x^C\)，\(u\) 更大时 \(i\le x^\eta\)，可以用粗的界处理。每个例外扭禁掉一段比例为 \(C/\eta\) 的区间；把尺度分成 \(R+1\) 段比例为 \(2C/\eta\) 的块，鸽笼原理给出一块不受任何例外扭影响，窗口 \([Y,Y^2]\) 就取在其中。代价是 \(J\) 随 \(R\) 指数增长，窗口只占 \([X^{1/J},X]\) 的一小部分。

## 例子

取 \(R=1\)，\(C=401\)，\(\eta=\tfrac1{100}\)，于是 \(J=8\cdot40100=320800\)。设 \(\log X=10^7\)。若唯一的例外扭满足 \(\log i=1000\)，则禁区是 \(u\in[2.49,10^5)\)，第一块 \(u_0=5\times10^6\) 已经避开，\(Y=e^{5\times10^6}\)，\(Y^2=X\)。若 \(\log i=10^7\)，禁区是 \(u\in[24938,10^9)\)，第一块落在其中；第二块 \(u_1=5\times10^6/80200=62.3\) 避开它，\(Y=e^{62.3}\ge X^{1/J}=e^{31.2}\)。

例外扭的一个实例。\(\mathbb Q\) 上 \(\ell=37\)、\(i\equiv31\pmod{36}\) 时，\(\text{Ш}^1_{37}(\mathbb Q,i)\) 的长度（由 Mazur–Wiles 定理，它是 \(B_{i+1}/(i+1)\) 的分子的 \(37\) 进赋值）与 \(1+v_{37}(i-s)\) 的形状相符，中心 \(s\in\mathbb Z_{37}\) 满足 \(s\equiv24\pmod{37}\)：在 \(i\le2659\) 中长度只在 \(i\equiv283\pmod{1332}\) 时是 \(2\)，其余都是 \(1\)（[计算一栏](#/computations?at=sha-bernoulli)）。取 \(Z=2659\)，\(B=\lfloor\log_{37}2659\rfloor=2\)，例外扭要满足 \(v_{37}(i-s)\ge3\)，其中至多一个。

## 在本问题中的作用

这两个引理产生 \(\text{Ш}\) 窗口界 (V) 中的窗口（[[sha-window-bound-v]]）。在窗口定理 \((\mathrm{Win})\) 的证明中（[[window-theorem-w]]），Iwasawa 界 \((\mathrm{Iw})\) 对 \(\ell=2\) 与有限个小素数各给出至多 \(R_\ell\) 个中心；引理 1 把它们变成至多 \(R=\sum R_\ell\) 个例外扭，取 \(Z=\lfloor X^C\rfloor\)、\(C=401\)；引理 2 取 \(\eta=\varepsilon/(2C_K)\) 选出窗口，使窗口上的例外扭都不超过 \(x^\eta\)，于是有效有限性 (K) 能处理它们（[[effective-finiteness-k]]）。\(J\) 只依赖 \(R\)、\(C\)、\(\eta\)；这就是为什么中心的个数必须与随 \(X\) 增长的辅助素数无关。这一选取正是“对 \(\mathbb F_{q^n}/\mathbb F_q\) 的鸽笼原理”的类比在路线中的实现；它不用 Behrend 的构造，后者在路线中用于宿主域上厚集的选取（[[behrend-construction]]）。

## 出处

- paper-naskrecki-guide §6（例外扭：同一中心的两个例外扭相差 \(\ell^{k+1}\) 的倍数；区间引理与 \(J=4(2B)^R\)）；paper-zhang-ihes §5.5（Lemma 5.5 与它的证明：\(R+1\) 个不交区间）；paper-rubinstein-zeta §III.9.4（“The window”：例外中心与窗口的读法）。
- alpoge-remark，时间线第 11、19 条与脚注 7。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Exc.lean`（`UpperTheory.V.Win.exc`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Near1.lean`（`near1`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Window1.lean`（`UpperTheory.V.Win.window1`，对 \(R\) 归纳的证明）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/Window.lean`（`UpperTheory.V.Win.window`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/SecondBound.lean`（`FirstBound`、`Good`）。
