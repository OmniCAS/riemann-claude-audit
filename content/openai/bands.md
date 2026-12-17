## 为什么一整段缩放必须共用一套频带

先做一次会误导人的取样。固定 \(X,s\)，把窗口内所有素数的 \(sp/X\) 收进集合 \(E\)。这个有限集的对数长度 \(|E|_{\log}=\int_E dv/v\) 为零，却能把这些素数全都算进去。若允许随 \(s\) 重新选 \(E\)，偏多就失去了意义。真正的条件是**先选一套频带，再让缩放参数连续变化**。

用[上一章](#/openai/zeros)的 \(F_C=\mathbf 1_C/|C|\)，令 \(d=[K:\mathbb Q]\)，把未分歧素数的加权和写作

\[
S_C(X,s;E)=\sum_{\substack{p\ \text{未分歧}\\ sp/X\in E}}
 \frac{p-1}{p^2}\log p\,F_C(\mathrm{Frob}_p).
\]

[引理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1686-L1706)说，若 ERH 失败，可选一个反例伽罗瓦扩张 \(K/\mathbb Q\) 与 \(0<\delta<10^{-3}\)。在 \(K\) 中完全分裂且有主素理想位于其上的素数 \(q\) 可取任意大，[可用希尔伯特类域找到它们](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1772-L1778)。固定这样的 \(q\)，令

\[
a=\tfrac12-\delta,\quad \xi=\delta/1000,\quad b=\log q,\quad
m=q^{\lfloor a\log X/\log q\rfloor}\asymp X^a.
\]

可固定一个共轭类 \(C\)，对每个充分大的 \(X\) 选出一套满足[定义 3.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1649)的频带，保证

\[
\inf_{s\in\mathcal H} S_C(X,s;L^\circ)
\ge \frac{b}{d}+D,\qquad D=m^{-1+\xi}.
\]

\(L^\circ\subset L\) 和 \(\mathcal H\) 都在 \([m^{-\xi},m^\xi]\) 内。把正半轴取对数，\(\log L\) 在模 \(b\) 的每条轨道上选一个代表，端点允许重合。剪去端点邻域得到 \(\log L^\circ\)，损失长度至多 \(m^{-3}\)。各带的区间数有多项式上界，长度、间隙及内核到 \(L\) 外部的距离都有逆多项式下界。更强的是，\(\log\mathcal H\) 有 \(\asymp\log m\) 个区间，长度与间隙都介于固定正常数之间。

## 如何选出主导项，不必假定存在最右零点

反设给出 \(\rho_*=\beta_*+i\gamma_*\)，取 \(10\delta<\beta_*-1/2\)。写 \(T=\log X\)，\(t=T-\log s\)，\(w=t/T\)。[引理 3.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L1928)先把区间指示函数与方差随 \(T\) 增长的高斯密度卷积，

\[
W=\mathbf 1_{[0,b]}*\mathcal N(0,cT),\qquad
\widehat W(z)=\frac{e^{bz}-1}{z}e^{cTz^2/2}.
\]

在 \(z=0\) 取极限 \(b\)。代入 \(z=\rho-1\)，区间因子不会消失，因为 \(\Re z<0\)。若留数非零，显式公式中该项的模长等于一个常数乘 \(e^{T f_\rho(w)}\)，其中

\[
f_\rho(w)=(\beta-1)w+
\frac c2\big((1-\beta)^2-\gamma^2\big).
\]

关键是 \(-c\gamma^2/2\)。高处的零点即使更靠右，也会被这一项压低。把 \(c>0\) 取得足够小，保住 \(f_{\rho_*}(1)>-1/2+9\delta\)。各个 \(f_\rho(1)\) 关于 \(c\) 是仿射函数，除共轭对外，只须避开至多可数个 \(c\) 就能排除并列。只有有限个零点可能竞争，因此[最大项与其余项之间有固定间隔](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1930-L1955)。在 \(w=1\) 的某个固定邻域内，胜出的 \(\rho_0\) 仍满足 \(f_{\rho_0}(w)\ge-1/2+8\delta\)，它未必是最初的 \(\rho_*\)。

## 让主导项取正，误差还剩多少

若 \(\rho_0\) 为实数，选留数为正的类。这时只要在允许的对数窗口内按单位长度取一段、空一段，就能满足区间数和间隔要求。若为非实数，选恒等类，共轭对相加后含有因子 \(\cos(\theta_T-\gamma_0\log s)\)，其中 \(\gamma_0=\Im\rho_0\)。保留余弦至少为 \(1/2\) 的完整区间。例如把相位平移到峰值在原点，取示意频率 \(\gamma_0=2\)，则在 \(\log s\) 轴上每隔 \(\pi\) 有一段宽 \(\pi/3\) 的可用区间。可用窗口长为 \(\asymp\log m\)，这就是[许多段缩放的来源](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1957-L1975)。

把高斯截到 \(\pm(\xi/3)\log m\)，重新归一化再与原区间卷积，得到 \(W_0\)。取 \(c\) 时还要求 \(\xi^2a^2/(18c)>3\)，使截尾误差为 \(O(X^{-1})\)。[其余误差](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1977-L2003)可以逐项核对。

- 原显式公式的移线余项为 \(O(X^{-0.9})\)，其余零点相对主导项指数衰减。
- 截尾后只需考虑 \(Xm^{-2\xi}\le p^\nu\le Xm^{2\xi}\)。去掉 \(\nu\ge2\) 损失 \(O(X^{-1/2}m^\xi\log^2 X)\)。
- 剩下的一次幂已避开有限多个分歧素数。把 \(1/p\) 换成 \(1/p-1/p^2\)，误差为 \(O(X^{-1}m^{2\xi}\log X)\)。

主导项至少是常数乘 \(X^{-1/2+8\delta}\)。扣除误差后，给每个素数乘上 \(W_0(\log(sp/X))\) 的和仍超过 \(b/d\) 至少 \(E_X=X^{-1/2+7\delta}\)。由于 \(D/E_X\asymp X^{-6\delta+a\xi}\to0\)，还有空间把权函数换成集合。

## 一次随机选择如何照顾无穷多个缩放

长为 \(b\) 的区间经平移可铺满实轴，截尾高斯总质量为一，故 \(\sum_{k\in\mathbb Z}W_0(v+kb)=1\)。把它当成选择代表 \(v+kb\) 的概率。例如某一轨道上只有两个权重 \(1/4,3/4\)，每次只取其中一个代表，入选指示函数的期望就还原了权重。

[原文的随机选择](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2005-L2045)把模 \(b\) 的圆切成长度约 \(m^{-8}\) 的小格，独立微调切点，再按各格中点的权重独立选择整格的提升。每端剪去 \(m^{-12}\)，总损失 \(O_b(m^{-4})\)。检验时先双倍剪去，随机切点使一个给定素数因靠近端点而受影响的概率为 \(O(m^{-12}/m^{-8})=O(m^{-4})\)。

不能把所有素数当成独立事件。先把 \(\log p\) 分成 \(O_b(\log m)\) 组，每组跨度至多 \(b/2\)。同组投影到圆上保持距离，不同素数的间距至少为 \((Xm^{2\xi})^{-1}\)，远大于网格，因而依赖的随机变量互不相交。对各组使用 [Hoeffding 不等式再取并集界](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2047-L2097)，固定 \(s\) 时向下偏离期望超过 \(D\) 的概率至多为

\[
O_b(\log m)\exp\!\left(-\frac{c_1 X}{m^2\log^5 m}\right),\qquad c_1>0.
\]

这个指数可以手算。令 \(w_p=(p-1)p^{-2}\log p\,F_C(\mathrm{Frob}_p)\)。用所有整数的和作上界，有 \(\sum_p w_p=O(\log^2 m)\)，而单项至多 \(O(m^{2\xi}\log m/X)\)。二者相乘控制 \(\sum_p w_p^2\)。若总和少了 \(D\)，至少有一组少了 \(D/M\)，其中 \(M=O_b(\log m)\) 是组数。把这些界代入指数中的 \(2(D/M)^2/\sum_p w_p^2\)，两边的 \(m^{2\xi}\) 恰好消去。

还要检查期望本身。每个样本的入选概率与 \(W_0\) 之差为 \(O(m^{-4})\)，其中还包含用中点代替样本造成的误差，后者由一致 Lipschitz 性控制。乘以总权重，期望的损失至多为 \(O(m^{-4}\log^2 m)=o(D)\)。

因为 \(X/m^2\asymp X^{2\delta}\)，这个概率乘任意固定次幂的 \(m\) 仍趋于零。于是可以一次选好 \(L\)，让 \(\log\mathcal H\) 上间距至多 \(m^{-13}\) 的有限网中每个点都达标。恢复单倍剪裁后，每个已计入的素数都有 \(m^{-12}\) 的移动余地，足够覆盖邻近的全部缩放。此处只用了权重非负，无须假定各缩放相互独立。

## 两个检验，说明量级恰好有用

若该域的零点全在中线上，[定理 3.1 的逆向论证](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2100-L2128)对固定正对数长度的缩放区间取光滑平均。在定理规定的范围内，即使 \(E\) 的边界很粗糙，\(|E|_{\log}\le b\) 时，下确界至多为 \(b/d+O(X^{-1/2}m^\xi)\)。误差与 \(D\) 的比值是 \(O(m/\sqrt X)=o(1)\)，故同样的持续偏多不可能发生。

为什么这里不要求集合有光滑边界？设 \(u=\log s\)，取光滑概率密度在允许的 \(u\) 上求平均。令 \(v=u+\log p-\log X\)，交换素数求和与积分次序后，只需在 \(\log E\) 上积分。固定 \(v\) 时，平滑性完全来自 \(u\) 的密度，足以用显式公式。取下确界总不会超过这个平均值。

沿正向走，把素数和乘以重数 \(m\)，主项 \(mb/d\) 正好匹配[代数整数代表元的对数大小](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2130-L2166)，额外项 \(mD=m^\xi\) 超过 \(o(\log m)\) 的余量。[算术上界与几何下界](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3032)都使用频带的几何条件，只有上界要用这笔额外的素数贡献。
