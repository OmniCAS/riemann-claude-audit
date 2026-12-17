## 标签的系数全是 1，素数从哪里进来

[定理 5.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L2987)要在素数偏多的假设下，对每一族满足高度、方向预算和重数检验的张量证明

\[
 J(T^+)\le H(T)+\mathcal B_{\rm low}+o(n).
\]

这里 \(n\) 是输出数。即使 \(n\) 随参数增长，每个输出分到的误差仍须趋零。困难在于，精确值标签 \(e_{27}\) 只有一个非零系数 1。直接取系数的 \(3\) 进赋值，看不到 27 能被 3 整除几次。

原文让数值暂时以**系数中的幂**出现。手算一次平移

\[
 (z+Y)^3=z^3+3z^2Y+3zY^2+Y^3.
\]

若取 \(Y^1\) 项，就用了两次 \(z\)。若 \(z=27\)，这个系数的 \(3\) 进赋值是 7，其中 6 来自 \(z^2\)，另外 1 来自二项式系数。这个例子说明怎样识别次数。完整论证还要处理 \(z\) 本身是单位、只有某个组合能被素数整除的情形。

## 用压力读出接近最优的张量用了多少次幂

把 \(Y\) 的系数下标 \(d\) 放在负横轴，幂次下标 \(a\) 放在正横轴，两点相距 \(w>0\)。[例 7.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3747-L3815)的平移矩阵取一个等价的符号约定后为

\[
 [Y^d](z+Y)^a=\binom ad z^{a-d}\quad(0\le d\le a).
\]

取 \(N\) 份，固定总次数 \(A=\sum a_i\)、\(D=\sum d_i\)，保留各份如何分配这些次数的全部下标。这样得到一个有限张量 \(U_{N,A,D}\)，称为一个次数块。无额外标记变量时，[定义 7.1 与重复论证](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3654-L3726)把压力写成

\[
 R_H=\sup_{N,A,D}
 \frac{H(U_{N,A,D})+bA-b'D}{N}.
\]

这里要求 \(b<b'\)。取 \(N=2\)、\(A=D=L\)，每份都只能有 \(a_i=d_i\)，次数下标构成一个 \(L+1\) 阶单位矩阵。这个块的得分是 \(\big(w\log(L+1)+(b-b')L\big)/2\)。若 \(b\ge b'\)，仅这组块就使上确界无穷大。

对固定次数块，同时把 \(b,b'\) 加上 \(u\)，得分提高 \(u(A-D)/N\)。每个块给出一条直线，上包络是凸函数。在压力取有限值的开区间内，若包络可微，从左右两侧比较就能读出接近最优的块使用的平均次数。若 \(z=0\)，非零块只有 \(A=D\)，这部分基准压力不受平移影响。

例如只有两个候选块，它们平移后的得分分别是 \(2\) 与 \(1+3u\)。在 \(u<1/3\) 时，最优块平均用了零次幂。在 \(u>1/3\) 时，平均用了三次。交点处两个块都最优，左右导数不同。这个小模型解释了为何后文要微调截距，选在可微点比较。

### 为什么要把次数按方向分开

一个素数可能只在某些方向提供约束。[第 7 节的掩码](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4313-L4392)用分解 \(z=(z+Y)-Y\) 单独安排两部分可读的范围。若它们在水平坐标 \(s\) 上分别达到 \(f(s),g(s)\)，合起来保证的范围是 \(W(s)=\min(f(s),g(s))\)。这里的 \(W\) 是分段线性函数，和[张量章](#/openai/tensors)的平均宽度分开使用。取一增一减的两条直线，图形就有一个尖峰，正值部分选中一段频率。

为什么余数所占的预算含有 \(\log q\)？[第 8 节的径向积分](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4594-L4679)使用 \(P=r\theta\)，测度为 \(d\mu(\theta)\,dr/r^2\)，其中 \(\mu\) 是半弧长。位置给出的增量沿射线按 \(r\) 放大，径向部分剩下 \(dr/r\)。当单位向量 \(\theta\) 的水平分量 \(\theta_1>0\) 时，令 \(s=r\theta_1\)。[频带条件](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2758-L2768)允许 \(S_i\) 由多个不连通的区间组成。沿这条射线有

\[
 \int_{r\theta_1\in S_i}\frac{dr}{r}
 =\int_{S_i}\frac{ds}{s}=\log q.
\]

例如 \(S_i=[1,q]\) 时，径向范围是 \([r_0,qr_0]\)，其中 \(r_0=1/\theta_1\)。若 \(\theta_1\le0\)，因 \(V_i\) 在正横轴且 \(K_i\) 包含原点，\((V_i\cdot\theta-h_{K_i}(\theta))_+=0\)，这些方向不贡献增量。

[第 12 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6263-L6306)用窄峰覆盖低位信号所需的频带，总增量不超过 \(\mathcal B_{\rm low}+o(n)\)。

在实际证明里，若原有读数达到 \(g_0\)，新增掩码达到 \(f_0\)，且 \(f_0(0)<g_0(0)\)，[定理 7.12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L4372-L4382)在其读数假设下给出

\[
 0\le R_{\rm new}-R_{\rm old}-R_{\rm dummy}
 \le \int (f_0-g_0)_+\,d\nu.
\]

若新范围完全被旧范围覆盖，扣掉零输入的基准后就没有增量。这个结论会让我们只为新取得的部分计入成本。

## 一份弗罗贝尼乌斯同余值多少

令 \(R_v\) 为 \(v\) 处的赋值环。在未分歧且算术弗罗贝尼乌斯为 \(h^{-1}\) 的位上，对整的 \(x\) 有 \(h(x)^p\equiv x\pmod{pR_v}\)。[第 9 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5005-L5016)要求扩域以后仍须被 \(p\) 整除，单在剩余域中为零可能不够。原文用 tag 表示一单位可证明的重数。若 \(x\) 在函数 \(M(P)\) 描述的范围可读，[规则 9.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5030-L5060)便给 \(h(x)\) 一份重数，其范围由 \(M(pP)/p\) 描述。

这个单位对应的系数是 \(d_p=(p-1)/p^2\)。要看它的来历，取 \(\pi^{p-1}=-p\)，归一化 \(v_p(p)=1\)。在[第 9 节的幂级数变换](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5266-L5306)中，用 Artin–Hasse 指数拆开 \(\exp(\pi(Z-Z^p))\)。余下的第 \(j\ge2\) 个修正因子为 \(\exp(-(\pi Z)^{p^j}/p^j)\)，其 \(Z^{up^j}\) 项的赋值至少为

\[
 u\left(\frac{p^j-1}{p-1}-j\right)
 \ge up^j d_p.
\]

第一步用 \(v_p(u!)\le u/(p-1)\)。在 \(j=2\) 时，括号恰为 \(p-1\)，除以 \(p^2\) 就看到所需的斜率。结合其余因子的界，[定理 9.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5071-L5114)在证书比待测范围严格宽、\(m<p\) 等条件下，允许每份重数将每次幂的得分调低 \(\lambda d_p\log p\)，压力比较有随尺度趋零的误差。它对每个相容局部泛函都成立。

### 多份重数如何相加

乘积的方向 \(P\) 可以由多种 \(P_1+P_2\) 产生，必须对允许的分解逐一取下界。在 \(P_1=P_2=0\) 时只保证取两者的最大值。举例说，三个因子的可能水平坐标都不超过 \(2/5\)，在 \([1/5,2/5]\) 上各有一份重数。总坐标为 1 时，任意一项至少为 \(1-2(2/5)=1/5\)，所以三份都用得上。一般规则见[定义 5.1 与例 5.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2820-L2902)。

[定义 5.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2903-L2932)要求在所有符合初始条件的虚拟谱代数里，横坐标为 1 时每个 \(h(y)\) 都通过第 \(m\) 级检验。怎样把一个全称命题变成实际可用的有限步骤？[定理 10.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5501-L5566)用反证法。若没有代价任意小且覆盖整个紧目标集的有限证书程序，把各程序失败的点取极限，可构造违反全称命题的代数。经[引理 12.2 的缩放](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6348-L6381)，同一份证书的范围在相应目标带上严格高于 \(3s/4\)。

## 定理 11.2 如何把微小偏多放大

现在固定全部有限数据。取尺度 \(t\)，将截距按 \(1/t\) 缩放，实际使用的 \(z\) 次数除以 \(tN\) 记为 \(k\)。先扣除各自输入为零的基准压力，再沿同一超滤子取 \(t\to\infty\) 的极限，最后对新增各段的截距求导。横线表示这种极限。不能假定导数与极限可交换。

记新增压力为 \(B\)，对第 \(i\) 段截距的偏导为 \(b_i\)。[可微点处的双向比较](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L5960-L6017)给 \(b_i\ge0\)，同一信号的一组测量中 \(\sum_i b_i=\bar k\)。令 \(n_i(v)\) 为该段在 \(v\mid p\) 可用的重数，\(n_v\) 为归一化局部次数，定义

\[
 \gamma_i=\sum_v n_v n_i(v)d_p\log p.
\]

[激活不等式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6020-L6068)把各地的限制作用在同一个接近最优的次数块上，给出

\[
 \sum_i b_i\gamma_i\le
 \sum_{\text{全部测量}}
 \left(\bar k h_z+\bar k\log\frac{e\overline{D_f}}{\bar k}\right).
\]

\(h_z\) 界定所有嵌入下的对数大小，\(D_f\) 是第一部分的总幂次除以 \(tN\)。对数项来自二项式系数，\(\bar k=0\) 时取零。若只有一次新增测量，且无旧测量，所有有效段都满足 \(\gamma_i\ge h_z+r\)，则

\[
 \bar k\le e\,\overline{D_f}\,e^{-r}.
\]

小小的正余量转化成指数衰减。有旧测量时，[推论 11.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6161-L6226)还要计入它们在右端的总成本 \(U\)。关键是对任意 \(R\) 和 \(D>0\) 有

\[
 k\log(eD/k)\le Rk+De^{-R}.
\]

把 \(Rk\) 移到左边，求导可知最大值在 \(k=De^{-R}\) 处达到。取 \(R=r/2\)，就用一半余量抵消了线性项，余项随 \(r\) 指数衰减。对同尺度 \(S\) 的 \(n\) 个新测量，峰高为 \(O(S)\)、\(\overline{D_f}\le2/S\) 时，有 \(B\ll (SU+ne^{-r/2})/r\)。

在[第一批高位测量](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6437-L6474)中，素数和乘上重数 \(m\) 后至少为 \(m(\log q)/d+m^\xi\)。输出高度至多为 \(m(\log q)/d+o(\log m)\)，故可取 \(r=m^\xi/2\)。低位的方向预算控制 \(SU\)，得到 \(B=o(n)\)。[后两轮](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6479-L6558)以已有读数和完全分裂素数产生新的余量，逐步覆盖另一大素数 \(\ell\) 的乘法尺度。

## 最后怎样取回精确值

直接对输出模 \(q\) 会合并精确值。[第 12 节的插值](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6559-L6676)先在特征零中同时处理 \(b=m^3\) 份拷贝。记 \(w=h(y)\)，共有 \(M\le e^{O(m)}\) 种值，给每份加入独立变量 \(z_j\)，共用一个插值下标 \(c\)。当 \(0\le e_j<M\) 时，

\[
 [c^{\sum_j e_j}]\prod_{j=1}^b(z_j+cw_j)^{e_j}
 =\prod_{j=1}^b w_j^{e_j}.
\]

用 \(bM+1\) 个不同的 \(c\) 取出最高次系数，再用一次范德蒙德变换恢复精确值标签。独立变量从整基坐标的有限盒中选取，大素数 \(\ell\) 能区分盒中所有值。插值后这套辅助系统可以同时收回，抵消其压力。共用下标只增加一次 \(O(m)\)，平均到每份为 \(O(m^{-2})\)。

[此时再约化系数](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L6677-L6693)，补上低位余数标签并去掉辅助测量，就得到开头的不等式。下一步的[数字构造](#/openai/digits)要在同一对 \(H,J\) 下给出往相反方向增长的下界。
