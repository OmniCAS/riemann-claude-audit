## 陈述

部分局部 Langlands 陈述 \((\mathrm{LLC}^{-})\) 是这条路线所用的局部 Langlands 对应：一个在“好”表示上与真正的对应一致、在其余表示上取占位值的映射。下面 \(F=E_w\) 是数域 \(E\) 在有限位 \(w\) 处的完备化，\(\nu=|\det|\)，记号同 [[local-langlands-gln]] 与 [[weil-deligne-representations]]。

### 好表示

\(\mathrm{GL}_n(F)\) 的尖表示 \(y\) 称为**好的**，如果 \(n=1\)；或者 \(F\cong\mathbb Q_p\)（连续同构），并且 \(y=y_0\otimes(\chi\circ\det)\)，其中 \(\chi\) 是光滑特征，\(y_0\) 在主同余子群 \(K(1)\) 下有非零不动向量（深度零，[[depth-zero-supercuspidals]]）。不可约表示称为好的，如果它的尖支集由好的尖表示组成。于是 \(F\not\cong\mathbb Q_p\) 时，好表示恰是尖支集由特征组成的表示，即主序列的子商。

### 律

设 \(a\colon W_F\to F^\times\) 是局部 Artin 映射（局部类域论的互反同构，[[global-class-field-theory]]），\(\mathrm{rc}\) 把每个 \(\operatorname{Irr}_n(F)\) 映到 Weil–Deligne 表示。\((a,\mathrm{rc})\) 的**律**是：

- (R1) \(\dim\mathrm{rc}(x)=n\)；
- (R2) 对特征 \(\chi\)，\(\mathrm{rc}(\chi)=\chi\circ a\)；
- (R3) 若 \(x\) 是片段 \(\Delta_1,\dots,\Delta_r\) 的 Langlands 商，则 \(\mathrm{rc}(x)=\bigoplus_i\mathrm{rc}(\rho_i)\otimes\mathrm{Sp}(|\Delta_i|)\)，\(\rho_i\) 是 \(\Delta_i\) 的起点；
- (R4) 尖表示的像是不可约的；
- (R5) 对实数 \(s\)，\(\mathrm{rc}(x\otimes\nu^s)=\mathrm{rc}(x)\otimes|\cdot|^s\)；
- (R6) 对一切 \(x\) 与 \(w\in W_F\)，\(|\det\mathrm{rc}(x)(w)|=|\omega_x(a(w))|\)，\(\omega_x\) 是中心特征；
- (R7) 对好的 \(x\)：与特征的扭相容，\(\det\mathrm{rc}(x)=\omega_x\circ a\)，与对偶相容，有单射性（若 \(y\) 好且 \(\mathrm{rc}(x)=\mathrm{rc}(y)\)，则 \(x=y\)），并且深度零的好表示的像是驯的；
- (R8) **型律**：设 \(F\cong\mathbb Q_p\)，\(\theta\) 是 \(\mathbb F_{p^n}^\times\) 的正则特征，\(\tau_\theta\) 是 \(\mathrm{GL}_n(\mathbb F_p)\) 的尖表示，它在特征多项式不可约、以 \(z\) 为根的元素上的特征标是 \((-1)^{n-1}\sum_j\theta(z^{p^j})\)（[[depth-zero-supercuspidals]]）。若 \(\sigma\in\operatorname{Irr}_n(F)\) 在 \(\mathrm{GL}_n(\mathbb Z_p)\) 上的限制含 \(\tau_\theta\) 的膨胀，则 \(\mathrm{rc}(\sigma)\) 的 \(N=0\)，且它在惯性元 \(t\) 上的特征多项式是 \(\prod_{j=0}^{n-1}(X-\theta(z^{p^j}))\)，\(z\) 是 \(t\) 经 \(n\) 次不分歧扩张的局部 Artin 映射在 \(\mathbb F_{p^n}^\times\) 中的像。

满足这些律的 \(\mathrm{rc}\) 称为**部分互反映射**。

\((\mathrm{LLC}^{-})\)：对每个数域 \(E\)、代数闭包中的每个赋值与其下的有限位 \(w\)，存在满足 (R1)–(R8) 的 \((a,\mathrm{rc})\)。

构造分三步。第一步取局部类域论的 Artin 映射。第二步定义在尖表示上：特征由 (R2) 给出；\(F\cong\mathbb Q_p\) 时，深度零尖表示及其扭取 Green 参数化给出的驯参数；其余每个 \(n\ge2\) 维尖表示 \(y\) 取**占位值** \(J_n\otimes|\cdot|^{e(y)}\)，其中 \(J_n\) 是固定的 \(n\) 维不可约 Weil–Deligne 表示，\(|\det J_n|=1\)，\(F\cong\mathbb Q_p\) 时它不是任何驯表示的扭；实数 \(e(y)\) 选来满足 (R6)。第三步按 (R3) 延拓到一切不可约表示。

定理 1（在好表示上的唯一性）。若 \((a,\mathrm{rc})\) 与 \((a',\mathrm{rc}')\) 都满足律，则对每个好的 \(x\)，\(\mathrm{rc}(x)=\mathrm{rc}'(x)\)。

命题 2（与局部 Langlands 对应一致）。按标准归一化，真正的局部 Langlands 对应 \(\operatorname{rec}_F\) 满足 (R1)–(R8)；其中 (R8) 用到已发表的深度零惯性公式。因此每个部分互反映射在好表示上与 \(\operatorname{rec}_F\) 一致。这两条在代码中都是定理 {{status:code-review}}。

命题 3（占位值在弱局部–整体陈述 (LG) 中不起作用）。设 \(\mathrm{rc}\) 是部分互反映射，\(\sigma\in\operatorname{Irr}_n(F)\)，\(\mathrm{rc}(\sigma)\) 的 \(N=0\)，并且 \(\mathrm{rc}(\sigma)\) 的 Weil 群像是交换的，或者 \(F\cong\mathbb Q_p\) 且 \(\mathrm{rc}(\sigma)\) 是驯的。则 \(\sigma\) 是好的。

## 证明

几个经典事实。(a) 局部 Artin 映射在给定归一化下唯一。(b) \(W_F\) 的 \(n\) 维驯不可约表示形如 \(\operatorname{Ind}_{W_{F_n}}^{W_F}\xi\)，\(F_n/F\) 是 \(n\) 次不分歧扩张，\(\xi\) 是驯特征，\(\xi|_{I_F}\) 是 \(k_n^\times\) 的正则特征；两个这样的表示若在惯性群上同构，就相差一个不分歧特征的扭。事实上，在共轭之后可设 \(\xi|_I=\xi'|_I\)，于是 \(\xi'=\xi\mu'\)，\(\mu'\) 是 \(W_{F_n}\) 的不分歧特征，它是 \(W_F\) 的某个不分歧特征 \(\mu\) 的限制，而 \(\operatorname{Ind}(\xi\cdot\mu|_{W_{F_n}})=\operatorname{Ind}(\xi)\otimes\mu\)。(c) 深度零尖表示在 \(\mathrm{GL}_n(\mathbb Z_p)\) 上含某个 \(\tau_\theta\) 的膨胀，并且每个正则 \(\theta\) 都这样出现。

定理 1 的证明。由 (a) 与 (R2) 关于特征的唯一性，\(a=a'\)，并且 \(\mathrm{rc}\) 与 \(\mathrm{rc}'\) 在特征上一致。设 \(F\cong\mathbb Q_p\)，\(y_0\) 是 \(n\ge2\) 维深度零尖表示，按 (c) 含 \(\tau_\theta\)。由 (R7)，\(\mathrm{rc}(y_0)\) 是驯的；由 (R4) 它不可约，所以 \(N=0\)。由 (R8)，它在惯性群上的特征多项式由 \(\theta\) 决定，从而它在惯性群上的限制被决定；按 (b)，\(\mathrm{rc}'(y_0)\cong\mathrm{rc}(y_0)\otimes\mu\)，\(\mu\) 不分歧。由 (R7) 的中心特征律，两者行列式相同，所以 \(\mu^n=1\)，于是 \(\mu|_{W_{F_n}}\) 平凡，\(\mathrm{rc}'(y_0)\cong\mathrm{rc}(y_0)\)。对 \(y_0\otimes\chi\circ\det\) 用 (R7) 的扭律。最后，好的 \(x\) 的 Langlands 数据由好尖表示的 \(\nu^s\) 扭组成的片段给出，而好尖表示的扭仍是好的，由 (R3) 与 (R5) 得 \(\mathrm{rc}(x)=\mathrm{rc}'(x)\)。∎

命题 3 的证明。写 \(\sigma\) 为片段 \(\Delta_1,\dots,\Delta_r\) 的 Langlands 商。由 (R3)，\(N=0\) 迫使每个片段长为 \(1\)，\(\mathrm{rc}(\sigma)=\bigoplus_i\mathrm{rc}(\rho_i)\)，\(\rho_i\) 跑遍尖支集。交换的情形：每个 \(\mathrm{rc}(\rho_i)\) 不可约（R4）且像交换，由 Schur 引理是一维的，所以 \(\rho_i\) 是特征（R1），是好的。驯的情形：每个 \(\mathrm{rc}(\rho_i)\) 是驯不可约的，按 (b) 等于 \(\operatorname{Ind}\xi_i\)，\(\xi_i|_I=\theta_i\) 正则。取按 (c) 与 \(\theta_i\) 对应的深度零尖表示 \(y_i\)；由定理 1 的论证，\(\mathrm{rc}(y_i)\) 在惯性群上与 \(\mathrm{rc}(\rho_i)\) 同构，所以 \(\mathrm{rc}(\rho_i)\cong\mathrm{rc}(y_i)\otimes\mu\)，\(\mu\) 不分歧。由 (R7) 的扭律 \(\mathrm{rc}(y_i\otimes\mu\circ a^{-1}\circ\det)=\mathrm{rc}(\rho_i)\)，再由单射性 \(\rho_i=y_i\otimes\mu\circ a^{-1}\circ\det\)，是好的。∎

命题 2 的证明梗概。(R1)、(R2)、(R4) 及 (R7) 中的扭、中心特征与对偶，是 \(\operatorname{rec}_F\) 的刻画性质；(R3) 是 Zelevinsky–Langlands 字典；(R5)、(R6) 是扭与中心特征的特例；单射性来自 \(\operatorname{rec}_F\) 是双射；“深度零对应驯参数”与 (R8) 是深度零的本质驯对应（[[local-langlands-gln]]）。

### 占位值为什么无害

\(F\not\cong\mathbb Q_p\) 时，每个维数至少 \(2\) 的尖表示都取占位值；\(F\cong\mathbb Q_p\) 时，不是深度零表示之扭的尖表示取占位值。所以构造出的映射不是局部 Langlands 对应：在好表示之外它不单射，也不与对偶相容。律是专门设计成占位映射也能满足的：单射、对偶、扭与中心特征只对好表示要求；(R6) 只约束 \(|\det|\)，而 \(e(y)\) 正是为了匹配它而选取；\(J_n\) 不可约，满足 (R4)。命题 3 说明这无害：弱局部–整体陈述 (LG) 的非平凡比较都要求 \(N=0\)，并要求参数交换或驯，所以只在好的局部分量处触发，而在那里 \(\mathrm{rc}=\operatorname{rec}_F\)；在其余的位，(LG) 只断言维数（[[weak-local-global-lg]]）。占位值在 (LG) 中无害，并不说明它在别处也无害：凡把 \(\mathrm{rc}\) 当作真正的局部 Langlands 对应用在好表示之外的地方，结论都不可靠。

### 在路线中的位置

\((\mathrm{LLC}^{-})\) 在路线中出现三次。它的律是 (LG) 中比较条件的量化对象。它是开放文献陈述 \(O\) 的一个分量，与 (LG) 一起填入酉群假设束 \(P\) 的局部输入，用于构造主假设清单中依赖参数的开放参数陈述（[[open-literature-statements]]、[[unitary-group-hypotheses]]、[[master-hypothesis-list]]）。在构造 (LG) 时，坏位处的相容 (R2) 也用到它（[[bad-places-r1-r2]]）。

### 追踪到哪里

存在性、定理 1、命题 2 与命题 3 所需的两条引理（交换不可约参数是一维的；\(\mathbb Q_p\) 上参数驯的尖表示是深度零的扭）都是代码中的定理，陈述已读；上面给出了定理 1 与命题 3 的完整证明。构造第二步所依赖的 \(\mathbb Q_p\) 上深度零参数化与占位参数的存在，只读到陈述。

## 例子

一个由律决定的参数。\(F=\mathbb Q_3\)，\(\theta\) 是 \(\mathbb F_9^\times\) 的 \(8\) 阶特征，\(y_0\) 是相应的深度零尖表示。任何部分互反映射都把 \(y_0\) 送到一个驯的不可约表示，它在惯性群上的特征多项式是 \(X^2-i\sqrt2\,X-1\)（[[local-langlands-gln]] 的例子），行列式由中心特征决定；由定理 1，它就是 \(\operatorname{rec}_F(y_0)\)。

一个占位值。设 \(F\) 是 \(\mathbb Q_3\) 的不分歧二次扩张，\(y\) 是 \(\mathrm{GL}_2(F)\) 的深度零尖表示。因为 \(F\not\cong\mathbb Q_3\)，\(y\) 不是好的，取值 \(J_2\otimes|\cdot|^{e(y)}\)。若 \(|\omega_y(\varpi)|=q^{-c}\)，则 \(|\det(J_2\otimes|\cdot|^e)(\Phi)|=q^{-2e}\)，(R6) 要求 \(e(y)=c/2\)。在这样的位处，(LG) 只断言 \(r|_{G_{E_w}}\) 是二维的。

## 在本问题中的作用

\((\mathrm{LLC}^{-})\) 与 (LG) 一起构成承重点 (E) 中关于 Galois 表示的部分（[[load-bearing-e-galois-bc]]）。它把局部 Langlands 对应中路线真正需要的部分分离出来：特征、深度零与 Langlands 分类，没有 \(L\) 因子与 \(\varepsilon\) 因子。与文献的逐项比较见 [[lg-vs-literature]]。

## 出处

- paper-jaswal-zenodo §5.3（\((\mathrm{LLC}^{-})\) 的陈述、好尖表示、占位参数 \(J_{w,n}\)；它不是局部 Langlands 对应），Table 2。
- 局部 Langlands 对应与深度零：Harris–Taylor 2001；Henniart 2000；Bushnell–Henniart 2005；Green 1955。Langlands 分类：Zelevinsky 1980。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean`（`GoodCusp`、`Good`、`TypeLaw`、`LawsT`、`IsRecT`、`RecTExists`、`RecTUnique`、`isRecT_of_isRec`）；`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTExists.lean`（`UpperTheory.Zero.LLC.recTExists`）；`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/RecTUnique.lean`（`recTUnique`）；`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/LocalCentralUnits/CuspEx.lean`（`cuspEx`）；`src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/RecTTransport.lean`（`JunkEx`、`TameUniq`）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/InertCharpoly/CharPolOfInert.lean`（`dim_one_of_dvd`、`dz_of_cusp`）。
