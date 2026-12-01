写给复乘、椭圆曲线与形式群方向的读者。这一块计算 CM 椭圆曲线的 theta 函数的导数在不分裂的素数（即惰性的素数与 \(d\)）处的可除性：在一条曲线上由形式群的高给出，在许多变量与许多位上由一个计数给出，结果以 \(\log p\) 为权求和恰好是素数和；并且这个可除性在所有素数处同时可以达到。除了经典的部分，本书目前只读了这一块的陈述。

## 这一块证明了什么

记号见[导言](#/expert-intro)。对素数 \(p\)，令 \(q_p=p^2\)（\(p\) 惰性）、否则 \(q_p=p\)；\(\pi_p=\sqrt{-d}\)（\(p=d\)）、否则 \(\pi_p=p\)；\(v\) 是 \(\mathbb C_p\) 的赋值，\(v(p)=1\)。令
\[
\rho_p=\frac{v(\pi_p)}{q_p-1},\qquad\gamma_p=\frac1{p-1}-\rho_p=v(\pi_p)\sum_{e\in I_p}p^{-e},
\]
其中 \(I_p\) 在 \(p\) 惰性时是正奇数的集合，在 \(p=d\) 时是全体正整数，在 \(p\) 分裂时是空集。所以 \(\gamma_p\) 在分裂、惰性、分歧时分别是 \(0\)、\(p/(p^2-1)\)、\(1/(2p-2)\)：它是每阶导数在 \(p\) 处净得的可除指数。

*一条曲线。* **CM 格**是对 \(\mathcal O_K\) 的乘法稳定的格 \(\Lambda\subset\mathbb C\)，带一个适当的二阶点 \(t\)；它的 theta 函数 \(\theta\) 是 \(\sigma\) 函数在 \(t\) 处的扭平移，规范化为 \(\theta(0)=1\)，令 \(g=-\log\theta\)。记 \(\mathcal R\) 为曲线的参数 \(y\) 的整系数幂级数之环。

**定理 1（Frobenius 同余）。** 设 \(p\) 不分裂，\(\pi=\pi_p\)，\(q=q_p\)。则有 \(H,H'\in\mathcal R\)，使 \(\theta(\pi z)=\theta(z)^q(1+\pi H)\)，\(q\,g(z)-g(\pi z)=\pi H'\)（[[frobenius-congruence-theta]]）{{status:statement}}。

**定理 2（一条曲线上的指数）。** 设 \(p\) 不分裂。有 \(|\varpi|=p^{-\rho_p}\) 的 \(\varpi\in\mathbb C_p\)、整系数级数 \(W\) 与 \(\Xi\)（\(\Xi(0)=0\)）以及 \(\lambda_{ej}\in\mathcal O\)，使
\[
\theta(\varpi z)=W\exp\Bigl(\frac{\varpi^{p+1}}p\,\Xi\Bigr),\qquad \Xi\equiv\sum_{e\in I_p^\circ}\sum_{j\ge0}\lambda_{ej}\,z^{(p^e+1)p^j}\pmod{\pi_p};
\]
\(p\) 惰性时，奇数 \(e\) 的 \(\lambda_{e0}\) 是单位（[[exponent-on-one-curve]]）{{status:statement}}。这里 \(I_p^\circ\) 在 \(p=d\) 时还包含 \(e=0\)。

*许多变量。* 证明中的级数定义在 \(E\) 的全部无穷位 \(\tau\in\Phi\) 上，每个位上一个矩阵变量 \(z_\tau\)。**耦合**把位 \(\tau\) 与位 \(-p^e\tau\) 配对：\(\Gamma_e=\sum_{\tau,i}z_{\tau,i}^{\,p^e}z_{-p^e\tau,i}\)；级数 \(F\) 有**标准形**，是指 \(F(\varpi z)=W\exp\bigl(\tfrac{\varpi^{p+1}}p\sum_{e,j}\lambda_{ej}\Gamma_e^{\,p^j}\bigr)\)，\(W\) 整（[[couplings-normal-form]]）。沿一个 Young 图在每个位上取子式之积 \(P\)，\(P(\partial)F(0)\) 称为 \(F\) 的 **jet**（[[jets]]）。

**定理 3（计数）。** 设 \(p\) 不分裂，\(F\) 有标准形。则对每个子式之积 \(P\)，
\[
v\bigl(P(\partial)F(0)\bigr)\ge D_p(\kappa)-fN^3\bigl(1+\log_p\max(B,1)\bigr),
\]
其中 \(B\) 是 \(P\) 的次数，\(N\) 是行数，**预言的可除性** \(D_p(\kappa)\) 是 \(v(\pi_p)\) 乘以在位 \(\tau\) 与 \(e\in I_p\) 上求和的斜坡 \(\bigl(a_\tau/p^e-a_{\tau'}-a'_{\tau'}\bigr)_++\bigl(l_\tau/p^e-l_{\tau'}\bigr)_+-a'_\tau/p^e\)（\(\tau'=-p^e\tau\)，\(a,a',l\) 是图在各位上的列数与格数），\(p=d\) 时另有一项修正（[[derivative-count]]）{{status:statement}}。

用于数据时，各位的阶由权 \(\kappa\) 给定，预言的可除性就是**局部素数和** \(s_p(y,\tau)=v(\pi_p)\sum_{e\in I_p}\bigl(y/p^e-\kappa(-p^e\tau)\bigr)_+\)，而 \(2\sum_p\log p\;s_p(y,\tau)\) 正是素数和 \(s_{\mathrm{fin}}(y,\tau)\)（截到 \(p^e\le a\)）。这一步是初等的：\(\Lambda(p^e)(1-\chi_d(p^e))=2\log p\cdot v(\pi_p)\,[e\in I_p]\)。

**定理 4（标准数据的可除性）。** 标准数据（由整真空构成的一类 theta 数据）的 jet 满足同样的下界；带标记的位与电荷 \(w\) 时，jet 的赋值加上 \(|w|\) 至少是 \(D_p(\kappa^\circ)+\gamma_p(B-B^\circ)\) 减去同样的误差，\(\kappa^\circ\) 是去掉标记位上高为一的列后的图（[[standard-data]]，[[integral-vacuum]]）{{status:statement}}。

**定理 5（可除性可以达到）。** 设 \(\kappa(\tau)\le l_\tau\le\kappa(\tau)+x^{42}\)。有 \(t\in\mathbb C^\times\)，对 \(\mathbb C\) 的每个自同构 \(\sigma\) 满足 \(|\sigma(t)|\le\exp(fmb/k)\)，使对每个素数 \(p\) 与每个 \(p\) 进位，对某个模 \(\pi_M\) 的类，真空的某个总阶为 \(l\) 的系数，乘以 \(\prod_\tau l_\tau!\) 与真空常数的 \(12\) 次幂再除以 \(t\)，赋值至多为 \(S_p=\sum_\sigma s_p(\kappa(\sigma),\sigma)\)（[[bound-attained]]）{{status:statement}}。

所以局部素数和既是可除性的下界（定理 3、4），在所有素数处同时也是上界（定理 5），只差一个高度至多 \(fmb/k\) 的公共因子。

## 与其他块的接口

它从[解析数论](#/expert-analytic)一块拿：素数和 \(s_{\mathrm{fin}}\) 的定义、域 \(E=K(\zeta_{q_1})\) 与它的位、权 \(\kappa\) 与配对规则 \(\tau\mapsto-p^e\tau\)。它从背景库拿 CM 曲线的经典事实（见下节）。

它交给[酉群与 theta 对应](#/expert-unitary-theta)一块的定理 A：复合提升的值是标准数据的 jet 的组合，所以定理 3、4 给出复合提升在每个素数处的可除性（增益 \(g_p\)，由局部素数和算出）。它交给定理 C：定理 5 说可除性不会更多，这用于界定一次提升的代价时的“检验形式”（[[twisted-value-heights]]）。它还给出大小一侧的周期：\(\Omega=\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_d)\bigr)\,2\pi/\mathrm{rd}_E\)，其中的常数在大小与期望的素数和之间相消（[[cm-mean-period]]）。

## 用到的标准结果

- CM 曲线在惰性素数处的超奇异约化与高为 \(2\) 的形式群；Lubin–Tate 型的函数方程推出的归纳（[[complex-multiplication]]，[[formal-groups-height]]）{{status:classical}}。
- CM 曲线的经典事实，用于一个与 \(d\) 相配的格：Weierstrass 方程 \(y^2+a_1xy=x^3+x\)，群律与同源在参数 \(y\) 上的整性，形式参数（[[cm-formal-group-integral]]）{{status:classical}}。
- 复乘的主定理，不含互反律：只证明共轭格是 \(\Omega\mathfrak c^2/N(\mathfrak c)\)，以及一个有限阿代尔描述 Galois 对 theta 的挠点平移的作用；这个阿代尔没有与 Artin 映射等同，也没有证明它是单位（[[lit-main-theorem-cm-j]]）{{status:classical}}。
- Lerch 与 Chowla–Selberg 的公式，形式是：判别式为素数且 \(2\) 分裂，理想类上的几何平均只用 \(\tfrac{L'}L(1,\chi)\) 表示，不用 \(\Gamma\) 值（[[chowla-selberg-formula]]，[[kronecker-limit-formula]]）{{status:classical}}。
- 判别式为素数的虚二次域的类数是奇数；\(d\equiv7\pmod8\) 时 Weber 不变量是整的；Siegel 函数在挠点处的整性；sigma 与 theta 函数的加法与倍角公式（[[sigma-theta-functions]]）{{status:classical}}。
- 单条曲线上导数可除性的极限：对每个 \(n\)，\(\mathcal R\) 中有级数 \(G\)，使 \(v\bigl(G^{(n)}(0)\bigr)\le\gamma_pn\) {{status:classical}}。

## 看起来新的地方

单条曲线上的可除性有先例：文件头列出关于可除性与 Cartier 对偶、超奇异情形的 Bernoulli–Hurwitz 数以及 \(p\) 进 sigma 函数的收敛半径的工作（见出处）。新的是许多变量的部分：耦合 \(\Gamma_e\) 把不同的位配对，jet 沿子式之积而不是沿单个变量，预言的可除性按位求和恰好成为截断在权 \(\kappa\) 处的斜坡，并且下界在所有素数处同时达到，公共因子的高度受控。

## 从哪里读起

背景在[椭圆曲线、复乘与 theta 函数](#/book/i-bg-cm)（第 27 章），然后依次是[域 E 在一个素数处](#/book/d-field)（第 28 章）、[CM 曲线的 theta 函数在非分裂素数处](#/book/d-curve)（第 29 章）、[耦合、标准形与计数](#/book/d-count)（第 30 章）、[整真空与标准数据](#/book/d-vacuum)（第 31 章）、[可除性是紧的](#/book/d-sharp)（第 32 章）。一维的模型是双纽线正弦（[[gram-determinant-squeeze]]，命题 6 与定理 7）；[计算一栏](#/computations?at=formal-group-valuation)在两条 CM 曲线上算出了高为 \(2\) 的界。

## 还没有可读证明的步骤

这一块的各步，习题讲义照录而不证：一条曲线上的 Frobenius 同余与指数（定理 1、2），标准数据的 theta 积分解与 jet 的整性，带电荷的计数（定理 3、4）及其一般步骤中的三个事实，可除性可以达到（定理 5）及其中“六份”与“十二份”拷贝的界。主线文本第二部分逐条写出了它们的证明，所用的背景结果是 CM 曲线的经典事实。计数定理的证明中模 \(p\) 的那一步只用两行写出，它由前面已经证明的两条命题（标准形的规则与新方向）推出。所以这一块没有列入[待读清单](#/expert-questions)的条目。主线文本中计数的证明，本书对照代码精读过（[[mainline-text]]），其余证明还没有；本书相应的页面目前只读了陈述。

双纽线导数的可除指数 \(\lfloor ap/(p^2-1)\rfloor\)（[[gram-determinant-squeeze]]，定理 7）只用作例子，不在证明链中，本书没有核对过它的证明。

## 出处

- Lean，提交 `72fead10`：`New.CMLattice.exists_rescale_theta_eq_pow_mul_one_add_smul`（定理 1），`New.CMLattice.exists_exponent_tsum`（定理 2），`New.HasNormalForm`、`New.coupling`、`New.Parameters.norm_jet_minorProd_le_of_hasNormalForm`（定理 3），`New.Parameters.norm_jet_minorProd_jetSeries_le`（定理 4），`New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff`（定理 5），`New.Data.localPrimeSum`，`New.gammaPrime`，`New.CMLattice.katz_divisibility_limit`。
- 文件头的文献说明：`New/Derivatives/Divisibility/Count.lean`（Katz 1981；Chellali 1990；Fujiwara 1988；Bannai–Kobayashi–Yasuda 2017），`New/Derivatives/Sharpness/BoundAttained.lean`（Bannai–Kobayashi 2006、2016；Schneider–Teitelbaum 2001），`Lib/CM/ChowlaSelberg.lean`（Chowla–Selberg 1967；Gross；Shimura 1971；Milne 2020）。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），第二部分 §§10–14：§11.1（\(q_p,\pi_p,\rho_p,\gamma_p\) 的定义），定理 11.4（第 47 页），定理 11.8（第 50 页），定理 12.12（第 57 页），定理 13.21（第 68 页），定理 14.11（第 77 页）；附录 B 的 CM 部分（定理 B.21、B.22，第 466 页）。
- 单条曲线上可除性的极限归于 Katz（主线文本 §14.1）。
- 照录而未证的清单：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)），总览“What is taken on trust”一节，第八部分。
