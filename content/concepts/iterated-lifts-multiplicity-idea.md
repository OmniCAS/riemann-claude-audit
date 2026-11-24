## 内容

**公告中的说法.** 时间线第 8–10 条都记在 11-15：

- 第 8 条：在全定号酉群之间迭代 theta 提升 \(U(X_0)\to U(X_1)\to\cdots\to U(X_m)\)，每一步把表示 \(\pi\) 变成 \(\pi\boxplus\mu_j[t]\)，链“赢得重数 \(m\)”；应取 \(m\) 约为 \(\sqrt X\)。
- 第 9 条：提升的范数与级，阶为 \(m\) 的项的抵消，可除性由 Chowla–Selberg、Weyl 与 Siegel 质量证明。
- 第 10 条：\(m\) 次迭代提升的可除性有足够的下界。

第 1 页说，对长为 \(X\) 的 von Mangoldt 和，AI 模型考虑到每次提升都在模仿重数，建议的链长是 \(\sqrt X\) {{status:unverified}}。

**想法：用提升的链代替重数.** [[stepanov-method|Stepanov 方法]]在有限域上的曲线上构造一个在每个有理点消失到 \(M\) 阶的辅助函数；“零点数不超过极点数”给出 \(N-1\le\ell+nq/M\)，其中 \(\ell\approx M\)，两项在 \(M=\sqrt q\) 处平衡。在整数上，“在素数 \(p\) 处消失到 \(e\) 阶”就是“被 \(p^e\) 整除”，“零点数不超过极点数”就是乘积公式，或者它的格版本 [[bost-slope-inequality|Bost 斜率不等式]]。但整数上没有求导，没有办法让一个数在 \(p\) 处凭空多消失几阶。路线的回答是：把 \(m\) 次 theta 提升复合起来。对照如下。

| 有限域上的 Stepanov | 整数上的路线 |
|---|---|
| Riemann–Roch 空间中的辅助函数 \(f\) | 自守形式的厄米格 \(N_u\) 与周期配对 \(B_u\) |
| 在每个有理点消失到 \(M\) 阶 | \(m\) 次提升，每次在每个惰性素数处带来同样的可除性 |
| 零点数不超过极点数 | 斜率不等式（乘积公式） |
| 误差 \(\ell+nq/M\)，\(\ell\approx M\) | 误差 \(x/m+m\) |
| \(M\approx\sqrt q\) | \(m\approx\sqrt x\) |

**一次提升是什么（梗概）.** 设 \(E/F\) 是 CM 扩张，\(V\) 是 \(E\) 上在每个实位处正定的厄米空间。对全定号酉群 \(U(V)\)，商 \(U(V)(F)\backslash U(V)(\mathbb A)/K\) 是有限集，即一个格的种中的有限个类 \([L_1],\dots,[L_r]\)；自守形式就是这些类上的函数（[[automorphic-forms-definite-unitary]]）。两个这样的群之间的 theta 提升于是是一个有限和：新形式在类 \(L'\) 处的值是 \(\sum_i|\mathrm{Aut}(L_i)|^{-1}f(L_i)\,\theta(L_i,L')\)，权重 \(1/|\mathrm{Aut}(L_i)|\) 就是 [[siegel-mass-formula|Siegel 质量公式]]中的权。在这条路线里，核 \(\theta(L_i,L')\) 取 theta 级数在原点处的导数，所以提升的矩阵元是“对一个格的 theta 级数求导”得到的数：它们来自格上的和，有算术意义；theta 级数是 Gauss 型的，范数由 Gauss 积分算出，例如 Fock 模型中 \(\|z^a\|^2=a!\)。按主线论文对归档的转写，第 \(j\) 次提升的权是 \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\)，每一步升高 \(t+1\) {{status:unverified}}。公告写的 \(\pi\mapsto\pi\boxplus\mu_j[t]\) 是 Arthur 参数的语言：从一个酉群提升到大得多的酉群，参数添上一个 \(\mu_j\boxtimes S_t\) 型的块；这是一种读法，开发本身不使用这套词汇。

**为什么可除性会相加.** 一次提升是格之间的一个线性映射；在定号酉群上，自守形式是有限个格类上的函数，提升的矩阵元是 theta 级数在原点处的导数（[[iterated-theta-lifts]]）。矩阵相乘，可除性的指数相加：若每次提升在某个子格上被 \(p^{e}\) 整除，\(m\) 次的复合就被 \(p^{me}\) 整除。另一方面，复合的阿基米德大小至多是各次大小之积，取对数也是相加。所以链把“增益”与“代价”都乘以 \(m\)；关键在于链两端的格的大小只付一次。

**为什么是 \(\sqrt x\).** 主线论文的簿记（[[seven-inequalities]]）把这一比较写成七个不等式，结论是素数和超出主项的量；除以样本的总权重后，单个样本的误差有三种形状（[[three-error-shapes]]）：

- \(x\ell/m\)：来自链两端的格的斜率，它不随链长增长，而增益收了 \(m\) 次，所以被 \(m\) 除；
- \(mx^{c\varepsilon}\)：每次提升自己的预算（秩、权、分母），随 \(m\) 累加；
- \(x\ell m/k\)：辅助参数 \(k\) 的代价，取 \(k\ge xm\) 即可忽略。

这里 \(\ell\) 是 \(\log x\) 的幂。\(x/m+m\) 在 \(m=\sqrt x\) 处取最小值 \(2\sqrt x\)，所以误差是 \(x^{1/2+O(\varepsilon)}\)，再经[[windowed-landau-criterion|带窗口的 Landau 判据]]得到 \(\operatorname{Re}s>\tfrac12\) 上无零点。指数 \(\tfrac12\) 就是从这个平衡来的。簿记本身与三种误差形状的算术在主线论文中证明；误差形状是手稿对归档误差项的读法 {{status:paper}}。

**在开发中得到确认的.** 链长条件 `RankVal` 要求
\[
\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1},\qquad\delta_1=x^{-\varepsilon/8},
\]
所以 \(m\asymp x^{1/2-\varepsilon/16}\)；同一条件要求 \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\) 与 \(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\)（[[rank-scale-relation]]）{{status:code-review}}。主线论文的接口陈述 R3 要求 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)，`RankVal` 给出的链长满足它；簿记对任意 \(m\ge1\) 成立，链长约为 \(\sqrt x\) 是被大小条件强制的（[[number-of-lifts-scrutiny]]）{{status:paper}}。第 \(j\) 个空间的秩是 \(k+j(t+1)\)，每一步增加 \(t+1\) {{status:code-review}}。这就是“取 \(m\) 约为 \(\sqrt X\)”的形式版本。

**没有得到确认的.** “每一步赢得一阶重数”的数学内容在[[divisibility-inequality-div|可除性不等式 (DIV)]]的上游，是承重点 (B)（[[load-bearing-b-divisibility]]）。主线论文从 Lean 文本重构了它在归档中的机制：在惰性素数 \(p\) 处，每次提升的 theta 核是 \(\exp(-\Upsilon)\) 乘以一个整系数级数，由此得到赋值估计，权为 \(\alpha\) 时主项是信用 \(\alpha p/(p^2-1)\)（[[valuation-estimate-inert]]）；提升的复合在基格的一个子格上被 \(p\) 的相应幂整除，Hecke 算子的非退化控制这个子格的余长 {{status:unverified}}。两份重构还指出一个细节：所有提升合起来的增益下界 `LinkG` 的证明不用 theta 核的可除性，可除性经由周期配对的整性（`LinkDIV`）进入 {{status:unverified}}。第 9 条中，Chowla–Selberg 公式给出的 CM 周期 \(\log\Omega=\gamma+\log(2\pi/\sqrt d)-L'/L(1,\chi)\) 在开发中出现，其中的 \(L'/L(1,\chi)\) 恰与惰性素数恒等式中的项相消（[[cm-mean-period]]）；Siegel 质量以质量之比的形式出现；公告中的“Weyl”指什么，各份对照都没有说明 {{status:unverified}}。在阿基米德一侧，主线论文的读法是：周期映射的高度至多是 \(m\) 次提升各自范数的对数之和，于是 (A4) 中出现 \(m\operatorname{ph}(a_t)\) 这一项，\(\operatorname{ph}(y)=y\log y-y\approx\log y!\)，每次提升贡献一份——这正是“链长扮演重数”的形式含义 {{status:unverified}}。\(\pi\boxplus\mu_j[t]\) 是 Arthur 参数的语言，开发本身不使用。

## 直观理解

**重数为什么贵.** 在曲线上，“在 \(P\) 点消失到 \(M\) 阶”是 \(M\) 个线性条件；如果每个点都要付出这么多条件，辅助函数的次数就要按 \(M\) 倍增长，什么也赢不到。Stepanov 的诀窍是 Frobenius：\(f\) 在有理点上与小得多的函数一致，消失的阶由空间维数付账，而不是由次数付账。

**链为什么便宜.** 在整数一侧，主线论文用两个检验说明朴素的类比为什么失败：把辅助多项式升到 \(m\) 次方，次数与消失阶同比例增长，Chebyshev 型界的常数不动；在一个 CM 点处对模形式求高阶导数，惰性素数处的可除性只按 \(2n/(p^2-1)\) 的速率增长，远小于所需的每个素数 \(a/p\) 量级 {{status:paper}}。链的不同之处在于：每加一次提升，可除性与阿基米德大小同时乘以一个固定的量，而链两端的“边界代价”不变。增益与代价都随 \(m\) 线性增长，边界代价被 \(m\) 摊薄，这正是 Stepanov 平衡的形状。

**玩具模型的三个缺陷，链怎样修补.** \(\zeta\) 情形导读用双纽线数 \(A_n=\mathrm{sl}^{(n)}(0)\) 作玩具：它们在惰性素数处的可除指数是光滑的 \(np/(p^2-1)\)，但有三个缺陷（[[invariant-derivation-cm-idea]]）。其一，取整：每个素数的指数差 1，累计 \(\sum_{p\le n}\log p\approx n\)，与一次项一样大；修补是把单个数换成格之间的映射，可除性按秩平均，不再对每个素数取整一次。其二，只有惰性素数出现，权为 \(1-\chi(p)\)；修补是宿主域上的特征平均，把 \(G-G_\chi\) 换成所需的正组合。其三，大小：\(\log|A_n|\approx n\log n\)，而惰性素数只贡献 \(\tfrac12n\log n\)，不等式差了一倍；修补是换成 Gauss 型的 theta 级数，大小变成约 \(\sqrt{a!}\)。链是在这三项修补之上再加的一层：它把每个素数处的可除性放大 \(m\) 倍，而不放大边界代价 {{status:paper}}。

**大小也要算到一次项.** 只要阶的比较对就够了吗？不够：可除性一侧与大小一侧的主项都约为 \(x\log x\) 量级，要得到平方根的节省，必须把两侧精确到一次项（[[engine-square-root-saving]]）。所以第 9 条才需要 Chowla–Selberg 公式：一次项里的常数是 CM 曲线的周期，它带着一个 \(L'/L(1,\chi)\)，与素数一侧的同一个常数相消。论证能成立，靠的是两侧产生同一个一次项。

## 例子

**平衡的数值.** 取 \(x=10^6\)。误差 \(x/m+m\) 在 \(m=10^3\) 时是 \(2000=2\sqrt x\)；\(m=10^2\) 或 \(m=10^4\) 时都是 \(10100\)，约为 \(10\sqrt x\)。取 \(x=10^{12}\)：\(m=10^6\) 时是 \(2\times10^6\)，偏离一个数量级就变成 \(1.01\times10^7\)。最优链长随 \(x\) 按平方根增长，正如最优重数随 \(q\) 按平方根增长。

**开发中的链长.** 取 \(x=10^{12}\)、\(\varepsilon=0.01\)：\(\delta_1=x^{-\varepsilon/8}=10^{-0.015}\approx0.966\)，`RankVal` 要求 \(m\) 在 \([\sqrt{x\delta_1},2\sqrt{x\delta_1}]\approx[9.83\times10^5,\,1.97\times10^6]\) 中；R3 要求 \(m\) 在 \([x^{0.49},x^{0.505}]\approx[7.59\times10^5,\,1.15\times10^6]\) 中。两者的交 \([9.83\times10^5,1.15\times10^6]\) 非空，例如 \(m=10^6\)。

**有限域上的对照.** 椭圆曲线，\(q=7^4=2401\)：Stepanov–Bombieri 取 \(M=\sqrt q=49\)，误差 \(\ell+2gq/M\) 中 \(\ell=\lfloor M/2\rfloor+2=26\)、\(2q/M=98\)，合计约 \(124\le3\sqrt q=147\)。取 \(M=1\) 则误差是 \(2+2q=4804\)，比主项 \(q\) 还大。

## 在本问题中的作用

**位置.** 这是五层结构的第四层（[[argument-architecture]]）：数据族由约 \(\sqrt x\) 次 theta 提升的链构造，链上的格与周期配对进入簿记的七个不等式。第三部的 [theta 提升链](#/book/c-chain)与[链的记账](#/book/c-accounting)两章讲链本身与平衡；第四部讲惰性素数处的增益与损失，第五部讲每次提升的阿基米德大小与 CM 周期，第七部讲沿链的 seesaw 恒等式。

**它解释了什么，没有解释什么.** 它解释了指数为什么是 \(\tfrac12\)：任何“增益按链长线性增长、边界代价固定、每步代价按链长线性累积”的比较，都在链长为平方根时平衡。它没有解释每一次提升为什么真的带来所需的可除性，这正是论证中最需要读懂、目前只从 Lean 文本重构的部分。每次提升的代价若更大，平衡点就会移动，见[[cost-of-lifts-idea]]。

## 常见误区

- **以为 \(m\approx\sqrt x\) 说明了重数机制.** 链长是一个大小条件；它本身不说明任何一次提升赢得了什么。
- **把“赢得重数”当作代码的语言.** 这是公告的说法；开发中对应的是每次提升的增益与赋值估计。
- **以为链越长越好.** 链长超过 \(\sqrt x\) 时每步预算的累积占优，误差反而变大；开发的大小条件把链长限制在 \(x^{1/2-\varepsilon}\) 与 \(x^{1/2+\varepsilon/2}\) 之间，上下两侧都不能越过。
- **把这条链当作 Rallis 塔.** 这里的空间都是定号的，每一步秩增加 \(t+1\)，经典的稳定范围定理不能直接搬用。
- **以为“AI 模型建议链长 \(\sqrt X\)”是数学论证.** 那是公告对发现过程的描述；平衡的算术是任何人都可以检查的，而“每次提升确实带来所需的可除性”目前只有 Lean 证明，还没有人写出可以检查的论证。

## 出处

- 公告（alpoge-remark）第 1 页（链长约 \(\sqrt X\) 与“模仿重数”）、第 3 页、时间线第 8–10 条。
- 主线论文（paper-adriazola-route）§1.2（概述：重数、增益、阿基米德侧）、§3.1 Theorem 3.1（Stepanov–Bombieri）、§4.1 Proposition 4.1（簿记与三种误差形状）、§4.2 Proposition 4.3（Selberg 积分的检验）、§4.4（CM 点处 Taylor 系数的检验）、§4.5（增益、赋值估计、`LinkG`）、§6（R1–R3）、§9.1 Proposition 9.1（秩与大小）、§10（“每次提升贡献一份 \(\operatorname{ph}(a_t)\)”）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.7（提升与复合）、§I.8（\(m\approx\sqrt x\) 的平衡）、§I.9。
- 代码地图导读（paper-jaswal-zenodo）§4.2、§7 Table 3 第 8–10 条（`RankVal`、`LinkG`、`IntInert`、`LinkDIVt`、`SiegelMassRatioCM`）。
- 归档：`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`）、`src/Formalism/LocalRingCardinality/DataParams₂.lean`（`delta1`）、`src/Formalism/LocalRingCardinality/Params.lean`（`Ranks`），本站读过。
- Stepanov 1969；Siegel 质量公式与 Chowla–Selberg 公式按标准文献。
