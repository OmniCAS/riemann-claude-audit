写给 Galois 表示、\(p\) 进 Hodge 理论与 Euler 系统方向的读者。定理 C 需要对每个素数 \(\ell\) 选一个反分圆的扭，使它的前 \(m\) 次幂与 theta 提升之间只有很少的同余；这一块证明这样的扭存在。方法是 Ribet 式的：提升到伪提升的投影的分母产生 Selmer 类，把扭选得使相应的 Selmer 群很小，分母就小。本书目前只读了这一块的陈述。

## 这一块证明了什么

记号见[导言](#/expert-intro)。对 \(1\le j\le m\)，\(\Theta_j\colon W_j\to V_j\) 是用扭的 \(j\) 次幂扭过的单次提升（[酉群与 theta 对应](#/expert-unitary-theta)）。一个扭在 \(\ell\) 处的**分母**，是与伪提升正交的整形式投影到提升空间后的 \(\ell\) 进大小，即一个同余数；**伪提升**是 \(V_j\) 上与提升正交、但和提升一样被离层分裂位处一个 Hecke 多项式算子消去的形式（[[denominators-congruence]]，[[false-lifts]]）。**分母预算**是误差单位除以 \(mk\)；对每个 \(\ell\) 取一个份额 \(\beta_\ell\)，要求 \(\sum_\ell\beta_\ell\log\ell\) 不超过预算（[[clearing-bound-budget]]）。一族扭 \(\xi_\iota\)（每个素位 \(\iota\mid\ell\) 一个，模与 \(\ell\) 互素）称为**正则的**，如果它的 \(j\) 次幂使 \(W_j\to V_j\) 以及 \(\mathrm U(1)\) 的主对的提升的分母都小，并且前 \(m\) 次幂及其逆对分歧的对给出的 \(L\) 值之比的逆，高度至多为 \(x_1\)（[[regular-families]]，[[critical-pairs]]）。

**定理 1（正则扭族存在）。** 每组可容许数据都有一族正则的 \(m\) 重扭（[[fit-twists-exist]]）{{status:statement}}。

它由对每个素数分别构造得到：

**定理 2（一个素数处同余很少的扭）。** 对素数 \(\ell\) 与 \(\iota\colon\mathbb C\simeq\overline{\mathbb Q}_\ell\)，有 \(m\) 重扭 \(\tau\)，\(\mathrm{Nm}\,Q(\tau)\) 与 \(\ell\) 互素，使对 \(\vartheta=\tau^j\)（\(1\le j\le m\)）：(a) 对每个分歧的对 \(p\) 与符号 \(s\)，\(\|\varrho_p(\vartheta,s)^{-1}\|_\iota\le\ell^{e'_\ell}\)；(b) 令 \(e^{\gamma}=\ell^{\beta_\ell}h_\ell\)，\(h_\ell\) 是选定层上 \(\mathrm U(1)\) 的类数的 \(\ell\) 部分。\(\vartheta\) 与 \(j\) 的提升空间 \(Z\) 上有一个算子，其行列式在 \(\iota\) 处的范数至少为 \(e^{-r\gamma\dim Z}\)，它把与伪提升正交的整形式到 \(Z\) 的投影变成整形式；并且对 \(j\) 的每个主对，两个检验形式到提升直线上的投影的内积在 \(\iota\) 处的范数至多为 \(e^{\gamma}\)（[[fit-twists-exist]]）{{status:statement}}。两处都带因子 \(h_\ell\)，行列式的界还带因子 \(r\)。

**定理 3（附随的表示）。** 秩 \(n\) 的定酉群上的本征形式所附随的 Galois 表示是扭 \(1-n\) 的共轭自对偶表示。对提升设定中类型为 \(c\) 的本征形式，正规化后的表示是类型 \(c\) 的：共轭自对偶，Hodge–Tate 跳为 \(0,1,\dots,t_O-1\) 与 \(\tfrac{t_O-1}2\mp(\lambda_c+\kappa')\)，层在 \(Q\)、\(S\) 及其共轭处，选定位处的惯性通过缩放后的标签的根乘以 \((X-1)^{t_O}\) 作用（[[lift-settings]]，[[conjugate-self-dual]]，[[main-summands]]）{{status:statement}}。

**定理 4（分母的界）。** 设扭的分歧与 Selmer 项都至多为 \(e'_\ell\)。则提升空间 \(Z\) 上有一个算子，行列式的范数至少为 \(\exp(-\dim Z\cdot r_O\beta_\ell\log\ell)\)，它把与伪提升正交的整形式的投影送到整形式，且与整形式的配对是整的；即到 \(Z\) 的投影的分母至多为 \(\ell^{\beta_\ell}\)。证明用一阶的 Ribet 方法：分母受 Selmer 型余圈模的长度、辅助位处的三角代价与 \(\ell\) 之上的局部损失控制（[[denominator-bound]]，[[ribet-lemma-dvr]]，[[amitsur-ribet-matrices]]，[[triangle-primes]]）{{status:statement}}。

**定理 5（\(\ell\) 之上的局部损失）。** 对一个主被加项 \(R\)（秩 \(r'\)）与类型 \(c\) 的表示中的格，在 \(\ell\) 之上的每个位处有一个局部格类包含所有这些格的限制，\(t+1\) 个被加项在 \(\ell\) 之上全部位处的正规化亏量之和至多为 \(r'\cdot4f\cdot\mathrm{defect}_\ell\)（[[local-loss]]）。它的输入是晶体类的杯积指数的界：在 \(p\ge7\) 的非分歧域上，权落在远离零的窗口中时，\(p\) 的有界次幂乘以任一晶体余圈，在杯积下与所给的晶体格正交（[[cup-product-bound]]，[[safe-moves]]，[[few-low-jumps]]）{{status:statement}}。

**定理 6（扭化定理）。** 对可容许数据、\(\iota_\ell\colon\mathbb C\to\overline{\mathbb Q}_\ell\) 与有限个像主被加项的 \(\ell\) 进表示 \(R_i\)，有 \(\mathrm U(1)(\mathbb A)\) 的权为 \(0\)、在有限集 \(Q\) 上驯顺分歧的特征 \(\tau\)，使每个 \(\xi=\tau^j\)（\(1\le j\le m\)）在 \(Q\) 的每个位处分歧，并且：(a) \(\xi^{-1}\) 的 Galois 特征 \(\psi\) 是反分圆的、在 \(\ell\) 之上平凡，\(Q\) 的位范数为素数，\(Q\)、\(\bar Q\) 与坏位两两不交，\(\sum_{w\in Q}v(\psi(\gamma_w)-1)\le e'_\ell\)；(b) 每个 \(\psi R_i\) 中有一个格，其关于 \(Q\) 的晶体 Selmer 群（系数 \(\mathrm{Frac}(O)/O\)）的长度至多为 \(e'_\ell\)；(c) 对每个分歧的临界对 \(p=(\nu,z)\)（\(z\le t\)，\(z\le c\le4b\)）与符号 \(s\)，\(v(\iota_\ell\varrho_p(\xi,s))\le e'_\ell\)（[[twisting-theorem]]，[[descent]]，[[selmer-count]]）{{status:statement}}。

定理 6 给出定理 2 所需的扭；定理 3–5 把分母化为定理 6 控制的 Selmer 群与局部项；对 \(\ell\) 求和后在预算之内，就是定理 1。

## 与其他块的接口

它从[酉群与 theta 对应](#/expert-unitary-theta)拿下降对、单次提升、伪提升与 Hecke 值之比 \(\varrho_p\)；交回正则扭族的存在。在那里，正则扭族使每次提升的代价 \(Z_j(1)/Z_j(\xi_\iota^j)\) 的高度至多为 \(D(fa\log^4b/m-k\,h_{\mathrm{dir}})\)，从而得到定理 C。它从[解析数论](#/expert-analytic)拿误差单位与预算：分母的总和必须在 \(fa\log^3b/(mk)\) 之内。

## 用到的标准结果

背景库对下列结果多只证明够用的形式：

- 附于定酉群上本征形式的 Galois 表示：只对稳定非分歧（含 \(5040\) 次单位根）的 CM 域上奇数秩的标准定空间证明；“附随”只要求 Hecke 多项式在大多数 Frobenius 处 \(\ell\) 进地接近特征多项式；局部多项式只是消去而不一定是特征多项式；不构造 Weil–Deligne 表示；构造用 \(\ell\) 进极限与二次基变换，表示在 Galois 群的开子群上粘合（[[galois-reps-definite-unitary]]，[[galois-reps-automorphic]]，[[base-change-unitary-gl]]）{{status:classical}}。
- Galois 上同调：代替 Greenberg–Wiles 公式的一个平凡化余圈的上界，不用局部对偶；一次的局部 Tate 对偶，以正交余圈群的上界的形式；类域论（Albert–Brauer–Hasse–Noether、互反、存在、范数）；Chebotarev 定理的存在形式；素数指数的 Grunwald–Wang 定理（[[poitou-tate-duality]]，[[selmer-groups]]）{{status:classical}}。
- 分圆域上奇类的界：一个显式整数 \(0<X\le2^{4(N+t+3)^{27}}h_E\)，其赋值界定每个 \(\ell\) 处奇余圈模的长度；不证明 Mazur–Wiles 的主猜想，也不与 \(\text{Ш}^1\) 比较（[[odd-class-bound]]）{{status:statement}}。它用 Stickelberger 定理与 Gauss 和的 Kolyvagin 导出类（[[euler-systems]]）{{status:classical}}。
- \(p\) 进 Hodge 理论：Fontaine 的周期环；有界权的晶体表示的极限是晶体的（用于群环的像）；晶体余圈的秩公式与对偶；Kummer 图的 Kisin 格；Ax–Sen–Tate；Bloch–Kato 有限局部条件的秩公式（[[de-rham-crystalline-semistable]]，[[kisin-modules]]）{{status:classical}}。有界权的晶体表示的极限是晶体的这一条，见[[trace-limit]] {{status:statement}}。
- 伪特征、Amitsur 公式、Taylor–Wiles 辅助素数处的自由性（只到稳定子的阶）（[[l-adic-galois-representations]]，[[r-equals-t]]，[[residually-reducible-automorphy]]）{{status:classical}}。

## 看起来新的地方

文件头说：提升的投影的分母给出 Selmer 类、扭可以降低 Selmer 秩，这些是已知的。新的是一致性：对每个素数 \(\ell\) 同时选一个扭，使它的前 \(m\) 次幂都只有很少同余，所需的 Selmer 界对 \(\ell\) 求和仍在由高度允许的预算之内。具体的步骤，即共轭自对偶表示的 Ribet 元素、三角中的 Taylor–Wiles 位、下降、几乎不比给定点更可除的单位根、晶体类在大权下的提升，文件头只列相关工作（见出处）。其中“低跳很少”与“对偶被加项的亏量”两步，代码连相关工作也没有列出。

## 从哪里读起

背景：[Galois 上同调、Selmer 群与有限群](#/book/gal-bg-cohomology)（第 59 章）与[Galois 表示与 p 进 Hodge 理论](#/book/gal-bg-reps)（第 60 章），背景库中的[Galois 表示](#/book/lib-galois-rep)与[p 进 Hodge 理论与比较定理](#/book/lib-padic-hodge)。主线：[提升的 Galois 表示](#/book/cg-lifts)（第 61 章）、[一阶的 Ribet 方法](#/book/cg-ribet)（第 62 章）、[偶类与辅助位的三角](#/book/cg-triangles)（第 63 章）、[分母的界](#/book/cg-denominators)（第 64 章）、[\(\ell\) 之上的局部损失](#/book/cg-localloss)（第 65 章）、[晶体类的杯积与提升](#/book/cg-crystalline)（第 66 章）、[Selmer 数据与下降](#/book/cg-selmer)（第 67 章）、[扭化定理与正则扭族的存在](#/book/cg-twisting)（第 68 章）。习题讲义有讲 Eisenstein 同余与 Selmer 类、同余模的几张习题，可作入门。

## 还没有可读证明的步骤

这一块的各步，习题讲义照录而不证：定酉群上本征形式的 Galois 表示及其在 \(\ell\) 之上与驯顺层处的局部性质，主被加项的存在；\(\ell\) 之上一个位处损失的界（定理 5）；清除算子的特征值的界、一阶引理、辅助位处的素数三角与一阶算子（定理 4）；正则性中关于分母的条款；扭化定理的各项输入。

主线文本第六部分写出了论证各步的证明。所引的背景结果，即附随的 Galois 表示、Bloch–Kato 的秩公式与 Kisin 格、代替 Greenberg–Wiles 公式的余圈上界与 Chebotarev 定理，代码的文件头都给出了出处；附随的 Galois 表示只证明到比文献更弱的形式（见“用到的标准结果”），文献给出更强的结论。剩下的是奇类的界：对大的 \(\ell\) 它由主猜想推出，代码对所有 \(\ell\) 证明一个显式的上界，主线文本只在附录中陈述它，不给证明；它是[待读清单](#/expert-questions)的第 2 条，用于正则性中关于分母的条款。主线文本中分母的界的证明，本书对照代码精读过（[[mainline-text]]），没有发现缺少的步骤，只是所用的概念离开代码难以读懂；其余证明还没有对照代码读过。本书相应的页面目前只读了陈述。

## 出处

- Lean，提交 `72fead10`：`New.exists_isRegularFamily` 与 `New.Selmer.exists_mFoldTwist_hasDenominatorsLe`（定理 1、2；(b) 中两个条款都取 \(\gamma=\bigl(\beta_\ell+v_\ell(h_{\mathrm U(1)})\bigr)\log\ell\)，\(h_{\mathrm U(1)}\) 是选定层上 \(\mathrm U(1)\) 的类数，行列式的条款是 `New.Data.ClearsProjection`），`New.Data.IsRegularFamily`、`New.Data.HasDenominatorsLe`、`New.Data.HasSmallRatios`、`New.Selmer.DenominatorLe`、`New.Data.denominatorBudget`、`New.Selmer.clearingBound`（定义）。各对象的名字见 `GUIDE.md` §2 的术语表。
- 文件头的文献说明：`New/Congruences/FitTwistsExist.lean`（Prasanna 2006；Klosin 2009；Mazur–Rubin 2010），`New/Congruences/FirstOrder/RibetElement.lean`，`New/Congruences/FirstOrder/DenominatorBound.lean`，`New/Congruences/FirstOrder/TrianglePrimes.lean`，`New/Congruences/Selmer/Descent.lean`，`New/Congruences/Selmer/TwistingTheorem.lean`，`New/Congruences/Lifting/CupOrthogonalityBounds.lean`，`Lib/GaloisRep/Main/OddRank.lean`（Chenevier–Harris 2013；Labesse 2011；Barnet-Lamb–Gee–Geraghty–Taylor 2014），`Lib/Cyclotomic/OddSha.lean`（Mazur–Wiles 1984；Greither 1992），`Lib/PadicHodge/Limit/TraceLimit.lean`（T. Liu 2007；Berger 2004）；汇总见 `INDEX.md`。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§2.6；第五部分定理 36.2（第 356 页）；第六部分 §§37–45：§37（第 361 页起），§38（第 369 页起），§40（第 384 页起），§41（第 392 页起），§42（第 398 页起），§43（第 423 页起），§44（第 434 页起）；附录 B 的 Galois 部分（定理 B.36，第 480 页；定理 B.39，第 482 页；定理 B.41，第 484 页）。
- 文件头所列的相关工作：Prasanna（2006）、Klosin（2009）、Mazur–Rubin（2010，2018）；Ribet 元素，Dasgupta–Kakde–Silliman–Wang（2023）、Bellaïche–Chenevier（2009）、Urban（2001）；三角，Gras–Munnier（1998）、Hajir–Maire–Ramakrishna（2022）、Taylor–Wiles（1995）、Dotto–Thorne（2026）；下降，Fakhruddin–Khare–Patrikis（2021）；单位根，Kriz–Nordentoft（2023）；晶体类，Gao–Liu（2024）、Iovita–Marmora（2015）、Čoupek–Gazaki–Marmora（2026）。
- 照录而未证的清单：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)），总览“What is taken on trust”一节，第九部分；Galois 上同调与晶体格的背景在其第五部分。
