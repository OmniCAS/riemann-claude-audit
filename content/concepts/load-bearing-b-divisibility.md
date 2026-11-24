## 陈述

承重点 (B) 是这样一件事：在窗口上的每个尺度，对实际构造的 theta 提升链，下面两组陈述成立，并且其中的数就是链上格的不变量。

1. 可除性。对每个词 \(u\) 与每个惰性位 \(w\)，\(m\) 次提升的周期配对在子格 \(\Lambda_u\) 上于 \(w\) 处被整除到 \(\lfloor e_ws_u(w)\rfloor\) 阶，其中 \(s_u(w)=\sum_j(\operatorname{gain}_j(w)+F_j(w)-E_{u,j}(w))\)，增益由闭公式给出；等价地，除过的格满足 \(B_u(N_u)\subset R^\vee\)（[[divisibility-link-condition]]）。
2. 损失界。子格 \(\Lambda_u\) 的余长度由 Hecke 算子的非退化控制（[[hecke-nondegeneracy]]）；在每个惰性位处增益支配局部的超出量，只差显式的损失，即 (A1)（[[link-condition-lg]]）；扭位处的整性损失有界（[[loss-at-twisted-places]]）。

抽象地看，这些都是实数之间的不等式，记账只用到它们（[[seven-inequalities]]）。内容在于这些数确实来自一条真实的链：可除性来自惰性素数处 theta 核的整性与赋值估计，损失来自格的指标。

依赖关系。在最终路径上，(A1) 与 (A2) 由增益的链接条件与斜率关系给出，前者是在全部核映射取零的情形下证明的，不用提升的可除性；提升的可除性只经第 1 组中的整性进入 (A3) 的前提，代码把它与 (A4) 写在同一个条件中。所以 (B) 的两组陈述支撑的是记账中不同的不等式：可除性支撑 (A3)，损失界支撑 (A1)、(A2)。

### 已经证明的

下列各条在所链接的页面上有完整的初等证明：高为 \(2\) 的对数的逆级数界与信用引理（[[formal-groups-height]]）；多变量的逆级数界、量子化、顶行半径的选取与弱对偶性（[[valuation-estimate-inert]]）；除过之后的整性与除过的格的斜率（[[divisibility-link-condition]]）；可除指数沿链相加的初等形式（[[column-chain]] 命题 1）；七个不等式推出主项加误差（[[seven-inequalities]]）。

以核满足整性假设为前提，长度为 \(2\) 的轨道上的整个赋值估计有一份写出的证明；长度至少为 \(4\) 时还要引用强对偶性 {{status:paper}}。核的整性、赋值估计、可除性链接条件与非退化在代码中都是定理 {{status:code-review}}；核的整性只重构了证明的结构，没有一份写出的完整证明（[[theta-kernel-integrality-inert]]）。惰性位处的增益与损失不依赖未读的内部包；扭位处的损失界依赖未读的 Wach 模内部包（见下面第 5 条）。惰性位处复合的可除性在代码中是一步得到的：在惰性位 \(w\) 处为整条链取一个模型，模型中复合映射被整除到每次提升一项、减去损失的指数，即 \(s_u(w)\) 的形状，再由比较映射推出列映射的可除性；与 [[column-chain]] 命题 1 同形的那个引理在代码中只用在水平 \(T_u\) 之上的位处，界住那里的分母。

### 没有读完的

1. 修正 theta 核的整性没有一份写出的完整证明；从最终定理的选择假设到赋值估计所用的整性假设的过渡没有读。
2. 从 Taylor 系数到格：框架与标号的存在、剩余意义下一般的框架、域之间的传递、惰性位处链的模型、由模型的可除性推出列映射的可除性。这些已按声明链追溯过，没有逐条独立核对。
3. 除法包的构造。代码从一组“除法核常数界”得到可除性链接条件：给定扭位处的损失界，在每个大尺度上存在除法包，并且一个关于局部二次部分的条件、联系条件、一个切分条件、三个补条件、框架数的界、周期配对的有理性、目标格的满性都成立；这些又由主假设表的闭条件得到。除法包的输入还包括列链的范数界、本征值界、局部基与若干数值常数。其中局部二次部分的条件、联系条件与切分条件在最终路线上是否被兑现，尚未判定。
4. 损失一侧：十一个损失和的界的证明没有读；与之相关的若干引理只部分证明。非退化中极值投影的常数没有与文献中的常数比较。
5. 扭位处：损失界依赖未读的 Wach 模内部包；扭位缺陷 \(\eta_j(w)\) 与格指标的等同没有找到在最终定理依赖中的陈述。

### 将来核验要回答的问题

1. 对显式的例子（\(\ell\equiv3\pmod4\) 的扭曲线），整性在一切次数成立吗？这需要一个证明，而不只是到有限次数的计算。
2. 长度至少为 \(4\) 的轨道上的强对偶性。
3. 局部二次部分、联系、切分三个条件在最终路线上由什么兑现。
4. 增益的闭公式是否就是赋值估计给出的列映射在 \(N_{P_w}\) 上的指数，即第 1 组中的数是否确实是可除指数。

## 例子

二次情形：宿主取 \(\mathbb Q(\sqrt{-7})\)，一个顶 \(a=10\)，节点 \(w=1\)。由[[inert-prime-identity]]，以 \(2\log p\) 加权的惰性素数上的截断信用之和，连同分歧素数 \(7\) 处的一项 \(\log7\cdot\tfrac37=0.834\)，是 \(9.1797\)；惰性素数本身贡献 \(8.3457\)。(A1) 要求格的增益 \(\Gamma\) 至少是这个数减去显式的损失。在代码中 \(\Gamma\) 由增益的闭公式算出，(A1) 因而是数之间的不等式；(B) 要说的是，这个 \(\Gamma\) 确实是提升在 \(3\)、\(5\) 等惰性素数处的可除指数（以 \(2\log p\) 为权）在除过的格的斜率中的贡献，并且同一个可除性使周期配对把 \(N_u\) 整地映入 \(R^\vee\)。

## 证据与范围

对扭曲线 \(Y^2=X^3-cX\) 上的显式 \(\beta\)，整性检验到总次数 \(84\)（\(\ell=3\)）、\(72\)（\(\ell=7\)）、\(144\)（\(\ell=11\)）；在这些 \(\beta\) 上赋值估计在 \(1\,041\,934\) 次比较中成立，例外单项式处的一单位损失确实取到。这些曲线的复乘域是 \(\mathbb Q(i)\)，不满足 \(d\equiv3\pmod4\)，\(\ell=3\) 也在 \(p\ge5\) 之外，所以它们检验的是同一机制，不是路线所用陈述的特例。格的三个引理在 \(\mathbb Q(\sqrt{-5})\)（类数 \(2\)）上精确检验过。本书的计算核对了一个变量的情形：两条 CM 曲线在十个惰性素数处满足信用引理，等号在 \(a=p^2\) 处取到，分裂素数处没有增益，而未修正的 \(\sigma\) 函数远达不到信用（[计算一栏](#/computations?at=formal-group-valuation)）；双纽线正弦的导数显示同样的奇数半部分（[计算一栏](#/computations?at=inert-credit)）。反面的例子也有：\(E_4\) 在 CM 点 \(i\) 处的单个 Taylor 系数，\(a\) 阶时可除性只有 \(2a/(p^2-1)\) 的速率，远低于信用 \(ap/(p^2-1)\)。这些都是对陈述的检验，不是证明；它们都不涉及多个变量、次数增长的 CM 域与沿 \(m\approx x^{1/2}\) 次提升的情形。

## 在本问题中的作用

(B) 与扭特征的平方根界、识别假设、\(\text{Ш}\) 窗口界的加部、Galois 表示与基变换一起，是这条路线的承重点（[[load-bearing-a-twisted-bounds]]、[[load-bearing-c-identification]]、[[load-bearing-d-sha-plus]]、[[load-bearing-e-galois-bc]]），它们在[组装](#/book/part-assembly)一部中汇合。它是“可除性对大小”在格上的实现中可除性的一侧（[[divisibility-versus-size]]）：信用 \(ap/(p^2-1)\) 是主项，它与大小一侧的 \(a\log a\) 在首项相同，比较落在下一阶，所以可除指数中任何与 \(a\) 同阶的系统损失都会破坏论证。在 Lean 内核的意义下，整个依赖闭包已由他人检查；这里的“未追踪”指的是还没有一份可读的完整证明说明实际构造的链满足 (B)。

## 出处

- paper-adriazola-route §1.3（七个内部包；增益一侧与损失一侧都不含内部包），§4.5（核的形式、赋值估计、增益的闭公式、由核到链接条件的声明链、非退化及其常数尚未与文献比较）。
- paper-rubinstein-zeta §III.5（证明了什么、以 (B) 为前提证明了什么、引用了什么、什么取自代码；“还要写的”六条），§III.6（(Val) 与 (Lat)；三条假设与一个字段是否兑现未判定；格的引理在 \(\mathbb Q(\sqrt{-5})\) 上的检验；十一个损失和），§III.9（\(\eta_j(w)\) 的含义）。
- paper-jaswal-zenodo §4.4，Table 1（整性与扭位损失界没有文献）。
- paper-adriazola-route §4.4（\(E_4\) 在 \(i\) 处的 Taylor 系数）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/DIVRecBridgeSel.lean`（`DivisionKernelData`、`DivisionPackageKernel'`、`DivisionKernelConstantBounds`、`pkg_of_rowsK_alt`、`closed_linkDIVt_of_closed_bridge_kernel`）；`Formalism/LocalToGlobal/Divisibility/RecBridge.lean`（`DivisionPackage`、`DivisionPackageFace.wordFacts`、`BridgeRowsF`）；`Formalism/LocalToGlobal/Divisibility/ConstantGeTwentyEight.lean`（`DivInputs0R`、`DivInputsR`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkDIVt`、`DIVinN`、`LinkN`、`LinkG`）；`Formalism/LocalToGlobal/GroupLattices/LinkGConcreteNoKer.lean`（`linkG_concrete5`）；`Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`chain_into`：水平 \(T_u\) 之上的位处分母的界）；`Formalism/SharpRestriction/SmoothDesignExistence/SumOverPrimesHypotheses.lean`（`sum_over_primes_service`、`SysTw`：惰性位处整条链的模型）；`Formalism/SharpRestriction/GrowthBounds/JointsTw.lean`（`unit_bound_of_sum_over_primes`）；`Formalism/SharpRestriction/GrowthBounds/WeilJacquetShalikaLaw.lean`（`CmpV`：由模型到列映射）。
