## 内容

本页逐条列出本书依据的文本与所钉的代码说法不同的地方，以及本书有意不跟随文本的地方。代码是最终依据。每一行都同时对照了文本原文与代码中的声明；对不上的条目不列。常数不同而都成立的写法（例如从整数过渡到实数时用 \(12/y\) 还是 \(26/y\)）、文本自己说明了的等价改写，也不列。原始归档的旧分歧表是对另一份代码的阅读记录，随原始路线归档（[[original-route]]）。

各列的意思：“位置”是文本中的节、定理与页码；“文本的说法”与“代码或本书”并列两边；“后果”说这个差别对论证或对读者有什么影响；最后一列给出本书讲同一内容的页。文本按角色称呼：主线文本（[[mainline-text]]）、首读提纲、习题讲义、详细讲解（[[comparison-texts]]）。各行对照的 Lean 声明列在出处，按行号查。

### 主线文本

| 行 | 位置 | 文本的说法 | 代码或本书 | 后果 | 本书在哪里讲 |
|---|---|---|---|---|---|
| 1 | §1.3 的对应表（第 5 页） | 与 Stepanov 方法对应时，高阶消失对应“每个素数处”theta 函数导数的可除性；次数界对应“阿基米德大小与高度” | 计入的可除性只在 \(K\) 中不分裂且小于 \(x_1\) 的素数处；在分裂的素数与 \(p\ge x_1\) 处得益为零，因而在层素数 \(N\) 处也为零。次数界一行中，大小在阿基米德位读出，指标在有限位读出 | 对论证无影响；表中两行说得过宽 | [[stepanov-method]] 的对应表按代码写 |
| 2 | §1.3（第 5 页） | 在每个素数 \(\ell\) 处，可除性经由为这个素数选取的特征 \(\xi_\ell\) 扭转的链读出 | 扭按素位 \(\iota=(\ell,j)\)，\(j\colon\mathbb C\simeq\overline{\mathbb Q}_\ell\) 选取，同一个 \(\ell\) 上的不同 \(\iota\) 可以用不同的扭；文本 §36.1 的定义本身写的也是 \(\xi_\iota\)。代码中高度文件的文件头同样说“每个素数” | 乘积公式逐个素位使用，按素数选扭的说法不够 | [[twist-for-each-prime]]、[[gram-determinant-squeeze]] |
| 3 | §1.3（第 5 页）、§2.2（第 9 页）、§9.2（第 36 页） | 所有 Hermite 空间都是定的，其上的自守形式是 Gross 意义下的代数模形式；目标 \(\mathcal T\) 是定酉群 \(\mathrm U(Y_0)\) 上的形式 | 对 \(j<m\)，\(Y_j\) 的 Gram 矩阵是 \(X_j\) 上的单位矩阵加一串反对角块（双曲平面与 \(\langle-N\rangle\)），在 \(E^+\) 的每个实位处有 \(\lfloor(m-j)/2\rfloor\) 个负平方；定的只有 \(Y_m\)、各 \(X_j\) 与各 \(V_j\)。文本 §15 开头（第 79 页）与首读提纲 §8 也这样说 | 目标形式是不定酉群上的自守形式，在无穷处由一个 Harish-Chandra 参数规定，不是有限个类上的函数；首读提纲指出 Poincaré 级数正需要不定的目标空间。三条定理的陈述不受影响 | [[target-forms]]、[[target-lattice]]、[[main-inequality]] |
| 4 | §1.4（第 6 页） | 本文完整证明第二部分（约 12.2 万行代码所做的论证） | 第二到第六部分的关键步骤有些只是断言：seesaw 恒等式（§18）中堆叠映射的迷向性、常数 Jacobian 与分裂特征的相消；§32 中几条 theta 特有的输入；§40 的分母界离开代码无法独立地读 | 这些部分不能代替代码作为证明；本书在那里直接读代码 | [[mainline-text]]、[[seesaw-identity]]、[[chain-norm-factorisation]]、[[denominator-bound]] |
| 5 | §1.4（第 6 页） | 证明的数学正确性由形式验证确立 | 机器检查只说明内核接受了所写陈述的证明；陈述是否就是想要的数学、论证是否可读，要另行判断；数学论证尚无经同行审阅的书面证明 | 本书不采用这句话 | [[no-human-proof]]、[[community-checks]] |
| 6 | §2.3（第 10 页）；定理 18.15（第 122 页） | seesaw 恒等式 \(\Theta_\xi\circ\mathcal P=c_{\rm ss}B_\xi\)，常数 \(c_{\rm ss}\ne0\) | 代码的定理只断言常数非零，不断言右边的复合提升非零（代码的阅读指南明说）；文本 §18 的证明在 \(c_0C=0\) 时取零链数据，右边就是零，但正文没有指出 | 恒等式可以是平凡的。定理 A 只用它给出上界，零向量满足任何上界，论证不受影响 | [[seesaw-identity]] |
| 7 | §2.7（第 12 页） | \(m\) 不能超过约 \(\sqrt x\)：相邻提升的权的间隔 \(\Delta=2r^8\) 要压过秩，而所有提升的权都留在 \(\kappa\) 的 \(x^{42}\) 之内 | 代码中这个条件是 \((4m+1)r^8\le x^{42}\)，由 \(r\ge x^5\) 只推出 \(m\lesssim x^2\)。真正的限制是三条不等式：定理 C 的比较算子与分母，以及定理 A 在 \(N\) 处的损失，每条都给出 \(m^2\lesssim x(\log b)^c\)。首读提纲给的理由（这几项代价按 \(m^2\) 增长）与代码一致 | 文本的理由推不出 \(\sqrt x\) | [[sizes-of-data]] 末节、[[one-sided-bound]] 命题 5 |
| 8 | §2.7（第 12 页）；§9.3–9.4（第 37 页） | 主不等式的证明记 \(\beta=h_{\rm main}-m\,\mathrm{rem}+\ell_0\)、\(\ell_0=fa\log^4b\)、\(\iota_0\)；数据的小参数在 §2.7 记 \(\varepsilon\)，在定理 9.6 的证明中记 \(\delta\)（\(\varepsilon=7\delta\)），而 \(\delta\) 在定理 C 中又是指标的界 | 本书记 \(B\)、\(E_0\)、\(I_0\)；小参数记 \(\eta\)（代码记 \(\varepsilon\)），\(\varepsilon=7\eta\) 只留给最后的指数，\(\delta\) 只表示指标 | 只是记号；本书避开了 \(\beta\)（它已用于判据与 \(\beta_\ell\)）与 \(\delta\) 的两用 | [[main-inequality]]、[[one-sided-bound]]、[[symbol-table]] |
| 9 | 定理 8.11（第 33 页）；附录 B.4（第 460 页） | 对数窗口中的素数：称为 Siegel–Walfisz 定理的推论，在附录 B.4 由零点区域经 Newman 的围道论证证明 | 代码也用 Newman 的围道论证。本书则从 Siegel–Walfisz 定理推出，后者作为经典结果引用 | 陈述相同；本书的证明依赖一条已发表的定理，代码与文本的证明自成一体 | [[existence-of-data]]、[[zero-free-region-dirichlet]]、[[contour-shift-residues]] |
| 10 | §7 开头（第 23 页）与参考文献 | 相关文献 *Pentes des fibrés vectoriels adéliques sur un corps global* 的年份为 2008 | 代码中高度文件的文件头写 2006 | 无；该文发表于 2008 年 | [[product-formula]]、[[bost-slope-inequality]] |
| 11 | 定理 17.5 (e)（第 101 页） | 若 \(A\cdot f\) 在层 \(N\) 是标准的，且 \(A(Nd)^L\) 整除 \(M\)，则 \(Mf\) 不增大规 | 代码还假设核的尺度 \(c\) 在 \(p\) 处是整的，即 \(\lVert\iota_pc\rVert\le1\)；文本自己的证明也用到 \(\lvert c\rvert\le1\) | 照写的陈述比所证的强，补上这条假设即可 | [[gauge]] |
| 12 | 定义 21.1、命题 21.2（第 143–144 页） | 只假设 \(O\) 是特征零的整环 | 代码假设 \(O\) 是赋值环；文本 (d) 的证明用到赋值整环上的初等因子 | 同上 | [[edges-halfway]] |
| 13 | §22.2，定理 B 的证明（第 159 页） | 取 \(\varepsilon=5b^{-4}\le(8b^2)^{-1}\) 应用“一个平移”定理 | 那条定理要求近等距的误差与二阶矩的误差都不超过同一个 \(\varepsilon\)；二阶矩的输入是 \(1+9b^{-4}\)，所以要取 \(\varepsilon=(8b^2)^{-1}\) | 写法不严，结论成立 | [[proof-of-theorem-b]]、[[few-translates-fill]] |
| 14 | §36.1（第 356 页）；定理（§40.4，第 390 页）与定理（§45.2，第 447 页） | \(\beta_\ell\)：在 §36.1 的定义中，投影的分母至多 \(e^{\beta_\ell}\)，且 \(\sum\beta_\ell\) 不超过预算；在 §40、§45 中，分母至多 \(\ell^{\beta_\ell}\) | 代码中是两个量：对数单位的份额，与 \(\ell\) 的指数，两者差一个因子 \(\log\ell\) | 记号前后不一，落在定理 C 的输入上 | [[regular-families]]、[[denominator-bound]]、[[clearing-bound-budget]] |
| 15 | §1、§9.5；§8；§12；§40 | \(N\) 有四种意思：特征的模；层素数；一个行数；选定位上 \(\prod_w\mathrm{GL}\) 的阶 \(n_{\rm ch}\) | 代码在注释中也把 \(N\) 用于选定位上群的阶，阅读指南列出了这类复用 | 只是记号，读时按节分辨 | [[symbol-table]] |
| 16 | 附录 C 开头（第 484 页）；附录 E.5（第 491 页）；引理 36.3、定理 36.4（第 357 页） | 每条属于论证的编号陈述都带锚点，即陈述并证明它的声明的列表；锚点与它们用到的同目录声明覆盖主定理依赖锥的 98.7% | 第五、六部分的锚点多挂在小节上：第五部分 69 行中 18 行是陈述，第六部分 59 行中只有 3 行。引理 36.3 只锚到一条一行的引理；定理 36.4 锚到外层的存在性声明，陈述本身是另一条声明 | 在最需要逐条对照的地方，要自己到代码里找；98.7% 这个数本书没有核对 | [[cost-of-one-lift]]、[陈述与声明的对应表](#/book/ap-anchors) |
| 17 | 命题 B.17（第 463 页） | 证明的最后一步：“由于 \(\operatorname{Re}(1-s)\ne0\)”，由 \(L(1-s,\bar\psi)=0\) 推出 \(L(1-s,\bar\chi)=0\) | 这一步不需要这个条件：\(L(s,\bar\chi)\) 等于 \(L(s,\bar\psi)\) 乘以有限个 Euler 因子，零点仍是零点；命题的假设 \(\operatorname{Re}s\ne0\)、\(s\ne1\) 也不给出它 | 无；条件多余 | [[endgame-reduction]] |
| 18 | 定理 B.21（第 466 页） | Chowla–Selberg：有一个在每个 \(p\) 进位都是单位的数 \(u\)，使每个共轭格的面积乘以 \(\lvert\sigma(u)\rvert^2\) 都等于 \(\pi e^{c_K}\cdot2\pi/\sqrt d\)，\(c_K=\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_K)\)；说明中只讲方法（Kronecker 极限公式对类求和，不用 Gamma 值），常数没有推导 | 代码陈述同一个常数，并由 Kronecker 极限公式对类群求和、再加上同源的整性证明它 | 单读文本无法核对这个常数；要核对就读代码，或从经典的 Chowla–Selberg 公式换算（规范化不同） | [[chowla-selberg-formula]]、[[kronecker-limit-formula]] |
| 19 | 附录 B 开头（第 457 页）；定理 B.29（第 472 页）、定理 B.39 (c)（第 482 页） | 附录 B 收录“论证所依赖的文献结果”及其出处，其中有两个 Hermite 空间上迹的比较，与奇类长度的一个显式界（各自的出处说明也提到改了形式） | 代码的文件头写明是自己的形式：迹的比较用大间隙离散序列的可积幂等核代替伪系数；奇类只证明大小显式的一个上界，而主猜想给出的是更强的结论 | 没有可以对照的已发表陈述；这两条应当看作代码自己证明的变体，而不是可以直接引用的文献结果 | [[simple-trace-formula]]、[[odd-class-bound]] |

### 首读提纲

| 行 | 位置 | 文本的说法 | 代码或本书 | 后果 | 本书在哪里讲 |
|---|---|---|---|---|---|
| 20 | §8（第 29 页）、§14（第 40 页） | 交换恒等式“应用 \(m^2\) 次，每次网格的一个方格”，把扭从整条链移到单步提升 | 链的行列式之比分解成 \(m(m-1)/2\) 个两两之比（\(1\le i<j\le m\)）与 \(m\) 个单步提升的比；\(m^2\) 次转向属于辅助形式的周期转移 | 把两个机制混在一起；不影响第 9–10 步，那里只用定理 C 的陈述 | [[chain-norm-factorisation]]、[[auxiliary-forms]] |
| 21 | §8（第 23 页） | 例子中 \(H=1+\sqrt2\) 的范数为 \(1\) | \(N(1+\sqrt2)=(1+\sqrt2)(1-\sqrt2)=-1\)，所指的是范数的绝对值 | 笔误，不影响例子要说明的事 | — |
| 22 | §6（第 15 页） | 1680 已经足够：把两个版本代码中的 18480 全换成 1680、小素数的界 \(p\ge13\) 换成 \(p\ge11\) 后重建，都编译通过 | 所钉的代码处处要求 \(18480\mid q_0\) | 本书照代码取 18480 的倍数；这次重建是提纲作者的自述，本书不做构建，没有核对 | [[sizes-of-data]]、[[community-checks]] |
| 23 | §6，定理 6.2（第 15–16 页） | 对每个素数 \(p\equiv3\pmod4\) 与每个 \(a\)，\(p^{\lfloor ap/(p^2-1)\rfloor}\mid A_a\)，其中 \(A_a\) 是双纽线正弦在 0 处的 \(a\) 阶导数；引自同一作者 \(\zeta\) 情形导读的第一版 | 那一版本书没有。本书手里的 2026-11-21 版只有数值与启发式的说明，并对一个模型级数证明了指数至少 \(a\,p/(p^2-1)-O(1+\log_pa)\)，不是取整的形式。代码不涉及双纽线 | 本书把这个速率写成未证的一步 | [[gram-determinant-squeeze]] |

### 习题讲义

| 行 | 位置 | 文本的说法 | 代码或本书 | 后果 | 本书在哪里讲 |
|---|---|---|---|---|---|
| 24 | 总览，恒等式一表 | “交换”：方格中经过一角的匹配提升之和，是经过另一角之和的标量倍；标量可能为零 | 交换恒等式的标量 \(c\) 满足 \(\lvert c\rvert^2=C\cdot\bigl(\text{Hecke } L \text{ 值之积}\bigr)\ne0\)；可能为零的，是网格中一个方格的恒等式里的常数。讲义讲交换恒等式的那一张自己写的是 \(c\ne0\) | 名字用混：表中把方格恒等式记在“交换”名下 | [[exchange-identity]]、[[auxiliary-forms]] |

### 详细讲解

| 行 | 位置 | 文本的说法 | 代码或本书 | 后果 | 本书在哪里讲 |
|---|---|---|---|---|---|
| 25 | 命题 5.2（数据的选取） | \(\log b\asymp(\log x)^6\)，\(\log x_1\asymp\log x\)，a-位与 b-位个数之比 \(T/\#\Phi_b\) 满足 \(\log(T/\#\Phi_b)\ll\sqrt{\log x\log\log x}\)；去掉代码数据中的条件 \(T\le\#\Phi_b\log b\)，并放宽一条整除条件（讲解中记 \(A\)、\(B\)） | 代码取 \(\log b\in[x^\eta,x^\eta+1]\)、\(x_1=\lfloor\exp(x^{\eta/6})\rfloor\)，\(T\le\#\Phi_b\log b\) 是数据的一个字段 | 讲解的数据不是代码的数据，代码的主不等式不能直接用于它们。那个字段在代码中只用于主量非负与最后一步的除法，讲解对主量非负另给了逐项的证明 | [[sizes-of-data]] |
| 26 | 命题 6.2、7.3 及其输入 | 定理 A 的误差为 \(C_1fa\log b\)；补全用的辅助形式的平方长度至多 \(\exp(bx^{203})\)；链的体积比 \(Z(1)/Z(\xi)\) 的高度至多 \(D(b+C_2fa\log b-\mathcal A)\) | 代码中定理 A 的误差为 \(fa\log^4b\)；补全的辅助形式的平方长度至多 \(\exp(x^{202}b^2)\)；链的体积比的高度至多 \(D(b+fa\log^4b-h)\)，\(h\) 为主量 | 这些更强的大小没有代码支持，讲解在注记中写明它们与代码不同。其中补全形式的界在讲解的参数下是承重的：若只有代码的界，讲解的定理 7.4 照写不成立 | [[proof-of-theorem-c]]、[[auxiliary-forms]] |
| 27 | 定理 7.4、命题 7.5 | \(mS\le C\,fa\log b\)；\(R(y)\le y^{-1/2}\exp\bigl(C\sqrt{\log y\log\log y}\bigr)\) | 代码：\(m\cdot\mathrm{rem}\le fa\log^5b\)，\(R_{q_0}(y)\le y^{-1/2+\varepsilon}\) | 更强的界依赖上一行的输入，没有代码支持；本书不采用，只在核心思路中作为未核实的延伸提到 | [[main-inequality]]、[[one-sided-bound]]、[什么是新的](#/ideas-novelty) |
| 28 | 命题 3.1、3.2，引理 4.2，命题 7.5 | 判据假设的是平均 \(P(Y)=Y^{-1}\int_1^YR\) 的 Mellin 可积性；扭零点的计数用 Heath-Brown 的二次大筛法；\(x_1\) 由 Mellin 平均选取；从整数到实数，每个区间 \([16^k,16^{k+1}]\) 只取一个四次方 | 代码：对类中每个素数 \(d\) 假设逐点的 \(R(x)\le x^{\beta-1}\)；零点计数由 theta 积分与 Pólya–Vinogradov 得到；第二个截断处用素数定理；在每个大整数处估计，再以 \(26/y\) 过渡到实数 | 这是另一条推导，讲解在注记中逐条写明；新的论证没有形式化 | [[one-sided-criterion]]、[[choice-of-d]]、[[one-sided-bound]] |
| 29 | 附录 A | 书面论证在这里引用已发表的尖点基变换定理与内形式上的重数公式 | 代码不以这两条定理为输入：相应的步骤都由它自己证明的较弱形式代替（只在实位不同的酉群之间的迹比较、重数相等、基变换的弱形式），不用重数公式 | 讲解的书面论证比形式证明依赖更多的文献 | [[simple-trace-formula]]、[[base-change-unitary-gl]] |

## 证据与范围

每一行都在三处核对过：文本原文（主线文本 1.0.0 版的源文件；首读提纲本书托管的 1.5.6 版及其后的 1.5.7 版；习题讲义的源文件；详细讲解的源文件）、代码中出处所列的声明及其文件头，以及本书相应的页。只有两处无法从两边核对：行 22 的重建是提纲作者的自述，本书不做构建；行 23 所引的那一版导读本书没有。这两行照录文本，并写明这一点。

这张表不是各文本错误的全表。它只收本书写到的地方与对四份文本的对照中发现的地方；四份文本各自没有读到的部分见[[mainline-text]]与[[comparison-texts]]的“证据与范围”。证明路线后面各组写成时，新的分歧接着记在这里。

## 在本问题中的作用

本书以代码为准讲论证，以主线文本为主线，以其他文本作对照。读者拿任何一份文本对照本书时，这张表说明哪里会对不上、为什么、本书在哪一页按代码写。对一位想核对某一步的数学家，第 4、11、12、16 行指出主线文本不能直接当证明用的地方；第 25–27 行说明为什么详细讲解中更强的界不是这份代码所证的。

## 出处

- 主线文本：Liu，*The Rhythm of Primes*，1.0.0 版（paper-liu-rhythm），源码仓库 `AlienMuse/the-rhythm-of-primes` 提交 `6baeb541`。行 1–3：§1.3（第 5 页，对应表与方法），§2.2（第 9 页），§9.2（第 36 页），§15 开头（第 79 页），§36.1 的定义（第 356 页）；行 4、5：§1.4（第 6 页），§18 定理 18.15 的证明，§32 的引理（两条对角线、指标计数、Gauss 和常数），§40.4（第 390 页）；行 6：§2.3（第 10 页），定理 18.15（第 122 页）及其证明；行 7：§2.7（第 12 页）；行 8：§2.7，定理 9.4 的证明，定理 9.6 的证明，§9.2 的定理 C；行 9：定理 8.11（第 33 页），附录 B.4（第 460 页）；行 10：§7 开头（第 23 页），参考文献 [Gau08]；行 11：定理 17.5 及其证明 (e)；行 12：定义 21.1、命题 21.2（第 143–144 页）及证明 (d)；行 13：§22.1 定理“一个平移”，§22.2 定理 B 的证明（第 159 页），定理“张成定理的输入”(c)(d)；行 14：§36.1 的定义（第 356 页），§40.4 的定理（第 390 页），§45.2 的定理（第 447 页）；行 15：§1.1、§9.5、§8（层素数）、§12（行数）、§40.3（\(N=n_{\rm ch}\)）；行 16：附录 C 开头（第 484 页），附录 E.5（第 491 页），引理 36.3、定理 36.4（第 357 页），以及锚点表；行 17：命题 B.17（第 463 页）及其证明；行 18：定理 B.21（第 466 页）及其“出处与证明”；行 19：附录 B 开头（第 457 页），定理 B.29（第 472 页），定理 B.39 (c)（第 482 页）及其出处说明。
- 首读提纲：M. O. Rubinstein，*An outline of the shortened proof of the Riemann Hypothesis*，Hexagon 2611.01258v2（1.5.6 版，paper-rubinstein-outline），页码按这一版；1.5.7 版（2026-11-29）中的对应文字相同。行 20：§8 “How the inner products are used”（第 29 页）与 §14 第 (3) 步（第 40 页）；行 21：§8 “Why a Gram determinant”（第 23 页）；行 22：§6（第 15 页），以及开头 “The argument in brief” 中 \(Q\) 的说明；行 23：§6 定理 6.2（第 15–16 页）与参考文献 [7]；行 3 所引：§8 “How the vectors are built”（第 25 页）；行 7 所引：§9 “The cancellation” 与 §14 末段。
- \(\zeta\) 情形导读：M. O. Rubinstein 等，*The Alpöge–Claude proof of the Riemann hypothesis explained for the Riemann zeta function*（paper-rubinstein-zeta），2026-11-21 版，Part I §3 与 Part II §2 的式 (II.5)；首读提纲所引的是 Hexagon 2611.00832v1，本书没有这一版。
- 习题讲义：P. D. Nelson 编，*GRH via exercises*（paper-nelson-workbook），对照的提交 `4eee051b`。行 24：总览（overview）中“identities between lifts”一表的 Exchange 行，以及习题单 *The exchange identity* 中的定理（\(\lvert c\rvert^2=C\,\mathrm{ex}_h\ne0\)）。
- 详细讲解：Yutian Li，*Alpöge's proof of the generalized Riemann hypothesis for Dirichlet L-functions: a detailed exposition*，Hexagon 2611.01264v1（paper-li-exposition），对照的源码提交 `7aec823f`。行 25：命题 5.2 与式 (eq:scales)、(eq:rb) 及其 Lean 注记；行 26：命题 6.2、命题 7.3 与式 (7.x)，§11 中的损失额度，附录中的补全族 (auxcomplete20-family-short) 及其 Lean 注记；行 27：定理 7.4、命题 7.5；行 28：命题 3.1、3.2、引理 4.2、命题 7.5 各自的 Lean 注记；行 29：附录 A，引用 M. Harris 与 J.-P. Labesse 的尖点基变换（Theorem 2.2.2）与 Kaletha–Minguez–Shin–White 的重数公式（Theorem 1.7.1）。
- 代码：`lsernau/grh-lean` 提交 `72fead102f663d5c7a407964a13dc0cf9d977207`，目录 `grh/src`。各行对照的声明：
  - 行 1：`New.Data.gain_eq_zero`（`New/UpperBound/Size/Estimates.lean`），`New.Data.smallNonsplitPrimes`。
  - 行 2：`New.Data.IsRegularFamily`、`New.Data.exists_hasSmallRatios_heightLe_liftDeterminant_div`（扭族以 `PrimePadicIso` 为指标，`New/Determinant/Twist/LongForms.lean`）；`New/Reduction/Lattices/Heights.lean` 的文件头。
  - 行 3：`New.Data.spaceY`、`New.Data.spaceY_gram_eq`、`New.Data.isStd_spaceY_of_le`、`New.Data.signsY`（`New/UpperBound/Objects/Rows.lean`、`Parameters.lean`）；`New.Data.targetForms`；`GUIDE.md` §2。
  - 行 6：`New.Data.seesaw_identity`（`New/UpperBound/Seesaw/SeesawIdentity.lean`）；`GUIDE.md` §2 的 seesaw 条目。
  - 行 7：`New.Data.shiftedWeight_mem_Icc`（`New/Reduction/Data/LevelAndTwists.lean`）；三条不等式：`New.Data.heightLe_liftDeterminant_ratio` 中的 `h_bound` 一步，`New.Selmer.sum_clearingBound_add_padicValNat_le`，`New.Data.sum_allowedLoss_mul_log_le`。
  - 行 8：`New.star_inequality`、`New.eventually_exists_data_scales`、`New.eventually_primeRemainder_natCast_le`（以 `ε` 为小参数）。
  - 行 9：`New.exists_prime_modEq_one_log_mem`（`Lib/Analytic/Primes.lean`）。
  - 行 10：`New/Reduction/Lattices/Heights.lean` 文件头的 “Relation to the literature”。
  - 行 11：`New.Parameters.smul_mem_raises_of_dvd`（`New/UpperBound/Kernels/ThetaLiftGauge.lean`，假设 `hc : ‖ιₚ c‖ ≤ 1`）。
  - 行 12：`New.exists_isEdgePairing` 等（`New/UpperBound/ElementaryDivisors/Edges.lean`，假设 `[ValuationRing O]`）。
  - 行 13：`New.isSpread_of_second_moment`、`New.Data.enough_forms`（`New/Spanning/SecondMoment/`、`New/Reduction/ShortAndEnough.lean`）。
  - 行 14：`New.Data.ClearsProjection`、`New.Data.HasSmallRatios`（对数单位）与 `New.Selmer.clearingBound`（\(\ell\) 的指数）。
  - 行 15：`GUIDE.md` §4 中关于字母复用的一段。
  - 行 16：`New.Data.mFoldTwist_one_pow`（引理 36.3 的锚点）；`New.Data.exists_hasSmallRatios_heightLe_liftDeterminant_div`（定理 36.4 的锚点）与陈述本身 `New.Data.heightLe_liftDeterminant_ratio`（`New/OneLift/LiftVolumeHeight.lean`）。
  - 行 17：`New.gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`（`Lib/Analytic/ZeroSymmetry.lean`）。
  - 行 18：`New.CMLattice.chowla_selberg`、`New.chowlaSelbergConst`（`Lib/CM/ChowlaSelberg.lean`、`Lib/General/NumberTheory/ImaginaryQuadraticField.lean`）。
  - 行 19：`New.trace_comparison`（`Lib/Adelic/TraceFormula/TraceComparison.lean` 的文件头），`New.exists_length_shaOdd_le`（`Lib/Cyclotomic/OddSha.lean` 的文件头）。
  - 行 20：`New.Data.exists_chainDeterminant_one_div_eq`（`New/Determinant/Twist/LongForms.lean`，乘积 \(\prod_{0<i<j\le m}\)）；`New.Data.exists_transfersPeriods_first_last`（`New/Determinant/AuxiliaryForms/DiagonalTurns.lean`，“the m ^ 2 turns composed”）。
  - 行 22：`New.Parameters` 的条件 `dvd_q₀ : 18480 ∣ q₀`，`New.eventually_primeRemainder_le_rpow`。
  - 行 24：`New.exchange_identity`（`New/Determinant/Exchange/TheoremForPartners.lean`）；`New.Exchange.one_square_identity_of_isEdgeFamily`（`New/Determinant/Exchange/OneSquare.lean`，常数“may be zero”）。
  - 行 25：`New.Data` 的字段 `towerDeg_le_card_bPlaces_mul`（`New/Reduction/Data/AdmissibleData.lean`），它的用处 `New/Reduction/PrimeSums.lean` 与 `New/Reduction/OneSidedBound.lean`；`New.eventually_exists_data`。
  - 行 26：`New.Data.span_short_integralRamified_eq_top`；`New/Determinant/AuxiliaryForms/SpanningForms.lean` 中平方长度 `exp (D.x ^ 202 * D.b ^ 2)` 的定理；`New.Data.IsAuxiliaryForm`；`New.Data.heightLe_chainDeterminant_one_div`。
  - 行 27：`New.star_inequality`、`New.eventually_primeRemainder_le_rpow`。
  - 行 28：`New.LFunction_ne_zero_of_primeRemainder_le`、`New.zero_density_quadTwist`、`New.eventually_abs_primeRemainder_le`、`New.primeRemainder_sub_primeRemainder_floor_le`。
  - 行 29：`New.trace_comparison`；`REFERENCES.md` 中 Harris and Labesse (2004) 一行。
- 本书各页：上表最后一列；行 3 所说的目标形式，以 `GUIDE.md` 的词汇表 “target form” 一条为准。对照的依据：本书 2026-11-30 对四份文本与代码的对照记录，以及证明路线 B1–B5 各批写作时的记录（未公开）；各行在 2026-12-01 逐条对着原文与代码重读过。
