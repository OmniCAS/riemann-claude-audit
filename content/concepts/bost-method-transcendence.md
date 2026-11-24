## 内容

**斜率方法**（slope method）是 Bost 对超越数论中辅助函数方法的重写。经典的方法有四步。

1. 构造辅助多项式：用 Siegel 引理（抽屉原理）找一个系数为不太大的整数的非零多项式 \(P\)，使 \(P(f_1(z),\dots,f_k(z))\) 在许多点处高阶消失。
2. 外推：用 Schwarz 引理一类的解析估计，证明它在更多的点或更高的阶上的值非常小。
3. 整性：这些值是分母有界的代数数，若不为零就不能太小（乘积公式，[[divisibility-versus-size]]），所以它们为零，消失向外传播。
4. 零点估计：一个非零多项式不能在这么多点上消失到这么高的阶，得到矛盾。

Siegel 引理。设 \(A\) 是 \(M\times N\) 整数矩阵，\(N>M\)，元素的绝对值不超过 \(B\)。则有非零 \(x\in\mathbb Z^N\) 使 \(Ax=0\)，且 \(\max_i|x_i|\le(NB)^{M/(N-M)}\)。证明：\(x\) 取遍 \(\{0,\dots,H\}^N\) 时 \(Ax\) 的每个坐标落在长度至多 \(NBH\) 的区间里，当 \((H+1)^N>(NBH+1)^M\) 时有两个 \(x\) 的像相同，它们的差是所求的解，坐标的绝对值至多 \(H\)。取 \(H=\lfloor(NB)^{M/(N-M)}\rfloor\)：这时 \((H+1)^{N-M}>(NB)^M\)，所以 \((H+1)^N>(NB(H+1))^M\ge(NBH+1)^M\)。

格的语言给出更清楚的形式：核 \(\Lambda=\ker A\cap\mathbb Z^N\) 是秩 \(N-M\) 的格（\(A\) 满秩时），它的协体积不超过 \(\sqrt{\det AA^{\mathsf T}}\)（行向量张成的格的协体积，等号在这个格饱和时成立），于是由 Minkowski 定理（[[minkowski-convex-body]]），\(\Lambda\) 中有长度至多 \(\sqrt{N-M}\,(\det AA^{\mathsf T})^{1/(2(N-M))}\) 的非零向量。用斜率说：\(\widehat\mu(\Lambda)\ge-\frac{\log\det AA^{\mathsf T}}{2(N-M)}\)，斜率大就有短向量。

Bost 的改写不再挑选一个 \(P\)。取全部次数不超过 \(D\) 的多项式组成的 Hermite 向量丛 \(E_D\)，按在给定点处的消失阶得到滤链 \(E_D=E^0\supset E^1\supset\cdots\)，令 \(J_i\) 为 \(i\) 阶射流的空间，\(\varphi_i\colon E^i/E^{i+1}\to J_i\) 为取 \(i\) 阶 Taylor 系数。零点估计保证滤链最后为零；斜率不等式的滤链形式（[[bost-slope-inequality]]，定理 3）给出
\[
\widehat\deg\,\bar E_D\le\sum_i\operatorname{rk}(E^i/E^{i+1})\bigl(\widehat\mu_{\max}(\bar J_i)+h(\varphi_i)\bigr).
\]
左边由几何（算术 Hilbert–Samuel 定理或直接计算）给出下界；右边的高度在阿基米德位上由 Schwarz 引理给出上界，\(\log\|\varphi_i\|_v\) 随 \(i\) 线性下降，在有限位上由整性给出上界。两边不相容时，就得到代数性或超越性的结论。Siegel 引理被斜率不等式本身取代，第一步与第三步合成一个不等式。

用这个方法，Bost 证明了 Masser–Wüstholz 关于阿贝尔簇的周期定理与同源定理的一个形式，以及数域上代数叶层的形式叶的代数性判别法。

## 例子

\(A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\)，\(N=3\)，\(M=2\)，\(B=6\)。核由 \((1,-2,1)\) 生成，长度 \(\sqrt6\)。Siegel 引理的界是 \((NB)^{M/(N-M)}=18^2=324\)，远大于实际的 \(2\)。格的形式：\(AA^{\mathsf T}=\begin{pmatrix}14&32\\32&77\end{pmatrix}\)，\(\det=54\)，所以 \(\operatorname{covol}\Lambda\le\sqrt{54}=3\sqrt6\)；实际上行向量张成的格不饱和，\((4,5,6)-(1,2,3)=3(1,1,1)\)，而 \((1,1,1)\) 不在其中，指数是 3，所以 \(\operatorname{covol}\Lambda=\sqrt{54}/3=\sqrt6\)，正是 \((1,-2,1)\) 的长度。斜率 \(\widehat\mu(\Lambda)=-\tfrac12\log6\)：知道核的斜率，就知道辅助解有多大。

## 在本问题中的作用

这条路线的组织方式与斜率方法相同。辅助空间是链上的自守形式格 \(N_u\)；“整性”是惰性素数处的可除性，它提高 \(N_u\) 的斜率（[有限位上的可除性](#/book/part-inert)）；“Schwarz 引理”是阿基米德一侧的大小，即周期映射的高度，Taylor 系数的大小由 Gauss 积分给出（[阿基米德侧](#/book/part-archimedean)）；目标格的斜率由尖点形式格的协体积来控制（[[cusp-form-covolume-bound]]）；斜率不等式把两侧连起来（[[bost-type-slope-inequality]]、[[frame-theorem]]）。Siegel 型的论证相当于只有一阶消失的 Stepanov 方法，路线声称把一阶消失推进到沿一条长为 \(m\) 的 theta 提升链的 \(m\) 阶（[[bost-slope-idea]]、[[iterated-lifts-multiplicity-idea]]）。不同之处在于目标：超越论要的是矛盾，路线要的是一个定量的不等式，即惰性素数上的和的上界。

## 出处

- Siegel 1929；Gelfond 1934；Schneider 1934；Baker 1966（辅助函数方法）。
- Bombieri–Vaaler 1983，《On Siegel's lemma》，Invent. Math. 73（格形式的 Siegel 引理）。
- bost-1996（周期与同源定理的斜率证明）；Bost 2001（形式叶的代数性）；Chambert-Loir 2002，Séminaire Bourbaki 报告《Théorèmes d'algébricité en géométrie diophantienne》。
- paper-adriazola-route §3.2（斜率不等式与超越证明中范数随阶数缩小）。
- alpoge-remark 第 2 页（“Stepanov without multiplicity”）。
