## 定义

解析框架与几何核心在一张简短的陈述表上相遇：框架把它们当作假设使用，几何核心负责证明它们。下面先写出这张表，再写出把它变成数学的条件。记号同[[seven-inequalities]]与[[bookkeeping-lemma]]：在尺度 \(x\) 处有宿主域（[[host]]），其框架群 \(A\) 是一个有限交换群，阶为 \(n\)；有顶集 \(T\subset A\)（\(N_T=|T|\)）与厚集 \(T_2\)；有 \(m\) 次提升的链，每个词 \(u\) 带除过的格 \(N_u\)、基格 \(M_u\)、周期配对 \(B_u\colon N_u\to R^\vee\) 与高度 \(h_u\)；\(L=x^\varepsilon\)，\(L_a=\log(a\,\mathrm{rd}_E)\)（\(\mathrm{rd}_E\) 是宿主域的根判别式，误差窗口要求 \(L_a\le2x^\varepsilon\)），\(C,C'\) 是常数。

定义 1（接口陈述 R1–R7）。尺度 \(x\) 处的数据满足下列陈述。

- R1（斜率）：对每个词 \(u\) 有第二个格 \(N_u^H\subset N_u\otimes\mathbb Q\)，使
\[
\Bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma\Bigl(w,\sum_{j=1}^m\bigl(\operatorname{gain}_j+F_j-E_{u,j}\bigr)(w)\Bigr)\Bigr|\le C\,X'' .
\]
- R2（可除性与高度）：\(B_u(N_u)\subset R^\vee\)，\(\operatorname{ht}(B_u)\le h_u\)，不等式 (A4) 成立且误差为 \(C\,N_TaL_a+C\,m(B_0+N_c)x^{C'\varepsilon}\)。这是可除性链接条件 \((L_{\mathrm{DIV}})\)（[[divisibility-link-condition]]）的第 1、6、7 条；同一个链接条件的第 8、9 条是两条指标比较 \(\bigl|\sum_w\sigma(w,E_{u,j}(w))-A\log(g_0g_1)\bigr|\le C B_0\) 与 \(\bigl|(h_u+A\log T_u)-(h_{u'}+A\log T_{u'})\bigr|\le C(N_TaL_a+mB_0)\)，其中 \(A=\sum_\tau a_\tau\)，\(g_0,g_1\) 是宿主带的两个素数；它们不属于 R2。
- R3（大小）：对同一组 \(m,k,T,T_2\)，
\[
x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad |T_2|\ge x^{-\varepsilon}n,\quad a\le2xb,
\]
并且 \(B_0\le2nmb\,x^{\varepsilon}\)，\(N_c\le|T_2|\,kb\,x^{2\varepsilon}/n^2\)（[[rank-scale-relation]]、[[three-error-shapes]]）。
- R4（窗口界）：\(V:=\sum_l\log l\sum_{1\le i<t}\operatorname{length}\text{Ш}_l(E,i)\le\sqrt b\)，并且对每次提升 \(j\)，扭位处的缺陷满足 \(\sum_w\ell_we_w\eta_j(w)\le d_{Z_0}(j)\bigl(C(fmbL^2+N_c\log^2x)+V\bigr)\)，其中 \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\)，\(e_w\) 是分歧指数，\(d_{Z_0}(j)\) 是第 \(j\) 次提升的一个维数（[[sha-window-bound-v]]、[[loss-at-twisted-places]]）。
- R5（供给）：这样的数据在指数 \(\tfrac32\) 的窗口的每个尺度上存在（[[supply-theorem]]）。
- R6（窗口不等式）：在这些窗口上 \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+C\varepsilon}\)（[[window-inequality]]）。它由其余各条推出，不是独立的输入。
- R7（细尺度与 \(x\) 处的值）：对 \(y\ge X'/3\)，\(|G_\chi(y)|\le\theta y\)；并且宿主的三个二阶特征 \(\chi_{-q},\chi_{-d},\chi_{qd}\) 满足 \(|G_\chi(x)|\le x^{1/2+\varepsilon}\)、\(|\tfrac{L'}L(1,\chi)|\le C\log x\)。

抽象地看，R1–R4 与 R7 只是实数之间的不等式。下面的条件要求这些实数就是一个实际数据族成员的不变量。

定义 2（联系链条件 (TC)）。设 \(\mathcal F\) 是参数为 \(\varepsilon\) 的[[families-of-lattice-data|格数据族]]，\(x\) 是尺度，\(e_D,e_L\) 是实数。称 \(\mathcal F\) 在 \(x\) 处以常数 \((K,c_{HH},e_K,C_L)\) 满足**联系链条件**（tied-chain condition，(TC)），如果存在基成员 \(i_0\in I_x\)，其框架群记作 \(A\)；整数 \(m,f\)；映射 \(pt\colon A\to I_x\)，给每个平移 \(u_0\in A\) 选一个成员；整值的顶权重 \(a,b\)；一个以 \(pt(u_0)\) 的词为词集、有 \(m\) 次提升与每次 \(f\) 个位的记录 \(\mathcal D\)（即[[bookkeeping-lemma]]中的一组记账数据），以及常数系统 \(\mathcal C\)，其可除性指数 \(e_{\mathrm{Div}}\le e_D\)、损失指数 \(e_{\mathrm{Loss}}\le e_L\)、高度参数的指数（(H10) 中 \(H_F\le x^{c_F}b\) 的 \(c_F\)）不超过 \(c_{HH}\)，使下面六组条件同时成立。

1. 点联系：每个 \(pt(u_0)\) 与基成员有相同的框架、\(m\)、\(f\)、\(q\)、\(d\)；\(pt(u_0)\) 的基点是 \(u_0\)；它的顶权重是 \(a,b\)。
2. 全局联系：记录中的标量 \(a,b,b',k,L,L_a,B_0,N_c\)，Euler 常数 \(\gamma\)，\(\tfrac{L'}L(1,\cdot)\) 的值，\(v\)，\(\log(g_0g_1)\)，\(\log\Gamma\)，以及 \(X''\)、节点宽度 \(\eta'\)、\(X'\) 等于每个成员 \(pt(u_0)\) 的相应量。
3. 局部联系：对每个 \(u_0\) 与 \(pt(u_0)\) 的每个词 \(u\)，记录中的秩 \(d_u\)、水平 \(T_u\)、斜率 \(\mu^N_u,\mu^N_{\max,u}\)、高度 \(h_u\)、基格斜率 \(\mu^M_u,\mu^M_{\max,u}\)、局部项 \(E_{u,j}\)，以及 \(\mu_C=\mu(R^\vee)\)、\(\mu_{\min,C}\)、\(\Phi\)、\(\Gamma\)、余长度与局部项之和、缺陷 \(\delta\)，都是成员 \(pt(u_0)\) 的实际格 \(N_u,M_u,R\) 的不变量。
4. 算术联系：\(T\) 与 \(T_2\) 是宿主的顶集与厚集；顶权重 \(a(h)\) 由整值权重给出；系数域中代码为 \(g\in\{\pm1\}^2\times A\) 的位上的节点等于成员在同一代码处的节点 \(w_{u_0,j}\)（位与 Galois 群元素的等同）；对每个非零的加法特征 \(\psi\)，\(\ell(\psi)=\tfrac{L'}L(1,\chi)\)，\(\chi\) 是取值与 \(\psi\) 一致的本原特征。
5. 识别 (Id)：记录的顶权重与节点就是 \(a\) 与 \(w\)，\(\gamma_{\mathcal D}=\gamma\)，\(\lambda_1=\operatorname{Re}\ell(\chi_C)\)，并且
\[
\mathrm{ASK}_{\mathcal D}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w_{u_0,j}\bigr),
\]
右边是宿主的类域论数据给出的惰性素数上的和（[[gap-bound-top-inequality]]、[[balance-identity]]）。
6. 数的条件：记录的尺度是 \(x\)、\(\varepsilon\)；簿记引理的十一条假设 (H1)–(H11) 以常数 \(\mathcal C\) 成立；误差窗口（参数 \(e_K,K\)）；\(B_0,N_c\) 的界；节点大小、细尺度与 \(x\) 处的值（R7，常数 \(C_L\)）；成本窗口 \(2f(x+1)\theta\le1/x\)、\(6f(x+1)(\eta'+1)\le b/x\)；以及 R3 中关于 \(a,N_T,|T_2|,m,k\) 的界。

第 1–4 组称为**联系**（ties），第 5 组是识别，第 6 组是 R1–R4 与 R7 在记录上的形式。

## 例子

一个记录满足第 6 组，并不说明它的数与素数有关。取[[seven-inequalities]]中使七个不等式都取等号的数据：\(m=f=N_T=1\)，\(a=100\)，节点 \(2\)，\(v=\pi\)，\(\lambda_1=0\)，全部 \(e_i=0\)，主项 \(\mathrm{Main}=233.4807\)，增益 \(\Gamma=233.4807\)。若把惰性素数上的和改成任何 \(S\le233.4807\)，例如 \(S=200\)，其余的数不动，七个不等式仍然成立：(A1) 只要求 \(S\le\Gamma+e_1\)。所以抽象的不等式对 \(S\) 只说了 \(S\le\mathrm{Main}\) 加误差，与结论同样强。让 \(S\) 成为真正的素数和的是第 5 组；让 \(\Gamma\)、\(\mu^N_u\)、\(h_u\) 成为一条链的格不变量的是第 3 组。

链长被窗口固定。取 \(\varepsilon=\tfrac1{100}\)：在 \(x=10^{12}\) 处 R3 要求 \(10^{5.88}\le m\le10^{6.06}\)，在 \(x=10^{40}\) 处要求 \(10^{19.6}\le m\le10^{20.2}\)；秩–尺度关系取 \(m\asymp x^{1/2-\varepsilon/16}\)，分别约为 \(10^{5.99}\) 与 \(10^{19.98}\)。

## 在本问题中的作用

联系链条件是[[window-inequality-on-families]]的假设：只要一个族在窗口的大尺度上满足 (TC)，并满足宿主条件，就有 \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)。这个蕴含的证明丢掉第 1–3 组、第 4 组中整值权重与节点的等同，以及第 6 组中 \(x\) 处的值（这些值由宿主条件提供）；保留的是 \(T\) 是宿主的顶集、\(T_2\) 落在 \(A_0\) 中、\(\ell(\psi)=\tfrac{L'}L(1,\chi)\)、识别与其余数的条件。所以 (I) 本身是关于实数与宿主算术的定理，全部深度在于实际构造的族能否满足 (TC)：这是[[top-condition]]，经[[assembly-theorem]]与[[global-link-proof]]归结为链接条件，其中 (Id) 是格与素数之间唯一的桥（[[load-bearing-c-identification]]）。第 3 组把十一条假设变成关于实际格的七个不等式，它们由前面各部提供：增益与损失在[有限位上的可除性](#/book/part-inert)，框架定理与高度在[阿基米德侧](#/book/part-archimedean)，扭位处的缺陷在[Tate–Shafarevich 群的窗口界](#/book/gal-sha)。这条路线声称这些都对实际的族成立。

## 常见误区

十一条假设本身没有独立的内容。凡满足 \(\mathrm{ASK}\le\mathrm{Main}+\)误差的记录，都能补成满足 (H1)–(H11) 的记录，而且可见的量（尺度、大小、顶权重、节点、\(\mathrm{ASK}\)）不变 {{status:code-review}}。反过来，核心假设在给定大小之下等价于这条顶不等式。

记录中有几个数不受联系约束：框架定理的参数 \(\eta,e\) 与高度参数 \(H_F\)，以及上界 \(\bar\delta,\bar\eta,\bar e\)。它们并非任意：(H11) 要求 \(\eta\le\bar\eta\)、\(e\le\bar e\)，误差窗口把 \((\bar\eta+4\sqrt{\bar e})x^{c_F}b\) 限制在误差括号的量级，所以 (H9) 不会因为取很大的 \(\eta\) 而变得平凡；\(\delta\) 则由第 3 组联系到实际的缺陷。

簿记引理允许 \(m\) 取任意值，但 R3 迫使 \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\)，所以链长约为 \(\sqrt x\)；它能否实现属于数据族的构造，不属于簿记。

形式陈述中有若干显式的模型记录，例如只有一个词、全部斜率为零的记录，用来检查大小条件与斜率条件可以同时成立。它们是可满足性检查，不是实际族的 (TC) 输入。

还有一种从抽象格族构造记录的办法，它把 \(\log\Gamma\) 取为 \(0\)。全局联系要求 \(\log\Gamma\) 等于成员的 \(\log\Gamma_L>0\)，所以这样的记录永远不满足 (TC)，形式陈述中证明了这一点 {{status:code-review}}。满足 (TC) 的记录都不是这样构造的。

## 出处

- paper-adriazola-route §6（R1–R6 与它们在归档中的名字），§7.4（R7 与 R6 由其余各条推出），§9（R5 与秩的大小）。
- paper-jaswal-zenodo §4.1（联系链与 TieLocal、SizeData2 的十一条条件），§3.7（核心假设）。
- paper-rubinstein-zeta §III.6、§III.9（联系的哪些部分在最终路线上被兑现，尚未判定）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean`（`TiePts`、`TieGlobal`、`TieLocal`、`TieArith`、`ChainTied`、`ChainTied.core_of`）；`Formalism/SizeWindowBrackets/SChain.lean`（`SizeData₂`、`Ident`、`BNBounds`、`GrowthInequalitySizes`、`GrowthInequalityRemainingHyps`、`CostWindows`、`RestSize`、`ChainCore`、`DataCompletion`、`ChainCoreOfTop`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean`（`exists_data_completion`、`chain_reduction_of_top`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/ErrorExponentBelowOnesFalse.lean`（模型记录 `sD`）；`Formalism/SizeWindowBrackets/Chain2aCoreNoAnalytic.lean`（`mkData`，其中 `logGam := 0`）；`Formalism/LocalToGlobal/GlobalTheory/FamRec.lean`（`GlobalFirstLayerFails`）、`FamRecP.lean`（`global_first_layer_fails`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkMu`、`LinkDIV`、`LinkN`）。
- 数值：[[seven-inequalities]]的例子；\(m\) 的范围按 R3 与 \(x^{1/2-\varepsilon/16}\) 计算。
