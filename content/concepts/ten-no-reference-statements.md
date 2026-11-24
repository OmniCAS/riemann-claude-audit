## 陈述

一份逐步给出代码位置的导读列出链上十条陈述，作者对它们不知道任何文献：它们在归档中有证明，在已发表的文献中找不到对应。这是“新数学在哪里”最好的单一清单。下面按原表的顺序给出每一条的精确陈述、路线把它用在哪里，以及本书讲它的页面；记号都取自那些页面。每一条都是代码中的定理，这里写出的是它的陈述；除第 1 条外，书中没有它们完整的书面证明。

### 1. 2 幂分圆塔上“可除性不超过大小”变成平滑素数和的界

宿主域的 Galois 群是 \(\mathcal G=(\mathbb Z/2)^2\times H\)，\(|H|\) 是 \(2\) 的大幂。两步合起来是这一条。其一是平衡恒等式：在宿主事实之下，对任意常数 \(\ell(\psi)\)、\(a>0\)、\(t\in H\) 与 \(w\colon\Phi\to(0,\infty)\)，
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]
其二是由此到单点的不等式：在宿主条件与核心假设 (K1)–(K8) 之下，存在与宿主无关的 \(x_1\)，使 \(x\ge x_1\) 时
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]
路线用它得到 \(G_\psi\) 的单侧窗口界，再由带窗口的 Landau 判据排除零点。见 [[balance-identity]]、[[core-inequality]] 与 [[window-inequality-at-point]]；导读说没有文献的是整个推导，单个的引理是初等的。

### 2. 非拟分裂酉群上 theta 积分成比例

设 \(V\)、\(V'\)、\(W\) 是秩为 \(a\)、\(a'\)、\(a+a'\) 的 Hermite 与斜 Hermite 空间，号差分别为 \((a-p,p)\)、\((q,a'-q)\)、\((a+a'-p-q,p+q)\)，\(a'<a\)，\(a+a'\) 为偶数，\(2(p+q)+1<a'\) 且 \(2(p+q)+1<\tfrac{a-a'}2\)。则存在唯一的 \(c\ne0\)，使对一切匹配的 Schwartz 函数有 \(I(\Phi)=c\,I'(\Phi')\)，两边都是 \(U(W)(\mathbb A)\) 上的函数；从 \(V'\) 与 \(W\) 中去掉一个双曲平面时，常数满足 \(c\cdot L^{S_0}\bigl(\tfrac{a-b}2,\nu\bigr)=u\cdot c_1\)。路线在记录的构造中用它比较来自两个空间的 theta 积分；它经由一条局部匹配的陈述进入最终定理的输入。见 [[theta-integral-agreement]]。

### 3. 沿整条链的 seesaw 恒等式

对记录一侧的 theta 链、第 \(m\) 层的连续自守形式 \(F\) 与第 \(0\) 层 Bessel 子群上的形式 \(\varphi\)，\(F\) 的列周期沿链的迭代积分等于下降形式的 Bessel 周期：
\[
\operatorname{Iter}\bigl(\operatorname{colPer}(F,\varphi)\bigr)=\mathcal P_B\bigl(\operatorname{down}(F),\varphi\bigr),
\]
并且第 \(m\) 层周期之间的线性关系搬运为第 \(0\) 层 Bessel 周期之间同样的关系。路线用前者把迭代提升的 Bessel 周期写成列周期的迭代积分，用后者把关系从链顶搬到链底。见 [[seesaw-along-chain]]。

### 4. 惰性素数处修正 theta 核的整性

设 \(p\ge5\) 在 \(K\) 中惰性。在一个 Frobenius 轨道上，从第 \(j\) 层到第 \(j+1\) 层的提升核可以写成 \(\Theta=\exp(-\Upsilon)\,U\)，其中 \(U\) 的系数 \(p\) 整，\(\Upsilon\) 由形式群上的上边缘配对给出；在对数为 \(\sum_jx^{p^{2j}}/p^j\) 的参数中，配对有只含奇数次移位的范式。陈述对 CM 域的任意次数与链的每一层断言这一点；一条曲线、一个变量的情形是已知的。路线用它证明实际周期被格的理想整除，即带核的可除性链接条件。见 [[theta-kernel-integrality-inert]]。

### 5. 不同提升链之间的近正交（Theorem S）

存在 \(x_0\)，使对 \(x\ge x_0\) 与尺度 \(x\) 处的每个成员，有 \(\eta_0,\eta_1,\sqrt{e_0}\le\exp(-x^{\varepsilon/8})\)：只要每个词满足 \(C_0^{-1}\le d_u\Gamma_P^2/D_\ast\le C_0\)，就有
\[
\|K_{uu'}\|_{\mathrm{HS}}^2\le(1+\eta_0)\frac{d_ud_{u'}}{D_\ast}\ (u\ne u'),\qquad \|K_{uu}-1\|_{\mathrm{HS}}^2\le e_0\,d_u,\qquad D\le(1+\eta_1)D_\ast ,
\]
其中退化轨道已经去掉。路线用它作链接条件 (LS)，给出框架定理的假设。见 [[near-orthogonality-theorem-s]]。

### 6. 一个词全部 \(m\) 次提升的代价界

一个词与自身的核的轨道展开中，每一项对应一个“点”。对一般项中不变量与向量都非零的点构成的任意有限集 \(S\) 与任意整数 \(A\ge0\)，
\[
\sum_{\gamma\in S}\mathrm{wt}(\gamma)\,n(\gamma)\bigl(N_G(\gamma)N_D(\gamma)\bigr)^{A(r_S+1)^2}J(\gamma)\le b^{C_Bm^5f}\,I_{\mathrm{re}},
\]
\(C_B\ge0\) 只依赖于 \(A\) 与几个固定常数；左边各量是无穷位处的显式乘积，\(J(\gamma)\) 是附于 \(\gamma\) 的一个算子的 Hilbert–Schmidt 范数平方。路线用它界定近正交中每个词的对角项；因子 \(m^5\) 就是常数 \(\Gamma_P\) 中 \(m^5\) 的来源之一。见 [[near-orthogonality-theorem-s]]。

### 7. 扭位处整性的损失由 \(\text{Ш}\) 的长度控制

对构造中的族，有常数 \(C,x_0\)：对 \(x\ge x_0\)、满足有限性条件的每个成员与每次提升 \(j\)，只要级数 \(V=\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}\text{Ш}_\ell(E,e)\) 收敛，加权损失就满足
\[
\bar\eta_j\le d_{Z,0}(j)\Bigl(C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)+V\Bigr).
\]
这是链接条件 (LN)。路线用它与 \(\text{Ш}\) 窗口界一起得到缺陷界，进入可除性链接条件。见 [[loss-at-twisted-places]]。

### 8. 号差 \((p,q)\) 的平均高度下界

对 \(q\ge1\)、\(p\ge2q+1\)、坏素数至多 \(4f(p+q)^2\) 个、带间隙的权 \(u\) 与相对 \(u\) 足够大的素数截断 \(B\ge128\)，
\[
\frac1{\#\mathrm{Comp}}\sum_c\widehat h_{B,c}(u)\ge-C\Bigl[\Bigl(\log(B\operatorname{rd}_E)+\Bigl|\frac{L'}L(1,\chi_{-d})\Bigr|\Bigr)\ell^1(u)+q\,\mathrm{spread}(u)\Bigr],
\]
\(C\) 与域、水平、权都无关。\(q=1\) 时有精确的公式，没有文献的是 \(q\ge2\) 的情形。路线用它得到尖点形式格的协体积界。见 [[cusp-form-covolume-bound]]。

### 9. 关于模数与扭为多项式的加部界

对每个数域 \(K\) 有常数 \(c_5,A\)：对 \(e\)、\(N\)、子群 \(H\subseteq(\mathbb Z/N)^\times\)、两个不同的不整除 \(30N|d_K|\) 的素数 \(p,p'\)，以及每个满足情形 I 条件的有限素数集 \(L\)，
\[
\sum_{\ell\in L}\log\ell\sum_{\ker\eta=H}V(e,\eta)\le2c_5\,\varphi\bigl([(\mathbb Z/N)^\times:H]\bigr)\,(N(e+1))^A\,(\log p+\log p').
\]
路线把特征按核分组，由它得到加部的计数 (CI)，即 \(\text{Ш}\) 窗口界中加部的主要情形。见 [[one-character-congruence-oc]] 与 [[plus-part-bound-p]]。

### 10. \(H^2\) 的有效有限性

存在绝对常数 \(C_K\)，使对每个素数 \(\ell\)、每个含 \(\mu_\ell\)（\(\ell=2\) 时含 \(\mu_4\)）的全复数域 \(L\) 与每个 \(e\ge1\)，
\[
\log\#H^2\bigl(G_{L,S_\ell},\mathbb Z_\ell(e+1)\bigr)\le(2|d_L|)^{(2e[L:\mathbb Q])^{C_K}} .
\]
因为 \(\mu_\ell\subset L\)，它只涉及 \(\ell\le[L:\mathbb Q]+1\)，正是已知的有效界不覆盖的小素数范围。路线用它得到 \(\text{Ш}\) 窗口界的窗口，以及加部的计数 I、II、III、V。见 [[effective-finiteness-k]]。

## 证据与范围

| 条 | 代码中的声明 | 路线用于 | 本书的页面 | 书中的状态 |
|---|---|---|---|---|
| 1 | `ch_balance`、`core_gm` | \(G_\psi\) 的窗口界 | [[balance-identity]]、[[window-inequality-at-point]] | 以 (K1)–(K8) 为假设，书中给出完整证明 |
| 2 | `ThetaIntegralsAgree` | 记录中两个 theta 积分的比较 | [[theta-integral-agreement]] | 未追踪 |
| 3 | `unfoldings_of_chain`、`iter_colPer`、`MainX` | 迭代周期与关系的搬运 | [[seesaw-along-chain]] | 文字重构，止于 PC-4 |
| 4 | `IntInert` | 带核的可除性链接条件 | [[theta-kernel-integrality-inert]] | 未追踪 |
| 5 | `TheoremSSelected` | 链接条件 (LS) | [[near-orthogonality-theorem-s]] | 未追踪，止于 PC-5 |
| 6 | `StepThmBG` | 近正交的对角项 | [[near-orthogonality-theorem-s]] | 只读到陈述 |
| 7 | `LinkN` | 缺陷界与可除性链接条件 | [[loss-at-twisted-places]] | 文字重构，止于 PC-3 |
| 8 | `VolumeTheoremX` | 协体积界 | [[cusp-form-covolume-bound]] | 未追踪，止于 PC-1、PC-2 |
| 9 | `CorGK` | 加部的计数 (CI) | [[one-character-congruence-oc]] | 未追踪 |
| 10 | `lemmaK` | \(\text{Ш}\) 窗口界的窗口与加部的计数 | [[effective-finiteness-k]] | 未追踪 |

本书在归档中找到了这十条所对应的全部声明，并在各页读了它们的陈述。第 6 条另外核对了它在证明中的位置：它是行主项那条推导的一个假设，属于近正交一侧，不属于周期映射的高度。“找不到文献”是导读作者的判断，本书没有另做文献检索；其中第 1 条的各个引理是初等的，导读说没有先例的是整条推导。

除这十条外，端到端的那份重构说，另有三个想法它没有找到先例：用一条 theta 提升链代替重数（[[iterated-lifts-multiplicity-idea]]；它认为最接近的先例是对 theta 提升塔的研究），链长的选取 \(m\approx x^{1/2}\)，它让误差 \(x/m\) 与 \(m\) 平衡（[[three-error-shapes]]），以及 Vandiver 猜想的那个弱形式（[[vandiver-weakening-idea]]）。只做 \(\zeta\) 的导读还把 Galois 上同调一步中的另外几条陈述暂时标为可能是新的，它明说没有做文献检索。

## 在本问题中的作用

如果这条路线成立，新的数学主要就在这十条与上面三个想法里；其余部分是经典结果，或经典结果的特例与变形（[[argument-architecture]]）。它们也是核验最需要的地方：每一条都要有常规的数学证明，并与形式证明对照、交付审稿（[[open-questions]]）。十条之中，书中给出完整证明的只有第 1 条；第 3、5、7、8 条的证明停在未读的内部包上（[[internal-packages-overview]]）。

## 出处

- paper-jaswal-zenodo 表 1（十条陈述、声明名与各自的用处），Remark 3.7（第 1 条：没有文献的是整个推导），§4.3–4.5、§5、§5.2（各条的陈述），§4.5（第 6 条的陈述与它在对角项中的作用）。
- 三个没有先例的想法：paper-adriazola-route §1 引言的末段；它把提升塔的研究（Rallis 1984）列为最接近的先例。Galois 上同调一步中暂时标为新的陈述：paper-rubinstein-zeta §III.9。
- 归档（alpoge-lean-archive）：`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean`；`Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean`；`Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`；`Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean`；`Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean`；`Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean`；`Formalism/LocalToGlobal/InertKernelTheory/StatementInt.lean`；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/ThmSOwn.lean`；`Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/RootLatticeThresholds/BDataOf.lean`（`StepThmBG`）与 `Development/AbelianVarietyTheory/Proofs/FlagMeasures/RowMainEqPOfSiegelWeilConstants.lean`（它的用处）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkN`）；`Development/AutomorphicSpectrum/Statements/TowerExistence/GoodTowerExistsX.lean`；`Development/AutomorphicArithmetic/AutomorphicVarieties/UnitaryThreeGroups/KatoUse.lean`；`Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfLitN.lean`。
