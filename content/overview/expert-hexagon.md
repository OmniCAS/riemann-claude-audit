Hexagon 预印本 2611.00789 写出了公告脚注 3 为 Weil 定理与 Deligne 定理勾勒的只用符号的证明，它是同一个想法的有限域形式。本页逐步检查它，回答一个问题：从中间维上同调与弱 Lefschetz 得到确定符号的那一步是否用到了权；若用到，论证就是循环的。这一页检查的不是这条路线的代码，所以不用状态记号。

## 检查了什么

预印本与它所在的网站都把正文标为主要由 AI 生成、没有任何部分经人检查。本书读了第 1 版的 LaTeX 源文件，检查了每一步。这次检查本身也由 AI 模型完成，同样没有经人核对。Katz 的文章没有重读。

断言。设 \(X/\mathbb F_q\) 是分离的有限型概形，\(\mathcal F\) 是可构造的 \(\overline{\mathbb Q}_\ell\) 层，在每个闭点 \(x\) 处它的 Frobenius 特征值的绝对值不超过 \(|\kappa(x)|^{w/2}\)（对一个固定的 \(\iota\colon\overline{\mathbb Q}_\ell\to\mathbb C\)）。

- (a) \(F\) 在 \(H^i_c(X,\mathcal F)\) 上的每个特征值的绝对值不超过 \(q^{(w+i)/2}\)。
- (b) 若 \(X\) 光滑且真，\(\mathcal F\) 光滑且纯，权为 \(w\)，则在 \(H^i\) 上等号成立。

声称用到的输入是迹公式、Künneth 公式、Poincaré 对偶、Artin 消没、切除正合列，以及取自 Katz 1993 附录中 Deligne 证明的、对一般超平面截面的弱 Lefschetz 定理。

问题。从中间维上同调与弱 Lefschetz 得到确定符号的那一步是否用到权？同一个脚注的初等版本需要一个符号陈述 \((S_k)\)：一个二次锥的紧支上同调集中在一个次数上。这个陈述对某些系数不成立，它已知的证明都用到纯性（[这一机制给出什么](#/expert-gives)）。

## 逐步检查

1. 真实模的幂和（引理 2）。设 \(\varepsilon_kR_{k,n}=\operatorname{Tr}(F^{e_kn}\mid V^{\otimes k})+\operatorname{Tr}(\Phi_k^n\mid K_k)\)，\(|R_{k,n}|\le C_kq^{e_kn(ka+c_k)}\)，\(c_k/k\to0\)。则 \(F\) 在 \(V\) 上的每个特征值的绝对值不超过 \(q^a\)。生成函数 \(\sum_n\varepsilon_kR_{k,n}z^n\) 在 \(|z|<q^{-e_k(ka+c_k)}\) 上收敛，并等于 \(\sum_jm_j\mu_jz/(1-\mu_jz)\)，\(\mu_j\) 互不相同，重数 \(m_j\ge1\)。极点互不相同的部分分式不能相消，所以圆盘中没有 \(1/\mu_j\)，而 \(\alpha^{ke_k}\) 是某个 \(\mu_j\)。正确。“符号”恰好在这里：右边必须是一个真实空间（直和）上的迹，而不是虚拟空间上的迹。若允许迹的差，特征值就可能相消，什么也推不出。
2. 特征和（引理 3）。对 \(A=E^d\) 上的非退化双线性型 \(b_i\)、\(|t_i|\le T\) 与 \(h\neq0\)，路径和至多是 \(T^kQ^{d(k+1)/2}\)。矩阵 \(K_i=\bigl(\psi(hb_i(x,y))\bigr)\) 满足 \(K_iK_i^*=Q^d\)，路径和是 \(\psi(hc)\,t_1^{\mathsf T}K_1D_2K_2\cdots D_{k-1}K_{k-1}t_k\)，Cauchy–Schwarz 不等式给出这个界。正确。
3. 余项恒等式（命题 4）。设 \(U\) 光滑仿射，纯维数 \(d\)，\(X=U^k\)，\(D=kd\)，\(Y\subset X\) 光滑，纯维数 \(D-1\)。设限制映射 \(H^a(X,\mathcal F_k^\vee)\to H^a(Y,\mathcal F_k^\vee)\) 在 \(a<D-1\) 时是双射，在 \(a=D-1\) 时是单射。则
\[
(-1)^{D-1}\bigl(r^nN_n-M_n^k\bigr)=\operatorname{Tr}\bigl(F^n\mid H^d_c(U,\mathcal F)^{\otimes k}\bigr)+\operatorname{Tr}(F^n\mid K),
\]
\(K\) 是 Gysin 映射 \(H^{D-1}_c(Y,\mathcal F_k)(-1)\to H^{D+1}_c(X,\mathcal F_k)\) 的核。检查了以下几点：Poincaré 对偶把限制假设转置为“Gysin 映射在 \(j>D-1\) 时是双射，在 \(j=D-1\) 时是满射”；Artin 消没与对偶给出 \(j<D\) 时 \(H^j_c(X)=0\)，\(j<D-1\) 时 \(H^j_c(Y)=0\)（\(Y\) 是仿射的）；在迹公式的交错和中，\(Y\) 在次数 \(D-1+a\) 的项带符号 \((-1)^a\)，\(X\) 在次数 \(D+b\) 的项带符号 \((-1)^b\)，被 Gysin 同构配对的项互相抵消；剩下的是 \(\operatorname{Tr}(H^{D-1}_c(Y)(-1))-\operatorname{Tr}(H^{D+1}_c(X))+\operatorname{Tr}(H^D_c(X))\)，因为 Gysin 映射是满的，前两项给出 \(\operatorname{Tr}(K)\)；Künneth 公式与 \(d\) 以下的消没给出 \(H^D_c(X)=H^d_c(U)^{\otimes k}\)。例子：\(U=\mathbb A^1\)，\(k=2\)，\(Y\) 是二次曲线 \((x+b)(y+a)=ab-c\)，得到 \(R_n=-r^n\)，\(K=H^1_c(\mathbb G_m)(-1)\) 是一维的，特征值为 \(r\)，与断言一致。正确。关于 \(U\) 或 \(Y\) 的高次上同调没有任何假设，关于 \(K\) 的大小也没有：它的特征值是由论证界住的，不是论证所用的。
4. 弱 Lefschetz（定理 7，Deligne）。设 \(\varphi\colon Z\to\mathbf P^N\) 拟有限，\(\mathcal K\) 是反常层。则对一个稠密开集中的超平面，限制 \(H^a(Z,\mathcal K)\to H^a(\varphi^{-1}H,\mathcal K)\) 在 \(a<-1\) 时是双射，在 \(a=-1\) 时是单射。这是引用的，没有证明。预印本对证明的概述是：命题等价于 \(a<0\) 时 \(H^a(Z,\alpha_!\alpha^*\mathcal K)=0\)，\(\alpha\) 是 \(Z\smallsetminus\varphi^{-1}H\) 的包含映射；在超平面空间上作一般基变换，问题化为仿射的 \(\mathbf P^N\smallsetminus H\) 的紧支上同调，那里可以用对偶与 Artin 消没。这一概述不用权。一般基变换与 Artin 消没在 SGA 4 与 SGA 4½ 中，它们早于 Deligne 1974。按引用接受，本书没有重读。结论只依赖于这一个输入。
5. 有弱 Lefschetz 性质的超曲面（引理 8）。设 \(\Gamma\colon V\to\mathbb A^M\) 是光滑仿射 \(V\) 的闭浸入。对一般的超平面，以及在最后一个坐标系数为 \(1\) 的超平面中一般的那些，\(V\cap H\) 光滑，纯维数为 \(D-1\) 或为空，并有限制性质。限制性质来自第 4 步，因为闭浸入是拟有限的。光滑性来自维数计数：（点，切超平面）对的维数不超过 \(M-1\)；因为 \(\Gamma\) 是浸入，这在任何特征下都成立。全部好超平面构成的稠密开集与最后一个系数非零的稠密开集相交，再伸缩使这个系数为 \(1\)。正确。
6. 最低次数（定理 9）。设 \(U\) 光滑仿射，维数 \(d\)，\(|\operatorname{Tr}(F_{u,n})|\le Cq^{nw/2}\)。则 \(H^d_c(U,\mathcal F)\) 上的特征值不超过 \(q^{(w+d)/2}\)。检查了以下几点：取有限映射 \(\pi\colon U\to\mathbb A^d\)（纤维至多 \(B\) 个点）与闭浸入 \(z\colon U\to\mathbb A^s\)，超曲面是 \(\sum_ib\bigl(\pi(u_i),\pi(u_{i+1})\bigr)+\sum_{i,j}a_{ij}z_j(u_i)+c=0\)；映射 \(\Gamma=\bigl(z(u_1),\dots,z(u_k),\sum_ib(\pi u_i,\pi u_{i+1})\bigr)\) 是闭浸入，所以第 5 步在某个有限域 \(\mathbb F_r\) 上给出光滑且有限制性质的 \(Y\)；用加法特征计数，\(h=0\) 的项恰好是 \(M_n^k\)；对 \(h\neq0\)，线性项 \(a_{ij}z_j(u_i)\) 一次只依赖一个 \(u_i\)，被吸收进权 \(t_{i,h}(x)\)，\(|t_{i,h}|\le BCQ^{w/2}\)，第 2 步用于双线性的耦合；由此 \(|R_n|\le(BC)^kQ^{k(w+d)/2+d/2+1}\)，第 3 步与第 1 步给出结论，\(c_k=d/2+1\) 与 \(k\) 无关。正确。预印本正是在这里绕开了 \((S_k)\)：它不需要 \(Y\) 的上同调集中在一个次数上，只需要对形状合适的一般超平面的弱 Lefschetz，而一般位置的扰动在特征和中不花任何代价。
7. 定理的证明（预印本第 8 节）。光滑仿射的 \(X\) 与光滑层 \(\mathcal F\)，对 \(d\) 归纳：低于 \(d\) 的次数为零；次数 \(d\) 是第 6 步，\(C\) 取 \(\mathcal F\) 的秩。高于 \(d\) 的次数：一般的超平面截面 \(Y\) 给出 Gysin 映射 \(H^{i-2}_c(Y)(-1)\to H^i_c(X)\)，在 \(i=d+1\) 时满，在更高次数上是双射，扭把界抬高 \(q\) 倍。一般的 \(X\)：取一个使 \(\mathcal F\) 光滑的稠密光滑仿射开集 \(U\)，对维数归纳，用正合列 \(H^i_c(U)\to H^i_c(X)\to H^i_c(Z)\)。(b)：对 \(\mathcal F^\vee\) 用 Poincaré 对偶，它纯且权为 \(-w\)。正确。

## 结论

在三种可能的结论（成立、有缺口、循环）中，结论是成立，条件是第 4 步所引的弱 Lefschetz 定理。符号不来自权，它是这样一个陈述：\((-1)^{D-1}R_n\) 是 Frobenius 在一个真实空间 \(H^d_c(U,\mathcal F)^{\otimes k}\oplus K\) 上的迹。这由四个不涉及权的事实推出：光滑仿射概形的紧支上同调在中间次数以下为零（Artin 消没与 Poincaré 对偶）、Künneth 公式、一般的弱 Lefschetz，以及在边界次数上留下一个核的正合性。\(K\) 的权从未被用到，它们由同一个引理界住。没有发现对纯性、权滤过、Lefschetz 束或单值的任何使用，没有循环。证明给出 Deligne 1974 定理 1.6 与 Deligne 1980 定理 3.3.1 中关于一个嵌入 \(\iota\) 的绝对值陈述。它不涉及整性、与 \(\ell\) 无关性、权滤过或硬 Lefschetz，预印本自己也这样说。

几个小问题，都不影响结论。

- 参数 \((a,c)\)、域 \(\mathbb F_r\) 与空间 \(K\) 都依赖于 \(k\)；引理 2 的陈述允许这一点。
- 常数 \(c_k=d/2+1\) 不依赖于 \(k\)，所以 \(k\to\infty\) 时损失完全消失。
- 正文说证明“唯一的估计”是 Cauchy–Schwarz。就不等式而言这是准确的，但深度在所引的弱 Lefschetz 定理与上同调的形式体系中，正文也这样说。

## 与这条路线的关系

有限域上的证明与数域上的设计形状相同，也显出唯一要紧的差别。

- 计数恒等式 \(QN=M^k+R\) 对应乘积公式的比较。
- 沿路径用 Parseval 界住 \(R\) 对应大小一侧。
- \(H^{\otimes k}\oplus K\) 不是虚拟的，对应[要证明的不等式](#/expert-criterion)中正组合的正性。
- \(k\) 重乘积对应链。

在这里，一次性代价 \(c_k=d/2+1\) 不随 \(k\) 增长，所以没有平衡，指数在极限中是精确的。在整数上，每次提升都有代价，[记账与指数二分之一](#/expert-accounting)中 \(m\approx\sqrt x\) 处的平衡就是这个极限剩下的东西。

## 书中对应的章节

- 有限域上的原型：[有限域上的 Stepanov 方法](#/book/o-stepanov)，[[stepanov-method]]、[[function-field-analogy]]；公告的路径二次型：[[path-quadric-idea]]。
- 有限域上的 Riemann 假设与平展上同调的背景：[有限域上的类比](#/book/p-function-field)，[[weil-conjectures]]、[[etale-cohomology-basics]]、[[weil-bound-character-sums]]。
- 平衡与有限域的极限：[七个不等式与指数二分之一](#/book/c-accounting)，[[three-error-shapes]]。
- 一般读者的版本：[由此往下：玩具模型、副产品与推广](#/ideas-explorations)。

## 出处

- Hexagon 预印本（paper-hexagon-deligne），第 1 版，2026-11-21，CC0 1.0；检查所读的 LaTeX 源文件为 `deligne_sign_only_v5.tex`，38 KiB，SHA-256 以 `52d5e171cf7ec01d` 开头。
- 公告（alpoge-remark）脚注 3。
- Deligne 1974（定理 1.6）；Deligne 1980（定理 3.3.1）；Katz 1993（附录中 Deligne 对一般超平面截面的弱 Lefschetz 定理）；SGA 4 与 SGA 4½（一般基变换、Artin 消没）。
- 二次锥的符号陈述 \((S_k)\) 及其反例：见[由此往下：玩具模型、副产品与推广](#/ideas-explorations)的出处。
