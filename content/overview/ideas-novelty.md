这条证明把许多已知的工具组合在一起。本页把它们分成三类：经典的部分，已知技术用在新场合，看起来新的。这一三分是本书对代码文件头的读法。代码自己只分两类：它认作文献中已知的结果放在一个背景库里，每条都以够用的形式重新证明，文件头给出出处；论证的各步放在另一处，文件头只列“相关工作”，不给出处。代码的结果索引称这只是工作性的分类，主线文本与首读的提纲大体沿用它。本页把文件头说“较简单的情形已知”的步骤在表中注明，其余的步骤归入“看起来新的”。这些都不是对正确性的判断：论证至今没有经同行审阅的书面证明（[[no-human-proof]]）。

## 经典的部分

约化一侧：显式公式与 Landau 关于符号固定的 Dirichlet 积分的引理（[[landau-nonnegative-coefficients]]）；二次扭的零点密度，这里用 Pólya–Vinogradov 与实特征和的均方给出一个弱的形式（[[quadratic-twist-families]]）；带经典误差项的算术级数素数定理（[[pnt-arithmetic-progressions]]）；Hadamard 不等式（[[hadamard-inequality]]）；Behrend 型的集合（[[behrend-construction]]）{{status:classical}}。

背景库中的结构：复乘的主定理（不含互反律）、Kronecker 极限公式与 Chowla–Selberg 公式（只用 \(\tfrac{L'}L(1,\chi)\) 表示，不用 \(\Gamma\) 值）、CM 曲线形式群的整性；定酉群上的代数模形式与 Hecke 算子；Weil 表示、theta 对应与 seesaw；Siegel–Weil 公式与 Rallis 内积公式；酉群的简单迹公式；类域论与 Galois 上同调；附于自守形式的 Galois 表示；\(p\) 进 Hodge 理论 {{status:classical}}。

背景库约有 495 个文件、17.7 万行，许多结果只证到够用的较弱形式。例如：附于定酉群上本征形式的 Galois 表示，只要求 Hecke 多项式在大多数 Frobenius 处 \(\ell\) 进地接近特征多项式，不构造 Weil–Deligne 表示；迹公式的比较用可积的幂等核代替伪系数，没有截断，也没有内窥；分圆域上奇类的界只是一个显式整数给出的长度上界，不证明主猜想。这些形式在专家一栏各方向页逐条写明。

## 已知技术用在新场合

单侧判据属于 Landau 的传统，通常的形式要假设没有实零点；这里在取定零点之后再选 \(d\)，用二次扭的零点密度去掉了这个假设（[[one-sided-criterion]]，[[choice-of-d]]）。以大小对可除性界定一个行列式，在斜率方法与插值行列式中已为人知（[[bost-slope-inequality]]）；它给出 Gram 行列式的两边（[[gram-determinant-squeeze]]）。惰性素数处导数的可除性，在虚二次域上一个与两个变量的情形已有先例。用 Poincaré 级数张成自守形式的空间、seesaw 对偶、Rallis 内积公式、Ribet 的方法、把 Selmer 群扭小，都是已知的技术；代码文件头为它们列出相关工作 {{status:statement}}。

## 看起来新的

主线的各步在文献中没有出处，代码只列相关工作。最显眼的几处：

1. 整数上的 Stepanov 型论证：重数由 \(m\asymp\sqrt x\) 次 theta 提升构成的链提供，余项对每一次提升进入上界一次，指数 \(\tfrac12\) 来自 \(1/m\)（[[main-inequality]]，[[one-sided-bound]]）。
2. 计数：CM 曲线的 theta 函数之积沿子式之积求导，在每个不分裂的素数（即惰性的素数与 \(d\)）处的可除指数，对素数以 \(\log p\) 为权求和，恰好是素数余项中的加权素数和；并且这个可除性在所有素数处同时可以达到，只差一个公共因子（[[derivative-count]]，[[bound-attained]]）。文件头说，一个与两个变量的情形已知；新的是很多变量。
3. 沿整条链的 seesaw 恒等式：Poincaré 映射把源形式送到目标形式，这个目标形式的提升链，等于该源形式的一个复合提升乘以与扭无关的非零常数（[[seesaw-identity]]）。文件头说，一次 theta 提升下 Bessel 与 Fourier–Jacobi 周期的传递已知；新的是沿整条链。
4. 每个素数一个扭：高度的乘积公式中，阿基米德的大小用未扭的链读，每个素数处的赋值用为它选取的扭链读（[[twist-for-each-prime]]，[[product-formula]]）。代码把这一乘积公式归为论证的一步，文件头只列相关工作。一次提升的代价由 Rallis 公式与 theta 提升之间的同余界定；文件头说，对单个本征形式这样的界已知（[[cost-of-one-lift]]）。
5. 对每个素数 \(\ell\)，存在其前 \(m\) 次幂都只有很少同余的反分圆扭，且所需的 Selmer 群界对 \(\ell\) 求和后仍在预算之内（[[fit-twists-exist]]，[[twisting-theorem]]）。

除第 1 条的推导、第 3 条的证明框架与第 4 条的乘积公式部分外，这些陈述本书都只读了陈述 {{status:statement}}；哪些步骤至今没有任何文本给出可读的证明，见[待读清单与给专家的问题](#/expert-questions)。

## 一览

| 成分 | 归类 | 书中位置 |
|---|---|---|
| 末端推导（函数方程） | 经典 | [第 15 章](#/book/s-endgame) |
| 单侧判据与 \(d\) 的选取 | 已知技术用在新场合 | [第 16–17 章](#/book/r-criterion) |
| Gram 行列式的两边 | 已知技术用在新场合 | [第 12 章](#/book/g-size) |
| 每个素数一个扭（高度的乘积公式） | 新（代码归为论证的一步） | [第 21 章](#/book/l-twisted) |
| 主不等式与指数 \(\tfrac12\) | 新 | [第 24–25 章](#/book/l-main) |
| theta 函数导数的计数与可达 | 新（一与两个变量的情形已知） | [第 28–32 章](#/book/part-derivatives) |
| 提升链、seesaw 恒等式与定理 A | 新（一次提升下周期的传递已知） | [第 33–41 章](#/book/part-upper) |
| 二阶矩与定理 B | 已知技术用在新场合 | [第 42–50 章](#/book/part-spanning) |
| 一次提升的代价与定理 C | 新（对单个本征形式已知） | [第 51–58 章](#/book/part-determinant) |
| 同余、Selmer 群与扭 | 已知技术用在新场合 | [第 59–68 章](#/book/part-congruences) |
| 背景库 | 经典，常为较弱形式 | [第 69–80 章](#/book/part-library) |

## 社区的反应

这份形式化通过了他人的机器检查，经过见[这份形式化与社区的核验](#/book/g-claim)一章。Lean 与 Mathlib 社区的联合声明表示对形式化的信心；社区的一位成员说明，这份声明是关于形式化的，不是关于数学整体的。一位数学家在博客中把它称为只有 Lean 的巨大证明，消化需要时间。至今没有配套的论文。

2026 年 11 月 24 日，数位解析数论与自守形式专家在博客客座文中发起了公开协作的 GRH Polymath 项目，并开设免注册可浏览的公开 Zulip 平台，以审计论证、简化证明并提取人类可读文本为目标。在该平台的讨论中，参与者实际较多对照使用的是首读的提纲与习题讲义，并按定理 A、B、C 讨论拆分阅读与文献核对；这类社区采用提供的是阅读与协作线索，不构成对任何一份自然语言文本的同行审阅。

现有的几份文本对照见附录 C（[[comparison-texts]]）。其中一份详细讲解改了参数，声称更强的误差界，即余项至多 \(y^{-1/2}\exp\bigl(C\sqrt{\log y\log\log y}\bigr)\)；它所依据的几个深层输入的大小比代码证明的更强，代码不支持这个更强的界。

## 出处

- 代码的分类：repo-grh-lean 的 `INDEX.md`（“Steps of the argument”与“Known results”两表；开头说“This sorting is a working classification”）与 `GUIDE.md` §1、§4，以及各文件头的“Relation to the literature”（提交 `72fead10`）。本页的三分是本书的读法。表中注明的较简单情形：`New/Derivatives/Divisibility/Count.lean`（一与两个变量），`New/UpperBound/Seesaw/SeesawIdentity.lean`（一次提升下周期的传递），`New/OneLift/LiftVolumeHeight.lean`（单个本征形式）；高度的乘积公式：`New/Reduction/Lattices/Heights.lean`，在“Steps of the argument”表中；较弱形式的三个例子见 `Lib/GaloisRep/Main/OddRank.lean`、`Lib/Adelic/TraceFormula/TraceComparison.lean`、`Lib/Cyclotomic/OddSha.lean` 的文件头。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§1.3–1.4（Stepanov 的后裔、所用的正性、背景库的规模）与附录 B（背景结果的所用形式）。
- 相关工作：M. Suzuki，*On variants of Chebyshev's conjecture*，arXiv 2411.07436（2024）；J.-B. Bost 2001；M. Laurent 1994；N. Katz 1981；S. Kudla 1984；S. Rallis 1984、1987；K. Ribet 1976；B. Mazur 与 K. Rubin 2010、2018；各步的完整清单见 `INDEX.md`。
- 联合声明：[blog-lean-joint-statement](#/paper/blog-lean-joint-statement)；个人意见：D. Loeffler，[zm-loeffler-statement-scope](#/paper/zm-loeffler-statement-scope)；博客：T. Tao，[blog-tao](#/paper/blog-tao)。
- GRH Polymath：A. Sahay、W. Sawin 与 L. Silberman，[blog-tao-polymath](#/paper/blog-tao-polymath)（2026-11-24）；公开讨论平台 [zulip-rh-polymath](#/paper/zulip-rh-polymath)；社区导读与汇总另见 [paper-nelson-overview](#/paper/paper-nelson-overview)、[paper-gargava-summary](#/paper/paper-gargava-summary) 与 [web-mathandcobb-rh](#/paper/web-mathandcobb-rh)。
- 详细讲解：Y. Li，[paper-li-exposition](#/paper/paper-li-exposition)，Prop 7.5 与定理 7.4；它与代码的分歧见附录 C 的 [[comparison-texts]]。
