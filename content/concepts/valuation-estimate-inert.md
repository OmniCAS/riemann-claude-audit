## 陈述

### 设定

设 \(p\ge5\) 在 \(K\) 中惰性，考虑 \(p\) 处的一个 Frobenius 轨道，长度 \(2\nu\)，位置 \(s\in\mathbb Z/2\nu\)，从 \(s\) 经 Frobenius 再接复共轭到达 \(s+1\)（[[host]]）。从第 \(j\) 层到第 \(j+1\) 层的核 \(\Theta\) 是各位置上 \(N_j\times N_{j+1}\) 矩阵 \(X_s\) 的元素的幂级数（[[column-chain]]）。第 \(j+1\) 层的权在位置 \(s\) 处（平移成非负）是一个 Young 图。记 \(\mathcal T\) 为**顶**的集合（带有某个顶 \(\tau\) 的权 \(a_\tau\) 的位置）；\(s\in\mathcal T\) 时 \(\alpha_s\) 是图中高为 \(1\) 的列数，否则 \(\alpha_s=0\)；\(\mathrm{cap}_s\) 是其余的列数，\(\mathrm{box}_s\) 是其余列中的格数。\(P\) 是对各位置、各列取 \(Y_sX_s\) 的子式之积（\(Y_s\) 是 \(N_j\) 阶的辅助变量矩阵，高为 \(h\) 的列给出前 \(h\) 行与选定 \(h\) 列上的子式）。对 \(s\in\mathcal T\)，\(\mathcal E(s)\) 是奇偶性与 \(s\) 不同的顶 \(s'\) 的 \(s'-s\bmod2\nu\) 的集合。记 \(\operatorname{lg}_p(0)=0\)，\(\operatorname{lg}_p(y)=\lfloor\log_py\rfloor+1\)，\(\rho=\frac1{p^2-1}\)，\(\gamma=\frac p{p^2-1}\)。

### 命题

命题（赋值估计）。设 \(\Theta=\exp(-\Upsilon)\,U\) 具有[[theta-kernel-integrality-inert]]定理 (b)、(c) 的形式。对辅助变量的一般取值，多项式 \(P(\partial_X)\Theta(0)\) 的每个系数 \(c\) 满足
\[
v_p(c)\ge\sum_{s\in\mathcal T}\ \sum_{\substack{i\ \text{奇}\\ i\notin\mathcal E(s)}}\Bigl(\frac{\alpha_s}{p^i}-\mathrm{cap}_{s+i}\Bigr)_+-\Delta,\qquad
\Delta=\sum_s\bigl(N_{j+1}\operatorname{lg}_p\alpha_s+N_jN_{j+1}\operatorname{lg}_p\mathrm{box}_s\bigr)+\sum_{s\in\mathcal T}(\operatorname{lg}_p\alpha_s)^2 .
\]
没有容量时，一个权为 \(\alpha\) 的顶贡献 \(\sum_{i\ \text{奇}}\alpha/p^i=\alpha p/(p^2-1)\)，这就是[[inert-prime-credit|信用]]。只有一个顶 \(s_0\) 时，右边的主项是 \(\sum_{h\ \text{奇}}(A/p^h-w_h)_+\)，\(A=\alpha_{s_0}\)，\(w_h\) 是在 \(s_0+h\) 处的子式个数：这就是带节点的截断信用。

损失 \(\Delta\) 有几种形状不同的写法（以数字个数计、以 \(\log_p(2a)\) 与它的平方计），它们没有逐项对齐，主项相同。代码中这一估计是对一切具有上述形式的级数的定理，在路线上以“不带算子的轨道界”的形式使用 {{status:code-review}}。

## 证明

下面按步骤写出机制；第一、二、四步是完整的初等证明，第三步与第五步以核满足 [[theta-kernel-integrality-inert]] 的形式为前提。

第一步，多变量的逆级数。设 \(\pi\) 是变量集合到自身的映射，\(L_y(X)=\sum_{e\ge0}p^{-e}X_{\pi^e(y)}^{p^{2e}}\)。它的逆 \(g\) 满足：\(g_y\) 中 \(X^n\) 的系数的赋值至少是 \(-(|n|-1)\rho\)。证明与[[formal-groups-height]]命题 2 相同：取 \(\varpi^{p^2-1}=p\)，\(L_y(\varpi X)/\varpi\) 的系数是 \(p^{e_j}\)（\(e_j\ge0\)），一次部分是 \(X_y\)，所以逆 \(G\) 是整的，\(g_y(X)=\varpi G_y(X/\varpi)\)，\(X^n\) 的系数乘以 \(\varpi^{1-|n|}\)。于是 \(U(g)\) 的系数满足 \(v\ge-|n|\rho\)；乘以 \(\kappa!\) 之后，指数是 \(|\kappa|(\tfrac1{p-1}-\rho)=|\kappa|\gamma\)，减去数字和。

第二步，量子化。设系数所在的域的赋值群是 \(\mathbb Z\)，\(N\) 被 \(p+1\) 整除，\(v(c)\ge\rho-N\rho\)，则 \(v(c)\ge\frac1{p-1}-N\rho\)。证明：写 \(k=v(c)\in\mathbb Z\)，\(N=(p+1)m\)，乘以 \(p^2-1\) 得 \((p+1)\bigl(k(p-1)+m\bigr)\ge1\)，于是整数 \(k(p-1)+m\ge1\)，即 \(k\ge\frac{1-m}{p-1}=\frac1{p-1}-N\rho\)。指数中的配对 \(\beta\) 在环面 \(X_s\mapsto\zeta^{(-1)^sp^s}X_s\)（\(\zeta\) 的阶为 \(p^{2\nu}-1\)）下不变，这是整性假设中的一款（因子 \(U\) 没有这个性质）；它迫使 \(\beta\) 以及由 \(\beta\) 构成的级数中每个单项式的次数被 \(p+1\) 整除；量子化把整性给出的权 \(\rho\) 提高到指数因子所需的 \(\frac1{p-1}\)。

第三步，指数中的配对。在整性假设下，\(\beta\) 的系数满足 \(v(c_n)\ge\frac1{p-1}-|n|\rho\)，只在**例外单项式** \(X_s^{p^a}X_{s'}^{p^{a'}}\)（\(s\) 偶、\(s'\) 奇、\(s+a=s'+a'\)，\(a+a'\) 为奇数）处少一个单位。例外单项式把相距奇数步的两个位置连起来，这就是容量进入的地方：在位置 \(s'\) 上，一个子式是列的线性函数，至多吸收一次这样的导数。

第四步，顶行的半径。设 \(A\ge0\)，\(c_j\ge0\)（\(j\) 奇），则存在 \(\omega\ge0\) 使
\[
A(\gamma-\omega)-\sum_{j\ \text{奇}}c_j\,(1-p^j\omega)_+\ \ge\ \sum_{j\ \text{奇}}\Bigl(\frac A{p^j}-c_j\Bigr)_+ ,
\]
其中只计 \(p^j\le A\) 的 \(c_j\)。证明：设 \(j_0\) 是满足 \(c_j\ge A/p^j\) 的最小奇数 \(j\)，取 \(\omega=p^{-j_0}\)（没有这样的 \(j\) 时取 \(\omega=0\)）。\(j\ge j_0\) 的项 \((1-p^j\omega)_+=0\)；\(j<j_0\) 时 \(c_j(1-p^j\omega)_+\le c_j=\min(c_j,A/p^j)\)；而 \(A\omega=A/p^{j_0}=\min(c_{j_0},A/p^{j_0})\)。用 \(\gamma A=\sum_{j\ \text{奇}}A/p^j\) 与 \(x-\min(c,x)=(x-c)_+\) 即得。\(\omega\) 是顶行变量的半径，\(c_j\) 是 \(s+j\) 处与顶行相连的变量的次数上限，它们需要半径 \((1-p^j\omega)_+\)。

第五步，其余各行与汇总。一个 Taylor 系数的界是 \(\sum_i\kappa_i(\gamma-r_i)\) 减去数字和，半径 \(r_i\) 只需在例外单项式处满足 \(p^ar_i+p^{a'}r_j\ge1\)。顶行取第四步的 \(\omega\)，其余行的半径由一个线性规划的对偶解给出；弱对偶性是初等的，长度为 \(2\) 的轨道上最优值有闭式，长度至少为 \(4\) 时要用强对偶性。逐个单项式用超度量不等式，不用相消。

### 证明的现状

第一、二、四步、弱对偶性与长度为 \(2\) 时的闭式是初等的，有完整证明。以核满足整性假设为前提，有写出的证明的是第三步、单个 Taylor 系数的界与长度为 \(2\) 的轨道上的整个估计；长度至少为 \(4\) 时还要用代码中的强对偶性，这一情形没有端到端的检验。在显式的 \(\beta\)（\(\ell=3,7,11,19\)，大小为 \(1\) 的子式）上，估计在 \(1\,041\,934\) 次比较中都成立，这是对陈述的检验，不是证明。代码中最终定理用到的顶行陈述与单系数陈述，与上面第四步和第五步的形式相容；代码里另有与第四步同形的陈述，但不在最终定理的依赖之中。从估计到格的过渡（框架与标号、位置与位的对应）没有读完（[[load-bearing-b-divisibility]]）。

## 例子

一个顶，\(p=3\)，\(A=81\)，与顶行相连的位置 \(s+1\)、\(s+3\) 上各有 \(2\) 个子式：\(c_1=c_3=2\)。\(A/3=27\)、\(A/27=3\) 都大于 \(2\)，取 \(\omega=0\)，界是 \(A\gamma-c_1-c_3=30.375-4=26.375\)，等于 \(\sum_{j\ \text{奇}}(81/3^j-c_j)_+=25+1+\tfrac13+\tfrac1{27}+\cdots\)。若 \(c_1=30>27\)，则 \(j_0=1\)，\(\omega=\tfrac13\)，界是 \(30.375-27=3.375\)：一个容量很大的相连位置吃掉一整层信用。

一个变量、没有指数因子时，第一步就是信用引理；曲线 \(y^2=x^3-x\) 的指数 \(t(z)\) 的导数在 \(a=101\) 处的 \(3\) 进指数是 \(37\)，信用是 \(37.9\)（[计算一栏](#/computations?at=formal-group-valuation)）。一个变量、指数因子含例外单项式时，代价 \(\kappa/(p+1)\) 是真实的：用最低允许赋值的 \(\beta\) 与随机的整 \(U\) 精确计算，\(\kappa=240\) 时 \(v(\kappa!\Theta_\kappa)\) 比 \(\kappa\gamma-\operatorname{lg}_p\kappa\) 低 \(57,37,28\)（\(p=3,5,7\)），与 \(240/(p+1)\) 同阶。这说明多个位置与半径的分配是必要的。对照：\(E_4\) 在 CM 点 \(i\) 处的单个 Taylor 系数，\(a\) 阶时可除性只有 \(2a/(p^2-1)\) 的速率（[[modular-forms]]）；路线中的增益来自大权重 \(\alpha_s\) 处的这一估计，而不是来自一个 CM 点上的单个导数。

## 在本问题中的作用

这一估计把信用变成格映射的可除性。在被服务的轨道上，代码还有一个改进的估计：经过目标上的一个 Hecke 算子之后，偶位置上的顶保留全部信用 \(\alpha_sp/(p^2-1)\)，不受容量与例外的影响，代价是把算子移到源上的一个显式价格（[[hecke-operators]]）。增益 \(\operatorname{gain}_j(w)\) 是由这些量（基本界、改进界、价格）写出的闭公式，代码不另外估计它。可除性沿链复合，经周期配对给出整性 \(B_u(N_u)\subset R^\vee\)，这是框架定理给出 (A3) 的前提（[[divisibility-link-condition]]、[[seven-inequalities]]）。(A1) 与 (A2) 不用这一估计：增益的链接条件在最终路径上是在全部核映射取零时证明的（[[link-condition-lg]]）。

## 出处

- paper-adriazola-route §4.5（式 (4.12)：估计与 \(\Delta\)；替换 \(X\mapsto\varpi X\) 后核为 \(\sum_ip^{-i}\mathfrak h^ig_i\)；信用与容量的计数；增益的闭公式 (4.13)），§4.4（\(E_4\) 在 \(i\) 处的 Taylor 系数）。
- paper-rubinstein-zeta §III.5（Lemma 1、Lemma 2、Lemma 3–4、Proposition 5、Lemma 6、线性规划、Theorem J，式 (III.82)–(III.97)；式 (III.91) 的计算；\(1\,041\,934\) 次比较；“证明了什么、假设了什么”），Part II §6.4（式 (6.1a) 的损失）。
- paper-jaswal-zenodo §4.4，Table 3 第 2 步（路线上的形式 \(g_0\)：容量、省略项与 \(\log_p(2a)\) 及其平方的损失）。
- alpoge-lean-archive：`Formalism/ThetaLogCoordinates/UniformThetaSubstitution/StatementGK.lean`（`KernelBoundsGeneric`）；`Formalism/ThetaLogCoordinates/UniformThetaSubstitution/FrobeniusLiftNorms/EGaussK.lean`（`kernel_bounds_generic`）；`Formalism/SharpRestriction/Divisibility/OrbitPlaces.lean`（`OrbitBoundWithoutOperator`、`EntriesAtInert`）；`Formalism/GaussJetBounds/StatementI.lean`（`ThmAOp`）；`Formalism/GaussJetBounds/GaussJetProofs/ThmAOp.lean`（`thmAOp`）；`Formalism/GaussJetBounds/GenLogInverse.lean`（`GenLogWeight`、`Quant`、`BinomExtract`、`ExpDeInv`）；`Formalism/GaussJetBounds/GaussJetProofs/OneLetterRadiusIdentity.lean`（`weightQuantization`）。
