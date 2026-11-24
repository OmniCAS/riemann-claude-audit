## 陈述

猜想（Vandiver）。对每个素数 \(p\)，\(p\) 不整除 \(\mathbb Q(\zeta_p)^+=\mathbb Q(\zeta_p+\zeta_p^{-1})\) 的类数 \(h_p^+\)。

记号同[[cyclotomic-class-groups-plus-minus]]：\(A\) 是 \(\mathbb Q(\zeta_p)\) 的类群的 \(p\) 部分，\(A=\bigoplus_jA(\omega^j)\)。由那里的命题 1，猜想在 \(p\) 处等价于 \(A^+=0\)，即对一切偶数 \(j\)，\(A(\omega^j)=0\)。它有下面三种等价的说法。

(i)（分圆单位）设 \(E^+\) 是 \(\mathbb Q(\zeta_p)^+\) 的单位群，\(C^+\) 是由 \(-1\) 与
\[
\xi_a=\zeta_p^{(1-a)/2}\frac{1-\zeta_p^a}{1-\zeta_p}\qquad(1<a<p/2)
\]
生成的**分圆单位**群。\([E^+:C^+]=h_p^+\)，所以猜想在 \(p\) 处等价于 \(p\nmid[E^+:C^+]\)。

(ii)（Tate 扭的 \(\text{Ш}\)）猜想在奇素数 \(p\) 处等价于：对一切偶数 \(i\ge2\)，\((p-1)\nmid i\)，\(\text{Ш}^1_p(\mathbb Q,i)=0\)（[[tate-shafarevich-groups]] 的推论 (b)）。

(iii)（\(K\) 理论）经 Poitou–Tate 对偶与范数剩余同构定理，\(\text{Ш}^1_p(\mathbb Q,i)\) 的阶与 \(K_{2i}(\mathbb Z)\otimes\mathbb Z_p\) 联系起来（[[sha-of-tate-twist]]）；猜想等价于 \(K_{4s}(\mathbb Z)\) 没有 \(p\) 挠（\(s\ge1\)）。

## 证明

(ii) 的证明在 [[tate-shafarevich-groups]]。(i)：\(C^+\) 在 \(E^+\) 中的指数等于 \(h_p^+\) 是经典的结果（解析类数公式在实子域上的形式：\(h_p^+R_p^+\) 由 \(L(1,\chi)\)（\(\chi\) 偶）给出，而这些 \(L\) 值又是分圆单位的对数的线性组合）。(iii) 的一个方向是已知的定理；另一个方向要用 \(K\) 理论与 étale 上同调的比较（Quillen–Lichtenbaum 猜想），它现在由范数剩余同构定理得到。证明见出处。

## 例子

\(p=5\)：\(\mathbb Q(\zeta_5)^+=\mathbb Q(\sqrt5)\)。取 \(\zeta_5^{1/2}=\zeta_5^3\)，\(\xi_2=\zeta_5^{-3}(1+\zeta_5)=\zeta_5^2+\zeta_5^3=2\cos\tfrac{4\pi}5=-\tfrac{1+\sqrt5}2\)，它与 \(-1\) 生成全部单位，\([E^+:C^+]=1=h_5^+\)。\(p=37\) 是最小的非正则素数，但 \(h_{37}^+=1\)：非正则性完全在减部，猜想在 \(37\) 处成立。

证据。猜想已对一切 \(p<2^{31}\) 验证。正则素数自动满足它（反射定理，[[cyclotomic-class-groups-plus-minus]]）。另一方面，按概率的启发式，若 \(p\mid h_p^+\) 的“概率”约为 \(1/p\) 量级，则 \(x\) 以下的反例个数约为 \(\tfrac12\log\log x\)，所以这一启发式预测猜想在一般情形不成立。它至今既未被证明，也未被否定。

## 在本问题中的作用

这条路线需要一个关于宿主域上 Tate 扭的 \(\text{Ш}\) 的界，即 \(\text{Ш}\) 窗口界 (V)，它常被看作 Vandiver 猜想的一种弱化（[[sha-window-bound-v]]、[[vandiver-weakening-idea]]）。由 (ii)，Vandiver 猜想是关于 \(\mathbb Q\)（平凡特征）上偶数次扭的 \(\text{Ш}\) 消失的陈述，而 (V) 是关于次数约为 \(4x^{2+8\varepsilon}\) 的域、全部 \(\ell\)、加部与减部合在一起的一个上界；两者之间在哪个方向上都没有已知的推出关系，比较见 [[sha-window-bound-v]]。路线对 (V) 中加部的处理不依赖 Vandiver 猜想，而是用自守形式之间的同余（[[plus-part-bound-p]]）。

## 出处

- Washington 1997（Vandiver 猜想、分圆单位与指数公式、反射定理、启发式）；Kummer（分圆单位的指数）；Sinnott 1978、1980（一般分圆域的分圆单位指数）。
- 验证到 \(2^{31}\)：Hart–Harvey–Ong 2017。
- \(K\) 理论形式：Kurihara 1992；Soulé 1999（*Perfect forms and the Vandiver conjecture*）；与 \(\text{Ш}\) 的关系及推论 (c)：paper-rubinstein-zeta §III.9.3、§III.9.5。
- 公告：alpoge-remark，时间线第 17 条与脚注 6。
