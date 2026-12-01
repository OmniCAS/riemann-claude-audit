## 定义

设 \(K\) 是数域，\(M\) 是离散 \(G_K\) 模。一个整体类如果在每个位处的限制都为零，就称为**局部平凡**的；它们组成的群
\[
\text{Ш}^n(K,M)=\ker\Bigl(H^n(K,M)\to\prod_vH^n(K_v,M)\Bigr)
\]
称为 \(M\) 的 **Tate–Shafarevich 群**（Tate–Shafarevich group），它度量局部–整体原理的失效。对有限的位集合 \(S\) 与 \(G_{K,S}\) 模，只在 \(S\) 的位处取局部条件的 \(\text{Ш}^n(K,S,M)\) 见[[poitou-tate-duality]]。最有名的例子是椭圆曲线 \(A/K\) 的 \(\text{Ш}(A/K)=\ker\bigl(H^1(K,A)\to\prod_vH^1(K_v,A)\bigr)\)，它的元素是处处有局部点而没有整体点的主齐性空间。这一部的 \(\text{Ш}\) 不是椭圆曲线的 \(\text{Ш}\)，而是分圆 Tate 扭的 \(\text{Ш}^1\)：对数域 \(F\)、奇素数 \(\ell\) 与整数 \(i\)，记 \(S_\ell\) 为 \(F\) 的 \(\ell\) 上方的位与无穷位组成的集合，令 \(\text{Ш}^1_\ell(F,i)=\text{Ш}^1\bigl(F,S_\ell,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\)。

最简单的情形是平凡系数。设 \(S\) 含 \(\ell\) 上方的位与无穷位，\(M=\mathbb Z/\ell\)，\(G_{K,S}\) 平凡作用。\(H^1(G_{K,S},\mathbb Z/\ell)=\operatorname{Hom}(G_{K,S},\mathbb Z/\ell)\)，在 \(v\in S\) 处局部平凡意味着对应的循环扩张在 \(v\) 处完全分裂；连同在 \(S\) 之外不分歧，扩张处处不分歧，并且 \(S\) 中的素理想完全分裂。由类域论，
\[
\text{Ш}^1(K,S,\mathbb Z/\ell)\cong\operatorname{Hom}\bigl(\operatorname{Cl}(K)/\langle[\mathfrak p]:\mathfrak p\in S\rangle,\ \mathbb Z/\ell\bigr).
\]
所以 Tate–Shafarevich 群是类群的推广，而带 Tate 扭的群是类群的“高次类比”。

## 陈述

设 \(\ell\) 是奇素数，\(F_\ell=\mathbb Q(\zeta_\ell)\)，\(\Delta=\operatorname{Gal}(F_\ell/\mathbb Q)\cong(\mathbb Z/\ell)^\times\)，\(\omega\colon\Delta\to\mathbb Z_\ell^\times\) 是 Teichmüller 特征（\(\sigma(\zeta_\ell)=\zeta_\ell^{\omega(\sigma)}\)），\(A\) 是 \(F_\ell\) 的类群的 \(\ell\) 部分，\(A(\omega^j)\) 是 \(\Delta\) 经 \(\omega^j\) 作用的分量。

命题（\(\mathbb Q\) 上的群与分圆域的类群）。设 \(i\ge1\)，\((\ell-1)\nmid i\)。则
\[
\text{Ш}^1_\ell(\mathbb Q,i)[\ell]\;\cong\;\operatorname{Hom}_\Delta\bigl(A/\ell A,\ \mu_\ell^{\otimes(-i)}\bigr),
\]
所以 \(\text{Ш}^1_\ell(\mathbb Q,i)\ne0\) 当且仅当 \(A(\omega^{-i})\ne0\)。

推论。(a) \(i\) 为奇数时，\(\omega^{-i}\) 是奇特征，\(\text{Ш}^1_\ell(\mathbb Q,i)\ne0\) 当且仅当 \(\ell\) 整除 \(B_k\)，其中 \(2\le k\le\ell-3\)，\(k\equiv i+1\pmod{\ell-1}\)（Herbrand–Ribet 定理，[[cyclotomic-class-groups-plus-minus]]）。(b) \(i\) 为偶数时，\(\omega^{-i}\) 是偶特征，\(A(\omega^{-i})\) 落在 \(A\) 的加部；所以 Vandiver 猜想在 \(\ell\) 处成立当且仅当对一切偶数 \(i\)（\((\ell-1)\nmid i\)）\(\text{Ш}^1_\ell(\mathbb Q,i)=0\)。

## 证明

记 \(S=\{\ell,\infty\}\)，\(W=\mathbb Q_\ell/\mathbb Z_\ell(-i)\)。

第一步，从 \(\mathbb Q_\ell/\mathbb Z_\ell\) 系数到 \(\mathbb Z/\ell\) 系数。\(\chi_{\mathrm{cyc}}\) 把 \(G_{\mathbb Q,S}\) 与 \(G_{\mathbb Q_\ell}\) 都映满 \(\mathbb Z_\ell^\times\)；取 \(\sigma\) 使 \(\chi_{\mathrm{cyc}}(\sigma)\) 模 \(\ell\) 是原根，则 \((\ell-1)\nmid i\) 时 \(\chi_{\mathrm{cyc}}(\sigma)^{-i}-1\) 是单位，所以整体与局部的 \(H^0(\cdot,W)\) 都是零。由 \(0\to W[\ell]\to W\xrightarrow{\ell}W\to0\)，\(H^1(\cdot,W[\ell])\cong H^1(\cdot,W)[\ell]\)，整体与局部相容，于是 \(\text{Ш}^1(\mathbb Q,W)[\ell]\cong\text{Ш}^1(\mathbb Q,W[\ell])\)，\(W[\ell]=\mu_\ell^{\otimes(-i)}\)。

第二步，上升到 \(F_\ell\)。\(F_\ell/\mathbb Q\) 只在 \(\ell\) 与 \(\infty\) 分歧，\(G_{F_\ell,S}\) 是 \(G_{\mathbb Q,S}\) 的正规开子群，商为 \(\Delta\)，\(|\Delta|=\ell-1\) 与 \(\ell\) 互素；\(\ell\) 在 \(F_\ell\) 中完全分歧，只有一个素理想 \(\lambda=(1-\zeta_\ell)\) 在它上方，局部扩张的群也是 \(\Delta\)。由[[continuous-group-cohomology]]的命题 (b)，整体与局部的 \(H^1\) 都等于 \(F_\ell\) 上的 \(H^1\) 的 \(\Delta\) 不变量，所以 \(\text{Ш}^1(\mathbb Q,W[\ell])=\text{Ш}^1(F_\ell,W[\ell])^\Delta\)。

第三步，\(F_\ell\) 上的计算。\(G_{F_\ell}\) 在 \(\mu_\ell^{\otimes(-i)}\) 上平凡，所以 \(\text{Ш}^1(F_\ell,\mu_\ell^{\otimes(-i)})=\text{Ш}^1(F_\ell,\mathbb Z/\ell)\otimes\mu_\ell^{\otimes(-i)}\)，\(\Delta\) 在两个因子上同时作用。由定义部分的类域论描述（\(F_\ell\) 全虚，\(\lambda\) 是主理想），\(\text{Ш}^1(F_\ell,\mathbb Z/\ell)=\operatorname{Hom}(A/\ell A,\mathbb Z/\ell)\)，Artin 映射与 \(\Delta\) 的作用相容。于是 \(\text{Ш}^1(F_\ell,W[\ell])=\operatorname{Hom}(A/\ell A,\mu_\ell^{\otimes(-i)})\)，其 \(\Delta\) 不变量即 \(\operatorname{Hom}_\Delta(A/\ell A,\mu_\ell^{\otimes(-i)})\)。它非零当且仅当 \(A/\ell A\) 的 \(\omega^{-i}\) 分量非零，即 \(A(\omega^{-i})\ne0\)。\(\ell\) 准素的挠群非零当且仅当它的 \(\ell\) 挠非零，命题得证。

推论。(a) 取 \(j\equiv-i\pmod{\ell-1}\)，\(1\le j\le\ell-2\)，\(j\) 为奇数。\(j=1\) 时 \(A(\omega)=0\)；\(3\le j\le\ell-2\) 时，Herbrand–Ribet 定理说 \(A(\omega^j)\ne0\) 当且仅当 \(\ell\mid B_{\ell-j}\)，而 \(\ell-j\equiv i+1\pmod{\ell-1}\)。(b) \(\omega^j(-1)=(-1)^j\)，所以偶数 \(j\) 的分量 \(A(\omega^j)\) 合起来是 \(A^+\)，而 \(A^+=0\) 就是 Vandiver 猜想；\(j\) 取遍偶的剩余类 \(j\not\equiv0\) 时 \(i\equiv-j\) 取遍偶的 \(i\not\equiv0\)，而 \(A(\omega^0)\) 是 \(\mathbb Q\) 的类群的 \(\ell\) 部分，等于零。

## 例子

\(\ell=37\)：\(37\) 只整除 \(B_{32}\)（偶数 \(k\le34\) 中），所以在 \(36\nmid i\) 的 \(i\) 中，\(\text{Ш}^1_{37}(\mathbb Q,i)\ne0\) 恰当 \(i\equiv31\pmod{36}\)；这是减部。\(i\equiv0\pmod{36}\) 的情形不在命题之内。其他非正则对给出同样形状的结论，例如 \((59,44)\) 给出 \(i\equiv43\pmod{58}\)，\((157,62)\) 与 \((157,110)\) 给出模 \(156\) 的两个剩余类。偶数 \(i\) 的情形：Vandiver 猜想已对 \(\ell<2^{31}\) 验证，所以这些 \(\ell\) 与偶数 \(i\)（\((\ell-1)\nmid i\)）都有 \(\text{Ш}^1_\ell(\mathbb Q,i)=0\)。

## 在本问题中的作用

主线用到的是这一图景中“奇”的一半，而且只用一个上界。对含于 \(\mathbb Q(\mu_N)\) 的 CM 域 \(E\)，主线的**奇类**是 \(E\) 的绝对 Galois 群取值于 \(\mathcal O/\ell^n(-e)\) 的余循环：在 \(\ell\) 之外不分歧，在 \(\ell\) 上方满足局部条件，在 \(g\mapsto cgc\)（\(c\) 为复共轭）下变号；\(e=0\) 时它们是处处不分歧的同态。它们是 \(\text{Ш}^1(E,\mathcal O/\ell^n(-e))\) 的奇部分的模型，两者之间的比较没有证明（[[even-odd-classes]]）。代替 Mazur–Wiles 主猜想的是一个有限层的显式上界：对每个 \(t\ge0\) 有整数 \(0<X\le2^{4(N+t+3)^{27}}h_E\)，使对一切 \(\ell\)、\(\mathcal O\)、\(n\) 与 \(e<t\)，奇类的长度不超过 \(v_{\mathcal O}(X)\)；它由 Gauss 和的 Euler 系证明（[[odd-class-bound]]、[[euler-systems]]）。这个界进入三角的代价（[[kummer-maps]]）、分母的界（[[ribet-element]]）与正则扭族的存在（[[fit-twists-exist]]）。偶类，也就是推论 (b) 所说加部的类比，不需要界：它们被三角中的辅助位逐个消去（[[triangle-primes]]），所以 Vandiver 猜想不进入主线。

## 出处

- Tate–Shafarevich 群与类域论的描述：Neukirch–Schmidt–Wingberg 2008 第八章；Milne 2006（*Arithmetic Duality Theorems*）第一章；椭圆曲线的 \(\text{Ш}\)：Silverman 2009 第十章。
- 分圆域类群的特征分量、Herbrand–Ribet 定理与主猜想：Herbrand 1932；Ribet 1976；Mazur–Wiles 1984；Washington 1997。Vandiver 猜想的验证：Hart–Harvey–Ong 2017。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/Main/SelmerModules.lean`（`New.Selmer.shaOdd`：奇类）；`Lib/Cyclotomic/OddSha.lean`（`New.exists_length_shaOdd_le`：奇类长度的显式界）；`New/Congruences/FirstOrder/EvenClasses.lean`（`New.Selmer.evenClasses`）；`New/Congruences/FirstOrder/TrianglePrimes.lean`（`New.Selmer.exists_isPrimeTriangle`：消去偶类的辅助位）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.39 (c) 与定理 B.41，第 482–484 页；§39.1，第 379 页；§39.3，第 381 页。
