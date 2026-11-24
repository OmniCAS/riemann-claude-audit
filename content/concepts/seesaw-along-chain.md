## 陈述

把 seesaw 对偶（[[seesaw-duality]]）沿一条提升链反复使用，链一端的一个周期就变成另一端的一个迭代周期。这一页陈述记录一侧的这类恒等式（它有两种形式），给出一个有限和的玩具模型，并说明两种形式各自在这条路线中的位置。

### 记录一侧的链

记录一侧有一族 Hermite 空间与斜 Hermite 空间，相邻两个之间有 Weil 表示（[[column-chain]] 的表；[[weil-representation]]）。这里的 Weil 表示是用公理刻画的：它保持 theta 函数、与 Heisenberg 作用相容、在有理点上平凡、酉、在分裂位处有给定的因子；对每一对 Hermite 空间，满足这些公理的 Weil 表示的存在是一条定理。一条 **theta 链**由这些 Weil 表示的 theta 核依次给出的提升组成，层记作 \(0,1,\dots,m\)。它与可除性一侧的列链（核是用 CM 曲线的 \(\sigma\) 函数构造的 theta 函数）是不同的对象；两者之间的联系见 [[bessel-identity]]。

每隔一步，链经过一个 Fourier–Jacobi 子群 \(J\) 与一个 Bessel 子群 \(B\)。第 \(0\) 层的列 \(\psi\) 可以沿链逐步提升到第 \(m\) 层，记作 \(\operatorname{up}(\psi)\)；第 \(m\) 层的形式 \(F\) 可以沿链逐步“读出”，得到列周期，也可以逐步下降，得到第 \(0\) 层群上的形式 \(\operatorname{down}(F)\)。

定理 1（迭代积分的形式，这条路线的声称）。设链的每一步的数据都是 Weil 表示的 theta 函数，\(F\) 是第 \(m\) 层的连续自守形式，\(\varphi\) 是第 \(0\) 层 Bessel 子群上的形式，相应的积分绝对收敛。则 \(F\) 的列周期沿链的迭代积分等于下降形式在第 \(0\) 层的 Bessel 周期：
\[
\operatorname{Iter}\bigl(\operatorname{colPer}(F,\varphi)\bigr)=\mathcal P_B\bigl(\operatorname{down}(F),\varphi\bigr).
\]

定理 2（传递关系的形式，这条路线的声称）。设 \(\psi_1,\dots,\psi_r\) 是第 \(0\) 层的列（属于规定的分歧部分），\(F_1,\dots,F_r\) 是第 \(m\) 层的形式，各自带有数据组 \(\mathbf t_i\)，\(\alpha_i\in\mathbb C\)。若第 \(m\) 层的周期满足线性关系
\[
\sum_i\alpha_i\,c_{\mathrm{top}}(\mathbf t_i)\,\operatorname{tail}\bigl(\operatorname{up}(\psi_i),F_i\bigr)=0,
\]
则第 \(0\) 层的 Bessel 周期满足同样的关系：对一切自变量 \(y,v\)，\(\sum_i\alpha_i\,c_{\mathrm{bot}}(\mathbf t_i)\,\mathcal P_B\bigl(\psi_i,\operatorname{down}(F_i)\bigr)(y,v)=0\)。

两种形式都由双步的恒等式归纳得到。在每一个双步 \(j\to j+2\)，有限位上两个经 Weil 表示平移的真空向量之积对一个列读数的积分，等于第 \(j+2\) 步的 Bessel 周期乘以常数
\[
c_V(j)=\kappa(j,\sigma)\,\mathrm{sc}_j\,\mathrm{sc}_{j+1}\,c_Q(j)\,c_G(j)\,c_T(j),\qquad c_Q(j)=\prod_{q\in Q}\bigl(\operatorname{idx}_q(j+1)\operatorname{idx}_q(j+2)\bigr)^{-1}.
\]
这里 \(Q\) 是扭位的集合，\(\operatorname{idx}_q(i)\) 是扭位 \(q\) 处第 \(i\) 层的一个指标；\(\mathrm{sc}_j\) 是第 \(j\) 步移动基点时积分所乘的标量；\(\kappa(j,\sigma)\) 是积分收缩到扭位时出现的一个开紧子群的体积比，\(\sigma\) 是这一步 Bessel 水平的位移参数；\(c_G(j)\) 与 \(c_T(j)\) 是核的数据给出的两个常数。整个恒等式的系数 \(c(\mathbf t)\) 是各步律的常数之积除以 theta 提升的规范化常数；因子 \(\kappa\) 与 \(c_G\) 在比值 \(c(\mathbf t)/c(\mathbf t_0)\) 中相消，其余的差别是单位根。

在形式陈述中，定理 1 来自对每组数据成立的八条律：Bessel 周期对 theta 提升的展开，展开后的求值，Fourier–Jacobi 周期的展开，双步律，紧商上最后一步的 Fubini，迭代 theta 展开，收缩律，以及最后一步的逐点 seesaw 恒等式。它们由“Weil 数据沿 Witt 分解下降到核心”这一条定理与八条定理推出，每条律一条。定理 2 由族的律推出，这一推导尚未追踪。

## 证明

### 玩具模型：有限和的伴随

路线中记录一侧的空间 \(W_j\) 是不定号的，所以下面不是路线中恒等式的特例，只是说明它的结构的玩具模型：当商是有限集时，seesaw 恒等式就是有限和的交换，沿链迭代就是伴随算子的复合。设第 \(j\) 层的形式是类集 \(\mathcal C_j\) 上的函数，内积 \(\langle f,g\rangle_j=\sum_{L\in\mathcal C_j}|\Gamma_L|^{-1}f(L)\overline{g(L)}\)；第 \(j\) 步提升是
\[
(\theta_jf)(L')=\sum_{L\in\mathcal C_{j-1}}\frac{K_j(L,L')}{|\Gamma_L|}f(L)
\]
（[[iterated-theta-lifts]]）。

命题。令 \((\theta_j^*g)(L)=\sum_{L'\in\mathcal C_j}|\Gamma_{L'}|^{-1}\overline{K_j(L,L')}\,g(L')\)。则 \(\langle\theta_jf,g\rangle_j=\langle f,\theta_j^*g\rangle_{j-1}\)，从而对第 \(0\) 层的 \(\varphi\) 与第 \(m\) 层的 \(F\)，
\[
\bigl\langle\theta_m\cdots\theta_1\varphi,\ F\bigr\rangle_m=\bigl\langle\varphi,\ \theta_1^*\cdots\theta_m^*F\bigr\rangle_0 .
\]

证明。两边都等于 \(\sum_{L,L'}|\Gamma_L|^{-1}|\Gamma_{L'}|^{-1}K_j(L,L')f(L)\overline{g(L')}\)，有限和可以交换次序。对 \(m\) 归纳即得第二式。∎

左边把 \(\varphi\) 提升到第 \(m\) 层再与 \(F\) 配对，右边把 \(F\) 用伴随降到第 \(0\) 层再与 \(\varphi\) 配对，这与定理 1 的两边同形：右边对应 \(\operatorname{down}(F)\) 对 \(\varphi\) 的周期。由于两边对 \(\varphi\) 与 \(F\) 都是线性的，左边的一族线性关系也就是右边的同一族线性关系，这是定理 2 的形状。当每一步把 \(K_j\) 限制到一个子群、配对换成沿子群的周期时，同一个论证给出 seesaw 恒等式（[[seesaw-duality]] 的证明），Bessel 周期由此出现。

### 路线中的情形：双步与六个精确恒等式

路线中的证明对链长归纳，每次走一个双步，最后一步用积分形式的 seesaw。按现有的重构，双步的值归结为六个精确恒等式：移动基点，代价是 \(\mathrm{sc}_j\mathrm{sc}_{j+1}\)；不相交位集上的 Heisenberg 组合互相交换；积分收缩到扭位，产生因子 \(\kappa\)；扭位处的积分给出 \(c_Q\)；核的数据给出 \(c_Gc_T\)；在水平位处，中间变量同时进入两个 Weil 作用，把两个真空向量分别乘以 \(a^{-1}\) 与 \(a\)，在双线性积中相消。扭位处的律对扭位个数归纳并对位用 Fubini，归结为一个分裂位处的局部双步恒等式；在那里 \(U(V)\cong\mathrm{GL}_n\)，Weil 表示是线性模型 \(\omega(g,h)\Phi(x)=\mu(\det g,\det h)\Phi(h^{-1}xg)\)，恒等式由根交换得到。用到的经典输入是 \((\mathrm{GL}_a,\mathrm{GL}_b)\) 的 Howe 对偶、\(U(n+1)\) 到 \(U(n)\) 分支的重数一、Schur 引理与 Weyl 模的不可约性。

这些步骤之下的有限位调和分析（分裂位处局部双步恒等式的第一步是线性模型中的一个三线性形式，水平位与不分歧位处 Schrödinger 模型与混合模型中的律，扭位处数据的生成，以及这些律所依赖的类数据）是一个尚未读完的内部包（[[package-pc4-finite-place-seesaw]]）。逐步的 seesaw 恒等式在文献中已知；沿整条链的形式没有找到文献。

## 例子

玩具模型中两步的链，数都取得很小。第 \(0\) 层有两个类 \(L_1,L_2\)，\(|\Gamma_{L_1}|=2\)，\(|\Gamma_{L_2}|=6\)；第 \(1\) 层一个类 \(M\)，\(|\Gamma_M|=4\)；第 \(2\) 层一个类 \(N\)，\(|\Gamma_N|=8\)。核取 \(K_1(L_1,M)=3\)，\(K_1(L_2,M)=1\)，\(K_2(M,N)=2\)；第 \(0\) 层的 \(\varphi(L_1)=1\)，\(\varphi(L_2)=2\)，第 \(2\) 层的 \(F(N)=1\)。

在第 \(2\) 层配对：\((\theta_1\varphi)(M)=\tfrac12\cdot3\cdot1+\tfrac16\cdot1\cdot2=\tfrac{11}6\)，\((\theta_2\theta_1\varphi)(N)=\tfrac14\cdot2\cdot\tfrac{11}6=\tfrac{11}{12}\)，
\[
\langle\theta_2\theta_1\varphi,F\rangle_2=\tfrac18\cdot\tfrac{11}{12}\cdot1=\tfrac{11}{96}.
\]
把 \(F\) 降到第 \(0\) 层：\((\theta_2^*F)(M)=\tfrac18\cdot2\cdot1=\tfrac14\)，\((\theta_1^*\theta_2^*F)(L_1)=\tfrac14\cdot3\cdot\tfrac14=\tfrac3{16}\)，\((\theta_1^*\theta_2^*F)(L_2)=\tfrac14\cdot1\cdot\tfrac14=\tfrac1{16}\)，
\[
\langle\varphi,\theta_1^*\theta_2^*F\rangle_0=\tfrac12\cdot1\cdot\tfrac3{16}+\tfrac16\cdot2\cdot\tfrac1{16}=\tfrac9{96}+\tfrac2{96}=\tfrac{11}{96}.
\]
两边相等。中间的权 \(\tfrac14\) 在两边各出现一次：左边在提升 \(\theta_2\) 中，右边在伴随 \(\theta_1^*\) 中。

## 在本问题中的作用

### 两种形式在形式陈述中的位置

“迭代提升的周期是 Bessel 周期，与用来扭的 Hecke 特征无关”这一说法（出处见文末），在形式陈述中的情况是：

1. 沿链的 seesaw 恒等式是形式陈述中的定理，陈述在记录一侧的 theta 链上，也就是公理化 Weil 表示的 theta 提升上。
2. 迭代积分的形式（定理 1）在最终定理的依赖闭包中 {{status:code-review}}：迭代 theta 展开那条律给出“列周期的迭代积分等于 Bessel 周期”，后者用于证明记录一侧迭代提升的尖形式性与行的提升公式，再经由 Fourier 系数的拟合进入主假设表元素的构造（[[separation-of-functionals]]、[[master-hypothesis-list]]）。
3. 传递关系的形式（定理 2）进入 theta 积分恒等式：族的联合条件由它得到，theta 积分恒等式又给出 Bessel 恒等式（[[bessel-identity]]）。它由族的律推出，这一推导尚未追踪。把周期配对 \(B_u\) 与可除性一侧连起来的，则是 Bessel 恒等式证明中的另一步：可除性一侧的周期等于记录一侧的列配对，这是数的相等。
4. “可除性一侧那条链的迭代提升的周期是 Bessel 周期”需要把列链等同于 theta 链，即 [[column-chain]] 中的假设 (W)；在这个意义下它是条件陈述。与 Hecke 特征无关的那种形式（对所有特征组的周期相差单位根）也不在这条路径上，路径上的是 theta 积分恒等式中的单位 \(\zeta(u,t)\)。

### 它为什么有用

可除性在链的第一步证明，而 \(N_u\) 与 \(B_u\) 是用链最后一步的周期定义的（[[seven-inequalities]]）。seesaw 恒等式让周期之间的线性关系可以在链的两端之间传递：迭代积分的形式服务于记录一侧行的有理性与行的提升公式（[[separation-of-functionals]]），传递关系的形式服务于 theta 积分恒等式。它的经典原型是 [[seesaw-duality]]，链本身见 [[iterated-theta-lifts]]。

## 出处

- paper-adriazola-route §4.7（双步的值 \(c_V(j)\)、六个精确恒等式、水平位处的相消、扭位律归结为一个分裂位、根交换、系数 \(c(\mathbf t)\) 的单位性；内部包 PC-4 尚未读完）。
- paper-jaswal-zenodo §4.3（列周期的恒等式经由沿整条链传递的关系 `MainX` 证明；模型中的方程由旗积分的展开、双步归纳与最后一步的积分 seesaw 证明；迭代提升的 Bessel 周期是模型列周期的迭代积分；沿整条链没有找到文献；对特征组无关的条件不在路线上）。
- paper-rubinstein-zeta §I.7（seesaw 与周期对扭特征的无关性）。
- alpoge-remark 第 4 页时间线第 12 条（迭代提升的周期是 Bessel 周期，与 Hecke 特征无关）。
- Kudla 1984（seesaw）；Ginzburg–Rallis–Soudry 2011（根交换）；Gan–Gross–Prasad 2012（局部 Hom 空间的重数一）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean`（`GlobalTheory.Unf.unfoldings_of_chain`，由 `weilDatum_descends_to_wittCore` 与八条定理组成）；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/IsQuasiFam.lean`（`DoubleStep`、`IT`、`ContrLaw`）；`Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean`（`iter_chain`、`iter_colPer`）；`Development/AbelianVarietyTheory/Proofs/TwistedOperators/IterationAndLinearityCuspidal.lean`（`pure_core`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedIterateEventuallyLarge.lean`（`twisted_iterate_eventually_large`、`GlobalTheory.T.twisted_iterate_chain`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedThetaIntegralUnfolding.lean`（`GlobalTheory.T.twisted_theta_integral_unfolds`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/ThetaLiftRowPropertiesConj.lean`（`GlobalTheory.T.thetaLift_row_properties`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/JoinedLocalSumEstimates.lean`（`GlobalTheory.T.local_sum_estimates_joined`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FittedFunctionAtZeroClose.lean`（`fittedFunction_at_zero_close_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FourierCoefficientFitOfJoin.lean`（`fourier_coefficient_fit_of_join_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`（`nonempty_hyps_definite_side_of_closed_bound`）；`Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`（`UpperTheory.FinalTheorems.everyCharacter`）。这一串声明就是第 2 条所说的依赖路径。传递关系的形式：`Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean`（`MainX`、`LastX`）；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SeesawTransportRelationsOfFamilyLawsStatement.lean`（`GlobalTheory.T.seesawTransportRelations_of_familyLaws`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/JointOfFamAllQ.lean`（`joint_of_famAllQ_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2OfFamilies.lean`（`miStar2_of_bot_lev_fam_served_puNZ`）。
- 数值：例子按定义直接计算。
