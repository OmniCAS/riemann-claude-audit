## 陈述

[[window-inequality]]分成两半：条件形式 (I) 与供给 (II)。下面陈述并证明 (I)。记号见[[families-of-lattice-data]]与[[tied-chain-condition]]。

定理（族上的窗口不等式，(I)）。设 \(\Lambda\) 是[[level]]，\(e_D,e_L\) 是实数，\(\varepsilon>0\)，\(\mathcal F\) 是参数为 \(\varepsilon\) 的格数据族。设

(a) \(\mathcal F\) 满足 \(\Lambda\) 的宿主条件：有 \(C\) 与 \(x_E\)，使对 \(x\ge x_E\) 的每个成员，宿主条件以常数 \(C\) 成立；

(b) 有常数 \(K,c_{HH},e_K,C_L\) 与 \(x_0\)，使 \(\mathcal F\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F)\) 处以这些常数满足 (TC)。

则有 \(x_1\)，使对一切 \(x\ge x_1\)、\(x\in\mathcal W(\mathcal F)\)，
\[
G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]

证明分两步：先遗忘联系，再用单点处的窗口不等式。

引理（遗忘联系）。若 \(\mathcal F\) 在 \(x\) 处以常数 \((K,c_{HH},e_K,C_L)\) 满足 (TC)，则有成员 \(i_0\in I_x\)，使在 \(i_0\) 的宿主上以同样的 \(e_D,e_L,K,c_{HH},e_K\) 成立**核心条件**（[[window-inequality-at-point]]）：存在一个记录与函数 \(\ell\)，使 \(\ell(\psi)=\tfrac{L'}L(1,\chi)\) 与宿主的特征相容；记录的尺度是 \(x\)、\(\varepsilon\)，常数满足 \(e_{\mathrm{Div}}\le e_D\)、\(e_{\mathrm{Loss}}\le e_L\)；记录的平移取遍 \(A_0\)；识别 (Id) 成立；簿记引理的十一条假设、误差窗口、\(B_0\) 与 \(N_c\) 的界、节点大小、细尺度、成本窗口与余项大小成立；顶集是宿主的顶集，厚集 \(T_2\) 落在循环子群 \(A_0\) 中。核心条件不含 \(x\) 处的值，它们由宿主条件提供。

## 证明

引理。取 (TC) 中的基成员 \(i_0\) 与记录，平移取 \(A\) 的全部元素，于是取遍 \(A_0\)。丢掉的是：点联系、全局联系、局部联系；算术联系中的整值权重与节点的等同（位与 Galois 群元素的对应）；以及第 6 组中 \(x\) 处的值，所以常数 \(C_L\) 不再出现。保留的是：算术联系中的三件，即 \(T\) 是宿主的顶集，\(T_2\) 的元素是 \(A_0\) 中的“数字”，\(\ell(\psi)=\tfrac{L'}L(1,\chi)\)；识别 (Id)；第 6 组中其余的条件。这就是核心条件。∎

定理。由[[window-inequality-at-point]]：对给定的 \(\Lambda,e_D,e_L,K,c_{HH},e_K,C,\varepsilon\)，有 \(x_1'\)，使对每个 \(x\ge x_1'\)、每个框架、每个满足宿主公理的宿主与每个顶集，只要宿主条件以常数 \(C\) 成立、核心条件以 \((e_D,e_L,K,c_{HH},e_K)\) 成立，就有 \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)。令 \(x_1=\max(x_1',x_0,x_E)\)。设 \(x\ge x_1\)，\(x\in\mathcal W(\mathcal F)\)。由 (b)，\(\mathcal F\) 在 \(x\) 处满足 (TC)；由引理，有成员 \(i_0\) 使核心条件成立；由 (a)，\(i_0\) 的宿主满足宿主条件（常数 \(C\)）。于是 \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\)。∎

量词的次序在这里起作用。\(x_1'\) 只依赖于 \(\Lambda\)、\(\varepsilon\) 与常数，不依赖于 \(x\)、宿主或成员；所以 (b) 中的常数必须在“对一切 \(x\ge x_0\)”之前选定。若常数允许随 \(x\) 变化，每个尺度上的阈值 \(x_1'\) 都可能超过这个尺度本身，结论就落空了。基成员 \(i_0\) 可以随 \(x\) 变，因为 (a) 对全部成员给出宿主条件。

## 例子

指数的来历（[[three-error-shapes]]）：簿记引理与大小条件把每个平移上的间隙界为 \(x^{(e_D+e_L+3)\varepsilon}\) 乘以误差括号；除以厚样本的权重 \(N_Tmb\,\delta_2/2\) 之后，误差括号与这个权重之比至多 \(x^{1/2+3\varepsilon}\)（\(\tfrac12\) 来自 \(x/m\) 与 \(m\) 在 \(m\approx\sqrt x\) 处的平衡），所以保留特征的组合至多 \(x^{1/2+(e_D+e_L+6)\varepsilon}\) 加上有界特征的绝对值；有界的特征至多 \(4o\) 个，每个至多 \(x^{1/2+\varepsilon}\)，在 \(x^\varepsilon\ge1+4o\) 时被吸收，再加 \(\varepsilon\)。合计 \(\tfrac12+(e_D+e_L+7)\varepsilon\)。路线中 \(e_D=2\)，\(e_L=0\)，指数是 \(\tfrac12+9\varepsilon\)。取 \(\varepsilon=\tfrac1{100}\)，\(x=10^{12}\)：右边是 \(x^{0.59}\approx1.20\times10^7\)，而 \(\sqrt x=10^6\)，相差 \(x^{0.09}\approx12\) 倍。

对 \(\Lambda=\operatorname{cyc}\chi_{-4}\)，结论是：在族的窗口集的大尺度上，\(G(x)+\tfrac17G_{\chi_{-4}}(x)\le x^{1/2+9\varepsilon}\)（[[level]] 的例子给出了这个组合在 \(10^4\) 到 \(2\cdot10^6\) 之间的数值）。

## 在本问题中的作用

这是窗口不等式的条件形式 (I)。它把“族满足 (TC)”变成[[main-theorem-analytic]]所要的单侧上界；与[[top-condition]]给出的族合在一起，就得到 (ZF)（[[top-condition-implies-zf]]）。证明只用到核心条件，所以 (I) 是关于实数与宿主算术的定理，有完整的书面证明（单点处的窗口不等式及其所依赖的平衡恒等式、特征平均与大小计算，见[超出量与单点处的界](#/book/x-excess)）。联系在证明中被遗忘，与真实 theta 提升的关系只能来自 (TC) 能否被实际的族满足；见[[tied-chain-condition]]与[[load-bearing-c-identification]]。

## 出处

- paper-jaswal-zenodo Proposition 3.4（宿主上的窗口不等式）与 §3.9。
- paper-adriazola-route §7.4（三条陈述、大小的算术与指数 \(C+4\)）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean`（`tiedCore_of_chainTied`、`level_gm_le_on_family_scales`）；`Development/AutomorphicArithmetic/PrimitiveCosets/WindowInequalityOfArtinInputs.lean`（`FamCoreConstantBounds`、`windowInequality_of_artinInputs`，其中调用 `core_gm`）；`Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean`（`ChainTied.core_of`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean`（`ChebyshevInequalityOnWindows`）。
