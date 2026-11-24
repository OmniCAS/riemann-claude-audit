## 定义

设 \(F\) 是数域，\(\ell\) 是素数，\(S_\ell\) 是 \(F\) 在 \(\ell\) 上方的有限位，\(G_{F,S_\ell}\) 是 \(F\) 在 \(S_\ell\) 与无穷位之外不分歧的极大扩张的 Galois 群，\(\chi_{\mathrm{cyc}}\) 是 \(\ell\) 进分圆特征（它在 \(S_\ell\) 之外不分歧，所以经过 \(G_{F,S_\ell}\)）。对整数 \(e\)，令 \(W_e=\mathbb Q_\ell/\mathbb Z_\ell(-e)\)（[[continuous-group-cohomology]]）。**Tate 扭的 Tate–Shafarevich 群**是
\[
\text{Ш}^1_\ell(F,e)=\ker\Bigl(H^1(G_{F,S_\ell},W_e)\to\prod_{v\in S_\ell}H^1(F_v,W_e)\Bigr),
\]
它的**长度** \(h_\ell(F,e)=\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(F,e)\in\{0,1,2,\dots\}\cup\{\infty\}\)；有限时 \(\#\text{Ш}^1_\ell(F,e)=\ell^{h_\ell(F,e)}\)。与它对偶的量是 \(H^2(G_{F,S_\ell},\mathbb Z_\ell(e+1))\) 的长度，记作 \(k_\ell(F,e)\)。

三点说明。

(a) 无穷位。定义只在 \(\ell\) 上方取局部条件。若 \(\ell\) 是奇素数，实位与复位处的 \(H^1\) 都是零（Galois 群的阶是 \(2\)，与 \(\ell\) 准素的系数互素）；若 \(F\) 全虚，没有实位。所以在这两种情形下 \(\text{Ш}^1_\ell(F,e)\) 就是标准的 \(\text{Ш}^1(F,S_\ell\cup S_\infty,W_e)\)（[[tate-shafarevich-groups]]）。这一部的宿主域都是 CM 域，因而全虚。

(b) \(e\ge1\) 时的含义。对 \(v\nmid\ell\)，Frobenius 在 \(W_e\) 上作用为乘以 \(Nv^{-e}\ne1\)，\(H^1(G_v/I_v,W_e)=W_e/(Nv^{-e}-1)W_e=0\)，所以在 \(v\) 处不分歧的类在 \(v\) 处局部平凡。于是在 (a) 的情形下（\(\ell\) 为奇数或 \(F\) 全虚），\(e\ge1\) 时 \(\text{Ш}^1_\ell(F,e)\) 就是 \(H^1(G_F,W_e)\) 中处处局部平凡的类；\(\ell=2\) 而 \(F\) 有实位时，定义在实位处没有局部条件。\(e=0\) 时 Frobenius 平凡地作用，不分歧的类不一定局部平凡，这时 \(\text{Ш}^1_\ell(F,0)\) 是把 \(\ell\) 上方的素理想取为平凡之后的类群的 \(\ell\) 部分的对偶。

(c) 代码中的形式定义。代码固定 \(F\) 的一个代数闭包，用其中的赋值子环定义分解群与惯性群，\(G_{F,S}\) 定义为 \(G_F\) 模去 \(S\) 之外的惯性群生成的闭正规子群，上同调用连续上链定义。一份**\(\ell\) 进分圆数据**由三样东西组成：等于“\(\ell\) 上方的位”的集合 \(S\)、对每个 \(v\in S\) 在代数闭包中选定的一个上方的位、以及满足 \(\chi\circ(G_F\to G_{F,S})=\chi_{\mathrm{cyc}}\) 的同态 \(\chi\colon G_{F,S}\to\mathbb Z_\ell^\times\)。\(S\) 由条件决定，\(\chi\) 因 \(G_F\to G_{F,S}\) 是满射而唯一，只有位的选取是自由的；共轭的分解群给出同构的核，所以长度与这些选取无关。代码证明了这样的数据存在、长度与选取无关 {{status:code-review}}。

## 陈述

命题（\(\text{Ш}\) 的长度不超过 \(H^2\) 的长度）。若 \(\ell\) 是奇素数或 \(F\) 没有实位，则
\[
h_\ell(F,e)=\operatorname{len}\text{Ш}^2\bigl(G_{F,S_\ell},\mathbb Z_\ell(e+1)\bigr)\le k_\ell(F,e).
\]

## 证明

由 Poitou–Tate 对偶的极限形式（[[poitou-tate-duality]] 定理 5），\(\text{Ш}^1(F,S_\ell,W_e)\) 与 \(\text{Ш}^2(F,S_\ell,\mathbb Z_\ell(e+1))\) 互为 Pontryagin 对偶，因为 \(\operatorname{Hom}(W_e,\mu_{\ell^\infty})=\mathbb Z_\ell(e+1)\)。对偶的有限 \(\mathbb Z_\ell\) 模长度相同，无限时两边都是 \(\infty\)。\(\text{Ш}^2\) 是 \(H^2\) 的子模，长度不超过后者。代码中这一不等式由 Poitou–Tate 对偶、局部有限性与局部对偶三条输入经极限过程证明，与这里的论证相同。

### \(K\) 理论的读法

设 \(e\ge1\)。\(H^2(G_{F,S_\ell},\mathbb Z_\ell(e+1))\) 有限（Soulé）；对奇素数 \(\ell\)，它同构于 \(K_{2e}(\mathcal O_F)\otimes\mathbb Z_\ell\)（Quillen–Lichtenbaum 猜想，现由范数剩余同构定理与 Soulé、Dwyer–Friedlander 的工作得到），而由 Borel 定理，\(K_{2e}(\mathcal O_F)\) 是有限群（[[algebraic-k-theory]]、[[algebraic-k-theory]]）。所以 \(\sum_\ell\log\ell\cdot h_\ell(F,e)\) 不超过有限群 \(K_{2e}(\mathcal O_F)\) 的奇数部分的阶的对数（再加上 \(\ell=2\) 的项）。在这个读法下，\(\text{Ш}\) 窗口界 (V) 是宿主域的偶数次 \(K\) 群沿 \(1\le e<x^{401}\) 的一个大小上界（[[sha-window-bound-v]]）。这只是读法：路线的代码只在有效有限性界 (K) 的证明中用到 \(K\) 理论，并且是通过 \(\mathrm{GL}_n(\mathcal O_L)\) 的群同调（[[effective-finiteness-k]]）。

## 例子

\(F=\mathbb Q(\sqrt{-23})\)，\(\ell=3\)，\(e=0\)：类群是 \(\mathbb Z/3\)。\(3\) 在 \(F\) 中分裂，\(3=\mathfrak p\bar{\mathfrak p}\)，而 \(a^2+23b^2=12\) 无整数解，所以 \(\mathfrak p\) 不是主理想，它生成类群。把 \(\mathfrak p,\bar{\mathfrak p}\) 取为平凡后类群变成零，所以 \(\text{Ш}^1_3(F,0)=0\)，而 \(\operatorname{Hom}(\operatorname{Cl}(F),\mathbb Q_3/\mathbb Z_3)=\mathbb Z/3\)：在 \(\ell\) 上方取局部条件会去掉 \(\ell\) 上方素理想生成的部分。

\(e\ge1\) 的例子。\(F=\mathbb Q\)、\(\ell=37\)、\(e=31\)：\(h_{37}(\mathbb Q,31)=1\)：由 Mazur–Wiles 定理（主猜想），长度等于 \(B_{32}/32\) 的分子的 \(37\) 进赋值，而 \(37\) 恰好整除它一次（[[tate-shafarevich-groups]]）；再由范数剩余同构定理，\(K_{62}(\mathbb Z)\otimes\mathbb Z_{37}\cong\mathbb Z/37\)。\(F=\mathbb Q(i)\)、\(\ell=5\)、\(e=4\)：\(\text{Ш}^1_5(\mathbb Q(i),4)=0\)，虽然 \(5\) 整除 \(B_{5,\chi_4}/5=-\tfrac52\)；这个群的消失可以只用局部与整体类域论与一个模 \(25\) 的计算直接证明。

## 在本问题中的作用

这些群是 \(\text{Ш}\) 窗口界 (V) 的对象（[[sha-window-bound-v]]）：宿主域 \(E\) 上，对一切 \(\ell\) 与 \(1\le e<\lfloor x^{401}\rfloor\)，长度 \(h_\ell(E,e)\) 要有限，并且 \(\sum_\ell\log\ell\sum_eh_\ell(E,e)\) 要不超过 \(\exp(\tfrac12x^\varepsilon)\)。上面的命题把它们放进 \(H^2(\cdot,\mathbb Z_\ell(e+1))\)，在那里有效有限性界 (K) 起作用（[[effective-finiteness-k]]）。在记账中，宿主域的这些长度出现在扭位处损失的界里（[[loss-at-twisted-places]]、[[loss-at-twisted-places]]）。

## 出处

- 定义与无穷位的说明：paper-rubinstein-zeta §III.9.1（式 (III.251)，代码中的定义、长度与选取无关）；paper-jaswal-zenodo §5.1（\(e\ge1\) 时不分歧类局部平凡）。
- \(K\) 理论：Soulé 1979（有限性）；Quillen 1973；Borel 1974；Rost、Voevodsky（范数剩余同构）；Dwyer–Friedlander 1985。读法与公告脚注的对照：paper-rubinstein-zeta §III.9.3；alpoge-remark 第 4 页脚注 6。
- \(\text{Ш}^1_5(\mathbb Q(i),4)=0\) 的证明：paper-rubinstein-zeta §III.9.5。
- alpoge-lean-archive：`src/Formalism/GaloisCohomology/Statement.lean`（`LData`、`qzTw`、`zlTw`、`Sha`、`shaLen`、`VLen`、`PTCase`、`PTShaAt`、`Indep`、`LDataExists`）；`src/Formalism/GaloisCohomology/GaloisCohomologyProofs/LdataNonempty.lean`（`ldataExists`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/GaloisLibrary/GaloisCohomologyLength/ShaLenEqShaInv.lean`（`shaLen_eq_shaInv`：与选取无关）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/AdditiveValuationNorms/ShaLeV.lean`（`UpperTheory.V.PropA.shaLeV`：\(h\le k\)）。
