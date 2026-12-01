## 陈述

设 \(G\) 是中心紧的连通实约化群，\(K\) 是极大紧子群（[[unitary-groups-upq]]），\(\mathfrak g\) 是复化的 Lie 代数。

定义。**\((\mathfrak g,K)\) 模**是带有相容的 \(\mathfrak g\) 作用与 \(K\) 作用的复向量空间，其中每个向量都落在一个有限维的 \(K\) 稳定子空间里，\(K\) 在其上连续作用，\(K\) 作用的导数就是 \(\mathfrak k\) 的作用。若 \(K\) 的每个不可约表示（**\(K\) 型**）只出现有限次，称它**容许**；容许且有限生成的称为 **Harish-Chandra 模**。泛包络代数的中心 \(Z(\mathfrak g)\) 在不可约容许模上按标量作用，得到的同态 \(Z(\mathfrak g)\to\mathbb C\) 称为它的**无穷小特征**。由 Harish-Chandra 同构 \(Z(\mathfrak g)\cong S(\mathfrak h)^W\)，无穷小特征对应于 \(\lambda\in\mathfrak h^*\) 的 Weyl 群轨道；最高权为 \(\mu\) 的有限维表示的无穷小特征是 \(\mu+\rho\)。\(G\) 的不可约酉表示 \(\pi\) 若矩阵系数 \(g\mapsto\langle\pi(g)v,w\rangle\) 在 \(G\) 上平方可积，就称它属于**离散序列**。

Harish-Chandra 证明了：不可约酉表示的 \(K\) 有限向量构成一个不可约的 Harish-Chandra 模，它稠密、由解析向量组成，并且决定这个表示。

定理（Harish-Chandra；Schmid）。(a) \(G\) 有离散序列当且仅当 \(\operatorname{rank}G=\operatorname{rank}K\)，即 \(G\) 有紧 Cartan 子群 \(T\subset K\)。(b) 这时离散序列由 **Harish-Chandra 参数**参数化：正则的 \(\lambda\in i\mathfrak t_0^*\)，使 \(\lambda+\rho\) 是 \(T\) 的某个特征的微分，相差 \(K\) 的 Weyl 群；表示 \(\pi_\lambda\) 的无穷小特征是 \(\lambda\)。(c) 取使 \(\lambda\) 为支配的正根系 \(\Delta^+\)，记 \(\rho_c\)、\(\rho_n\) 为其中紧根与非紧根之和的一半。最高权为 \(\Lambda=\lambda+\rho_n-\rho_c\) 的 \(K\) 型，即**最低 \(K\) 型**，在 \(\pi_\lambda\) 中恰出现一次；\(\pi_\lambda\) 的每个 \(K\) 型的最高权都形如 \(\Lambda+\sum n_\beta\beta\)，\(n_\beta\ge0\)，\(\beta\) 为正的非紧根；并且 \(\Lambda\) 决定 \(\pi_\lambda\)。(d) 存在依赖于 Haar 测度 \(dg\) 的 \(d_\pi>0\)，即**形式维数**，使
\[
\int_G\langle\pi(g)v,w\rangle\,\overline{\langle\pi(g)v',w'\rangle}\,dg=d_\pi^{-1}\langle v,v'\rangle\,\overline{\langle w,w'\rangle},\qquad d_{\pi_\lambda}=c_G\prod_{\alpha\in\Delta^+}\frac{|\langle\lambda,\alpha\rangle|}{\langle\rho,\alpha\rangle},
\]
其中 \(c_G\) 只依赖于 \(dg\)。

当 \(G/K\) 是 Hermite 对称域时，**全纯离散序列**指实现在 \(G/K\) 上全纯（向量值）函数空间上的那些；它们的参数位于同一个 Weyl 室中，它们是最低权模。

## 例子

\(\mathrm{SL}_2(\mathbb R)\)，\(K=\mathrm{SO}(2)=T\)。把 \(K\) 的特征 \(e^{in\theta}\) 等同于 \(n\in\mathbb Z\)；根是 \(\pm2\)，都是非紧根，所以 \(\rho_c=0\)，\(\rho_n=\rho=1\)。对 \(k\ge2\)，全纯离散序列 \(D_k\) 作用在上半平面上满足 \(\|f\|^2=\int|f|^2y^k\,\frac{dx\,dy}{y^2}<\infty\) 的全纯函数上：\((D_k(g^{-1})f)(z)=(cz+d)^{-k}f(gz)\)。它的 Harish-Chandra 参数是 \(\lambda=k-1\)，即 \(k-1\) 维表示的无穷小特征；最低 \(K\) 型是 \(\lambda+\rho_n=k\)，由 \((z+i)^{-k}\) 张成，其余的 \(K\) 型是 \(k+2,k+4,\dots\)。

形式维数。取 \(dg\) 为 \(G/K\) 上的 \(\frac{dx\,dy}{y^2}\) 乘以 \(K\) 上的概率测度，\(v\) 为单位最低权向量。对 \(g\cdot i=x+iy\) 有 \(|\langle D_k(g)v,v\rangle|^2=\bigl(4y/(x^2+(1+y)^2)\bigr)^k\)，而
\[
\int_{\mathbb H}\Bigl(\frac{4y}{x^2+(1+y)^2}\Bigr)^k\frac{dx\,dy}{y^2}=4^k\sqrt\pi\,\frac{\Gamma(k-\frac12)}{\Gamma(k)}\int_0^\infty\frac{y^{k-2}\,dy}{(1+y)^{2k-1}}=\frac{4\pi}{k-1}
\]
（先对 \(x\) 积分，再用 Beta 积分与倍元公式），所以 \(d_{D_k}=\frac{k-1}{4\pi}\)，与 (d) 一致地正比于 \(|\langle\lambda,\alpha\rangle|=k-1\)。\(k=6\) 时积分值是 \(2.5132741=4\pi/5\)。

对 \(\mathrm U(n)\) 型的根系，(d) 中的乘积是 \(\lambda\) 各分量的 Vandermonde 积，所以把一个分量 \(\lambda_s\) 加 \(1\)，形式维数乘以 \(\prod_{s'\neq s}\bigl|\frac{\lambda_s+1-\lambda_{s'}}{\lambda_s-\lambda_{s'}}\bigr|\)。若用紧对偶 \(\mathrm U(n)\) 的 Haar 测度（总体积为 \(1\)）规范化 \(\mathrm U(p,q)\) 的 Haar 测度，则 \(d_{\pi_\lambda}=\prod_{a<b}|\lambda_a-\lambda_b|\big/\prod_{a<b}(b-a)\)：这就是 Weyl 维数公式给出的、紧对偶中最高权为 \(\lambda-\rho\) 的不可约表示的维数。

## 在本问题中的作用

主线中不定号空间上的形式，在每个无穷位处的分量都是 \(\mathrm U(p,q)\) 的离散序列，参数带大间隙。目标形式的类型由目标参数给出，它是一个阶梯，较低的台阶彼此至少相隔间隙 \(h\)；间隙大时最低 \(K\) 型的系数 \(c_\lambda\) 可积并且衰减，幂等元 \(e_\lambda=d_{\pi_\lambda}\overline{c_\lambda}\) 是尖核：被它固定的有界函数是速降的尖形式，固定水平时空间有限维（[[target-forms]]、[[lit-rapid-decay-cusp-forms]]）。定理 B 中实位处的 Bessel 函数由离散序列的系数构造，Schur 正交关系 (d) 与形式维数进入 Poincaré 级数的二阶矩；目标的维数以有限群的阶、各无穷位处形式维数之积与质量三者之积为上界（[[bessel-systems]]、[[proof-of-theorem-b]]）。比较 \(W_j\) 与 \(Y_0\) 的简单迹公式时，间隙至少为 \(500n^3+10n^5\) 的离散序列幂等元代替了伪系数（[[equal-multiplicities]]）。单次提升 \(W_j\to V_j\) 两边的参数按离散序列的 theta 对应相配（[[descent-pairs]]、[[local-theta-correspondence]]），大间隙离散序列的周期由 Laplace 方法从下方估计（[[periods-laplace]]）。主线只对 \(\mathrm U(p,q)\) 与带间隙的参数证明它用到的部分：系数 \(c_\lambda\) 的平方可积与衰减、最低 \(K\) 型与 Casimir 值决定系数，以及上例中以紧对偶测度规范化的形式维数；它不假设离散序列的存在，也不用一般的分类定理（[[lit-discrete-series-classification]]）。

## 出处

- Harish-Chandra 1965、1966（离散序列）；Schmid 1975、Hecht–Schmid 1975（最低 \(K\) 型与 Blattner 公式）；Knapp 1986（带例子的概观；\(\mathrm{SL}_2(\mathbb R)\)）；Wallach 1988（Harish-Chandra 模）；Lang 1975（\(\mathrm{SL}_2(\mathbb R)\)）；Flensted-Jensen 1980（系数 \(c_\lambda\)）。
- Lean（提交 `72fead10`）：`Lib/DiscreteSeries/Character/FormalDegree.lean`（`New.Orbital.formalDegree_eq_weylDimensionPoly`：间隙至少 \(500n^3+10n^5\) 时形式维数等于 Weyl 维数多项式）；`Lib/DiscreteSeries/FlenstedJensen/PsiKTypes.lean` 与 `Lib/DiscreteSeries/FlenstedJensen/SquareIntegrability.lean`（Flensted-Jensen 的函数 \(c_\lambda\) 及其平方可积）；`Lib/DiscreteSeries/Rigidity/HighestVectorsAndFiltration.lean`（最低 \(K\) 型与 Casimir 值决定系数）；`Lib/Adelic/AutomorphicForms/RealConvolution.lean`（`New.isCuspKernel_typeKernel`）；`New/Spanning/Bessel/FillingData.lean`（形式维数进入 Bessel 系统）；`New/Spanning/SecondMoment/SpanningTheorem.lean`（`New.Data.targetDim_le_card_mul_besselDegree_mul_mass`）。
- Liu，*The Rhythm of Primes*，附录 B.12，第 468 页；附录 A（大间隙的离散序列），第 451–457 页；§24.1，第 162 页。
- 数值：直接计算。
