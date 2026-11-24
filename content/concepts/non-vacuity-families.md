## 陈述

[[supply-theorem|宿主的供给]]与联系数据的存在都以“数据族”的形式陈述：对每个 \(\varepsilon\)，在一列尺度上给出宿主、秩与格的数据（[[top-condition]]）。一个只由不等式定义的族可能在形式上存在却没有内容。这一页把族中由定义强制的部分与没有被强制的部分分开，并记录一个关于常数一致性的待查问题。

命题（被强制的部分）。设 \(\psi\) 是本原特征，\(0<\varepsilon<\tfrac1{52}\)，(V) 成立。由宿主的供给得到的族满足：

(i) 窗口集含有 \([Z,Z^{3/2}]\)，\(Z\) 任意大，所以非空且无界；

(ii) 每个尺度上的算术数据是真实的：宿主域是 Galois 群为 \((\mathbb Z/2)^2\times H\) 的 CM 域，宿主条件 (E5)(E6) 是关于真实的本原 Dirichlet 特征 \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)（\((i,j)\ne(0,0)\)）在真实的点 \(x\) 处的陈述：\(|\widehat G_\chi(x)|\le x^{1/2+\varepsilon}\)，\(|\tfrac{L'}L(1,\chi)|\le4\log x\)；

(iii) 秩由尺度强制：\(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)，\(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\)（\(m\asymp x^{1/2-\varepsilon/16}\)），\(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\)。

没有被定义强制的部分：

(iv) 格的数据（斜率、高度、增益、水平）只通过记账的假设 (A1)–(A7) 与 (H1)–(H11) 出现（[[seven-inequalities]]、[[bookkeeping-lemma]]）；联系链条件用过之后，下游只用到族核上的条件（[[window-inequality-on-families]]）；而只要素数和满足与结论同形的不等式，就能补出满足全部大小假设的抽象数据。所以全部内容在于联系：这些数是一条真实 theta 提升链的格不变量（[[tied-chain-condition]]）。

(v) 有些清单含有自动成立的合取项。好宿主中 \(K_0=\mathbb Q(\sqrt{-d})\) 的辅助理想取为单位理想，于是关于它的四条条件（不被任何 \(m>1\) 整除、素因子在 \(K_0\) 中分裂、范数与若干素数互素）都自动成立；族“对传送 \(\mathcal T\) 是大的”这一定义中有一个合取项就是恒真命题。

问题（对传送的一致性）。设计存在对一切传送量化（[[closed-conditions]]）：传送 \(\mathcal T\) 是一列阈值，可以依赖于先选定的常数；要求存在一个族，它的三列常数都不低于 \(\mathcal T\) 给出的阈值。需要核对的是：对固定的 \(\varepsilon\)，这样的族对任意大的阈值一致存在，而不是阈值的增长使族开始的尺度或其余假设变得无法满足。若一个常数只以“越大越弱”的方向进入族的条件（例如 \(Q_S\le C_8n\) 中的 \(C_8\)），取大是免费的；若以“越大越强”的方向进入（例如细尺度条件 \(|\widehat G_\chi(y)|\le y\exp(-c_6x^{\varepsilon/8})\) 中的 \(c_6\)），就需要单独的论证。这一核对还没有做 {{status:unverified}}。

## 证明

(i) 是供给定理的结论。(ii) 由 [[host-field-existence]] 的命题 1 与宿主要求 \(R_\psi\)（[[supply-theorem]]）。(iii) 是秩的关系（[[rank-scale-relation]]），由 \(\delta_1=x^{-\varepsilon/8}\) 得 \(\sqrt{x\delta_1}=x^{1/2-\varepsilon/16}\)。(v) 单位理想不含于任何素理想，也不含于 \((m)\)（\(m>1\)），其范数为 \(1\)。

## 证据与范围

(i)–(iii) 与 (v) 由族的定义与宿主的供给直接得到。它们说明族不是空的，并且它的算术部分有真实的内容：(ii) 中的界对单个特征与广义黎曼猜想同样强，路线通过选取 \(q,d\) 得到它（[辅助素数对](#/book/h-primes)）。它们不说明格的部分有内容。由 (iv)，抽象的大小假设可以用与素数无关的数据满足，所以格的部分是否有内容，取决于联系链条件能否被真实的族满足；这是这条路线在几何核心各部中的声称（[[tied-chain-condition]]）。

## 在本问题中的作用

审读这条路线时，最容易出错的地方是把“族存在”当成“族有内容”。这一页列出的强制事实保证窗口不等式所在的尺度集是真实的、宿主是真实的数域、秩的大小与 \(m\approx\sqrt x\) 的平衡一致（[[three-error-shapes]]）；不被强制的部分指向审读应当集中的位置：簿记引理的假设能否被与素数无关的数据满足（[[bookkeeping-lemma]]），以及识别与联系（[[gap-bound-top-inequality]]、[[tied-chain-condition]]）。

## 出处

- paper-adriazola-route §9.3（宿主数据的清单）、§10–§11（重构的边界）。
- paper-rubinstein-zeta §III.9（联系中哪些假设被消去尚未确定）。
- alpoge-lean-archive：`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`HostVal` 中的 `H.ccK = ⊤`、`RankVal`）；`Formalism/LocalRingCardinality/DataHost.lean`（`Host` 中 `ccK` 的四条条件）；`Formalism/SharpRestriction/ParamsHeightRankConstant.lean`（`TransportedAlt`、`FamP.Large`，其第二个合取项是 `True`）；`Development/AbelianVarietyTheory/Definitions/GlobalTwisting/AuxiliaryPrimeMemAvoidedPrimes.lean`（`DesignChoices`：对一切 `K : TransportedAlt` 量化）；`Formalism/SharpRestriction/ParConsts.lean`（`FamP`）。
