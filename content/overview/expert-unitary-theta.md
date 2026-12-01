写给酉群、theta 对应与自守形式的代数理论方向的读者。这一块构造证明的核心对象：酉群之间 \(m\) 次 theta 提升构成的链，以及沿定酉群的链构成的复合提升。它证明定理 A（短形式），并为定理 C 提供一次提升的范数、链的范数分解与一次提升的代价。除 seesaw 恒等式与大秩时 theta 提升的非零给出了证明的框架外，本书目前只读了这一块的陈述。

## 这一块证明了什么

记号见[导言](#/expert-intro)。所有 Hermite 空间都在 \(E\) 上。空间 \(X_j\)、\(V_j\) 与 \(Y_m\) 是**定的**：酉群在 \(E^+\) 的每个无穷位处紧。\(W_j\) 有 \(m-j\) 个负号，\(Y_j\) 有 \(\lfloor(m-j)/2\rfloor\) 个负号，所以 \(Y_0\) 是不定的。定酉群上的自守形式是 Gross 意义下的代数模形式：有限个双陪集上取值于一个有限维表示的函数，在每个素数处有自然的整结构，Petersson 内积是有限和（[[algebraic-modular-forms]]，[[definite-unitary-groups]]）。不定的 \(\mathrm U(Y_0)\) 上的目标形式没有明显的整结构，它们的整性经由链 \(\Theta_\xi\) 在定的 \(\mathrm U(Y_m)\) 上读出（[[target-lattice]]）；另一方面，定理 B 所用的 Poincaré 级数正需要 \(\mathrm U(Y_0)\) 不紧（[自守形式与 Poincaré 级数](#/expert-automorphic)）。

*空间与映射。* 空间 \(X_0,\dots,X_m\) 的秩是 \(n_j=k+j(t+1)\)；\(Y_0,\dots,Y_m\) 的秩是 \(r+jt\)，\(Y_m\subset X_m\) 余维为一；对 \(1\le j\le m\)，\((W_j,V_j)\) 是秩为 \(r\) 与 \(r+t\) 的下降对，\(W_j\) 与 \(Y_0\) 只在实位处的符号不同（[[spaces-x-y-w-v]]）。**源空间** \(\mathcal S\) 是 \(\mathrm U(X_0)\) 上权集中在 \(a\)-位、在层 \(N\) 处分歧的形式；**目标空间** \(\mathcal T\) 是 \(\mathrm U(Y_0)\) 上的好形式，由 \(\bar G=\prod_w\mathrm{GL}_r(\mathbb F_w)\) 的群代数中一个由 Green 特征构成的幂等元 \(e_0\) 切出（[[source-forms]]，[[target-forms]]，[[labels-good-forms]]）。**Poincaré 映射** \(\mathcal P\) 把源形式送到在 Petersson 内积中表示其 Bessel 周期的形式（[[poincare-map]]）。对每个扭 \(\xi\)，**链** \(\Theta_\xi\) 是 \(m\) 次 theta 提升 \(Y_{j-1}\to Y_j\) 的复合，第 \(j\) 次用 \(\mathrm U(1)\) 的权为 \(-\kappa_j\) 的特征 \(\mu_j^0\xi^j\)，\(\kappa_j=\kappa+(j+\tfrac12)\Delta\)（[[lift-chain]]）。**复合提升** \(B_\xi\) 是链 \(X_0\to\cdots\to X_m\) 的有限组合，限制到 \(Y_m\)（[[composite-lift]]）。

**定理 1（seesaw 恒等式）。** 给定 \(X_0\) 上形式之值的一个线性型与 \(\mathrm U(Y_0)\) 的一个阿基米德点，有常数 \(c\ne0\)，使每个扭 \(\vartheta\) 有一个链数据 \(\Psi\)，对每个分歧的源形式 \(\varphi\) 都有 \(\Theta_\vartheta(\mathcal P\varphi)=c\,B_{\vartheta,\Psi}(\varphi)\)。定理不说右边非零（[[seesaw-identity]]）{{status:sketch}}。

左边是一个目标形式的提升链，它的范数由 \(L\) 值控制；右边由 \(X_j\) 中格向量的 theta 函数构成，它的值是 CM 椭圆曲线 theta 函数的 jet 的组合，大小与可除性都可以计算。

**定理 2（复合提升的可除性）。** 有数 \(\epsilon_p\ge0\)：当 \(p\ne N\) 在 \(K\) 中分裂或 \(p\ge x_1\) 时为零，并且对每个有限集 \(U\)，\(\sum_{p\in U}\epsilon_p\log p\le fa\log^3b\)。对每个素数 \(p\) 与嵌入 \(\iota\colon\mathbb C\to\mathbb C_p\)，整的分歧源形式有一个余长整除 \(p^l\)（\(l\le\epsilon_p\dim\mathcal S\)）的子模，其上每个复合提升 \(B_{\vartheta,\Psi}\)（\(p\nmid\mathrm{Nm}\,Q(\vartheta)\)）的赋值至少是 \(g_p-\epsilon_p\)，\(g_p\) 是由局部素数和算出的增益（[[local-divisibility]]）{{status:statement}}。

**定理 3（复合提升的大小）。** 设 \(\Psi\) 是平凡扭的链数据，\(\sigma\) 是 \(\mathbb C\) 的自同构。若 \(\sigma\varphi\) 的值的范数平方至多为 \(e^B\)，则 \(B_{1,\Psi}\varphi\) 的 \(\sigma\) 共轭的值的范数平方至多为 \(\exp(B+\beta)\)，
\[
\beta=h-m\,\mathrm{rem}+2\sum_{p\ \text{小的不分裂素数}}g_p\log p+fa\log^3b
\]
（[[archimedean-size]]）{{status:statement}}。

**定理 4（边 Hecke 算子的初等因子）。** 设 \(O\) 是特征 \(0\) 的赋值整环。设 \(T\) 是有 \(N_T\) 个字母的 Frobenius 循环：素数 \(p\) 在 \(O\) 中不是单位，\(P\) 是 \(p\) 的幂，字母是 \(N_T\) 个环同态 \(W\to O\)，其中 \(W\) 是剩余域有 \(q=P^{N_T}\) 个元素的局部环，每个字母模 \(p\) 是前一个的 \(P\) 次幂。设 \(k\) 是格的秩，\(n\) 是每个字母上的次数，并且
\[
0<s\le k/2,\qquad 0<\theta\le1,\qquad q\ge n^4,\qquad n\ge\Bigl(\frac{N_Tk\log q}{\theta}\Bigr)^5P^{3s}.
\]
设 \(A\) 是**边 Hecke 算子**：它作用在代表元集 \(X\) 上取值于 \(O^I\) 的函数上，对进入格 \(x\) 的块为 \(s,k-s\) 的边求和，把各边起点处的值搬到 \(x\)。设 \(f\) 是从这些函数到一个 \(O\) 模的线性映射，\(L\) 是它的像，\(Y\) 是满足 \(Yf=fA\) 的自同态。则 \(Y\) 保持 \(L\)，并且对每个 \(m'\)，\(YL+p^{m'}L\) 在 \(L\) 中的余长整除 \(p^l\)，其中
\[
l\le(3c+\theta m')\,\#X\,\#I,\qquad c=N_Tn\Bigl(\frac1{P^{2s}}+\frac{s^2}{kP}\Bigr).
\]
应用中 \(Y\) 是一个标记位处按权缩放的 Hecke 算子，作用在源形式上，\(f\) 把类上的整向量族送到整的源形式（[[elementary-divisor-theorem]]）{{status:statement}}。

在定理 2 中，把复合提升除以 \(\prod_\ell\ell^{g_\ell}\)，增益在大小与可除性之间相消；定理 3 中剩下的就是 \(h-m\,\mathrm{rem}\)。定理 1–4 合起来给出定理 A（[[proof-of-theorem-a]]）{{status:statement}}。

*定理 C 的上半。* 对单次提升 \(\Theta_j\colon W_j\to V_j\)（扭的驯顺部分为 \(\vartheta\)），记体积 \(Z_j(\vartheta)=\det(\Theta_j^*\Theta_j)\)；对链记 \(Z(\vartheta)\)。

**定理 5（一次提升的范数）。** 对 \(1\le j\le m\)，有与 \(\vartheta\) 无关的常数 \(c_j\ne0\)：\(\Theta_j\) 在层 \(J_M\) 的形式上是单射，并且 \(\Theta_j^*\Theta_j=c_jc_Q\,R_{j,\vartheta}\)，其中 \(R_{j,\vartheta}\) 是 Rallis 内积公式中的级数，作为 Hecke 代数的一个元素作用（[[single-lift]]，[[adjoint-theta-lift]]）{{status:statement}}。

**定理 6（交换恒等式）。** 设 Hermite 空间 \(W,V,V'\) 的秩为 \(n_1+n_2\)、\(n_1\)、\(n_2\)，\(n_1=n_2+2e\)；\(W\) 的负号个数 \(q_-\) 等于 \(V\) 与 \(V'\) 的负号个数之和，\(2q_-+2\le n_1+n_2\)；权 \(\mu\) 在每个无穷位处满足 \(n_1+n_2\le2\mu+2q_-\)；\(v\) 是 \((V',W)\) 的一个实 Schwartz 向量。则有 \(C>0\) 与 \((W,V)\) 的一个实 Schwartz 向量 \(u\)，二者都在模与特征之前取定，使下面的事成立。对每个模 \(\mathfrak m\)、剩余环上的特征 \(\chi\) 与每个权为 \(\mu\)、对 \((\mathfrak m,\chi)\) 驯顺的特征 \(\nu\)，有数 \(c\)，满足
\[
|c|^2=C\Bigl(\prod_{w\in S}\mathrm Nw\Bigr)^{e^2}\prod_{z=1}^{e}\bigl|L^S(z,\nu)\bigr|^2\ne0,
\]
\(S\) 是 \(\mathfrak m\) 的位；对关于 \(\chi\) 匹配的函数 \(\Phi,\Psi\)（模 \(\mathfrak m\)），以及两边乘积为 \(\nu\) 的基变换之逆的分裂特征，\(\mathrm U(V)\) 上 \((u,\Phi)\) 的 theta 积分等于 \(c\) 乘以 \(\mathrm U(V')\) 上 \((v,\Psi)\) 的 theta 积分，两边都看作 \(\mathrm U(W)\) 上的函数（[[exchange-identity]]）{{status:statement}}。

**定理 7（链的体积的分解）。** 有整数 \(e\)，使对每个 \(m\) 重扭 \(\vartheta\)，
\[
\frac{Z(\vartheta)}{Z(1)}=\Bigl((\mathrm{Nm}\,Q)^{e/2}\prod_{1\le i<j\le m}\varrho_{i,j}(\vartheta)\Bigr)^{D}\prod_{j=1}^m\frac{Z_j(\vartheta^j)}{Z_j(1)},
\]
\(\varrho_{i,j}\) 是 Hecke \(L\) 值之比（[[chain-norm-factorisation]]）{{status:statement}}。

**定理 8（一次提升的代价）。** 对正则的扭族 \(\xi_\iota\) 与 \(1\le j\le m\)，一族数 \(Z_j(1)/Z_j(\xi_\iota^j)\) 的高度至多为 \(D\bigl(fa\log^4b/m-k\,h_{\mathrm{dir}}\bigr)\)（[[cost-of-one-lift]]）{{status:statement}}。

\(m\) 个这样的界相乘，\(Z(1)/Z(\xi_\iota)\) 的高度约为 \(-D\,h\)；用辅助形式把一族补全成基（[[auxiliary-forms]]），再用每个素数一个扭的乘积公式（[[twist-for-each-prime]]），就得到定理 C（[[proof-of-theorem-c]]）。

## 与其他块的接口

它从[复乘与形式群](#/expert-cm)拿 jet 的可除性（定理 2 的来源）与可达（一次提升的检验形式）；从[解析数论](#/expert-analytic)拿数据与误差的预算；从[自守形式与 Poincaré 级数](#/expert-automorphic)拿 \(W_j\) 与 \(Y_0\) 上重数相等，这让单次提升的体积能与目标空间比较；从[Galois 表示与 p 进 Hodge 理论](#/expert-galois)拿正则扭族的存在，即分母与 \(L\) 值之比的界。

它交出定理 A，并与定理 B、C 一起给出主不等式（[三条定理：相消与二分之一](#/ideas-cancellation)）。

## 用到的标准结果

- Weil 表示：不用 Schrödinger 模型的乘积法则，余圈由局部事实平凡化；Fock 模型；定酉对偶对的 theta 核在分裂位处满秩数据下的快速衰减（[[weil-representation]]，[[fock-model]]）{{status:classical}}。
- 实酉对偶对的离散序列 theta 对应，以 block rule 的形式；联合调和多项式给出两个类型之间的边（[[local-theta-correspondence]]，[[discrete-series]]）{{status:classical}}。
- seesaw 对偶；Bessel 与 Fourier–Jacobi 周期在 theta 提升下的一步展开（[[seesaw-duality]]，[[bessel-periods]]）{{status:classical}}。
- Siegel–Weil 公式，只在 Weil 的范围（\(m>2p\)）内；Rallis 内积公式，用加倍法，对快速衰减的形式（[[siegel-weil-formula]]，[[rallis-inner-product-formula]]）{{status:classical}}。对锐数据的 Rallis 内积公式，非分歧积分留作陪集上的收敛和（[[rallis-sharp-data]]）{{status:statement}}。
- theta 提升的非零：只对目标秩大于源秩两倍、在一个层上锐的有限数据证明，不用 \(L\) 函数（[[theta-lift-nonvanishing]]）{{status:sketch}}。
- CM 域的临界 Hecke \(L\) 值是 \(\mathrm U(1)\) 到定 \(\mathrm U(2k)\) 的提升的范数平方（\(k\ge2\)），提升是整的（[[character-lift-hecke-l]]）{{status:statement}}。
- Gross 的代数模形式与类和；Landherr 的 Hermite 形式 Hasse 原理；有限一般线性群的 Green 特征；Weyl 特征公式与 \(\mathrm{GL}(n+1)\to\mathrm{GL}(n)\) 的整分歧映射（[[green-characters]]，[[hermitian-forms-local-global]]，[[weyl-character-branching]]）{{status:classical}}。

## 看起来新的地方

下列步骤，文件头只列相关工作，不给出处（见出处）：沿整条链的 seesaw 恒等式；复合提升在每个素数处的可除性与余长的控制；Hecke 算子的初等因子；交换恒等式；一次提升的代价。链的体积分解为单次提升与 \(L\) 值之比，以及辅助形式由格点路径的 \(m^2\) 次转动得到，也没有出处。代码还记下两处没有算出的常数：一个方格的交换只相差因子 \(\kappa/c\)，其中 \(\kappa\) 不依赖于特征、模与形式，没有算出，也没有在那里证明非零；seesaw 恒等式不说复合提升非零。

## 从哪里读起

背景：[Hermite 空间、定酉群与代数模形式](#/book/c-bg-unitary)（第 33 章）与[Weil 表示、theta 对应与 seesaw](#/book/c-bg-theta)（第 34 章）。定理 A：[空间、权与形式](#/book/u-spaces)（第 35 章）、[提升链、复合提升与 Poincaré 映射](#/book/u-chains)（第 36 章）、[seesaw 恒等式](#/book/u-seesaw)（第 38 章）、[复合提升的可除性](#/book/u-divisibility)（第 39 章）、[复合提升的大小与定理 A 的证明](#/book/u-size)（第 40 章）。定理 C 的上半：[Siegel–Weil 公式与 Rallis 内积公式](#/book/c-bg-siegel-weil)（第 51 章）、[一次提升的范数](#/book/c-onelift)（第 52 章）、[交换恒等式](#/book/c-exchange)（第 53 章）、[链的范数](#/book/c-chainnorm)（第 54 章）、[一次提升的代价与定理 C 的证明](#/book/c-theorem)（第 58 章）。

## 还没有可读证明的步骤

这一块的各步，习题讲义照录而不证：seesaw 恒等式的各步，链数据展开为弱链数据，从导数到一次提升，初等因子定理，例外素数与层素数处的步骤，大小背后受限链的估计，Weyl 配对的整性与下链和选定位处平移的交换；一次提升的 Gram 恒等式的输入，交换恒等式，提升三角形，比较算子中的 Hecke 关系、投影估计、周期恒等式与粘合映射，伪提升没有周期，特征的提升的范数，检验形式的配对，沿转动的周期传递与带短提升的张成形式。

主线文本第三部分与第五部分写出了这些步骤的证明。证明引用的背景结果，例如一次提升下周期的展开、整的分歧映射、Rallis 内积公式、theta 提升的塔性质与弱形式的强逼近，代码在背景库中证明，文件头给出文献出处；特征的提升的范数，代码的文件头直接说是已知的。其中两处证明有几步只是断言，别的文本也没有证明：seesaw 恒等式中的三步（堆叠映射的迷向性、常数 Jacobian、分裂特征的相消），以及提升三角与链的体积分解中四个 theta 特有的输入；它们是[待读清单](#/expert-questions)的第 3、4 条。主线文本的这两个证明，本书对照代码精读过（[[mainline-text]]），其余证明还没有；本书相应的页面目前多只读了陈述（seesaw 恒等式一页给出证明的框架）。

此外，各文本都没有处理代码中没有算出的两处常数：方格中的常数 \(\kappa\)，以及 seesaw 恒等式不说复合提升非零（见待读清单）。

## 出处

- Lean，提交 `72fead10`：`New.Data.seesaw_identity`（定理 1），`New.Data.exists_colengthDvd_gaugeLe_compositeLift`（定理 2），`New.Data.weylNormSq_compositeLift_le`（定理 3），`New.FrobeniusCycle.elementary_divisors`（定理 4；大小条件是 `New.FrobeniusCycle.IsLargeDegree`，\(c\) 是 `New.FrobeniusCycle.divisorConstant`；代码把字母数记为 \(N\)、块记为 \(r\)，这里改记为 \(N_T\) 与 \(s\)，以免与层 \(N\) 和秩 \(r\) 混淆；应用见 `New/UpperBound/Divisibility/HeckeEdges.lean`），`New.Data.span_short_integralRamified_eq_top` 与 `New.Data.indexLe_normalizedPoincare`（定理 A），`New.Data.singleLift_injective` 与 `New.Data.exists_adjoint_singleLift_comp_eq`（定理 5），`New.Exchange.exchange_identity`（定理 6；\(L\) 值之积是 `New.Exchange.lValueProd`）与 `New.Exchange.one_square_identity_of_isEdgeFamily`（方格），`New.Data.negCount_gridSigns`（\(Y_j\) 的负号个数），`New.Data.exists_span_isAuxiliaryForm_eq_top`（辅助形式），`New.Data.exists_hasSmallRatios_heightLe_liftDeterminant_div`（定理 8），`New.Data.integral_forms_long`（定理 C）。各对象的名字见 `GUIDE.md` §2 的术语表。
- 文件头的文献说明：`New/UpperBound/Seesaw/SeesawIdentity.lean`，`New/UpperBound/Divisibility/LocalDivisibility.lean`，`New/UpperBound/Divisibility/MarkOperator.lean`，`New/Determinant/Exchange/TheoremForPartners.lean`，`New/Determinant/Chain/ChainNorms.lean`，`New/OneLift/LiftVolumeHeight.lean`，`Lib/SiegelWeil/RallisInner/SharpData.lean`；汇总见 `INDEX.md`。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§2.2–2.4、§2.6；第三部分：定理 18.15（第 122 页），定理 19.13（第 136 页），定理 20.4（第 140 页），定理 21.14（第 154 页）；第五部分：定理 30.5（第 259 页），§31（第 260 页起），§32（第 286 页起），定理 33.19（第 316 页），定理 36.4（第 357 页）；附录 B 的表示论部分（定理 B.34，第 479 页）。
- 文件头所列的相关工作：seesaw 恒等式，B. Wang（2025）、Gomez–Zhu（2014）、Gan–Ichino（2016）；可除性，X. Zhang（2022）、Berger（2009）、Prasanna（2006）；初等因子，Arsovski（2019）、Liu–Truong–Xiao–Zhao（2023）、Fakhruddin–Pilloni（2021）；交换恒等式，Snitz（2007）、Erez（2024）、Gan–Qiu–Takeda（2014）；一次提升的代价，Böcherer–Dummigan–Schulze-Pillot（2012）、X. Zhang（2018）、Hida（1981）。
- 照录而未证的清单：Nelson，*GRH via exercises*（[paper-nelson-workbook](#/paper/paper-nelson-workbook)），总览“What is taken on trust”一节，第八与第九部分。
