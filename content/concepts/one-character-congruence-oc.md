## 陈述

记号同 [[plus-part-to-characters]]。对 \(\ell\) 进系数的特征 \(\eta\) 与 \(i\ge1\)，令 \(\Psi=\eta\chi_{\mathrm{cyc}}^{i}\)，对 \(\sigma\in G_K\) 令 \(t_\sigma=\Psi(\sigma)+1+\Psi(\sigma)^{-1}\)：这是可约表示 \(1\oplus\Psi\oplus\Psi^{-1}\) 的迹，称为 Eisenstein 迹。

### 情形 \(\mathrm{I}\) 的条件

设 \(K\) 是虚二次域，\(N\ge1\)。条件 \(\mathrm{CI}(K,\ell,i,\eta)\) 指：\(\ell\) 是奇素数，\(i\ge1\)，\(N\) 是偶数；\(\ell\nmid\operatorname{ord}\eta\)，\(\operatorname{comp}_\ell(\eta)^2=1\)，\(\eta(-1)=(-1)^i\)；\(\ell\nmid d_Kh_K\)，\(d_K\) 与 \(N\) 互素；\(K\) 不含于 \(\omega\) 与 \(\eta^\circ_\ell\) 的核所切出的域；\((\ell-1)\nmid2i\)。（\(\operatorname{comp}_\ell\)、\(\eta^\circ_\ell\) 见 [[case-split]]。）

### 单特征同余界 (OC)

称连续表示 \(\rho\colon G_K\to\mathrm{GL}_3(\bar{\mathbb Q}_\ell)\) 为（关于 \(i,N\)）**可容许的**，如果它属于下面两类之一：不可约，经一个固定的扭附于 \(\mathrm{GL}_3(\mathbb A_K)\) 的水平整除 \(N\) 的正则代数共轭自对偶尖表示，Hodge–Tate 权为 \((i,0,-i)\)，并满足一个不分歧条件；或者 \(\rho=1\oplus W|_{G_K}\)，\(W\otimes\chi_{\mathrm{cyc}}^{-i}\) 附于水平整除 \(N|d_K|\) 的权 \(2i+1\) 新形式。

(OC)：设 \(\mathrm{CI}(K,\ell,i,\eta)\) 成立，\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)，\(\sigma\in G_K\)，并且没有可容许的 \(\rho\) 满足 \(\operatorname{tr}\rho(\sigma)=t_\sigma\)。则 \(V(i,\eta)\) 有限，并且存在两两不同构的可容许表示构成的有限集 \(X\)，使
\[
V(i,\eta)\le2\sum_{\rho\in X}v_\ell\bigl(\operatorname{tr}\rho(\sigma)-t_\sigma\bigr).
\]

### 计数 (NU) 与求和同余界 \((\Sigma\mathrm C)\)

(NU)：对每个虚二次域 \(K\) 有常数 \(c,A\)，使得对 \(i\ge1\)、\(N\ge1\)、不整除 \(Nd_K\) 的素数 \(p\ge7\)、\(K\) 在 \(p\) 上方的素位 \(w\)，以及在 \(\operatorname{Gal}(\bar{\mathbb Q}/\mathbb Q)\) 下稳定的一族单位根 \((z_o)_{o\in\mathcal Z}\)，存在非零整数 \(\mathcal N\)，\(\log|\mathcal N|\le c\,|\mathcal Z|\,(N(i+1))^A\log p\)，并且对每个奇素数 \(\ell\ne p\) 与 \(w\) 处的 Frobenius 元 \(\sigma\)，对每族两两不同构的可容许表示 \(X_o\)，\(\operatorname{tr}\rho(\sigma^{-1})\) 不等于以 \(z_o\) 代替 \(\eta(\mathrm{N}w)\) 的 Eisenstein 迹，且 \(v_\ell(\mathcal N)\) 不小于这些差的赋值之和。

\((\Sigma\mathrm C)\)：对每个数域 \(K\) 有 \(c_5,A\)，使得对 \(i\)、\(N\)、子群 \(H\subseteq(\mathbb Z/N)^\times\)、两个不同的不整除 \(30N|d_K|\) 的素数 \(p,p'\)，以及每个有限素数集 \(L\)（每个 \(\ell\in L\) 处有核为 \(H\) 的 \(\eta\) 满足 \(\mathrm{CI}(K,\ell,i,\eta)\)），
\[
\sum_{\ell\in L}\log\ell\sum_{\ker\eta=H}V(i,\eta)\le2c_5\,\varphi\bigl([(\mathbb Z/N)^\times:H]\bigr)\,(N(i+1))^A\,(\log p+\log p').
\]

### 计数陈述 (CI)

(CI)：对每个本原 \(\psi\) 有 \(C\) 与素数 \(r_1,r_2\)，使得对 \(t\) 大且 \(r_1,r_2<\min(q,d)\) 的宿主数据、\(0<i<t\) 与每个由情形 \(\mathrm{I}\) 中的奇素数构成的有限集 \(L\)，\(V(i,\eta)\)（\(\eta\in X_i\)）有限且 \(\sum_{\ell\in L}\log\ell\sum_{\eta\in X_i}V(i,\eta)\le(N_ht)^C\)。

### Kato 消失陈述 (Ka)

(Ka)：设 \(\ell\) 奇，\(i\ge1\)，\((\ell-1)\nmid2i\)，\(K\) 虚二次且 \(\ell\nmid d_Kh_K\)，\(\theta\) 是 \(K\) 的二次特征，\(W\colon G_{\mathbb Q}\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\) 连续，满足一组条件：水平整除 \(N|d_K|\)，Hodge–Tate 权 \((i,-i)\)，在 \(\ell\) 处为 ordinary 型并有一个旗，\(\det W=\theta\)，模 \(\ell\) 的迹与 \(\theta\Psi+\Psi^{-1}\) 同余，限制到 \(G_{K(\mu_{\ell^\infty})}\) 不可约。若 \(W\otimes\chi_{\mathrm{cyc}}^{-i}\) 附于一个权 \(2i+1\) 的新形式，并且在虚二次扩张上有自守性的见证，则 Bloch–Kato Selmer 群 \(H^1_f(\mathbb Q,W)\) 与 \(H^1_f(\mathbb Q,W\otimes\theta)\) 为零（[[selmer-groups]]）。这里的 Selmer 群是 \(\bar{\mathbb Q}_\ell\) 向量空间：满足局部条件的上闭链都是上边缘。

(OC)、(NU)、(Ka) 在代码中都是定理，书中没有它们的书面证明 {{status:code-review}}。

## 证明

下面三步是完整的推导，输入是 (OC) 与 (NU)。

\((\mathrm{OC})\wedge(\mathrm{NU})\Rightarrow\)“单个整数界”。给定 \(K,i,N,H\) 与 \(p\nmid30N|d_K|\)，取 \(w\mid p\) 与 Frobenius 元 \(\sigma\)。对核为 \(H\) 的特征 \(\eta\)，\(\Psi(\sigma)=\eta(\mathrm Nw)\,(\mathrm Nw)^i\)，所以 \(t_\sigma\) 由单位根 \(z=\eta(\mathrm Nw)\) 决定。核恰为 \(H\) 的特征只在商 \((\mathbb Z/N)^\times/H\) 循环时存在，这时它们构成一个 Galois 轨道 \(\{\eta^a\}\)（\(a\) 与 \(\operatorname{ord}\eta\) 互素），共 \(\varphi([(\mathbb Z/N)^\times:H])\) 个；商不循环时和式是空的。条件 \(\mathrm{CI}(K,\ell,i,\eta)\) 在轨道上不变：\(\operatorname{ord}\eta^a=\operatorname{ord}\eta\)，\(\operatorname{comp}_\ell(\eta^a)=\operatorname{comp}_\ell(\eta)^a\)，\(\eta^a(-1)=\eta(-1)\)（\(\operatorname{ord}\eta\) 为偶数时 \(a\) 是奇数，为奇数时两边都是 \(1\)），\((\eta^a)^\circ_\ell=(\eta^\circ_\ell)^a\) 与 \(\eta^\circ_\ell\) 切出同一个域。所以 \((\Sigma\mathrm C)\) 的假设对一个 \(\eta\) 成立时，对核为 \(H\) 的每个特征都成立。(NU) 给出非零整数 \(\mathcal N\)，同时保证 (OC) 的假设（没有可容许表示的迹等于 \(t_\sigma\)）。对每个 \(\ell\ne p\)，(OC) 给出 \(V(i,\eta)\le2\sum_{\rho\in X_\eta}v_\ell(\operatorname{tr}\rho(\sigma)-t_\sigma)\)，求和并用 (NU) 的赋值不等式，得 \(\sum_{\ker\eta=H}V(i,\eta)\le2v_\ell(\mathcal N)\)，而 \(\log|\mathcal N|\le c_5\varphi([(\mathbb Z/N)^\times:H])(N(i+1))^A\log p\)。

\(\Rightarrow(\Sigma\mathrm C)\)。对 \(\ell\ne p\) 用 \(p\) 得到的整数，对 \(\ell=p\) 用 \(p'\) 得到的整数。由 \(\sum_\ell\log\ell\cdot v_\ell(\mathcal N)=\log|\mathcal N|\)，两部分相加即得 \((\Sigma\mathrm C)\)。

\((\Sigma\mathrm C)\Rightarrow(\mathrm{CI})\)。取 \(K=K^\ast=\mathbb Q(\sqrt{-p_K})\)，\(r_1,r_2\) 取两个不整除 \(30Mp_K\)、并且不等于 \(q,d\) 的固定素数（\(t\) 大的条件 \(r_j<\min(q,d)\) 保证后者），这时 \(r_j\nmid30N_h|d_{K^\ast}|\)。对情形 \(\mathrm{I}\) 中的 \((\ell,i,\eta)\) 验证 \(\mathrm{CI}(K^\ast,\ell,i,\eta)\)：\(N_h\) 是偶数；\(\ell\nmid\operatorname{ord}\eta\) 与 \(\operatorname{comp}_\ell(\eta)^2=1\) 由分情形引理；\(\eta(-1)=(-1)^i\) 由 \(\eta\in X_i\)；\(\ell\nmid d_{K^\ast}h^\ast\) 因为 \(p_K,h^\ast\) 的素因子在 \(B_\psi\) 中；\(p_K\) 与 \(N_h\) 互素（\(p_K\nmid M\)，\(p_K<\min(q,d)\)）；\(K^\ast\) 在 \(p_K\) 处分歧，而 \(\omega\) 与 \(\eta^\circ_\ell\) 切出的域在 \(p_K\) 处不分歧（\(p_K\nmid\ell N_h\)），所以 \(K^\ast\) 不含于其中。把 \(X_i\) 按核分组（每组是一个完整的轨道，因为 \(\eta^a\in X_i\)），对每个核用 \((\Sigma\mathrm C)\)；出现的各核的 \(\varphi(\text{指标})\) 之和是这些特征的个数，不超过 \([E:\mathbb Q]\le N_h\)。于是总和不超过 \(2c_5N_h(N_h i)^A\log(r_1r_2)\le(N_ht)^C\)。∎

### (OC) 的机制

(OC) 是 Ribet 方法的反方向（[[residually-reducible-automorphy]]）。\(\mathrm{Sel}(i,\eta)\) 中的非零类模 \(\pi\) 给出子对象为 \(\bar\Psi^{-1}\)、商为 \(1\) 的非分裂扩张；配上共轭自对偶，得到以 \(1\oplus\bar\Psi\oplus\bar\Psi^{-1}\) 为半单化的剩余表示，情形 \(\mathrm{I}\) 的条件使三个特征两两不同（[[case-split]]）。这样的剩余可约表示的形变由伪特征与广义矩阵代数描述（[[l-adic-galois-representations]]），可约性理想 \(I\) 含 \(\operatorname{tr}(\sigma)-t_\sigma\)。若泛形变环在权零部分上有限，并且每个点都附于可容许表示（\(R=\mathbb T\) 型的结论），那么 Selmer 群的长度被 \(R/I\) 的长度控制，而后者不超过各自守点上 \(\operatorname{tr}\rho(\sigma)-t_\sigma\) 的赋值之和。这是从代码中各引理的陈述重构出的机制。代码从以下输入证明 (OC)：(Ka)；关于两类可约点的两个刚性陈述；偶水平上 \(\mathrm{I}\) 型点的可容许性；带不分歧系数的自守性（来自秩三的“端点”陈述，见 [[r-equals-t-rt3]]）；有效有限性 (K)（[[effective-finiteness-k]]）；文献假设中上同调组的各项，即局部 Galois 上同调、Poitou–Tate 对偶、整体有限性与 Euler 示性数（[[lg-to-counting-chain]]）；以及几条代数引理。(Ka) 用于可约点 \(1\oplus W\) 的刚性：在这类点处，伴随模中两个成分之间的同态构成的子空间，作为 \(G_{\mathbb Q}\) 模是 \(W\oplus(W\otimes\theta)\)，离开可约轨迹的一阶形变由 \(H^1_f(\mathbb Q,W)\) 与 \(H^1_f(\mathbb Q,W\otimes\theta)\) 控制，(Ka) 说它们为零。(NU) 由扩展假设表 \(H'\) 中的水平界与可容许性陈述推出（[[lg-to-counting-chain]]）。这些证明都没有读；非零性 \(\mathcal N\ne0\) 的机制应是权的论证（在范数大的素位处，纯的表示的迹不能等于混合权的 Eisenstein 迹），代码中的证明没有读。

### (Ka) 与 Kato 定理

按 \(W\) 的权 \((i,-i)\) 归一化，控制 \(H^1_f(\mathbb Q,W)\) 与 \(H^1_f(\mathbb Q,W\otimes\theta)\) 的 \(L\) 值落在临界带的边缘（对权 \(2i+1\) 的新形式是 \(s=i+1\)），那里 \(L\) 函数不为零；所以 (Ka) 是 Kato 定理的标准强度（[[euler-systems]]）。两者的形式不同：(Ka) 用上闭链陈述，是向量空间的消失，不界定任何整的长度。代码从 \(H'\) 经一个关于 \(L\) 函数零点阶的陈述与一个不分歧 \(\zeta\) 陈述推出 (Ka)；它是否重现 Kato 的 Euler 系论证，没有判定。

## 例子

经典情形中的同一机制。对水平 \(1\)、偶权 \(k\)，令 \(\lambda_k=1+2^{k-1}\) 是 \(T_2\) 在 Eisenstein 级数 \(E_k\) 上的特征值，
\[
D_k=\det(\lambda_k-T_2\mid S_k)=\prod_f\bigl(\lambda_k-a_f(2)\bigr).
\]
由 Deligne 界 \(|a_f(2)|\le2\cdot2^{(k-1)/2}<\lambda_k\)，\(D_k\ne0\)，并且 \(\log|D_k|\le\dim S_k\cdot\log(\lambda_k+2^{(k+1)/2})\)：一个非零整数，大小由形式的个数控制。若素数 \(\ell>k+1\) 整除 \(B_k/k\) 的分子，则某个本征形式模 \(\ell\) 上方的素理想与 \(E_k\) 同余，所以 \(\ell\mid D_k\)。\(k=12\)：\(\tau(2)=-24\)，\(D_{12}=2073=3\cdot691\)，\(691\) 正是 \(B_{12}\) 的分子。在 \(12\le k\le60\) 中，这样的 \(\ell\) 共 \(51\) 个，全部整除 \(D_k\)；\(k=32\) 时 \(37\)、\(683\)、\(305065927\) 都整除 \(D_{32}\)（[计算一栏](#/computations?at=eisenstein-congruence-count)）。这里同余产生的是 \(\mathbb Q(\zeta_\ell)\) 类群的 \(\omega^{1-k}\) 分量（减部，Herbrand–Ribet），路线则在虚二次域上的 \(\mathrm{GL}_3\) 中用同样的计数界住加部。

\((\Sigma\mathrm C)\) 在 \(\mathbb Q\) 上的特化（不在路线上）。取 \(K=\mathbb Q(\sqrt{-3})\)、\(N=2\)、\(\eta=1\)，\((\Sigma\mathrm C)\) 给出：对偶数 \(i>0\) 与一切 \(\ell\ge5\)、\((\ell-1)\nmid2i\)，\(\sum_\ell\log\ell\cdot\operatorname{len}\text{Ш}^1_\ell(\mathbb Q,i)\le C(i+1)^A\)；于是当 \(\log\ell>C(i+1)^A\) 时 \(\mathbb Q(\zeta_\ell)\) 类群的 \(\omega^{-i}\) 分量模 \(\ell\) 为零。已知的同类结果是：\(n=i+1\) 为奇数且 \(n\ge5\) 时，\(\log\ell>n^{224n^4}\) 即可推出这一消失，\(n=3\) 时对一切 \(\ell\) 成立。\(C\) 没有显式值，所以它对给定的素数不提供检验；但阈值关于 \(i\) 是多项式而不是超指数，这显示 \((\Sigma\mathrm C)\) 作为陈述有多强。

## 在本问题中的作用

(CI) 承担加部的主情形：外和中除了有限个 \((\ell-1)\mid2i\) 的素数，其余一切素数都在情形 \(\mathrm{I}\)（[[pointwise-plus-bound]]）。它是加部界 (P) 最深的输入（[[plus-part-bound-p]]），也是承重点 (D) 的核心（[[load-bearing-d-sha-plus]]）。与文献的对照：Ribet、Mazur–Wiles 与 Bellaïche–Chenevier 用同余构造 Selmer 类，给出下界；Euler 系（Kolyvagin、Rubin、Kato）给出上界。(OC) 用同余给上界，形状接近 Wiles 的数值判据与 Mazur 的 Eisenstein 理想：Selmer 群被同余模界住，前提是形变环等于 Hecke 代数。这里需要的是秩三、剩余表示有三个一维成分的情形，并且常数要关于 \(\ell\)、\(i\)、\(N\) 一致；没有找到覆盖它的已发表定理（[[residually-reducible-automorphy]]）。(Ka) 本身有标准强度的文献对应。

## 出处

- paper-jaswal-zenodo §5.2（CorGK 的陈述与常数；条件 GD；由 CorGK 按核分组推出 Count I；PropGK 由 `OneCharU_s` 与 `NumberU3U_s` 推出；两类可容许表示；KatoTwoW 由 zetaUr 经 twoS 证明，对照 Kato 2004 Thm 14.2(1)；Bellaïche–Chenevier 用同余构造 Selmer 类，这里用同余界定它们；没有找到加部的多项式界的文献），§5.4（在 \(\mathbb Q\) 上的特化；Soulé 的 \(n^{224n^4}\) 与 Kurihara 的 \(n=3\)）。
- paper-rubinstein-zeta §III.9.4（`OneCharU_s` 的陈述与假设；最终定理依赖 `OneCharU_s` 而不依赖 OneChar；KatoTwoW 与 Kato 定理的类别不同、相关的点是临界带边缘 \(s=i+1\)；“以 Ribet 的方式在 U(3) 上用同余”在陈述层面得到确认，上界还需要形变环与 Hecke 代数的比较），列表 (C)（CountI、`OneCharU_s`、PropGK 列为没有已发表对应）。
- paper-zhang-ihes §5.4（可约点 \(1\oplus V\) 处伴随模的非对角部分是 \(V\oplus(V\otimes\theta)\)；\(V\cong\rho_f(i)\)，\(i\) 是非中心的临界扭；由 Kato 2004 Thm 14.2(1) 得到两个 Bloch–Kato Selmer 群为零）。
- paper-adriazola-route §4.6（机制：自守点上迹的赋值，非零整数的高度，自守形式的计数；Greenberg–Wiles 一阶形变、广义矩阵代数）。
- zm-loeffler-kato（KatoTwoW 用到的 \(L\) 值不为零，是 Kato 定理的标准强度）；repo-community-pr78（Kato 2004 Thm 14.2(1) 的引用）。
- Kato 2004（Astérisque 295，§14）；Ribet 1976；Mazur–Wiles 1984；Bellaïche–Chenevier 2004；Wiles 1995（数值判据）；Mazur 1977（Eisenstein 理想）；Soulé 1999，Kurihara 1992（\(\mathbb Q(\zeta_\ell)\) 本征分量的消失）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`HeightAndVanishing/Counts.lean`（`GD`、`CountI`）；`UnitaryThreeGroups/KatoUse.lean`（`PropGK`、`CorGK`）；`UnitaryThreeGroups/CountI.lean`（`U3.countI`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/NumberU3US.lean`（`Adm3U_s`、`NumberU3U_s`、`OneCharU_s`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/FPropGKU.lean`（`propGK_of_numberU3U_of_oneCharU`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/LinkedUnlE.lean`（`count_i_of_printed_bound_k_kato_automorphy`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/KeepNumU.lean`（`numberU3U_of_prints`）；`ModularityArgument/ThresholdArguments/DenseThresholdCases/KatoTwoWOfPublishedH.lean`（`katoTwoW_of_printsH`）；`ModularityArgument/KatoQuadraticCharacters/SphericalDecomposition/KatoTwoW.lean`（`KatoTwoW`）；`ModularityArgument/KatoQuadraticCharacters/KatoTwoOfUseN.lean`（`Used`、`RigII`）；`ModularityArgument/KatoQuadraticCharacters/SphericalDecomposition/SphAtTw.lean`（`twoS`）；`SmallClassNumbers/CorGKOf.lean`（`UpperTheory.V.SmallClassNumbers.bound`，不在路线上）。
