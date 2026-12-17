## 矩阵里有一个 1，模 2 还能看出什么

看两个整数矩阵

\[
A=\begin{pmatrix}1&0\\0&1\end{pmatrix},
\qquad
B=\begin{pmatrix}1&0\\0&2\end{pmatrix}.
\]

在有理数域上，它们的秩都是 2。取各项的 \(2\) 进绝对值再取最大，两者也都是 1。可是模 \(2\) 后，\(A\) 仍有两个独立方向，\(B\) 只剩一个。有没有一个实数，既能记录独立方向的多少，又能在约化以前就看到这项差别？

先给出本章要算的答案。把行、列放在相距 1 的两点，取参数 \(\lambda=1\)。[第 4 节的泛函](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2167-L2215)给 \(B\) 的几何值是 \(\log 2\)，在 \(2\) 进处的局部值是 \(\log(3/2)\)。二者之差 \(\log(4/3)\) 反映第二个方向受整除性的限制。以下使用自然对数。

## 给下标指定位置，规定哪些运算可以一起做

把矩阵写成 \(\sum_{ij}a_{ij}e_i\otimes e_j\)。若两个下标分处两点，各点可分别施行线性变换，矩阵变为 \(UAV^{\mathsf T}\)。秩不能增加。若两个下标同在一点，可以对整个向量空间施行一次线性变换，连秩一矩阵也能变成单位矩阵。位置改变了可用的运算。

[放置张量](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2189-L2242)把这条规则推广到多个下标。同一点的因子先做张量积，再在每个点各用一个线性映射。能由 \(T\) 这样得到 \(U\)，记作 \(U\le T\)。这叫张量限制。这里的“局部”指在平面上同一点施行的操作。后文说的“有限位”指系数所在数域的绝对值，两个概念要分清。给有限个点 \(S\) 各送一份相同的、可取 \(r\) 种值的标签，得到

\[
D_S(r)=\sum_{j=1}^{r}\bigotimes_{x\in S}e_j.
\]

在两点上这就是单位矩阵。多点时同一个 \(j\) 出现在每个因子里。几何泛函 \(H\) 在限制下不增加，对张量积满足 \(H(T\otimes U)=H(T)+H(U)\)，对非零标量倍不变。约定零张量的值为 \(-\infty\)，单位的值为 0。直接从非零张量抽出一个非零系数，便知 \(H(T)\ge 0\)。所有下标重合时可以由该系数恢复原张量，故这时 \(H(T)=0\)。

例如原点保存一对数字 \((i,j)\)，两个异地的点分别只知道 \(i\) 和 \(j\)。张量写成

\[
 \sum_{i,j} e_{ij}\otimes e_i\otimes e_j.
\]

若将后两个点重合，就能在该点施行 \(e_i\otimes e_j\mapsto e_{i+j}\)。分开时，任何一个点单凭自己的下标都不能确定这个和。原点当然可以算出和，问题在于把它放到指定的地点，要使泛函增加多少。

## 从距离到张量谱

怎样定义多点的跨度？给平面内的紧集 \(S\) 指定支撑函数，沿单位方向看它能延伸多远。记 \(P_\theta=(\cos\theta,\sin\theta)\)，按原文约定取

\[
 h_S(P)=\max_{x\in S}x\cdot P,\qquad
 W(S)=\frac12\int_0^{2\pi}h_S(P_\theta)\,d\theta.
\]

这里的系数是 \(1/2\)。以横轴上的区间 \([0,L]\) 为例，支撑函数为 \(L\max(\cos\theta,0)\)，故 \(W=L\)。平移只增加积分为零的线性项。于是两点的 \(W\) 正好等于距离。

固定 \(S\) 且 \(w=W(S)>0\)。直和要求在每一点都把各项编入互不相交的坐标块。[直和律与谱点](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2250-L2341)给出

\[
 H\!\left(\bigoplus_j T_j\right)
 =w\log\sum_j\exp\big(H(T_j)/w\big).
\]

因此 \(\Phi_S(T)=\exp(H(T)/w)\) 对直和做加法，对张量积做乘法，保持限制顺序，且取零为零、取单位为一。这样的函数叫 Strassen 渐近谱中的一个谱点。\(D_S(r)\) 是 \(r\) 个单位的直和，所以 \(H(D_S(r))=w\log r\)。在两点上，秩为 \(r>0\) 的矩阵和 \(r\) 阶单位矩阵可互相限制，故 \(H=w\log r\)。三点以上不能直接沿用矩阵的行列消元，这条谱点描述仍然适用。

这个公式还有一个用途。若要把维数为 \(r\) 的因子从 \(x\) 移到 \(y\)，可以先乘上这两点间的 \(r\) 阶单位矩阵，再在 \(x\) 对两个下标做缩并。由乘积可加性与限制单调性，增加量至多为 \(|x-y|\log r\)。反方向也能做一遍，这就控制了移动前后数值之差的绝对值。

## 在一个素位上重算矩阵

取数域 \(F\) 的一个有限位 \(v\mid p\)，归一化为 \(|p|_v=1/p\)。[局部泛函](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2280-L2327) \(\mathcal P\) 只保证在各点用 \(v\) 处整系数的映射时不增加，且

\[
 \mathcal P(cT)=\mathcal P(T)+\lambda\log |c|_v,\qquad c\ne0.
\]

这解释了为何不能随意把 \(B\) 的第二行除以 2。在 \(2\) 进处，\(1/2\) 不是整数。把 \(B\) 看成标量 1 和 2 的直和，局部泛函服从相同的直和律。代入 \(w=\lambda=1\)，得到

\[
 \mathcal P_2(B)=\log\big(e^0+e^{-\log 2}\big)
 =\log(3/2).
\]

在每个奇素数处，两个标量都是单位，算出 \(\log 2\)。这些计算对所有合格泛函成立。若把右下角换成 \(2^a\)，局部值变为 \(\log(1+2^{-a})\)。即使模 2 后的秩对所有正整数 \(a\) 都相同，局部值仍能区分整除深度。

## 定理 4.2 怎样把各地的限制加起来

以 \(F_v(T)\) 表示系数数组的范数，有限位取最大绝对值，无穷位取欧氏范数。若 \(v\) 在有理数的位 \(v_0\) 之上，权重为 \(n_v=[F_v:\mathbb Q_{v_0}]/[F:\mathbb Q]\)。

[定理 4.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2342-L2401)先在 \(\overline{\mathbb Q}\) 上选定**一个** \(H\)。对任意数域 \(F\)、任意 \(\lambda>0\) 和任意有限位 \(v\)，再考虑对该域上每个非零张量 \(U\) 都满足下式的局部泛函

\[
 \mathcal P(U)\le H(U)+\lambda\log F_v(U).
\]

这样的泛函存在。令 \(B_v(T)\) 为它们在 \(T\) 上的取值上确界。对非零整张量，比较定理给出

\[
 0\le \sum_{v\nmid\infty} n_v\big(H(T)-B_v(T)\big)
 \le\lambda\sum_{v\mid\infty}n_v\log F_v(T).
\]

左边每项非负。要给某项一个正的下界，就必须把该处所有合格的 \(\mathcal P(T)\) 都压低。回到 \(F=\mathbb Q\) 上的 \(B\)，左边为 \(\log(4/3)\)，右边为 \(\log\sqrt5\)，可直接验证。

为什么要先选 \(H\)？后面会先用 \(H\) 选接近最优的张量，再为不同素数添加代数根。若每次扩域都换 \(H\)，原来的选择就失去了依据。[配套论文的定理 A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L386-L422)先在全虚数域上得到比较。第 384 组[用紧致性统一选择](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2403-L2477)。任意有限批条件只用到有限批代数数，把它们和 \(i\) 一同加入有理数域即可。每个张量的泛函值由移动下标的估计限制在紧区间，条件又是闭的，于是有限批的相容性给出同时成立的选择。

## 引理 4.3 怎样在剩余域里保留几何信息

选定一个 \(v\) 和一个相容的 \(\mathcal P\)。把非零剩余张量 \(U\) 整提升为 \(T\)，将所有位置按比例 \(a\) 缩向原点，记此时的值为 \(\mathcal P_a(T)\)。由于至少一个系数是单位，\(\mathcal P_0(T)=0\)。[引理 4.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2479-L2542)取起点的右导数

\[
 J(U)=\lim_{a\downarrow0}\frac{\mathcal P_a(T)}a.
\]

凸性给出 \(J(U)\le\mathcal P_1(T)\)。两份不同的整提升之差在原点的局部值严格小于零。由直和律和合并坐标块的估计，两份提升的函数值只相差 \(o(a)\)，所以导数与提升无关。对 \(v\) 处整的 \(T\) 得到

\[
 J(\bar T)\le\mathcal P(T)\le H(T).
\]

前面矩阵 \(B\) 的三个量在 \(v=2\) 时依次为 \(0,\log(3/2),\log 2\)。要注意，若 0 和 2 是两个基向量的**名字**，约化系数后它们仍是不同的基向量。将两者的名字也模 2 才会丢掉区别。

## 下一步要估计哪一个差

在固定分裂素数 \(q\) 的主素理想 \((\alpha)\) 上选好 \(J\)。原张量 \(T\) 在原点记住每种赋值。给它加上辅助信号模 \(\alpha\) 的读数，再给 \(n\) 个输出各加一份精确值标签，得到 \(T^+\)。如果第 \(i\) 个辅助信号在多面体 \(K_i\) 的每个顶点都可读，把余数复制到 \(V_i\) 的增量至多为

\[
 (\log q)\big(W(K_i\cup\{V_i\})-W(K_i)\big).
\]

[引理 6.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3109-L3121)保证这个上界在存在其他相关信号时仍成立。例如 \(q=3\)，信号在横轴坐标 0 和 2 处都可读。复制到坐标 3 处，增加至多 \((3-2)\log 3\)。复制到坐标 1 处，凸包没变，增加至多为零。把新因子对全 1 向量缩并又能恢复旧张量，故后一种增量恰为零。

把各项相加记为 \(\mathcal B_{\rm low}\)。[第 5 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739)要比较的是

\[
 e(T)=\frac{J(T^+)-H(T)-\mathcal B_{\rm low}}{n}.
\]

单独数一数输出有几种取值还不够。下一章看[怎样利用幂与压力](#/openai/pressure)，让许多素位的约束同时作用在这个差上。
