## 定义

[[balance-identity|平衡恒等式]]对宿主 Galois 群 \(\mathcal G\) 的每个特征 \(\psi\) 引入函数
\[
G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi)\qquad(\psi\ne1),
\]
其中 \(\psi(p^i)=|I_p|^{-1}\sum_{x\in I_p}\psi(i\sigma_p+x)\) 是陪集平均，\(\ell(\psi)\) 是任意常数。这一页说明这些函数何时就是 Dirichlet \(L\) 函数的平滑 Chebyshev 函数。

设宿主满足 [[host-field-existence]] 中的 (HR1)–(HR4)，\(N=Q_Sqd\)，\(\mathrm{art}\colon(\mathbb Z/N)^\times\to\mathcal G\)。对 \(\mathcal G\) 的特征 \(\psi\)，\(\psi\circ\mathrm{art}\) 是模 \(N\) 的 Dirichlet 特征，记 \(\chi_\psi\) 为诱导它的唯一本原特征（[[primitive-character-conductor]]、[[induced-character]]）。

定义（\(\ell\) 的相容性）。称常数族 \(\ell\) 与宿主**相容**，如果对每个非平凡特征 \(\psi\)，
\[
\ell(\psi)=\frac{L'}{L}(1,\chi_\psi).
\]

把陪集平均按素数幂的分解乘起来，\(\psi(n)=\prod_{p^i\Vert n}\psi(p^i)\)（\(n\ge1\)）；\(\Lambda(n)\psi(n)\) 只在素数幂处非零，所以这与 [[balance-identity]] 中“非素数幂处取 \(0\)”的约定给出同一个 \(G^\Psi\)。

## 陈述

命题（Fourier 字典）。设宿主满足 (HR1)–(HR4)，\(I_p\) 与 \(\sigma_p\) 是惯性群与 Frobenius 元（\(\sigma_p\) 在模 \(I_p\) 的意义下确定）。对 \(\mathcal G\) 的每个特征 \(\psi\)：

(a) 对每个 \(n\ge1\)，\(\psi(n)=\chi_\psi(n)\)；特别地，\(p\) 整除 \(\chi_\psi\) 的导子当且仅当 \(\psi\) 在 \(I_p\) 上非平凡；

(b) \(\chi_\psi\) 平凡当且仅当 \(\psi\) 平凡；

(c) 若 \(\ell\) 与宿主相容，则对一切 \(y\)，\(G^\Psi(\psi,y)=\widehat G_{\chi_\psi}(y)\)，从而 \(\operatorname{Re}G^\Psi(\psi,y)=G_{\chi_\psi}(y)\)（[[smoothed-chebyshev-functions]]）；

(d) 在 \(\{0\}\times\{0\}\times A_0\) 上平凡的特征是 \(\psi_{\alpha,\beta,j}=(\alpha,\ \beta+\varepsilon_j,\ \psi_0^j)\)（\(\psi_0\) 是目标特征，\(\varepsilon_j\) 是 \(\psi_0^j\) 的奇偶性，第二个分量模 \(2\)；[[host-field-existence]] 命题 1 (v)），\(\chi_{\psi_{\alpha,\beta,j}}\) 是诱导 \((\tfrac\cdot d)^\alpha(\tfrac\cdot q)^\beta\psi_0^j\) 的本原特征，导子是 \(d^\alpha q^\beta\) 乘以 \(\psi_0^j\) 的导子。

## 证明

记 \(\chi'=\psi\circ\mathrm{art}\)，\(f\) 为它的导子；按定义，\(f\mid m\) 当且仅当 \(\chi'\) 在 \(\{u\equiv1\ (\mathrm{mod}\ m)\}\) 上平凡。两边都是完全积性的（右边因为 \(\chi_\psi\) 是 Dirichlet 特征，左边因为 \(\psi(p^i)=\psi(p)^i\)，见下），只需比较素数处的值。

(a) 设 \(p\nmid N\)。则 \(I_p=0\)，\(\sigma_p=\mathrm{art}(p)\)，\(\psi(p^i)=\psi(\mathrm{art}\,p)^i=\chi'(p)^i=\chi_\psi(p)^i\)。

设 \(p\mid N\)，\(p^v\Vert N\)。由分圆域中惯性与 Frobenius 的描述（[[host]] 命题 2 的证明），\(I_p=\mathrm{art}\{u\equiv1\ (\mathrm{mod}\ N/p^v)\}\)，\(\sigma_p=\mathrm{art}(u_p)\)，其中 \(u_p\equiv p\ (\mathrm{mod}\ N/p^v)\)，\(u_p\equiv1\ (\mathrm{mod}\ p^v)\)。陪集平均是 \(\psi(i\sigma_p)\cdot|I_p|^{-1}\sum_{x\in I_p}\psi(x)\)，由 [[character-orthogonality|正交关系]]，它在 \(\psi|_{I_p}\) 非平凡时为 \(0\)，平凡时为 \(\psi(\sigma_p)^i\)。

若 \(\psi|_{I_p}\) 非平凡，\(\chi'\) 在 \(\{u\equiv1\ (\mathrm{mod}\ N/p^v)\}\) 上非平凡，所以 \(f\nmid N/p^v\)，即 \(p\mid f\)，\(\chi_\psi(p)=0\)，两边相等。若 \(\psi|_{I_p}\) 平凡，则 \(f\mid N/p^v\)，\(p\nmid f\)；\(u_p\) 与 \(N\) 互素且 \(u_p\equiv p\ (\mathrm{mod}\ f)\)，所以 \(\chi_\psi(p)=\chi_\psi(u_p)=\chi'(u_p)=\psi(\sigma_p)\)，两边又相等。这同时证明了导子的刻画。

(b) \(E\subset\mathbb Q(\zeta_N)\)，限制映射 \(\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\to\operatorname{Gal}(E/\mathbb Q)\) 是满射，所以 \(\mathrm{art}\) 是满射；\(\chi_\psi\) 平凡当且仅当 \(\chi'\) 平凡，当且仅当 \(\psi\) 平凡。

(c) 由 (a)，\(\sum_{n\le y}\Lambda(n)\psi(n)(y/n-1)=\sum_{n\le y}\Lambda(n)\chi_\psi(n)(y/n-1)\)；由 (b)，非平凡的 \(\psi\) 对应非主的 \(\chi_\psi\)，\(L(1,\chi_\psi)\ne0\)，相容性给出线性项 \(y\frac{L'}L(1,\chi_\psi)\)。合起来是 \(\widehat G_{\chi_\psi}(y)\)。平凡特征的 \(G^\Psi\) 按定义是 \(G\)。

(d) 由 [[host-field-existence]] 命题 1 (i)(v)，对 \(\psi=\psi_{\alpha,\beta,j}\)，\(\chi'(a)=(\tfrac ad)^\alpha(\tfrac aq)^\beta\psi_0(a)^j\)；三个因子的模两两互素，本原化可以逐个进行，导子相乘。

## 例子

[计算一栏](#/computations?at=host-averaging)对两个宿主核对了 (a)：模 \(7\) 的三阶特征与 \((q,d,e)=(3,167,3)\)（\(|\mathcal G|=96\)），以及 \(\zeta\) 的宿主 \((3,23,2)\)（\(|\mathcal G|=16\)）。对全部特征与全部 \(p^i\le10^5\)，由惯性群与 Frobenius 元算出的陪集平均与由局部分量独立算出的 \(\chi_\psi(p^i)\) 之差不超过 \(1.3\times10^{-15}\)。在 \(A_0\) 上平凡的 \(12\) 个特征的导子是 \(1,7,7,3,21,21,167,1169,1169,501,3507,3507\)；例如 \(\frac{L'}L(1,\psi_0)=0.689970+0.072253\,i\)，\(\frac{L'}L(1,(\tfrac\cdot{167}))=-0.953436\)。在 \(\zeta\) 的宿主中，\(\chi_C\) 对应 \((\tfrac\cdot{23})\)，\(\frac{L'}L(1,(\tfrac\cdot{23}))=-0.422121\)，与 [[main-term-cancellation]] 中的值一致；\((1,1,0)\) 对应导子为 \(69\) 的实特征，\(\frac{L'}L=0.056523\)。

## 在本问题中的作用

平衡恒等式对任意的常数 \(\ell\) 成立；只有在相容时，Fourier 一侧的 \(G^\Psi(\psi,\cdot)\) 才是 Dirichlet \(L\) 函数的 \(\widehat G_{\chi_\psi}\)，\(L\) 函数也只有从这里才进入论证。核心不等式在 \(x\) 处读出的组合因此是 \(G_{\operatorname{cyc}\psi}(x)\) 加上有界扭的项（[[kept-and-bounded-characters]]、[[core-inequality]]），而带窗口的 Landau 判据把它与零点联系起来（[[windowed-landau-criterion]]）。另一处用到相容性的是记账：(Id4) 要求 \(\lambda_1=\operatorname{Re}\ell(\chi_C)\)，相容时这是 \(\operatorname{Re}\frac{L'}L(1,(\tfrac\cdot d))\)，正是 CM 周期中出现的常数（[[main-term-cancellation]]、[[gap-bound-top-inequality]]）。在形式化中相容性是核心假设中的一条，由取 \(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\) 满足。

字典是有限群上的 Fourier 分析加上分圆域的显式类域论，不涉及任何关于零点的信息。

## 常见误区

平衡恒等式不是解析意义下的显式公式：它不含零点上的和，对任意的 \(\ell\) 成立（[[explicit-formula]]、[[balance-identity]]）。由解析形式的宿主条件得到宿主条件也不涉及显式公式：那只是把 \(X\le x^J\) 时的 \(C\log X\) 换成 \(CJ\log x\)（[[host-conditions]]）。从记账到 \(G_{\operatorname{cyc}\psi}(x)\) 的上界，整个推导没有用到显式公式；零点只在 Landau 判据中出现。

## 出处

- paper-adriazola-route §7.2（\(G_\psi\) 是所附 Dirichlet 特征的类比），§7.3（恒等式对任意常数成立），§9.3 第 8 项（\(\theta\) 经 Artin 映射给出本原特征 \(\chi_\theta\)）。
- paper-jaswal-zenodo §3.6（平衡恒等式与 \(\frac{L'}L(1)\) 的选取），Table 1。
- Washington 1997：分圆域中的惯性群与 Frobenius 元；Davenport 2000：本原特征与导子。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/PrimitiveCosets/CoreAtH.lean`（`HostAddCharCompatible`，即相容性）；`Development/AutomorphicArithmetic/PrimitiveCosets/PrimRead.lean`（`UpperTheory.Comparison₂.prim_read`，即 (a)–(c)）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`HostRaw.dir`、`HostRaw.prim`、`IsPrimOf`）；`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`cosetMean`、`primVal`、`GPsi`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`EAtH.explicit_formula_error_of_host_conditions`：上面那一行改写；它与平衡恒等式在形式化中都带着解析的名称，却没有解析内容）；`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean`（`Deduction.ch_balance`）。
