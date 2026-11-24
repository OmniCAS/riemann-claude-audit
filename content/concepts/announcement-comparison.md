## 内容

公告是一份 4 页的短文：第 1 页是声称，第 2 页是关于公布时机与只发布 Lean 的说明，第 3–4 页是 AI 模型整理的 20 条发现时间线；它没有证明（[[announcement-claim]]、[[timeline-final-grh]]）。那条时间线是想法的地图，不是证明的目录，所以每一条要问的是：它在代码中有没有对应，对应的是什么。

[[announcement-claim]] 已按一份代码地图导读的读法给出二十条的对照。另一份只做 \(\zeta\) 的导读独立做了同样的对照，而本书证明路线各部按代码读过其中的大多数步骤。下表只列几种读法不一致、或本书的读法补充了两份导读的那些条，最后一列是本书按代码得到的结论。

| 条 | 公告的内容 | 两份导读的读法 | 本书按代码的读法 |
|---|---|---|---|
| 1 | Stepanov 行列式 | 代码地图导读：未找到；\(\zeta\) 导读：作为模型，即“一个被 \(\prod p^{e_p}\) 整除的非零整数至少这么大” | 在已读部分中没有找到 Stepanov 行列式；路线里它的角色由记账中“可除性不超过大小”的比较承担（[[stepanov-determinant-idea]]、[[seven-inequalities]]） |
| 2 | CM 曲线上的不变导数在惰性素数 \(p\) 处的可除指数 \(\tfrac ap+\tfrac a{p^3}+\cdots-O(\log a)\) | 代码地图导读：有；\(\zeta\) 导读：在 \(\mathbb Z[i]\) 的 theta 函数上核不出这个指数，算得的更小 | 指数对修正后的函数（形式群的指数）成立：对 \(y^2=x^3-x\)，\(v_3(T_{101})=37\)，信用是 \(37.9\)；对未修正的 \(\sigma\) 只有 \(13\)，与 \(\zeta\) 导读的数一致（[[invariant-derivation-cm-idea]]、[[formal-groups-height]]） |
| 3 | 恒等式 \(q^N=M^k+R\)、路径二次型、\(\mathrm{GL}_5\) 六重覆盖上的自守性 | 代码地图导读：部分；\(\zeta\) 导读：恒等式与六重覆盖在代码中无痕迹，Poincaré 丛出现在一个辅助的阿贝尔概形上 | 最终路线上没有找到这一条；它是早期的思路（[[path-quadric-idea]]） |
| 5 | 改用平滑和 \(\sum_{n\le X}\Lambda(n)(X/n-1)-X\log X+(1+\gamma)X\) | 代码地图导读：部分；\(\zeta\) 导读：就是 \(G(X)\) | 公式与代码中的 \(G_\zeta\) 逐项一致；路线用的是它与 \(G_\chi\) 的正组合（[[lambda-smoothing-idea]]、[[smoothed-chebyshev-functions]]） |
| 6 | 一个 Weil 泛函的正性给出零点自由区 | 代码地图导读：按角色；\(\zeta\) 导读：第一步的早期形式 | 最终路线用带窗口的 Landau 判据（[[windowed-landau-criterion]]、[[weil-positivity-criterion]]） |
| 7 | 含 GGP 周期的行列式，交错的权 | 代码地图导读：部分；\(\zeta\) 导读：代码把链末的周期配对认作 Bessel 周期 | 认作 Bessel 周期只在记录一侧成立；把可除性一侧的核认作 Weil 表示的 theta 核是假设 (W)（[[bessel-periods]]、[[bessel-identity]]） |
| 12 | seesaw：迭代提升的周期是与 Hecke 特征无关的 Bessel 周期 | 代码地图导读：部分；\(\zeta\) 导读：用于对特征作扭的自由 | 沿链的 seesaw 恒等式在最终定理的依赖闭包中，经由记录一侧的行进入，并以关系搬运的形式进入另一条联合条件（[[seesaw-along-chain]]） |
| 14 | 每次提升的“代价”，先验停在 \(\tfrac23\) | 代码地图导读：按角色；\(\zeta\) 导读：\(x/m+m^2\) 给出 \(\tfrac23\) | 在已读部分中没有找到 \(\tfrac23\) 的记账；每次提升在大小一侧的代价是 \(x^{2\varepsilon}\)，因此是 \(\tfrac12\)（[[iterated-lifts-multiplicity-idea]]、[[period-map-height]]） |
| 16 | 相对迹公式；投影 Poincaré 级数；整结构各列的近正交 | 代码地图导读：部分；\(\zeta\) 导读：§I.7 的秩 | 以 Theorem S 的形式出现：投影 Poincaré 级数的 Gram 算子沿双陪集展开，可读作 Jacquet 型的相对迹公式；“经六重覆盖的另一个半平面论证”没有找到（[[near-orthogonality-theorem-s]]、[[pretrace-formula]]） |
| 17 | 不能用扭消去的上同调类，Vandiver 猜想的显著弱化 | 代码地图导读：有；\(\zeta\) 导读：Galois 上同调的界是 \(\sqrt b\) | 群是 \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\)，界是 \(\sqrt{\exp(x^\varepsilon)}\)，\(t=\lfloor x^{401}\rfloor\)；它与 Vandiver 猜想就目前所知互不蕴含（[[vandiver-weakening-idea]]、[[sha-window-bound-v]]） |
| 19 | 用 Behrend 构造选取 Iwasawa 塔 | 代码地图导读：有；\(\zeta\) 导读：经 Mathlib 已有的构造选厚集，归档自带的 Behrend 定义是早期表述 | 宿主中的厚集用 Mathlib 的球面构造选出；归档自带的 Behrend 目录按依赖数据没有被用到；它在导入闭包中，但闭包包含全部模块，这不说明什么（[[behrend-construction]]） |
| 20 | GRH | 代码地图导读：有；\(\zeta\) 导读：只做 \(\zeta\) | 范围是 Dirichlet L 函数的 GRH，不含 Dedekind \(\zeta\) 与其他 \(L\) 函数（[[claimed-theorem]]） |

公告没有列出、却是证明中的步骤的有三处：辅助素数对 \((q,d)\) 的选取，连同控制它们的特征和、零点密度与均方估计（[[existence-of-good-pairs]]）；两个尺度与 \(b\) 的大小；以及区间上的 Landau 引理（[[windowed-landau-criterion]]）。

## 证据与范围

最后一列来自证明路线各页，那些页面按代码写，并在“出处”中给出所依据的声明。本书自己核对过的是：第 2 条的数值（计算）；第 5 条的公式、第 14 条的代价指数、第 12 与 19 条的依赖关系、第 17 条的扭与界（读代码；依赖关系是按名字追踪调用者得到的文本追踪，导入闭包包含全部模块，不提供证据）{{status:code-review}}。“没有找到”都是在已读部分中没有找到，不是对整个归档的否定。公告第 4 页的脚注说，AI 擅长而作者不熟悉的部分，作者是在转述总结，应以 Lean 为准；因此一条描述与代码不符，首先说明描述不准，而不是代码缺了什么。

## 在本问题中的作用

这张表把公告中的想法与路线中实际起作用的数学分开：起作用的是平滑和、提升链与链长、两侧的记账、seesaw 与近正交、\(\text{Ш}\) 的窗口界与宿主；Stepanov 行列式、正性与 \(\tfrac23\) 的记账在已读部分中没有找到，是发现过程中的早期形式。读者从公告出发时，可以从这里找到每一条在本书中的位置。

## 出处

- 公告（alpoge-remark）第 1–4 页，第 3–4 页的 20 条时间线与第 4 页的脚注。
- 代码地图导读的逐条读法：paper-jaswal-zenodo §7 的时间线对照表（转录在 [[announcement-claim]]）。
- \(\zeta\) 情形导读的逐条读法：paper-rubinstein-zeta §I.9（第 2 条的指数、第 3 条无痕迹、第 19 条的 Behrend 构造、公告未列的步骤）。
- 第 19 条的依赖数据：data-noh-backbone；第 12 条的依赖追踪见 [[accounts-discrepancies]] 第 5a.3 条。
- 本书的读法：各行链接的页面及其出处；第 2 条的数值见计算一栏的 formal-group-valuation 与 inert-credit。
