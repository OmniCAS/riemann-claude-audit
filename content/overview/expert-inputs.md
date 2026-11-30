前几页留下三件事。记账界住的是一个二次域上的差 \(G-G_\chi\)，它必须变成任意本原特征 \(\psi\) 的正组合；在形式的局部类型被扭过的位处，可除性失效；(A3) 与 (A4) 中的斜率必须在阿基米德位上控制。每一件由一个输入处理，它唯一的任务是把一项损失压在 \(x^{1/2+O(\varepsilon)}\) 以下。本页说明每个输入控制什么、允许多大、状态如何，不重述证明。

## 宿主域：从差到正组合

设 \(\psi\) 是导子为 \(M\)、阶为 \(o\) 的本原特征。构造在一个交换的 CM 宿主域 \(E\subset\mathbb Q(\zeta_N)\) 上进行，\(N=\operatorname{lcm}(2^{e+2},M)\,q\,d\)，\(\operatorname{Gal}(E/\mathbb Q)=(\mathbb Z/2)^2\times H\)，\([E:\mathbb Q]=4n\)，\(n\approx x^{2+8\varepsilon}\)，\(E\) 包含 \(\sqrt{-q}\) 与 \(\sqrt{-d}\)。\(\ker\psi\) 在 \(H\) 中的像 \(A_0\) 是指数为 \(o\) 的子群，\(H\) 的在 \(A_0\) 上平凡的特征恰好是 \(\psi\) 的各次幂 {{status:reconstruction}}。

惰性素数恒等式推广为 \(\mathfrak G=\operatorname{Gal}(E/\mathbb Q)=(\mathbb Z/2)^2\times H\) 上的一个精确恒等式。记 \(g=(e_1,e_2,h)\)，\(\Phi=\{e_1=0\}\)（CM 型，\(f=|\Phi|=2|H|\)），对 \(t\in H\) 令 \(p_t(e_1,e_2,h)=(e_1+1,e_2+1,h+t)\)，它是 \(\mathfrak G\setminus\Phi\) 到 \(\Phi\) 的双射。对每个素数 \(p\)，记 \(\sigma_p\) 为它的 Frobenius，\(I_p\) 为惯性群；对特征 \(\xi\) 令 \(\xi(p^i)=|I_p|^{-1}\sum_{h\in I_p}\xi(i\sigma_p+h)\)。对 \(\xi\neq1\) 令 \(G_\xi(y)=\sum_{n\le y}\Lambda(n)\xi(n)(y/n-1)+\ell_\xi\,y\)，\(\ell_\xi\) 是常数（在路线中 \(\ell_\xi=\frac{L'}{L}(1,\xi)\)），并令 \(G_1=G\)。记 \(\chi_C(g)=(-1)^{e_1}\)。

定理（超出量恒等式）。设在一个有限集 \(S\cup\{d\}\) 之外 \(I_p=0\)；对 \(p\in S\)，\(I_p\subseteq\Phi\) 且 \(\sigma_p\in\Phi\)；\(I_d=\{0,(1,0,0)\}\)。则对 \(a>0\)、\(t\in H\) 与 \(w\colon\Phi\to(0,\infty)\)，
\[
\begin{aligned}
&2\sum_{\substack{p\notin S\cup\{d\}\\ \sigma_p\notin\Phi}}\log p\sum_{i\ \text{奇}}\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr)\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w(p_tg_i)\Bigr)_+\\
&\qquad=a\Bigl(\log a-1-\gamma+\ell_{\chi_C}-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr)+\frac1f\sum_{g\notin\Phi}\sum_\xi\overline{\xi(g)}\,w(p_tg)\,G_\xi\Bigl(\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
其中 \(g_i\) 是 \(i\sigma_d+I_d\) 中不在 \(\Phi\) 里的那个元素，\(\xi\) 遍历 \(\mathfrak G\) 的全部特征。最后一项称为超出量 \(\mathrm{De}(a,t,w)\) {{status:reconstruction}}。

证明：对 \(g\notin\Phi\) 令 \(w_g=w(p_tg)\)，\(c_g(n)=|\mathfrak G|^{-1}\sum_\xi\overline{\xi(g)}\xi(n)\)。由正交性，\(g\in i\sigma_p+I_p\) 时 \(c_g(p^i)=|I_p|^{-1}\)，否则为 \(0\)。对 \(p\in S\)，这个陪集落在 \(\Phi\) 中；对其余不分歧的 \(p\)，它是一个点 \(i\sigma_p\)，因为 \(\Phi\) 的指数是 \(2\)，它不在 \(\Phi\) 中当且仅当 \(\sigma_p\notin\Phi\) 且 \(i\) 为奇数；对 \(p=d\)，两个元素中恰有一个 \(g_i\) 不在 \(\Phi\) 中，权重 \(\tfrac12\)。所以左边是 \(2\sum_{g\notin\Phi}\sum_n\Lambda(n)c_g(n)(a/n-w_g)_+\)。展开 \(c_g\) 并用 \(G_\xi\) 与 \(G\) 的定义，\(g\) 的项是 \(\frac1f\sum_\xi\overline{\xi(g)}w_gG_\xi(a/w_g)+\frac af\bigl(\log\frac a{w_g}-1-\gamma\bigr)-\frac af\sum_{\xi\neq1}\overline{\xi(g)}\ell_\xi\)。对 \(g\notin\Phi\) 求和：\(p_t\) 是到 \(\Phi\) 的双射，第二部分给出 \(a(\log a-1-\gamma)-\frac af\sum_\rho\log w(\rho)\)；\(\sum_{g\notin\Phi}\overline{\xi(g)}\) 除非 \(\xi\) 在 \(\Phi\) 上平凡否则为零，对 \(\xi=\chi_C\) 等于 \(-f\)，所以第三部分给出 \(a\ell_{\chi_C}\)。

\(H\) 平凡时这就是惰性素数恒等式（[新的整数](#/expert-integer)）。左边是链所控制的素数和，右边第一项是一次提升的记账主项，超出量带着每一个 \(G_\xi\)。

两次平均把超出量变成正组合。对厚位的平移 \(u_0\in A_0\) 取平均，消去一切在 \(A_0\) 上不平凡的特征。再对顶端的集合 \(T\) 求和，每个剩下的特征 \(\xi\) 得到权重 \(\frac1{N_T}\sum_{t\in T}\xi(t)\)。若 \(T\) 落在 \(A_0\) 中的份额是 \(\frac4{3o+1}\)，落在其余每个陪集中的份额是 \(\frac3{3o+1}\)，则 \(H/A_0\) 的非平凡特征得到权重
\[
\frac4{3o+1}+\frac3{3o+1}\sum_{\gamma\notin A_0}\xi(\gamma)=\frac4{3o+1}-\frac3{3o+1}=\frac1{3o+1},
\]
因为 \(\xi\) 在 \(o\) 个陪集上的值之和为零 {{status:reconstruction}}。

所以平均之后的记账界住 \(G_{\operatorname{cyc}\psi}(x)\)，权重正是[要证明的不等式](#/expert-criterion)中的权重，再加上几个辅助扭 \(\xi\,(\cdot/q)^a(\cdot/d)^b\) 的绝对值。顶端还必须像随机集合那样沿 Frobenius 轨道分布；这一条件在代码中可以读到，还没有书面证明（[[good-host-conditions]]）{{status:statement}}。把“可除性不超过大小”的单侧不等式经过这个恒等式与两次平均变成 \(G_{\operatorname{cyc}\psi}\) 的单侧界，这一整体推导没有找到文献出处（见页末）。

## 辅助素数对

辅助扭在尺度 \(x\) 处必须不超过 \(x^{1/2+\varepsilon}\)。对单个特征，这与广义黎曼猜想一样强。但 \(q\) 与 \(d\) 可以选取：取 \(\log q\approx z=Y^{\varepsilon/5}\)，\(\log d\approx z\log^2Y\)，它们远大于需要这些界的尺度 \(Y\le y\le Y^K\)。称 \((q,d)\) 是好的素数对，如果下面三条成立。

- 同余条件。\(q\equiv3\pmod8\)；\(d\equiv7\pmod{16}\)；\(d\equiv-1\) 模 \(q\) 并模每个奇素数 \(p\le z\)。因为 \(-d\equiv1\) 模 \(8\)、模 \(q\) 并模每个这样的 \(p\)，素数 \(2\)、\(q\) 与这些小素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂，不带斜坡；再由二次互反律，对一切由不超过 \(z\) 的素数构成的 \(s\)，符号 \((s/d)\) 都是确定的。
- 平方根界。对每个辅助扭 \(\chi\)，\(|G^*_\chi(y)|\le y^{1/2+\tau}\) 在 \([Y,Y^K]\) 上成立，并且 \(|\frac{L'}{L}(1,\chi)|\ll\log Y\)。
- 零点自由的方盒。\(L(s,\chi)\neq0\) 对 \(\operatorname{Re}s>1-\tfrac1{400}\) 直到高度 \(e^{z+z'}\) 成立，其中 \(z'\approx\log d\)；它们控制和在 \(y^{400}\) 以外的尾部。

定理（好的素数对存在）。对大的 \(Y\)，候选的 \(q\) 中除去比例至多 \(Y^{-\tau}\) 的一部分都是好的；对每个这样的 \(q\)，候选的 \(d\) 中除去比例至多 \(Y^{-\tau}\) 的一部分都是好的 {{status:reconstruction}}。代码中的陈述只要求在规定的范围与剩余类中至少一半的素数是好的。

平方根来自二次扭族上的均方：一个大筛法型的估计说明，对大多数模，到 \(y\) 为止的和与随机和差不多一样小。它不来自关于临界线附近零点的任何假设。用到的输入是：经典的零点自由区域、对可能的例外特征的 Landau–Page 定理、一个粗糙的零点密度估计，以及大模的算术级数中的素数（输入 (C7)）。前三个是经典的。(C7) 要的是误差相对于一个含例外零点的主项的形式，这一形式在文献中没有找到；它可以由 Gallagher 的素数定理推出，但这一推导没有与文献逐行对照过。这些输入都不涉及临界线附近的零点，所以论证没有循环（[[load-bearing-a-twisted-bounds]]）。

## 扭位与 Tate–Shafarevich 群的窗口界

在形式的局部类型被扭过的位处，格失去整性。第 \(j\) 次提升的损失 \(\eta_j(w)\) 是一个同余模的长度。代码用宿主域上 Tate 扭的 Tate–Shafarevich 群的加权总长度界住它：
\[
\sum_w\ell_we_w\,\eta_j(w)\le d_{Z,0}(j)\Bigl(C\bigl(fmb\,L^2+N_c\log^2x\bigr)+V\Bigr),\qquad V=\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}\text{Ш}^1_\ell(E,e),
\]
其中 \(\text{Ш}^1_\ell(E,e)\) 是 \(H^1\bigl(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\) 上局部化映射的核，\(t=\lfloor x^{401}\rfloor\)（[[loss-at-twisted-places]]）{{status:reconstruction}}。

定理（窗口界）。对每个本原 \(\psi\) 与 \(0<\varepsilon<\tfrac1{52}\)，有 \(J\) 与 \(X_0\)，使对 \(X\ge X_0\) 与尺度 \(X^{1/J}\) 上每个好的素数对，存在窗口 \([Y,Y^2]\subset[X^{1/J},X]\)，在其中每个尺度 \(x\) 处诸群 \(\text{Ш}^1_\ell(E,e)\) 有限，且 \(V\le\exp(\tfrac12x^\varepsilon)=\sqrt b\)，这里 \(b=e^L\)、\(L=x^\varepsilon\) 是[记账](#/expert-accounting)中的节点与尺度参数（[[sha-window-bound-v]]）{{status:statement}}。

这就是公告所说的“Vandiver 猜想的弱化”。它界住的是一个按 \(\log\ell\) 加权的总长度，不是一个消失陈述，而且绝对地看这个界很大。它在另一方面很强：\([E:\mathbb Q]\approx4x^{2+8\varepsilon}\)，扭一直取到 \(x^{401}\)。机制分三部分。

- 对奇的 \(\ell\)，复共轭把每个群分成负部与正部。负部按主猜想的方式由 Bernoulli 数界住。
- 正部由自守同余界住。一个 Selmer 类给出一个剩余可约的 Galois 表示，它的长度被一个形变环的自守点上 \(\operatorname{tr}\rho(\sigma)-t_\sigma\) 的赋值界住，这些赋值之和是一个非零整数的对数。\(\mathrm U(3)\) 上形式之间的同余与一个 \(\mathrm{GSp}_4\) 形变问题提供这些点。这类同余在文献中用来构造 Selmer 类，这里反过来用来界住它们（见页末）。
- 在 \(\ell=2\) 与少数小素数处，一个有效有限性界 (K)（在 Soulé 的界的范围之外）与 Ferrero–Washington 定理说明，长度只在靠近有限个 \(\ell\) 进中心的扭处才大；一个窗口引理再找出避开它们的尺度窗口。

窗口不等式的窗口指数 \(\tfrac32\) 就从这里来，经过对 \([Y,Y^2]\) 的重新标度。这一输入只在一处被用到，它是唯一来自 Galois 上同调的输入。它的状态参差不齐：这个界、它的计数、有效有限性界 (K) 与损失界都没有找到文献出处；一般的部分有书面重构，而 Wach 模那一层（内部包 PC-3）以及秩四与拼接的叶子还没有人读过（各份文本的说法见页末）。

## 阿基米德侧的输入

两条陈述控制斜率。

- 协体积。对签名为 \((k+j-1,m-j)\) 的酉 Shimura 簇上形式的格 \(M_j\)，
\[
-\mu(M_j)\le\sum_\rho(p_j-q_j)\,e_j(\rho)\log\Omega+C\,f\,m\,b\,x^\varepsilon\log\log x ;
\]
目标格满足 \(\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v\)。它们依靠好的深覆盖上一条有效的算术 Hilbert–Samuel 不等式，以及对水平一致的平均体积斜率下界。一致性来自好素数处的一个精确局部恒等式，它在素数截断趋于无穷时仍然成立。格论的部分已经重构；局部 Hodge–Tate 的内部包 PC-1 与塔的内部包 PC-2 还没有人读过（[[cusp-form-covolume-bound]]）{{status:reconstruction}}。
- 框架与近正交。框架定理 (A3) 是一个位上的斜率理论与线性代数：\(\operatorname{rank}Q\ge(\operatorname{tr}Q)^2/\operatorname{tr}(Q^2)\)，再加上一次分层积分 {{status:reconstruction}}。它的假设是不同的词所对应的 Poincaré 级数的 Gram 算子在 Hilbert–Schmidt 意义下近乎正交：\(\|K_{uu'}\|_{\mathrm{HS}}^2\le(1+\eta_0)d_ud_{u'}/D_*\)，\(\eta_0\le\exp(-x^{\varepsilon/8})\)。它由双陪集上的展开与一个前迹公式证明，其中格点计数在内部包 PC-5 中，还没有人读过（[[near-orthogonality-theorem-s]]）{{status:reconstruction}}。

## 一览

| 输入 | 控制什么 | 需要的大小 | 状态 |
|---|---|---|---|
| 宿主域与份额 | 差变成 \(G_{\operatorname{cyc}\psi}\) | 权重精确 | 文字重构；顶端的分布条件未追踪 |
| 辅助素数对 | 扭 \(\xi\,(\cdot/q)^a(\cdot/d)^b\) | 在 \([Y,Y^K]\) 上为 \(y^{1/2+\tau}\) | 文字重构；输入 (C7) 未与文献逐行对照 |
| 窗口界 \(V\) | 扭位处的分母 | \(V\le\sqrt b\) | 未追踪；部分未读 |
| 协体积 | \(M_j\) 与目标格的斜率 | 每次提升 \(x^{O(\varepsilon)}\) | 文字重构；PC-1、PC-2 未读 |
| 近正交 | 框架定理 (A3) | \(\exp(-x^{\varepsilon/8})\) | 文字重构；PC-5 未读 |

## 书中对应的章节

- 宿主与超出量：[惰性素数上的和](#/book/c-inert)，[[host]]、[[balance-identity]]；[超出量与单点处的界](#/book/x-excess)，[[core-inequality]]、[[kept-and-bounded-characters]]、[[kept-and-bounded-characters]]、[[core-inequality]]。
- 辅助素数对：[辅助素数对](#/book/h-primes)，[[host-conditions]]、[[good-pair-of-primes]]、[[existence-of-good-pairs]]、[[load-bearing-a-twisted-bounds]]；背景见[大筛法与二次扭族](#/book/h-bg-progressions)。
- 宿主的供给与窗口指数：[宿主域与窗口各尺度上的数据](#/book/h-hosts)，[[supply-theorem]]、[[supply-theorem]]。
- Galois 一侧：[Tate–Shafarevich 群的窗口界](#/book/gal-sha)，[[sha-window-bound-v]]、[[minus-part-bound-m]]、[[effective-finiteness-k]]、[[window-lemma]]；[加部与自守同余](#/book/gal-plus)，[[plus-part-bound-p]]；[扭位处的损失与 Wach 模](#/book/gal-wach)，[[loss-at-twisted-places]]、[[loss-at-twisted-places]]。
- 阿基米德侧：[尖点形式格的协体积](#/book/a-covolume)，[[cusp-form-covolume-bound]]；[近正交与框架定理](#/book/a-frame)，[[frame-theorem]]、[[near-orthogonality-theorem-s]]。
- 未读完的内部包：[未读完的内部包 PC-1…PC-7](#/book/ap-packages)。
- 一般读者的版本：[从 zeta 函数到整个特征族](#/ideas-family)。

## 出处

- 经典输入：Landau 1918 与 Page 1935（例外零点）；Gallagher 1970（1 附近的大筛法密度估计与素数定理，(C7) 由它推出）；Bellaïche–Chenevier 2009（由自守同余构造 Selmer 类，正文所说的“文献中的用法”）；Ferrero–Washington 1979；Soulé 1979（\(K\) 群与平展上同调的有限性界）；大筛法与零点密度估计按标准文献（Montgomery–Vaughan 2007、Iwaniec–Kowalski 2004）。
- 公告（alpoge-remark）时间线第 17 条（Vandiver 猜想的弱化）。
- 主线论文（paper-adriazola-route）§7.3（超出量恒等式）、Lemma 9.6（份额给出权重 \(\frac1{3o+1}\)）、§8（辅助素数的两个阶段）、§8.1（输入 (C7)：相对形式在文献中没有找到，由 Gallagher 的定理推出）、§10（(C7) 是所引输入中最弱的一条）、§4.6（阿基米德侧、协体积与 Galois 输入；重构窗口界的一般部分）、§11（内部包 PC-1…PC-7）。
- 代码地图导读（paper-jaswal-zenodo）§3.8（窗口上的宿主）、Remark 3.7（不知道把 2 幂分圆塔上一族 CM 域的“可除性不超过大小”经一个恒等式与一次平均变成 \(G_\psi\) 单侧界这一整体推导的文献）、表 1（窗口界、它的计数、有效有限性界 (K) 与损失界没有文献）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§§III.1–III.2（\(\zeta\) 情形的相应估计；对窗口界的引用）。
- 长篇讲解（paper-kramer-unpacking）式 (2.17)（权重 \(1\) 与 \(\frac1{3o+1}\)，份额 \(\frac4{3o+1}\) 与 \(\frac3{3o+1}\)）、Part III（辅助数域与分裂条件）。
- 归档（alpoge-lean-archive）：`BadOK`、`TopsChoice`（顶端的分布条件）；`stage1`、`stage2`（好的素数对）；`LinkN`（损失界）；`LinkDIV`（窗口界唯一被用到的地方）；`VolumeTheoremX`（协体积）；`LinkS`（近正交）。
