## 陈述

记号同 [[sign-decomposition]]：\(h^-_\ell(E,i)\) 是减部的长度，\(N_E\) 是 \(E\) 的导子，\(\text{Ш}(\eta)\) 是特征分量。对 Dirichlet 特征 \(\eta\)，\(\eta^\ast\) 是诱导它的本原特征，\(B_{n,\eta^\ast}\) 是广义 Bernoulli 数（[[bernoulli-numbers]]）。

\((\Psi)\)（本征空间界，代码中的陈述）。设 \(E\) 是交换 CM 域，\(E\subset\mathbb Q(\zeta_N)\)，\(\ell\) 是奇素数，\(\ell\nmid[E:\mathbb Q]\)，\(\mathcal O\) 是 \(\mathbb Z_\ell\) 上有限的离散赋值环，\(v_{\mathcal O}\) 是它的规范化赋值，\(i\ge1\)，\(\eta\colon\operatorname{Gal}(E/\mathbb Q)\to\mathcal O^\times\) 满足 \(\eta(-1)=(-1)^{i+1}\)。则
\[
\operatorname{len}_{\mathcal O}\text{Ш}(\eta)\ \le\ v_{\mathcal O}\Bigl(N\prod_{p\le i+2}p\cdot B_{i+1,\eta^\ast}\Bigr).
\]

素数界。在 \((\Psi)\) 的条件下，对每个 \(i\ge1\) 与不整除 \([E:\mathbb Q]\) 的奇素数的有限集合，
\[
\sum_\ell\log\ell\cdot h^-_\ell(E,i)\ \le\ [E:\mathbb Q]\log\bigl(16N^{i+2}(i+1)!\bigr).
\]

Stickelberger 界（代码中的陈述）。存在常数 \(C\ge0\)，使对每个含于 \(\mathbb Q(\zeta_N)\) 的 CM 域 \(E\)、每个奇素数 \(\ell\)（或 \(\ell=2\) 而 \(\mu_4\subset E\)）与 \(i\ge1\)，\(h^-_\ell(E,i)\) 有限，并且
\[
h^-_\ell(E,i)\log\ell\ \le\ C\,\ell\,[E:\mathbb Q]^2(i+1)\log^2(i\ell N).
\]

定理 \((\mathrm M^-)\)（减部界）。存在常数 \(C\)，使对每个 \(\chi\) 域 \(E=E_{\psi,e,q,d}\)（[[sha-window-bound-v]]；\(e\ge2\)，\((q,d)\) 与 \(M\) 互素）与 \(t\ge2\)，
\[
\sum_{\ell\ne2}\log\ell\sum_{1\le i<t}h^-_\ell(E,i)\ \le\ 3[E:\mathbb Q]\,t^2\log(tN_E)\ +\ C\sum_{2\ne\ell\mid o}\ell\,[E:\mathbb Q]^2t^2\log^2(t\ell N_E),
\]
其中 \(o\) 是 \(\psi\) 的阶；\(\psi=1\) 时第二项不出现。

## 证明

由 \((\Psi)\) 推出素数界（证明）。固定 \(i\) 与不整除 \([E:\mathbb Q]\) 的奇素数 \(\ell\)，取 \(\mathcal O\) 为 \(\mathbb Q_\ell(\mu_{[E:\mathbb Q]})\) 的整数环，\(r_{\mathcal O}\) 为它的分歧指数，\(v_\ell\) 规范化为 \(v_\ell(\ell)=1\)，于是 \(v_{\mathcal O}=r_{\mathcal O}v_\ell\)。第一步，换算长度：对有限 \(\mathbb Z_\ell\) 模 \(T\)，\(\operatorname{len}_{\mathcal O}(T\otimes\mathcal O)=r_{\mathcal O}\operatorname{len}_{\mathbb Z_\ell}T\)。由 [[sign-decomposition]] 的命题 4，减部 \(\otimes\mathcal O\) 是 \(\eta(-1)=(-1)^{i+1}\) 的特征分量 \(\text{Ш}(\eta)\) 的直和，所以 \(h^-_\ell(E,i)=r_{\mathcal O}^{-1}\sum_\eta\operatorname{len}_{\mathcal O}\text{Ш}(\eta)\)。第二步，由 \((\Psi)\)，\(h^-_\ell(E,i)\le\sum_\eta v_\ell(\iota_\ell\alpha_\eta)\)，其中 \(\alpha_\eta=N\prod_{p\le i+2}p\cdot B_{i+1,\eta^\ast}\in\mathbb Q(\eta)\)，\(\iota_\ell\) 是固定的嵌入 \(\bar{\mathbb Q}\to\bar{\mathbb Q}_\ell\)。第三步，整性与非零：由 [[bernoulli-numbers]] 的 (5)，\(\alpha_\eta\) 是代数整数；\(\eta^\ast(-1)=(-1)^{i+1}\)，由那里的 (1)，\(\alpha_\eta\ne0\)。第四步，范数：\(\operatorname{Gal}(\bar{\mathbb Q}/\mathbb Q)\) 作用在特征的值上，保持奇偶性，并且 \(\sigma(\alpha_\eta)=\alpha_{\sigma\circ\eta}\)；一个轨道上的 \(\alpha_{\eta'}\) 恰是 \(\alpha_\eta\) 在 \(\mathbb Q(\eta)\) 的全部嵌入下的像，所以对一个轨道求和得 \(v_\ell(N_{\mathbb Q(\eta)/\mathbb Q}\alpha_\eta)\)；再对 \(\ell\) 乘以 \(\log\ell\) 求和，至多是非零整数 \(N_{\mathbb Q(\eta)/\mathbb Q}\alpha_\eta\) 的绝对值的对数。第五步，大小：由 (5)，\(\alpha_\eta\) 的每个共轭的绝对值至多 \(16N^{i+2}(i+1)!\)，所以这个对数至多是轨道的大小乘以 \(\log(16N^{i+2}(i+1)!)\)。对全部轨道求和，特征至多 \([E:\mathbb Q]\) 个，得到素数界。这一推导是完整的，前提只有 \((\Psi)\) 与命题 4 {{status:paper}}。

由素数界与 Stickelberger 界推出 \((\mathrm M^-)\)（完整证明）。取 \(N=N_E\)。\(E\) 的次数是 \(4c\,2^e\)，\(c\mid o\)，所以整除 \([E:\mathbb Q]\) 的奇素数都整除 \(o\)。对不整除 \([E:\mathbb Q]\) 的奇素数用素数界，再对 \(1\le i<t\) 求和。由 \(t\ge2\)，\(16\le(tN)^4\)；\(i<t\) 给出 \(N^{i+2}\le(tN)^{t+1}\)、\((i+1)!\le t^t\le(tN)^t\)，所以 \(\log(16N^{i+2}(i+1)!)\le(2t+5)\log(tN)\)，而
\[
\sum_{1\le i<t}[E:\mathbb Q](2t+5)\log(tN)=[E:\mathbb Q](t-1)(2t+5)\log(tN)\le3[E:\mathbb Q]t^2\log(tN),
\]
因为 \((t-1)(2t+5)=2t^2+3t-5\le3t^2\) 对一切 \(t\) 成立。对整除 \(o\) 的奇素数 \(\ell\) 用 Stickelberger 界：\(\sum_{i<t}C\ell[E:\mathbb Q]^2(i+1)\log^2(i\ell N)\le C\ell[E:\mathbb Q]^2t^2\log^2(t\ell N)\)。两部分相加即 \((\mathrm M^-)\)。

\((\Psi)\) 与 Stickelberger 界没有可读的书面证明。在代码中，\((\Psi)\) 由两条输入证明：Poitou–Tate 对偶与不分歧正交性（[[poitou-tate-duality]]）。由它们先得到一个关于一对上闭链的互反律，再用 Gauss 和与 Jacobi 和的 Euler 系论证（Kolyvagin 的导子构造）界住特征分量；这部分约五十个文件、七千行，没有读过。Stickelberger 界在代码中由高阶 Stickelberger 元给出：一个 \(\mathbb Z[G]\) 中的元素零化 \(\varphi(N_E)\text{Ш}^-\)，由伴随矩阵的恒等式得到减部的指数的界，再配合 \(\ell\) 挠的维数界；证明也没有读过。

## 例子

\((\Psi)\) 只是上界。\(E=\mathbb Q(\sqrt{-1})\)，\(\ell=5\)，\(i=4\)：\(\chi_4\) 是奇特征，\(\eta(-1)=-1=(-1)^{i+1}\)，\(\text{Ш}(\chi_4)\) 在减部。\(N=4\)，\(\prod_{p\le6}p=30\)，\(B_{5,\chi_4}=-\tfrac{25}2\)，所以 \((\Psi)\) 的右边是 \(v_5(4\cdot30\cdot(-\tfrac{25}2))=v_5(-1500)=3\)；但 \(\text{Ш}^1_5(\mathbb Q(\sqrt{-1}),4)=0\)。原因是一个 Euler 因子：\(5\) 在 \(\mathbb Q(\sqrt{-1})\) 中分裂，\(5\) 进 \(L\) 函数在 \(s=0\) 处的平凡零点使 \(i\equiv0\pmod4\) 时的 Bernoulli 数都被 \(5\) 整除，而群本身是零。

\((\mathrm M^-)\) 中 \(t^2\log t\) 的形状不能改进。\(\psi=1\) 时，由 Mazur–Wiles 定理，\(\mathbb Q\) 上奇数次扭的减部之和是 \(\sum_{i<t,\ i\ \text{奇}}\log|\text{分子}(B_{i+1}/(i+1))|\)，它是 \((\mathrm M^-)\) 左边的一部分（[[sha-window-bound-v]] 中的单射）；计算给出 \(t=300\) 时它是 \(55241.5\)，而 \(3t^2\log t=1.54\times10^6\)，比值随 \(t\) 增大趋近 \(\tfrac1{12}\)（[计算一栏](#/computations?at=sha-bernoulli)）。

## 在本问题中的作用

\((\mathrm M^-)\) 是 \(\text{Ш}\) 窗口界 (V) 的减部（[[sha-window-bound-v]]）。在窗口上，\(\log(N_Et)\le2x^{\varepsilon/4}\)，\([E:\mathbb Q]\le N_E\)，所以 \((\mathrm M^-)\) 的右边至多 \(K\exp(8x^{\varepsilon/4})\)，远小于 \(\exp(\tfrac12x^\varepsilon)\)（[[joint-window-statement]]）。减部由 Bernoulli 数控制，这是 Iwasawa 主猜想（Mazur–Wiles）或 Gauss 和的 Euler 系（Kolyvagin、Rubin）给出的那类结果（[[euler-systems]]），但代码陈述的是对任意 CM 交换域与任意 Tate 扭 \(i\) 的界，并给出自己的证明。

## 出处

- paper-rubinstein-zeta §III.9.4（表中“Minus part”一行与 \((\Psi)\) 的陈述 (III.260)；早期说法“减部是 Stickelberger 指数界”的比较；证明经互反律，文件以 Kolyvagin 导子与 Jacobi 和命名），§III.9.5（\(\mathbb Q(\sqrt{-1})\)、\(\ell=5\)、\(i=4\) 的例子；\(\psi=1\) 需要下降），列表 (B)（已发表的对应物覆盖较少）。
- paper-zhang-ihes §5.4（由本征空间界求和到 \(3n(h')^2\log(h'N_E)\) 的计算；高阶 Stickelberger 元的论证）；paper-jaswal-zenodo §5.2。
- Mazur–Wiles 1984；Kolyvagin 1990；Rubin 1990（Lang 1990 的附录）、Rubin 2000（*Euler Systems*）；Washington 1997。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/OddResidueBounds/ZeroMemUnrHom.lean`（`PsiBound`、`StickBound`、`PrimeBound`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/OddResidueBounds/ThmBcOfPsiBound.lean`（`thmBc_of`、`stickBound`、`primeBound_of`、`thmBcFree_of`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean`（`ThmBc`、`ThmBcFree`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/StmtFields.lean`（`minusBound`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimitiveFrobeniusFixed/Iv.lean`（`UpperTheory.V.ML.iv`：由 Poitou–Tate 与不分歧正交性得到 \((\Psi)\)）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimitiveFrobeniusFixed/IsAdmissiblePrimeListNil.lean`（`Rec`，互反律）。
