# 陈述 (V)

Ш 窗口界 (V) 是数据族需要的算术输入：它控制链接条件里出现的 Tate–Shafarevich 项，并产生各尺度的宿主（[IV.4](#ch:IV.4)）。按公告的说法，它是新的结果，对应“Vandiver 的一个显著弱化” {{paper}}。

## 陈述

固定本原特征 ψ 与 $0<\varepsilon<\tfrac1{52}$。对每个大的尺度 $X$ 与每对满足规定同余与大小条件（$\log q$ 与 $\log d$ 由 $X^{\varepsilon/(5J)}$ 决定）的辅助素数 $(q,d)$，存在窗口 $[Y,Y^2]\subset[X^{1/J},X]$，使窗口中每个 $x$ 满足：设 $E$ 是分圆域中由

$$a\equiv\pm1\pmod{2^{e+2}},\qquad \psi(a)=1,\qquad \Bigl(\frac aq\Bigr)=\Bigl(\frac ad\Bigr)=1,\qquad 2^e\asymp x^{2+8\varepsilon}$$

切出的阿贝尔（实际是 CM）域，则对每个素数 ℓ 与 $1\le e'<t=\lfloor x^{401}\rfloor$，群 $\text{Ш}^1(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e'))$ 有限，且

$$\sum_\ell\log\ell\sum_{1\le e'<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1\bigl(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e')\bigr)\le\sqrt{\exp(x^\varepsilon)}=\exp\bigl(\tfrac12x^\varepsilon\bigr).$$

左边是 $\log\prod_{\ell,e'}\#\text{Ш}^1$ {{paper}}。注意界是 $x^\varepsilon$ 的指数：重构指出它的一份配套概述把这个界误写成 $\tfrac12x^\varepsilon$，差了一个指数 {{paper}}。

## 证明的结构

在弱局部–整体陈述 (LG)、等基变换 (BC) 与第七部的文献输入之下，(V) 成立；(LG) 用了两次 {{paper}}。证明分四层：

| 层 | 内容 | 章节 |
|---|---|---|
| 按 ℓ 与符号拆分 | $E$ 是 CM 域；对奇 ℓ，复共轭把 $\text{Ш}^1$ 拆成正部与负部；和式拆成 $\ell=2$、奇负部与奇正部三块 | [V.2](#ch:V.2) |
| 负部 | 关于 $([E:\mathbb Q],t,\operatorname{cond}E)$ 的多项式界，来自 Stickelberger 型零化与用广义 Bernoulli 数界定特征空间 | [V.3](#ch:V.3) |
| 正部（Vandiver 型） | 化为 $\mathbb Q$ 上偶特征的 Selmer 群，分四种情形用计数陈述界定 | [V.4](#ch:V.4) |
| $\ell=2$ 与坏素数、窗口 | 沿分圆 $\mathbb Z_\ell$ 塔的 Iwasawa 理论（μ = 0），鸽笼论证选出避开例外扭的窗口 | [V.5](#ch:V.5) |

另有一个由 Borel 定理得到的有效有限性界（[V.6](#ch:V.6)）。重构完整追踪了从 (V) 到计数陈述的归约：符号拆分、特征分解、情形分析、窗口引理与全部数量参数 {{paper}}。深部输入（(CI)、(CII)、(CIII)、(CV) 背后的自守提升与 Euler 系论证、由 Borel 定理得到的有效有限性、Ferrero–Washington 的形式证明、特征空间界背后的 Gauss 和论证）的证明都没有追踪 {{not-verified}}。

## 承重点 (D)

第四个承重点是正部。它依赖关于 $K^*$ 上 $U(3)$ 与关于 $\mathrm{GSp}_4$ 的残余可约自守提升定理，常数需要关于 e 与 ℓ 一致且是多项式的；还用到形式化的 Ferrero–Washington 定理，以及分圆塔常数 $R_0(M)$ 关于 $(q,d)$ 的一致性——若它依赖 $q,d$，参数 $J$ 就会依赖 $X$，(V) 便推不出来 {{not-verified}}。
