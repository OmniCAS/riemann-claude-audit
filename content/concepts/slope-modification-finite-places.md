## 陈述

在有限位处改变一个格，只改变它的次数，不改变无穷位上的度量。这一节写出相应的斜率公式；在规范化斜率（[[normalised-slopes]]）下，每个有限位 \(w\) 带一个权重
\[
\ell(w)=\frac{\log N(w)}{n_K},
\]
\(N(w)\) 是 \(w\) 的剩余域的大小，\(n_K=[K:\mathbb Q]\)。

命题 1。设 \(K\) 是全复数域，\(L\subset V\) 是有限生成的 \(\mathcal O_K\) 子模，张成的子空间维数为 \(r\)，框架固定。

(a) 若 \(L'\subset L\) 与 \(L\) 同秩，则 \(\widehat\deg L'=\widehat\deg L-\log[L:L']\)，即 \(\mu(L')=\mu(L)-\dfrac{2\log[L:L']}{n_Kr}\)。

(b) 对非零分式理想 \(\mathfrak a=\prod_w\mathfrak p_w^{\sigma(w)}\)，
\[
\mu(\mathfrak a^{-1}L)=\mu(L)+\sum_w2\ell(w)\,\sigma(w),
\]
\(\mu_{\max}\) 与 \(\mu_{\min}\) 同样平移。

(c) 设 \(N,M\) 同秩，\(N\subset\mathfrak b M\)，\(\mathfrak b=\prod_w\mathfrak p_w^{\tau(w)}\)。则
\[
\mu(\mathfrak a^{-1}N)=\mu(M)+\sum_w2\ell(w)\bigl(\sigma(w)-\tau(w)\bigr)-\frac{2\log[\mathfrak bM:N]}{n_Kr}.
\]

(d) 对有理素数 \(p\)，\(\sum_{w\mid p}2\ell(w)e_w=2\log p\)，\(e_w\) 是分歧指数。所以在 \(w\mid p\) 处 \(w\) 进指数为 \(e_wy\) 的可除性（以 \(p\) 进指数计为 \(y\)）对斜率的贡献是 \(2\ell(w)e_wy\)。

推论 2（可除性提高斜率）。设 \(T\colon L\to M\) 是带框架的格之间的 \(K\) 线性映射，在 \(L\) 上单射，且 \(T(L)\subset\mathfrak aM\)，\(\mathfrak a=\prod_w\mathfrak p_w^{\sigma(w)}\) 是整理想。则
\[
\mu_{\max}(L)+\sum_w2\ell(w)\,\sigma(w)\le\mu_{\max}(M)+h(T).
\]

## 证明

(a) \(\rho(L')\subset\rho(L)\) 是同秩的 \(\mathbb Z\) 格，指数为 \([L:L']\)，协体积相差这个因子；\(\rho(L)\) 的 \(\mathbb Z\) 秩是 \(n_Kr\)，再乘以规范化中的 2。

(b) 先设 \(\mathfrak a\) 是整理想。局部地 \(L\) 是自由的，所以 \(L/\mathfrak aL\cong(\mathcal O_K/\mathfrak a)^r\)，\([L:\mathfrak aL]=N\mathfrak a^r\)，由 (a)，\(\mu(\mathfrak aL)=\mu(L)-2\log N\mathfrak a/n_K\)。一般的分式理想写成两个整理想之商。\(\mathfrak a^{-1}\) 乘以 \(L\) 的每个子模都使斜率平移同一个量，所以 \(\mu_{\max}\)、\(\mu_{\min}\) 一起平移。最后 \(\log N\mathfrak a=\sum_w\sigma(w)\log N(w)\)。

(c) \(\mathfrak a^{-1}N\subset\mathfrak a^{-1}\mathfrak bM\)，指数等于 \([\mathfrak bM:N]\)。由 (a) 与 (b)，\(\mu(\mathfrak a^{-1}N)=\mu(\mathfrak a^{-1}\mathfrak bM)-\frac{2\log[\mathfrak bM:N]}{n_Kr}\)，而 \(\mu(\mathfrak a^{-1}\mathfrak bM)=\mu(M)+\sum_w2\ell(w)(\sigma(w)-\tau(w))\)。

(d) \(N(w)=p^{f_w}\)，而 \(\sum_{w\mid p}e_wf_w=n_K\)。

推论 2：\(T(L)\subset\mathfrak aM\) 等价于 \(T(\mathfrak a^{-1}L)\subset M\)，而 \(\mathfrak a^{-1}L\) 与 \(L\) 在无穷位上的度量相同，\(T\) 的高度不变。对 \(\mathfrak a^{-1}L\to M\) 用 [[bost-type-slope-inequality]] 的 (c)，再用 (b)。

## 例子

\(K=\mathbb Q(i)\)，\(n_K=2\)，\(L=\mathbb Z[i]\)，\(\mu(L)=0\)。

\(w=(1+i)\)，\(N(w)=2\)，\(\ell(w)=\tfrac12\log2\)。\((1+i)^{-1}\mathbb Z[i]\) 包含 \(\mathbb Z[i]\) 为指数 2 的子格，协体积是 \(\tfrac12\)，\(\operatorname{slope}_\rho=\tfrac12\log2\)，\(\mu=2\cdot\tfrac12\log2-\log2+\tfrac12\log4=\log2\)，与 (b) 的 \(2\ell(w)\cdot1=\log2\) 一致。

(d) 的三种情形：\(p=2\) 分歧，\(e_w=2\)，\(2\ell(w)e_w=2\log2\)；\(p=3\) 惰性，\(N(w)=9\)，\(2\ell(w)=\log9=2\log3\)；\(p=5\) 分裂成 \((2+i)(2-i)\)，两个位各贡献 \(2\cdot\tfrac12\log5\)，合计 \(2\log5\)。

(c) 与推论 2：\(N=(1+2i)\mathbb Z[i]\subset M=\mathbb Z[i]\)，\(\tau=0\)，\([M:N]=5\)，\(\mu(N)=-\log5\)；取 \(\mathfrak a=(1+2i)\)，\(\sigma=1\)，\(\ell=\tfrac12\log5\)，得 \(\mu(\mathfrak a^{-1}N)=0+\log5-\log5=0\)，确实 \(\mathfrak a^{-1}N=\mathbb Z[i]\)。乘以 \(1+2i\) 的映射把 \(\mathbb Z[i]\) 送进 \(\mathfrak a\mathbb Z[i]\)，推论 2 读作 \(0+\log5\le0+h(T)=\log5\)：等号，阿基米德一侧的大小正好被一个素理想处的可除性用完。

## 在本问题中的作用

这是记账中局部项的来源。[链的记账](#/book/part-chain)把有限位 \(w\) 处的指数 \(y\) 换算成斜率贡献 \(\sigma(w,y)=2\ell_we_wy\)，(d) 说明在 \(p\) 上方的各位合起来恰好是 \(2y\log p\)，与惰性素数恒等式中每个惰性素数的因子 \(2\log p\) 相配（[[inert-prime-identity]]）。路线把一个词 \(u\) 的源格定义为基本格的一个子格 \(\Lambda_u\) 在各个有增益的位处放大的结果，\(N_u=\prod_w\mathfrak p_w^{-\lfloor e_ws_u(w)\rfloor}\Lambda_u\)，于是增益按 (c) 直接进入 \(N_u\) 的斜率，这就是 [[slope-modification-finite-places]] 与不等式 (A2)（[[seven-inequalities]]）。推论 2 是“可除性对大小”（[[divisibility-versus-size]]）在路线单位下的形式。

## 出处

- Neukirch 1999（理想的范数与 \(\sum e_wf_w=n_K\)）；bost-1996（有限位对 Arakelov 次数与高度的贡献）。
- paper-adriazola-route §4.3（\(\sigma(w,y)=2\ell_we_wy\)）与 §4.5（(4.14)、(4.15)）。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/DataArith.lean`（`lw`、`eWL`、`sizeOfVal`、`FactUnitNormalisation`）；`src/Formalism/LocalToGlobal/GlobalTheory/GL4/MuMaxLeMon.lean`（`muMax_le_mon`：像落在理想 \(I\) 中时 \(\mu_{\max}\) 的上界含 \(-2\log NI/n_K\)）。
