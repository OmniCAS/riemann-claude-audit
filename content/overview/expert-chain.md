整数上没有沿算术方向的求导，单个整数或单个格映射给不出重数。这条路线把许多次提升复合起来：可除性的指数沿链相加，阿基米德的大小也相加，而链两端的代价只付一次。本页说明链是什么、它怎样提供重数，以及链的哪些性质在代码中有、哪些还没有写出。

## 一个对象为什么不够

一个对象，无论是一个格映射还是一个整数，只给出 Chebyshev 型的界。它的误差是 \(x\) 的量级，来源有两个：取整（[数域上的零点对极点](#/expert-bost)），以及它两端的格的大小所付的一次性代价。Stepanov 去掉对应误差的办法，是消失到 \(M\) 阶，而代价是维数上的 \(M\) 阶，不是次数上的（[模板](#/expert-stepanov)）。路线模仿这一点的办法是复合许多次提升。

## 提升链

设 \(E/F\) 是 CM 域，\(X_0\subset X_1\subset\dots\subset X_m\) 是全定号的 Hermite 空间，\(\dim X_j=k+j(t+1)\)。一条链是一列提升 \(\Theta_j\)，把 \(\mathrm U(X_{j-1})\) 上的自守形式提升为 \(\mathrm U(X_j)\) 上的形式，第 \(j\) 个的权是 \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\)。群是定号的，所以形式就是标架上多项式的有限向量，一次提升就是一个有限矩阵，矩阵元是多项式微分算子作用在[新的整数](#/expert-integer)一页的修正 theta 核上、在 \(0\) 处取的值。代码中的提升公式是
\[
\Theta_j\varphi(c')=\sum_c|\mathrm{Stab}(c)|^{-1}\,(\text{行列式因子})\cdot P(\partial)\,\Theta^{\mathrm{ker}}_{c,c'}(0)\cdot\varphi(c)
\]
（[[column-chain]]）{{status:definition}}。

指数相加。设在惰性素数 \(p\) 处 \(\Theta_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\)，每一步的目标格是下一步的源格。则复合把 \(\Lambda_0\) 映入 \(p^{e_1+\dots+e_m}\Lambda_m\)，再减去步与步之间插入的 Hecke 算子的分母。每一步都有[信用](#/expert-integer)时，\(m\) 次提升的复合被整除到信用的 \(m\) 倍。这就是消失到 \(m\) 阶的类比（[[valuation-estimate-inert]]）{{status:reconstruction}}。

代价也相加。在每个阿基米德位上，复合的范数不超过各次范数之积，所以它的对数，即高度，沿链相加。记 \(\mathrm{ph}(y)=y\log y-y\)。每一步贡献 \(\sum_i\bigl(\mathrm{ph}(\nu_i)-\nu_i\log\Omega\bigr)\)，\(\nu_i\) 是核的次数，总和与 \(\sum_tm\bigl(\mathrm{ph}(a_t)-a_t\log\Omega\bigr)\) 相比较。可除性与大小都随 \(m\) 成比例，正如 Stepanov 的比较映射。不随 \(m\) 成比例的是链两端的一次性代价，除以 \(m\) 后就是[记账](#/expert-accounting)中的误差 \(x/m\)；每一步自己的预算随步数累加，给出误差 \(m\)（[[period-map-height]]）{{status:reconstruction}}。

## 周期配对与 seesaw

对一个很大的有限集 \(W\) 中的每个词 \(u\)，链的底端有一个由形式组成的 Hermite 格 \(N_u\)，还有一个配对 \(B_u\)，把 \(N_u\otimes\mathbb L\) 与链顶端第二个酉群上的形式之格 \(R\otimes\mathbb L\) 配起来。这里 \(\mathbb L\) 是包含宿主域的 Galois CM 域，不是[新的整数](#/expert-integer)一页的二次域 \(K\)。\(B_u\) 是 \(u\) 的链上 \(m\) 次提升的复合再接一个周期配对。可除性在底端证明，配对在顶端取。若这些提升是 Weil 表示意义下的 theta 提升，Kudla 的 seesaw 原理把迭代提升的 Bessel 周期写成各列周期的迭代积分，周期之间的关系于是沿链传递 {{status:classical}}。

在代码中，对应的陈述是 Bessel 恒等式，它由一个 theta 积分恒等式推出（[[seesaw-along-chain]]）{{status:reconstruction}}。它确认了什么、没有确认什么，见下一节。

## 新在哪里，什么没有写出

新的部分。各份对照过的文本都没有报告链的先例。最接近的经典构造是 Rallis 的 theta 提升塔：把一个形式提升到秩越来越大的群上，用来判断不为零；这里用的是提升的复合，用来得到可除性。核的整性、近正交与 seesaw 恒等式都没有找到文献出处（见页末）。这是对文献的判断，不是代码中的陈述。

没有写出的部分：核的识别。在可除性一侧，核是一对格的 theta 函数的显式 Taylor 展开，那里唯一的 Weil 型结构是 Heisenberg 作用。在记录一侧，代码有一个公理化的 Weil 表示，它的存在有证明，带有 theta 核、theta 积分与 Bessel 周期。本书在代码中追踪了两侧在最终定理的路径上怎样联系：

- 链的抽象展开映射等于核的 theta 导数算子，这是按构造成立的：这个映射就定义为同一个 theta 函数的 jet 算子。
- 可除性一侧的周期与记录一侧的列配对之间的联系，是由构造证明的；其中一个分量的证明本书没有读。
- Bessel 恒等式 \(B_u=a_u\langle s(VF),P_u(U_u\varphi)\rangle\)，\(P_u\) 是一个 Poincaré 级数，由一个 theta 积分恒等式推出，而那个恒等式有证明 {{status:reconstruction}}。
- 代码中没有一条陈述把这些核或这个配对识别为 Weil 表示的 theta 核。

所以“theta 提升”是一种读法，而且是贴切的读法。各份文本对形状的描述一致：一次提升是一对格的 theta 级数的导数构成的矩阵（见页末）。但代码没有证明这条链是 Weil 表示意义下的 theta 提升链。

## 书中对应的章节

- [theta 提升链](#/book/c-chain)：[[column-chain]]、[[words-and-codes]]、[[rank-scale-relation]]。
- 背景：[Weil 表示与 theta 对应](#/book/c-bg-theta)，[[global-theta-lift]]、[[iterated-theta-lifts]]、[[theta-towers-stable-range]]；[Howe 对偶与 seesaw 对偶](#/book/w-bg)，[[seesaw-duality]]。
- 每一步的可除性：[惰性素数处的增益](#/book/i-gain)，[[valuation-estimate-inert]]、[[divisibility-link-condition]]。
- 高度沿链相加：[周期映射的高度与 CM 周期](#/book/a-heights)，[[period-map-height]]。
- seesaw 与上面追踪的联系：[沿链的 seesaw 恒等式](#/book/w-seesaw)，[[seesaw-along-chain]]、[[bessel-identity]]、[[theta-integral-agreement]]；[整结构与记录](#/book/w-records)，[[cm-point-theta-kernels]]。
- 思想的概述：[[iterated-lifts-multiplicity-idea]]、[[seesaw-bessel-idea]]；一般读者的版本：[用 theta 提升链代替重数](#/ideas-chain-slopes)。

## 出处

- Kudla 1984（seesaw 对偶对）；Rallis 1984（theta 提升塔）。
- 公告（alpoge-remark）第 1 页（链长约 \(\sqrt X\) 的提升模仿重数）、时间线第 8–10 条。
- 主线论文（paper-adriazola-route）§1 与 §10（Rallis 的提升塔是最接近的先例；没有找到链的先例）、§4.5（一次提升的增益在代码中的形式）、§4.7（记录与 seesaw 恒等式）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.7（复合提升，指数相加；提升是一对格的 theta 级数的导数矩阵）。
- 代码地图导读（paper-jaswal-zenodo）表 1（核的整性、近正交与 seesaw 恒等式没有文献）、§4.2（一次提升写成 theta 函数的导数）。
- 归档（alpoge-lean-archive）：`lift_formula`、`kerOpM`、`chainOpM`（提升公式）；`chain_into`（指数相加）；`height_chain_atR`（高度沿链相加）；`BesselId`、`MIstar2`（Bessel 恒等式与 theta 积分恒等式）；`UnfAll`、`objOf_unf`（展开映射按构造等于 jet 算子）；`DcPtG`、`exists_readC`，其中字段 `pt` 由 `face_pt` 证明，本书没有读 `face_pt` 的证明；`besselId_of_joins`、`miStar2_at_realisation_alt`；`IsWeilDatumO`（公理化的 Weil 表示）。
