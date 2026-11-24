## 陈述

这一束是 theta 对应的整体工具：Siegel Eisenstein 级数的延拓、倍化方法、Siegel–Weil 公式的几种形式、theta 积分的收敛、Rallis 内积公式，以及代码中唯一的平凡槽位和最终蕴含直接读取的定制陈述 L141（[[siegel-weil-formula]]、[[siegel-eisenstein-series]]、[[rallis-inner-product-formula]]）。设 \(E/F\) 为 CM 扩张，\(V\) 为 \(E\) 上秩 \(m\) 的 Hermite 空间，\(W\) 为秩 \(n\) 的斜 Hermite 空间，\(r\) 为 \(V\) 的 Witt 指标；\(E(g,s,\Phi)\) 为由 Weil 表示的截面 \(\Phi\) 作成的 \(\mathrm U(n,n)\) 上的 Siegel Eisenstein 级数，\(I(g,\Phi)\) 为 theta 积分，\(s_0=\tfrac{m-n}2\)。Weil 的收敛条件是 \(r=0\) 或 \(m-r>n\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L122 Siegel Eisenstein 级数的延拓 | 对倍化空间上退化主序列的截面，\(E(g,s)\) 亚纯延拓，在每一点乘以 \((s-s_0)^k\) 后正则 | B7；经 L123 | 较弱 | {{status:classical}} |
| L139 Siegel Eisenstein 级数（半平面） | \(E(g,s)\) 在某个右半平面收敛且全纯；在每一点，乘以 \((s-s_0)^k\) 后对给定的增长泛函全纯 | 经 L141 | 较弱 | {{status:classical}} |
| L123 倍化方法 | 三个合取项：L122 的结论；平凡命题；倍化积分的展开恒等式（\(\operatorname{Re}s\) 大时）与局部 zeta 积分的延拓 | B5、B7、B8；经 L130 | 较弱（含平凡合取项） | {{status:classical}} |
| L98 不分歧倍化积分 | 特征零，\(\pi\) 为 \(\mathrm{GL}_n\) 的不分歧表示，Satake 参数 \(\alpha\)：\(\int f_s(\iota(g,1))\omega_\pi(g)\,dg=L(s+\tfrac12,\pi)L(s+\tfrac12,\pi^\vee)/d_n(s)\) | B5、B7、B8 | 忠实 | {{status:classical}} |
| L129 theta 积分的收敛 | 在 Weil 的收敛条件下，theta 积分绝对收敛 | 经 L130 | 特殊情形 | {{status:classical}} |
| L128 收敛范围的 Siegel–Weil | \(m<\dim\le2m\) 且满足收敛条件时，theta 积分可积，\(E(g,s_0,\Phi)=I(g,\Phi)\) | B7；经 L130 | 特殊情形 | {{status:classical}} |
| L142 收敛范围的 Siegel–Weil（第二形式） | 同一结论，写在另一套记号中 | B7 | 特殊情形 | {{status:classical}} |
| L133 Schrödinger 模型中的 Siegel–Weil | 收敛范围内，Fock 向量的 Eisenstein 级数在 \(s_0\) 处的全纯值等于 theta 积分 | B7 | 特殊情形 | {{status:classical}} |
| L138 Weil 范围的 Siegel–Weil | theta 积分由一个连续半范数控制；当 \(2\dim V_A<\dim V_B\) 时 Eisenstein 级数绝对收敛且等于 theta 均值 | B5、B7、B8 | 特殊情形 | {{status:classical}} |
| L140 定号的 Siegel–Weil | 一侧定号（\(\min(r,s)=0\)）、截面 \(K\) 有限时：\(E(g,s_0,\Phi)=c\cdot I(g,\Phi)\)，\(c=1\)（\(n<m\)）或 \(2\) | 经 L141 | 特殊情形 | {{status:classical}} |
| L130 Rallis 内积公式 | 收敛范围内，theta 提升的 Petersson 内积等于倍化 zeta 积分在 \(s_0\) 处的值（除以 \(\mathrm U(W)\) 商的体积） | B8 | 特殊情形 | {{status:classical}} |
| L132 第一个平凡槽位 | 名为 Siegel Eisenstein 级数的单极点；陈述是“真” | B7 | 平凡槽位 |  |
| L141 theta 积分一致与局部匹配 | 两对酉对偶对上匹配的 theta 积分相差一个非零常数，去掉一个双曲平面时这个常数按一个部分 \(L\) 值变化；局部数据可以匹配 | 最终蕴含 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L122 与 L139 只有延拓与极点阶的有限性，没有函数方程，比 Siegel Eisenstein 级数延拓的经典结果弱。L123 是倍化方法中路线需要的部分：展开恒等式与局部积分的延拓；中间的合取项是“真”，站在单极点陈述原来的位置上（[[trivial-literature-slots]]）。L132 就是那个平凡槽位：较早的假设束在这里放的是单极点陈述，路线上换成了“真”。

L128、L129、L130、L133、L138、L140、L142 都写在路线的数据上（宿主域上的 Hermite 空间、标准格与 Weil 数据），所以是特殊情形；Siegel–Weil 公式本身与 Rallis 内积公式对一般的酉对偶对成立。L140 只对一侧定号、截面 \(K\) 有限的情形，即经典的定号情形的酉版本。L98 是倍化方法的不分歧计算。

L141 是最终蕴含的第三与第四个参数，没有对应的已发表定理；它的内容与在路线中的作用见 [[theta-integral-agreement]]，它的推导、与经典结果的比较以及缺的步骤见下一小节。

### L141：theta 积分一致与局部匹配

本小节用 [[theta-integral-agreement]] 的记号。\(V\)、\(V'\)、\(W\) 的秩为 \(a\)、\(a'\)、\(a+a'\)，在每个实位的号差为 \((a-p,p)\)、\((q,a'-q)\)、\((a+a'-p-q,p+q)\)；\(\omega\)、\(\omega'\) 是 \(\mathrm U(V)\times\mathrm U(W)\) 与 \(\mathrm U(V')\times\mathrm U(W)\) 的 Weil 表示，分裂特征为 \((\beta,\beta/\alpha)\) 与 \((\alpha,\alpha/\beta)\)；\(\nu=\alpha/\beta\)，\(T=S_0\cup Q\)；\(I(\Phi)\)、\(I'(\Phi')\) 是 \(\mathrm U(W)(\mathbb A)\) 上的两个 theta 积分。记 \(\mathcal S^\circ\) 为这样的 \(\Phi'\) 所张的子空间：它在辅助分裂位 \(v_1\) 的分量在线性模型中支在秩为 \(a'\) 的矩阵上。

L141 是两个陈述的合取。第一个是局部匹配：对满足设定的每组数据，有逐位的比较映射。在每个有限位 \(v\)，有 \(\mathrm U(W_v)\) 的一个非零不可约表示 \(\Pi_v\) 与两个满射 \(p_v:\mathcal S(V_v\otimes W_v)\to\Pi_v\)、\(p'_v:\mathcal S(V'_v\otimes W_v)\to\Pi_v\)；\(p_v\) 在一切 \(\omega(g)\varphi-\varphi\)（\(g\in\mathrm U(V_v)\)）上为零，\(p'_v\) 在一切 \(\omega'(g')\varphi'-\varphi'\)（\(g'\in\mathrm U(V'_v)\)）上为零，并且由 \(p_v\varphi=p'_v\varphi'\) 推出 \(p_v\,\omega(h)\varphi=p'_v\,\omega'(h)\varphi'\)（\(h\in\mathrm U(W_v)\)）。在 \(T\) 之外，两个真空向量有同一个非零的像；在 \(T\) 中的位（都是分裂位），\(p_v\varphi=p'_v\varphi'\) 当且仅当 \(\varphi\) 与 \(\varphi'\) 的两个显式的 zeta 型积分相等。在实位，两个多项式 Fock 空间有公共商 \(\Pi_\infty\)：它消去 \(\mathrm U(V)_\infty\) 与 \(\mathrm U(V')_\infty\) 的 Lie 代数与极大紧子群的作用，是 \(\mathrm U(W)_\infty\) 的非零不可约 \((\mathfrak g,K)\) 模。一对多项式数据（实位分量在多项式 Fock 空间中，\(T'\supseteq T\) 有限，\(T'\) 之外取真空向量）称为多项式匹配，如果它们在 \(\Pi_\infty\otimes\bigotimes_{v\in T'}\Pi_v\) 中的像相同。\(\Phi\) 与 \(\Phi'\) 匹配，指 \(\Phi'\in\mathcal S^\circ\)，并且 \((\Phi,\Phi')\) 是一列多项式匹配对的极限，这些对的第二个分量也在 \(\mathcal S^\circ\) 中；极限只在实位分量中取，有限位分量固定。第二个是 theta 积分一致，即 [[theta-integral-agreement]] 中定理的四项：收敛；比例常数 \(c\) 存在、唯一且非零；好位处的余不变量；两种去掉双曲平面的步进关系。

L139 与 L140 都是倍化群上的陈述。设 \(Y\) 是 \(E\) 上秩 \(n\geq1\) 的 Hermite 或斜 Hermite 空间，号差任意，\(G_Y=\mathrm U(Y\oplus(-Y))\)，\(P\) 是稳定对角线的 Siegel 抛物子群，\(\chi\) 是 Hecke 特征，在 \(\mathbb A_F^\times\) 上的限制是二次特征的幂。L139 说：对退化主序列中对标准极大紧子群有限的截面 \(f\) 与相应的平截面 \(f_s\)，Eisenstein 级数 \(E(x,s,f)=\sum_{\gamma\in P(F)\backslash G_Y(F)}f_s(\gamma x)\) 在某个右半平面上收敛且对 \(s\) 全纯；对每个 \(s_0\)，有 \(k\geq0\) 与 \(s_0\) 的邻域 \(U\)，使 \((s-s_0)^kE(\cdot,s,f)\) 在 \(U\setminus\{s_0\}\) 上等于一族中等增长函数 \(H(s)\)，并且对每个在每一增长类上有界的线性泛函 \(\mu\)，\(\mu(H(s))\) 在 \(U\) 上全纯。L140 说：若 \(A\) 秩为 \(m\geq1\) 且定号，\(A\) 与 \(Y\) 一个是 Hermite 空间、另一个是斜 Hermite 空间，\(\chi\) 在 \(\mathbb A_F^\times\) 上的限制是二次特征的 \(m\) 次幂，则对 \(\mathrm U(A)\times G_Y\) 的 Weil 表示中对极大紧子群有限的 \(\Phi\)，截面 \(x\mapsto(\omega(x)\Phi)(0)\) 的 Eisenstein 级数对每个 \(x\) 延拓为亚纯函数，在 \(s_0=\tfrac{m-n}2\) 处全纯，并且
\[
E(x,s_0,\Phi)=\frac{\kappa}{\operatorname{vol}([\mathrm U(A)])}\int_{[\mathrm U(A)]}\theta(g,x;\Phi)\,dg,\qquad \kappa=\begin{cases}1,&n<m,\\2,&n\geq m.\end{cases}
\]
L140 只给出逐点的值；把延拓后的级数对 \(x\) 积分时所需的一致的增长控制来自 L139。

在代码中 L141 是一条定理，由 L139、L140 与一批在代码中证明的内部定理推出：实位的局部提升，不分歧惰性位的 Howe 对偶，\(T\) 中各位的重数一与有限性，分裂位的余不变量与球面分裂，酉群的 Siegel 集，Weil 表示的存在 {{status:code-review}}。推导先汇集二十六条中间陈述，再分两半收尾。局部匹配只由逐位的比较映射组成，不用 L139、L140；theta 积分一致中的收敛与余不变量也不用它们。L139 与 L140 只在三处进入：下面底层的 (i) 与 (iv)，以及归纳末步中的正交性；常数的存在、唯一、非零与两种步进关系都经过这三处。

局部匹配逐位构造。在分裂位 \(v\)，\(\mathrm U(V_v)\times\mathrm U(W_v)\cong\mathrm{GL}_a(F_v)\times\mathrm{GL}_{a+a'}(F_v)\)，Weil 表示在线性模型中是 \(a\times(a+a')\) 矩阵上 Schwartz 函数的平移作用，扭以分裂特征；\(\Pi_v\) 是对 \(\mathrm{GL}_a(F_v)\) 的余不变量的不可约商，即 \(\beta\) 的局部 theta 提升，对 \(V'\) 是 \(\alpha\) 的局部 theta 提升。局部匹配断言两个提升有同一个不可约商，并在 \(T\) 中用 zeta 型积分写出这个同构。在惰性位，\(\alpha\)、\(\beta\) 不分歧，两个余不变量空间由不分歧的 Howe 对偶决定，都含球向量，有同一个不可约商。实位在多项式 Fock 模型中做同样的事。这一步纯属局部表示论。

收敛。对秩为 \(m\)、Witt 指标为 \(r\) 的 \(X\)，\([\mathrm U(X)]\) 上的 theta 积分对一切 Schwartz 函数绝对收敛的 Weil 条件是 \(r=0\) 或 \(m-r>\tfrac12\dim W\)，这里 \(\dim W=a+a'\)；本页开头的条件是对倍化群 \(\mathrm U(n,n)\) 写的，那里 \(n\) 是它的维数的一半。\(V\) 的 Witt 指标至多是 \(p\)，由 \(2(p+q)+1<\tfrac{a-a'}2\) 得 \(a-p>\tfrac{a+a'}2\)，所以 \(I(\Phi)\) 对一切 Schwartz 函数绝对收敛。若 \(q=0\)，\(V'\) 定号，\(r=0\)，条件成立。若 \(q\geq1\)，\(V'\) 迷向，而 \(a'-r\leq a'-1<\tfrac{a+a'}2\)，条件不成立；这时对 \(\Phi'\in\mathcal S^\circ\)，theta 函数在 \([\mathrm U(V')]\) 上速降，\(I'(\Phi')\) 收敛且中等增长。

比例常数对 \(p+q\) 归纳。要证的是：存在 \(c\neq0\)，对一切匹配对 \(I(\Phi)=c\,I'(\Phi')\)，并且 \(I\) 不恒为零，\(I'\) 在 \(\mathcal S^\circ\) 上不恒为零。先对多项式匹配对证明，再取极限：\(I\) 对实位分量连续，\(I'\) 沿定义中那样的极限连续。还要用到匹配伙伴的存在：每个多项式数据 \(\Phi\) 有 \(\mathcal S^\circ\) 中的多项式数据与它匹配，每个多项式数据 \(\Phi'\) 也有与它匹配的 \(\Phi\)。

底是 \(p=q=0\)。这时三个空间都定号，\([\mathrm U(V)]\)、\([\mathrm U(V')]\)、\([\mathrm U(W)]\) 都紧。记 \(\mathcal P\) 为多项式匹配对 \(y=(\Phi_y,\Phi'_y)\)（\(\Phi'_y\in\mathcal S^\circ\)）构成的空间，它对 \(\mathrm U(W)(\mathbb A)\) 的对角作用稳定。对 \([\mathrm U(W)]\) 上的连续函数 \(f\) 与 \(\Psi\in\mathcal S(V'\otimes W)\)，记回提升
\[
\theta'_\Psi(f)(g)=\int_{[\mathrm U(W)]}f(h)\,\overline{\theta_{\omega'}(g,h;\Psi)}\,dh,\qquad g\in\mathrm U(V')(\mathbb A).
\]
需要四条引理，按使用的次序排列。

- (i) 有多项式数据 \(\Phi_0\) 与 \(\Phi'_0\in\mathcal S^\circ\)，使 \(I(\Phi_0)\neq0\)、\(I'(\Phi'_0)\neq0\)。
- (ii) 对任意 \(s,t,s',t'\)，有 \(\lambda\) 使对一切 \(y,y'\in\mathcal P\)，\(\langle sI(\Phi_y)+tI'(\Phi'_y),\,s'I(\Phi_{y'})+t'I'(\Phi'_{y'})\rangle=\lambda\,\langle I'(\Phi'_y),I'(\Phi'_{y'})\rangle\)。它来自：\(\mathcal P\) 模去与零匹配的对之后是不可约表示，与零匹配的对的 theta 积分为零，再用不变半双线性型的 Schur 引理；把与零匹配的对认作右边那个型的核，要用 (i) 给出的 \(I'\not\equiv0\)。
- (iii) 对 (ii) 中的组合 \(f\) 与任意 \(\Psi\)，\(\theta'_\Psi(f)\) 是常数函数。它来自几乎所有分裂位上的局部唯一性（\(\theta'_\Psi(f)\) 对 \(\mathrm U(V'_v)\) 右不变），再用强逼近与 Hecke \(L\) 函数在 \(s=1\) 处非零。
- (iv) 若对某个 \((s,t)\) 与 \(\lambda\)，\(f_y=sI(\Phi_y)+tI'(\Phi'_y)\) 对一切 \(y,y'\) 满足 \(\langle f_y,f_{y'}\rangle=\lambda\langle I'(\Phi'_y),I'(\Phi'_{y'})\rangle\)，则对多项式数据中的 \(\Psi\)，\(\lVert\theta'_\Psi(f_y)\rVert^2=\lambda\,\lVert\theta'_\Psi(I'(\Phi'_y))\rVert^2\)。

(iv) 与 (i) 是 L139 与 L140 进入的地方。展开平方，\(\lVert\theta'_\Psi(f)\rVert^2=\iint f(h)\overline{f(h')}\,J(h,h')\,dh\,dh'\)，其中 \(J(h,h')\) 是 \([\mathrm U(V')]\) 上的 theta 积分在倍化群 \(G_W\) 的点 \((h,h')\) 处的值，差一个只依赖 \(h'\) 的特征因子。\(V'\) 定号，L140 用于 \(A=V'\)、\(Y=W\)（\(m=a'\)，\(n=a+a'\)，\(\kappa=2\)），说 \(J\) 是 Eisenstein 级数在 \(s_0=-\tfrac a2\) 处的值乘以 \(\tfrac12\operatorname{vol}([\mathrm U(V')])\)。这一点在收敛域之外；L139 给出 \(s_0\) 附近一致的增长控制，所以 \(F_f(s)=\iint f(h)\overline{f(h')}\,E((h,h'),s)\,dh\,dh'\) 对 \(s\) 全纯。对 \(\operatorname{Re}s\) 大，倍化积分展开为 \(\int_{\mathrm U(W)(\mathbb A)}f_s(\iota(1,g))\,\langle R(g)f,f\rangle\,dg\)（再乘一个特征），只通过矩阵系数依赖 \(f\)；\(\mathcal P\) 稳定，所以 \(\langle R(g)f_y,f_y\rangle=\lambda\langle R(g)I'(\Phi'_y),I'(\Phi'_y)\rangle\)。于是 \(F_{f_y}=\lambda F_{I'(\Phi'_y)}\) 先在半平面上成立，再由解析延拓在 \(s_0\) 成立。(i) 用同样的计算，换成 \(\mathrm U(V)\) 的倍化：\(\lVert I(\Phi)\rVert^2\) 是 \([\mathrm U(W)]\) 上的 theta 积分对 \([\mathrm U(V)]^2\) 的积分，L140 用于 \(A=W\)、\(Y=V\)（\(\kappa=1\)，\(s_0=\tfrac{a'}2\)，仍在收敛域之外），展开为 Weil 表示的矩阵系数在 \(\mathrm U(V)(\mathbb A)\) 上的倍化 zeta 积分 \(Z_V(s,\Phi)\)；若 \(I(\Phi)=0\)，则 \(Z_V(\tfrac{a'}2,\Phi)=0\)。\(Z_V\) 的不分歧 Euler 因子是 \(\nu^{\pm1}\) 的 Hecke \(L\) 因子在整点 \(\tfrac{a+a'}2-i\)（\(0\leq i<a\)）处之积除以一个规范化因子。这些 \(L\) 值有限且非零：在不小于 \(2\) 的点由 Euler 乘积的绝对收敛，在 \(1\) 处由 Hecke \(L\) 函数在 \(\operatorname{Re}s=1\) 上不为零，在不大于 \(0\) 的点由函数方程（\(\nu\) 在无穷位的权大于 \(a+a'\)，Gamma 因子在这些点没有极点）。坏位与实位的因子可以选 \(\Phi\) 使之非零。对 \(I'\) 用 \(\mathrm U(V')\) 的倍化，\(s_0=\tfrac a2\) 在收敛域之内。

由这四条，底的结论这样得到。由 (ii)（取 \((s,t,s',t')=(1,0,0,1)\)）得 \(c\)，使 \(\langle I(\Phi_y),I'(\Phi'_{y'})\rangle=c\,\langle I'(\Phi'_y),I'(\Phi'_{y'})\rangle\)；于是 \(D_y=I(\Phi_y)-c\,I'(\Phi'_y)\) 与一切 \(I'(\Phi'_{y'})\) 正交。再由 (ii)（取 \((1,-c,1,-c)\)）得 \(\lambda\)，使 \(\langle D_y,D_{y'}\rangle=\lambda\langle I'(\Phi'_y),I'(\Phi'_{y'})\rangle\)。取 (i) 的 \(\Phi'_0\) 与一个与它匹配的多项式数据 \(\Phi\)，记 \(y_0=(\Phi,\Phi'_0)\)。由 (iii)，\(\theta'_{\Phi'_0}(D_{y_0})\) 是常数；对 \([\mathrm U(V')]\) 积分并交换次序，这个常数等于 \(\langle D_{y_0},I'(\Phi'_0)\rangle/\operatorname{vol}([\mathrm U(V')])=0\)。同样 \(\theta'_{\Phi'_0}(I'(\Phi'_0))\) 是常数 \(\lVert I'(\Phi'_0)\rVert^2/\operatorname{vol}([\mathrm U(V')])\neq0\)。(iv) 于是给出 \(0=\lambda\,\lVert I'(\Phi'_0)\rVert^4/\operatorname{vol}([\mathrm U(V')])\)，所以 \(\lambda=0\)，从而对一切 \(y\) 有 \(\lVert D_y\rVert^2=0\)；\(D_y\) 连续，故 \(D_y=0\)，即对多项式匹配对 \(I(\Phi)=c\,I'(\Phi')\)。因为 \(I'(\Phi'_0)\neq0\)，\(c\) 唯一；与 \(\Phi_0\) 匹配的 \(\Phi'\) 满足 \(c\,I'(\Phi')=I(\Phi_0)\neq0\)，所以 \(c\neq0\)。从 (i)–(iv) 出发，这一段是完整的证明。

归纳步去掉一个双曲平面。设 \(H'\subset W\) 是与格、Cartan 对合和基相容的双曲平面，\(x',y'\) 是它的迷向基，\(W=H'\oplus W_1\)。这样的平面不一定存在；能做到的是只改变 Cartan 对合与坏位处的基（Hermite 型与格不变），使它存在。改变后的 theta 积分是原来的右平移，常数要沿这一改变传回原来的数据，这要用实位 Cartan 对合的共轭与实位的重数一。设 \(Q\) 是 \(\mathrm U(W)\) 中稳定直线 \(Ex'\) 的抛物子群，Levi 元 \(m(t,h_1)\) 把 \(x'\) 乘以 \(t\)、把 \(y'\) 乘以 \(\bar t^{-1}\)、在 \(W_1\) 上是 \(h_1\)。对 \(f=I(\Phi)\) 或 \(I'(\Phi')\)，沿 \(Q\) 的常数项唯一地分成 \(f_Q=f^\alpha+f^\beta\)，
\[
f^\alpha(m(t,1)h)=\alpha(t)\lvert t\rvert^{a'/2}f^\alpha(h),\qquad f^\beta(m(t,1)h)=\beta(t)\lvert t\rvert^{a/2}f^\beta(h).
\]
常数项按 \(\mathrm U(X)(F)\) 在 \(X\otimes x'\cong X\) 上的轨道展开（\(X=V\) 或 \(V'\)）。零向量给出 \((X,W_1)\) 这一对的 theta 积分，作用在部分限制 \(e\Phi\) 上，Levi 特征是 \(X\) 的分裂特征乘以 \(\lvert t\rvert^{\dim X/2}\)。若 \(X\) 迷向，非零迷向向量的锥沿一个平面 \(H=\langle x,y\rangle\)（\(X=H\oplus X_1\)）展开，给出 \((X_1,W_1)\) 的 theta 积分，作用在
\[
\mathrm{cone}_z\Phi=\int_K\int_{\mathbb A_E^\times}e\bigl(\rho(l\,u_0)\,\omega(k)\Phi\bigr)\,\nu(l)\,\lvert l\rvert^{z}\,dl\,dk
\]
上：\(\rho(l\,u_0)\) 是沿秩一方向 \(u_0\)（\(x\otimes y'\) 或 \(y\otimes x'\)）的 Heisenberg 平移，\(K\) 是 \(\mathrm U(X)(\mathbb A)\) 的一个紧子群，内层是 Levi 变量上的 Tate 积分。

若 \(q\geq1\)，从 \(V'\) 与 \(W\) 中同时去掉一个平面，\(V'=H\oplus V'_1\)，新数据 \((V,V'_1,W_1)\) 满足设定，参数为 \((p,q-1)\)。这时 \(I(\Phi)^\beta=C_1\,I_{V,W_1}(e\Phi)\) 来自零向量，\(I'(\Phi')^\beta=C_2\,I_{V'_1,W_1}(\mathrm{cone}_z\Phi')\) 来自锥，\(z=\tfrac{a-a'}2+1\)；局部上，\((\Phi,\Phi')\) 匹配时 \(\bigl(C_{\mathrm{loc}}\,\mathrm{stepFac}\,L^{S_0}(z,\nu)\,e\Phi,\ \mathrm{cone}_z\Phi'\bigr)\) 对新数据匹配，其中 \(\mathrm{stepFac}\) 的 \(\varepsilon\) 因子取在 \(1-z\) 处。由归纳假设 \(I_{V,W_1}=c_1\,I_{V'_1,W_1}\)（对新数据的匹配对），得 \(I(\Phi)^\beta=c\,I'(\Phi')^\beta\)，其中
\[
c\cdot L^{S_0}(z,\nu)=u\,c_1,\qquad u\cdot\frac{C_2C_{\mathrm{loc}}}{C_1}\cdot\mathrm{stepFac}=1,
\]
这就是第一种步进关系。若 \(q=0\)、\(p\geq1\)，从 \(V\) 与 \(W\) 中去掉平面，\(V=H\oplus V_1\)，参数为 \((p-1,0)\)。\(V'\) 定号，没有锥，\(I'(\Phi')_Q=I'(\Phi')^\alpha=C_2\,I_{V',W_1}(e'\Phi')\)；\(I(\Phi)^\alpha=C_1\,I_{V_1,W_1}(\mathrm{cone}_z\Phi)\)，\(z=\tfrac{a-a'}2\)；\(\bigl(\mathrm{cone}_z\Phi,\ C_{\mathrm{loc}}\,\mathrm{stepFac}\,L^{S_0}(z,\nu)\,e'\Phi'\bigr)\) 匹配，\(\varepsilon\) 因子同样取在 \(1-z\) 处。归纳假设给出 \(I(\Phi)^\alpha=c\,I'(\Phi')^\alpha\)，
\[
c=\frac{C_1C_{\mathrm{loc}}}{C_2}\cdot\mathrm{stepFac}\cdot L^{S_0}(z,\nu)\cdot c_1,
\]
这是第二种步进关系。两种情形都用到 \(\mathrm{stepFac}\neq0\) 与 \(L^{S_0}(z,\nu)\neq0\)（这里 \(z\geq2\)），它们在 [[theta-integral-agreement]] 中有证明。\(C_1\)、\(C_2\)、\(C_{\mathrm{loc}}\) 都非零，在基本数据（\(\psi\)、嵌入、无穷位的权、\(P\) 与 \(\tau\)）、几何数据与实位的比较映射取定之后选取，不依赖于 \(\alpha\)、\(\beta\)、\(S_0\)、\(Q\) 与有限位的比较映射。[[theta-integral-agreement]] 中步进关系的常数 \(C\) 在这里是 \(C_2C_{\mathrm{loc}}/C_1\)（第一种情形）与 \(C_1C_{\mathrm{loc}}/C_2\)（第二种情形），因而有同样的依赖关系。

末步说：若对一切匹配对，\(I(\Phi)\) 与 \(c\,I'(\Phi')\) 的 \(\beta\) 部分（第一种情形）或 \(\alpha\) 部分（第二种情形）相等，则 \(I(\Phi)=c\,I'(\Phi')\)。它分四小步。其一，差 \(D=I(\Phi)-c\,I'(\Phi')\) 的常数项只剩另一部分，而这一部分为零。\(p=0\) 时，一切差 \(I(\Phi)-I'(\Phi')\)（\(\Phi\)、\(\Phi'\) 不必匹配）的 \(\alpha\) 部分为零；\(q=0\) 时，一切差的 \(\beta\) 部分为零。取其中一个函数为零可见，这包含另一侧零向量项的消失，即 \((V',W_1)\)（相应地 \((V,W_1)\)）的 theta 积分为零；原因在实位：\(W_1\) 的实 Witt 指标小于 \(V'\)（相应地 \(V\)）的，又 \(\nu\) 的权大于 \(a+a'\)，实位上没有非零的不变泛函。其余情形经较低一层的数据得到。所以 \(D_Q=0\)。其二，对 theta 积分之差，\(D_Q=0\) 蕴含 \(D\) 是尖形式。当 \(W\) 的 Witt 指标至少为 \(2\) 时这不是自动的：沿迷向平面的稳定子的常数项可以不为零，所以这是一条单独的引理。其三，尖形式 \(D\) 与一切 \(I(\Phi_1)\)、\(I'(\Phi'_1)\) 正交；在定号的一侧，这用 (iv) 那样的倍化计算，要用 L139 与 L140。其四，\(D\) 本身是这些函数的组合，所以 \(\lVert D\rVert^2=0\)。非零性沿常数项向上传递：零向量那一项把较低一层的 \(I\) 或 \(I'\) 原样带上来。

常数 \(c\) 没有显式公式，但来源是清楚的。在底层，对任何 \(I'(\Phi')\neq0\) 的匹配对，\(c=\langle I(\Phi),I'(\Phi')\rangle/\lVert I'(\Phi')\rVert^2\)；因此 \(\lvert c\rvert^2=\lVert I(\Phi)\rVert^2/\lVert I'(\Phi')\rVert^2\)，而 (i) 的倍化计算把这两个范数写成体积乘以 \(\mathrm U(V)\) 的倍化 zeta 积分在 \(\tfrac{a'}2\) 处的值与 \(\mathrm U(V')\) 的倍化 zeta 积分在 \(\tfrac a2\) 处的值，这是 Rallis 内积公式在平凡表示上的形式。每去掉一个双曲平面，常数乘上 \(C\cdot\mathrm{stepFac}\cdot L^{S_0}(z,\nu)\) 或它的倒数：\(L^{S_0}(z,\nu)\) 是锥上 Tate 积分的不分歧部分，\(\mathrm{stepFac}\) 收集 \(T\) 中各位的局部 Tate 积分（\(1-z\) 处的 \(\varepsilon\) 因子与 \(\nu\) 的局部值）以及格的规范化（\(\nu\) 在两个平面的分式理想上的值），\(C\neq0\) 来自 Haar 测度、紧子群与幂零商的体积。所以两边并不是被同一个 Eisenstein 级数的值连在一起：\(\mathrm U(W)\) 上没有这样的级数，Eisenstein 级数只出现在倍化群上，用来计算范数与证明正交性。

与经典结果相比，L141 不是收敛范围内的 Siegel–Weil 公式的特例，也不是第一项或第二项恒等式的特例；本书没有找到已发表的先例。收敛范围内的 Siegel–Weil 公式是拟分裂群 \(\mathrm U(n,n)\) 上的恒等式：theta 积分等于 Siegel Eisenstein 级数在 \(s_0\) 处的值。L141 的两个积分在 \(\mathrm U(W)\) 上，而设定给出 \(p+q<\tfrac{a'}2<\tfrac{a+a'}4\)，\(\mathrm U(W)\) 的 Witt 指标远小于 \(\tfrac{a+a'}2\)，没有 Siegel 抛物子群，也就没有 Siegel Eisenstein 级数；证明中的 Eisenstein 级数都在倍化群 \(\mathrm U(V\oplus(-V))\)、\(\mathrm U(V'\oplus(-V'))\)、\(\mathrm U(W\oplus(-W))\) 上，Siegel–Weil 公式（以定号形式 L140）是输入，不是结论。迷向空间在收敛范围内的 Siegel–Weil 公式，经典的证明是对 Witt 指标归纳：沿极大抛物子群取常数项，把 theta 积分与 Eisenstein 级数的常数项都化成同一 Witt 塔中较小空间的对象，归纳到各向异性的情形。L141 的证明用的是同一个工具（沿迷向直线的稳定子取常数项，分成零向量与锥两部分，归纳到定号情形），但平面同时从 \(W\) 与 \(V\) 或 \(V'\) 中去掉，比较的是两个 theta 积分而不是 theta 积分与 Eisenstein 级数，\(V\) 与 \(V'\) 也不在同一个 Witt 塔里。最接近的经典陈述是互补空间的比较：在 \(\mathrm U(n,n)\) 上，维数之和为 \(2n\) 的两个空间的 theta 积分，经由同一族 Siegel Eisenstein 级数在 \(\pm s_0\) 处的 Laurent 系数与函数方程相联系（正则化 Siegel–Weil 公式的第一项与第二项恒等式）。L141 中 \(\dim V+\dim V'=\dim W\)，正是这种互补的维数关系，但 \(\mathrm U(W)\) 不是拟分裂的，比较改由局部匹配与倍化完成；对去掉平面时常数乘上部分 \(L\) 值的步进关系，本书也没有找到已发表的先例。所以 L141 是互补空间比较在非拟分裂酉群上的类比，用的是对 Witt 指标归纳的常数项方法。

书中没有 L141 的完整证明 {{status:unverified}}。上面把它化成下列各步，这些步在代码中都是定理，书中没有证明：

- 局部匹配：实位的两个余不变量模是同一个非零不可约 \((\mathfrak g,K)\) 模；分裂位与 \(T\) 中各位的线性模型与 zeta 型积分；惰性位的不分歧 Howe 对偶。
- 收敛：\(q\geq1\) 时 \(\mathcal S^\circ\) 中的 theta 函数在 \([\mathrm U(V')]\) 上速降。
- 匹配伙伴与极限：多项式数据在另一侧有匹配的伙伴（\(\mathcal S^\circ\) 中的伙伴也有），以及从多项式匹配对到极限的连续性。
- 底层的 (i)–(iv)：倍化积分的展开、延拓与 Euler 乘积（L139 与 L140 在 (i)、(iv) 中进入）；匹配对的不可约性；回提升是常数。
- 相容平面：相容的双曲平面与较小模型的存在（必要时改变 Cartan 对合与基），以及常数沿这一改变传回，后者用实位 Cartan 对合的共轭与实位的重数一。
- 常数项公式：零向量与锥的展开，锥上的 Tate 积分给出 \(L^{S_0}(z,\nu)\) 与 \(\mathrm{stepFac}\)，以及匹配沿 \(e\) 与 \(\mathrm{cone}_z\) 的传递。
- 末步：零向量项在实位的消失；对 theta 积分之差，\(D_Q=0\) 蕴含尖性；尖形式与 theta 积分的正交性，定号的一侧用 L139 与 L140。

书中给出的是底层与归纳步的收尾论证，即从上列各步推出结论、推出两种步进关系中常数的代数，这两部分是完整的；\(\mathrm{stepFac}\) 与 \(L^{S_0}(z,\nu)\) 的非零性在 [[theta-integral-agreement]] 中证明。分裂位的局部 theta 对应与 theta 积分的常数项展开有经典的先例；对实位的同构、\(T\) 中的 zeta 型映射与 \(\mathrm{stepFac}\) 的确切形式，本书没有找到先例。

## 例子

最古老的情形。\(E=\mathbb Q(i)\)，\(L=\mathbb Z[i]^2\)，Hermite 型 \(\lvert z_1\rvert^2+\lvert z_2\rvert^2\)；作为 \(\mathbb Z^4\) 上的二次型它就是四平方和。它所在亏格中的每个格作为 \(\mathbb Z\) 格都同构于 \(\mathbb Z^4\)（秩不超过 \(8\) 的正定奇幺模格只有 \(\mathbb Z^n\)），所以亏格的 theta 平均就是它自己的 theta 级数，Siegel–Weil 公式说它等于 Eisenstein 级数：
\[
\sum_{z\in L}q^{\lvert z_1\rvert^2+\lvert z_2\rvert^2}=1+\sum_{n\ge1}r_4(n)q^n,\qquad r_4(n)=8\sigma(n)-32\sigma(n/4),
\]
\(\sigma(n/4)=0\) 当 \(4\nmid n\)。验证：\(r_4(1)=8\)（\(\pm1\) 放在四个位置之一），\(r_4(2)=24\)，\(r_4(3)=32\)，\(r_4(4)=8\cdot7-32=24\)（\((\pm2,0,0,0)\) 的 \(8\) 个与 \((\pm1,\pm1,\pm1,\pm1)\) 的 \(16\) 个）。

## 在本问题中的作用

这一束是 theta 提升链与 seesaw 恒等式的分析基础：Siegel–Weil 公式把 theta 积分换成 Eisenstein 级数的值，Rallis 内积公式控制提升的非零性与范数（[[siegel-weil-formula]]、[[rallis-inner-product-formula]]、[[theta-lift-nonvanishing]]）。L141 直接进入最终蕴含；L123、L98、L138 在解析束 B5、酉群假设束 B7 与 theta 局部输入束 B8 中都出现，L122、L128、L132、L133、L142 在 B7 中，L130 在 B8 中；L129 只用于 L130，L139、L140 只用于 L141。都在代码中证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。

## 出处

- Siegel 1935、Weil 1965（Siegel–Weil 公式与收敛条件）；Kudla–Rallis 1988、1994，Ichino 2004（酉群的 Siegel–Weil 公式）；Langlands 1976、Tan 1999（Eisenstein 级数的延拓与极点）；Piatetski-Shapiro–Rallis 1987（倍化方法）；Rallis 1984、Gan–Qiu–Takeda 2014（Rallis 内积公式）；Grosswald 1985（四平方和）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L122 `siegel_eisenstein_continuation_of_literature`；`GlobalTheory.Published.SiegelEisensteinContinuation`（`src/Development/AbelianVarietyTheory/PublishedTheorems/SiegelWeil₂/SiegelEisensteinContinuationOfDoublingMethod.lean`）。L139 `eis_bl_of_literature`；`GlobalTheory.ThK.Dbl.EisBL`（`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesE.lean`）。
  - L123 `doubling_method`；`GlobalTheory.Published.DoublingMethodLocalZetaIntegrals := ResidueKilled.DM`。L132 `siegel_eisenstein_simple_pole`；`GlobalTheory.Published.UnusedSlot72 := True`（两者都在 `…/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean`）。
  - L98 `unramified_doubling_gl_of_literature`；`GlobalTheory.Published.UnramifiedDoublingGL`（`…/PublishedTheorems/TwistedTraceFormula/PairwiseDisjointCell.lean`）。
  - L129 `weil_theta_convergence_of_literature`；`GlobalTheory.Published.WeilThetaConvergence`（`…/Divisors₂/WeilThetaConvergence.lean`）。L128 `siegel_weil_unitary_convergent_of_literature`；`GlobalTheory.Published.SiegelWeilUnitaryConvergent`（`…/SiegelWeil₂/SiegelWeilUnitaryConvergent.lean`）。L142 `siegelWeilU_unitary_convergent_of_literature`；`HeckeCharacterZeroLocus.SiegelWeilU.SiegelWeilUnitaryConvergent`。L133 `siegel_weil_unitary_schrodinger_of_literature`；`GlobalTheory.Published.SiegelWeilUnitarySchrodinger`（`…/SiegelWeil₂/SiegelWeilUnitarySchrodinger.lean`）。L138 `weil_siegel_formula_unitary_of_literature`；`GlobalTheory.Published.WeilSiegelFormulaUnitary`（`…/TwistedTraceFormula/WeilSiegelFormulaUnitary.lean`）。L140 `siegel_weil_std_of_literature`；`GlobalTheory.ThK.Dbl.SiegelWeilStd`（`src/Development/WeilBound/ThetaLifts/LatticeBasics/HypothesesS.lean`）。
  - L130 `rallis_inner_product_convergent_of_literature`，由 L123、L128、L129 推出；`GlobalTheory.Published.RallisInnerProductConvergent`（`…/TwistedTraceFormula/LowerLiftsZeroOfWittIdxEqZero.lean`）。
  - L141 `theta_integrals_agree_and_local_matching_of_literature`，由 L139、L140 经 `PositivityTheory.ThKR.theoremK_head2` 推出；`ThetaIntegralsAgree ∧ LocalMatching`（`src/Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`）。
- L141 小节的经典文献：Kudla–Rallis 1988（Crelle 387，各向异性情形，\(\kappa=1\) 或 \(2\)；Crelle 391，迷向收敛情形，对 Witt 指标归纳并比较常数项）；Kudla–Rallis 1994（正则化 Siegel–Weil 公式，第一项恒等式与互补空间）；Gan–Qiu–Takeda 2014（第二项恒等式）；Ichino 2004、Yamana 2014（酉群的 Siegel–Weil 公式）；Rallis 1984、Piatetski-Shapiro–Rallis 1987（内积公式与倍化）；Mínguez 2008（第二型对偶对的局部 theta 对应）。
- L141 小节的代码推导（alpoge-lean-archive；下面 `ThetaLifts/` 指 `src/Development/WeilBound/ThetaLifts/`）：
  - `theoremK_head2 h11 h12 := theoremK_head2_of_mod PositivityTheory.Sph.modSt2 h11 h12`，后者调用 `PositivityTheory.Sph.Tr.closeSph`，除 `h11 : GlobalTheory.ThK.Dbl.EisBL`（L139）与 `h12 : GlobalTheory.ThK.Dbl.SiegelWeilStd`（L140）外的参数都是内部定理：`PositivityTheory.BernsteinRamification.Close.kCoinv`、`.soCoinv`、`.ramifiedMultiplicityOne`、`.finRam`、`.finSplit`，`sphTri_of sphSplit_geo (vacInert howeInert)`，`finInert_of (vacInert howeInert) (sphFun_of_modSt hM) PositivityTheory.ThKH.Locrep.locRepEx`，`lieSecond2 localLift_holds PositivityTheory.RL.derEx`，`archLie' localLift_holds`，`kReal' localLift_holds`，`siegel_of_core PositivityTheory.Prw.siegelCore_holds`，`PositivityTheory.ThKW.weilEx`（`ThetaLifts/Reductions/FiniteClosure/TheoremKOfMod.lean`）。
  - `closeSph`（`ThetaLifts/SphericalLattices/SphericalClosure/CloseSph.lean`）组装 `PositivityTheory.ThKG.Leaves`（26 项），以 `agree_of_leaves` 收尾：`⟨agree_of_parts KDecay KConst KCoinv KBeta KAlpha, matching_of_parts KReal KFin⟩`（`ThetaLifts/AgreeOfLeaves.lean`；`src/Development/AbelianVarietyTheory/Definitions/Divisors/MatchingOfParts.lean`）。`KReal` 是 `kReal' localLift_holds`，`KFin` 是 `PositivityTheory.ThK.kFin_of finRam finSplit finInert`，`KDecay` 是 `PositivityTheory.ThKEst.kDecay`，`KCoinv` 来自 `kCoinv`：四者都不用 L139、L140。
  - L139、L140 的入口：`GlobalTheory.ThK.Dbl.siegelWeilAniso_of`（得 `SWAniso`、`SWAnisoX`，另用 `frameConj`、`finLevel`、`stab2Cpt`）、`eisContinues_of`（得 `EisContinues`）、`swFull_of`、`swFullX_of`。用处：`coefLine_of`（(iv)）；`normZeta_of`、`nonZeroBottom_of_doubling_integral`、`nonZeroAn_of`（(i) 与非零性的传递）；`PositivityTheory.ThKR.polynomial_vanishing_of_compactness` 与 `polZero_of`（底层，其中 `hermLine_of'` 是 (ii)，它也用 `NonZeroAn`；`thConst_of'` 是 (iii)，用 `GlobalTheory.Published.HeckeLEntireAndNonzeroAtOne`）；`PositivityTheory.Sph.Tr.endAB_sph` 中的 `orthAn_of`（末步的正交性，`ThetaLifts/SphericalLattices/SphericalClosure/EndCore.lean`）。
  - 归纳：`PositivityTheory.ThKG.Leaves.below`、`const_of`、`claim_of`、`kConst`、`kBeta`、`kAlpha`（`ThetaLifts/ConeHypotheses/CtSmallCone.lean`）；`Split2`、`cone`、`shiftA`、`shiftB`、`CTBigZero`、`CTSmallZero`、`CTBigCone`、`CTSmallCone`、`LocA`、`LocB`、`EndA`、`EndB`、`TowerA`、`TowerB`、`PolZero`（`src/Development/AbelianVarietyTheory/Definitions/Divisors/CTSmallCone.lean`）；末步的分解 `AlphaZero`、`BetaZero`、`CuspOfLine`、`OrthIso`、`OrthAn`、`PerpZero`（`ThetaLifts/EigenvalueEndgame/PlaneRemovalConfiguration.lean`）。
  - 其余的输入：`GlobalTheory.ThK.FacNe`（\(\mathrm{stepFac}\neq0\) 与 \(L^{S_0}(k,\nu)\neq0\)，\(k\geq2\)；由 `PositivityTheory.ThK.Close.facNe` 证明）；`PolRe`（由 `PositivityTheory.HoweDualityUnitaryAlt.polRe_of2T` 证明，用 `CartanConj`、`CartanMove`、`ArchUniq`），配合 `TowerA`、`TowerB` 与 `reG`（只换 Cartan 对合与基）；`MatchEx` 与 `SoCont`（匹配伙伴与极限，用于 `kConst`、`isConst_of`）；`AlphaZero`、`BetaZero` 经 `PositivityTheory.ThKEnd.Comp.IZero` 与 `RealVanish`（实位上没有非零不变泛函，`ThetaLifts/EigenvalueEndgame/EigenKilling/ConeIntegralFactorisation.lean`）。
- paper-jaswal-zenodo §6 表 2（Siegel–Weil：Special；Siegel Eisenstein 级数的延拓：Weak）；paper-adriazola-route `EXTERNAL_THEOREMS.md` V5、V6（Siegel–Weil 的常数与两种收敛形式）。
