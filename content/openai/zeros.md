## 一个惰性素数，为什么要等到平方才出现

从欧拉乘积走向素数计数，要先问一个系数问题。对于数域 \(K\)，对[欧拉乘积](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L88-L102)取负的对数导数，在 \(\Re w>1\) 内得到

\[
-\frac{\zeta'_K}{\zeta_K}(w)
=\sum_{\mathfrak p}\sum_{j\ge1}
 \frac{\log N\mathfrak p}{(N\mathfrak p)^{jw}}.
\]

对数展开中的 \(1/j\) 正好被求导消去，所以每次幂的权重都是 \(\log N\mathfrak p\)。例如在 \(\mathbb Q(i)\) 中，5 分裂成两个范数为 5 的素理想，\(5^{-w}\) 的系数是 \(2\log 5\)。3 惰性，\(3^{-w}\) 的系数为零，\(9^{-w}\) 的系数却是 \(2\log 3\)。**在有理素数幂的展开中，一个平方项可能已经是某个素理想的第一项。**

回到 \(K=\mathbb Q\)，对系数求部分和便是 \(\psi(x)=\sum_{p^j\le x}\log p\)。为什么[经典显式公式](https://math.mit.edu/~drew/RHextended.pdf#page=4)里会出现 \(-x^\rho/\rho\)？在 Perron 积分里，负对数导数要乘 \(x^w/w\)。把积分线向左移，\(w=1\) 的留数给出 \(x\)，一个 \(r\) 重的开带零点则贡献 \(-r x^\rho/\rho\)。这里摘出的是两类留数。完整公式还要计入原点和平凡零点，在跳跃处取左右极限的平均，零点和按虚部高度对称截断。

## 反例能不能搬到正规闭包

设某个数域 \(k\) 的 \(\zeta_k\) 在开带有一个偏离中线的零点 \(\rho\)。[函数方程](https://math.mit.edu/classes/18.785/2015fa/LectureNotes18.pdf#page=11)把补全函数在 \(w\) 与 \(1-w\) 处的值联系起来，补入的因子在开带全纯且非零。再用共轭对称，可取 \(\Re\rho>1/2\)。

接下来需要用伽罗瓦群区分素数。令 \(K\) 为 \(k\) 在 \(\mathbb Q\) 上的正规闭包。把 \(\zeta_k\) 写成 \(\zeta_K\) 的一个因子后，还有个障碍。其他亚纯因子如果在同一点有极点，零点会不会被抵消？

[命题 3.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1728-L1770)先研究扩张 \(K/k\)，记其群为 \(G_0\)。对每个不可约特征标 \(\psi\)，令 \(n_\psi\) 为相应 Artin \(L\) 函数在 \(\rho\) 的阶，极点取负数。记 \(m_K(\rho)=\operatorname{ord}_\rho\zeta_K\)，构造虚特征标 \(\Theta=\sum_\psi n_\psi\psi\)。

1. 对任意 \(g\in G_0\)，把 \(\Theta\) 限制到循环群 \(\langle g\rangle\)。由 Frobenius 互反律和 Artin 诱导公式，限制后的系数是有限阶 Hecke \(L\) 函数在该点的阶。它们在开带全纯，故系数非负。
2. 循环扩张的分解公式说明这些系数之和为 \(m_K(\rho)\)。循环群的特征标取值模长为一，故 \(|\Theta(g)|\le m_K(\rho)\)。
3. 对整个群取平方平均，正交性给出

\[
\sum_\psi n_\psi^2
=\frac{1}{|G_0|}\sum_{g\in G_0}|\Theta(g)|^2
\le m_K(\rho)^2.
\]

平凡特征标对应的函数恰是 \(\zeta_k\)，左边至少为一。于是 \(\zeta_K(\rho)=0\)。这个推导允许原来的 \(n_\psi\) 取负值，无须预设 Artin 全纯猜想。

## 分清一个共轭类和一个指定元素

现在改看 \(G=\operatorname{Gal}(K/\mathbb Q)\)，\(d=|G|\)。未分歧的 \(p\) 只确定一个 Frobenius 共轭类，选定上方的素位 \(v\) 才得到具体元素。后面要用 \(h(z)^p\equiv z\pmod v\)，所以要求算术 Frobenius 等于 \(h^{-1}\)。令 \(C\) 为这个逆元所在的类。[局部次数的计数公式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1651-L1684)是

\[
\sum_{\substack{v\mid p\\ \mathrm{Frob}_v=h^{-1}}}
\frac{[K_v:\mathbb Q_p]}{d}
=F_C(\mathrm{Frob}_p),\qquad
F_C=\frac{\mathbf 1_C}{|C|}.
\]

用 \(S_3\) 试一遍。三个换位组成一类，若 \(\sigma=(12)\)，六个 \(g\) 中有两个满足 \(g^{-1}\sigma g=(12)\)，因为与 \((12)\) 交换的只有恒等元和它自身。权重为 \(2/6=1/3\)。这一类素数的 [Chebotarev 密度](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1556-L1582)为 \(3/6\)，乘起来是 \(1/6\)。同理每一类的平均权重都是 \(1/d\)。

还可以检查一下逆元的方向。由算术 Frobenius 的定义，\(\mathrm{Frob}_v(y)\equiv y^p\pmod v\)。代入 \(y=h(z)\) 后，若要对所有 \(z\) 恢复原来的值，应该让 \(\mathrm{Frob}_v\circ h\) 为恒等。换位与自身互逆，刚才的例子恰好掩盖了这个细节。若群是三阶循环群，两个非平凡元素互逆却不共轭，方向写反就会换掉要数的整类素数。

## 按类计数，哪些零点还能看见

固定 \(g\in C\)，写 \(U=\langle g\rangle\)。先只在 \(U\) 上寻找 \(g\)。由有限傅里叶反演，\(\sum_{\chi\in\widehat U}\overline{\chi(g)}\chi(u)\) 在 \(u=g\) 时为 \(|U|\)，在其余点为零。将这个函数从 \(U\) 诱导到 \(G\)，再除以 \(d\)，得到

\[
F_C=\frac1d\sum_{\chi\in\widehat U}
\overline{\chi(g)}\operatorname{Ind}_U^G\chi .
\]

检验一下常数。诱导公式把所有满足 \(x^{-1}\sigma x=g\) 的 \(x\) 都数一遍，求和前的 \(1/|U|\) 与函数值 \(|U|\) 抵消。若 \(\sigma\in C\)，就有 \(d/|C|\) 项，除以 \(d\) 正好得到所需的权重。这样做的好处是，只用循环扩张的一维特征标，便能观察原大群里的任意共轭类。

[原文对循环群做特征标展开](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1780-L1814)，得到

\[
D_C(w)=-\frac{1}{d}\sum_{\chi\in\widehat U}
\overline{\chi(g)}\frac{L'_\chi}{L_\chi}(w)
=\sum_{p,\nu\ge1}\lambda_C(p^\nu)(\log p)p^{-\nu w},
\]

这里 \(p\) 遍历素数，右端在 \(\Re w>1\) 展开，\(L_\chi\) 对应 \(K/K^U\)。未分歧处有 \(\lambda_C(p^\nu)=F_C(\mathrm{Frob}_p^\nu)\)。分歧处暂时保留由惯性群不变空间给出的系数，让移线时使用的都是本原函数。

\(D_C\) 在 1 的留数为 \(1/d\)。在开带零点 \(\rho\) 处，记留数为 \(r_C(\rho)\)，若没有极点则记为零。恒等类给出 \(r_{\{1\}}=-m_K(\rho)/d\)。这对实零点尤其重要。若只数完全分裂素数，贡献的符号恰好与要找的正偏差相反。

为什么一定能换到正号？[对各类按大小加权求和](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1815-L1829)，所得函数与 \(-\zeta'_{\mathbb Q}/\zeta_{\mathbb Q}\) 只差在右半平面全纯的分歧修正。实区间 \(0<w<1\) 上，交错级数 \((1-2^{1-w})\zeta(w)\) 为正，所以 \(\zeta(w)\ne0\)。这时实留数满足 \(\sum_C |C|r_C(\rho)=0\)，必有某一类为正。

还有一个可以手算的检验。在二次扩张中把非平凡自同构记为 \(\tau\)。未分歧惰性素数满足 \(\mathrm{Frob}_p=\tau\) 而 \(\mathrm{Frob}_p^2=1\)，所以同一个 \(p\) 的一次项与二次项分属不同的类。若 \(\zeta_K\) 在实区间有一个 \(r\) 重零点，则两类的留数恰为 \(-r/2\) 和 \(r/2\)。把它们合起来看恰好丢掉了想要观察的信号。

## 把累积计数改成可移动的窗口

令 \(t=\log(X/s)\)，\(s>0\) 表示缩放。用光滑紧支撑的权 \(W\) 观察对数坐标，令 \(\widehat W(z)=\int_{\mathbb R}W(v)e^{zv}\,dv\)。[第 3 节的显式公式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1832-L1872)为

\[
\begin{aligned}
&\sum_{p,\nu\ge1}\lambda_C(p^\nu)
 \frac{\log p}{p^\nu}W(\nu\log p-t)\\
&\quad=\frac{\widehat W(0)}{d}
+\sum_\rho r_C(\rho)\widehat W(\rho-1)e^{(\rho-1)t}
+\mathcal R_W(t).
\end{aligned}
\]

这里积分的是 \(D_C(1+z)\widehat W(z)e^{zt}\)。自变量平移一格，同时解释了左边的 \(p^{-\nu}\) 与右边的 \(\rho-1\)。从 \(\Re z=1\) 移到 \(-3/2\)，\(z=-1\) 处可能的留数与新积分线分别给出 \(O_{K,W}(e^{-t})\) 和 \(O_{K,W}(e^{-3t/2})\)，这里固定 \(W\)，令 \(t\to\infty\)。零点和绝对收敛，每个不同零点只列一次，重数已在留数中。

两种读法可以直接换算。若只看素数的一次项，\(W\) 在 \([0,b]\) 附近取值意味着观察 \(p\) 在 \(X/s\) 到 \(e^b X/s\) 附近的分布。把 \(s\) 加倍，取样位置便向较小的素数移动一个因子 2。若 \(\widehat W(0)=b\)，主项仍是 \(b/d\)，但同一对零点的相位会随之改变。这是下文利用缩放调节符号的依据。

取 \(K=\mathbb Q\)，只有一个类，\(D_C=-\zeta'/\zeta\)，[定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L111)也就专化为经典 RH。一般数域多出的选类自由度解决了实零点的符号问题。非实零点还会振荡，随 \(X\) 改变窗口又需要新的误差估计。[下一章](#/openai/bands)讨论如何让正偏差在一整组缩放下都成立。
