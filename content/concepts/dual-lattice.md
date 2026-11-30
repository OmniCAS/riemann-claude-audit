## 定义

设 \(\overline E\) 是秩为 \(n\) 的 Euclid 格（[[euclidean-lattice]]）。它的**对偶格**（dual lattice）是
\[
E^\vee=\{y\in E_{\mathbb R}:\ \langle y,x\rangle\in\mathbb Z\ \text{对一切}\ x\in E\},
\]
配以 \(E_{\mathbb R}\) 的范数；等价地，\(E^\vee=\operatorname{Hom}(E,\mathbb Z)\) 配以对偶范数。若 \(e_1,\dots,e_n\) 是 \(E\) 的基，对偶基 \(e_i^*\)（\(\langle e_i^*,e_j\rangle=\delta_{ij}\)）是 \(E^\vee\) 的基，Gram 矩阵为 \(G^{-1}\)。\(E\) 称为**整格**，如果 \(\langle E,E\rangle\subset\mathbb Z\)，即 \(E\subset E^\vee\)；称为**幺模格**（unimodular）或自对偶格，如果 \(E=E^\vee\)。

命题。(a) \((E^\vee)^\vee=E\)，\(\operatorname{covol}(\overline{E^\vee})=\operatorname{covol}(\overline E)^{-1}\)，即 \(\widehat{\deg}\,\overline{E^\vee}=-\widehat{\deg}\,\overline E\)。

(b) 若 \(F\subset E\) 饱和，则 \(F^\perp=E^\vee\cap F_{\mathbb R}^\perp\) 是 \(E^\vee\) 的饱和子格，并且有等距同构
\[
\overline{F^\perp}\cong\bigl(\overline{E/F}\bigr)^\vee,\qquad\overline{E^\vee/F^\perp}\cong\overline F^{\,\vee}.
\]

(c) \(\widehat\mu_{\max}(\overline{E^\vee})=-\widehat\mu_{\min}(\overline E)\)，\(\widehat\mu_{\min}(\overline{E^\vee})=-\widehat\mu_{\max}(\overline E)\)（[[bost-slope-inequality]]）。

(d)（转移定理）对 \(1\le i\le n\)，
\[
1\;\le\;\lambda_i(\overline E)\,\lambda_{n+1-i}(\overline{E^\vee})\;\le\;n,
\]
其中 \(\lambda_i\) 是逐次极小（[[successive-minima]]）。

## 证明

(a)：对偶基的 Gram 矩阵是 \(G^{-1}\)，行列式是 \(\det G\) 的倒数；\(E^\vee\) 的对偶基就是 \(e_i\)。

(b)：\(F\) 是 \(E\) 的直和项，所以限制映射 \(E^\vee\to F^\vee\)，\(y\mapsto\langle y,\cdot\rangle|_F\)，是满射，核是 \(F^\perp\)；于是 \(E^\vee/F^\perp\) 无挠，\(F^\perp\) 饱和。对 \(y\in F_{\mathbb R}^\perp\) 与 \(x\in E\)，\(\langle y,x\rangle=\langle y,\pi(x)\rangle\)，其中 \(\pi\) 是到 \(F_{\mathbb R}^\perp\) 的投影，而 \(\pi(E)\) 正是商格 \(\overline{E/F}\)（[[covolume-gram-determinant]]）；所以 \(F^\perp\) 就是 \(\pi(E)\) 在 \(F_{\mathbb R}^\perp\) 中的对偶。商 \(E^\vee/F^\perp\) 由 \(E^\vee\) 到 \(F_{\mathbb R}\) 的正交投影 \(p\) 实现；\(\langle p(y),f\rangle=\langle y,f\rangle\)，所以 \(p(E^\vee)\) 落在 \(F^\vee\) 中，由满射性等于 \(F^\vee\)。

(c)：由 (b)，\(F\mapsto F^\perp\) 是两边饱和子格之间的一一对应，\(\widehat\mu(\overline{F^\perp})=-\widehat\mu(\overline{E/F})\)。最大斜率总在饱和子格上取到，对 \(F\) 取上确界即得第一式；第二式由第一式与 (a) 得到。

(d) 的下界：设 \(v_1,\dots,v_i\) 实现 \(\overline E\) 的前 \(i\) 个逐次极小，\(w_1,\dots,w_{n+1-i}\) 实现 \(\overline{E^\vee}\) 的前 \(n+1-i\) 个。两组张成的空间维数之和是 \(n+1>n\)，所以 \(w\) 不能都与 \(v\) 张成的空间正交：有某个 \(\langle v_j,w_k\rangle\neq0\)。它是整数，所以 \(1\le|\langle v_j,w_k\rangle|\le\|v_j\|\|w_k\|\le\lambda_i(\overline E)\lambda_{n+1-i}(\overline{E^\vee})\)。上界要用 Gauss 测度与 Poisson 求和，证明见出处所列的文献；由 Minkowski 第二定理可以得到较弱的上界 \(n!\)。∎

## 例子

六角格 \(A_2=\mathbb Z[\omega]\subset\mathbb C\)，内积 \(\langle z,w\rangle=\operatorname{Re}(z\bar w)\)。在基 \(1,\omega\) 下 \(G=\begin{pmatrix}1&-1/2\\-1/2&1\end{pmatrix}\)，\(G^{-1}=\tfrac43\begin{pmatrix}1&1/2\\1/2&1\end{pmatrix}\)：对偶格仍是六角格，最短向量长 \(\tfrac2{\sqrt3}\approx1.1547\)；实际上 \(A_2^\vee=\tfrac{2}{\sqrt{-3}}\mathbb Z[\omega]\)，是 \(A_2\) 旋转 \(90^\circ\) 再放大 \(\tfrac2{\sqrt3}\) 倍。\(\operatorname{covol}(A_2^\vee)=\tfrac43\cdot\tfrac{\sqrt3}2=\tfrac2{\sqrt3}\)，正是 \(\operatorname{covol}(A_2)=\tfrac{\sqrt3}2\) 的倒数。转移定理：\(\lambda_1(A_2)\lambda_2(A_2^\vee)=\tfrac2{\sqrt3}\)，在 \([1,2]\) 中。

\(E=\mathbb Ze_1\oplus\mathbb Z\,2e_2\subset\mathbb R^2\)（\(e_i\) 为标准基）。\(E^\vee=\mathbb Ze_1\oplus\mathbb Z\,\tfrac12e_2\)。\(E\) 的最大斜率 \(0\) 由 \(\mathbb Ze_1\) 取到，最小斜率是商 \(E/\mathbb Ze_1\) 的斜率 \(-\log2\)；\(E^\vee\) 的最大斜率 \(\log2\) 由 \(\mathbb Z\tfrac12e_2\) 取到，最小斜率是 \(0\)。这与 (c) 一致。

幺模格的例子：\(\mathbb Z^n\)；秩为 \(8\) 的 \(E_8\) 格，它的元素是坐标全为整数或全为半奇数、坐标和为偶数的向量，有 \(240\) 个长度为 \(\sqrt2\) 的最短向量。

## 在本问题中的作用

在记账中，周期配对 \(B_u\) 的目标是形式格 \(R\) 的对偶 \(R^\vee\)：配对在 \(N_u\times R\) 上取整值，当且仅当 \(\varphi\mapsto B_u(\varphi,\cdot)\) 把 \(N_u\) 映进 \(R^\vee\)。不等式 (A3) 是这些映射的平均斜率不等式，(A4) 给出 \(R^\vee\) 的斜率的上界；框架定理中出现的是 \(R^\vee\) 的最小斜率（[[seven-inequalities]]、[[frame-theorem]]、[[seven-inequalities]]）。对整数环上的格，对偶取 \(\operatorname{Hom}(E,\mathcal O_K)\) 配以对偶度量，命题 (a)–(c) 照样成立（[[hermitian-vector-bundles]]）。转移定理在路线中用来在自对偶 Hermite 格中找 \(n\) 个线性无关的短向量（不一定构成格的基），进而界住亏格的质量（[[successive-minima]]、[[hermitian-lattices]]）。

## 出处

- Cassels 1959；Conway–Sloane 1999（对偶格、幺模格、\(E_8\)）；Banaszczyk 1993（常数为 \(n\) 的转移定理）；Bost 2020（对偶与斜率）。
- paper-adriazola-route §4.3（\(B_u\) 把 \(N_u\) 映进 \(R^\vee\)）。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/Statement.lean`（`dualZ`、`Duality`、`Example`）；`src/Formalism/PeriodIntegrals/Transference.lean`（`TransferenceMinima`）。
