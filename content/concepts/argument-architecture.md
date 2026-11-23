## 陈述

从最终陈述往下读，论证是五层归约。每一层把上一层要的东西归为一个更具体的陈述，最后落到算术输入上。下面的分层是本站的划分，依据主线论文 §1.2 的概述与其他重构；每层写出输入、输出、所在的部与状态。

```text
(S1)–(S4)  RH 与 Dirichlet GRH
   ↑ 第一层  末端：函数方程与 Euler 因子
(ZF∗)  每个 Dirichlet 特征在 Re s > 1/2 上无零点
   ↑ 第二层  带窗口的 Landau 判据
窗口不等式  G_Λ(x) ≤ x^{1/2+Cε}，x 在任意远的窗口 [Y, Y^{3/2}] 中
   ↑ 第三层  算术引擎：宿主域、平衡恒等式、特征平均、斜率不等式
格数据族  每个词 u 一组格 N_u、R 与周期配对 B_u，满足七个不等式
   ↑ 第四层  数据族的存在：约 √x 次 theta 提升的链
算术输入  Ш 窗口界 (V)、Galois 表示 (LG)、部分局部 Langlands (LLC⁻)、文献定理
   第五层
```

**第一层：末端.** 输入是[[deep-statement-every-character|深部陈述]] \((\mathrm{ZF}\ast)\)；输出是五个最终定理。只用 \(\zeta\) 与 Dirichlet L 函数的函数方程、Euler 因子在 \(\operatorname{Re}s>0\) 上不为零与 \(\Gamma\) 因子的性质。第一部，[[endgame-reduction|末端推导]] {{status:certified}}。

**第二层：带窗口的 Landau 判据.** 输入是[[window-inequality|窗口不等式]]：对本原特征 \(\psi\) 的[[cyclotomic-level|循环层级]]，加权函数 \(G_\Lambda=G+\sum w(\xi)\operatorname{Re}G_\xi\) 在一列任意远的窗口 \([Y,Y^{3/2}]\) 上不超过 \(x^{1/2+C\varepsilon}\)。输出是 \(\psi\) 的各次幂在 \(\operatorname{Re}s>\tfrac12+C\varepsilon\) 上无零点，令 \(\varepsilon\to0\) 得 (ZF)，再由 Euler 因子得 \((\mathrm{ZF}\ast)\)。这是零点唯一进入论证的地方。第一部，[[windowed-landau-criterion]] {{status:paper}}。

**第三层：算术引擎.** 输入是两样东西：一族格数据（每个“词” \(u\) 一组厄米格 \(N_u\)、一个公共的格 \(R\) 与周期配对 \(B_u\colon N_u\to R^\vee\)，它们的斜率、高度与局部项满足七个不等式 (A1)–(A7)），以及辅助素数 \((q,d)\) 处扭特征的平方根界。输出是窗口不等式。机制有四个：

- *宿主域*：一个交换的 CM 域，只在 2、\(\psi\) 的导子与两个辅助素数处分歧，它的 Galois 群把惰性素数上的条件变成 Dirichlet 特征的和（[[host]]）；
- *平衡恒等式*：有限交换群上的特征正交性，把格数据所计的“超出量”写成主项加 \(G_\psi\) 的组合（[[balance-identity]]、[[inert-prime-identity]]）；
- *特征平均*：对一个子群的平移取平均，从超出量得到 \(G_\Lambda\) 在一点处的界，权重 \(1/(3o+1)\) 由此而来（主线论文 Result 4）；
- *斜率不等式*：[[bost-slope-inequality|Bost 斜率不等式]]与[[frame-theorem|框架定理]]，把“可除性”与“大小”放进同一个不等式（[[seven-inequalities]]）。

第二、三、八、九部。簿记、惰性素数恒等式、从超出量到点上的界与辅助素数都在主线论文中证明 {{status:paper}}。

**第四层：数据族的存在.** 输入是第五层的算术陈述；输出是满足七个不等式的格数据，在窗口的每个尺度上都存在。构造用一条约 \(\sqrt x\) 次的 theta 提升链：在定号酉群之间逐次提升，每次提升在惰性素数处带来可除性、在阿基米德位处付出可控的大小（[[iterated-lifts-multiplicity-idea]]）。这里有惰性素数处的增益与损失（第四部）、周期映射的高度、CM 周期与尖点形式格的余体积（第五部）、沿链的 seesaw 恒等式与整结构（第七部），以及宿主域与辅助数据的存在 R5（第八部）。主线论文从 Lean 文本重构了这些机制，七个内部包未读完 {{status:unverified}}。

**第五层：算术输入.** Tate 扭的 Tate–Shafarevich 群在窗口上的一致界 (V)（“Vandiver 的弱化”）、CM 域上正则代数极化尖点表示的 Galois 表示与只在两种受限情形下要求的局部–整体相容 (LG)、一个部分的局部 Langlands 陈述 \((\mathrm{LLC}^{-})\)，以及开发自己证明的一大批以文献定理为名的陈述。第六、十部 {{status:unverified}}。

**四个承重点.** 主线论文与其他重构一致认为下面四处承担了论证的重量：

| 承重点 | 内容 | 层 | 部 |
|---|---|---|---|
| (A) [[load-bearing-a-twisted-bounds]] | 辅助素数对下扭特征的平方根界 | 第三层的输入 | 八 |
| (B) [[load-bearing-b-divisibility]] | 沿链的可除性不等式 (DIV) 与损失界 | 第四层 | 四 |
| (C) [[load-bearing-c-identification]] | 识别假设 (Id)：格数据所计的量等于惰性素数上的算术量 | 第三、四层之间 | 九 |
| (D) [[load-bearing-d-sha-plus]] | \(\text{Ш}\) 窗口界的正部（Vandiver 型） | 第五层 | 六 |

(A) 的推导在主线论文中证明 {{status:paper}}；(B)、(C)、(D) 只从 Lean 文本重构 {{status:unverified}}。

**层与层之间的接口.** 主线论文把几何核心进入解析框架的地方写成从归档转写的接口陈述，它们恰好落在层与层之间：

| 接口 | 内容 | 连接 |
|---|---|---|
| R6 | 窗口上的单侧不等式 | 第三层的输出 \(\to\) 第二层的输入 |
| R1、R2 | 链上格的斜率与增益；周期配对的整性与高度界 | 第四层的输出 \(\to\) 第三层的七个不等式 |
| R3 | 各量的大小，其中 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\) | 第四层的参数 \(\to\) 第三层的误差平衡 |
| R4 | \(\text{Ш}\) 窗口界与扭位处的局部项 | 第五层 \(\to\) 第四层 |
| R5 | 窗口每个尺度上宿主域与辅助数据的存在 | 第五层与经典解析输入 \(\to\) 第三、四层 |
| R7 | 由惰性素数之和得到 \(G\) 本身的界所需的另一项输入 | 第三层内部 |

R1–R7 是归档的定理，主线论文只写出陈述，证明是从 Lean 文本重构的 {{status:unverified}}。

**每层用到的经典数学.** 第一层：函数方程与 \(\Gamma\) 函数。第二层：Mellin 变换、Landau 关于定号 Dirichlet 积分的定理、Cauchy 估计。第三层：有限交换群上的特征正交性、格的斜率与 Harder–Narasimhan 理论、Bost 斜率不等式、算术级数中的素数、零点自由区与零密度估计。第四层：Weil 表示与 theta 对应、定号酉群上的自守形式与 Siegel 质量公式、复乘与形式群、Chowla–Selberg 公式、算术 Hilbert–Samuel 定理。第五层：Galois 上同调与 Poitou–Tate 对偶、Iwasawa 理论与 Euler 系、自守性提升、\(p\) 进 Hodge 理论。每一部开头的“需要的背景”各章补齐这些预备知识。

## 直观理解

整条论证是一个比较：**可除性不超过大小**（[[divisibility-versus-size]]）。一个非零的代数对象如果在许多素数处高度可除，它的阿基米德大小就不能太小；把“可除的程度”按素数加起来，就得到一个素数和的上界。第二层说，只要这个上界在稀疏的窗口上达到平方根的精度，就足以排除零点。第三层把比较写成格之间的斜率不等式，并且把素数和里的 \(\Lambda(n)\) 精确地对上 \(G\) 的核 \((x/n-1)_+\)。第四层要造出真正有这种可除性与大小的对象：整数上没有求导，无法让一个数在素数处消失到高阶，于是用 \(m\) 次 theta 提升的复合来模仿重数，链越长增益越多，代价也随链长增长，二者在 \(m\approx\sqrt x\) 处平衡，指数 \(\tfrac12\) 由此而来。第五层提供第四层所需的整性与分母的控制。

有限域上的类比是 [[stepanov-method|Stepanov 方法]]：辅助函数在所有有理点上消失到 \(M\) 阶，零点数不超过极点数，两项误差在 \(M=\sqrt q\) 处平衡。五层结构中，第二层对应“点数的上界推出 Riemann 假设”，第三层对应“零点数不超过极点数”，第四层对应辅助函数与它的重数。

**代码里的顺序不同.** 在归档中，深部陈述 `everyCharacter` 的证明项在最顶层就把三个算术输入 (LG)、\((\mathrm{LLC}^{-})\)、(V) 组合起来，再经过一长串中间陈述到达窗口判据（[[deep-statement-route]]、[[top-level-chain]]）{{status:code-review}}。五层是数学上的读法：按“谁为谁提供什么”排序，而不是按代码的调用顺序。

## 例子

**一个假想零点穿过五层.** 设 \(\zeta\) 在 \(\rho=0.6+10i\) 处有零点（这是假设，用来看各层做什么）。按显式公式，\(\rho\) 与 \(\bar\rho\) 给 \(G(x)\) 贡献
\[
2\operatorname{Re}\frac{x^\rho}{\rho(1-\rho)}=\frac{2x^{0.6}}{|\rho(1-\rho)|}\cos\bigl(10\log x-\alpha\bigr),\qquad |\rho(1-\rho)|=|0.6+10i|\,|0.4-10i|\approx100.26 .
\]
振幅约为 \(0.01995\,x^{0.6}\)。取 \(\varepsilon=0.01\)、\(C=1\)，窗口不等式要求 \(G(x)\le x^{0.51}\)；振幅超过 \(x^{0.51}\) 当且仅当 \(x^{0.09}>50.1\)，即 \(x>10^{18.9}\)。余弦在 \(\log x\) 上的周期是 \(2\pi/10\approx0.63\)，而窗口 \([Y,Y^{3/2}]\) 在对数尺度上的长度是 \(\tfrac12\log Y\)，\(Y>4\) 时就超过一个周期。所以在 \(10^{19}\) 以外的每个窗口里，这一项都会在某处把 \(G\) 推到 \(x^{0.51}\) 以上。第二层的判据把这一示意变成严格的论证（其余零点的贡献由 Taylor 系数的估计控制）；第三至五层要证明的正是相反的不等式。

**第二、三层之间交接的函数.** 取模 5 的一个 4 阶特征 \(\psi\)（\(\psi(2)=i\)）。它的循环层级由 \(\langle\psi\rangle=\{1,\psi,\psi^2,\psi^3\}\) 中各特征诱导的本原特征组成，没有特殊特征，权重都是 \(w=(3o+1)^{-1}=\tfrac1{13}\)（\(o=4\)）。于是第二层需要的函数是
\[
G_\Lambda=G+\tfrac1{13}\bigl(\operatorname{Re}G_\psi+G_{\psi^2}+\operatorname{Re}G_{\psi^3}\bigr),
\]
其中 \(\psi^2\) 是模 5 的二次特征，\(\psi^3=\bar\psi\)。它的 Dirichlet 系数是 \(\Lambda(n)\bigl(1+\tfrac1{13}\sum_{\xi\neq1}\operatorname{Re}\xi(n)\bigr)\ge\Lambda(n)\bigl(1-\tfrac3{13}\bigr)>0\)。判据说：若 \(G_\Lambda\) 在窗口上不超过 \(x^{1/2+C\varepsilon}\)，则 \(\zeta\) 与这三个 \(L\) 函数在 \(\operatorname{Re}s>\tfrac12+C\varepsilon\) 上都无零点。第三层的引擎要对这个具体的 \(G_\Lambda\) 证明窗口上的上界；它的权重 \(\tfrac1{13}\) 来自宿主域上的特征平均（主线论文 §7.4）{{status:paper}}。

**引擎在那里要用多大的对象.** 在 \(x=10^{19}\) 处，链长 \(m\) 约为 \(\sqrt x\approx3\times10^9\)，宿主域的次数是 \(4n\)，\(n\) 约为 \(x^{2+8\varepsilon}\approx10^{39.5}\)。这些量只在证明中存在，不会被计算；它们说明这里的“构造”是纯粹的存在性论证 {{status:paper}}。

## 在本问题中的作用

这是全书的地图。各部的顺序就是从上往下读这五层：第一部讲第一、二层；第二部讲第三、四层的经典原型（Stepanov、Chebyshev、Bost）；第三部讲链的记账，即第三层与第四层之间的接口；第四至七部讲第四、五层的机制；第八部讲宿主与辅助素数；第九部把各层组装回判据；第十部讲第五层中的文献陈述。逐部的核对状态见[[status-by-step]]，[证明的想法](#/book/g-idea)一章用几页讲完整条路线。

## 常见误区

- **以为零点在每一层都出现.** 零点只在第二层出现；此后的一切都是关于素数和、格与自守形式的不等式。
- **以为承重点都同样不确定.** (A) 的推导在文中证明，只依赖经典输入与一条从归档引用的陈述；(B)、(C)、(D) 只有从 Lean 读出的重构。
- **把五层当作代码的模块结构.** 代码的目录与调用顺序与这五层不一致；五层是数学的读法。不同的重构切分的方式也不完全相同，例如主线论文的概述按“判据、整数上的 Stepanov、惰性素数处的增益、阿基米德侧、Galois 上同调、记录与宿主、组装”七段来讲，本站把它们归并成五层。
- **以为五层都是新数学.** 第一、二层与第三层的大部分是经典数学的组合（函数方程、Landau 型定理、特征正交性、斜率理论、解析数论的经典估计），虽然作为整体的推导没有文献先例；各份重构一致认为新的想法集中在第四、五层：用提升的链代替重数、链长的选取、Vandiver 猜想的弱化形式。
- **以为第三层的引擎本身包含 RH 的难度.** 引擎只是把一族格数据换成窗口不等式；难度在于第四、五层证明这样的格数据存在。

## 出处

- 主线论文（paper-adriazola-route）§1.2（论证概述）、§1.1（Results 1–5）、§2.3 Theorem 2.4 与 §2.4 Corollary 2.5（判据）、§4.1 Proposition 4.1（七个不等式与误差形状）、§5.1 Proposition 5.1、§6（R1–R6）、§7 Theorem 7.2、§8、§9、§11。
\(- \zeta\) 情形导读（paper-rubinstein-zeta）Part I（\(\zeta\) 情形的整条想法：可除性与大小、链长与指数 \(\tfrac12\)）。
- 代码地图导读（paper-jaswal-zenodo）§3–§5（逐步的文件与声明名）。
- 归档：`src/Main.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`、`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（顶层依赖链，本站读过）。
- 本站导读：唯一的深部陈述；末端推导。
- 显式公式与零点贡献的形式：Davenport 2000。
