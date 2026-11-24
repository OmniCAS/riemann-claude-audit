## 定义

设 \(K\) 是数域，\(\mathcal O_K\) 是它的整数环（[[ring-of-integers]]）。\(\operatorname{Spec}\mathcal O_K\) 上的 **Hermite 向量丛**（Hermitian vector bundle）是一对
\[
\overline E=\bigl(E,(\|\cdot\|_\sigma)_{\sigma\colon K\to\mathbb C}\bigr),
\]
其中 \(E\) 是秩为 \(r\) 的有限生成投射 \(\mathcal O_K\) 模，对每个嵌入 \(\sigma\)，\(\|\cdot\|_\sigma\) 是复向量空间 \(E_\sigma=E\otimes_{\mathcal O_K,\sigma}\mathbb C\) 上的 Hermite 范数，并且这族范数在复共轭下不变：共轭线性同构 \(E_\sigma\to E_{\bar\sigma}\)，\(x\otimes a\mapsto x\otimes\bar a\)，是等距。秩为 \(1\) 的称为 Hermite 线丛。

态射是 \(\mathcal O_K\) 线性映射。常用的构造如下。子模 \(F\subset E\) 若 \(E/F\) 无挠则称饱和，配以限制范数得到子丛，\(E/F\) 配以商范数得到商丛；还有直和、对偶 \(E^\vee=\operatorname{Hom}_{\mathcal O_K}(E,\mathcal O_K)\)（配对偶范数）、张量积、外幂与行列式 \(\det\overline E=\Lambda^r\overline E\)，以及对扩域 \(L/K\) 的基变换。**限制标量** \(\pi_*\overline E\) 是把 \(E\) 看成 \(\mathbb Z\) 模，配以内积 \(\langle x,y\rangle=\sum_\sigma\operatorname{Re}h_\sigma(x,y)\)（\(h_\sigma\) 是 \(\|\cdot\|_\sigma\) 的 Hermite 型），它是秩为 \(rn_K\) 的 Euclid 格。

例子。\(K=\mathbb Q\) 时只有一个嵌入，在复共轭下不变的 Hermite 范数就是 \(E_{\mathbb R}\) 上 Euclid 范数的复化，所以 \(\mathbb Z\) 上的 Hermite 向量丛就是 Euclid 格（[[euclidean-lattice]]）。平凡线丛 \(\overline{\mathcal O}_K\) 取 \(\|x\|_\sigma=|\sigma(x)|\)；分式理想 \(\mathfrak a\) 配以同样的范数也是 Hermite 线丛。全正定的 Hermite 格是 CM 域的整数环上的 Hermite 向量丛（[[hermitian-lattices]]）。

命题（Poisson 公式）。对 Euclid 格 \(\overline E\)，令 \(h^0_\theta(\overline E)=\log\sum_{v\in E}e^{-\pi\|v\|^2}\)。则
\[
h^0_\theta(\overline E)-h^0_\theta(\overline{E^\vee})=\widehat{\deg}\,\overline E ,
\]
其中 \(\widehat{\deg}\,\overline E=-\log\operatorname{covol}(\overline E)\)（[[covolume-gram-determinant]]），\(E^\vee\) 是对偶格（[[dual-lattice]]）。

## 证明

\(f(x)=e^{-\pi\|x\|^2}\) 在 \(E_{\mathbb R}\) 上的 Fourier 变换是它自己。Poisson 求和公式给出 \(\sum_{v\in E}f(v)=\operatorname{covol}(\overline E)^{-1}\sum_{w\in E^\vee}\hat f(w)=\operatorname{covol}(\overline E)^{-1}\sum_{w\in E^\vee}f(w)\)。取对数即得。∎

## 直观理解

Hermite 向量丛是曲线上向量丛的算术类比。设 \(X\) 是域 \(k\) 上亏格为 \(g\) 的光滑射影曲线，\(\mathcal E\) 是秩为 \(r\) 的向量丛（局部自由层）。它的次数是 \(\deg\mathcal E=\deg\det\mathcal E\)，斜率是 \(\mu(\mathcal E)=\deg\mathcal E/r\)；\(\mathcal E\) 称为半稳定的，如果每个子丛的斜率都不超过 \(\mu(\mathcal E)\)。每个向量丛有唯一的滤链，逐次商半稳定且斜率严格递减；它是[[harder-narasimhan-filtration]]的原型。Riemann–Roch 定理与 Serre 对偶给出 \(h^0(\mathcal E)-h^0(\mathcal E^\vee\otimes\omega_X)=\deg\mathcal E+r(1-g)\)（[[riemann-roch-curves]]）。

\(\operatorname{Spec}\mathcal O_K\) 像一条仿射曲线，无穷位是“缺掉的点”，在那里给出度量相当于把曲线紧化。对应关系是：有理函数域 \(k(X)\) 对应 \(K\)；向量丛对应 Hermite 向量丛；\(\deg\) 对应 Arakelov 次数 \(\widehat{\deg}\)（[[arakelov-degree]]）；整体截面的维数 \(h^0\) 对应短向量的多少，例如上面的 \(h^0_\theta\)；Riemann–Roch 对应上面的 Poisson 公式，也对应 Minkowski 定理（[[minkowski-convex-body]]）。差别也值得记住：射影直线上每个向量丛都是线丛 \(\mathcal O(a_i)\) 的直和，半稳定的丛就是 \(\mathcal O(a)^r\)；而六角格 \(A_2\) 是半稳定的，却不是两个斜率相同的秩 \(1\) 格的正交和（它有 \(6\) 个最短向量，正方格只有 \(4\) 个）。

## 例子

\(t\mathbb Z\subset\mathbb R\)（生成元长 \(t\)），对偶是 \(t^{-1}\mathbb Z\)，次数 \(-\log t\)。取 \(t=\tfrac12\)：\(h^0_\theta(\tfrac12\mathbb Z)=\log\sum_ne^{-\pi n^2/4}\approx0.693154\)，\(h^0_\theta(2\mathbb Z)\approx0.000007\)，差为 \(0.693147\approx\log2\)。次数大时对偶格没有短向量，\(h^0_\theta\) 几乎就是次数，正如曲线上次数大于 \(2g-2\) 时 \(h^1=0\)。

六角格 \(A_2\)：\(h^0_\theta(A_2)\approx0.230944\)，\(h^0_\theta(A_2^\vee)\approx0.087103\)，差 \(0.143841\)，正是 \(\widehat{\deg}\,A_2=\log\tfrac2{\sqrt3}\)。

\(\mathbb Q(i)\) 上的平凡线丛：\(\pi_*\overline{\mathcal O}_K\) 是 \(\mathbb Z[i]\) 配以 \(\|x\|^2=2|x|^2\)，即正方格放大 \(\sqrt2\) 倍，协体积为 \(2=\sqrt{|d_K|}\)（[[discriminant-different]]）。

## 在本问题中的作用

记账所比较的格 \(N_u\)、\(R\) 与 \(R^\vee\) 都是全复 Galois 数域 \(K\) 的整数环上的 Hermite 向量丛：它们是自守形式空间中的 \(\mathcal O_K\) 格，各复位上的度量来自 Petersson 内积（[[seven-inequalities]]、[[seven-inequalities]]、[[petersson-inner-product]]）。路线用一个复位一个框架矩阵来记录度量，并通过只在每个复位取一次的实现把它们变成 Euclid 格；这个实现是 \(\pi_*\overline E\) 缩小 \(\sqrt2\) 倍（[[hermitian-frames-realisation]]）。上面的类比也是整条路线的类比：Stepanov 方法中的辅助函数空间对应格 \(N_u\)，Riemann–Roch 提供的大量截面对应格中的大量短向量（[[stepanov-method]]、[[function-field-analogy]]）。

## 出处

- Bost 1996；Gaudron 2008（Hermite 向量丛及其运算）；Bost 2020（theta 不变量 \(h^0_\theta\) 与 Poisson 公式）；van der Geer–Schoof 2000（Arakelov 除子的有效性与 \(h^0\)）。
- Harder–Narasimhan 1975；Grothendieck 1957（射影直线上的向量丛）。
- paper-adriazola-route §3.2（与 Stepanov 方法的对照）、§4.3（记账的 Hermite 格）。
- alpoge-lean-archive：`src/Formalism/HermitianLattices/StatementMaj.lean`（`majAt`、`realize`）。
