## 定义

链的两端做不同的事：可除性在链的第一步证明，而记账比较的格 \(N_u\) 与周期配对 \(B_u\) 是用链最后一步的周期定义的（[[column-chain]]、[[seven-inequalities]]）。框架定理要比较的是这些配对（[[frame-theorem]]）；而它能处理的是一族与 Poincaré 级数作内积的映射，因为这类映射的 Gram 矩阵可以用展开计算。Bessel 恒等式就是把前者换成后者的那句话。

设一个成员的数据给定。对每个词 \(u\)，\(\mathcal M_u\) 是它的列空间（有限维复内积空间），\(\mathcal E\) 是行空间（有限维复内积空间），\(B_u\colon\mathcal M_u\times\mathcal E\to\mathbb C\) 是周期配对；在格 \(N_u\subset\mathcal M_u\) 与 \(R\subset\mathcal E\) 上它取系数域 \(\mathbb L\) 中的值。行由一个共轭线性等距 \(s\colon\mathcal E\to\mathcal H\) 实现在一个 Hilbert 空间 \(\mathcal H\) 中，\(\mathcal H\) 是一个不定号酉群的算术商上的平方可积函数；每个词有一个线性映射 \(P_u\colon\mathcal M_u\to\mathcal H\)，\(P_u(\varphi)\) 是由 \(\varphi\) 构造的 Poincaré 级数（[[frame-theorem]]、[[bessel-periods]]）。称
\[
\operatorname{bes}_u(\varphi,F)=\bigl\langle s(F),\,P_u(\varphi)\bigr\rangle_{\mathcal H}
\]
为 \(u\) 的 **Bessel 泛函**。这一名称沿用形式陈述中的用法；它是与 Poincaré 级数的内积，按定义并不是 Bessel 周期。

定义（Bessel 恒等式）。称数据满足 **Bessel 恒等式**，如果

1. （有理性）对 \(\varphi\in N_u\otimes\mathbb Q\)、\(x\in R\otimes\mathbb Q\)，\(B_u(\varphi,x)\) 是 \(\mathbb L\) 中一个元素在固定的复嵌入下的像；
2. 有 \(\mathcal E\) 的等距 \(V\)，对所有词相同，并且对每个词 \(u\) 有 \(a_u\in\mathbb C^\times\) 与 \(\mathcal M_u\) 的等距 \(U_u\)，使
\[
B_u(\varphi,F)=a_u\,\bigl\langle s(VF),\,P_u(U_u\varphi)\bigr\rangle_{\mathcal H}\qquad(\varphi\in\mathcal M_u,\ F\in\mathcal E).
\]

这是可除性链接条件的九款之一（[[divisibility-link-condition]]），与整性 \(B_u(N_u)\subset R^\vee\)、高度界和不等式 (A4) 并列。

## 证明

命题。在这条路线最终的路径上，构造出的族在每个大尺度上满足 Bessel 恒等式 {{status:code-review}}。

这是形式陈述中的定理，下面是它的证明的结构；没有一步假设 (W)。

1. \(B_u\) 按定义是参考特征组 \(\mu_0\) 处的列配对：\(B_u(\varphi,F)=\operatorname{per}_u(\mu_0;\varphi,\iota F)\)。
2. 可除性一侧的周期 \(P_t(u)\) 等于记录一侧的列配对。这是 [[column-chain]] 中的第二条联系；在这条路径上，它由构造中的一条引理提供，不是假设，但这条引理的证明尚未读过。
3. theta 积分恒等式：存在数据，使对每个词 \(u\) 与每个特征组 \(t\)，
\[
\zeta(u,t)\,P_t(u)(\varphi,F)=a_u\,\bigl\langle s\bigl(V\Theta_t(F)\bigr),\,P_u(U\varphi)\bigr\rangle_{\mathcal H},
\]
其中 \(\Theta_t\) 是记录一侧对特征组 \(t\) 的行映射，\(V,U\) 是等距，\(a_u\neq0\)，\(\zeta(u,t)\neq0\)，\(\zeta(u,\mu_0)=1\)，并且 \(\zeta(u,t)\) 在相应的位处是单位。它的证明经过记录一侧的 Bessel 周期：先把列周期之间的线性关系沿整条链传到行形式对列形式的 Bessel 周期（即沿 Bessel 子群对其幺幂根上的特征的积分），这是 seesaw 恒等式的“传递关系”的形式（[[seesaw-along-chain]]），它由族的律推出，这一推导尚未追踪；再把 Bessel 周期之间的线性关系传到与 Poincaré 级数的内积。
4. 线性代数：把第 3 步用于参考特征组，并用实现记录中的几条联系（链的联系、行的联系、列的规范化、配对的联系、一个满射），把列周期换成 \(B_u\)，把行与列各自的等距合并，得到定义中的等式。

第 3 步是实质的一步，其输入（关于实现的底层假设束与一个联合条件）由族的构造提供；这些输入的证明只追到构造为止。

### 经典的机制：展开

为什么“与 Poincaré 级数的内积”与 Bessel 周期有关，可以从下面的经典引理看出。

引理（展开）。设 \(G\) 是幺模局部紧群，\(\Gamma\subset G\) 离散，\(\Gamma_\infty\subset\Gamma\) 是子群；\(f\) 是 \(\Gamma_\infty\backslash G\) 上的函数，Poincaré 级数 \(P_f(g)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}f(\gamma g)\) 绝对收敛，且 \(\sum_\gamma|f(\gamma g)|\) 在 \(\Gamma\backslash G\) 上与 \(|F|\) 之积可积。则对 \(\Gamma\backslash G\) 上的函数 \(F\)，
\[
\int_{\Gamma\backslash G}F(g)\,\overline{P_f(g)}\,dg=\int_{\Gamma_\infty\backslash G}F(g)\,\overline{f(g)}\,dg .
\]

证明。取 \(\Gamma\backslash G\) 的基本域 \(\mathcal D\)，则 \(\Gamma_\infty\backslash G\) 由 \(\gamma\mathcal D\)（\(\gamma\in\Gamma_\infty\backslash\Gamma\)）不交地铺成（相差零测集）。由 \(F(\gamma g)=F(g)\)，
\[
\int_{\mathcal D}F\,\overline{P_f}=\sum_{\gamma}\int_{\mathcal D}F(\gamma g)\overline{f(\gamma g)}\,dg=\sum_\gamma\int_{\gamma\mathcal D}F\bar f=\int_{\Gamma_\infty\backslash G}F\bar f,
\]
交换和与积分由绝对可积性保证。∎

设 \(R=T\ltimes N\) 是一个 Bessel 子群（\(T\) 是约化部分，\(N\) 是幺幂根），\(\Gamma_\infty=\Gamma\cap R\)，\(\Gamma_\infty\backslash R\) 的体积有限，且 \(f(ng)=\psi(n)f(g)\)（\(\psi\) 是 \(N\) 的特征）。则右边按 \(R\backslash G\) 分解为
\[
\int_{R\backslash G}\Bigl(\int_{\Gamma_\infty\backslash R}F(rg)\,\overline{f(rg)}\,dr\Bigr)dg ,
\]
内层先沿 \(N\) 取 \(F\) 对 \(\psi\) 的 Fourier 系数，再沿 \(T\) 与 \(f\) 在 \(T\) 上的限制作积分：这正是 Bessel 周期的形状（[[bessel-periods]]）。所以在经典的设定下，“\(B_u\) 是与 Poincaré 级数内积的非零常数倍”可以看作“\(B_u\) 是 Bessel 周期的一种积分变换”；两者并不等价。

### 条件读法

形式陈述证明的只是：\(B_u\) 等于一个非零常数乘以与一个不定号酉群上的 Poincaré 级数的内积，并且证明经过记录一侧行形式与列形式的 Bessel 周期。把 \(B_u\) 读成“可除性一侧那条链的迭代 theta 提升的 Bessel 周期”（“迭代提升的周期是 Bessel 周期”这一说法，出处见文末），还需要两件形式陈述没有写出的事：其一，可除性一侧的核 \(\Theta_{L,L'}\) 是 Weil 表示的 theta 核（[[column-chain]] 中的假设 (W)）；其二，记录一侧的行映射 \(\Theta_t\) 就是这条链的迭代提升。第 2 步的联系只是数的相等，不是映射的等同。所以这一读法是条件陈述：在这两条之下，可以预期 \(B_u\) 是链顶下降形式的 Bessel 周期的非零常数倍。

## 例子

在 \(\mathrm{SL}_2(\mathbb Z)\) 上可以把一切算出来。设 \(k=12\)，\(P_1(z)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}(cz+d)^{-12}e^{2\pi i\gamma z}\) 是权 \(12\) 的第一个 Poincaré 级数，\(\Gamma_\infty=\{\pm\bigl(\begin{smallmatrix}1&n\\0&1\end{smallmatrix}\bigr)\}\)，内积是 \(\langle f,g\rangle=\int_{\Gamma\backslash\mathbb H}f\bar g\,y^{12}\,dx\,dy/y^2\)。由展开引理，对尖形式 \(f=\sum_na_nq^n\)，
\[
\langle f,P_1\rangle=\int_0^\infty\!\!\int_0^1f(z)e^{-2\pi i\bar z}\,y^{10}\,dx\,dy=a_1\int_0^\infty e^{-4\pi y}y^{10}\,dy=\frac{10!}{(4\pi)^{11}}\,a_1 .
\]
与 \(P_1\) 作内积就是取第一个 Fourier 系数，再乘一个非零常数。对 \(\Delta=q-24q^2+\cdots\)，\(\langle\Delta,P_1\rangle=10!/(4\pi)^{11}=2.94073\times10^{-6}\)。权 \(12\) 的尖形式空间是一维的，所以 \(P_1=c\Delta\)；由 Petersson 公式，\(P_1\) 的第一个系数是
\[
c=1+2\pi\sum_{c'\ge1}\frac{K(1,1;c')}{c'}J_{11}\Bigl(\frac{4\pi}{c'}\Bigr)=2.840287\ldots ,
\]
\(K\) 是 Kloosterman 和，\(J_{11}\) 是 Bessel 函数（对 \(c'<400\) 求和）。于是 \(\langle\Delta,\Delta\rangle=\langle\Delta,P_1\rangle/c=1.03536\times10^{-6}\)，这正是 \(\Delta\) 的 Petersson 范数的已知值。Bessel 恒等式中的 \(a_u\) 与等距 \(V,U_u\) 起的就是这里常数 \(10!/(4\pi)^{11}\) 的作用：它们不改变“配对等于一个系数泛函”这件事。

## 在本问题中的作用

框架定理把目标格的斜率与各个词的斜率之平均联系起来，前提是映射 \(B_u\) 组成一个近似紧的框架（[[frame-theorem]]）。Bessel 恒等式把 \(B_u\) 换成映射 \(\varphi\mapsto\langle s(\cdot),P_u\varphi\rangle\)，相差一个公共等距 \(V\)、每个词的等距 \(U_u\) 与标量 \(a_u\)；后一族映射的 Gram 矩阵 \(P_u^*P_{u'}\) 可以展开成轨道积分之和，不同词之间几乎正交正是定理 \(S\)（[[near-orthogonality-theorem-s]]、[[master-hypothesis-list]]）。有理性那一款使 \(B_u\) 在格上取 \(\mathbb L\) 中的值，斜率与高度才有意义（[[seven-inequalities]] 的 (A3)）。沿链的 seesaw 恒等式以两种形式出现（[[seesaw-along-chain]]）：迭代积分的形式进入记录一侧行的构造；传递关系的形式（把线性关系沿链传到底端的 Bessel 周期）进入第 3 步的 theta 积分恒等式，从而进入 Bessel 恒等式。可除性一侧与记录一侧之间的桥则是第 2 步的数的相等。

## 常见误区

- 以为形式陈述证明了“\(B_u\) 是 Bessel 周期”。它证明的是与 Poincaré 级数内积的形式；Bessel 周期在证明中出现，但属于记录一侧的形式。
- 以为常数 \(a_u\) 或等距会改变斜率。等距保持 Hilbert–Schmidt 结构；\(a_u\) 是每个词一个的非零标量，被高度 \(h_u\) 吸收。
- 以为与 Hecke 特征无关是这里的一款。与特征组的关系只在第 3 步的单位 \(\zeta(u,t)\) 里；“对所有特征组的周期相差单位根”的那种陈述不在这条路径上。

## 出处

- paper-adriazola-route §4.7（记录与 seesaw 恒等式；theta 积分恒等式与 Bessel 恒等式）。
- paper-jaswal-zenodo §4.3（列周期的恒等式、它经由 Bessel 周期的证明、Bessel 恒等式的形状；与特征组无关的条件不在路线上），§4.5（列映射在等距之下是 Poincaré 级数，核由展开写成轨道积分之和）。
- paper-rubinstein-zeta §III.8（引用为 (P)）。
- alpoge-remark 第 4 页时间线第 12 条（迭代提升的周期是 Bessel 周期，与 Hecke 特征无关）。
- Iwaniec 1997（Poincaré 级数、展开与 Petersson 公式）；Gan–Gross–Prasad 2012（Bessel 子群与 Bessel 周期）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`BesselId`、`LinkDIV_at`）；`Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean`（`D7.besS`、`D7.BuRational`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/KerJoinS.lean`（`KerJoinS`、`besselId_of_joins`）；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/AdmissibleOfTransported.lean`（`kernelJoin_of_multiplicity`）；`Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfHypotheses.lean`（`MIDat`、`MIid`、`AuNZ`）；`Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfUnitHypotheses.lean`（`MIUnit2`、`MIstar2`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2AtRealisation.lean`（`miStar2_at_realisation_alt`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/MiStar2OfFamilies.lean`（`miStar2_of_bot_lev_fam_served_puNZ`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/JointOfFamAllQ.lean`（`joint_of_famAllQ_alt`）；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean`（`MainX`）；`Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/FormsAtZero.lean`（`JointCondition`、`BottomRelation`、`PairingFormCondition`）；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean`（`DcPtG`）；`Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ChKerCCongr.lean`（`face_pt`，证明未读）；`Formalism/LocalToGlobal/Divisibility/RecBridge.lean`（`linkDIV_at_words`）。
- 数值：\(10!/(4\pi)^{11}\) 直接计算；Kloosterman 和对 \(c'<400\) 求和。
