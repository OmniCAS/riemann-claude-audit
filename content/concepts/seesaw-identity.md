## 陈述

固定数据（[[sizes-of-data]]）。一个**扭** \(\vartheta\) 是 \(U(1)\) 的权为 \(0\) 的自守特征，它的驯顺部分恰在一个有限位集 \(Q\) 上非平凡，\(Q\) 中的位与 \(MN\) 互素，\(Q\) 与它的共轭不相交；记 \(q=\prod_{w\in Q}Nw\)。

- **源形式**是 \(U(X_0)\) 上给定权与层的代数模形式（[[source-forms]]）。源形式 \(\varphi\) 称为**分歧的**，如果对每个 \(v\mid\pi_N\)，\(\varphi\) 在 \(z_v^k\)（\(0\le k<N-1\)）下的平移之和为 \(0\)，这里 \(z_v\) 是一个取定的标度：在 \(v\) 与 \(\bar v\) 以外为 \(1\)、模 \(v\) 的阶为 \(N-1\) 的整的范数一理想元。
- **Poincaré 映射**（[[poincare-map]]）。\(Y_0\) 带一个分次，它的 Bessel 子群 \(R_0=U\rtimes U(X_0)\) 带幂幺根的一般特征 \(\psi_U\)。对 \(U(Y_0)\) 的阿基米德点 \(g\) 与 \(X_0\) 上形式取值的一个线性型 \(t\)，\(\mathcal P_{g,t}\varphi\) 是 \(Y_0\) 上满足 \(\langle y,\mathcal P_{g,t}\varphi\rangle=\int_{[R_0]}\mathcal W_\varphi(r)\overline{y(rg)}\,dr\) 的形式，其中 \(\mathcal W_\varphi(uh)=\psi_U(u)\,t\bigl(\rho(h_\infty^{-1})\varphi(h_{\mathrm f})\bigr)\)：与 \(\mathcal P\varphi\) 的内积就是 \(\varphi\) 的 Bessel 周期。
- **下链** \(\iota_\vartheta\)：\(Y_0\to Y_1\to\dots\to Y_m\) 的 \(m\) 次 theta 提升，用 \(\vartheta\) 扭（[[lift-chain]]）。
- **复合提升** \(B_{\vartheta,\Psi}\)（[[composite-lift]]）。\(\vartheta\) 的一个**链数据** \(\Psi\) 是平移组上的有限支撑函数：支撑中的平移在与 \(Mq\) 互素的位处为零，值在 \(q\) 以外是整的，\(Q=\varnothing\) 时总大小不超过 \(M^{3fmn_m^2}\)，并且它的粘合张量对 \(X_0,\dots,X_{m-1}\) 的层联合不变。\(B_{\vartheta,\Psi}\) 是以粘合张量为数据、由双提升组成的链 \(X_0\to\dots\to X_m\)，再限制到 \(Y_m\)。

**定理**（seesaw 恒等式）。设 \(t\) 是 \(X_0\) 上形式取值的一个线性型，\(g\) 是 \(U(Y_0)\) 的一个阿基米德点。则有 \(c\ne0\)，使每个扭 \(\vartheta\) 都有一个链数据 \(\Psi\)，满足
\[
\iota_\vartheta\bigl(\mathcal P_{g,t}\varphi\bigr)=c\,B_{\vartheta,\Psi}(\varphi)\qquad\text{对每个分歧的源形式 }\varphi .
\]

常数 \(c\) 不依赖于 \(\vartheta\)，\(\Psi\) 依赖于 \(\vartheta\)。定理不断言右边不为零：若证明中出现的一个常数为零，取 \(\Psi=0\) 即可。它的内容在于 \(\Psi\) 是一个链数据：系数在 \(q\) 以外是整的，所以右边这个定空间之间的代数对象在扭的导子以外没有新的分母，大小也受控制。

## 证明的结构

以下各步只写出要点，不给完整的证明。

**第 1 步**（配对与下降）。把 \(\iota_\vartheta(\mathcal P\varphi)\) 与 \(Y_m\) 上的形式 \(x\) 配对，把 \(m\) 次提升作为 theta 下降移到 \(x\) 一侧；由 Poincaré 映射的定义，剩下的是 \(\varphi\) 的 Bessel 周期与下降的配对（[[seesaw-duality]]）。

**第 2 步**（一次一个提升地展开）。Bessel 周期对一次 theta 提升的展开：theta 核沿有理映射展开，与 \(\psi_U\) 等变的函数相乘后只有位移的平移留下来，每一步引入 \(U(Y_j)(\mathbb A)\) 中的一个外变量（[[bessel-periods]]）。外变量的阿基米德部分一次积掉，有限部分取遍一个有限的类集（截断），带权。相邻两步合成定部分之间的一个双提升 \(X_{2i}\to X_{2i+1}\to X_{2i+2}\)，展开后的函数是上链（[[unfolding-stages]]）。

**第 3 步**（支撑与陪集和）。对分歧的源形式，展开后的函数的支撑有界，所以截断是有限的，重数是稳定子的指标，它们整除 \(q\) 的幂（[[coset-sums]]）。

**第 4 步**（真空的有限求值）。沿一个双提升对真空求值，在 \(N\) 之上产生粘合；求值后的数据是粘合真空的容许组合，分母与大小都受控制（[[neighbour-lattice]]、[[admissible-combinations]]）。

**第 5 步**（链顶）。\(Y_m\) 是定的，分次的弦为空，Bessel 群就是 \(U(Y_m)\)。积分是对有限个类的平均，每一项是紧群上矩阵系数之积的积分，由 Schur 正交关系等于配对除以维数；这个映射对块群等变，由分支映射的唯一性，它是限制映射的倍数（[[weyl-character-branching]]）。

**第 6 步**（规范化）。把截断上的和写成 seesaw 数据 \(\phi_\vartheta\)：它联合不变，\(\iota_\vartheta(\mathcal P\varphi)=c_0\operatorname{res}\bigl(\operatorname{chain}(\phi_\vartheta)\varphi\bigr)\)，并且 \(\phi_\vartheta=\sum_xr(x)\,C\operatorname{Glue}(x)\)，\(B^{2m}r(x)\) 在 \(q\) 以外是整的，\(B=M^{fn_m^2}\)。若 \(c_0C\ne0\)，令 \(u=B^{2m}/(c_0C)\)，则 \(uc_0\phi_\vartheta\) 的系数在 \(q\) 以外是整的，合并相同的平移就得到链数据 \(\Psi\)，\(c=u^{-1}\)；若 \(c_0C=0\)，取 \(u=1\)、\(\Psi=0\)。∎

## 例子

当商是有限集时，seesaw 恒等式的骨架是有限和的伴随：提升的配对等于下降的配对。设第 \(j\) 层的形式是类集 \(\mathcal C_j\) 上的函数，内积 \(\langle f,g\rangle_j=\sum_{L\in\mathcal C_j}|\Gamma_L|^{-1}f(L)\overline{g(L)}\)，第 \(j\) 步提升是 \((\theta_jf)(L')=\sum_{L\in\mathcal C_{j-1}}|\Gamma_L|^{-1}K_j(L,L')f(L)\)（[[iterated-theta-lifts]]）。令 \((\theta_j^*g)(L)=\sum_{L'\in\mathcal C_j}|\Gamma_{L'}|^{-1}\overline{K_j(L,L')}\,g(L')\)。两边都等于 \(\sum_{L,L'}|\Gamma_L|^{-1}|\Gamma_{L'}|^{-1}K_j(L,L')f(L)\overline{g(L')}\)，所以 \(\langle\theta_jf,g\rangle_j=\langle f,\theta_j^*g\rangle_{j-1}\)，归纳得
\[
\bigl\langle\theta_m\cdots\theta_1\varphi,\ F\bigr\rangle_m=\bigl\langle\varphi,\ \theta_1^*\cdots\theta_m^*F\bigr\rangle_0 .
\]
这正是第 1 步：把提升换成下降。

取两步的链，数都取得很小。第 \(0\) 层有两个类 \(L_1,L_2\)，\(|\Gamma_{L_1}|=2\)，\(|\Gamma_{L_2}|=6\)；第 \(1\) 层一个类 \(M\)，\(|\Gamma_M|=4\)；第 \(2\) 层一个类 \(N\)，\(|\Gamma_N|=8\)。核取 \(K_1(L_1,M)=3\)，\(K_1(L_2,M)=1\)，\(K_2(M,N)=2\)；\(\varphi(L_1)=1\)，\(\varphi(L_2)=2\)，\(F(N)=1\)。在第 \(2\) 层配对：\((\theta_1\varphi)(M)=\tfrac12\cdot3\cdot1+\tfrac16\cdot1\cdot2=\tfrac{11}6\)，\((\theta_2\theta_1\varphi)(N)=\tfrac14\cdot2\cdot\tfrac{11}6=\tfrac{11}{12}\)，
\[
\langle\theta_2\theta_1\varphi,F\rangle_2=\tfrac18\cdot\tfrac{11}{12}\cdot1=\tfrac{11}{96}.
\]
把 \(F\) 降到第 \(0\) 层：\((\theta_2^*F)(M)=\tfrac18\cdot2\cdot1=\tfrac14\)，\((\theta_1^*\theta_2^*F)(L_1)=\tfrac14\cdot3\cdot\tfrac14=\tfrac3{16}\)，\((\theta_1^*\theta_2^*F)(L_2)=\tfrac14\cdot1\cdot\tfrac14=\tfrac1{16}\)，
\[
\langle\varphi,\theta_1^*\theta_2^*F\rangle_0=\tfrac12\cdot1\cdot\tfrac3{16}+\tfrac16\cdot2\cdot\tfrac1{16}=\tfrac9{96}+\tfrac2{96}=\tfrac{11}{96}.
\]
两边相等。中间的权 \(\tfrac14\) 在两边各出现一次：左边在提升 \(\theta_2\) 中，右边在伴随 \(\theta_1^*\) 中。主线中的下链是不定空间之间的提升，商不是有限集，第 2–5 步就是在那里实现这一交换的方法。

## 在本问题中的作用

seesaw 恒等式是定理 A 的桥：目标形式一侧 Poincaré 级数经下链的像，是源形式一侧复合提升的一个固定的非零倍（[[proof-of-theorem-a]]）。复合提升是定空间之间的代数对象，它在每个素数处的可除性由 theta 函数的导数控制（[[derivative-count]]、[[local-divisibility]]），它的大小由 jet 的大小控制（[[archimedean-size]]）；链数据的系数在扭的导子以外是整的，这些界因此原样传到目标形式一侧。定理不断言复合提升不为零；链的非零性与下界属于定理 C（[[proof-of-theorem-c]]）。

## 出处

- Kudla 1984（seesaw 对偶对）；Gan–Gross–Prasad 2012（Bessel 模型）；Gan–Ichino 2016（Bessel 与 Fourier–Jacobi 周期在 theta 提升下的局部理论）；B. Wang 2025（整体 theta 提升与幂零轨道上的周期）；Gross 1999（定号群上的代数模形式）。
- Lean（提交 `72fead10`）：`New/UpperBound/Seesaw/SeesawIdentity.lean`（`New.Data.seesaw_identity`；`New.Data.seesawDatum`、`New.Data.isInvariant_seesawDatum`、`New.Data.exists_lowerChainUpTo_poincareAt_eq`、`New.Data.exists_isAdmissibleCombination_seesawDatum`）；`New/UpperBound/Seesaw/UnfoldingStages.lean`（`New.Seesaw.DoubleLiftData.exists_integral_constTermAtStringMap_mul_eq`、`New.Data.exists_unfoldStage_eq_algFormCoeff`、`New.Data.hasLatticeBounds_of_unfoldStage_ne_zero`）；`New/UpperBound/Seesaw/IntegralAsCosetSum.lean` 与 `New/UpperBound/Seesaw/Cut.lean`（截断与陪集和）；`New/UpperBound/Seesaw/GoodDatum.lean`（`New.Data.exists_isAdmissibleCombination_gluedVacuum`）；`Lib/Weil/Periods/Unfolding.lean`（一次展开）；`New/UpperBound/Objects/PoincareMap.lean`（`New.Data.poincareAt`）；`New/UpperBound/Objects/Columns.lean`（`New.Data.IsChainDatum`、`New.Data.compositeLift`）。
- Liu，*The Rhythm of Primes*，§18，定理 18.15，第 122 页；命题 18.13–18.14，第 120–121 页；定理 18.3、18.4、18.7、18.10、18.12 与命题 18.8，第 106–118 页；§16.3，定义 16.6，第 94 页；§16.5，定义 16.10，第 97 页；附录 B.15，命题 B.27，第 471 页。
