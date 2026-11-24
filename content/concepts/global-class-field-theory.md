## 陈述

定理 1（局部互反律）。设 \(F\) 是非阿基米德局部域（[[local-fields]]）。存在连续同态 \(\operatorname{rec}_F\colon F^\times\to\operatorname{Gal}(F^{\mathrm{ab}}/F)\)，使得：对每个有限交换扩张 \(L/F\)，它诱导同构 \(F^\times/N_{L/F}(L^\times)\cong\operatorname{Gal}(L/F)\)；一致化元映到最大非分歧扩张上的 Frobenius；\(\mathcal O_F^\times\) 映满惯性群。\(F^\times\) 的有限指数开子群恰是有限交换扩张的范数群（存在定理）。

定理 2（整体互反律与存在定理）。设 \(K\) 是数域，\(C_K\) 是理想元类群（[[adeles-ideles]]）。存在连续满同态 \(\operatorname{Art}_K\colon C_K\to\operatorname{Gal}(K^{\mathrm{ab}}/K)\)，它在每个 \(K_v^\times\) 上的限制是局部互反映射。对有限交换扩张 \(L/K\)，它诱导 \(C_K/N_{L/K}C_L\cong\operatorname{Gal}(L/K)\)；在 \(L\) 中不分歧的 \(\mathfrak p\) 处，在 \(\mathfrak p\) 分量取一致化元、其余分量取 \(1\) 的理想元映到 \(\operatorname{Frob}_{\mathfrak p}\)。\(C_K\) 的每个有限指数开子群恰是一个交换扩张的范数群。用理想的语言：Frobenius 映射 \(\mathfrak p\mapsto\operatorname{Frob}_{\mathfrak p}\) 经某个射线类群 \(\mathrm{Cl}_{\mathfrak m}(K)\) 分解，每个 \(\mathrm{Cl}_{\mathfrak m}(K)\) 是射线类域的 Galois 群，\(\mathfrak m=1\) 时是 Hilbert 类域。

推论（二次扩张）。设 \(E/F\) 是数域的二次扩张。有唯一的特征 \(\eta=\eta_{E/F}\colon C_F\to\{\pm1\}\)，核为 \(N_{E/F}C_E\)，并且 \(\eta=\prod_v\eta_v\)：\(\eta_v\) 的核是局部范数群；\(v\) 在 \(E\) 中分裂时 \(\eta_v=1\)；\(v\) 惯性时 \(\eta_v(x)=(-1)^{v(x)}\)；实位 \(v\) 在 \(E\) 中变复时 \(\eta_v\) 是符号函数。\(\eta\) 在 \(F^\times\) 上平凡，即 \(\prod_v\eta_v(x)=1\)。

定理 3（Chebotarev 密度定理）。设 \(L/K\) 是数域的有限 Galois 扩张，\(C\subset\operatorname{Gal}(L/K)\) 在共轭下稳定。在 \(L\) 中不分歧、Frobenius 落在 \(C\) 中的素理想的 Dirichlet 密度是 \(\#C/[L:K]\)；特别地，每个元素都是无穷多个素理想的 Frobenius。

## 证明

定理 1 与定理 2 的证明很长（局部：Lubin–Tate 理论或 Galois 上同调；整体：两个基本不等式）；定理 3 由定理 2 化为循环扩张，再用 Hecke \(L\) 函数在 \(\operatorname{Re}s=1\) 上不为零得到。证明见出处所列的教材。推论：取 \(L=E\)，\(\operatorname{Gal}(E/F)\cong\{\pm1\}\)，\(\eta\) 是 \(\operatorname{Art}\) 与这个同构的复合；局部分量的描述是定理 1 与 [[local-fields]] 的命题 (c)。∎

## 例子

\(K=\mathbb Q\)，\(L=\mathbb Q(\zeta_N)\)。在分解 \(C_{\mathbb Q}\cong\mathbb R_{>0}\times\widehat{\mathbb Z}^\times\) 下，\(p\nmid N\) 处的理想元 \(\varpi_p\)（\(p\) 分量为 \(p\)，其余为 \(1\)）等于 \(p\) 乘以一个实分量为 \(p^{-1}\)、\(\ell\) 分量为 \(p^{-1}\)（\(\ell\neq p\)）、\(p\) 分量为 \(1\) 的理想元，所以它在 \((\mathbb Z/N)^\times\) 中的像是 \(p^{-1}\)。由定理 2，\(\varpi_p\mapsto\operatorname{Frob}_p=\sigma_p\)，于是 \(\operatorname{Art}\) 在 \(\widehat{\mathbb Z}^\times\) 上是 \(u\mapsto\sigma_{u^{-1}\bmod N}\)。这就是 \((\mathbb Z/N)^\times\cong\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\)（[[cyclotomic-fields]]），只差一个求逆的约定。Kronecker–Weber 定理由互反律得到：若 \(L/\mathbb Q\) 是有限交换扩张，\(N_{L/\mathbb Q}C_L\) 是 \(C_{\mathbb Q}\) 的有限指数开子群，包含某个 \(U_{N\infty}\) 的像（[[adeles-ideles]]），而这个像正是 \(\mathbb Q(\zeta_N)\) 的范数群；范数群越大，扩张越小，所以 \(L\subset\mathbb Q(\zeta_N)\)。对 \(\mathbb Q\) 而言，存在定理是容易的方向：每个包含 \(U_{N\infty}\) 的像的子群都是 \(\mathbb Q(\zeta_N)\) 的某个子域的范数群。

\(E=\mathbb Q(\sqrt{-23})\)，\(F=\mathbb Q\)。在 \(23\) 处，单位的局部范数 \(a^2+23b^2\equiv a^2\) 是平方，所以 \(\eta_{23}(u)=(u/23)\)。对主理想元 \(7\)：\(\eta_\infty(7)=1\)，\(\eta_7(7)=-1\)（\(7\) 惯性），\(\eta_{23}(7)=(7/23)=-1\)，其余位上 \(7\) 是单位、\(\eta_\ell(7)=1\)，乘积为 \(1\)。对 \(-1\)：\(\eta_\infty(-1)=-1\)，\(\eta_{23}(-1)=(-1/23)=-1\)，乘积也为 \(1\)。对一般的素数 \(p\neq23\)，\(\eta(\varpi_p)=\eta_p(p)=\chi_{-23}(p)\)：理想元类特征 \(\eta\) 就是 Dirichlet 特征 \(\chi_{-23}\)，而“\(\eta\) 在 \(\mathbb Q^\times\) 上平凡”正是[[quadratic-reciprocity|二次互反律]]。

## 在本问题中的作用

这条路线在三处用到类域论。宿主域是分圆域的子域，它的 Artin 映射就是上面 \(\mathbb Q\) 上的显式形式，Frobenius 元与惯性群直接从 \((\mathbb Z/N)^\times\) 读出（[[cyclotomic-fields]]、[[host]]）。CM 扩张 \(E/F\) 的二次特征 \(\eta_{E/F}\) 出现在 Hermite 型的局部不变量（判别式模局部范数）、theta 对应的分裂特征（限制到 \(\mathbb A_F^\times\) 上等于 \(\eta^n\) 的 Hecke 特征）与质量公式中的 \(L\) 值里（[[hermitian-forms-local-global]]、[[lit-metaplectic-representation]]、[[siegel-mass-formula]]）。惯性素数处的增益依赖三个已发表的输入：整体 Artin 互反、复乘椭圆曲线的好约化与形式群理论（[[lit-global-artin-reciprocity]]、[[complex-multiplication]]、[[formal-groups-height]]）。局部互反律在 Galois 一侧与局部 Langlands 对应相容（[[local-langlands-gln]]）。

## 出处

- Neukirch 1999（局部与整体类域论，Chebotarev 密度定理）；Cassels–Fröhlich 1967（局部与整体类域论、理想元形式的互反律与存在定理）；Serre 1979（局部类域论）；Chebotarev 1926（密度定理）。
- paper-adriazola-route §4.5 末段（增益一侧的已发表输入：整体 Artin 互反、复乘曲线的好约化、形式群）。
