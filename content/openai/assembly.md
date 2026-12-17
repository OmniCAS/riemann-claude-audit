## 能否让每个因子都出一份力？

[上一章](#/openai/digits)把一位数字分成两个信号。\(o\) 负责在固定素数 \(q\) 处带来新读数，\(z\) 负责在变动素数 \(p\) 处通过重数检验。要凑出 \(m\) 重，为什么不把一个因子乘 \(m\) 次？因为在乘积的谱中，一个因子可能独占全部横向分量。若每一份都要在规定的正频带上才能贡献一重，就得控制每一份的大小。

取平面向量 \(P_x,P_y\)，其横坐标 \(s_x,s_y\) 均为正，斜率分别为 \(a_x<a_y\)。若 \(P_w=P_x+P_y\)，则
\[
 \frac{s_x}{s_w}=\frac{a_y-a_w}{a_y-a_x}.
\]
例如，输入斜率分别为 \(-2,4\)，只保留输出斜率接近 \(2\) 的部分，第一项就占约三分之一。输入斜率越靠近，判断越不可靠。这解释了[第 15 节为何先分方向](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7769-L7844)。把一个代数整数在环中**精确拆成和**，给每一项指定扇区，并把副本放在合适的多面体上，使扇区外的方向在检验中被排除。[扇区拆分推论](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7666-L7681)还能控制这一步对泛函比较造成的误差。

在第 \(i\) 步，将次数 \(1\) 和 \(i-1\) 的信号相乘，[按上式筛选比例接近 \(1/i\) 的输出](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8888-L8933)。原文把 \(m\le j<N/2\) 称为低位，把 \(N/2\le j<N\) 称为高位。这是辅助数字在长为 \(N\) 的拆分中的位置，与输出里的 \(Y_0,Y_1\) 分块不同。

## 筛掉这么多项，读数还在吗？

低位允许较大的宽度误差，可以一直做到 \(i=m\)。在目标横坐标 \(1\) 附近，各层筛选把一次因子的横向贡献限制在 \(1/m\) 附近。频带端点预留的间隙保证检验有效，两项贡献的重数就能按 \(1+(i-1)=i\) 累加。

[低位电路](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8943-L8961)还要跟踪一个形式变量。设输出多项式为 \(\sum_{e=0}^m C_e\lambda^e\)，令 \(o=C_m\)。代入 \(\alpha\) 并缩放，得到
\[
 z=\beta_j o+\sum_{e<m}\beta_j\alpha^{e-m} C_e .
\]
因 \(j\ge m\)，系数都整。乘积中的低次项至少有一个因子取了低次系数。由[引理 18.1 的逐层传递](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9278-L9335)，从已知的输入余数可以在所需轮廓上免费读出这些修正项。

还有一个危险。筛选可能把真正有用的信息也删掉。为排除这种情况，[第 16 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7848-L7891)用独立标签记录一个置换 \(\pi\)，它的副本只放在水平线及其下方。向量 \(Y\) 有 \(n\) 个独立的 \(q\) 元坐标。在规定几何下，把 \(\pi Y\) 再公开到上方的 \((-1,1)\)，在 \(n\) 充分大时，增量至少为 \(n\) 的正常数倍。固定置换只会重命名坐标，得不到这个效果。

可以检查这个“至少”有多大。以定理 16.1 的几何条件为前提，截断参数取 \(T=2\)，记增加量为 \(C_n\)。镜像下界给出
\[
 \lim_{n\to\infty}\frac{C_n}{n\log q}
 \ \ge\ \frac12\left(\sqrt2-\frac3{\sqrt5}\right)>0.
\]
原文的几何解释是把 \(Y\) 和 \(\pi Y\) 分放在两个平面上，只在能取得置换的位置把两页粘合。反射后的距离约束使一份新副本仍有正贡献。这里取 \(2\) 是为了看清正性；实际估计让截断参数增大以压低误差。

[第 18 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9337-L9351)先部分读取输入，再问补全这个置换向量还要付出多少。补全的上界每降低一分，先前读取的下界就提高一分。证明的难点是[在局部商代数里恢复普通幂](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9899-L9968)。对真正取值于 \(\mathbb F_q\) 的信号，取 \(q\) 的幂次方仍得自身；带形式变量的代表元却不能这样化简，必须估计余项。[命题 18.3 的应用](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L9596-L9612)最终给出在 \(\tau F\) 读取 \(o\bmod\alpha\) 时，每路增量至少为 \(\tau\Delta\log q-O(1/R)\)。

## 高位如何从 \(q\) 个因子走到 \(m\) 重？

接近末尾时，宽度只允许在 \(j(\log q)/d\) 之外再加 \(\operatorname{polylog}R\)。[定理 17.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L8644-L8659)只把筛选乘法做到 \(q\) 次，保留上述读数和末次乘法的角度关系。这组起始数据叫作种子。接下来的构造保留 \(o\)，只改变受检的整数。

**用方向测位移。** 把末次乘法的第一项局部化后，按整基坐标写成二进制，第二项用作参照。[理想模型](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10002-L10031)中，设线性函数 \(\ell\) 在参照向量上为 \(1\)，在各步增加的向量 \(Q\) 上为零。于是累计向量 \(P\) 始终满足 \(\ell(P)=1\)。函数 \(t(P)=s(P)/\ell(P)\) 只依赖方向，却满足 \(t(P+Q)-t(P)=s(Q)\)。实际扇区有宽度，原文另证了有误差的比较。

**消去太短的乘积。** 乘以二进制位的算子 \(M\) 满足 \(M^2=M\)。取 \(P(X)=3X^2-2X^3\)，引入与 \(M\) 交换的变量 \(Z\)，可手算
\[
 P(M+Z)=M+(3I-6M)Z^2-2IZ^3 .
\]
一次项消失了。[引理 19.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10233-L10318)把这件事推到 \(k=\lceil m(\log m)^3\rceil\) 阶。通过有序分解，位移太小的项到不了目标扇区，余下每项至少有 \(k\) 次乘法落在快速位移窗口中。窗口只分 \(O(\log m)\) 档，故有一档能给每个可能的二倍尺度区间分配 \(2m\) 个位置。

这里的位移窗口约束的是**平均**位移。单靠平均值不能保证某一步通过检验。原文[引理 19.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10198-L10232)的作用是把它变成针对单个因子的约束。具体地说，若原乘法算子彼此交换，且其中某个指定算子的全部非零分块的位移都严格落在该窗口同一侧之外，它所在的窗口系数就消失。这里必须保留算子作用次序。先筛选矩阵分块再交换顺序，通常会改变结果。

**同一个修正，两种用途。** 在选中的位置把位 \(b\) 写成
\[
 b=L_a/\gamma-a/\gamma,\qquad
 L_a=\gamma b+a,\qquad \gamma=\beta_{\lfloor m^\xi\rfloor},
\]
其中 \(a\) 独立取遍模 \(\alpha\) 的有界代表元。取位移窗口 \([v,2v)\)，设检验参数 \(l\) 落在 \([d_0,2d_0]\)。预先给辅助信号指定频带 \([s_i,qs_i]\)，其中 \(s_i=d_0v/8\)。只要 \(s\in[v/4,8v]\)，就有
\[
 2s_i\le ls\le128s_i<qs_i .
\]
最后一步用到 \(q\) 充分大。这样便能为每档参数提前备好[可用的信号](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10592-L10635)。

[展开后分两类](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10656-L10683)。

1. 取 \(a/\gamma\) 的位置少于 \(m\) 个。每档至少留下 \(m\) 个 \(L_a/\gamma\)。在 \(p\ne q\) 处可以除以共轭后的 \(\gamma\)。[引理 20.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11128-L11171)用单个位置的消去规则排除频率太低或太高的项，留下的 \(m\) 项各贡献一重。
2. 有至少 \(m\) 个位置取 \(a/\gamma\)。把这一类合成修正，从 \(\beta_j o\) 中减去。每个这样的因子都让大小显著下降。[高位的 \(j\ge N/2\) 保证 \(\beta_j\) 足以清去全部分母](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10741-L10782)。在模 \(\alpha^N\) 的计算里只用整系数。由 \(L_a\bmod\alpha\) 恢复 \(a\) 后，只需一个这样的位置，就能让整个快速窗口的系数在相应的商中消失，[修正因而可免费读出](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11399-L11425)。

## 真正留下的是哪一项？

[定理 20.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L10436-L10452)补齐了高位。每位的角度预算不超过 \(nm^{1+10\xi}\)，共有不到 \(N\) 位，总和至多 \(nm^{2+12\xi}\)，低于容许的 \(nm^{2+50\xi}\)。现在把各位的独立副本组装起来。[命题 14.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7290-L7312)在最终副本放到 \(D/100\) 时给出
\[
\begin{aligned}
e(T)&\ge \frac{A\Delta\log q}{100}
          -N(I_F-\Delta)\log q-\log|\mathcal C|-E,\\
E&=\sum_{j=m}^{N-1}
 \left(b_j+\frac{\varepsilon_j}{\tau_j}+\tau_j I_F\log q\right).
\end{aligned}
\]
这里 \(\mathcal C\) 是整体进位的取值集，\(b_j,\varepsilon_j\) 分别是每路初始比较和单独读数的误差。为什么主项只有 \(A\)？两边为共享 \(N\) 位分别计入 \(NI_F\log q\) 的上界和扣除误差前 \(N\Delta\log q\) 的下界。在扇区内两者抵消。只有 \(J\) 的下界还保留了从最终副本读出 \(Y_1\) 的贡献。

- [三条线段确定的轮廓](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7148-L7173)给出 \(I_F-\Delta=O(m^{-10})\)，所以乘上 \(N\) 后仍趋于零。
- [按三段选精度](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L7447-L7508)。在 \(N/2\) 与 \(N-L_*\) 处分段，\(L_*=\lceil\exp((\log\log m)^2)\rceil\)。每段复用首位电路的设计，每一位用独立副本。得 \(E=O(Nm^{-50}+N^{-9}+L_*^{-9})=o(1)\)。
- 整体进位要除以 \(\beta_N\)，第 \(j\) 位因此得到约 \(q^{-(N-j)/d}\) 的衰减。前两段的宽度超额被吸收，末段只需控制 \(\log\log m\) 的固定次幂。格点计数给出 \(\log|\mathcal C|=o(A)\)。

[最后回到反设](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11454)。几何构造只用了频带的正则性。现在加入偏离临界线的零点所迫使的素数偏多。对同一组数据和同一对 \(H,J\)，[算术上界](#/openai/pressure)要求刚构造的这一族满足 \(e(T)\le o(1)\)。两边除以 \(A\)，下界趋于正数 \(\Delta\log q/100\)，上界趋于零。排除所有数域的反例后，取 \(K=\mathbb Q\) 就得到经典 RH。
