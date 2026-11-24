## 定义

[[windowed-landau-criterion]]只要在一列窗口上的上界，所以路线不需要在每个尺度上都有数据，只需要一个带窗口的“族”：在窗口集的每个尺度上有一组数据，而且有关的常数不随尺度变化。尺度 \((x,\varepsilon,J)\) 与由它导出的 \(L=x^\varepsilon\)、\(b=e^L\)、\(a=xb\) 等见 [[rank-scale-relation]]，一组数据（秩、宿主、格、记录）见 [[host]] 与 [[bookkeeping-lemma]]。

定义 1（族核）。设 \(\varepsilon>0\)。参数为 \(\varepsilon\) 的**族核**（family core）由下列对象组成：

- 阈值 \(x_1>1\)；对每个实数 \(x\) 一个指标集 \(I_x\)；一个无界的**窗口集** \(\mathcal W\subset\mathbb R\)，对 \(x\in\mathcal W\) 有 \(I_x\neq\varnothing\)，并且 \(I_0\neq\varnothing\)（由此可以从一个成员读出公共的 \(J\)）；
- 对每个 \(x\) 与 \(i\in I_x\)，一组数据 \(D(x,i)\) 与尺度 \((x,\varepsilon,J)\) 上的大小数据 \(L(x,i)\)，其中 \(J\ge1\) 对整个族相同；
- 跨成员一致：同一个 \(x\) 的成员有相同的秩、相同的顶的取值集、相同的厚集、相同的辅助素数 \(q,d,g_0,g_1\) 与宿主的其他整数参数；它们的词集彼此对应，对应的词有相同的编码（[[words-and-codes]]）；
- 一致的常数：\(C_o\) 界住阶 \(o\) 与 \(Q_S/n\)，记录的常数 \(C_\Gamma,C_c,C_t\) 与宿主的常数对整个族相同，第二组顶权重有公共上界；
- 覆盖：对每个 \(x>x_1\)、\(x\) 处的每个成员 \(i_0\) 与每个 \(u_0\in A\)（\(A\) 是框架群），有 \(x\) 处的成员 \(i\)，其基点是 \(u_0\)，顶权重与 \(i_0\) 的相同。

定义本身不限制 \(\varepsilon\)；路线中的族都取 \(0<\varepsilon<\tfrac1{52}\)，构造中的引理普遍要求这一点。

覆盖条件说的是：同一尺度的成员恰好是一个构形在 \(A\) 的全部平移之下的像。平衡恒等式要对平移平均（[[balance-identity]]），[[tied-chain-condition]]中的映射 \(pt\colon A\to I_x\) 就从这里取。

定义 2（族的窗口）。设 \(\lambda>1\)。称族有**指数 \(\lambda\) 的窗口**，如果它的窗口集 \(\mathcal W\) 有指数 \(\lambda\) 的窗口（[[windows-of-exponent]]）：对每个 \(y\) 有 \(Y\ge y\) 使 \([Y,Y^\lambda]\subset\mathcal W\)。

定义 3（格数据族）。**格数据族**（family of lattice data）是一个族核，加上每个成员的数据与大小数据所满足的一列良构条件，以及四组常数（前置常数与外层、中层、末层三列；见 [[closed-conditions]]）。参数为 \(\varepsilon\) 的格数据族的集合记作 \(\mathcal F_\varepsilon\)。

定义 4（族类与宿主要求）。**族类**是对每个参数 \(\varepsilon\) 的格数据族的谓词。**宿主要求** \(G\) 是关于（尺度、框架、宿主、顶集、秩参数 \(t\)）的谓词。对 \(\lambda>1\)，族类 \(C_G(\lambda)\) 由有指数 \(\lambda\) 的窗口、并且在每个 \(x>x_1\) 的每个成员处满足 \(G\) 的格数据族组成。对本原特征 \(\psi\)，宿主要求 \(R_\psi\)是两个条件的合取：循环层级 \(\operatorname{cyc}\psi\) 的宿主条件以常数 \(4\) 成立（[[host-conditions]]），宿主域 \(E\) 满足参数为 \(t\) 与 \(\sqrt b\) 的 \(\text{Ш}\) 大小条件（[[sha-window-bound-v]]）。

定义 5（族的 \(\text{Ш}\) 假设）。称族满足 **(HV)**，如果有 \(x_0\) 使对 \(x\ge x_0\) 的每个成员，宿主域满足 \(\text{Ш}\) 大小条件 \(\mathrm{SZ}(E,t,\sqrt b)\)：对每个素数 \(l\) 与 \(1\le e<t\)，\(\text{Ш}_l(E,e)\) 有限，并且
\[
\sum_l\log l\sum_{1\le e<t}\operatorname{length}\text{Ш}_l(E,e)\le\sqrt b=\exp\bigl(\tfrac12x^{\varepsilon}\bigr).
\]

定义 6（族上的宿主条件）。设 \(\Lambda\) 是[[level]]。称族满足 \(\Lambda\) 的宿主条件，如果有 \(C\) 与 \(x_0\)，使对 \(x\ge x_0\) 的每个成员，宿主条件以常数 \(C\) 成立。

定义 7（含有联系族）。称族类 \(\mathcal E\) **含有联系族**，记作 \(\mathrm{Conn}(\mathcal E)\)，如果有实数 \(e_D,e_L\) 与 \(\varepsilon_1>0\)，使对每个 \(0<\varepsilon<\varepsilon_1\)，\(\mathcal E\) 中有参数为 \(\varepsilon\) 的族 \(\mathcal F\) 与常数 \(K,c_{HH},e_K,C_L,x_0\)，使 \(\mathcal F\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F)\) 处以这些常数满足 (TC)。

命题。(a) 对每个族核与每个 \(y\)，有 \(x\ge y\)，\(x>x_1\)，\(x\in\mathcal W\) 且 \(I_x\neq\varnothing\)。(b) 设 \(\mathcal F\in C_{R_\psi}(\lambda)\)。则 \(\mathcal F\) 有指数 \(\lambda\) 的窗口，满足 (HV)，并满足 \(\operatorname{cyc}\psi\) 的宿主条件（常数 \(4\)）。

## 证明

(a) 由 \(\mathcal W\) 无界，取 \(x\in\mathcal W\)，\(x\ge\max(y,x_1+1)\)；由定义 1，\(I_x\neq\varnothing\)。

(b) 族类的成员资格有两部分：有指数 \(\lambda\) 的窗口，以及每个 \(x>x_1\) 的每个成员满足 \(R_\psi\)。取 \(x_0=x_1+1\)：对 \(x\ge x_0\)，\(R_\psi\) 的第二个分量就是 \(\mathrm{SZ}(E,t,\sqrt b)\)，这是 (HV)；第一个分量是常数 \(4\) 的宿主条件，因为成员的尺度数据满足 \(x\) 坐标等于 \(x\)、参数等于 \(\varepsilon\)，这就是定义 6。∎

(b) 说明，在 \(C_{R_\psi}(\lambda)\) 中，(HV) 与宿主条件都是自动的；对一般的要求 \(G\)，(HV) 是额外的假设（[[top-condition]]）。

## 例子

窗口集的例子：\(\mathcal W=\bigcup_{k\ge1}[2^{4^k},2^{1.5\cdot4^k}]\) 由窗口 \([Y,Y^{3/2}]\)（\(Y=2^{4^k}\)）组成，有指数 \(\tfrac32\) 的窗口，但不包含任何 \([x_0,\infty)\)。

(HV) 中的界在小尺度上很紧，在大尺度上很松。取 \(\varepsilon=\tfrac1{100}\)，\(x=2^{64}\)：\(L=x^\varepsilon=1.558\)，\(b=4.751\)，\(\sqrt b=2.180\)，所以在这个尺度上加权的 \(\text{Ш}\) 长度之和不能超过 \(2.18\)；而当 \(x^\varepsilon=100\) 时 \(\sqrt b=e^{50}\)。

覆盖条件的最小例子：框架群 \(A=\mathbb Z/4\mathbb Z\)，同一尺度上有四个成员，基点分别是 \(0,1,2,3\)，顶权重相同。[[tied-chain-condition]]中的 \(pt\) 把 \(u_0\) 送到基点为 \(u_0\) 的成员。

## 在本问题中的作用

格数据族是[组装](#/book/part-assembly)的基本对象。[[window-inequality-on-families]]是关于一个族的陈述（条件形式 (I)），[[top-condition]]断言族类 \(C_G(\lambda)\) 含有联系族（供给 (II)）。两者必须是同一个族、同一个窗口集：两个分别在窗口上成立的命题，窗口可以互不相交（[[windows-of-exponent]] 的性质 (iv)），所以窗口集是族的一部分。

更一般地，可以对任何“联系谓词”谈窗口不等式：称层级 \(\Lambda\) 对某个联系谓词满足窗口不等式，如果每个满足 \(\Lambda\) 的宿主条件、并在窗口的大尺度上满足这个谓词的族，在窗口的大尺度上有 \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)。路线取的谓词是 (TC)。形式陈述中还有两个变体：要求在一切大尺度上联系（这时窗口自动有任意指数，用不带窗口的判据，[[non-windowed-criterion]]），以及不提窗口的形式；它们不在最终路线上。

## 出处

- paper-jaswal-zenodo §3.8、§3.9（宿主要求、族类、(HV) 与 FamilyClassConnected）。
- paper-adriazola-route §9（R5：窗口与每个尺度上的数据）。
- alpoge-lean-archive：`Formalism/SharpRestriction/FamCore.lean`（`FamCore`、`FamCore.exists_pt`、`FamCore.Windows`、`FamCore.coverS_carry`、`DFamCore`）；`Formalism/SharpRestriction/ParConsts.lean`（`FamP`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean`（`EFamC`、`ChebyshevInequalityForFamily`、`ChebyshevInequalityEventual`）；`TopWin.lean`（`ChebyshevInequalityOnWindows`、`ChebyshevInequalityOnFamilyWindows`、`ChebyshevInequalityAtWindowScale`、`TiedAll`、`WinAll`）；`Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean`（`FReq`、`FReq.cls`、`GChi`）；`DivinNOfHypV.lean`（`HypV`、`FamilyClassConnected`）；`ZeroFreeAllOfTopG.lean`（`hypV_of_cls`、`eFamC_of_cls`）。
- 数值：\(b=\exp(x^\varepsilon)\) 在 \(x=2^{64}\) 处直接计算。
