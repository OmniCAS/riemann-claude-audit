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

理想元是自守形式的定义域：约化群 \(G\) 的理想元点 \(G(\mathbb A_F)\) 含离散子群 \(G(F)\)，自守形式是 \(G(F)\backslash G(\mathbb A_F)\) 上的函数（[[automorphic-forms-adelic]]）。命题 (b) 是这一图景对 \(\mathrm{GL}_1\) 的特例：理想类就是双陪集 \(K^\times\backslash\mathbb A_{K,f}^\times/\widehat{\mathcal O}_K^\times\)，也就是秩 \(1\) 投射 \(\mathcal O_K\) 模的同构类。对定号酉群，类似的双陪集是一个亏格中 Hermite 格的类，自守形式是这有限个类上的函数（[[genus-and-class]]、[[automorphic-forms-definite-unitary]]）。\(C_K\) 的特征是 Hecke 特征，它们给出 theta 对应所需的分裂特征（[[hecke-characters]]、[[lit-metaplectic-representation]]）。宿主构造的级素数 \(g_0,g_1\) 取成 \(\mathbb Q(\sqrt{-d})\) 中 \(\pi\equiv1\) 模 \(Q_Sqd\) 的 \(\pi\bar\pi\)，即模 \(Q_Sqd\) 的平凡射线类中的素理想；路线需要的是区间中这类素数个数的下界，它来自射线类上的素理想定理（[[host]]）。

## 出处

- Neukirch 1999；Cassels–Fröhlich 1967；Weil 1967（理想元环、理想元群、理想元类群、类群与射线类群的理想元描述）。
- paper-adriazola-route §9.3（第 6 项：级素数 \(g_i=\pi\bar\pi\)，\(\pi\equiv1\) 模 \(Q_Sqd\)）。
- Mathlib：`IsDedekindDomain.FiniteAdeleRing`、`ClassGroup`、`NumberField.classNumber`。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/LogCondLeThree.lean`（`NormPrimes`：区间 \([(kb)^8,2(kb)^8]\) 中满足范数条件的素数的个数下界）。
