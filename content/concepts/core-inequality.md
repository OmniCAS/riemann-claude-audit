## 陈述

记账对每个平移 \(u_0\in A_0\) 给出间隙的上界（[[gap-bound-top-inequality]]）：在顶 \(\tau\in T\) 与提升 \(j\) 上求和的 \(\operatorname{Re}\mathrm{De}\)，即许多节点处 \(G^\Psi\) 值的组合，不超过误差括号。Landau 判据需要的却是 \(G_{\operatorname{cyc}\psi}\) 在单点 \(x\) 处的上界。核心不等式完成这一步：对平移 \(u_0\) 平均去掉在 \(A_0\) 上非平凡的特征，对顶 \(\tau\) 求和让保留特征得到正权重，再把各个样本点移到 \(x\)。

记号同 [[balance-identity]] 与 [[host]]：\(\mathcal G=(\mathbb Z/2)^2\times H\)，\(n=|H|\)，\(f=2n\)，\(\Phi=\{e_1=0\}\)，伙伴映射 \(p_\tau\)；\(A_0\le H\)，\(T_2\subseteq A_0\) 非空，\(\delta_2=|T_2|/n\)；\(\rho=(0,e_2,h)\) 相对于 \(u_0\) 为**厚**，若 \(e_2=1\) 且 \(h\in T_2+u_0\)；\(\Psi_0\) 是在 \(\{0\}\times\{0\}\times A_0\) 上平凡的特征（[[kept-and-bounded-characters]]）。对 \(\mathcal G\) 的每个特征 \(\psi\) 有函数 \(G_\psi=G^\Psi(\psi,\cdot)\)，
\[
\mathrm{De}(a,\tau,w)=\frac1f\sum_{g\notin\Phi}\ \sum_\psi\overline{\psi(g)}\,w(p_\tau g)\,G_\psi\Bigl(\frac a{w(p_\tau g)}\Bigr).
\]

引理 1（对节点的 Lipschitz 性）。对每个特征 \(\psi\)、任意常数 \(\ell\)、\(A>0\) 与 \(0<w,w'\le A\)，
\[
\bigl|w\,G_\psi(A/w)-w'\,G_\psi(A/w')\bigr|\le\frac{3A\,|w-w'|}{\min(w,w')}.
\]

引理 2（局部变化）。存在绝对常数 \(C_d\)，使对 \(y,z\ge1\)：\(|G(y)-G(z)|\le C_d|y-z|\)，对非平凡的 \(\psi\)，\(|G_\psi(y)-G_\psi(z)|\le|y-z|\bigl(\log\max(y,z)+C_d+|\ell(\psi)|\bigr)\)。

定理（核心不等式）。设 \(\mathcal K\subseteq\Psi_0\) 含平凡特征，每个 \(\psi\in \mathcal K\) 有 \(\psi(1,0,0)=1\)；\(T\subseteq H\)，\(N_T=|T|\ge1\)；\(c,\nu\ge0\)，对每个在 \(\{0\}\times H\) 上非平凡的 \(\psi\in \mathcal K\)，
\[
\Bigl|\sum_{\tau\in T}\psi(0,0,\tau)-c\,N_T\Bigr|\le\nu N_T\qquad\text{(EQ)}
\]
\(c_\psi=1\)（\(\psi\in \mathcal K\) 在 \(\{0\}\times H\) 上平凡）或 \(c\)（其余 \(\psi\in \mathcal K\)）。设 \(x\ge3\)，节点满足 [[weight-cost-conditions]] 的 (N1)–(N3)，其中 \(0\le\eta'\le b\)，常数 \(m\ge1\)、\(M_{\mathrm{loc}}\ge0\)，并且：引理 1 对每个 \(\psi\) 成立；对 \(\psi\in\Psi_0\) 与 \(|y-x|\le1\)，\(|G_\psi(y)-G_\psi(x)|\le M_{\mathrm{loc}}\)；细尺度条件 (TS) 成立；
\[
\frac1{|A_0|}\sum_{u_0\in A_0}\sum_{\tau\in T}\sum_{j=1}^m\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr)\le\mathrm{Err}.
\]
则
\[
N_Tmb\,\frac{\delta_2}2\Bigl(\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)-\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|-\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|-|\Psi_0|M_{\mathrm{loc}}\Bigr)\le\mathrm{Err}+N_Tm\bigl(2f\theta(x+1)b+6f(x+1)\eta'\bigr).
\]

推论 1（单点处的界）。在定理的假设下，再设 (CW) 与大小窗口 (SW) 成立（[[weight-cost-conditions]]），\(\mathrm{Err}\le x^{C\varepsilon}\mathcal B\)（\(\mathcal B\) 是误差括号，\(C\ge0\)），并且
\[
4x^{\varepsilon-1}+\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|+|\Psi_0|M_{\mathrm{loc}}\le\tfrac3{13}\,x^{1/2+(C+3)\varepsilon}.\qquad\text{(R)}
\]
则
\[
\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|.
\]

推论 2（循环层级）。设 \(\mathcal K=\mathcal K_A\) 是循环层级 \(\operatorname{cyc}\psi_0\) 的保留特征，特征假设 (KB) 以 \(c=\frac1{3o+1}\)、\(M_\Psi=4o\) 成立，\(\ell\) 与宿主相容，宿主条件 (E5) 成立。则存在只依赖于 \(\varepsilon,C,o\) 与 (KB) 中常数的 \(x_1\)，使 \(x\ge x_1\) 时 (R) 成立，并且
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C+4)\varepsilon}.
\]

## 证明

引理 1。对非平凡的 \(\psi\)，\(v\mapsto vG_\psi(A/v)=\sum_n\Lambda(n)\psi(n)(A/n-v)_++A\ell(\psi)\) 在 \((0,A]\) 上连续、分段线性，导数是 \(-\sum_{n\le A/v}\Lambda(n)\psi(n)\)，绝对值至多 \(\psi(A/v)\le1.04\,A/v\)（[[chebyshev-functions]]）。对平凡特征，\(vG(A/v)\) 的导数是 \(-\psi(A/v)+A/v\)，绝对值也至多 \(1.04\,A/v\)。积分得 \(1.04A\,|\log(w/w')|\le1.04A|w-w'|/\min(w,w')\)。

引理 2。由 [[smoothed-chebyshev-functions]] 的命题 1(a)，在整数之间 \(G'(y)=\sum_{n\le y}\Lambda(n)/n-\log y+\gamma\)，\(G_\psi'(y)=\sum_{n\le y}\Lambda(n)\psi(n)/n+\ell(\psi)\)；由 Mertens 估计 \(\sum_{n\le y}\Lambda(n)/n=\log y+O(1)\)（[[mertens-estimates]]），两者分别以 \(C_d\) 与 \(\log y+C_d+|\ell(\psi)|\) 为界。函数连续，由中值定理得结论。

定理。固定 \(u_0,\tau,j\)，记 \(w=w(u_0,j)\)，\(a=a_\tau\)，由 (N1)，\((x-1)b\le a\le(x+1)b\)。把 \(\mathrm{De}(a,\tau,w)\) 中对 \(g\notin\Phi\) 的和按 \(p_\tau g\) 是否为厚分开。

第一步，细位处。若 \(p_\tau g\) 不厚，由 (N3)，\(y=a/w(p_\tau g)\ge\frac{(x-1)b}{2b'}\ge\frac{(x-1)X'}{2x}\ge\frac{X'}3\)，由 (TS)，\(|w(p_\tau g)G_\psi(y)|\le\theta a\)。至多 \(f\) 个 \(g\)、\(2f\) 个特征、前面的因子 \(\tfrac1f\)，细的部分至多 \(2f\theta a\le2f\theta(x+1)b\)。

第二步，移动厚节点。若 \(p_\tau g\) 厚，由 (N2) 与假设 \(\eta'\le b\)，\(b\le w(p_\tau g)\le2b\le(x-1)b\le a\)（\(x\ge3\)），所以引理 1 适用；引理 1 以 \(w'=b\) 给出 \(|w(p_\tau g)G_\psi(a/w(p_\tau g))-bG_\psi(a/b)|\le3a\eta'/b\le3(x+1)\eta'\)。把每个厚节点换成 \(b\)，\(\mathrm{De}\) 至多改变 \(\tfrac1f\cdot f\cdot2f\cdot3(x+1)\eta'=6f(x+1)\eta'\)。

第三步，对平移平均。\(g=(1,e_2,h)\) 的伙伴 \(p_\tau g=(0,e_2+1,h+\tau)\) 相对于 \(u_0\) 为厚，当且仅当 \(e_2=0\) 且 \(h=s+u_0-\tau\)，\(s\in T_2\)。因为 \((1,0,0)\) 的阶为 \(2\)，\(\psi(1,0,0)=\pm1\)，
\[
\frac1{|A_0|}\sum_{u_0\in A_0}\sum_{\substack{g\notin\Phi\\ p_\tau g\ \text{厚}}}\overline{\psi(g)}
=\psi(1,0,0)\,\psi(0,0,\tau)\sum_{s\in T_2}\overline{\psi(0,0,s)}\cdot\frac1{|A_0|}\sum_{u_0\in A_0}\overline{\psi(0,0,u_0)} .
\]
由 \(A_0\) 上的正交关系（[[character-orthogonality]]），对 \(u_0\) 的平均在 \(\psi\notin\Psi_0\) 时为 \(0\)，在 \(\psi\in\Psi_0\) 时为 \(1\)；这时 \(T_2\subseteq A_0\) 给出 \(\sum_s=|T_2|\)。因为 \(|T_2|/f=\delta_2/2\)，厚节点换成 \(b\) 之后，厚的部分对 \(u_0\) 的平均是
\[
\frac{\delta_2}2\,b\sum_{\psi\in\Psi_0}\psi(1,0,0)\,\psi(0,0,\tau)\,G_\psi\Bigl(\frac{a_\tau}b\Bigr).
\]

第四步，对顶求和并移到 \(x\)。由 (N1) 与 \(M_{\mathrm{loc}}\) 的定义，把 \(G_\psi(a_\tau/b)\) 换成 \(G_\psi(x)\)，上式至多改变 \(\frac{\delta_2}2b\,|\Psi_0|M_{\mathrm{loc}}\)。令 \(S_\psi=\sum_{\tau\in T}\psi(0,0,\tau)\)，\(|S_\psi|\le N_T\)。对 \(\psi\in \mathcal K\)，\(\psi(1,0,0)=1\)，由 (EQ) \(|S_\psi-c_\psi N_T|\le\nu N_T\)（\(\psi\) 在 \(\{0\}\times H\) 上平凡时左边为 \(0\)）。所以
\[
\operatorname{Re}\sum_{\psi\in\Psi_0}\psi(1,0,0)S_\psi G_\psi(x)\ge N_T\Bigl(\sum_{\psi\in \mathcal K}c_\psi\operatorname{Re}G_\psi(x)-\nu\sum_{\psi\in \mathcal K}|G_\psi(x)|-\sum_{\psi\in\Psi_0\setminus \mathcal K}|G_\psi(x)|\Bigr).
\]

第五步，合起来。对固定的 \(j\)，前四步给出
\[
N_Tb\,\frac{\delta_2}2\bigl(\cdots\bigr)\le\frac1{|A_0|}\sum_{u_0}\sum_\tau\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr)+N_T\bigl(2f\theta(x+1)b+6f(x+1)\eta'\bigr),
\]
括号即结论中的括号；对 \(j\) 求和即得定理。

推论 1。把定理的结论除以 \(N_Tmb\,\delta_2/2\)。由 [[three-error-shapes]] 的命题 2，\(x^{C\varepsilon}\mathcal B\) 这一项至多 \(\tfrac{10}{13}x^{1/2+(C+3)\varepsilon}\)。由 (CW)，\(2f\theta(x+1)b+6f(x+1)\eta'\le b/x+b/x\)，除以 \(b\delta_2/2\) 得 \(4/(x\delta_2)\le4x^{\varepsilon-1}\)（(SW) 给出 \(\delta_2\ge x^{-\varepsilon}\)）。这一项与含 \(\nu\)、\(M_{\mathrm{loc}}\) 的项由 (R) 合起来至多 \(\tfrac3{13}x^{1/2+(C+3)\varepsilon}\)。\(\tfrac{10}{13}+\tfrac3{13}=1\)。

推论 2。由 (KB)，\(\nu=4o\,x^{-1+\varepsilon}\)，\(|\Psi_0|\le4o\)，\(|\ell(\psi)|\le K_o\)（保留）或 \(C_E\log x\)（有界）。由引理 2 取 \(M_{\mathrm{loc}}=\log(x+1)+C_d+K_o+C_E\log x\)；由引理 2 与 \(G_\psi(1)=\ell(\psi)\)，\(|G_\psi(x)|\le x(\log x+C_d+K_o)\)。于是 (R) 的左边是 \(O_o(x^\varepsilon\log x)\)，对大的 \(x\) 至多 \(\tfrac3{13}x^{1/2}\)，阈值只依赖于 \(\varepsilon,o,C_d,K_o,C_E\)。由推论 1 与 [[kept-and-bounded-characters]] 的命题 4，
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(C+3)\varepsilon}+4o\,x^{1/2+\varepsilon}\le(1+4o)\,x^{1/2+(C+3)\varepsilon}\le x^{1/2+(C+4)\varepsilon},
\]
最后一步要求 \(x^\varepsilon\ge1+4o\)。

### 指数的账目

\(C\) 是间隙界的指数 \(e_D+e_L+3\)（[[gap-bound-top-inequality]]）。除以厚样本的权重 \(N_Tmb\,\delta_2/2\) 加上 \(3\varepsilon\)（\(\tfrac{10}{13}\) 的部分来自误差括号，\(\tfrac3{13}\) 的部分来自细节点、移动厚节点、\(x\) 附近的取值与份额的偏差 \(\nu\sum_{\mathcal K}|G_\psi(x)|\)），得到 \(e_D+e_L+6\)；有界特征再加 \(\varepsilon\)，得到 \(e_D+e_L+7\)。路线中 \(e_D=2\)，\(e_L=0\)，指数是 \(\tfrac12+9\varepsilon\)（[[three-error-shapes]]、[[window-inequality]]）。

## 例子

二次情形。取 \(A_0=H\)、\(\mathcal K=\{1\}\)：\(\Psi_0\) 由平凡特征、\(\chi_1(g)=(-1)^{e_1}\)、\(\chi_2(g)=(-1)^{e_2}\) 与 \(\chi_1\chi_2\) 组成，定理把 \(G(x)\) 界为超出量加三个 \(|G_\chi(x)|\)。对 \(\zeta\)，它们是 \((\tfrac\cdot q)\)、\((\tfrac\cdot d)\) 与 \((\tfrac\cdot{qd})\) 的扭。不取绝对值时，平均后的组合是 \(G+G_{(\cdot/q)}-G_{(\cdot/d)}-G_{(\cdot/qd)}\)，即权 \((1+\chi_q)(1-\chi_d)\)。

数值核对（[计算一栏](#/computations?at=host-averaging)）。在模 \(7\) 的三阶特征的宿主上（\(|\mathcal G|=96\)，\(|A_0|=8\)，\(|T_2|=3\)，\(\delta_2=0.125\)），用随机的复数代替 \(G_\psi\)，第三步的恒等式对每个顶 \(\tau\) 的相对误差不超过 \(1.8\times10^{-15}\)；对单个平移，\(\Psi_0\) 以外的特征的贡献可达 \(0.204\)，对平移平均后只剩 \(2\times10^{-16}\)。份额精确的 \(20\) 个顶上，\(\tfrac1{N_T}\sum_\tau\psi(0,0,\tau)\) 对平凡特征是 \(1\)，对 \(\psi_0,\psi_0^2\) 是 \(0.1=\tfrac1{3o+1}\)。用真实的 \(G^\Psi\)（相容的 \(\ell\)）在 \(x=10^5\) 处，第四步的组合 \(\sum_{\Psi_0}\psi(1,0,0)\tfrac{S_\psi}{N_T}G_\psi(x)\) 与 \(\sum_{\xi\in\langle\psi_0\rangle}c_\xi\bigl(G_\xi+G_{\xi(\cdot/q)}-G_{\xi(\cdot/d)}-G_{\xi(\cdot/qd)}\bigr)(x)\) 都等于 \(-419.698559\)，其中保留部分 \(G_{\operatorname{cyc}\psi_0}(10^5)=8.668\)。\(\zeta\) 的宿主上，同样的组合是 \(-214.349362\)，\(G(10^5)=3.671\)。

## 在本问题中的作用

核心不等式是[组装](#/book/part-assembly)中把链的界变成 Landau 判据所需的单点界的一步（[[window-inequality-at-point]]、[[main-theorem-analytic]]）。它的证明是有限交换群上的正交关系加初等分析，在这里完整给出；平衡恒等式、份额与 Fourier 字典也都完整证明（[[balance-identity]]、[[kept-and-bounded-characters]]、[[fourier-dictionary]]）。它的输入是每个平移上的间隙界，后者在七个不等式对实际的格成立时由记账给出；七个不等式与 (V) 是这条路线在几何核心各部中的声称，在这里是假设。[[column-chain]] 中核的认同 (W) 不在其列：路线不以它为假设，只有把列读作迭代 theta 提升时才需要它。

平移平均的作用是去掉在 \(A_0\) 上非平凡的特征：它们的个数是 \(4n-4o\)，对其中任何一个都没有关于 \(G_\psi(x)\) 的控制。剩下的 \(4o\) 个特征中，顶的份额使保留特征得到正权重 \(\tfrac1{3o+1}\)，有界特征只需要宿主条件中的平方根界。

## 出处

- paper-adriazola-route §7.2 Theorem 7.2 及其证明（定理），§7.4 Proposition 7.4 与 Corollary 7.5（推论 1 中的 \(\tfrac{10}{13}\) 与 \(\tfrac3{13}\)），§7.1 Proposition 7.1（二次情形），§7.4 末段（(R) 在形式化的设置中对大的 \(x\) 成立）。
- paper-jaswal-zenodo §3.5，§3.7 Proposition 3.4。
- paper-kramer-unpacking §§10.1–10.3。
- paper-zhang-ihes §6。
- Rosser–Schoenfeld 1962：\(\psi(y)<1.04\,y\)。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChCore.lean`（`Deduction.ch_core`；第三步是 `CharacterBalanceMoves.sum_Th`，第一、二步是 `th_le`，第四步是 `one_char`，引理 2 的使用是 `move`）；`Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean`（`LipW`、`DerivInt`、`DerivIntAll`、`ThinScales`）；`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`PsiA`、`GmA`、`SigA`、`CharsA`）；`Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean`（`UpperTheory.Comparison₂.core_gm`，推论 2）。
