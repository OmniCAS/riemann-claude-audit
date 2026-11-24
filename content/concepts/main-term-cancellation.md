## 陈述

[[seven-inequalities|七个不等式]]的结论是：惰性素数上的和 \(S\) 不超过主项 \(\mathrm{Main}\) 加误差。[[balance-identity|平衡恒等式]]把 \(S\) 写成另一个主项加 Fourier 侧。两个主项相同，于是相减之后什么也不剩，只剩 Fourier 侧不超过误差。记号同前两页：对固定的平移，\(S=\sum_\tau \sum_{j=1}^m\mathrm{ASK}(a_\tau,\tau,w_j)\)，\(w_j\colon\Phi\to(0,\infty)\) 是第 \(j\) 次提升的节点。

命题 1（主项的抵消）。设记账数据满足 (A1)–(A7)，并且 \(\lambda_1=\operatorname{Re}\ell(\chi_C)\)。则 \(\mathrm{Main}=\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}(a_\tau,w_j)\)，从而**间隙**（gap）满足
\[
\sum_{\tau}\sum_{j=1}^m\bigl(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}\bigr)(a_\tau,\tau,w_j)=\sum_\tau \sum_{j=1}^m\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_j)\le e_1+e_2+e_3+e_4+e_5+Ae_6+e_7 .
\]
在二次的情形（\(H\) 平凡，每次提升的节点在各位处相同，\(\ell(\chi_C)=\frac{L'}L(1,\chi)\)，\(\chi=(\tfrac\cdot d)\)），左边是
\[
\sum_\tau \sum_{j=1}^mw_j\bigl(G-G_\chi\bigr)\Bigl(\frac{a_\tau}{w_j}\Bigr).
\]

主项能完全相消，靠的是 \(\lambda_1\) 恰好等于 \(\operatorname{Re}\ell(\chi_C)\)。\(\lambda_1\) 来自大小一侧：它出现在 (A4) 的 CM 周期 \(\log\Omega\) 里；\(\ell(\chi_C)=\frac{L'}L(1,\chi_{-d})\) 来自可除性一侧：它是惰性素数恒等式的主项中的常数。下面的命题说明两者为什么是同一个数。

命题 2（CM 周期）。设 \(d>3\) 是素数，\(d\equiv3\pmod4\)，\(h\) 是 \(\mathbb Q(\sqrt{-d})\) 的类数，\((a,b,c)\) 遍历判别式 \(-d\) 的约化二次型，\(z=\frac{-b+i\sqrt d}{2a}\)，\(\eta\) 是 Dedekind eta 函数，\(\chi_{-d}=(\tfrac\cdot d)\)。则
\[
\frac1h\sum_{(a,b,c)}\log\bigl(4\pi\operatorname{Im}z\,|\eta(z)|^4\bigr)=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}L(1,\chi_{-d}).
\]
设 \(E\supseteq K_0=\mathbb Q(\sqrt{-d})\) 是数域，\(\operatorname{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\) 是根判别式，\(\mathfrak D_{E/K_0}\) 是相对差积，则
\[
\log\frac{\operatorname{rd}_E}{\sqrt d}=\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}\bigl(\mathfrak D_{E/K_0}\bigr).
\]
第一式是 Kronecker 极限公式对理想类的平均，第二式是判别式的传递公式，两者都是经典结果 {{status:classical}}。

这条路线取 \(v=\tfrac12\operatorname{rd}_E\)（\(E\) 是宿主域），\(\lambda_1=\operatorname{Re}\frac{L'}L(1,\chi_{-d})\)，于是
\[
\log\Omega=\gamma+\log\frac{2\pi}{\operatorname{rd}_E}-\operatorname{Re}\frac{L'}L(1,\chi_{-d})
=\frac1h\sum\log\bigl(4\pi\operatorname{Im}z\,|\eta(z)|^4\bigr)-\log\frac{\operatorname{rd}_E}{\sqrt d}:
\]
CM 曲线的周期在理想类上的几何平均，减去相对差积的贡献。

## 证明

命题 1。由定义，\(\mathrm{MAIN}(a_\tau,w_j)=a_\tau\bigl(\log a_\tau-1-\gamma+\ell(\chi_C)-\frac1f\sum_\rho\log w_j(\rho)\bigr)\)，它的实部在 \(\operatorname{Re}\ell(\chi_C)=\lambda_1\) 时正是 \(\mathrm{Main}\) 的第 \((j,\tau)\) 项。\(\mathrm{ASK}\) 是实数，由平衡恒等式，\(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}=\operatorname{Re}(\mathrm{ASK}-\mathrm{MAIN})=\operatorname{Re}\mathrm{De}\)。对 \(z,j\) 求和，左边是 \(S-\mathrm{Main}\)，由 [[seven-inequalities]] 的定理不超过误差之和。二次情形的式子是 [[balance-identity]] 的第一个例子。

命题 2，第一式。Kronecker 第一极限公式：对 \(\operatorname{Im}z>0\)，
\[
E(z,s)=\sum_{(m,n)\ne(0,0)}\frac{(\operatorname{Im}z)^s}{|mz+n|^{2s}}=\frac\pi{s-1}+2\pi\Bigl(\gamma-\log2-\log\bigl(\sqrt{\operatorname{Im}z}\,|\eta(z)|^2\bigr)\Bigr)+O(s-1).
\]
约化型 \((a,b,c)\) 满足 \(a\,|x+yz|^2=ax^2-bxy+cy^2\)（展开即得，用 \(c=(b^2+d)/4a\)），\(a\operatorname{Im}z=\frac{\sqrt d}2\)。理想类与约化型一一对应，\(\mathbb Q(\sqrt{-d})\) 的单位根有 \(w=2\) 个，所以
\[
\zeta_{K_0}(s)=\frac1w\sum_{(a,b,c)}\ \sum_{(x,y)\ne(0,0)}\bigl(ax^2-bxy+cy^2\bigr)^{-s}=\frac1w\Bigl(\frac2{\sqrt d}\Bigr)^{s}\sum_{(a,b,c)}E(z,s).
\]
另一方面 \(\zeta_{K_0}(s)=\zeta(s)L(s,\chi_{-d})=\frac{L(1)}{s-1}+\gamma L(1)+L'(1)+O(s-1)\)，这里 \(L=L(\cdot,\chi_{-d})\)。把 \((2/\sqrt d)^s=\frac2{\sqrt d}\bigl(1-(s-1)\log\frac{\sqrt d}2+\cdots\bigr)\) 代入右边并比较 Laurent 展开：留数给出类数公式 \(L(1)=\frac{2\pi h}{w\sqrt d}\)（[[quadratic-character-field]]）；常数项除以 \(L(1)\) 给出
\[
\gamma+\frac{L'}L(1)=2\gamma-2\log2-\log\frac{\sqrt d}2-\frac1h\sum\log\bigl(\operatorname{Im}z\,|\eta(z)|^4\bigr),
\]
即 \(\frac{L'}L(1)=\gamma-\log2-\tfrac12\log d-\frac1h\sum\log(\operatorname{Im}z|\eta|^4)\)。两边加上 \(\log4\pi\) 再移项即得第一式。

命题 2，第二式。判别式的传递公式：\(|\operatorname{disc}E|=|\operatorname{disc}K_0|^{[E:K_0]}\,N_{K_0/\mathbb Q}(\mathfrak d_{E/K_0})\)，而相对判别式的范数等于相对差积的范数 \(N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\)。取对数并除以 \([E:\mathbb Q]=2[E:K_0]\)：\(\log\operatorname{rd}_E=\tfrac12\log d+\frac1{[E:\mathbb Q]}\log N_{E/\mathbb Q}(\mathfrak D_{E/K_0})\)。

\(\log\Omega\) 的两种写法：\(\log\frac{2\pi}{\operatorname{rd}_E}=\log\frac{2\pi}{\sqrt d}-\log\frac{\operatorname{rd}_E}{\sqrt d}\)，代入第一式。

## 例子

\(d=7\)：\(h=1\)，唯一的约化型是 \((1,1,2)\)，\(z=\frac{-1+i\sqrt7}2\)。计算得左边 \(1.42650196678950\)；右边 \(\gamma+\log\frac{2\pi}{\sqrt7}-0.0156356899937=1.42650196678950\)。\(d=23\)：\(h=3\)，约化型 \((1,1,6)\)、\((2,\pm1,3)\)，\(\frac{L'}L(1,\chi_{-23})=-0.422120948038\)，两边都是 \(1.26946657138475\)。对 \(7\le d\le83\) 的十二个素数，以 30 位有效数字计算，两边之差不超过 \(10^{-30}\)，类数公式也逐一相符（[计算一栏](#/computations?at=cm-period)）。

同样的推导对判别式 \(-4\) 也成立（\(\mathbb Q(i)\)，\(w=4\)，\(z=i\)），给出熟悉的值：\(|\eta(i)|^4=\Gamma(\tfrac14)^4/(16\pi^3)\)，于是 \(4\pi|\eta(i)|^4=\Gamma(\tfrac14)^4/(4\pi^2)\)，第一式成为 \(\frac{L'}L(1,\chi_{-4})=\gamma+2\log2+3\log\pi-4\log\Gamma(\tfrac14)=0.24561\)。

相消之后剩下的量。取 \(d=7\)、\(a=10^4\)、一个节点 \(w=1\)：\(S=76493.871\)，主项 \(76487.604\)，间隙 \(w(G-G_\chi)(10^4)=6.267\)（[[inert-prime-identity]]）。主项与 \(S\) 都是 \(a\log a\) 的量级，间隙只是 \(\sqrt a\) 的量级。

## 在本问题中的作用

可除性一侧（惰性素数）与大小一侧（CM 周期）给出同一个线性项，这是方法能够成立的原因。如果 \(\lambda_1\ne\operatorname{Re}\ell(\chi_C)\)，间隙会多出 \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,mA\)；除以样本的总权重 \(N_Tmb\) 之后，这一项约为 \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,x\)，与要证明的 \(x^{1/2+O(\varepsilon)}\) 相比是灾难性的。常数 \(v\) 也必须一致：它在 (A4) 中经 \(\log\Omega\)、在 (A6) 中经水平的计数以相反的符号出现，在结论中消去。所以大小估计中出现的必须是宿主域的周期 \(\Omega\)（\(v=\tfrac12\operatorname{rd}_E\)），而不只是 \(K_0\) 上 CM 曲线的周期（\(v=\tfrac12\sqrt d\)）：两者相差相对差积的贡献 \(\log(\operatorname{rd}_E/\sqrt d)\)，若只有一侧用了它，每次求导都会多出这个常数，同样留下 \(x\) 量级的误差。

相消之后，记账的结论变成间隙的上界。在路线中，这个上界在尺度的大小之下被一个误差括号吸收（[[three-error-shapes]]）；核心不等式再对平移与顶平均，把间隙变成 \(G_{\operatorname{cyc}\psi}(x)\) 的上界（[[core-inequality]]、[[gap-bound-top-inequality]]）。命题 2 第一式的证明对任何基本判别式都成立（单位根的个数 \(w\) 在留数与常数项中同时出现而消去），与 Lerch 公式和函数方程合起来就是 [[chowla-selberg-formula]]；它在大小一侧给出的常数见 [[cm-mean-period]]。

## 出处

- Siegel 1961、Lang 1987：Kronecker 第一极限公式；判别式的传递公式见 Neukirch 1999。
- paper-adriazola-route §4.1 Proposition 4.2 与式 (4.9)（\(\lambda_1=0\) 的模型中主项的抵消），§4.6（\(\log\Omega\) 是周期，归档中的 Chowla–Selberg 公式；与 Proposition 5.1 中同一个对数导数相消）。
- paper-rubinstein-zeta §I.7（式 (I.33)、(I.34)：\(\Omega\) 与 \(\Omega_E\)，两侧给出同一个线性项是方法成立的原因），Part II §6.6（式 (6.3)：\(v=\operatorname{rd}_E/2\)）。
- alpoge-lean-archive：`Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`MAIN`、`AskMainBalance`）；`Formalism/SizeWindowBrackets/SChain.lean`（`Ident`：\(\lambda_1=\operatorname{Re}\ell(\chi_C)\)，`CoreTopEach`）；`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean`（`ch_top_main_eq`、`ch_top`）；`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`Data.logOm`、`Data.Main`）。
- 数值：\(\eta\) 由 \(q\)-Pochhammer 符号计算，\(\frac{L'}L(1,\chi)\) 由 Hurwitz zeta 函数在 \(s=1\) 处的 Laurent 展开计算，30 位有效数字。
