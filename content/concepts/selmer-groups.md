## 定义

设 \(F\) 是数域，\(p\) 是素数，\(S\) 是含无穷位与 \(p\) 上方各位的有限位集，\(G_{F,S}\) 是 \(S\) 之外不分歧的最大扩张的 Galois 群（[[continuous-group-cohomology]]）。

Selmer 群。设 \(M\) 是 \(p\) 准素的有限或离散 \(G_{F,S}\) 模。一组**局部条件**是子群 \(L_v\subseteq H^1(F_v,M)\)（\(v\in S\)）；\(S\) 之外取不分歧条件。**Selmer 群**是
\[
\mathrm{Sel}_{\mathcal L}(F,M)=\ker\Bigl(H^1(G_{F,S},M)\to\bigoplus_{v\in S}H^1(F_v,M)/L_v\Bigr).
\]
全取 \(L_v=0\) 得到 \(\text{Ш}^1\)（[[tate-shafarevich-groups]]）。对偶模 \(M^\ast=\operatorname{Hom}(M,\mu_{p^\infty})\) 上取局部 Tate 配对下的零化子 \(L_v^\perp\)（[[poitou-tate-duality]]），得到对偶 Selmer 群 \(\mathrm{Sel}_{\mathcal L^\perp}(F,M^\ast)\)。

Greenberg–Wiles 公式。对有限的 \(M\)，
\[
\frac{\#\mathrm{Sel}_{\mathcal L}(F,M)}{\#\mathrm{Sel}_{\mathcal L^\perp}(F,M^\ast)}=\frac{\#H^0(F,M)}{\#H^0(F,M^\ast)}\prod_{v\in S}\frac{\#L_v}{\#H^0(F_v,M)} .
\]
证明：Poitou–Tate 正合列（[[poitou-tate-duality]]）把两个 Selmer 群与 \(H^1(G_{F,S},M)\)、\(\bigoplus_vH^1(F_v,M)/L_v\)、\(H^2\) 及其局部项连成正合列，再代入整体与局部 Euler 示性数公式（[[poitou-tate-duality]]）。

Bloch–Kato Selmer 群。设 \(V\) 是 \(G_F\) 的有限维连续 \(\mathbb Q_p\) 表示，\(T\subset V\) 是稳定格。对 \(v\nmid p\) 令 \(H^1_f(F_v,V)=\ker\bigl(H^1(F_v,V)\to H^1(I_v,V)\bigr)\)，对 \(v\mid p\) 令 \(H^1_f(F_v,V)=\ker\bigl(H^1(F_v,V)\to H^1(F_v,V\otimes B_{\mathrm{cris}})\bigr)\)（[[de-rham-crystalline-semistable]]）。\(H^1_f(F,V)\) 是局部都落在 \(H^1_f(F_v,V)\) 中的整体类；\(T\) 与 \(V/T\) 上的条件取 \(H^1_f(F_v,V)\) 的原像与像。对 \(F_v=\mathbb Q_p\) 与 de Rham 的 \(V\)，Bloch–Kato 证明
\[
\dim H^1_f(\mathbb Q_p,V)=\dim H^0(\mathbb Q_p,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0D_{\mathrm{dR}}(V),
\]
并且在局部 Tate 配对下 \(H^1_f(\mathbb Q_p,V)\) 与 \(H^1_f(\mathbb Q_p,V^\ast(1))\) 互为零化子。

注（Bloch–Kato 猜想）。对来自动机的 \(V\)，Bloch–Kato 猜想断言 \(\dim H^1_f(F,V^\ast(1))-\dim H^0(F,V^\ast(1))\) 等于 \(L(V,s)\) 在 \(s=0\) 处的零点阶，并用 Tamagawa 数给出首项系数。它对 \(F\) 为交换域、\(V=\mathbb Q_p(r)\) 的情形已经证明（Huber–Kings，Burns–Greither，经主猜想），对模形式的非中心临界值有 Kato 的有限性定理（[[euler-systems]]）；一般情形是开放的猜想。

## 例子

Greenberg–Wiles 公式的核对。\(F=\mathbb Q\)，\(p\) 奇，\(M=\mathbb Z/p\)，\(S=\{p,\infty\}\)，\(L_p\) 取不分歧类，\(L_\infty=H^1(\mathbb R,\mathbb Z/p)=0\)。左边：\(\mathbb Q\) 没有处处不分歧的循环 \(p\) 次扩张，\(\mathrm{Sel}=0\)；对偶一侧 \(M^\ast=\mu_p\)，\(L_p^\perp\) 是单位给出的 Kummer 类，\(\mathrm{Sel}_{\mathcal L^\perp}(\mathbb Q,\mu_p)=\mathbb Z^\times/(\mathbb Z^\times)^p=0\)。右边：\(\#H^0(\mathbb Q,\mathbb Z/p)/\#H^0(\mathbb Q,\mu_p)=p\)，\(p\) 处的因子是 \(p/p=1\)，无穷处的因子是 \(1/p\)。两边都等于 \(1\)。

Bloch–Kato 的一个已知情形。由 Kummer 理论，\(H^1_f(F,\mathbb Q_p(1))\cong\mathcal O_F^\times\otimes\mathbb Q_p\)，维数 \(r_1+r_2-1\)；而 \(\zeta_F(s)\) 在 \(s=0\) 处的零点阶也是 \(r_1+r_2-1\)。这里猜想的维数部分就是 Dirichlet 单位定理（[[dirichlet-unit-theorem]]）。

## 在本问题中的作用

加部计数的基本对象 \(V(i,\eta)\) 是一个 Selmer 群：\(p=\ell\)，\(\ell\) 之外取不分歧条件，\(\ell\) 处取 \(L_\ell=0\)（[[plus-part-to-characters]]）；\(\text{Ш}^1\) 本身也是（[[sha-of-tate-twist]]）。Greenberg–Wiles 公式是秩 \(n\) 文献假设上同调组的一项（[[lit-poitou-tate-normalised]]），用于秩三陈述中一阶形变的界（[[r-equals-t-rt3]]）；形变环的切空间就是伴随表示的 Selmer 群（[[r-equals-t]]）。Bloch–Kato Selmer 群出现在 Kato 消失陈述 (Ka) 中（[[one-character-congruence-oc]]）；局部 Bloch–Kato 定理也在上同调组中（[[lit-poitou-tate-normalised]]），并用于扭位处晶体扩张的挠界（[[wach-modules]]、[[loss-at-twisted-places]]）。Bloch–Kato 猜想本身不被路线使用，路线也没有证明它的任何情形。

## 出处

- Washington 1997（Galois cohomology，载 Cornell–Silverman–Stevens 编 Modular Forms and Fermat's Last Theorem，Greenberg–Wiles 公式）；Darmon–Diamond–Taylor 1997（Fermat's Last Theorem，Selmer 群与 Greenberg–Wiles 公式）；Neukirch–Schmidt–Wingberg 2008（Poitou–Tate）。
- Bloch–Kato 1990（Grothendieck Festschrift，\(H^1_f\)、维数公式与 Tamagawa 数猜想）；Fontaine–Perrin-Riou 1994；Huber–Kings 2003；Burns–Greither 2003；Kato 2004。
- paper-rubinstein-zeta §III.9.4（上同调组 LitCoh 收集 Poitou–Tate、局部对偶与 Euler 示性数、Greenberg–Wiles 公式与局部 Bloch–Kato 定理）；paper-adriazola-route §4.6（一阶形变由 Greenberg–Wiles 公式界住）。
