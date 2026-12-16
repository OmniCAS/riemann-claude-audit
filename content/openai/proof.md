## 一位数字怎样牵动一条零点直线

OpenAI 在 2026 年 12 月 11 日版预印本的[定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L94-L122)中提出，对每一个数域 \(K\)，若 \(\zeta_K(\rho)=0\) 且 \(0<\Re\rho<1\)，则 \(\Re\rho=1/2\)。取 \(K=\mathbb Q\) 就得到经典黎曼猜想。怎样从这句话走到张量？可以先问一个更小的问题。已经知道一个整数的低位，再看它的精确值，还能分辨几种可能？

### 先算一个三行的例子

取 \(q=3\)、\(m=3\)，让 \(y=27v\)，其中 \(v=0,1,2\)。只读 \(y\bmod 27\)，三次都读到零。若读精确值，就得到 \(0,27,54\)。把每个数写成一行 \((1,y,y^2)\)，两种读法给出

\[
\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}
\quad\longrightarrow\quad
\begin{pmatrix}1&0&0\\1&27&729\\1&54&2916\end{pmatrix}.
\]

右边的范德蒙德行列式为 \(27\cdot54\cdot27\ne0\)，在有理数上的秩从 1 增至 3。现在另取独立的数字 \(b\)，告诉你 \(c=v-b\bmod 3\)。即使知道 \(c=1\)，仍有 \((v,b)=(0,2),(1,0),(2,1)\) 三种可能。若再知道 \(b\)，新增的那一位就完全确定了。

[原文把这个观察变成幂的构造](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L432-L517)。一般取素数 \(q\) 和 \(m=q^u\)。由 \(b^m\equiv b\pmod q\)，

\[
q^m v=q^m(v-b^m)+(qb)^m.
\]

第一项模 \(q^{m+1}\) 只透露差的余数，第二项已是 \(m\) 次幂。难点在于另一个素数 \(p\) 通常不整除 \(qb\)。怎样使这 \(m\) 个因子都在 \(p\) 处起作用，同时让 \(q\) 处仍有一位可读？这是上下界要一起解决的问题。

## 偏离临界线的零点会使一整段素数偏多

反设存在偏离临界线的开带零点。借助命题 3.4 可转到有限伽罗瓦扩张 \(K/\mathbb Q\)，记次数为 \(d\)。素数按弗罗贝尼乌斯共轭类 \(C\) 分组。比如在 \(\mathbb Q(i)\) 中，奇素数模 4 余 1 时分裂，余 3 时惰性。把两类相加，偏多和偏少可能互相抵消。

对未分歧的 \(p\)，令 \(F_C\) 在 \(C\) 上取 \(1/|C|\)，在其余类上取零。由切博塔廖夫密度定理，它的均值为 \(1/d\)。考虑加权和

\[
S_C(X,s;E)=\sum_{sp/X\in E}
  \frac{p-1}{p^2}\log p\, F_C(\mathrm{Frob}_p).
\]

这里 \(s>0\) 用来缩放取样区间。若 \(E\) 的对数长度 \(\int_E dt/t\) 为 \(\log q\)，预期主项为 \((\log q)/d\)。[引理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1653-L1717)给出的结论比某一次取样偏多强得多。可以选任意大而后固定的合适素数 \(q\)，它在 \(K\) 中完全分裂，且上方有主素理想。取

\[
0<\delta<10^{-3},\qquad \xi=\delta/1000,\qquad
m=q^u\asymp X^{1/2-\delta}.
\]

对所有充分大的 \(X\)，都能取得满足定义 3.2 的频带 \(L,\mathcal H\)。从 \(L\) 略去少量端点邻域得到 \(L^\circ\)。用同一个 \(L^\circ\)，对每个 \(s\in\mathcal H\) 都有

\[
S_C(X,s;L^\circ)\ge\frac{\log q}{d}+m^{-1+\xi}.
\]

这里的 \(C\) 对应某个 \(h^{-1}\)，使局部同余为 \(h(z)^p\equiv z\pmod v\)。第 3 节用显式公式把零点变成振荡项，用高斯平滑压低高频贡献，再选择可共用的频带。若允许为每个 \(s\) 单独挑集合，仅收集那些取样点就可以让集合的对数长度为零。共用条件防止了这种取巧，也让不同方向所需的素数估计能够同时成立。

### 为什么能得到正的余量

[第 3 节的平滑步骤](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L2004)先用函数方程把一个反例放到右半边，写成 \(\rho_*=\beta_*+i\gamma_*\)，选 \(10\delta<\beta_*-1/2\)。无需假定有最靠右的零点。看对数坐标 \(t=\log(sp/X)\)，先截断高斯核并重新归一化，再与长 \(\log q\) 的区间做卷积，得到非负权 \(W_0\)，满足

\[
\sum_{k\in\mathbb Z}W_0(t+k\log q)=1.
\]

每条平移轨道分得总量一，因而有希望把连续的权重换成每条轨道只取一个代表的集合。平滑后的素数和至少比主项多 \(X^{-1/2+7\delta}\)。所需的 \(m^{-1+\xi}\) 只有 \(X^{-1/2+\delta+(1/2-\delta)\xi}\) 的量级。两个指数之间有严格余量，供从权函数转到集合以及删去端点邻域时使用。

## 算术张量几何在何处进场

把整数信息写成张量 \(\sum_i e_i\otimes e_{w_i}\otimes e_{z_i}\)，其中 \(e_x\) 是由取值 \(x\) 标记的基向量。若把 \((w_i,z_i)\) 当一个联合指标，立刻就能求和。把两个指标放在平面上不同的点，每一点只能对该点的因子一起施行线性变换。哪些信息可以合并，便成为几何问题。

[定理 4.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2398)提供可在不同数域和素位之间比较的量。对非零整张量 \(T\)，阿代尔比较给出

\[
0\le\sum_{v\nmid\infty}n_v\bigl(H(T)-B_v(T)\bigr)
\le\lambda\sum_{v\mid\infty}n_v\log F_v(T).
\]

\(H\) 是固定的几何张量泛函，\(B_v\) 是容许的局部泛函值的上确界，\(n_v\) 是归一化局部次数，\(F_v\) 在无穷处是系数的欧氏范数。取标量 \(p^a\)，两边的有限位贡献与无穷位成本同为 \(\lambda a\log p\)。一般张量中，要证明某个有限位确有节省，就得控制那里的全部容许泛函。[约化引理 4.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2504)又给出 \(\mathbb F_q\) 上的泛函 \(J\)，满足 \(J(\bar T)\le H(T)\)。

现在添上两类指标，得到 \(T^+\)。一类记录辅助信号的余数，另一类记录 \(n\) 个输出的精确值。**在剩余域里约化的是系数。** 作为标签的 \(0,27,54\) 依旧对应不同基向量。扣掉所有辅助余数能带来的最大允许增量 \(\mathcal B_{\rm low}\)，定义[每个输出的净增量](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739)

\[
e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.
\]

只证明精确值有贡献还不够。还要弥补约化时的损失，以及辅助余数未用足的额度。

想把这里的标签和矩阵秩联系起来，可以在[算术张量几何站](https://atg.lookeng.cn/?lang=zh#/read/zeta-and-heights)手算四阶行列式，区分局部整除的重数与记录精确值所需的张量因子。

## 两个界怎样相遇

**算术上界。** 每个输出在任一嵌入下的对数大小至多为 \(m(\log q)/d+o(\log m)\)。素数和乘上重数 \(m\)，主项正好相等，余下 \(m^\xi\) 超过了误差。这里的重数由一组逐方向检验的条件保证，原文称每一单位为一个 tag。定理 9.2 把同余转成幂的估计，定理 10.1 将方向上的检验转成有限证书，定理 11.2 和第 12 节再把幂的限制转回标签的增量。

[第 2 节的单幂模型](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1170-L1210)说明其力度。若一次多项式平移里 \(k>0\) 次幂的额外成本只能靠二项式系数抵消，令 \(R=m^\xi/2\)，则

\[
kR\le\log\binom{\ell}{k}\le k\log(e\ell/k)
\quad\Longrightarrow\quad k/\ell\le e^{1-R}.
\]

能用在这个输出上的次数比例趋于零。完整证明还要对多个方向和次数同时成立。

### 怎样把幂的限制还原成读数的限制

仍有一处跳跃值得单独检查。标签张量的非零系数全是 1，直接看这些系数根本看不到素数的贡献。为此[原文先考察多项式平移](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1087-L1150)。把 \((Y+z)^\ell\) 展开，\(Y^{\ell-k}\) 的系数为 \(\binom{\ell}{k}z^k\)。按总次数把许多份平移矩阵的乘积分组，对每组的泛函值加上与次数成正比的奖励，按份数归一化，再取上确界。这个量叫作压力。把每次幂的奖励提高一点，每组的得分沿直线上升，斜率就是平均次数。上确界的图像是凸的，在可微点可以由斜率读出接近最优的组用了多少次幂。

局部同余给出修正级数，其 \(j\) 次系数的 \(p\) 进赋值至少为 \(j(p-1)/p^2\)。这就解释了素数和中的权。最后要[先在特征零插值](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1213-L1226)，找出在一个取值上等于 1、其余取值上等于 0 的多项式，再约化得到的标签张量。若先模 3，开头三个整数便合为一个，插值再也分不开。

## 几何构造与最后的矛盾

**几何下界。** 取 \(A=\lfloor\sqrt{\log m}\rfloor\)。再多放 \(A\) 位只花 \(O(A\log q)=o(\log m)\) 的对数大小。第 13、14 节规定怎样组装和处理进位，第 17 至 20 节用按方向筛选的幂和整数修正构造所需数字。修正要同时保住全部重数以及额外数字的独立贡献。这里只用频带几何，不用素数偏多。

**为什么是平方根尺度？** 大约 \(m\) 个数字，各用低至 \(1/m\) 的频率，按式 (5.3) 的倒频率计费，成本已到 \(m^2\) 量级。选 \(m\asymp X^{1/2-\delta}\) 才给放宽后的预算留下空间，\(m^2=o(m^{2+50\xi})\) 且 \(m^{2+50\xi}=o(X)\)。这一计算解释参数选择，零点和素数偏差之间的联系仍须由第 3 节证明。

最后核对[定理 5.5 和 5.6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3050)的量词。固定同一组频带和同一对 \(H,J\)。前者在素数偏多时约束**每一个**合格张量族，后者构造**至少一个**这样的族。把前者用在后者上，得到

\[
\frac{\Delta\log q}{100}A-o(A)\le e(T)\le o(1),
\qquad \Delta=\frac12\int_2^3\frac{dt}{(1+t^2)^{3/2}}>0.
\]

左界趋于正无穷，右界趋于零，故反设不成立。[原文最后的合并](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11475)也解释了有限阶 Hecke 与 Artin 函数的推论。Artin 函数在开带内的零点和极点都被限制在线上，临界线上的极点仍未被排除。
