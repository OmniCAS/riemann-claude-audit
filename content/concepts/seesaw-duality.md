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

Kudla 的 seesaw 在主线中出现三次。第一，沿链的 seesaw 恒等式的机制就是它：把下链的像与 \(Y_m\) 上的形式配对，把 \(m\) 次提升作为 theta 下降移到另一边，再把源形式的 Bessel 周期一次一个提升地展开；每一步是 Bessel 或 Fourier–Jacobi 周期在一次 theta 提升下的转移，这在局部与整体都是已知的（[[seesaw-identity]]、[[unfolding-stages]]）。第二，交换恒等式中的一个方格（先升后降与先降后升）用的是一个变体：两对酉对偶对的 theta 核在一族张成的 Fock 多项式上相差中等的因子，数据取模一个理想；若提升的有限个周期之和在一切实平移下与一族固定的数成比例，则转置提升的周期也如此（[[one-square]]）。第三，倍化的 seesaw 是 Rallis 内积公式的出发点，主线用它计算一次提升的范数（[[rallis-inner-product-formula]]、[[adjoint-theta-lift]]）。上面例子中的 \((\mathrm{GL}_n,\mathrm{GL}_k)\) 对偶就是定空间之间的提升在 Fock 模型中的代数（[[reductive-dual-pairs]]）。

## 出处

- Kudla 1984（seesaw 对偶对）；Howe 1979、Howe 1989（约化对偶对与经典不变量理论）；Harris–Kudla–Sweet 1996（酉对偶对上亚辛覆盖的分裂）；Weil 1965（theta 核的中等增长与收敛）；Goodman–Wallach 2009（\((\mathrm{GL}_n,\mathrm{GL}_k)\) 对偶、Cauchy 公式与 Littlewood–Richardson 规则）。
- Lean（提交 `72fead10`）：`Lib/Weil/Seesaw.lean`（`New.Exchange.seesaw_periods`：周期的 seesaw）；`Lib/Weil/Periods/Unfolding.lean`（`New.Grading.integral_besselGroup_unfold`、`New.Grading.hasSum_unfoldStep`：Bessel 周期在一次 theta 提升下的展开）；`Lib/SiegelWeil/RallisInner/Doubling.lean`（倍化）。
- Liu，*The Rhythm of Primes*，附录 B.15，命题 B.27，第 471 页；§18，第 103 页；§31，推论 31.2，第 261 页；附录 B.21，第 478 页。
