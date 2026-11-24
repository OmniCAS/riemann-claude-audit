这一机制除了最终定理还能给出什么？本页比较它在有限域上的形式，分析推广到其他 \(L\) 函数需要什么，记录一个 \(K\) 理论中的副产品，把设计写成一般原则，最后列出公开问题。除了标出的几处，这一页是分析与解释，不是代码中的陈述。

## 有限域上

公告的脚注 3 勾勒了一个只用符号的 Weil 定理与 Deligne 定理的证明。用加法特征加权地数 \(x_1x_2+\dots+x_{k-1}x_k\) 的零点，得到 \(qN=M^k+R\)，其中 \(M^k\) 是平凡特征的项；沿着路径用 Parseval 界住 \(R\)；中间维上同调给出的一个符号阻止逆根相消。现在有两个书面版本，都由 AI 生成，都没有经人审阅。

- 一份对 \(y^2=f(x)\) 的版本，初等的一半在 Lean 中检查过：恒等式、\(|R|<q^{(k+3)/2}\) 与不相消一步，合起来给出 \(|\alpha|\le q^{1/2+3/(2k)}\)，例如 \(k=4\) 时是 \(q^{7/8}\)。剩下的输入是一个符号陈述 \((S_k)\)：一个紧支上同调集中在一个次数上。它对某些系数不成立（\(k=4\) 且 \(c_1+c_2+c_3=0\)），已知的证明都用到纯性。
- Hexagon 预印本绕开了 \((S_k)\)。它用 \(U^k\) 中形状合适的一般超曲面、对一般超平面的弱 Lefschetz 定理，以及“余项是一个真实空间上 Frobenius 的迹”这一观察。本书的检查（[Hexagon 预印本的检查](#/expert-hexagon)）发现，在所引的弱 Lefschetz 定理成立的条件下，它是对的，并且没有用到权。

与整数上的比较很有启发。在有限域上的证明中，\(k\) 重乘积扮演链。一次性代价是 \(c_k=d/2+1\)，与 \(k\) 无关，而且没有每一步的代价，所以 \(k\to\infty\) 时指数变得精确。在整数上，每次提升的代价是 \(x^{O(\varepsilon)}\)，\(m\approx\sqrt x\) 处的平衡就是 \(k\to\infty\) 这个极限剩下的东西。这一比较是解释，不是定理；其中 \(c_k=d/2+1\) 这一事实来自一份由 AI 写成、只经 AI 检查的预印本，没有经人核对。

## 其他 L 函数

最终陈述只涉及 \(\zeta\) 与 Dirichlet \(L\) 函数。到 2026 年 11 月 24 日，没有人公开尝试过非交换域的 Dedekind zeta 函数、Hecke \(L\) 函数或椭圆曲线的 \(L\) 函数。设计说明了这样的推广需要什么。

1. 特征必须是一个交换宿主的 Fourier 模。[控制损失的输入](#/expert-inputs)中的平均取出的是 \(\operatorname{Gal}(E/\mathbb Q)\) 的特征 \(\xi\) 的 \(L(s,\xi)\)。交换域的 Dedekind zeta 函数是这些 \(L\) 函数之积，所以被覆盖。对非交换的 Galois 域，因子是高维的 Artin \(L\) 函数，对平移群取平均没有类比。
2. 可除性必须以系数为指标。惰性素数机制对二次的 \(\chi\) 产生 \(\Lambda(n)(1-\chi(n))\)：一个素数是否整除，由它在一个 CM 域中的分裂决定。对椭圆曲线，需要一个对象，它的 \(p\) 进可除性按 \(a_p\) 加权。代码与各份文本都没有提出这样的对象。本书预计这是第一个走不通的步骤。
3. 辅助素数必须可以自由选取。辅助扭的平方根界来自对一族模取平均。对固定域的 Hecke 特征，这一族必须换成适合那个域的族。
4. Galois 上同调的控制是分圆的。窗口界是关于交换域上 Tate 扭的陈述，别的 \(L\) 函数需要它自己的版本。

## K 理论中的副产品

正部的界对虚二次域 \(\mathbb Q(\sqrt{-3})\)、模数 \(2\) 与平凡扭特殊化之后，给出 \(\mathbb Q\) 上加权 Selmer 长度的多项式界：对偶数 \(e>0\)，在 \(\ell\ge5\)、\(\ell-1\nmid2e\) 上求和，
\[
\sum_\ell\log\ell\cdot\operatorname{len}S_\ell(e)\le C(e+1)^A ,
\]
其中 \(S_\ell(e)\) 是代码中系数为 \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\) 的 Selmer 群（这一读法的出处见页末）。由它已经引出两个推论。

- 若代码中的 Selmer 群与经典的一致，这个和就多项式地界住 \(\log|K_{4m}(\mathbb Z)|\)；指出这一点的笔记说，文献中的界是指数型的。另有一个 Lean 开发在显式的比较假设下证明了 \(K_{4m}(\mathbb Z)\) 的这个界，归档中的陈述在那里作为未证明的输入出现。
- 当 \(\log\ell>C(e+1)^A\) 时，\(\mathbb Q(\zeta_\ell)\) 的类群的 \(\omega^{-e}\) 特征空间模 \(\ell\) 为零。由于 \(C\) 不是显式的，这对任何给定的素数都说不出什么。

第二条背后的约定如下。令 \(\Delta=\operatorname{Gal}(\mathbb Q(\zeta_\ell)/\mathbb Q)\)，\(\omega\colon\Delta\to\mathbb Z_\ell^\times\) 为 Teichmüller 特征；对 \(\mathbb Z_\ell[\Delta]\) 模 \(A\)，记 \(A(\omega^i)\) 为 \(\delta\) 以 \(\omega(\delta)^i\) 作用的部分。取 \(\text{Ш}^1_\ell(\mathbb Q,e)\) 中一个被 \(\ell\) 零化的非零类，限制到 \(\mathbb Q(\zeta_\ell)\)；因为 \(\ell\nmid|\Delta|\)，限制是单射。结果是到 \(\mu_\ell^{\otimes(-e)}\) 的一个 \(\Delta\) 等变同态，\(\Delta\) 在 \(\mu_\ell^{\otimes(-e)}\) 上以 \(\omega^{-e}\) 作用。它的定义域是使 \(\ell\) 上方的素理想分裂的极大非分歧交换 \(\ell\) 扩张的 Galois 群；这个素理想由 \(1-\zeta_\ell\) 生成，是主理想，所以这个群就是 \(\ell\) 类群 \(A\)。到 \(\mu_\ell^{\otimes(-e)}\) 的等变映射经过 \(A(\omega^{-e})\)。\(e\) 是偶数时 \(\omega^{-e}\) 是偶特征，所以 \(A(\omega^{-e})\) 在正部中，也就是 Vandiver 猜想所涉及的部分 {{status:classical}}。

公告的脚注 6 表达了 \(\mathbb Z\) 的某些 \(K\) 群为零的信念。论坛上对导入的检查发现，这条声明只被五个最终定理的依赖闭包之外的文件使用，所以对最终定理的任何核验都不覆盖它；它是否在代码中被证明，需要单独检查。

## 一般原则

设计可以抽象地写成四条。

1. 把解析误差实现为一个乘积公式不等式的亏量。找一些对象，它们的可除性按素数求和就是素数和，它们的阿基米德大小就是素数和的主项。在这里，对象是 CM 点处 theta 函数的 Taylor 系数，素数是惰性素数，周期是 Chowla–Selberg 周期。
2. 让比较精确到一次项。用平滑的指数与精确的周期，使 \(a\log a\) 与线性项相消，只剩下亏量。
3. 用迭代一个对应来提供重数。指数沿迭代相加，大小也相加。
4. 用正性而不是相消。稀疏窗口上正组合的单侧界已经足够。

于是指数由一个平衡决定。若问题的规模是 \(x\)，一次性代价是 \(C_0\approx x\)，每次迭代的代价是 \(c_1\)，误差约为 \(C_0/m+mc_1\)，在 \(m=\sqrt{C_0/c_1}\) 处最小，值为 \(2\sqrt{C_0c_1}\)。Stepanov 的证明中 \(C_0\approx gq\)，\(c_1\approx1\)，给出 \(\sqrt q\)。这条路线中 \(C_0\approx x\)，\(c_1=x^{O(\varepsilon)}\)，给出 \(x^{1/2+O(\varepsilon)}\)。[Hexagon 预印本的检查](#/expert-hexagon)中的有限域证明没有每一步的代价，指数是精确的。每一步的代价若是 \(x^\delta\)，指数就是 \(\tfrac{1+\delta}2\)，这是指数 \(\tfrac23\) 的一种解释背后的算术（[记账与指数二分之一](#/expert-accounting)）。

## 公开问题

1. 核。代码中修正过的核是不是 Weil 表示的 theta 核，从而链是经典意义下的 theta 提升链？代码通过一个 theta 积分恒等式把两侧联系起来，但没有证明这一识别（[提升链给出的重数](#/expert-chain)）。
2. 修正核的整性，即 \(\zeta\) 情形导读的假设 (B)。这是可除性的深层局部输入。它有数值检验，有从代码出发的重构，没有已发表的证明（[新的整数](#/expert-integer)）。
3. 指数 \(\tfrac23\)。第一次记账是什么？读代码的各份重构都没有找到它，流传的三种解释互不相容。
4. 简化。哪些输入是必要的？Tate–Shafarevich 群的窗口界、协体积界与近正交各控制一项损失。是否有一种链，使其中一些损失消失，就像在有限域上每一步的代价消失一样？
5. 其他 \(L\) 函数。是否有一个按 Hecke 特征值加权的可除性来源？
6. 有限域上。Hexagon 的证明能否经受人的阅读，特别是它对所引弱 Lefschetz 定理的使用？它的估计是初等的，但它不是超曲面点数的 Stepanov 型证明；在把光滑射影簇的 Riemann 假设归结为超曲面之后，这样的证明曾被称为很有意义。

## 书中对应的章节

- 有限域上的原型与公告的路径二次型：[有限域上的 Stepanov 方法](#/book/o-stepanov)，[[stepanov-method]]、[[function-field-analogy]]、[[path-quadric-idea]]。
- 平衡：[七个不等式与指数二分之一](#/book/c-accounting)，[[three-error-shapes]]；[证明的想法](#/book/g-idea)中的 [[iterated-lifts-multiplicity-idea]]。
- 正部与它的特殊化：[加部与自守同余](#/book/gal-plus)，[[plus-part-bound-p]]；\(K\) 理论的读法：[Tate–Shafarevich 群的窗口界](#/book/gal-sha)，[[k-theory-reading]]、[[sha-window-bound-v]]。
- 核的识别：[沿链的 seesaw 恒等式](#/book/w-seesaw)，[[seesaw-along-chain]]、[[seesaw-statement-question]]。
- 公开问题：[评估与待解的问题](#/book/ap-assessment)，[[open-questions]]。
- 一般读者的版本：[由此往下：玩具模型、副产品与推广](#/ideas-explorations)、[什么是新的，专家怎么看](#/ideas-novelty)。

## 出处

- Weil 1948；Deligne 1974；Deligne 1980；Washington 1997（Teichmüller 特征、类群的特征空间与 Vandiver 猜想）；Scholl 2009（把光滑射影簇的 Riemann 假设归结为超曲面；“很有意义”的说法取自 Hexagon 预印本的转述，本书没有读原文）。
- 公告（alpoge-remark）脚注 3（只用符号的证明）、脚注 6（\(\mathbb Z\) 的 \(K\) 群）。
- Hexagon 预印本（paper-hexagon-deligne），检查见[下一页](#/expert-hexagon)。
- 对 \(y^2=f(x)\) 的有限域版本、\(K_{4m}(\mathbb Z)\) 的笔记与 Lean 开发、论坛上对导入的检查：作者、地址与日期见[由此往下：玩具模型、副产品与推广](#/ideas-explorations)的出处。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§III.9（\(S_\ell(e)\) 的读法）。
- 代码地图导读（paper-jaswal-zenodo）§5.4（类群特征空间的推论；\(C\) 不是显式的）。
- 归档（alpoge-lean-archive）：`UpperTheory.V.SmallClassNumbers.bound`。
