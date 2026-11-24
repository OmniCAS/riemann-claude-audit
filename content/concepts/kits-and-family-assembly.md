## 内容

族上的窗口不等式要的是一个**族**：在一个窗口集的每个尺度上有数据，常数不随尺度变化，并且同一尺度的成员覆盖框架群的全部平移（[[families-of-lattice-data]]）。这一页讲这样的族怎样从单个的“点”组装出来：先说什么是点，再说点在每个水平上存在，然后在每个尺度上把点收集成套件，最后把套件拼成族并完成类的选择。记号见 [[families-of-lattice-data]]、[[closed-conditions]] 与 [[rank-scale-relation]]。

### 点

设 \(s\) 是一个尺度。\(s\) 上的一个**点**（point）是一组数学数据，由它可以写出一个格数据（[[tied-chain-condition]] 中的记录）：

- 一个基：CM 宿主域、系数域 \(\mathbb L\) 与秩，以及基的框架，即各无穷位处的 Hermite 度量；
- 链的各层上的列与行：定号酉群上自守形式的有限维空间、其中的格与它们之间的提升；
- 一个除法数据，把可除性一侧的周期与记录一侧的列配对连起来；
- 扭数据：每个扭位一个 Hecke 特征；
- 一个账本，记下尺度、顶权重与记账所需的全部数。

这些数据满足一串相容条件：账本的尺度是 \(s\)，顶权重是给定的 \((a,b)\)，各个数落在规定的范围里，所用的选择是规范的，并且在扭位处满足规定的条件。对点上的一个性质 \(Q\)，**由 \(Q\) 定义的族类**由这样的族组成：它在每个尺度上的每个成员都是满足 \(Q\) 的点。

### 生成条件

点的存在由四条生成条件推出。设 \(K_P\) 是基与框架上的一个性质。

- (Bas) 基条件：在足够大的语境中，有预备的基与框架，使得对任意给定的两组有限多个代数数，都有一个满足 \(K_P\) 的基，它的系数域包含这些代数数；并且 \(K_P\) 在扩大基时保持。
- (FG) 第一生成：对不扭的数据（扭数据平凡，被迫的素数都计入），存在其余的全部数据（列、行、除法数据等），使整组数据满足性质 \(Q\)。
- (EX) 可导出性：每组不扭的、满足 \(Q\) 的数据都给出一个满足导出条件的格数据。
- (SG) 第二生成：从一组可导出的不扭数据出发，可以扩大基（避开给定的素数、包含给定的代数数）并重新取扭数据，得到一组满足 \(Q\)、在全部扭位处满足条件、并满足第二个性质 \(Q'\) 的数据。

### 水平上点的存在 (EP)

陈述（(EP)）。在每个好的尺度与每组选择（预备数据、顶权重 \(a,b\)、词的单射编码 \(c\)）之下，有正整数 \(d_u\) 与 \(D_*\)，满足
\[
c_s\,m\,L\le\log\Bigl(\bigl(D_*/d_u\bigr)^{1/(fk)}\,\Gamma_P^{-2/(fk)}\Bigr),
\]
并且对每个取这些值的水平选择，都有一个在这个水平上的格数据及其账本，它们通过记录与账本的检验、在扭位处满足条件，并且由它读出的每个满足尺度、权重与取值条件的点都满足对象性质。

由 (EP) 与水平素数的存在，得到**对象的存在**：在每个大尺度上，对每个宿主 \(H\)（连同由它决定的小素数 \(q_0\)：模一个由宿主给定的整数余 \(1\)、并且不整除一个由宿主给定的范数的最小素数）、窗口中的每组权重 \((a,b)\)、\(\lceil C_0\Gamma_P^2x^{C_H}\rceil\) 个词的每个单射编码 \(c\)，以及框架群的每个平移 \(u_0<n\)，都有一个点，它来自 \((H,a,b,c,u_0)\)，并满足性质 \(Q\)。这里 \(\Gamma_P=\exp(C_\Gamma m^5fL)\)，\(C_H\) 是闭条件中的参数（[[closed-conditions]]），代码中 \(C_0=3\)；所以词数满足 \(|W|\ge C_0\Gamma_P^2x^{C_H}\)（[[words-and-codes]]）。

### 套件与族

一个尺度 \(s\) 上的**套件**（kit）是一族点 \(\{p_i\}_{i\in I}\)（\(I\) 非空），满足：它们的尺度都是 \(s\)；它们共享秩、顶集、厚集、辅助素数与宿主的整数参数，以及缺陷与节点的数据；它们的词集通过一个公共的指标集彼此对应，对应的词有相同的编码；对每个点与每个 \(u_0<n\)，有一个点的基点是 \(u_0\)。最后一条就是族的覆盖条件（[[families-of-lattice-data]] 的定义 1）。

定理（套件，形式陈述中的定理）。设宿主在指数 \(\lambda\) 的窗口上有供给，并且对象存在。则有 \(\varepsilon_0>0\)，对每个 \(0<\varepsilon\le\varepsilon_0\)（\(\varepsilon<\tfrac1{52}\)）可以依次选出常数，使得在一个指数 \(\lambda\) 的窗口集的每个大尺度上都有套件，其中每个点满足性质 \(Q\) 与选择条件。

定理（族的组装与设计，形式陈述中的定理）。设 Minkowski 可除性 (MD) 成立，并且有上面的套件。则由套件组装出的族类在设计意义下可选：对 \(0<\varepsilon\le\min(\varepsilon_0,\tfrac1{53})\) 与足够大的标准常数，有参数为 \(\varepsilon\) 的族，它的词数是 \(\lceil C_0\Gamma_P^2x^{C_H}\rceil\)（\(C_0=3\)，\(\Gamma_P=\exp(C_\Gamma m^5fL)\)，与对象的存在中相同），满足厚集的密度、坏顶、二次特征的界、编码、驯顺且互异的局部类型、\(D_\Gamma\) 的整除与 \(C_{YL}\le9\) 等设计选择的全部附带条件（[[closed-conditions]] 的定义 6）。

定理（类的选择，即“填满清单”）。设 CM 域上的 Siegel 质量比成立，体积联系推出余维 \(1\) 的体积比，(MD) 之下四条生成条件成立，链接束存在，并且行的条件成立。则有族类 \(\mathcal A\) 与选择 \(\sigma\)，使 (MD) 之下 \(\mathcal A\) 有设计，\(\mathcal A\) 中每个族满足它的七条义务与稳定性，\(\sigma\) 是一个选择，并满足给定的行条件。这给出主假设表中的数据、设计与义务三组分量（[[master-hypothesis-list]] 的 (M1)–(M3)）。

## 证明

三条定理的证明都是组装：只做常数的选择与条件的传递，数学内容在它们引用的陈述中。下面是它们的结构，均按形式陈述读到语句与调用 {{status:code-review}}。

套件。先取 \(\varepsilon_0\) 为宿主与对象两个阈值的较小者；对给定的 \(\varepsilon\) 依次取宿主的常数与对象的常数，再取标准常数 \(C\)、两个大参数 \(c_D,c_h\)、阈值 \(x_0\) 与窗口集。在窗口中的每个尺度 \(s\)：由宿主供给取宿主 \(H\) 与顶权重 \((a,b)\)；取词的一个单射编码 \(c\)（词数 \(\lceil C_0\Gamma_P^2x^{C_H}\rceil\)），并验证由宿主决定的小素数 \(q_0\) 小于 \(X'\)；对框架群的每个平移 \(i<n\)，由对象的存在取一个来自 \((H,a,b,c,i)\) 的点。这些点“相同”（共享的参数一致），因为它们来自同一组 \((H,a,b,c)\)；词由编码对应；覆盖条件由 \(i\) 取遍全部平移得到。

族。把窗口中各尺度上的套件作为指标集，组装成一个族核；族的常数在尺度之前已经选定，所以对整个族相同。设计的各项附带条件逐一从套件中点的选择条件读出，\(C_{YL}=9\) 由数值的固定得到。

类的选择。由行条件与生成条件得到满足所需性质的格数据，取由它定义的族类与相应的选择；义务由类的定义得到；设计由 (EP) 经对象的存在、套件与族的组装得到。

这三条之外，(EP) 本身（由自守表示实际构造各个阶段）与生成条件的证明属于记录构造的内部包，尚未读完（[[package-pc6-record-construction]]）。

## 例子

词的编码给出“足够大”的一个具体门槛。词由长度 \(k-2\) 的二进制串单射编码（[[words-and-codes]]），所以需要 \(|W|=\lceil3\Gamma_P^2x^{C_H}\rceil\le2^{k-2}\)。取秩–尺度关系的下端：\(m=x^{1/2-\varepsilon/16}\)，\(f=2n=2x^{2+8\varepsilon}\)，\(L=x^\varepsilon\)，\(k=x^{9/2+10\varepsilon}\)（[[rank-scale-relation]]）。则
\[
\log\Gamma_P=C_\Gamma m^5fL=2C_\Gamma\,x^{9/2+8.6875\varepsilon},
\]
条件 \((k-2)\log2\ge2\log\Gamma_P+\log3+C_H\log x\) 的主项是 \(x^{1.3125\varepsilon}\ge4C_\Gamma/\log2\approx5.77\,C_\Gamma\)。取 \(\varepsilon=\tfrac1{100}\)、\(C_\Gamma=1\)，需要 \(x\ge5.77^{1/0.013125}\approx10^{58}\)；在 \(x=10^{60}\) 处 \(x^{1.3125\varepsilon}=6.13\)，刚好够。秩–尺度关系中 \(k\) 的指数 \(\tfrac92+10\varepsilon\) 比 \(\log\Gamma_P\) 的指数多出 \(1.3125\varepsilon\)，这正是编码能够存在的原因。

覆盖条件的最小例子：框架群 \(\mathbb Z/4\mathbb Z\)，一个套件有四个点，基点分别是 \(0,1,2,3\)，它们共享宿主、顶权重与编码；在任一点上，平移 \(u_0\) 的平衡恒等式所要的成员就是基点为 \(u_0\) 的那个点（[[tied-chain-condition]] 中的映射 \(pt\)）。

## 在本问题中的作用

这是主假设表非空性的最后一步（[[master-hypothesis-list]]），也是[[supply-theorem|宿主供给]]与记录构造相遇的地方：宿主由 \(\text{Ш}\) 窗口界给出的供给决定窗口集，点由记录的构造给出，套件把二者放在每个尺度上，族把套件放在整个窗口集上。得到的族正是[[tied-chain-condition|联系链条件]]所说的族：覆盖条件提供映射 \(pt\colon A\to I_x\)，词数 \(|W|=\lceil C_0\Gamma_P^2x^{C_H}\rceil\) 进入框架定理中的 \(\log|W|\)（[[bookkeeping-lemma]] 的总误差第 5 项）。

## 出处

- paper-adriazola-route §4.7（记录的各阶段由对具名陈述的组装构造，十一条各用一个已发表的定理；记录非空），§9（存在性陈述：尺度与秩、节点、域与数据、输入）。
- paper-jaswal-zenodo §4.5（主假设表的元素与类的选择）。
- paper-rubinstein-zeta §III.3（顶集与厚集的构造）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ValidForConstructedPointClassesEventuallyWorking.lean`（`BPt`、`RecExP`、`ObjCP`、`KitCPW`、`Link`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/DisjointExceptional.lean`（`Pt`、`PtProp`、`classOf`、`Kit`、`Pt.Same`）；`Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/NotBaseCondFalse.lean`（`BaseCond`、`FirstG`、`ExportF`、`SecondG`、`HasCore`）；`Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsLayeredDataOfGoodScaleContexts.lean`（`recExP_of_recAtG`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/ExistsObjectsOfAdmissibleTwistDatum.lean`（`objCP_and_of_recExP`、`objCP_of_recExP`）；`Development/AutomorphicArithmetic/CharacterBoxes/KitS.lean`（`UpperTheory.Top.kitS`）；`Development/AutomorphicArithmetic/CharacterBoxes/DesignS.lean`（`UpperTheory.Top.designS`；词数写作 `⌈3 * GamL L ^ 2 * L.sc.x ^ C.P.CF⌉₊`，常数 `CF` 就是正文的 \(C_H\)，见 [[closed-conditions]]）；`Development/AutomorphicArithmetic/CharacterBoxes/ObjCTrue.lean`（`recS`）；`Development/AutomorphicArithmetic/CharacterBoxes/ClassSel.lean`（`UpperTheory.Top.classSel`）；`Development/AutomorphicArithmetic/CharacterBoxes/ExS.lean`（`UpperTheory.Top.ExS`）。
- 数值：门槛 \(5.77^{1/0.013125}\) 直接计算。
