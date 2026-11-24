## 内容

### seesaw 对

设 \(F\) 是数域，\(\mathbb W\) 是 \(F\) 上的辛空间，\(\omega_\psi\) 是亚辛群 \(\mathrm{Mp}(\mathbb W)(\mathbb A)\) 在 Schwartz 空间 \(\mathcal S(\mathbb X(\mathbb A))\) 上的 Weil 表示，\(\mathbb X\) 是一个 Lagrange 子空间（[[weil-representation]]）。\(\mathrm{Sp}(\mathbb W)\) 中互为中心化子的一对约化子群 \((G,G')\) 称为约化对偶对（[[reductive-dual-pairs]]）。

定义。两对约化对偶对 \((G,G')\) 与 \((H,H')\) 称为一个 **seesaw 对**（seesaw pair），如果 \(H\subset G\) 且 \(G'\subset H'\)。

包含关系方向相反，画出来像跷跷板：
\[
\begin{array}{ccc}
G & & H'\\
\big| & \times & \big|\\
H & & G'
\end{array}
\]
连线表示对偶，竖线表示包含。最常用的例子有两个。

- 子空间的 seesaw。设 \(E/F\) 是二次扩张，\(V=V_1\oplus V_2\) 是 Hermite 空间的正交和，\(W\) 是斜 Hermite 空间，\(\mathbb W=\operatorname{Res}_{E/F}(V\otimes_EW)\)。取 \(G=U(V)\)，\(G'=U(W)\)，\(H=U(V_1)\times U(V_2)\)，\(H'=U(W)\times U(W)\)，\(G'\) 对角地嵌入 \(H'\)。
- 倍化的 seesaw。\(V^\square=V\oplus(-V)\)，\(G=U(V^\square)\)，\(H=U(V)\times U(V)\)，\(G'=U(W)\)，\(H'=U(W)\times U(W)\)。它把两个 theta 提升的内积变成 \(U(V^\square)\) 上的 theta 积分，这是 Rallis 内积公式的出发点（[[rallis-inner-product-formula]]）。

### seesaw 恒等式

对 \(\phi\in\mathcal S(\mathbb X(\mathbb A))\)，theta 核 \(\theta_\phi(x,y)=\sum_{\xi\in\mathbb X(F)}\bigl(\omega_\psi(x,y)\phi\bigr)(\xi)\) 定义在对偶对的乘积上（[[global-theta-lift]]）。对 \(G'\) 上的尖形式 \(f\)，它到 \(G\) 的提升是 \(\theta_\phi(f)(x)=\int_{[G']}\theta_\phi(x,y)f(y)\,dy\)；对 \(H\) 上的尖形式 \(g\)，它到 \(H'\) 的提升是 \(\theta_\phi(g)(y)=\int_{[H]}\theta_\phi(x,y)g(x)\,dx\)。

定理（seesaw 恒等式）。设 \((G,G')\)、\((H,H')\) 是 seesaw 对，亚辛覆盖在 \(G\times G'\) 与 \(H\times H'\) 上的分裂在公共子群 \(H\times G'\) 上一致。设 \(f\) 是 \(G'\) 上的尖形式，\(g\) 是 \(H\) 上的尖形式。则
\[
\int_{[H]}\theta_\phi(f)\big|_H(x)\,g(x)\,dx=\int_{[G']}\theta_\phi(g)\big|_{G'}(y)\,f(y)\,dy .
\]
左边是 \(G\) 上的提升沿子群 \(H\) 的周期，右边是 \(H'\) 上的提升沿子群 \(G'\) 的周期：一个提升的周期等于另一个提升的周期。用 Petersson 内积写，一侧的核要换成它的复共轭：\(\langle\theta_\phi(f)|_H,g\rangle_H=\langle f,\bar\theta_\phi(g)|_{G'}\rangle_{G'}\)，其中 \(\bar\theta_\phi(g)(y)=\int_{[H]}\overline{\theta_\phi(x,y)}\,g(x)\,dx\)（共轭的约定因文献而异）。

局部上有同样形状的互反律。对 \(G'\) 的不可约表示 \(\pi'\)，记 \(\Theta(\pi')\) 为大 theta 提升，即 \(\omega_\psi\) 的最大 \(\pi'\) 同型商写成 \(\pi'\otimes\Theta(\pi')\) 时的 \(G\) 表示；对 \(H\) 的不可约表示 \(\sigma\)，\(\Theta(\sigma)\) 同样定义。则
\[
\operatorname{Hom}_H\bigl(\Theta(\pi'),\sigma\bigr)\cong\operatorname{Hom}_{G'}\bigl(\Theta(\sigma),\pi'\bigr).
\]

## 证明

关键在于两个 theta 核在公共子群上是同一个函数。\(H\times G'\) 同时包含于 \(G\times G'\) 与 \(H\times H'\)，两对对偶对用的是同一个 Weil 表示 \(\omega_\psi\) 与同一个 theta 分布 \(\phi\mapsto\sum_{\xi\in\mathbb X(F)}\phi(\xi)\)；分裂在 \(H\times G'\) 上一致，所以对 \((x,y)\in H\times G'\)，把 \(\theta_\phi(x,y)\) 看作 \((G,G')\) 的核或 \((H,H')\) 的核，得到同一个值。

于是两边都等于二重积分
\[
I=\int_{[H]}\int_{[G']}\theta_\phi(x,y)\,f(y)\,g(x)\,dy\,dx .
\]
只需验证它绝对收敛，然后用 Fubini 定理交换次序：先对 \(y\) 积分得左边，先对 \(x\) 积分得右边。theta 核在 \([H]\times[G']\) 的 Siegel 集上是中等增长的，即有 \(N\) 使 \(|\theta_\phi(x,y)|\ll\|x\|^N\|y\|^N\)；尖形式在 Siegel 集上速降。所以被积函数在 \([H]\times[G']\) 上绝对可积，交换次序合法。若 \(H\) 与 \(G'\) 在无穷处都是紧群（定号的情形），\([H]\) 与 \([G']\) 模去开紧子群都是有限集，两个积分都是按自同构群阶的倒数加权的有限和，恒等式就是有限和的交换。∎

局部互反律的证明同理：两边都同构于 \(\operatorname{Hom}_{H\times G'}(\omega_\psi,\sigma\otimes\pi')\)。先按 \(G'\) 分解，\(\omega_\psi\) 的 \(\pi'\) 同型商是 \(\pi'\otimes\Theta(\pi')\)，得 \(\operatorname{Hom}_H(\Theta(\pi'),\sigma)\)；先按 \(H\) 分解，得 \(\operatorname{Hom}_{G'}(\Theta(\sigma),\pi')\)。

## 例子

最干净的验证是多项式上的 \((\mathrm{GL}_n,\mathrm{GL}_k)\) 对偶，即 seesaw 原理的代数形式。\(\mathrm{GL}_n\times\mathrm{GL}_k\) 通过 \(\bigl((g,h)P\bigr)(X)=P(g^{t}Xh)\) 作用于 \(n\times k\) 矩阵上的多项式环 \(\mathbb C[M_{n\times k}]\)，并有分解（Cauchy 公式）
\[
\mathbb C[M_{n\times k}]=\bigoplus_\lambda\rho^n_\lambda\otimes\rho^k_\lambda ,
\]
\(\lambda\) 取遍行数不超过 \(\min(n,k)\) 的分划，\(\rho^n_\lambda\) 是 \(\mathrm{GL}_n\) 的最高权为 \(\lambda\) 的多项式表示。取 \(k=k_1+k_2\)。因为 \(M_{n\times k}=M_{n\times k_1}\oplus M_{n\times k_2}\)，有 \(\mathbb C[M_{n\times k}]=\mathbb C[M_{n\times k_1}]\otimes\mathbb C[M_{n\times k_2}]\)。于是得到一个 seesaw：\(\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\subset\mathrm{GL}_k\)，对角的 \(\mathrm{GL}_n\subset\mathrm{GL}_n\times\mathrm{GL}_n\)。

计算 \(\rho^n_\lambda\otimes\rho^{k_1}_\mu\otimes\rho^{k_2}_\nu\) 作为 \(\mathrm{GL}_n\times\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\) 的表示在 \(\mathbb C[M_{n\times k}]\) 中的重数。按 \((\mathrm{GL}_n,\mathrm{GL}_k)\) 分解，它是 \(\rho^k_\lambda\) 限制到 \(\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\) 时 \(\rho^{k_1}_\mu\otimes\rho^{k_2}_\nu\) 的重数；按两个因子分别分解再限制到对角的 \(\mathrm{GL}_n\)，它是张量积 \(\rho^n_\mu\otimes\rho^n_\nu\) 中 \(\rho^n_\lambda\) 的重数。所以一侧的分支系数等于另一侧的张量积系数，两者都是 Littlewood–Richardson 系数 \(c^\lambda_{\mu\nu}\)。

取 \(n=2\)，\(k_1=k_2=1\)，看二次多项式。\(\mathbb C[M_{2\times2}]\) 的二次部分维数是 \(\binom{4+1}2=10\)，分解为 \(\rho^2_{(2)}\otimes\rho^2_{(2)}\oplus\rho^2_{(1,1)}\otimes\rho^2_{(1,1)}\)，维数 \(3\cdot3+1\cdot1=10\)。

| \(\lambda\) | \((\mu,\nu)\) | \(\rho^2_\lambda\) 在 \(\mathrm{GL}_1\times\mathrm{GL}_1\) 上权 \((|\mu|,|\nu|)\) 的重数 | \(\rho^2_\mu\otimes\rho^2_\nu\) 中 \(\rho^2_\lambda\) 的重数 |
|---|---|---|---|
| \((2)\) | \(((2),\varnothing)\) | \(1\) | \(1\) |
| \((2)\) | \(((1),(1))\) | \(1\) | \(1\) |
| \((2)\) | \((\varnothing,(2))\) | \(1\) | \(1\) |
| \((1,1)\) | \(((1),(1))\) | \(1\) | \(1\) |
| \((1,1)\) | \(((2),\varnothing)\) | \(0\) | \(0\) |

第三列：\(\rho^2_{(2)}=\operatorname{Sym}^2\mathbb C^2\) 的权是 \((2,0),(1,1),(0,2)\)，\(\rho^2_{(1,1)}=\det\) 的权是 \((1,1)\)。第四列：\(\mathbb C^2\otimes\mathbb C^2=\operatorname{Sym}^2\oplus\Lambda^2\)，\(\operatorname{Sym}^2\mathbb C^2\otimes\mathbf 1=\operatorname{Sym}^2\)。两列逐行相等。

## 在本问题中的作用

seesaw 对偶是沿链的 seesaw 恒等式的经典原型（[[seesaw-along-chain]]）：每一步把“提升的周期”换成“周期的提升”，沿链反复使用，就把链顶的 Bessel 周期写成链底的迭代周期。它也是倍化方法与 Rallis 内积公式的来源（[[rallis-inner-product-formula]]），以及非拟分裂酉群上 theta 积分比例关系的背景（[[theta-integral-agreement]]）。这条路线在记录一侧用公理刻画的 Weil 表示陈述并证明了 seesaw 型的恒等式，包括最后一步的逐点 seesaw 恒等式；可除性一侧的核是否就是这个 Weil 表示的 theta 核，是 [[column-chain]] 中的假设 (W)，路线没有写出。上面例子里的 \((\mathrm{GL}_a,\mathrm{GL}_b)\) 对偶，在路线中是有限位处 seesaw 律的输入之一（[[lit-metaplectic-representation]]）。

## 出处

- Kudla 1984（seesaw 对偶对）；Howe 1979、Howe 1989（约化对偶对与经典不变量理论）；Harris–Kudla–Sweet 1996（酉对偶对上亚辛覆盖的分裂）；Weil 1965（theta 核的中等增长与收敛）；Goodman–Wallach 2009（\((\mathrm{GL}_n,\mathrm{GL}_k)\) 对偶、Cauchy 公式与 Littlewood–Richardson 规则）。
- paper-adriazola-route §4.7（seesaw 恒等式的输入：\((\mathrm{GL}_a,\mathrm{GL}_b)\) 的 Howe 对偶、\(U(n+1)\) 到 \(U(n)\) 分支的重数一、Schur 引理、Weyl 模的不可约性；分裂位处线性模型中的 seesaw）。
- paper-jaswal-zenodo §4.3（逐步的 seesaw 恒等式在文献中已知，沿整条链的则未找到文献）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean`（`GlobalTheory.Unf.unfoldings_of_chain`，其中最后一条律 `SeeLast`）；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/LastSeeSawThetaIdentityStatement.lean`（`GlobalTheory.T.lastSeeSaw_thetaIdentity`）。
