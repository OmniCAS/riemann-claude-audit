## 定义

设 \(K\) 是数域，\(M\) 是离散 \(G_K\) 模。一个整体类如果在每个位处的限制都为零，就称为**局部平凡**的；它们组成的群
\[
\text{Ш}^i(K,M)=\ker\Bigl(H^i(K,M)\to\prod_vH^i(K_v,M)\Bigr)
\]
称为 \(M\) 的 **Tate–Shafarevich 群**（Tate–Shafarevich group），它度量局部–整体原理的失效。对有限的位集合 \(S\) 与 \(G_{K,S}\) 模，只在 \(S\) 的位处取局部条件的 \(\text{Ш}^i(K,S,M)\) 见[[poitou-tate-duality]]。最有名的例子是椭圆曲线 \(A/K\) 的 \(\text{Ш}(A/K)=\ker\bigl(H^1(K,A)\to\prod_vH^1(K_v,A)\bigr)\)，它的元素是处处有局部点而没有整体点的主齐性空间。这一部的 \(\text{Ш}\) 不是椭圆曲线的 \(\text{Ш}\)，而是分圆 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\) 的 \(\text{Ш}^1\)，记作 \(\text{Ш}^1_\ell(F,e)\)（定义见 [[sha-of-tate-twist]]）。

最简单的情形是平凡系数。设 \(S\) 含 \(\ell\) 上方的位与无穷位，\(M=\mathbb Z/\ell\)，\(G_{K,S}\) 平凡作用。\(H^1(G_{K,S},\mathbb Z/\ell)=\operatorname{Hom}(G_{K,S},\mathbb Z/\ell)\)，在 \(v\in S\) 处局部平凡意味着对应的循环扩张在 \(v\) 处完全分裂；连同在 \(S\) 之外不分歧，扩张处处不分歧，并且 \(S\) 中的素理想完全分裂。由类域论，
\[
\text{Ш}^1(K,S,\mathbb Z/\ell)\cong\operatorname{Hom}\bigl(\operatorname{Cl}(K)/\langle[\mathfrak p]:\mathfrak p\in S\rangle,\ \mathbb Z/\ell\bigr).
\]
所以 Tate–Shafarevich 群是类群的推广，而带 Tate 扭的群是类群的“高次类比”。

## 陈述

设 \(\ell\) 是奇素数，\(F_\ell=\mathbb Q(\zeta_\ell)\)，\(\Delta=\operatorname{Gal}(F_\ell/\mathbb Q)\cong(\mathbb Z/\ell)^\times\)，\(\omega\colon\Delta\to\mathbb Z_\ell^\times\) 是 Teichmüller 特征（\(\sigma(\zeta_\ell)=\zeta_\ell^{\omega(\sigma)}\)），\(A\) 是 \(F_\ell\) 的类群的 \(\ell\) 部分，\(A(\omega^i)\) 是 \(\Delta\) 经 \(\omega^i\) 作用的分量。

命题（\(\mathbb Q\) 上的群与分圆域的类群）。设 \(e\ge1\)，\((\ell-1)\nmid e\)。则
\[
\text{Ш}^1_\ell(\mathbb Q,e)[\ell]\;\cong\;\operatorname{Hom}_\Delta\bigl(A/\ell A,\ \mu_\ell^{\otimes(-e)}\bigr),
\]
所以 \(\text{Ш}^1_\ell(\mathbb Q,e)\ne0\) 当且仅当 \(A(\omega^{-e})\ne0\)。

推论。(a) \(e\) 为奇数时，\(\omega^{-e}\) 是奇特征，\(\text{Ш}^1_\ell(\mathbb Q,e)\ne0\) 当且仅当 \(\ell\) 整除 \(B_k\)，其中 \(2\le k\le\ell-3\)，\(k\equiv e+1\pmod{\ell-1}\)（Herbrand–Ribet 定理，[[cyclotomic-class-groups-plus-minus]]）。(b) \(e\) 为偶数时，\(\omega^{-e}\) 是偶特征，\(A(\omega^{-e})\) 落在 \(A\) 的加部；所以 Vandiver 猜想在 \(\ell\) 处成立当且仅当对一切偶数 \(e\)（\((\ell-1)\nmid e\)）\(\text{Ш}^1_\ell(\mathbb Q,e)=0\)（[[vandiver-conjecture]]）。

## 证明

记 \(S=\{\ell,\infty\}\)，\(W=\mathbb Q_\ell/\mathbb Z_\ell(-e)\)。

第一步，从 \(\mathbb Q_\ell/\mathbb Z_\ell\) 系数到 \(\mathbb Z/\ell\) 系数。\(\chi_{\mathrm{cyc}}\) 把 \(G_{\mathbb Q,S}\) 与 \(G_{\mathbb Q_\ell}\) 都映满 \(\mathbb Z_\ell^\times\)；取 \(\sigma\) 使 \(\chi_{\mathrm{cyc}}(\sigma)\) 模 \(\ell\) 是原根，则 \((\ell-1)\nmid e\) 时 \(\chi_{\mathrm{cyc}}(\sigma)^{-e}-1\) 是单位，所以整体与局部的 \(H^0(\cdot,W)\) 都是零。由 \(0\to W[\ell]\to W\xrightarrow{\ell}W\to0\)，\(H^1(\cdot,W[\ell])\cong H^1(\cdot,W)[\ell]\)，整体与局部相容，于是 \(\text{Ш}^1(\mathbb Q,W)[\ell]\cong\text{Ш}^1(\mathbb Q,W[\ell])\)，\(W[\ell]=\mu_\ell^{\otimes(-e)}\)。

第二步，上升到 \(F_\ell\)。\(F_\ell/\mathbb Q\) 只在 \(\ell\) 与 \(\infty\) 分歧，\(G_{F_\ell,S}\) 是 \(G_{\mathbb Q,S}\) 的正规开子群，商为 \(\Delta\)，\(|\Delta|=\ell-1\) 与 \(\ell\) 互素；\(\ell\) 在 \(F_\ell\) 中完全分歧，只有一个素理想 \(\lambda=(1-\zeta_\ell)\) 在它上方，局部扩张的群也是 \(\Delta\)。由[[continuous-group-cohomology]]的命题 (b)，整体与局部的 \(H^1\) 都等于 \(F_\ell\) 上的 \(H^1\) 的 \(\Delta\) 不变量，所以 \(\text{Ш}^1(\mathbb Q,W[\ell])=\text{Ш}^1(F_\ell,W[\ell])^\Delta\)。

第三步，\(F_\ell\) 上的计算。\(G_{F_\ell}\) 在 \(\mu_\ell^{\otimes(-e)}\) 上平凡，所以 \(\text{Ш}^1(F_\ell,\mu_\ell^{\otimes(-e)})=\text{Ш}^1(F_\ell,\mathbb Z/\ell)\otimes\mu_\ell^{\otimes(-e)}\)，\(\Delta\) 在两个因子上同时作用。由定义部分的类域论描述（\(F_\ell\) 全虚，\(\lambda\) 是主理想），\(\text{Ш}^1(F_\ell,\mathbb Z/\ell)=\operatorname{Hom}(A/\ell A,\mathbb Z/\ell)\)，Artin 映射与 \(\Delta\) 的作用相容。于是 \(\text{Ш}^1(F_\ell,W[\ell])=\operatorname{Hom}(A/\ell A,\mu_\ell^{\otimes(-e)})\)，其 \(\Delta\) 不变量即 \(\operatorname{Hom}_\Delta(A/\ell A,\mu_\ell^{\otimes(-e)})\)。它非零当且仅当 \(A/\ell A\) 的 \(\omega^{-e}\) 分量非零，即 \(A(\omega^{-e})\ne0\)。\(\ell\) 准素的挠群非零当且仅当它的 \(\ell\) 挠非零，命题得证。

推论。(a) 取 \(i\equiv-e\pmod{\ell-1}\)，\(1\le i\le\ell-2\)，\(i\) 为奇数。\(i=1\) 时 \(A(\omega)=0\)；\(3\le i\le\ell-2\) 时，Herbrand–Ribet 定理说 \(A(\omega^i)\ne0\) 当且仅当 \(\ell\mid B_{\ell-i}\)，而 \(\ell-i\equiv e+1\pmod{\ell-1}\)。(b) \(\omega^i(-1)=(-1)^i\)，所以偶数 \(i\) 的分量 \(A(\omega^i)\) 合起来是 \(A^+\)，而 \(A^+=0\) 就是 Vandiver 猜想；\(i\) 取遍偶的剩余类 \(i\not\equiv0\) 时 \(e\equiv-i\) 取遍偶的 \(e\not\equiv0\)，而 \(A(\omega^0)\) 是 \(\mathbb Q\) 的类群的 \(\ell\) 部分，等于零。

## 例子

\(\ell=37\)：\(37\) 只整除 \(B_{32}\)（偶数 \(k\le34\) 中），所以在 \(36\nmid e\) 的 \(e\) 中，\(\text{Ш}^1_{37}(\mathbb Q,e)\ne0\) 恰当 \(e\equiv31\pmod{36}\)；这是减部。\(e\equiv0\pmod{36}\) 的情形不在命题之内；出处中经 Iwasawa 理论的另一证明说明那里也是零，因为 \(A(\omega^0)\) 是 \(\mathbb Q\) 的类群的 \(37\) 部分。计算一栏列出 \(1000\) 以下的全部 \(81\) 个非正则对 \((\ell,k)\)，涉及 \(64\) 个非正则素数，例如 \((59,44)\) 给出 \(e\equiv43\pmod{58}\)，\((157,62)\) 与 \((157,110)\) 给出模 \(156\) 的两个剩余类（[计算一栏](#/computations?at=sha-bernoulli)）。偶数 \(e\) 的情形：Vandiver 猜想已对 \(\ell<2^{31}\) 验证，所以这些 \(\ell\) 与偶数 \(e\)（\((\ell-1)\nmid e\)）都有 \(\text{Ш}^1_\ell(\mathbb Q,e)=0\)。

## 在本问题中的作用

这一部的 \(\text{Ш}\) 窗口界 (V) 界定的正是宿主域上 Tate 扭的 \(\text{Ш}^1\)（[[sha-window-bound-v]]）。上面的命题给出它们与分圆域类群的对照：奇数次扭对应减部，由 Bernoulli 数控制；偶数次扭对应加部，即 Vandiver 猜想所说的部分。(V) 与 Vandiver 猜想的比较以这个对照为基础。

## 出处

- Tate–Shafarevich 群与类域论的描述：Neukirch–Schmidt–Wingberg 2008 第八章；Milne 2006（*Arithmetic Duality Theorems*）第一章；椭圆曲线的 \(\text{Ш}\)：Silverman 2009 第十章。
- 命题的另一种证明（经 Iwasawa 理论，并对 \((\ell-1)\mid e\) 也成立的“\(A(\omega^{-e})=0\Rightarrow\text{Ш}^1_\ell(\mathbb Q,e)=0\)”）：paper-rubinstein-zeta §III.9.5（Proposition G3 及其推论 (a)–(c)，引用 Washington 第一版 Prop. 6.16、Thm. 6.17、Cor. 5.14、Prop. 13.22）。
- Herbrand–Ribet 定理：Herbrand 1932；Ribet 1976；Washington 1997。Vandiver 猜想的验证：Hart–Harvey–Ong 2017。
- 计算：`scripts/computations/sha_bernoulli.py`。
