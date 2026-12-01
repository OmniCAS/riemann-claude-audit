## 内容

### 定义

设 \(E/F\) 是 CM 扩张，\(X_0,X_1,\dots,X_m\) 是 \(E\) 上维数递增的一串空间，相邻两个构成酉对偶对 \((U(X_{j-1}),U(X_j))\)（Hermite 空间与斜 Hermite 空间交替出现；也可以把其中一个的型乘以纯虚数，[[reductive-dual-pairs]]）。对每一步取 Schwartz 函数 \(\phi_j\)，得到整体 theta 提升 \(\theta_j=\theta_{\phi_j}\)，它把 \(U(X_{j-1})\) 上的自守形式送到 \(U(X_j)\) 上的自守形式（[[global-theta-lift]]）。**迭代 theta 提升**是复合
\[
\theta_m\circ\theta_{m-1}\circ\cdots\circ\theta_1 .
\]
经典的情形是每一步都沿一个 Witt 塔向上：\(X_j\) 由与 \(X_{j-1}\) 成对偶的那一类空间的某个各向异性空间添加若干双曲平面得到。Rallis 的塔理论说明每一步何时非零、何时给出尖形式，在稳定范围内每一步都非零（[[theta-towers-stable-range]]）。

若各 \(X_j\) 全定号，每个 \(U(X_j)\) 上的形式是第 \(j\) 层格类 \(L^{(j)}_1,L^{(j)}_2,\dots\) 上的函数，第 \(j\) 步是有限和
\[
(\theta_j\varphi)(L')=\sum_i\frac1{|\Gamma^{(j-1)}_i|}\,K_j\bigl(L^{(j-1)}_i,L'\bigr)\bigl(\varphi(L^{(j-1)}_i)\bigr),
\]
其中 \(\Gamma^{(j-1)}_i\) 是格的自同构群，核 \(K_j(L,L')\) 由格对 \((L,L')\) 的 theta 函数在原点的导数给出。所以迭代提升就是矩阵之积，中间夹着对角矩阵 \(\operatorname{diag}(1/|\Gamma_i|)\)；相邻两步共用同一个中间指标集。

### 在表示上的效果

按 Adams 猜想描述的图景（在许多情形已经证明），把 \(U(n)\) 的表示 \(\pi\) 提升到维数更大的 \(U(n+r)\)，若提升非零，它的 Arthur 参数是 \(\pi\) 的参数（用一个特征扭过）再添一块 \(\mu\boxtimes S_r\)，\(S_r\) 是 \(\mathrm{SL}_2\) 的 \(r\) 维不可约表示。在分裂位处，这一块就是局部提升在 Satake 参数中添上的长为 \(r\) 的一段（[[local-theta-correspondence]]）。迭代 \(m\) 次，就添上 \(m\) 块。

### 可除性相加

命题。设 \(T_j\colon M_{j-1}\otimes\mathbb Q\to M_j\otimes\mathbb Q\)（\(j=1,\dots,m\)）是线性映射，\(\Lambda_j\subset M_j\otimes\mathbb Q\) 是格，\(p\) 是素数。若 \(T_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) 对每个 \(j\) 成立，则
\[
T_m\circ\cdots\circ T_1(\Lambda_0)\subset p^{e_1+\cdots+e_m}\Lambda_m .
\]

证明：对 \(m\) 归纳，\(T_m(T_{m-1}\cdots T_1\Lambda_0)\subset T_m(p^{e_1+\dots+e_{m-1}}\Lambda_{m-1})\subset p^{e_1+\dots+e_m}\Lambda_m\)。∎

要点在于前一步的目标格就是后一步的源格。若在两步之间插入 Hecke 算子，要减去它们的分母。复合 \(m\) 次的可除性是单次的 \(m\) 倍，这是整数上“函数消失到 \(m\) 阶”的类比。

### 主线中的两条链

主线有两条由 theta 提升组成的链，二者由 seesaw 恒等式联系（[[seesaw-identity]]）。

**下链** \(\iota_\vartheta\colon Y_0\to Y_1\to\dots\to Y_m\)。\(Y_0\) 是 \(X_0\) 加上 \(\varrho\) 个双曲平面与一条范数为 \(-N\) 的直线，\(Y_j\) 的秩是 \(r+jt\)，有 \(\lfloor(m-j)/2\rfloor\) 个负号，所以 \(j\le m-2\) 时不定，\(Y_{m-1}\) 与 \(Y_m\) 全定（[[spaces-x-y-w-v]]）。每一步是整体 theta 提升，即对 \([U(Y_j)]\) 的积分，Weil 表示用 \(U(1)\) 的特征扭，其中有扭 \(\vartheta\) 的幂，并除以层的指标作规范化（[[lift-chain]]）。下链作用在 \(Y_0\) 上的目标形式上。

**复合提升** \(B_\vartheta\)。定空间 \(X_0\subset X_1\subset\dots\subset X_m\) 的秩是 \(n_j=k+j(t+1)\)。每一步是上面形状的有限和，核是格对的 theta 函数在原点的导数与 Schur 多项式的配对；主线证明，以联合调和多项式为实数据的解析 theta 提升等于一个常数（可能为零）除以层的指标再乘以这个有限和，所以每一步都是 theta 提升（[[definite-theta-kernels]]）。相邻两步成对地粘合成双提升；\(m\) 步的链，以一个链数据（有限个平移的真空的组合）为数据，限制到余维 \(1\) 的 \(Y_m\subset X_m\)，再乘以 \(\bar\pi_N\) 的共轭的幂，就是复合提升（[[composite-lift]]）。它作用在 \(X_0\) 上的源形式上。

可除性相加在主线中的形式是：在每个非分裂素数 \(p<x_1\) 处，复合提升要被 \(p\) 的一个由素数和给出的幂整除；每次提升可能损失一点可除性，在一个稀疏集之外的素数处，整条链在一个余长度很小的子模上得到预期的幂，误差约为一次提升的损失（[[local-divisibility]]）。主线不用 Arthur 参数的语言。

## 例子

秩。取 \(r=3\)、\(m=2\)，于是 \(k=r+1-m=2\)，\(t=5r=15\)。定空间的秩是 \(n_0,n_1,n_2=2,18,34\)，下链的秩是 \(3,18,33\)。第一步 \(18\ge2\cdot2+2\)，在每个有限位处稳定；第二步 \(34<2\cdot18\)，在任何有限位处都不稳定；一般地 \(j\ge2\) 时 \(n_j<2n_{j-1}\)（[[theta-towers-stable-range]]）。在主线实际取的尺度下，\(m\) 在 \([\sqrt x,2\sqrt x]\) 中，\(r\) 在 \([x^5,3x^5]\) 中，\(k\) 在 \([r/2,r]\) 中（[[sizes-of-data]]）。

两步的矩阵。设第 \(0\) 层有两个类 \(L_1,L_2\)，自同构群的阶为 \(2\) 与 \(6\)；第 \(1\) 层只有一个类 \(M\)，阶为 \(4\)；第 \(2\) 层只有一个类 \(N\)；核都是数。则
\[
(\theta_2\theta_1\varphi)(N)=\tfrac14\,K_2(M,N)\Bigl(\tfrac12\,K_1(L_1,M)\,\varphi(L_1)+\tfrac16\,K_1(L_2,M)\,\varphi(L_2)\Bigr).
\]
若素数 \(p\ge5\) 满足 \(p^{e_1}\mid K_1(L_i,M)\)、\(p^{e_2}\mid K_2(M,N)\)，则复合的两个系数都被 \(p^{e_1+e_2}\) 整除；权 \(\tfrac12,\tfrac16,\tfrac14\) 在 \(p\) 处是单位，不影响可除性。若核都是 \(0\)，复合恒为零而有限和的形状不变：仅凭形状，链可以是平凡的。seesaw 恒等式也不断言复合提升不为零（[[seesaw-identity]]）。

## 在本问题中的作用

迭代提升是定理 A 的核心。目标形式空间里的 Poincaré 级数经下链提升到 \(Y_m\)，seesaw 恒等式把结果写成源形式的复合提升的非零常数倍（[[seesaw-identity]]）；复合提升在每个素数处的可除性给出指标的上界，它的大小给出短的提升（[[local-divisibility]]、[[proof-of-theorem-a]]）。在下界一侧，下链在目标形式上的 Gram 算子 \(\iota_\vartheta^*\iota_\vartheta\) 是 \(m\) 个单次提升的 Rallis 级数之积，乘以 \(m(m-1)/2\) 对提升上的 Hecke 值之比、\(\vartheta\) 的模的范数的一个幂与一个常数；一次提升的范数由 Rallis 内积公式与 Hecke \(L\) 值控制（[[chain-norm-factorisation]]、[[cost-of-one-lift]]）。链长 \(m\) 取在 \([\sqrt x,2\sqrt x]\) 中，它扮演 Stepanov 方法中消失阶的角色：主量随 \(m\) 增长并在两边相消，余项乘以 \(m\) 后被界住，除以 \(m\ge\sqrt x\) 就得到指数 \(\tfrac12\)（[[stepanov-method]]、[[main-inequality]]）。

## 出处

- Rallis 1984（沿塔的提升）；Adams 1989（Arthur 参数在 theta 提升下的变化的猜想）；Mœglin 2011（Adams 猜想的证明）；Kudla 1996；Gross 1999。
- Lean（提交 `72fead10`）：`New/UpperBound/Objects/RowChain.lean`（`New.Data.liftY`、`New.Data.lowerChainUpTo`、`New.Data.lowerChain`：下链）；`New/UpperBound/Objects/LiftChains.lean`（`New.chain`）；`New/UpperBound/Objects/Columns.lean`（`New.Data.IsChainDatum`、`New.Data.compositeLift`）；`Lib/Weil/CompactLift/DefiniteThetaLift.lean`（`New.exists_lift_ofAlgForm_eq_smul`、`New.isThetaLift_thetaKernel`）；`New/UpperBound/Divisibility/LocalDivisibility.lean`（复合提升在每个素数处的可除性）。
- Liu，*The Rhythm of Primes*，§16，第 90–97 页（命题 16.1、定义 16.6、命题 16.9）；§19，第 123 页起；附录 B.12，第 468 页。
