## 陈述

素位 \(\iota\mid\ell\)、绝对值 \(|\cdot|_\iota\)、共轭素位 \(\bar\iota\)、赋值环 \(\mathcal O_\iota\) 与一族数的高度 \(h(y)\le c\) 见 [[product-formula]] 的定义 1 与定义 2；那里的引理 3 是高度的运算，推论 6 是乘积公式的用法。内积对第二个变量线性。对内积空间中的一族向量 \(w_1,\dots,w_n\)，令 \(\operatorname{Gram}(w)=\det\bigl(\langle w_i,w_k\rangle\bigr)_{i,k}\)。

**定义 1.** 设 \(V\) 是复向量空间，\(T\) 是带一个特定元素 \(1\) 的集合，其元素称为**扭**。\(V\) 上的一个**扭转格** \(L\) 由以下数据组成：

1. 对每个 \(\xi\in T\)，一个复内积空间 \(V_\xi\) 与一个线性映射 \(\Theta_\xi\colon V\to V_\xi\)；
2. 对每个素数 \(\ell\)，\(T\) 的一个子集，其元素称为在 \(\ell\) 处**允许**的扭；
3. 对每个 \(\xi\in T\) 与每个素位 \(\iota\)，一个 \(\mathcal O_\iota\) 子模 \(\Lambda_{\xi,\iota}\subseteq V_\xi\)，其元素称为在 \(\iota\) 处**整**的向量；要求当 \(\xi\) 在 \(\iota\) 的素数处允许、\(\varphi\in\Lambda_{\xi,\bar\iota}\)、\(\varphi'\in\Lambda_{\xi,\iota}\) 时，\(|\langle\varphi,\varphi'\rangle|_\iota\le1\)；
4. 一个有限集 \(C\)，一个线性映射 \(\operatorname{coord}\colon V_1\to\mathbb C^C\)，以及一个正定的有理矩阵 \(\Gamma\in M_C(\mathbb Q)\)，使对 \(\varphi,\varphi'\in V_1\) 有 \(\langle\varphi,\varphi'\rangle=\operatorname{coord}(\varphi)^*\,\Gamma\,\operatorname{coord}(\varphi')\)。

向量 \(y\in V\) 在 \(\iota\mid\ell\) 处**整**，是指对每个在 \(\ell\) 处允许的 \(\xi\) 有 \(\Theta_\xi y\in\Lambda_{\xi,\iota}\)；这些向量构成 \(\mathcal O_\iota\) 子模 \(V^{\mathrm{int}}_\iota\)。对 \(\mathbb C\) 的自同构 \(\sigma\) 与 \(y\in V\)，令 \(\sigma\Theta_1y\in\mathbb C^C\) 为对 \(\operatorname{coord}(\Theta_1y)\) 的每个坐标施加 \(\sigma\) 所得的向量，\(\|\Theta_1y\|_\sigma^2=(\sigma\Theta_1y)^*\,\Gamma\,(\sigma\Theta_1y)\)。由于 \(\Gamma\) 是有理的，这是 \(\Theta_1y\) 关于坐标给出的有理结构的各个 Galois 共轭的长度平方。

**定义 2.** 设 \(y=(y_1,\dots,y_n)\) 是 \(V\) 中的一族向量。

(i) 若有实数 \(\delta_\ell\ge0\)（每个素数 \(\ell\) 一个），对每个有限素数集 \(U\) 有 \(\sum_{\ell\in U}\delta_\ell\log\ell\le\delta\)，并且对每个素位 \(\iota\mid\ell\) 有矩阵 \(u\in M_n(\mathcal O_\iota)\)，\(|\det u|_\iota\ge\ell^{-\delta_\ell}\)，使对每个 \(i\) 有 \(\sum_ku_{ik}y_k\in V^{\mathrm{int}}_\iota\)，就说这一族的**指标至多为 \(\delta\)**。

(ii) 这一族的**协体积至多为 \(c\)**，是指对 \(\mathbb C\) 的每个自同构 \(\sigma\) 有
\[
\Bigl|\det\bigl((\sigma\Theta_1y_i)^*\,\Gamma\,(\sigma\Theta_1y_k)\bigr)_{i,k}\Bigr|\le e^c .
\]

(iii) 当 \(V\) 是有限维内积空间时，\(\xi\in T\) 的**体积**是 \(Z(\xi)=\det(\Theta_\xi^*\Theta_\xi)\)，即 \(V\) 的一组标准正交基在 \(\Theta_\xi\) 下的像的 Gram 行列式（引理 4 说明它与基的选取无关）。

(i) 中的矩阵 \(u\) 对 \(\ell\) 处允许的所有扭是同一个：指标度量的是一个整结构，通过所有允许的扭同时读出；协体积只读平凡扭。与 [[gram-determinant-squeeze]] 一样，“协体积至多为 \(c\)”界定的是 Gram 行列式的对数，即通常的协体积的平方的对数。

**定理 3**（每个素数一个扭）。设 \(L\) 是有限维复内积空间 \(V\) 上的扭转格，\(n,n'\ge0\)，\(y_1,\dots,y_n,z_1,\dots,z_{n'}\in V\)；对每个素位 \(\iota\) 给定一个扭 \(\xi_\iota\in T\)；\(\gamma\colon T\to\mathbb C\)；\(c,\delta,b_{\mathrm{short}},b_{\mathrm{den}},b_{\mathrm{vol}}\) 是实数。假设

1. 每个 \(\Theta_\xi\)（\(\xi\in T\)）是单射；
2. \(y_1,\dots,y_n,z_1,\dots,z_{n'}\) 线性无关，且 \(\dim V=n+n'\)，即它们构成 \(V\) 的一组基；
3. 对每个素位 \(\iota\)，\(\xi_\iota\) 在 \(\iota\) 的素数处允许；
4. \(y\) 的协体积至多为 \(c\)；
5. \(y\) 的指标至多为 \(\delta\)；
6. 对每个 \(\xi\in T\)，\(\gamma(\xi)\ne0\)；
7. 对每个 \(i\)、每个素位 \(\iota\) 与每个在 \(\iota\) 的素数处允许的 \(\xi\)，\(\gamma(\xi)\,\Theta_\xi z_i\in\Lambda_{\xi,\iota}\)；
8. 对每个 \(i\) 与 \(\mathbb C\) 的每个自同构 \(\sigma\)，\(\|\Theta_1z_i\|_\sigma^2\le e^{b_{\mathrm{short}}}\)；
9. 一族数 \(\iota\mapsto|\gamma(\xi_\iota)|^{-2}\) 的高度至多为 \(b_{\mathrm{den}}\)；
10. 一族数 \(\iota\mapsto Z(1)/Z(\xi_\iota)\) 的高度至多为 \(b_{\mathrm{vol}}\)。

则
\[
c+2\delta+n'\bigl(b_{\mathrm{short}}+b_{\mathrm{den}}\bigr)+b_{\mathrm{vol}}\ge0 .
\]

大小只通过未扭的 \(\Theta_1\) 读，在 \(\iota\) 处的赋值则通过扭 \(\xi_\iota\) 读，这个扭可以随 \(\iota\) 变化，同一个 \(\ell\) 之上的不同素位也可以取不同的扭。与 [[gram-determinant-squeeze]] 的定理 1 (b) 相比，本定理多出四件事：坐标是复数，数域的嵌入与素理想换成 \(\mathbb C\) 的自同构与素位；整性同时通过多个映射 \(\Theta_\xi\) 读出；每个素位取自己的扭，代价是 \(Z(1)/Z(\xi_\iota)\) 的高度 \(b_{\mathrm{vol}}\)；一族不必是基，补全它的向量 \(z_i\) 付出 \(n'(b_{\mathrm{short}}+b_{\mathrm{den}})\)。若平凡扭在每个素数处都允许，\(y\) 是 \(V\) 的一组基，取 \(\xi_\iota=1\)、\(n'=0\)、\(\gamma\equiv1\)，则 \(Z(1)/Z(1)=1\) 的高度至多为 \(0\)，结论是 \(c+2\delta\ge0\)，即那里的定理 1 (b)；这时仍须每个 \(\Theta_\xi\) 是单射（假设 1）。\(b_{\mathrm{vol}}\) 为负时，扭给出了未扭的整结构看不到的可除性，下界随之提高。

## 证明

**引理 4**（Gram 行列式与体积）。设 \(V\) 是 \(N\) 维内积空间，\(\Theta\colon V\to W\) 是到内积空间的线性映射。

(a) 对 \(V\) 的所有标准正交基 \(e\)，\(\operatorname{Gram}(\Theta e)\) 是同一个非负实数；它为正当且仅当 \(\Theta\) 是单射。更一般地，一族向量的 Gram 行列式为正当且仅当这一族线性无关。

(b) 对 \(V\) 中的每一族 \(x_1,\dots,x_N\)，\(\operatorname{Gram}(\Theta x)=\operatorname{Gram}(\Theta e)\cdot\operatorname{Gram}(x)\)。

*证明。* 一族向量 \(w\) 的 Gram 矩阵 \(G\) 满足 \(\lambda^*G\lambda=\bigl\|\sum_j\lambda_jw_j\bigr\|^2\)，所以它半正定，并且当且仅当 \(w\) 线性无关时正定；这给出 (a) 的最后一句。写 \(x_k=\sum_jX_{jk}e_j\)。则 \(\Theta x\) 的 Gram 矩阵是 \(X^*GX\)，\(G\) 是 \(\Theta e\) 的 Gram 矩阵，所以 \(\operatorname{Gram}(\Theta x)=|\det X|^2\operatorname{Gram}(\Theta e)\)。取 \(\Theta\) 为恒等映射得 \(\operatorname{Gram}(x)=|\det X|^2\)，这给出 (b)；取 \(x\) 为另一组标准正交基，\(X\) 是酉矩阵，这给出 (a) 的第一句。\(\Theta e\) 线性无关当且仅当 \(\Theta\) 是单射。\(\blacksquare\)

所以 \(Z(\xi)\) 有定义，\(Z(\xi)\ge0\)，并且 \(\Theta_\xi\) 是单射时 \(Z(\xi)\ne0\)；对 \(V\) 的任一组基 \(w\)，\(\operatorname{Gram}(\Theta_\xi w)=Z(\xi)\operatorname{Gram}(w)\)。

**引理 5**（补全一族的协体积）。若 \(y\) 的协体积至多为 \(c\)，且对每个 \(i\) 与 \(\sigma\) 有 \(\|\Theta_1z_i\|_\sigma^2\le e^{\mu}\)，则一族 \((y,z)\) 的协体积至多为 \(c+n'\mu\)。

*证明。* 对每个 \(\sigma\)，定义 2 (ii) 中关于 \((y,z)\) 的矩阵是向量 \(\sigma\Theta_1y_i\)、\(\sigma\Theta_1z_i\) 关于正定型 \(\Gamma\) 的 Gram 矩阵。依次用 [[hadamard-inequality]] 的推论 2 (b) 与 (a)。\(\blacksquare\)

**引理 6**（Gram 行列式的共轭）。若 \(y\) 的协体积至多为 \(c\)，则对 \(\mathbb C\) 的每个自同构 \(\sigma\)，\(|\sigma(\operatorname{Gram}(\Theta_1y))|\le e^c\)。

*证明。* 令 \(\sigma'(z)=\overline{\sigma(\bar z)}\)，它也是 \(\mathbb C\) 的自同构，并且 \(\sigma(\bar z)=\overline{\sigma'(z)}\)。设 \(\alpha=\operatorname{coord}(\Theta_1v)\)，\(\beta=\operatorname{coord}(\Theta_1w)\)。由于 \(\Gamma\) 的元素是有理数，
\[
\sigma\langle\Theta_1v,\Theta_1w\rangle=\sigma\Bigl(\sum_{j,k}\bar\alpha_j\Gamma_{jk}\beta_k\Bigr)=(\sigma'\alpha)^*\,\Gamma\,(\sigma\beta).
\]
所以 \(\sigma(\operatorname{Gram}(\Theta_1y))=\det\bigl((\sigma'\Theta_1y_i)^*\Gamma(\sigma\Theta_1y_k)\bigr)\)。由 [[hadamard-inequality]] 的推论 2 (c)，它的绝对值的平方至多是 \(\sigma'\) 与 \(\sigma\) 处的两个 Gram 行列式之积，而由定义 2 (ii)，两者都至多为 \(e^c\)。\(\blacksquare\)

\(\mathbb C\) 的自同构不一定与复共轭交换，所以这里配对的是 \(\sigma'\) 与 \(\sigma\) 两个共轭；在 [[gram-determinant-squeeze]] 中，\(F\) 上的嵌入与复共轭交换，\(\sigma'=\sigma\)，那里的引理 5 (a) 是等式。

**引理 7**（扭过的 Gram 行列式的赋值）。设 \(\iota\mid\ell\)，\(\xi\) 在 \(\ell\) 处允许。

(a) 设 \(\delta_\ell\ge0\)，\(u\in M_n(\mathcal O_\iota)\) 把 \(y\) 送进 \(V^{\mathrm{int}}_\iota\)，\(|\det u|_\iota\ge\ell^{-\delta_\ell}\)；\(u'\in M_n(\mathcal O_{\bar\iota})\) 把 \(y\) 送进 \(V^{\mathrm{int}}_{\bar\iota}\)，\(|\det u'|_{\bar\iota}\ge\ell^{-\delta_\ell}\)；\(\gamma\in\mathbb C\) 使对 \(i=1,\dots,n'\) 有 \(\gamma\Theta_\xi z_i\in\Lambda_{\xi,\iota}\cap\Lambda_{\xi,\bar\iota}\)。则
\[
\bigl|\,|\gamma|^{2n'}\operatorname{Gram}(\Theta_\xi(y,z))\bigr|_\iota\le\ell^{2\delta_\ell}.
\]

(b) 设 \(y\) 的指标至多为 \(\delta\)。对每个素位 \(\iota\)，设 \(\xi_\iota\) 在 \(\iota\) 的素数处允许，\(\gamma_\iota\in\mathbb C\) 使 \(\gamma_\iota\Theta_{\xi_\iota}z_i\in\Lambda_{\xi_\iota,\iota}\cap\Lambda_{\xi_\iota,\bar\iota}\) 对一切 \(i\) 成立。则一族数 \(\iota\mapsto|\gamma_\iota|^{2n'}\operatorname{Gram}(\Theta_{\xi_\iota}(y,z))\) 的高度至多为 \(2\delta\)。

*证明。* (a) 记 \(w=(y,z)\)，\(\varphi_k=\Theta_\xi w_k\)。令 \(v\) 为对角块 \(u\) 与 \(\gamma\cdot1_{n'}\) 组成的分块对角矩阵，\(v'\) 为对角块 \(u'\) 与 \(\gamma\cdot1_{n'}\) 组成的。由于 \(\xi\) 在 \(\ell\) 处允许，\(V^{\mathrm{int}}_\iota\) 的元素在 \(\Theta_\xi\) 下落入 \(\Lambda_{\xi,\iota}\)；所以 \(v\) 把 \(\varphi\) 送进 \(\Lambda_{\xi,\iota}\)，同理 \(v'\) 把 \(\varphi\) 送进 \(\Lambda_{\xi,\bar\iota}\)（\(\bar\iota\) 也在 \(\ell\) 之上）。由定义 1 的条件 3，内积 \(\bigl\langle\sum_pv'_{ip}\varphi_p,\sum_qv_{kq}\varphi_q\bigr\rangle\) 都在 \(\mathcal O_\iota\) 中。这些内积构成的矩阵是 \(\bar v'\,G\,{}^tv\)，\(G=(\langle\varphi_i,\varphi_k\rangle)\)，所以
\[
|\overline{\det v'}|_\iota\cdot|\operatorname{Gram}(\varphi)|_\iota\cdot|\det v|_\iota\le1 .
\]
这里 \(|\overline{\det v'}|_\iota=|\det v'|_{\bar\iota}\ge\ell^{-\delta_\ell}|\gamma|_{\bar\iota}^{n'}\)，\(|\det v|_\iota\ge\ell^{-\delta_\ell}|\gamma|_\iota^{n'}\)，而 \(\bigl|\,|\gamma|^2\bigr|_\iota=|\bar\gamma|_\iota|\gamma|_\iota=|\gamma|_{\bar\iota}|\gamma|_\iota\)。三式相乘即得。

(b) 取指标的 \(\delta_\ell\) 以及它在 \(\iota\) 与 \(\bar\iota\) 处给出的矩阵 \(u\)、\(u'\)。\(\iota\) 与 \(\bar\iota\) 在同一个素数之上，而这些矩阵与扭无关，所以它们对扭 \(\xi_\iota\) 都适用；由 (a)，第 \(\iota\) 个数的 \(|\cdot|_\iota\) 至多为 \(e^{2\delta_\ell\log\ell}\)。对 \(H=1\)、\(e_\ell=2\delta_\ell\log\ell\) 用 [[product-formula]] 的引理 3 (d)。\(\blacksquare\)

*定理 3 的证明。* 记 \(w=(y,z)\)，\(\operatorname{Gram}(\xi)=\operatorname{Gram}(\Theta_\xi w)\)。由假设 2 与引理 4，对每个 \(\xi\) 有 \(\operatorname{Gram}(\xi)=Z(\xi)\operatorname{Gram}(w)\)；由假设 1，\(Z(\xi)\ne0\)；由假设 6，\(|\gamma(\xi)|\ne0\)。所以对每个素位 \(\iota\)，
\[
\operatorname{Gram}(1)=\Bigl(|\gamma(\xi_\iota)|^{2n'}\operatorname{Gram}(\xi_\iota)\Bigr)\cdot\Bigl(|\gamma(\xi_\iota)|^{-2}\Bigr)^{n'}\cdot\frac{Z(1)}{Z(\xi_\iota)} .
\]
右边三个因子作为以 \(\iota\) 为指标的族，高度依次至多为 \(2\delta\)（引理 7 (b)，取 \(\gamma_\iota=\gamma(\xi_\iota)\)；所需的整性是假设 7 在 \(\iota\) 与 \(\bar\iota\) 处对 \(\xi=\xi_\iota\) 的情形，由假设 3 它在这两处都允许；指标由假设 5 给出）、\(n'b_{\mathrm{den}}\)（假设 9 与 [[product-formula]] 的引理 3 (b)）与 \(b_{\mathrm{vol}}\)（假设 10）。再由引理 3 (b)，常数族 \(\operatorname{Gram}(1)\) 的高度至多为 \(2\delta+n'b_{\mathrm{den}}+b_{\mathrm{vol}}\)。由假设 1 与 2，\(\Theta_1w\) 线性无关，所以由引理 4 (a)，\(\operatorname{Gram}(1)\ne0\)。由假设 4、8 与引理 5，\(w\) 的协体积至多为 \(c+n'b_{\mathrm{short}}\)，于是由引理 6，对每个 \(\sigma\) 有 \(|\sigma(\operatorname{Gram}(1))|\le e^{c+n'b_{\mathrm{short}}}\)。[[product-formula]] 的推论 6 给出 \(-(2\delta+n'b_{\mathrm{den}}+b_{\mathrm{vol}})\le c+n'b_{\mathrm{short}}\)。\(\blacksquare\)

指标前的 \(2\) 来自引理 7 (a) 中的两个矩阵：\(\iota\) 处的 \(u\) 与 \(\bar\iota\) 处的 \(u'\)，两者都按同一个 \(\delta_\ell\) 计价。

## 指标的运算

引理 8 不用于定理 3 的证明，而用于 [[main-inequality]] 的定理 A (b)（[[proof-of-theorem-a]]）：(c) 把每个素位处的余长界变成 Poincaré 映射的一个平移下整源形式之像的指标界，(b) 连同 (a) 再对平移的集合 \(\Sigma\) 求和，得到因子 \(|\Sigma|\)。

**引理 8.** 设 \(L\) 是 \(V\) 上的扭转格。

(a) 若 \(y\) 的指标至多为 \(\delta\)，\(y'\) 的指标至多为 \(\delta'\)，则接起来的一族 \((y,y')\) 的指标至多为 \(\delta+\delta'\)。

(b) 设 \(\Sigma\) 是有限集，对 \(s\in\Sigma\)，\(A_s\subseteq V\) 中每个有限族的指标至多为 \(\delta\)。则每个成员都属于某个 \(A_s\) 的有限族，指标至多为 \(|\Sigma|\,\delta\)。

(c) 设 \(\delta_\ell\ge0\)，对每个有限素数集 \(U\) 有 \(\sum_{\ell\in U}\delta_\ell\log\ell\le\delta\)。若对每个素位 \(\iota\mid\ell\)，\(y\) 落在某个 \(\mathcal O_\iota\) 子模 \(M\) 中，而 \(V^{\mathrm{int}}_\iota\) 在其中的余长整除 \(\ell^j\)，\(j\le\delta_\ell\) 是整数（[[colength]]），则 \(y\) 的指标至多为 \(\delta\)。

*证明。* (a) 把两族的 \(\delta_\ell\) 相加，把两个矩阵放成分块对角矩阵，其行列式是两者之积。(b) 指标与一族的编号无关。按每个成员所属的第一个 \(A_s\) 把这一族分成 \(|\Sigma|\) 组，各组的指标至多为 \(\delta\)，再用 (a)。(c) 余长的条件在每个 \(\iota\) 处给出 \(u\in M_n(\mathcal O_\iota)\)，\(\det u\mid\ell^j\)，把 \(y\) 送进 \(V^{\mathrm{int}}_\iota\)；于是 \(|\det u|_\iota\ge|\ell^j|_\iota=\ell^{-j}\ge\ell^{-\delta_\ell}\)。\(\blacksquare\)

## 例子

*\(\mathbb Q(i)\) 上的二阶情形。* 取 \(V=\mathbb C^2\)，带标准内积；\(T=\{1,\xi\}\)，两个扭在每个素数处都允许；\(V_1=V_\xi=\mathbb C^2\)，\(\Theta_1\) 是恒等映射，\(\Theta_\xi(x_1,x_2)=\bigl(x_1,\,x_2/(2+i)\bigr)\)；对一切 \(\iota\)，\(\Lambda_{1,\iota}=\Lambda_{\xi,\iota}=\mathcal O_\iota^2\)；\(C=\{1,2\}\)，\(\operatorname{coord}\) 是恒等映射，\(\Gamma=1\)。条件 3 成立：对 \(\varphi\in\mathcal O_{\bar\iota}^2\)、\(\varphi'\in\mathcal O_\iota^2\)，\(\langle\varphi,\varphi'\rangle=\sum_j\bar\varphi_j\varphi'_j\)，而 \(|\bar\varphi_j|_\iota=|\varphi_j|_{\bar\iota}\le1\)。

向量 \(y\) 属于 \(V^{\mathrm{int}}_\iota\)，当且仅当 \(y_1\in\mathcal O_\iota\) 且 \(y_2\in(2+i)\mathcal O_\iota\)。对 \(\ell\ne5\)，\(2+i\) 是单位，\(V^{\mathrm{int}}_\iota=\mathcal O_\iota^2\)。对 \(\iota\mid5\)，由 [[product-formula]] 的例子，或者 \(2+i\) 在 \(\iota\) 处是单位，或者 \(|2+i|_\iota=1/5\)；复共轭交换这两类素位，因为 \(\bar\iota(2+i)=\iota(2-i)\)。体积是 \(Z(1)=1\)，\(Z(\xi)=|2+i|^{-2}=1/5\)，所以 \(Z(1)/Z(\xi)=5\)。取 \(\xi_\iota=\xi\)（一切 \(\iota\)）；取 \(H=1/5\) 知常数族 \(5\) 的高度至多为 \(-\log5\)，即 \(b_{\mathrm{vol}}=-\log5\)。

取 \(y_1=(1,0)\)，\(y_2=(0,2+i)\)，\(n'=0\)，\(\gamma\equiv1\)。它们在每个 \(\iota\) 处都整，所以指标至多为 \(0\)。对 \(\mathbb C\) 的自同构 \(\sigma\)，\(\sigma(2+i)=2\pm i\)，定义 2 (ii) 中的矩阵是 \(\operatorname{diag}(1,5)\)，所以协体积至多为 \(\log5\)，且不能更小。定理 3 给出 \(c+0-\log5\ge0\)，即 \(c\ge\log5\)：等号成立。只用平凡扭（\(\xi_\iota=1\)）时，定理 3 只给出 \(c\ge0\)。证明中的各量是：\(\operatorname{Gram}(\xi)=\det\operatorname{diag}(1,1)=1\)，\(\operatorname{Gram}(1)=5=\operatorname{Gram}(\xi)\cdot Z(1)/Z(\xi)\)。虽然 \(2+i\) 只在 \(5\) 之上的一类素位处不是单位，\(\operatorname{Gram}(1)=(2+i)(2-i)\) 在 \(5\) 之上的每个素位处的绝对值都是 \(1/5\)；引理 7 在 \(\iota\) 处同时用 \(\iota\) 与 \(\bar\iota\) 处的整性看到了这一点。

对 \(y'=(e_1,e_2)\)：在 \(|2+i|_\iota=1/5\) 的 \(\iota\) 处，\(e_2\) 不整，矩阵 \(u=\operatorname{diag}(1,2+i)\) 满足 \(|\det u|_\iota=1/5\)。\(\delta_5\) 对 \(5\) 之上的所有素位是同一个数，所以 \(\delta_5=1\)，指标至多为 \(\log5\)；协体积至多为 \(0\)。定理 3 给出 \(0+2\log5-\log5\ge0\)，余下 \(\log5\)：\(\operatorname{Gram}(\Theta_\xi y')=1/5\) 在 \(\iota\mid5\) 处的绝对值是 \(5\)，而引理 7 允许 \(5^{2\delta_5}=25\)；损失只在 \(\iota\) 与 \(\bar\iota\) 之一处，\(\delta_\ell\) 却向两者都收费。

若 \(\xi\) 在 \(5\) 处不允许（其余素数处允许），则 \(\iota\mid5\) 时只能取 \(\xi_\iota=1\)，\(V^{\mathrm{int}}_\iota=\mathcal O_\iota^2\)，一族 \(Z(1)/Z(\xi_\iota)\) 在 \(5\) 之上是 \(1\)，在别处是 \(5\)。它的高度的条件与常数族 \(1\) 的相同，所以由 [[product-formula]] 的定理 5，\(b_{\mathrm{vol}}\ge0\)，定理 3 只给出 \(c\ge0\)；而 \(e_1,e_2\) 此时处处整、协体积为 \(0\)，这个下界不能改进。可除性在 \(5\) 处，只有在 \(5\) 处允许的扭才看得到它。

## 在本问题中的作用

定理 C（[[proof-of-theorem-c]]）就是本定理用于目标形式（[[target-lattice]]）：\(V\) 是 \(D\) 维的目标形式空间；\(T\) 是 \(m\) 重扭构成的集合，\(\Theta_\xi\) 是以 \(\xi\) 扭转的 \(m\) 个 theta 提升构成的链；\(\xi\) 在 \(\ell\) 处允许，是指 \(\xi\) 的模的范数与 \(\ell\) 互素，所以平凡扭处处允许；\(\Lambda_{\xi,\iota}\) 由在 \(\iota\) 给出的嵌入 \(\mathbb C\to\mathbb C_\ell\) 处整的形式组成。\(y\) 是 \(n\ge(1-4/b^2)D\) 个线性无关的目标形式；\(z\) 是补全它们的辅助形式，\(b_{\mathrm{short}}=2x_1^2b^2\)；\(\gamma\) 给出 \(b_{\mathrm{den}}=b\)；\(\xi_\iota\) 对每个素位选取，模与 \(\ell\) 互素，\(b_{\mathrm{vol}}=D(b+E_0-h)\)，其中 \(E_0=fa\log^4b\)，\(h\) 是主量。这三个界是定理 C 的输入：它们陈述在 [[proof-of-theorem-c]]，本书不证明。假设 1，即每个 \(\Theta_\xi\) 是单射，同样陈述在 [[chain-norm-factorisation]]，本书不证明（[[target-lattice]]）。补全的代价满足 \(n'(2x_1^2b^2+b)\le Db\)，而 \(b\le E_0\)，所以定理 3 给出 \(c+2\delta\ge D(h-3E_0)\)，这就是 [[main-inequality]] 中的定理 C。体积 \(Z(\xi)\) 是链的体积，它被分解为单步提升的体积之积（[[chain-norm-factorisation]]）；\(Z(1)/Z(\xi_\iota)\) 的高度界 \(D(b+E_0-h)\) 在定理 C 的证明中得到，那里用到 Hecke \(L\) 值与 Galois 表示。

## 出处

- Lean，在提交 `72fead10` 处对照，文件 `New/Reduction/Lattices/TwistedLattice.lean`：`New.TwistedLattice`（定义 1，字段 `Space`、`lift`、`IsAllowed`、`lattice`、`norm_inner_le_one`、`Coord`、`coord`、`gramMatrix`、`posDef_gramMatrix`、`inner_eq`）与 `New.TwistedLattice.integralVectors`；`New.TwistedLattice.IndexLe`（用到 `New.PrimePadicIso.Carries`）、`New.TwistedLattice.CovolumeLe`、`New.TwistedLattice.normSqAt`、`New.TwistedLattice.volume`（定义 2；代码定义 \(Z(\xi)\) 为 \(\Theta_\xi\) 的 `normDet` 的平方，`New.TwistedLattice.volume_eq_det_adjoint_comp` 说它等于 \(\det(\Theta_\xi^*\Theta_\xi)\)）；`New.det_gram_comp`（引理 4 (b)，在 `Lib/General/LinearAlgebra/GramDeterminant.lean`）与 `New.TwistedLattice.volume_ne_zero`；`New.TwistedLattice.CovolumeLe.sumElim`（引理 5）；`New.TwistedLattice.map_inner_lift_one` 与 `New.TwistedLattice.CovolumeLe.norm_map_det_gram_le`（引理 6）；`New.TwistedLattice.norm_det_mul_det_gram_le_one`、`New.TwistedLattice.exists_matrix_elim_mem_lattice`、`New.TwistedLattice.norm_pow_mul_det_gram_le`（引理 7 (a)）；`New.TwistedLattice.heightLe_pow_mul_det_gram`（引理 7 (b)）；`New.TwistedLattice.covolume_add_index_nonneg`（定理 3）；`New.TwistedLattice.IndexLe.sumElim`、`New.TwistedLattice.indexLe_card_mul`、`New.TwistedLattice.indexLe_of_colengthDvd`（引理 8，用于 `New/Reduction/ShortAndEnough.lean` 中的 `New.Data.indexLe_of_mem_image_normalizedPoincare` 与 `New.Data.indexLe_normalizedPoincare`）。
- 定理 3 的假设与 Lean 中的名字：1 是 `h_inj`；2 是 `h_indep` 与 `h_card`；3 是 `hθ`（\(\xi_\iota\) 是 `θ ι`）；4 是 `hc`；5 是 `hδ`；6 是 `hγ_ne`；7 是 `hz_int`；8 是 `hz_short`；9 是 `hγ`（\(b_{\mathrm{den}}\) 是 `b_denom`）；10 是 `hZ`（\(b_{\mathrm{vol}}\) 是 `b_volume`）。扭以素位为指标（`θ : PrimePadicIso → T`），不是以素数为指标；\(\gamma\) 是扭的函数。
- 应用：`New.Data.integral_forms_long`（定理 C，在 `New/Determinant/Twist/LongForms.lean`），`New.Data.targetLattice` 与 `New.Data.volume_targetLattice`（在 `New/Reduction/IntegralTargetForms.lean`），`New.Data.exists_span_isAuxiliaryForm_eq_top`、`New.Data.mul_completion_cost_le`、`New.Data.heightLe_chainDeterminant_one_div`；目标格的 \(Z(\xi)\) 是 `New.Data.chainDeterminant`（在 `New/Determinant/Chain/NormOfChain.lean`）。
- Liu，*The Rhythm of Primes*，§7.3，定义 7.7、定义 7.8、式 (7.1)、引理 7.9–7.12 与推论 7.13，第 26–27 页；§7.4，定理 7.14，第 28 页；上文的证明依循此书。Rubinstein，*An outline of the shortened proof*，第 8 步“A Gram determinant”与第 14 步（定理 C；那里写明扭可以随 \(\iota\) 变化）。
- 相关工作（行列式的大小对可除性）：J.-B. Bost，*Algebraic leaves of algebraic foliations over number fields*，Publ. Math. IHÉS 93（2001）；M. Laurent，*Linear forms in two logarithms and interpolation determinants*，Acta Arith. 66（1994）。
