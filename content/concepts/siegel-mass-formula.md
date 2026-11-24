## 陈述

设 \(V\) 是 CM 扩张 \(E/F\) 上的全定 Hermite 空间（[[definite-unitary-groups]]），\(L\subset V\) 是格，\(L_1,\dots,L_c\) 是它的亏格中各类的代表（[[genus-and-class]]）。\(L\) 的亏格的**质量**（mass）是
\[
\operatorname{mass}(L)=\sum_{i=1}^c\frac1{|\mathrm{Aut}(L_i)|}.
\]
由亏格与双陪集的对应，取 \(U(\mathbb A_{F,f})\) 上的 Haar 测度、\(U(F)\) 上的计数测度，有 \(\operatorname{mass}(L)=\operatorname{vol}\bigl(U(F)\backslash U(\mathbb A_{F,f})\bigr)/\operatorname{vol}(K_L)\)。所以质量是自守商的体积，质量公式把它写成 \(L\) 值与局部因子之积。

定理（酉群的质量公式）。设 \(E/F\) 在每个有限位都不分歧，\(f=[F:\mathbb Q]\)，\(\eta=\eta_{E/F}\) 是二次特征（[[hecke-characters]]），\(I_n=\mathcal O_E^n\)，\(h=\sum x_i\bar y_i\)。则
\[
\operatorname{mass}(I_n)=2\prod_{j=1}^n\frac{|L_F(1-j,\eta^j)|}{2^f}.
\]
特别地，对 \(n\ge2\)，由函数方程，
\[
\frac{\operatorname{mass}(I_n)}{\operatorname{mass}(I_{n-1})}=\frac{|L_F(1-n,\eta^n)|}{2^f}=\bigl((n-1)!\bigr)^f(2\pi)^{-nf}\,d_F^{\,n-1/2}\,L_F(n,\eta^n).
\]
因子 \(2\) 是酉群的 Tamagawa 数。\(E/F\) 有分歧时，每个分歧位多一个局部因子。

## 证明

记 \(U=U(V)\)，\(V=E^n\)，\(K=K_{I_n}\)。由 [[definite-unitary-groups]] 的定理 (c)，对 \(U(\mathbb A_F)\) 上的任一 Haar 测度 \(\mu\)，
\[
\mu\bigl(U(F)\backslash U(\mathbb A_F)\bigr)=\mu\bigl(U(F\otimes\mathbb R)K\bigr)\cdot\operatorname{mass}(I_n).
\]
取 \(\mu\) 为 Tamagawa 测度，分四步计算。

(1) 酉群的 Tamagawa 数是 \(2\)，即左边等于 \(2\)。

(2) Tamagawa 测度是 \(d_F^{-n^2/2}\prod_v|\omega|_v\)，\(\omega\) 是 \(U\) 上规范的不变微分形式。在有限位 \(v\) 处 \(E/F\) 不分歧、\(I_n\) 幺模，稳定子 \(K_v\) 是超特殊的，\(|\omega|_v(K_v)=N(v)^{-n^2}\,\#\mathcal U_v\)，其中 \(N(v)\) 是剩余域 \(k_v\) 的大小，\(\mathcal U_v\) 是 \(k_v\) 上的 \(\mathrm{GL}_n\)（\(v\) 分裂）或酉群 \(U_n\)（\(v\) 惯性）。由 \(\#\mathrm{GL}_n(k_v)=N(v)^{n^2}\prod_j\bigl(1-N(v)^{-j}\bigr)\) 与 \(\#U_n(k_v)=N(v)^{n^2}\prod_j\bigl(1-(-N(v))^{-j}\bigr)\)，
\[
|\omega|_v(K_v)=\prod_{j=1}^n\bigl(1-\eta_v(\varpi_v)^jN(v)^{-j}\bigr)=\prod_{j=1}^nL_v(j,\eta^j)^{-1}.
\]

(3) 在每个实位上 \(U(F_v)\cong U(n)\)，它关于 \(|\omega|_v\) 的体积是 \(\prod_{j=1}^n(2\pi)^j/(j-1)!\)。

(4) 合起来，
\[
\operatorname{mass}(I_n)=2\,d_F^{\,n^2/2}\prod_{j=1}^n\Bigl(\frac{(j-1)!}{(2\pi)^j}\Bigr)^fL_F(j,\eta^j).
\]
\(\eta^j\) 的导子为 \(1\)，在每个实位上的奇偶与 \(j\) 相同，函数方程给出 \(|L_F(1-j,\eta^j)|=d_F^{\,j-1/2}\bigl(2\,(j-1)!\,(2\pi)^{-j}\bigr)^fL_F(j,\eta^j)\)（[[hecke-characters]]）。由 \(\sum_{j=1}^n(j-\tfrac12)=\tfrac{n^2}2\)，代入即得定理；比值的第二个表达式就是 \(j=n\) 的那个因子。

\(n=1\) 时可以直接核对。由局部的 Hilbert 90，\(U(1)\) 的类集同构于 \(\mathrm{Cl}(E)/\iota\,\mathrm{Cl}(F)\)，\(\iota\) 是理想的扩张；\(E/F\) 在有限位不分歧时，\(\iota\) 的核同构于 \(H^1\bigl(\operatorname{Gal}(E/F),\mathcal O_E^\times\bigr)\)，阶为 \(2/Q_E\)，其中 \(Q_E=[\mathcal O_E^\times:\mu_E\mathcal O_F^\times]\in\{1,2\}\) 是单位指数。所以类数是 \(2h_E/(Q_Eh_F)\)。秩 \(1\) 格的自同构群是范数为 \(1\) 的单位，也就是单位根群 \(\mu_E\)，记 \(w_E=|\mu_E|\)。于是 \(\operatorname{mass}(I_1)=2h_E/(Q_Ew_Eh_F)\)；CM 扩张的类数关系 \(h_E/h_F=Q_Ew_E\,|L_F(0,\eta)|/2^f\) 给出同一个值 \(2|L_F(0,\eta)|/2^f\)。∎

## 例子

\(E=\mathbb Q(\zeta_{12})\)，\(F=\mathbb Q(\sqrt3)\)，\(f=2\)，\(d_F=12\)；\(E/F\) 在有限位不分歧（[[definite-unitary-groups]]）。由 [[hecke-characters]] 的例子，\(L_F(0,\eta)=\tfrac16\)，\(\zeta_F(-1)=\tfrac16\)，\(L_F(-2,\eta)=\tfrac19\)，\(\zeta_F(-3)=\tfrac{23}{60}\)。于是
\[
\operatorname{mass}(I_1)=\tfrac1{12},\quad\operatorname{mass}(I_2)=\tfrac1{288},\quad\operatorname{mass}(I_3)=\tfrac1{10368},\quad\operatorname{mass}(I_4)=\tfrac{23}{2488320}.
\]
另一方面直接计算 \(\mathrm{Aut}(I_n)\)。若 \(h(x,x)=\sum a_k\bar a_k=1\)，每个 \(a_k\bar a_k\) 是 \(\mathcal O_F\) 中全非负的元素，非零时两个共轭都在 \((0,1]\) 中，范数是 \((0,1]\) 中的整数，只能是 \(1\)，所以 \(a_k\bar a_k=1\)。于是模长为 \(1\) 的向量恰是只有一个坐标非零、该坐标是 \(12\) 次单位根的 \(12n\) 个向量，\(\mathrm{Aut}(I_n)\) 是阶为 \(12^nn!\) 的单项矩阵群。\(n=1,2,3\) 时 \(12^nn!=12,288,10368\)，质量恰好等于 \(1/|\mathrm{Aut}(I_n)|\)，所以亏格只有一类。\(n=4\) 时 \(1/(12^4\cdot24)=5/2488320\) 小于质量，亏格中还有别的类，它们的权之和是 \(18/2488320=1/138240\)。比值公式的数值核对：\(n=3\) 时 \(4\cdot12^{5/2}(2\pi)^{-6}L(3,\chi_{-4})L(3,\chi_{-3})=\tfrac1{36}=\tfrac{288}{10368}\)，其中 \(L(3,\chi_{-4})=\pi^3/32\)，\(L(3,\chi_{-3})=4\pi^3/(81\sqrt3)\)。

正交群的原型是偶幺模格：秩 \(8\) 时质量公式给出 \(1/696729600\)，正是 \(E_8\) 的自同构群的阶的倒数，所以秩 \(8\) 的偶幺模格只有 \(E_8\)。

## 在本问题中的作用

全定酉群上的积分是按 \(1/|\mathrm{Aut}(L_i)|\) 加权的有限和，总权就是质量；所以 theta 提升的矩阵、周期与内积中出现的权都是质量公式中的权（[[iterated-theta-lifts]]、[[automorphic-forms-definite-unitary]]）。路线以两种方式用到质量。一是粗的上界：标准格 \(\mathcal O_E^n\) 的亏格的质量不超过类的个数，后者由有界基的计数控制（[[genus-and-class]]）。二是精确的比值：对在有限位不分歧的 CM 域与 \(M\ge3\)，路线用的是 \(\operatorname{mass}(I_M)/\operatorname{mass}(I_{M-1})=\bigl((M-1)!\,(\mathrm{rd}_E/2\pi)^M\bigr)^f\,\mathrm{rd}_E^{-f/2}\,L_F(M,\eta^M)\)；此时 \(|d_E|=d_F^2\)，\(\mathrm{rd}_E^{\,f}=d_F\)，这正是定理中的比值公式。这个比值的证明用到 [[hermitian-forms-local-global]] 中的命题 (HR)，结果用于亏格上子格的平均计数，而这些计数进入离散序列的计数与记录的构造（[[package-pc5-lattice-counting]]、[[global-link-proof]]）。

## 出处

- Siegel 1935（二次型的质量公式）；Weil 1982（典型群的 Tamagawa 数）；Prasad 1989（体积公式）；Gross 1997（实点紧的约化群的质量公式与规范测度，含定酉群）；Washington 1997（CM 域的单位指数与类数关系）；Conway–Sloane 1999（\(E_8\) 与偶幺模格的质量）。
- paper-adriazola-route §11 的表（离散序列计数的输入含 Siegel 质量公式与平均值定理，记录构造的输入含 CM 域的 Siegel 质量比）。
- alpoge-lean-archive：`src/Formalism/HermitianLattices/StatementMass.lean`（`mass`、`MassBasic`、`SiegelMassRatio`、`massRatioRightSide`、`lValEta`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/SiegelMassRatioUnimodularDefinite.lean`（`GlobalTheory.Mass.siegelMassRatio_holds`）；`src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/ExistsBoundedBasis.lean`（`mass_le`）。
