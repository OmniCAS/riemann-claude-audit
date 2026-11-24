## 陈述

记号。\(\ell\) 是素数，\(L_0\) 是数域。数域 \(L_1\supseteq L_0\) 称为 \(L_0\) 上次数为 \(\ell^m\) 的**层**，如果对某个 \(j\)，\(L_1=L_0(\zeta_{\ell^j})\) 且 \([L_1:L_0]=\ell^m\)；\(L_0\) 含 \(\mu_\ell\)（\(\ell=2\) 时含 \(\mu_4\)）时，这就是分圆 \(\mathbb Z_\ell\) 扩张的第 \(m\) 层（[[zp-extensions]]）。\(h_\ell(L,i)\)、\(k_\ell(L,i)\) 是 \(\text{Ш}^1_\ell(L,i)\) 与 \(H^2(G_{L,S_\ell},\mathbb Z_\ell(i+1))\) 的长度（[[sha-of-tate-twist]]）。令 \(j_0=3+\lfloor\log_\ell\max(1,R)\rfloor\)。

定义 \((\mathrm{Iw})\)（Iwasawa 界 \((\mathrm{Iw})_{\ell,R}(L_0)\)）。下面两个子句成立。

\((\mathrm{Iw1})\) 存在整数 \(c\ge0\) 使 \(L_0\) 含 \(\ell^c\) 次本原单位根，存在 \(R'\le R\) 与带延拓 \(\mathbb Q_\ell\) 的非阿基米德绝对值的域中的点 \(s_1,\dots,s_{R'}\)（**中心**），使对每个 \(i\ge1\)、每个次数为 \(\ell^m\) 的层 \(L_1\) 与每个整数 \(B\ge0\)：若对一切 \(r\) 有 \(|s_r-i|\ge\ell^{-B}\)，则
\[
h_\ell(L_1,i)\le R'\bigl(\max(m,j_0)+c+B\bigr).
\]

\((\mathrm{Iw2})\) 对次数为 \(\ell^{j_0}\) 的层 \(L_2\) 与每个次数为 \(\ell^m\) 的层 \(L_1\)，\(h_\ell(L_1,i)\le k_\ell(L_2,i)+R\max(m-j_0,0)\)。

塔条件 \(\mathrm{Tw}_\ell(L_0,R)\)。\(L_0\) 全复，含 \(\mu_\ell\)（\(\ell=2\) 时含 \(\mu_4\)），\(R\ge1\)，并且 Iwasawa 模 \(X'_\infty\)——\(L_0(\mu_{\ell^\infty})\) 的极大不分歧交换 pro-\(\ell\) 扩张中 \(\ell\) 上方的素位完全分裂的那一个的 Galois 群——作为 \(\mathbb Z_\ell\) 模由至多 \(R\) 个元素生成。

命题（代码中的定理）。(a) 在 Poitou–Tate 对偶、局部有限性与局部对偶之下，\(\mathrm{Tw}_\ell(L_0,R)\) 推出 \((\mathrm{Iw})_{\ell,R}(L_0)\)。(b) 由 Ferrero–Washington 定理（[[ferrero-washington]]），对奇素数 \(\ell\) 与含 \(\mu_\ell\) 的交换域 \(L_0\)，存在 \(R\) 使 \(\mathrm{Tw}_\ell(L_0,R)\) 成立。(c) 对 \(\ell=2\)：存在只依赖于 \(\psi\) 的 \(R_0\)，使对一切素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\)（与 \(\psi\) 的导子互素），\(L_0=\mathbb Q(\psi)(\sqrt{-1},\sqrt{-q},\sqrt{-d})\) 满足 \(\mathrm{Tw}_2(L_0,R_0)\)；这里 \(\mathbb Q(\psi)\) 是 \(\psi\) 的核所对应的域。

定理 \((\mathrm{Win})\)（窗口定理）。设 \(\psi\) 本原，\(B_\psi\) 是一个只依赖于 \(\psi\) 的有限奇素数集合，对 \(\ell\in B_\psi\) 取 \(R_\ell\) 使 \(\mathrm{Tw}_\ell(\mathbb Q(\zeta_{\ell M}),R_\ell)\) 成立，\(R=R_0+\sum_{\ell\in B_\psi}R_\ell\)，\(C_K\) 是 (K) 的常数，\(C_t\ge1\)，
\[
J=2^{R+2}\Bigl(\frac{2C_KC_t}\varepsilon\Bigr)^R .
\]
对每个 \(0<\varepsilon<\tfrac1{52}\) 与每个 \(A_1\)，存在 \(X_0\)，使对每对满足 \(x\ge2\) 时 \(e(x)\ge2\)、\(2^{e(x)}\le x^{A_1}\)、\(2\le t(x)\le x^{C_t}\) 的函数 \(e,t\)（\(X_0\) 不依赖于它们）、每个 \(X\ge X_0\) 与每对满足 \(\log(qd)\le X^{\varepsilon/(4J)}\) 的上述素数 \((q,d)\)，有 \(Y\) 满足 \(X^{1/J}\le Y\)、\(Y^2\le X\)，并且对每个 \(x\in[Y,Y^2]\)：

\((\mathrm{Win2})\) 对 \(\chi\) 域 \(E=E_{\psi,e(x),q,d}\)，\(\sum_{1\le i<t(x)}h_2(E,i)\le\exp(x^{4\varepsilon/5})\)；

\((\mathrm{WinB})\) 对 \(\ell\in B_\psi\) 与 \(\mathbb Q(\zeta_{\ell M})\) 上次数为 \(\ell^{j_0}\) 的层 \(L_1\)，\(\sum_{1\le i<t(x)}h_\ell(L_1,i)\le\exp(x^{4\varepsilon/5})\)。

## 证明

由 \((\mathrm{Iw})\)、有效有限性 (K) 与窗口引理推出 \((\mathrm{Win})\)。这一证明是相对的：除 \((\mathrm{Iw})\)、(K) 外，它还用到两件没有读过证明的事，即第一步的引理 \(h_2(E,i)\le1+h_2(L_1,i)\) 与第四步中层的判别式的界；在这些前提下，下面的论证是完整的 {{status:paper}}。

第一步，\(\ell=2\) 化为层。\(E\) 含于 \(L_0(\zeta_{2^{e+2}})\)，后者是 \(L_0\) 上次数 \(2^m\)、\(m\le e+2\) 的层 \(L_1\)，并且 \(h_2(E,i)\le1+h_2(L_1,i)\)（代码中的一个引理，证明没有读过）。由 \(2^{e}\le x^{A_1}\)，\(m\le a(1+\log x)\)，\(a\) 只依赖于 \(A_1\)。

第二步，例外扭。对 \(\ell=2\) 与每个 \(\ell\in B_\psi\)，\((\mathrm{Iw1})\) 给出至多 \(R_\ell\) 个中心（\(\ell=2\) 时至多 \(R_0\) 个）。取 \(Z=\lfloor X^{C_t}\rfloor\)，由例外扭引理（[[window-lemma]] 引理 1），得到至多 \(R\) 个例外扭的集合 \(\mathrm{Exc}\subset[1,Z]\)，其外的每个 \(i\le Z\) 都对相应的 \(\ell\) 满足 \(|s_r-i|\ge\ell^{-B}\)，\(B=\lfloor\log_\ell Z\rfloor\)。

第三步，窗口。对 \(\mathrm{Exc}\)、\(C=C_t\)、\(\eta=\varepsilon/(2C_K)\) 用窗口引理（引理 2），得到 \(Y\)，\(X^{1/J}\le Y\)，\(Y^2\le X\)，使对 \(x\in[Y,Y^2]\)，\(\mathrm{Exc}\) 中不超过 \(x^{C_t}\) 的元素都不超过 \(x^{\varepsilon/(2C_K)}\)。

第四步，逐个扭的界。设 \(x\in[Y,Y^2]\)，\(1\le i\le x^{C_t}\)，\(L_1\) 是次数为 \(\ell^m\) 的层，\(m\le a(1+\log x)\)。若 \(i\notin\mathrm{Exc}\)，由 \((\mathrm{Iw1})\)，\(h_\ell(L_1,i)\le R(\max(m,j_0)+c+B)\)；而 \(B\le C_t\log X/\log\ell\le2C_tJ\log x\)（因 \(X\le x^J\)），所以这至多是 \(C(1+\log x)\)。若 \(i\in\mathrm{Exc}\)，则 \(i\le x^{\varepsilon/(2C_K)}\)；由 \((\mathrm{Iw2})\)，\(h_\ell(L_1,i)\le k_\ell(L_2,i)+Rm\)，\(L_2\) 是次数 \(\ell^{j_0}\) 的固定的层，次数至多某个 \(n_0\)，判别式满足 \(\log(2|d_{L_2}|)\le c_0x^{\varepsilon/4}\)（代码中的一个引理，证明没有读过；\(L_0\) 的判别式中出现 \(q,d\)，而 \(\log(qd)\le X^{\varepsilon/(4J)}\le x^{\varepsilon/4}\)）。由 (K)，\(k_\ell(L_2,i)\log\ell=\log\#H^2\)，所以
\[
k_\ell(L_2,i)\le\frac1{\log2}\exp\bigl((2i\,n_0)^{C_K}\log(2|d_{L_2}|)\bigr)\le\frac1{\log2}\exp\bigl((2n_0)^{C_K}x^{\varepsilon/2}\cdot c_0x^{\varepsilon/4}\bigr)\le\exp(Cx^{3\varepsilon/4}),
\]
这里 \(C\) 已放大以吸收因子 \(1/\log2\)。两种情形合起来，\(h_\ell(L_1,i)+1\le C(1+\log x)+2\exp(Cx^{3\varepsilon/4})\)。

第五步，求和。\(\sum_{i<t(x)}\le x^{C_t}\bigl(C(1+\log x)+2\exp(Cx^{3\varepsilon/4})\bigr)\le\exp(x^{4\varepsilon/5})\) 对 \(x\ge x_0\) 成立，因为 \(\tfrac34\varepsilon<\tfrac45\varepsilon\)。取 \(X_0\) 使 \(X_0^{1/J}\ge x_0\)。连同第一步得到 \((\mathrm{Win2})\) 与 \((\mathrm{WinB})\)。

命题的 (a)–(c) 没有可读的书面证明。(a) 的机制是 Iwasawa 理论中“扭过的余不变量的长度是常数加上 \(\sum_rv_\ell(i-s_r)\)”（[[zp-extensions]]），但代码并不把中心等同于特征幂级数的零点，而是在陈述中把它们当作数据；它的证明约三十个文件，没有读过。(b) 由 Ferrero–Washington 定理的有界秩形式得到（代码中有形式证明，没有读过），其中由有界秩到塔条件（\(X'_\infty\) 的生成元个数）这一步也没有读过。(c) 是关于一致性的额外陈述，它也用到 Ferrero–Washington 定理（对 \(\mathbb Q(\psi)(\sqrt{-1})\)），见下。

### 中心个数的一致性

\(J\) 只依赖于 \(R\)。辅助素数 \(q,d\) 随 \(X\) 增长；若 \(\ell=2\) 处中心的个数 \(R_0\) 依赖于 \((q,d)\)，\(J\) 就会依赖于 \(X\)，窗口引理给出的 \(Y\ge X^{1/J}\) 就不再有用。命题 (c) 要求一个与 \((q,d)\) 无关的 \(R_0\)。同余条件在这里起作用：\(\mathbb Q\) 的分圆 \(\mathbb Z_2\) 扩张的 Galois 群是 \(\mathbb Z_2^\times/\{\pm1\}\cong1+4\mathbb Z_2\)，\(q\) 的 Frobenius 是 \(\pm q\) 的类。\(q\equiv3\pmod8\) 时 \(-q\equiv5\pmod8\) 拓扑生成 \(1+4\mathbb Z_2\)，所以 \(q\) 在其中惰性，只有一个素位；\(d\equiv7\pmod{16}\) 时 \(-d\equiv9\pmod{16}\) 生成指数为 \(2\) 的子群 \(1+8\mathbb Z_2\)，所以 \(d\) 上方恰有两个素位。于是在 \(\mathbb Q(\psi)(\sqrt{-1})\) 的塔中，\(q,d\) 上方的素位个数有与 \((q,d)\) 无关的上界，而添加 \(\sqrt{-q},\sqrt{-d}\) 时 Iwasawa 模的秩的增长由这些素位控制（Kida 公式型的现象）。代码在这个基础上经两步二次扩张证明了 \(R_0=4(g+6[\mathbb Q(\psi):\mathbb Q])\)，\(g\) 是 \(\mathbb Q(\psi)(\sqrt{-1})\) 的秩界 {{status:code-review}}；这个论证没有读过。

## 例子

\(B_\psi\) 由 \(3\) 与 \(o\cdot M\cdot p_K\cdot h^\ast\cdot p_1\) 的奇素因子组成，\(p_K\) 是不整除 \(M\) 的最小的素数 \(p\equiv3\pmod4\)、\(p\ge7\)，\(h^\ast\) 是 \(\mathbb Q(\sqrt{-p_K})\) 的类数，\(p_1\) 是另一个辅助素数；\(\psi=1\) 时 \(p_K=7\)、\(h^\ast=1\)、\(p_1=3\)，\(B_\psi=\{3,7\}\)。对 \(\ell=3\)，\(L_0=\mathbb Q(\zeta_3)\)；\(3\) 是正则素数，\(\mathbb Q(\zeta_{3^n})\) 的类数都与 \(3\) 互素，塔的 Iwasawa 模的秩很小。\((\mathrm{Iw1})\) 的形状在 \(\mathbb Q\) 上的实例见 [[window-lemma]] 的例子：\(\ell=37\) 时长度与 \(1+v_{37}(i-s)\) 相符，只有一个中心。

\(J\) 的大小。取 \(R=3\)、\(C_K=1\)、\(C_t=401\)、\(\varepsilon=\tfrac1{100}\)，则 \(J=32\cdot80200^3\approx1.65\times10^{16}\)。窗口 \([Y,Y^2]\) 只保证 \(Y\ge X^{1/J}\)：要得到 \(Y\ge10^{100}\)，\(X\) 要大于 \(10^{1.65\times10^{18}}\)。这又一次说明论证是渐近的。

## 在本问题中的作用

\((\mathrm{Win})\) 给出 \(\text{Ш}\) 窗口界 (V) 的窗口，以及 \(\ell=2\) 部分的界；\(B_\psi\) 中的素数的界在加部的计数中用到（[[sha-window-bound-v]]、[[plus-part-bound-p]]）。加部界 (P) 对 \((\mathrm{Win})\) 给出的同一个窗口陈述，两者在 [[joint-window-statement]] 中合并。\((\mathrm{Win})\) 依赖于 \((\mathrm{Iw})\)、Ferrero–Washington 定理、(K)、窗口引理与 \(\ell=2\) 处的一致性；其中只有窗口引理有完整的书面证明，由它们推出 \((\mathrm{Win})\) 的这一步的书面证明是相对的，见上。一致性是承重点 (D) 中的一项（[[load-bearing-d-sha-plus]]）。

## 出处

- paper-rubinstein-zeta §III.9.4（“The window”：\((\mathrm{Iw})\) 的第一子句 (III.262)–(III.263)、层的定义、中心是数据；表中第一行），列表 (C)（\((\mathrm{Win})\) 与 \((\mathrm{Iw})\) 没有已发表的对应物）。
- paper-jaswal-zenodo §5.2（“The prime 2 and the small primes”：\((\mathrm{Win})\) 的陈述与 \(B_\psi\)）；paper-zhang-ihes §5.5（\(L_0=A(\sqrt{-1},\sqrt{-q},\sqrt{-d})\)，\(h_2(E,j)\le1+h_2(L,j)\)，\(R\) 与 \(q,d\) 无关）；paper-naskrecki-guide §6。
- 分圆 \(\mathbb Z_2\) 扩张中素数的分解：Washington 1997。Kida 1980。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean`（`BConst`、`ThmBab`、`IsBWindow`、`BaAt`、`BbAt`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/SecondBound.lean`（`jZero`、`ABound`、`SecondBound`、`TwoBase`、`TwoIn`、`FixedIn`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/ThmBabOf.lean`（`UpperTheory.V.Win.thmBab_of`）、`PartA.lean`、`PartB.lean`、`Point2.lean`、`Final.lean`；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/ThmBabOfLemmaK.lean`（`thmBab_of_lemmaK`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/NumberFieldTowers/XTwApplyApply.lean`（`IsTower`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/AdditiveValuationNorms/ABoundOfIsTower.lean`（`UpperTheory.V.PropA.aBound_of_isTower`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/QuadraticExtensions/IsAlgClosureRat.lean`（`towerTwo`、`towerFixed`、`baseRk`、`twoIn`、`fixedIn`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/StmtFields.lean`（`Bchi`）。
