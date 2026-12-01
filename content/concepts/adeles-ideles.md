## 定义

设 \(K\) 是数域，\(\mathcal O_v\) 是有限位 \(v\) 处完备化的整数环（[[places-completions]]）。\(K\) 的**理想元环**（adele ring）是限制直积
\[
\mathbb A_K=\prod_v{}'K_v=\Bigl\{(x_v)_v:\ x_v\in\mathcal O_v\ \text{对几乎所有有限位}\ v\Bigr\},
\]
带限制直积拓扑；\(\mathbb A_K=K_\infty\times\mathbb A_{K,f}\)，\(K_\infty=K\otimes\mathbb R\)，\(\mathbb A_{K,f}\) 是有限理想元。它的单位群 \(\mathbb A_K^\times=\prod'_vK_v^\times\)（关于 \(\mathcal O_v^\times\) 的限制直积）称为**理想元群**（idele group）。\(K\) 对角地嵌入 \(\mathbb A_K\)，商群 \(C_K=\mathbb A_K^\times/K^\times\) 称为**理想元类群**。

\(K\) 的分式理想群 \(I_K\) 模主理想 \(P_K\) 得到**理想类群** \(\mathrm{Cl}(K)=I_K/P_K\)，它的阶 \(h_K\) 是**类数**；\(h_K\) 有限，见 [[minkowski-convex-body]] 的推论 3。对模 \(\mathfrak m=\mathfrak m_f\mathfrak m_\infty\)（\(\mathfrak m_f\) 是整理想，\(\mathfrak m_\infty\) 是一些实位），**射线类群** \(\mathrm{Cl}_{\mathfrak m}(K)\) 是与 \(\mathfrak m_f\) 互素的分式理想模主理想 \((\alpha)\)，其中 \(\alpha\equiv1\bmod^\times\mathfrak m_f\) 并在 \(\mathfrak m_\infty\) 的每个实位处为正。

命题。(a) \(K\) 在 \(\mathbb A_K\) 中离散，\(\mathbb A_K/K\) 紧；\(K^\times\) 在 \(\mathbb A_K^\times\) 中离散。

(b) 映射 \((x_v)\mapsto\prod_{\mathfrak p}\mathfrak p^{v_{\mathfrak p}(x_{\mathfrak p})}\) 是 \(\mathbb A_K^\times\to I_K\) 的满射，核为 \(K_\infty^\times\prod_{\mathfrak p}\mathcal O_{\mathfrak p}^\times\)，于是
\[
\mathrm{Cl}(K)\cong K^\times\backslash\mathbb A_{K,f}^\times/\widehat{\mathcal O}_K^\times,\qquad\widehat{\mathcal O}_K^\times=\prod_{\mathfrak p}\mathcal O_{\mathfrak p}^\times .
\]

(c) 同样 \(\mathrm{Cl}_{\mathfrak m}(K)\cong\mathbb A_K^\times/K^\times U_{\mathfrak m}\)，其中 \(U_{\mathfrak m}\) 在 \(\mathfrak p\mid\mathfrak m_f\) 处取 \(1+\mathfrak p^{m_{\mathfrak p}}\)，在 \(\mathfrak m_\infty\) 的实位处取 \(\mathbb R_{>0}\)，在其余位处取 \(\mathcal O_v^\times\) 或 \(K_v^\times\)（无穷位）。\(C_K\) 的有限指数开子群恰是包含某个 \(U_{\mathfrak m}\) 的像的子群。

## 证明

(b)：满射显然，因为每个 \(\mathfrak p\) 都有一致化元。核由定义读出。主理想 \((\alpha)\) 是对角元 \(\alpha\) 的像，所以 \(\mathrm{Cl}(K)=I_K/P_K\cong\mathbb A_K^\times/K^\times K_\infty^\times\widehat{\mathcal O}_K^\times\)，再去掉无穷位的分量。(c) 同理，多出的条件来自 \(U_{\mathfrak m}\) 在 \(\mathfrak m\) 处的分量与弱逼近。(a) 的证明见出处所列的教材；对 \(K=\mathbb Q\)，\([0,1]\times\widehat{\mathbb Z}\) 是 \(\mathbb A_{\mathbb Q}/\mathbb Q\) 的基本区域。∎

## 例子

\(K=\mathbb Q\)。给定理想元 \(x\)，令 \(r=\operatorname{sgn}(x_\infty)\prod_pp^{v_p(x_p)}\in\mathbb Q^\times\)，则 \(r^{-1}x\) 的实分量为正，\(p\) 分量都是单位。所以 \(\mathbb A_{\mathbb Q}^\times=\mathbb Q^\times\times\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\)，\(C_{\mathbb Q}\cong\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\)，\(\mathrm{Cl}(\mathbb Q)=1\)。由 (c)，模 \(N\infty\) 的射线类群是 \(\widehat{\mathbb Z}^\times/(1+N\widehat{\mathbb Z})\cong(\mathbb Z/N)^\times\)，去掉 \(\infty\) 则商去 \(\pm1\)。这就是分圆域的 Galois 群，下一页的类域论把两者等同起来（[[cyclotomic-fields]]、[[global-class-field-theory]]）。

\(K=\mathbb Q(\sqrt{-23})\)：\(\mathrm{Cl}(K)\cong\mathbb Z/3\)，由 \(\mathfrak p=(2,\alpha)\) 生成（[[quadratic-fields]]）。对整数 \(m\ge3\)，\(K\) 的单位只有 \(\pm1\)，它们模 \(m\) 不同余于 \(1\)（除 \(1\) 本身），正合列 \(1\to\{\pm1\}\to(\mathcal O_K/m)^\times\to\mathrm{Cl}_{(m)}(K)\to\mathrm{Cl}(K)\to1\) 给出 \(|\mathrm{Cl}_{(m)}(K)|=3\,\varphi_K(m)/2\)，\(\varphi_K(m)=\#(\mathcal O_K/m)^\times\)。形如 \(g=\pi\bar\pi\)、\(\pi\equiv1\pmod m\) 的素数 \(g\)，恰是 \(g\) 之上的素理想落在模 \(m\) 的平凡射线类中的那些分裂素数。

## 在本问题中的作用

主线的形式与特征都写在 \(E=K(\zeta)\) 的理想元上，并且只用有限理想元：\(E\) 全复，阿基米德分量另行处理，阿代尔环写成 \(\mathbb C^f\times\mathbb A_{E,f}\)。有三处具体的用法。其一，\(E\) 的 Weil 数据含一个有限理想元 \(\alpha\)：它在含 \(\beta=\tfrac{1+\sqrt{-d}}2\) 的有限位处取 \(P'(\zeta)^{-1}\)（\(P'(\zeta)\) 生成 \(E/K\) 的差分），在其余位处取 \(1\)；由理想元的模与乘积公式算出 \(|\alpha|\)，得到真空根 \(s_0\) 的大小 \(|\sigma(s_0)|^2=\mathrm{rd}_E/\sqrt d\)（[[weil-data-e]]）。其二，扭与给定权的特征都是范数为一的理想元群 \(\mathrm U(1)(\mathbb A_E)=\{u\in\mathbb A_E^\times:u\bar u=1\}\) 上、在 \(\mathrm U(1)(E)\) 上平凡的连续特征；与命题 (c) 同理，权为 \(0\)、水平为有限位集 \(S\) 的这种特征恰是一个有限的“类群” \(\mathrm U(1)(\mathbb A_E)/\mathrm U(1)(E)\,U_S\) 的特征，所以只有有限个（[[chosen-places]]、[[sizes-of-data]]）。其三，类群有限：在 \(K\) 中分裂的 \(h_K+1\) 个素数中，必有两个 \(p_i,p_j\) 之上的素理想 \(I_i,I_j\) 同类，于是 \(I_i\bar I_j\) 是主理想，它的生成元给出 \(M=p_0p_1=\pi_M\bar\pi_M\)（[[existence-of-data]]）。定号酉群上的源形式也是有限阿代尔群上的函数，命题 (b) 的双陪集在那里推广为 Hermite 格的类（[[genus-and-class]]、[[source-forms]]）。

## 出处

- Neukirch 1999；Cassels–Fröhlich 1967；Weil 1967（理想元环、理想元群、理想元类群、类群与射线类群的理想元描述）。
- Mathlib：`IsDedekindDomain.FiniteAdeleRing`、`ClassGroup`、`NumberField.classNumber`。
- Lean（提交 `72fead10`）：`New/Derivatives/Field/WeilData.lean`（`New.Parameters.α`：理想元 \(\alpha\)；`New.Parameters.ideleAbs_alpha_eq_prod`、`New.Parameters.norm_gal_vacuumRoot`：\(|\alpha|\) 与 \(|\sigma(s_0)|^2=\mathrm{rd}_E/\sqrt d\)）；`Lib/ClassField/HeckeCharacter/Basic.lean`（`New.AutChar`、`New.AdelicU1ClassGroup`、`New.finite_u1_classGroup`、`New.AutChar.exists_classGroup_char_eq_of_hasWeight_zero`：\(\mathrm U(1)(\mathbb A_E)\) 的特征与水平 \(S\) 的类群）；`Lib/Adelic/Adeles/IdeleModulus.lean`（理想元的模、乘积公式与 Haar 测度的缩放）；`New/Reduction/Data/Existence.lean`（`New.exists_ne_isPrincipal_mul`、`New.Parameters.exists_prime_pair_norm`：类的鸽笼论证与 \(M=\pi_M\bar\pi_M\)）。
- Liu，*The Rhythm of Primes*，§10.3，定义 10.8、命题 10.12，第 43–44 页；§10.4，命题 10.14，第 45 页；附录 B.8，定理 B.19，第 464 页。
