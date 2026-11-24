## 陈述

惰性素数处的可除性不是在整个基格上成立的，而是在它的一个子格上（[[valuation-estimate-inert]]、[[divisibility-link-condition]]）。子格的余长度若很大，指标就会吃掉增益。这一页的命题控制这个余长度。它说的是 Hecke 算子在一个 Frobenius 轨道上“几乎可逆”，与可除性无关：增益不是从它推出的，它只决定可除性在多大的格上成立。

### 局部设定

设 \(w\) 是系数域 \(\mathbb L\) 在惰性素数 \(p\ge5\) 之上的位，\(o\) 是 \(p\) 处的一个 Frobenius 轨道，长度为 \(n'\)，轨道上的位置记作 \(s\in\mathbb Z/n'\)。当 \(n'\) 为偶数时，轨道上的局部数据是：\(\mathbb Z_p\) 的 \(n'\) 次不分歧扩张 \(W\) 及其 Frobenius \(\sigma\)；一个包含 \(W\) 的完备离散赋值环 \(\mathcal O\)，素元 \(\varpi\) 满足 \(\varpi^2=p\)；每个位置一个 \(\mathrm{GL}_k\) 的支配权 \(\lambda_s\)。在偶数位置用 \(\lambda_s\) 本身，在奇数位置用它的对偶 \(\lambda_s^\vee=(-\lambda_{s,k},\dots,-\lambda_{s,1})\)；记所用的权为 \(\lambda_s^\ast\)。令 \(V_\lambda=\bigotimes_sV_{\lambda_s^\ast}\)，\(V_{\mu}\) 是最高权为 \(\mu\) 的 Weyl 模的对偶。一个 \(W\) 格 \(L\subset W[\tfrac1p]^k\) 在位置 \(s\) 用 \(\sigma^s\) 扭过，各位置取张量积，给出 \(V_\lambda\) 中的一个 \(\mathcal O\) 格 \(H(L)\)。

设 \(r\ge1\)。一条**秩 \(r\) 的 Hecke 边**（Hecke edge）是一对 \(W\) 格 \(L''\subset L\)，满足 \(pL\subset L''\) 且 \(L/L''\cong(W/pW)^r\)。从 \(L\) 出发的秩 \(1\) 的边之和就是 \(p\) 处的 Hecke 算子 \(y_o\)（[[hecke-operators]]）。每条边 \(e\) 给出 \(V_\lambda\) 中的一个格 \(H_e\)，以及配对 \(\beta_r(F,G)=G(p^{A_r}F)\)（\(F\in V_\lambda\)，\(G\in V_\lambda^\vee\)），\(A_r\) 是各位置的权 \(\lambda_s^\ast\) 的前 \(r\) 个坐标之和。

定义 1（非退化）。设 \(r\ge1\)，\(D,c_*\) 是整数，\(4(D+1)\le c_*\)，\(0\le\kappa\le1\)。称权 \(\lambda\) **在秩 \(r\) 上以 \((D,\kappa)\) 非退化**，如果对每个 \(W\) 格 \(L\)，有以 \(L\) 为目标的秩 \(r\) 的边 \(e_1,\dots,e_M\) 与向量 \(F_i\in H_{e_i}\)，使得：

1. 对同源的另一条秩 \(r\) 的边 \(e'\neq e_i\)，\(F_i\in\varpi^{c_*}H_{e'}\)，即 \(F_i\) 把边 \(e_i\) 与同源的其他边分开；
2. 泛函 \(G\mapsto\beta_r(F_i,G)\) 在目标一侧的对偶格上，于一个秩 \(n\ge(1-\kappa)\dim V_\lambda\) 的自由子模上有相差 \(p^D\) 的左逆：有单射 \(u\colon\mathcal O^n\to H(L)^\vee\) 与矩阵 \(A\in M_{n\times M}(\mathcal O)\)，使
\[
\sum_{i=1}^MA_{ji}\,\beta_r\bigl(F_i,u(x)\bigr)=p^D\,x_j\qquad(x\in\mathcal O^n,\ 1\le j\le n).
\]

（路线中两侧的格还要按水平 \(t\) 放缩 \(\varpi^{-t}\)，并与各条边给出的格相交。）取 \(\kappa=1\)、\(n=0\)、\(M=0\)，条件平凡成立。

### 缺陷

轨道上的权由顶的权重 \((a_\tau,c_\tau)\) 决定（[[words-and-codes]]）：在顶 \(\tau\) 所在的位置 \(s\)，\(\lambda_s\) 的第一个与最后一个坐标是 \(a_\tau\) 与 \(-c_\tau\)，其余坐标有界。路线在 \(p\) 处取一个显式的阈值 \(p_0\)（\(k\) 与 \(x\) 的一个幂），轨道 \(o\) 的**缺陷**（defect）\(\kappa_o\in[0,1]\) 按 \(p\) 的大小分两种情形定义。

- \(p\ge p_0\)：\(\kappa_o\) 是使 \(\lambda\) 在秩 \(1\) 上以 \((D_p,\kappa)\) 非退化的 \(\kappa\) 的下确界，其中 \(D_p\)、水平 \(t_o\) 由轨道的数据显式给出，\(c_*=8(D_p+1)\)。由于 \(\kappa=1\) 总可取，下确界有意义，并且可以取到。\(\kappa_o\) 小，意思是 \(y_o\) 在秩的大部分上可逆，只差 \(p^{D_p}\)。若轨道长度 \(n'\) 是奇数，定义所需的局部设定（它要求 \(n'\) 为偶数）不存在，条件空成立，于是 \(\kappa_o=0\)。
- \(p<p_0\)：缺陷不由定义 1 给出，而是闭公式
\[
\kappa_o=\min\bigl(1,\ K_{II}\,N_o\,r_G^2\,k\,x^{-26}\bigr),
\]
\(K_{II}\) 是常数，\(N_o\) 是轨道上顶的个数，\(r_G\) 只依赖于 \(\varepsilon\)。

称 \(p\) 为**候选素数**，如果它属于惰性类，\(p<X'=\exp(x^{\varepsilon/3})\)，轨道的阶至少是 \(x^{\varepsilon/4}\)，并且当 \(p\ge p_0\) 时 \(p\) 的任何次幂都不落在 \(X'\) 附近的一条窄带里。对候选素数，记 \(\Sigma(p)=m\sum_o\kappa_o\)，求和取遍 \(p\) 处的好轨道（顶在轨道上的分布满足一个计数条件的轨道）；若 \(\Sigma(p)\le x^{-\varepsilon}\)，则称 \(p\) 处的好轨道都**被服务**（served）。

定理（平均意义下的非退化，这条路线的声称）。对每个候选素数 \(p\) 与 \(p\) 处的每个好轨道 \(o\)，缺陷对窗口中顶权重的平均满足
\[
\operatorname*{mean}_{(a,b)}\kappa_o(a,b)\le N_o\,x^{-12},
\]
平均取遍记录给定的两个权重窗口；当 \(p<p_0\) 时，这个界对每一组 \((a,b)\) 成立。后一半在 \(x\) 大时是自动的：\(k\) 约为 \(x^{9/2+10\varepsilon}\)，所以 \(K_{II}r_G^2k\le x^{14}\)，闭公式给出 \(\kappa_o\le N_ox^{-12}\)。有内容的是 \(p\ge p_0\) 的情形。

### 余长度

在 \(w\) 处，记 \(\mathcal V_p\) 为被服务轨道的集合，\(S_o\)（\(o\in\mathcal V_p\)）为轨道 \(o\) 上增益盈余的上取整（[[link-condition-lg]]），\(M_u\) 为词 \(u\) 的基格在 \(w\) 处的局部格，\(V_u^{\mathrm{ram}}\) 为它的分歧部分所在的子空间，\(M_u^{\mathrm{ram}}=M_u\cap V_u^{\mathrm{ram}}\)，秩为 \(d_u\)。两个局部项是
\[
\omega(w)=\epsilon_p+\sum_{o\in\mathcal V_p}m\bigl(\lceil t_o\rceil+D_p+1\bigr),\qquad \iota(w)=2\,\Sigma(p)\max_{o\in\mathcal V_p}S_o ,
\]
\(\epsilon_p\) 是一个只依赖于 \(p\) 与全局参数的整数；\(\omega(w)\) 是增益 \(\Gamma\) 中的余长度项（[[seven-inequalities]]）。被服务的子格是
\[
\Lambda_u=\Bigl(\sum_{\mathcal V'\subseteq\mathcal V_p}\Bigl(\prod_{o\in\mathcal V'}y_o^m\Bigr)\bigl(p^{\sum_{o\in\mathcal V_p\setminus\mathcal V'}S_o}M_u\bigr)\Bigr)\cap p^{\lceil\omega(w)\rceil}M_u\cap V_u^{\mathrm{ram}} :
\]
对被服务轨道的每个子集 \(\mathcal V'\)，在 \(\mathcal V'\) 中的轨道上用 \(y_o^m\)，在其余的被服务轨道上乘以 \(p^{S_o}\)，取全部这些像之和，再与 \(p^{\lceil\omega(w)\rceil}M_u\) 及分歧子空间相交。

余长度条款（形式陈述中增益的链接条件的第一款）。
\[
\frac1{e_w}\operatorname{length}_{\mathcal O_w}\bigl(M_u^{\mathrm{ram}}/\Lambda_u\bigr)\le d_u\bigl(\omega(w)+\iota(w)\bigr);
\]
\(p\) 处没有被服务的轨道时 \(\Lambda_u=M_u^{\mathrm{ram}}\)，\(\omega(w)=\iota(w)=0\)。在形式陈述中，这一款不是由上面的定理推出的推论，而是 \((L_G)\) 的一个单独的条款，与 \((L_G)\) 的其余各款一起证明（[[link-condition-lg]]）。

## 证明

余长度的估计来自下面的初等引理。

引理。设 \(\mathcal O\) 是离散赋值环，赋值为 \(v\)，\(\Lambda\cong\mathcal O^d\)，\(y\colon\Lambda\to\Lambda\) 是 \(\mathcal O\) 线性的。若有 \(M\colon\Lambda\to\Lambda\) 使 \(My=\pi^D\)（\(\pi\) 为素元），则对每个 \(m\ge1\)，
\[
\operatorname{length}_{\mathcal O}\bigl(\Lambda/y^m\Lambda\bigr)=m\,v(\det y)\le m\,d\,D .
\]

证明。由 \(My=\pi^D\) 得 \(\det M\cdot\det y=\pi^{dD}\)，所以 \(y\) 是单射，且 \(v(\det y)=dD-v(\det M)\le dD\)。由初等因子定理，有 \(\Lambda\) 的两组基，在它们之下 \(y^m\) 成为对角矩阵 \(\operatorname{diag}(\pi^{c_1},\dots,\pi^{c_d})\)，于是 \(\Lambda/y^m\Lambda\cong\bigoplus_i\mathcal O/\pi^{c_i}\)，长度是 \(\sum_ic_i=v(\det y^m)=m\,v(\det y)\)。∎

下面的说明是启发式的。若在被服务的轨道上 \(y_o\) 本身在秩的份额 \(1-\kappa_o\) 上有相差 \(p^{D_p}\) 的左逆，引理给出：这一部分上 \(y_o^m\) 的像的余长度每单位秩至多约 \(mD_p\)，加上水平 \(t_o\) 的放缩，就是 \(\omega(w)\) 中 \(m(\lceil t_o\rceil+D_p+1)\) 一项的形状；剩下的份额 \(\kappa_o\) 上没有控制，代价记入与 \(\Sigma(p)\) 成正比的 \(\iota(w)\)。但定义 1 给出的是配对 \(\beta_1(F_i,\cdot)\) 的左逆，不是 \(y_o\) 的左逆；从前者到余长度条款的过渡没有写成书面论证。在形式陈述中，余长度条款是在 \((L_G)\) 的证明中，由格的长度的计算单独得到的。

定理本身的证明，按现有的重构，分三步。第一，取 \(F_i\) 为从第 \(j+1\) 层的群到第 \(j\) 层的群的分支中的最高权向量；标准单项式理论、Pieri 规则与分支律给出适应于各条边的整基。第二，Lie 代数的极端投影算子把同源的边分开，得到条件 1；不等式 \(4(D+1)\le c_*\) 保证这种分离在模 \(p^D\) 之后仍然成立。第三，对窗口中的权重计数，得到缺陷的平均界。在这条路线的形式陈述中，平均界是增益的链接条件 \((L_G)\) 的一款（[[link-condition-lg]]），在 \((L_G)\) 的证明中由两条关于子空间计数的定理与一条极端投影算子的陈述推出，余长度条款也在那里证明；非退化的性质在系数环的有限扩张下保持，这也有证明。这些证明尚未逐行读过，极端投影算子的显式常数也还没有与已发表的文献核对。

## 例子

取 \(p=5\)，\(d=2\)，\(\Lambda=\mathbb Z_5^2\)，\(y=\operatorname{diag}(1,5)\)。这是一个特征值为单位与 \(p\) 的 Hecke 算子的样子。

- \(\kappa=\tfrac12\)、\(D=0\)：在秩 \(1\) 的自由子模 \(\mathbb Z_5e_1\) 上 \(y\) 是恒等映射，左逆不差 \(5\) 的任何幂。
- \(\kappa=0\)、\(D=1\)：\(M=\operatorname{diag}(5,1)\) 满足 \(My=5\cdot\mathrm{Id}\)，在整个格上可逆，只差 \(5^1\)。

\(y^m\Lambda=\mathbb Z_5\oplus5^m\mathbb Z_5\)，余长度为 \(m\)；引理给出的上界是 \(m\,d\,D=2m\)。可见 \(\kappa\) 与 \(D\) 可以互相交换：少要一点秩，就可以少损失一些 \(p\) 的幂。

反过来，取 \(y'=\operatorname{diag}(1,0)\)。它在份额 \(\tfrac12\) 上以 \(D=0\) 非退化，但 \(y'^m\Lambda=\mathbb Z_5\oplus0\) 不是满秩的格，余长度无穷。所以缺陷部分必须单独付出代价，这正是余长度条款中的 \(\iota(w)\)；也说明为什么只服务那些缺陷小于 \(x^{-\varepsilon}/m\) 量级的素数。

在路线的尺度上，\(N_ox^{-12}\) 极小：取 \(\varepsilon=\tfrac1{100}\)、\(x=10^{900}\)，它不超过 \(N_o\cdot10^{-10800}\)，而服务的门槛是 \(\Sigma(p)\le x^{-\varepsilon}=10^{-9}\)。

## 在本问题中的作用

非退化控制的是损失，不是增益。它控制子格 \(\Lambda_u\) 的余长度，从而控制除过的格 \(N_u\) 的斜率，进入记账中的不等式 (A2) 与它的误差项（[[seven-inequalities]]、[[bookkeeping-lemma]] 的 (H7)、(H8b)）。在形式陈述中，余长度界与平均缺陷界是增益的链接条件 \((L_G)\) 的两款（[[link-condition-lg]]）；平均界还经由小份额论证决定哪些素数被服务。可除性本身在 \(\Lambda_u\) 上成立，并只通过周期配对的整性 \(B_u(N_u)\subset R^\vee\) 进入记账（[[divisibility-link-condition]]、[[load-bearing-b-divisibility]]）。整个[损失一章](#/book/i-loss)以这个命题为基础。

## 出处

- paper-adriazola-route §4.5（式 (4.11) 的余长度界；关于 Hecke 算子非退化的一段：它不是可除性陈述，增益不由它推出；末段：标准单项式理论、Pieri 与分支律、极端投影算子，常数尚未与文献比较）。
- paper-jaswal-zenodo §4.1（LinkG 的各款）。
- Asherova–Smirnov–Tolstoy 1971（极端投影算子）；Goodman–Wallach 2009（Weyl 模、Pieri 规则与分支律）；Lang 2002（主理想整环上的初等因子）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GrowthBounds/UnramifiedQuadraticSetting.lean`（`HidaSetting`、`UnramifiedQuadraticSetting`、`IsEdge`、`lamAt`、`Ar`、`GoodRankK`、`LPprimeAt`、`LPprime`、`LPBaseChange`）；`Formalism/SharpRestriction/GrowthBounds/DefsInst.lean`（`kapISet`、`one_mem_kapISet`、`KapIDef`、`sInf_mem_kapISet`、`EpDef`）；`Formalism/SharpRestriction/GrowthBounds/IsResidueClassZero.lean`（`Cand`、`Sig`、`VV`、`ServedOrbitsContained`、`served_orbits_in_set`、`MeanKappaBound`、`tauP`、`ioP`、`gainP`、`kapLoc`、`kapIIf`、`NP`、`LatticeLengthsAtPlace`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkG_at` 的第一款与末款）；`Formalism/SharpRestriction/GrowthBounds/PlaneCountTheoremWithConstants.lean`（`ExtremalProjectorTools`、`FirstTheoremAtFamily`、`SecondTheoremAtFamily`、`family_kappa_bound`）。
