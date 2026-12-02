这一页公开列出两样东西：现有的各份文本都没有给出可读证明的陈述，以及我们想请专家回答的问题。为说明清单怎样定出，前几节按证明的各块写明：习题讲义照录而不证的陈述，主线文本在哪里给出证明。记号见[导言](#/expert-intro)。讨论请写在相应章的评论串里。

## 怎样定这份清单

清单由三份材料直接对照得出。

- **习题讲义。** 它的总览有一节列出照代码陈述、不加证明的输入。
- **主线文本。** 它说自己完整地证明了代码中论证的部分；背景库的结果，它只在附录中写明所用的形式与出处，不重述证明。
- **代码。** 背景结果放在背景库中，文件头给出文献出处，并说明所证明的形式。

逐条对照的结果如下。习题讲义照录的论证步骤，主线文本在第二到第六部分与附录 A 中都写出了证明，但其中两处证明有几步只是断言：seesaw 恒等式的证明，以及提升三角与链的体积分解中 theta 特有的输入。首读的提纲对定理 A、B、C 只有提纲；详细讲解用另一组参数推导，它的证明不能照搬到这个版本。所以这几步没有一份文本给出可读的证明，列为下面的第 3、4 条。主线文本另有几处只用一两句话写出或少写一步，都能由文本中已经证明的结果补出，不列入（[[mainline-text]]）。主线文本的证明引用的背景结果，代码的文件头都给出了文献出处。下面五节列出这些陈述与主线文本中的位置；除第 3、4 条所说的几步外，它们都不在清单上。本书相应的页面目前只读了这些陈述 {{status:statement}}；主线文本的证明，本书精读了其中六个，其余还没有对照代码读过。

清单只留三类：

- 背景库中的结果，文件头说它的形式与所引文献的定理不同，文献不能直接给出它；
- 论证中主线文本只断言、别的文本也没有证明的步骤；
- 代码里没有算出的常数。

下列陈述不列入：以标准形式使用的经典结果；比文献结果更弱的形式；代码文件头直接称为已知的结果；书中有完整证明的陈述（第 11–25 章，以及[[cm-mean-period]]中周期 \(\Omega\) 的常数）。若某一条其实在某份文本中有完整证明，或这里归为“主线文本有证明”的某一步其实缺了论证，请在该章的评论串中指出。

编号的共 4 条：2 条是背景结果中的缺口，2 条是主线文本只断言的步骤；另有代码中没有算出的常数 2 处。

## 导数

习题讲义照录而不证的是：CM theta 函数的四个事实与它在不分裂的素数处的单曲线展开（Frobenius 同余，一条曲线上的指数）；标准数据的 theta 积分解，以及在整除分圆导子的素数处 jet 的整性；带电荷的计数，以及一般步骤中的三个事实；可除性可以达到，连同其中“六份”与“十二份”拷贝的界。主线文本第二部分逐条写出了证明；计数定理的证明中模 \(p\) 的那一步只用两行写出，它由前面已经证明的两条命题（标准形的规则与新方向）推出，所以不列入。所用的背景结果是 CM 曲线的经典事实。见[[frobenius-congruence-theta]]、[[exponent-on-one-curve]]、[[derivative-count]]、[[standard-data]]、[[bound-attained]]与[第 29–32 章](#/book/part-derivatives)。

## 定理 A

习题讲义照录而不证的是：seesaw 恒等式的各步；链数据展开为弱链数据，以及沿链的整性与指数的可加性；从导数到一次提升；初等因子定理，连同其中的加权零点定理、一般的根引理、亏量有界的形式的计数与平均；例外素数与层素数处的步骤；大小背后受限链的估计；Weyl 配对的整性，以及下链与选定位处平移的交换。

主线文本第三部分写出了这些证明；seesaw 恒等式的证明是研究水准的概要，其中三步只是断言，列为下面的第 3 条。它们引用的背景结果有：一次 theta 提升下 Bessel 与 Fourier–Jacobi 周期的展开，整的分歧映射 \(\mathrm{GL}(n+1)\to\mathrm{GL}(n)\) 及其范数界，定酉群上代数模形式的不变配对（Weyl 配对的整性由它得到，主线文本只是断言了这一点）；代码的文件头都给出了出处。见[[seesaw-identity]]、[[composite-lift]]、[[local-divisibility]]、[[elementary-divisor-theorem]]、[[archimedean-size]]与[第 36–41 章](#/book/part-upper)。

## 定理 B

习题讲义照录而不证的是：间隙条件下形式空间的有限维性；块恒等式，实位处 Bessel 周期的下界及其相位与锥估计，Bessel 平均的绝对收敛、衰减控制与按长度截断；单位元附近的量与主量之间的两个不等式；哪些项保留下来，截断块的大小、同余节省与对的计数、截断的尾部；开胞腔上的主项，以及 Bessel 子群的性质；重数相等背后的迹公式的比较。

除迹公式的比较外，主线文本第四部分与附录 A 写出了这些证明。少数平移张成的计数没有写出所用的 \(\dim V\le\tfrac52\dim W\)，它由一个平移铺开的结论取 \(F=0\) 得到；定理 B 的证明中 \(\varepsilon\) 应取 \((8b^2)^{-1}\)，结论不变。这两处都不列入。它们引用的背景结果有：尖点形式的快速衰减与有限维性，Siegel 公式，有限一般线性群的特征；代码的文件头都给出了出处。迹公式的比较是下面的第 1 条。见[[automorphic-forms-adelic]]、[[unfolding-second-moment]]、[[second-moment]]、[[remaining-terms-bound]]、[[energy-estimate]]、[[equal-multiplicities]]与[第 42–50 章](#/book/part-spanning)。

## 定理 C

习题讲义照录而不证的是：

- 一次提升与链：沿转动的周期传递与带短提升的张成形式；一次提升的 Gram 恒等式的输入；交换恒等式（习题讲义只算出其中的数）；提升三角形的三条陈述。
- 比较算子与伪提升：提升的 Hecke 关系与投影估计；周期恒等式、粘合映射的界、乘积张成；伪提升没有周期；特征的提升的范数；检验形式的配对。
- 同余：定酉群上本征形式的 Galois 表示及其局部性质；\(\ell\) 之上一个位处的损失；清除算子的特征值，一阶引理，辅助位处的素数三角与一阶算子；主被加项的存在；正则性中关于分母的条款。

主线文本第五与第六部分写出了这些步骤的证明；其中提升三角与链的体积分解有四个 theta 特有的输入只是断言，列为下面的第 4 条。分母的界没有发现缺少的步骤，只是所用的概念离开代码难以读懂，不列入。它们引用的背景结果有：Rallis 内积公式（加倍法，在 Weil 的范围内与对锐数据），theta 提升的塔性质，Siegel–Weil 公式，弱形式的强逼近，附随的 Galois 表示，Bloch–Kato 的秩公式与 Kisin 格，代替 Greenberg–Wiles 公式的余圈上界；代码的文件头都给出了出处。特征的提升的范数，代码的文件头直接说是已知的。附随的 Galois 表示只证明到比文献更弱的形式：Hecke 多项式只需在大多数 Frobenius 处 \(\ell\) 进地接近特征多项式，不构造 Weil–Deligne 表示；文献给出更强的结论，所以它不列入。正则性中关于分母的条款用到奇类的界，那是下面的第 2 条。见[[single-lift]]、[[exchange-identity]]、[[triangle-of-lifts]]、[[comparison-operator]]、[[false-lifts]]、[[auxiliary-forms]]与[第 51–58 章](#/book/part-determinant)；[[galois-reps-definite-unitary]]、[[local-loss]]、[[denominator-bound]]、[[main-summands]]、[[regular-families]]与[第 59–65 章](#/book/part-congruences)。

## 扭化定理的输入

习题讲义照录而不证的是：余圈的有限表示，第一个素数处“系”的解除，系住的素数背后的辅助素数与局部界；Hecke 比值的一般测度（包括边值处的行列式周期）及其 Stickelberger 系统；格的存在，晶体余圈的秩公式与晶体关系的传递；从 Galois 特征回到驯顺特征。主线文本第六部分写出了这些证明；所引的背景结果（Chebotarev 定理，Bloch–Kato 的秩公式，Rallis 内积公式）代码都给出了出处。见[[twisting-theorem]]、[[descent]]、[[stickelberger-systems]]与[第 66–68 章](#/book/cg-crystalline)。

## 背景结果中的缺口

下面两条，代码在背景库中证明，文件头说明所证明的形式与所引文献的定理不同。主线文本在附录中写明这一形式、出处与代码的证明路线，但不给出证明。

1. **迹公式的比较。** 设两个酉群只在实位处不同。在好形式上，离开层的分裂位处的 Hecke 算子在两边有相同的迹，从而每个本征系统有相同的重数。代码用非常正则的离散序列的可积幂等核代替伪系数，要求 \(E\) 含 \(5040\) 次单位根且无穷位个数为偶数，没有截断，也没有内窥；它是文献中一个定理的变体（见出处）。它用于定理 B 中的重数相等（[[simple-trace-formula]]，[[equal-multiplicities]]，[第 44 章](#/book/b-multiplicities)）。
2. **奇类的界。** 一个显式整数 \(X\le2^{4(N+t+3)^{27}}h_E\) 对每个素数 \(\ell\)（包括 \(2\)）界定奇余圈模的长度。对大的 \(\ell\)，这样的界由 Mazur–Wiles 的主猜想推出；代码只证明有限层上这个显式的上界，不证明主猜想。它用于正则性中关于分母的条款，从而用于定理 C（[[odd-class-bound]]，[[regular-families]]，[第 58 章](#/book/c-theorem)）。

另作边界说明：代码的结果索引还把背景库中另外六组模块放在“论证步骤”表而非“已知结果”表里，尽管它们的文件头都给出了文献出处——分别是一次提升下周期的展开、尖点形式的有限维性、\(\mathrm{GL}(n+1)\to\mathrm{GL}(n)\) 整分歧映射、Rallis 内积公式的加倍法与锐数据、弱形式的强逼近，以及代替 Greenberg–Wiles 公式的余圈计数上界。本清单只把文件头明言形式与文献不同的上述两条列为缺口；若按索引分表从严审查，这六组模块也值得对照原始文献逐一核实。

## 主线文本只断言的步骤

下面两条，主线文本给出了证明的组织，其中几步只用一句话断言。首读的提纲对定理 A、C 只有提纲，习题讲义照录而不证，详细讲解换了参数，所以没有一份文本给出这几步的可读证明；代码证明了它们。

3. **seesaw 恒等式中的三步。** 堆叠映射是迷向的：文本只说两个乘积都只依赖于 \(V'\) 的分次与公共常数，因而相等；把单幂积分化为沿双曲平面的零项时，出现一个固定的常数 Jacobian；分裂特征 \(\upsilon\) 消去，理由只写了 \(V'\) 的串的长度与 \(V\)、\(V''\) 的秩之和都是偶数。它们用于定理 A（[[seesaw-identity]]，[第 38 章](#/book/u-seesaw)）。
4. **提升三角与链的体积分解中 theta 特有的输入。** 方格的两条对角线有相同个数的负号，文本只说比较 \(-1\) 的指数的奇偶即得；第一次提升的指标计数，它使 Rallis 公式适用；下降的伴随中的 Gauss 和常数；把一次提升的体积从 \(W_j\) 移到目标上，要用重数相等，并把 Rallis 级数等同于两边空间上的球 Hecke 算子，文本只引用而不解释。它们用于链的范数与一次提升的代价，从而用于定理 C（[[triangle-of-lifts]]，[[chain-norm-factorisation]]，[第 54 章](#/book/c-chainnorm)）。

## 代码中没有算出的常数

- 一个方格上“先升后降”与“先降后升”只相差因子 \(\kappa/c\)；\(\kappa\) 不依赖于特征、模与形式，没有算出，也没有在那里证明非零（[[one-square]]）。
- seesaw 恒等式不说复合提升非零；交换恒等式中 \(V\) 的实向量只证明存在，并在模与特征之前取定（[[seesaw-identity]]，[[exchange-identity]]）。

## 给专家的问题

1. **复乘。** 带电荷的计数（[第 30 章](#/book/d-count)）能否由 \(p\) 进 theta 函数与 \(p\) 进 sigma 函数的已知结果、或单变量可除性结果在多变量下的推广直接得到？可除性可以达到（[第 32 章](#/book/d-sharp)）中的公共因子 \(t\) 能否取得更小？
2. **theta 对应。** 沿整条链的 seesaw 恒等式，是否是已知的迭代 seesaw 或幂零轨道周期的 theta 提升的一个情形，第 3 条中的三步能否由此直接得到？方格中的常数 \(\kappa\) 能否由 Rallis 内积公式或正则化 Siegel–Weil 公式的第二项恒等式算出并证明非零？
3. **自守形式。** 重数相等能否直接引用关于 CM 基变换与离散序列的已知结果，从而去掉第 1 条？对 \(5040\) 次单位根与偶数个无穷位的要求是否必要？
4. **Galois 表示。** 若改用带完整局部–整体相容性的 Galois 表示，第六部分能否简化？扭化定理（一族反分圆扭的前 \(m\) 次幂同时有小的 Selmer 群，对 \(\ell\) 一致）在已有的扭化 Selmer 群的框架里是否已知？第 2 条能否由主猜想对所有 \(\ell\) 得到？
5. **解析数论。** \(m\asymp\sqrt x\) 只是这一证明的要求。别的构造能否用更长的链？若能，同样的约化给出什么？
6. **误差的大小。** 详细讲解声称补全形式的范数是 \(\exp(b\,x^{203})\)，代码只证明了 \(\exp(x^{202}b^2)\)，它更强的界依赖于此。哪一个是对的？定理 A、C 的误差 \(fa\log^4b\) 能否改进到使余项只差对数的幂？
7. **整体。** 证明的哪些部分只依赖于 \(\chi_d\) 与 CM 域 \(E\) 的算术，哪些用到了 Dirichlet 特征的特殊性？同样的方法对哪些 \(L\) 函数可能有效，会在哪一步失败？

## 出处

- 照录而未证的清单：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)）及其站内托管的 9 页总览（[paper-nelson-overview](#/paper/paper-nelson-overview)），§7（四处核心难点与六条提升恒等式总表）与 §8“What is taken on trust”（第一、第六到第九部分）。
- 公开社区讨论：GRH Polymath 发起公告（[blog-tao-polymath](#/paper/blog-tao-polymath)）与公开讨论平台（[zulip-rh-polymath](#/paper/zulip-rh-polymath)）。
- 主线文本：Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)）。§1.4 说本文完整证明代码中论证的部分，背景结果只在附录 B 中写明所用的形式与出处。各块的证明：导数，§§11–14（Frobenius 同余与一条曲线上的指数是定理 11.4 与 11.8，计数是定理 12.12，可达是定理 14.11，六份与十二份拷贝是命题 14.3 与定理 14.9）；定理 A，§§15–21（seesaw 恒等式是定理 18.15，初等因子在 §21）；定理 B，§§22–29 与附录 A；定理 C，§§30–36（伪提升没有周期是定理 35.7）与 §§37–45（主被加项的存在是定理 37.7）。所引的背景结果在附录 B：一次提升下周期的展开（命题 B.27），整的分歧映射（定理 B.23），尖点形式（定理 B.26），Siegel 公式（定理 B.31），Rallis 内积公式（定理 B.34），附随的 Galois 表示（定理 B.36）。各条的节与页码另见五个方向页的出处。
- 代码的分类：repo-grh-lean 提交 `72fead10` 的 `INDEX.md`（`Lib` 放文献中已知的结果，`New` 放论证的步骤；它自称这是工作性的分类）与各文件头的“Relation to the literature”。上面提到的背景结果的文件头：`Lib/Weil/Periods/Unfolding.lean`，`Lib/GLn/Branching/IntegralMap.lean`，`Lib/Adelic/AutomorphicForms/Cuspidality.lean`，`Lib/SiegelWeil/RallisInner/Doubling.lean`，`Lib/SiegelWeil/RallisInner/SharpData.lean`，`Lib/SiegelWeil/Formula/StrongApproximation.lean`，`Lib/ClassField/GreenbergWiles/CocycleCounts.lean`，`Lib/GaloisRep/Main/OddRank.lean`（较弱的形式；出处 Chenevier–Harris 2013，定理 3.2.3）；特征的提升：`New/OneLift/HeckeValues/CharacterLift.lean`（“Known”）。
- 首读的提纲：Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)）。
- 详细讲解：Y. Li，[paper-li-exposition](#/paper/paper-li-exposition)，Prop 7.3 与附录 A.9（补全形式的范数 \(\exp(b\,x^{203})\)）；代码的对应：`New/Determinant/AuxiliaryForms/SpanningForms.lean`（\(\exp(x^{202}b^2)\)，提交 `72fead10`）。
- 第 1 条：`Lib/Adelic/TraceFormula/TraceComparison.lean` 的文件头；文献：J.-P. Labesse，*Changement de base CM et séries discrètes*（2011），定理 5.4、5.5；Liu 附录 B 的定理 B.29（第 472 页）。第 2 条：`Lib/Cyclotomic/OddSha.lean` 的文件头；文献：B. Mazur 与 A. Wiles（1984），C. Greither（1992）；Liu 附录 B 的定理 B.39（第 482 页）。
- 第 3 条：Liu，§18，定理 18.15（第 122 页）及其证明；第 4 条：Liu，§32.3 的引理 32.7 (a)、32.8 (a)、32.9 (a)（第 291 页起）与 §32.5 的引理 32.11 (b)（第 296 页起）。不列入的几处：定理 12.12 的第二步（由命题 12.2 与 12.9 推出），定理 22.3 的计数（由定理 22.2 取 \(F=0\)），定理 B 的证明中 \(\varepsilon\) 的取法，§40 中共轭的论断（迹形式非退化推出半单，再用 Brauer–Nesbitt）。依据：本书 2026-11-30 对文本与代码的对照记录（未公开），结论写在[[mainline-text]]。
- 常数：repo-grh-lean 提交 `72fead10` 的 `GUIDE.md` §2（术语表中的 seesaw、exchange、square 三条）。
- 问题 2 中的文献：B. Wang，*Global theta lifting and periods associated to nilpotent orbits*（2025）；W. T. Gan、Y. Qiu 与 S. Takeda，*The regularized Siegel–Weil formula (second term identity) and the Rallis inner product formula*（2014）；问题 3：J.-P. Labesse，*Changement de base CM et séries discrètes*（2011）；问题 4：G. Chenevier 与 M. Harris（2013）；B. Mazur 与 K. Rubin（2010，2018）。
