## 陈述

代数 Hecke 特征有 \(\ell\) 进实现，它的局部性质由无穷型与局部分量给出（[[cm-hecke-characters]]、[[l-adic-galois-representations]]）。设 \(E\) 为数域，\(\chi\) 为 \(E\) 的代数 Hecke 特征，导子为 \(\mathfrak f\)，无穷型为 \(n=(n_\varphi)\)，按 [[cm-hecke-characters]] 写在理想上：对全正的 \(\alpha\equiv1\bmod^\times\mathfrak f\)，\(\chi((\alpha))=\prod_{\varphi\colon E\to\mathbb C}\varphi(\alpha)^{n_\varphi}\)。取定 \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，整体与局部的 Artin 映射都规范为把素元送到算术 Frobenius 元。

**定理 1**（\(\ell\) 进实现）。对每个 \(\ell\)、\(\iota\) 与代数的 \(\chi\)，存在唯一的连续特征 \(r_\chi\colon G_E\to\bar{\mathbb Q}_\ell^\times\)，在每个 \(w\nmid\mathfrak f\ell\) 处 \(\iota\,r_\chi(\operatorname{Frob}_w)=\chi(w)\)；它经整体 Artin 映射与 \(\chi\) 相差一个由 \(n\) 决定的 \(\ell\) 进代数因子。

**定理 2**（局部性质）。(a) \(r_\chi\) 在 \(\ell\) 之上的每个位 \(w\) 处是 de Rham 的，并且是潜晶体的，在嵌入 \(\tau\) 处的 Hodge–Tate 跳跃是 \(-n_{\iota\tau}\)；若 \(\chi\) 在 \(w\) 处不分歧，\(r_\chi|_{G_{E_w}}\) 是晶体的。(b) 在每个有限位 \(w\)，\(r_\chi|_{G_{E_w}}\) 的 Weil–Deligne 表示等于 \(\chi_w\circ\mathrm{rec}_w\)，\(\mathrm{rec}_w\) 是局部类域论的互反映射。

### 主线所用的形式

主线在含 \(5040\) 次本原单位根的 CM 域上用定理 1 与定理 2。\(\ell\) 进实现在全复域上构造；\(\ell\) 之上的局部性质不经 Lubin–Tate 理论，而是经基变换化归到分裂位，从定酉群上秩一特征形式的 Galois 表示读出。局部代数特征的定理只证明潜不分歧的情形：在惯性上像有限的特征是权 \(0\) 的潜晶体特征，连同它的跳跃与 Weil 元的作用；周期取为 \(A_{\inf}\) 中 \(\mathrm{GL}_1\) 的 Lang 方程的解。主线不构造 Weil–Deligne 表示，(b) 以“某个多项式零化 Weil 元的作用”这样的局部条件出现。命题 3 只对潜晶体表示证明：跳跃的个数等于秩。主线把条件写在有限理想元上：对 \(\alpha\in E^\times\)，\(\chi(\alpha)=\prod_\sigma\sigma(\alpha)^{-n'_\sigma}\)，所以它的无穷型是 \(n'=-n\)；它又把 Artin 映射规范为把素元送到几何 Frobenius 元，所以它的实现是 \(r_\chi^{-1}\)。定理 2 (a) 在那里形式不变：\(\tau\) 处的跳跃是 \(-n'_{\iota\tau}\)。

### Hodge–Tate 权的个数

设 \(E\) 是数域，\(\Omega\) 是取定的代数闭包；对 \(E\) 的每个有限位 \(w\) 取定 \(\Omega\) 在 \(w\) 上的一个位，分解群记作 \(D_w\subset G_E=\operatorname{Gal}(\Omega/E)\)。设 \(\ell\) 是素数，\(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 是连续表示，\(\tau\colon E\to\bar{\mathbb Q}_\ell\) 是嵌入。“\(r\) 在 \(w\) 处 de Rham”与 Hodge–Tate 跳跃的有限重集 \(J_\tau(r)\subset\mathbb Z\) 这样定义：设 \(j\colon\Omega\to\bar{\mathbb Q}_\ell\) 延拓 \(\tau\) 并诱导取定的位，\(K\) 是 \(j(E)\) 的闭包，\(j\) 给出 \(D_w\cong G_K\)；设 \(r\) 来自连续的 \(\rho\colon G_E\to\mathrm{GL}_a(L)\)，\(L/\mathbb Q_\ell\) 有限且包含 \(K\) 的 Galois 闭包；令 \(V=L^a\)，\(G_K\) 经 \(\rho\) 作用。\(r\) 在 \(w\) 处 de Rham 指 \(V\) 是 de Rham 的；这时 \(i\) 在 \(J_\tau(r)\) 中的重数是
\[
m(i)=\dim_L\operatorname{Fil}^iD_{\tau'}-\dim_L\operatorname{Fil}^{i+1}D_{\tau'} .
\]
这里 \(\tau'\colon K\to L\) 是 \(\tau\) 诱导的嵌入，\(D_{\mathrm{dR}}(V)=(V\otimes_{\mathbb Q_\ell}B_{\mathrm{dR}})^{G_K}\)，
\[
D_{\tau'}=\{x\in D_{\mathrm{dR}}(V):\ c\cdot x=\tau'(c)\,x\ \ (c\in K)\},
\]
左边的 \(c\) 经 \(B_{\mathrm{dR}}\) 作用，右边的 \(\tau'(c)\) 经 \(V\) 作用；\(\operatorname{Fil}^iD_{\tau'}=D_{\tau'}\cap(V\otimes_{\mathbb Q_\ell}\operatorname{Fil}^iB_{\mathrm{dR}})\)；de Rham 指 \(\dim_LD_{\mathrm{dR}}(V)=[K:\mathbb Q_\ell]\dim_LV\)。

**命题 3**。对上面任意一种选取：若 \(\tau\) 诱导 \(w\)（即 \(w=\{x\in\mathcal O_E:|\tau(x)|<1\}\)），且 \(r\) 在 \(w\) 处 de Rham，则 \(J_\tau(r)\) 计重数恰有 \(a\) 个元素。

证明用四条经典输入：(i) 紧群到 \(\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) 的连续同态取值于某个有限扩张 \(L/\mathbb Q_\ell\) 上的 \(\mathrm{GL}_a(L)\)，且 \(L\) 可以取得包含任一给定的有限扩张（Baire 纲定理）；(ii) Fontaine 引理：\(B_{\mathrm{dR}}\) 是域，\(B_{\mathrm{dR}}^{G_K}=K\)，对有限维 \(\mathbb Q_\ell\) 表示 \(V\)，自然映射 \(B_{\mathrm{dR}}\otimes_KD_{\mathrm{dR}}(V)\to B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}V\) 是单射；(iii) \(B_{\mathrm{dR}}\) 的滤过递减、穷尽且分离；(iv) \(G_E\) 在 \(\Omega\) 在 \(w\) 上的位上可迁地作用，诱导取定的位的嵌入 \(j\) 把 \(D_w\) 作为拓扑群等同于 \(G_{E_w}\)。

证明。第一步。\(|\tau(\ell)|=|\ell|<1\)，所以 \(\ell\in w\)，即 \(w\mid\ell\)。\(\tau\) 到 \(\Omega\) 的延拓构成 \(G_E\) 的一个轨道，由 (iv)，\(\Omega\) 在 \(w\) 上的位也构成一个轨道，所以有延拓 \(j\) 诱导取定的位；由 (iv)，\(j\) 把 \(D_w\) 作为拓扑群等同于 \(G_K\)，\(K=E_w\)。

第二步。由 (i)（\(G_E\) 紧），\(r\) 来自取值于 \(\mathrm{GL}_a(L)\) 的连续 \(\rho\)，并且 \(L\) 包含 \(K\) 的 Galois 闭包。由定义，\(V\) 是 de Rham 的，\(i\) 在 \(J_\tau(r)\) 中的重数是 \(m(i)\)。

第三步：\(\dim_LD_{\tau'}=a\)。\(L\) 包含 \(K\) 的全部嵌入 \(\sigma\colon K\to L\)，故 \(K\otimes_{\mathbb Q_\ell}L\cong\prod_\sigma L\)；记 \(e_\sigma\) 为对应的幂等元，则 \(D_{\mathrm{dR}}(V)=\bigoplus_\sigma D_\sigma\)，\(D_\sigma=e_\sigma D_{\mathrm{dR}}(V)\) 是 \(K\) 按 \(\sigma\) 作用的部分。\(e_\sigma(B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}L)=B_{\mathrm{dR}}\otimes_{K,\sigma}L\) 是秩 \([L:\sigma K]\) 的自由 \(B_{\mathrm{dR}}\) 模，所以 \(e_\sigma(B_{\mathrm{dR}}\otimes_{\mathbb Q_\ell}V)\) 是秩 \([L:\sigma K]\dim_LV\) 的自由模。(ii) 的单射把秩为 \(\dim_KD_\sigma=[L:\sigma K]\dim_LD_\sigma\) 的 \(B_{\mathrm{dR}}\otimes_KD_\sigma\) 映入这个模，故 \(\dim_LD_\sigma\le a\)。嵌入共有 \([K:\mathbb Q_\ell]\) 个，而 \(V\) 是 de Rham 的，\(\sum_\sigma\dim_LD_\sigma=[K:\mathbb Q_\ell]\,a\)，所以每个 \(D_\sigma\) 的维数都是 \(a\)，特别地 \(\dim_LD_{\tau'}=a\)。

第四步：求和。\(V\otimes_{\mathbb Q_\ell}B_{\mathrm{dR}}\) 的元素是有限和 \(\sum_kv_k\otimes b_k\)，由 (iii) 每个 \(b_k\) 落在某个 \(\operatorname{Fil}^i\) 中；对 \(D_{\tau'}\) 的一组基取最小的指标，得到 \(i_0\)，使 \(i\le i_0\) 时 \(\operatorname{Fil}^iD_{\tau'}=D_{\tau'}\)。取 \(V\) 的 \(\mathbb Q_\ell\) 基 \(u_1,\dots,u_t\)，则 \(V\otimes\operatorname{Fil}^i=\bigoplus_ku_k\otimes\operatorname{Fil}^i\)，由 (iii) 这些子空间的交为 \(0\)；有限维空间 \(D_{\tau'}\) 中的递减链 \(\operatorname{Fil}^iD_{\tau'}\) 最终稳定在这个交的一个子空间上，故有 \(i_1>i_0\)，使 \(i\ge i_1\) 时 \(\operatorname{Fil}^iD_{\tau'}=0\)。于是 \(m(i)\ge0\)，在 \([i_0,i_1)\) 之外 \(m(i)=0\)，
\[
|J_\tau(r)|=\sum_im(i)=\dim_L\operatorname{Fil}^{i_0}D_{\tau'}-\dim_L\operatorname{Fil}^{i_1}D_{\tau'}=a .\qquad\blacksquare
\]

证明只用 (i)–(iv)。经典的陈述是：对系数在 \(L\) 中的 \(G_K\) 的 de Rham 表示 \(V\)，\(D_{\mathrm{dR}}(V)\) 是秩 \(\dim_LV\) 的自由 \(K\otimes_{\mathbb Q_\ell}L\) 模，每个嵌入处计重数恰有 \(\dim_LV\) 个 Hodge–Tate 权。命题 3 是它的推论。

## 例子

取 \(E=\mathbb Q\)，\(\chi\) 为在每个素数 \(p\) 处不分歧、\(\chi(p)=p\) 的代数 Hecke 特征；对 \(\alpha>0\) 有 \(\chi((\alpha))=\alpha\)，所以无穷型 \(n=1\)。它的 \(\ell\) 进实现是分圆特征 \(\varepsilon_\ell\)：对 \(p\neq\ell\)，\(\varepsilon_\ell(\operatorname{Frob}_p)=p\)，\(\operatorname{Frob}_p\) 是算术 Frobenius。定理 2 (b) 在 \(p\neq\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_p}}\) 的 Weil–Deligne 表示是不分歧特征 \(\operatorname{Frob}_p\mapsto p\)；定理 2 (a) 在 \(\ell\) 处说 \(\varepsilon_\ell|_{G_{\mathbb Q_\ell}}\)，即 \(\mathbb Q_\ell(1)\)，是晶体的，Hodge–Tate 跳跃只有一个，即 \(-n=-1\)；这正是 [[lit-de-rham-pst]] 例子中算过的 \(D_{\mathrm{cris}}(\mathbb Q_\ell(1))\)，一维，滤过在 \(-1\) 处跳跃。

## 在本问题中的作用

主线在定理 C 的 Galois 一侧用 Hecke 特征的 \(\ell\) 进实现。秩一的情形是构造定酉群特征形式的 Galois 表示的起点，更高秩时用特征去扭来调整 Hodge–Tate 跳跃（[[galois-reps-definite-unitary]]）。提升的 Galois 表示先用一个归一化特征的 \(\ell\) 进实现去扭；Selmer 假设中的局部条件，即 \(\ell\) 处晶体、其余位处不分歧或由多项式零化，来自定理 2 的局部–整体相容（[[conjugate-self-dual]]、[[denominator-bound]]）。命题 3 的潜晶体形式用于数 Hodge–Tate 跳跃（[[galois-rep-in-lib]]）。

## 出处

- Weil 1956（\(A_0\) 型特征）；Serre 1968（*Abelian \(\ell\)-adic representations and elliptic curves*，II–III：局部代数即 Hodge–Tate，Tate 定理）；Conrad 2011（*Lifting global representations with local properties*，附录 B：晶体情形）；Fontaine 1994（de Rham 表示与 \(D_{\mathrm{dR}}\)）。
- Lean（提交 `72fead10`）：`Lib/PadicHodge/Characters.lean`（`New.AlgHeckeChar.avatar`：代数 Hecke 特征的 \(p\) 进实现；`New.Period.isPotentiallyCrystalline_of_unramified_char`；`New.GaloisRep.AvatarCompatAt`）；`Lib/ClassField/Avatar/LocalGlobalCompatibility.lean`（`New.GaloisRep.avatarCompatAt_of_hasPrimitiveRoot5040`：每个有限位处的局部–整体相容）；`Lib/ClassField/Avatar/HeckeBaseChange.lean`（`New.Variety.exists_twist_algHeckeChar`）；`Lib/PadicHodge/Crystalline/HodgeTateJumps.lean`（`New.Period.IsPotentiallyCrystalline.exists_hasJumps`：跳跃的个数等于秩）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36，第 480 页；§37.1，第 361 页。
