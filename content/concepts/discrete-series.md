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

对 \(\mathrm U(n)\) 型的根系，(d) 中的乘积是 \(\lambda\) 各分量的 Vandermonde 积，所以把一个分量 \(\lambda_s\) 加 \(1\)，形式维数乘以 \(\prod_{s'\neq s}\bigl|\frac{\lambda_s+1-\lambda_{s'}}{\lambda_s-\lambda_{s'}}\bigr|\)；代码中用的就是这个形式的形式维数之比。

## 在本问题中的作用

路线所用形式的阿基米德分量是酉群的离散序列。记账中的词就是秩向量的 Harish-Chandra 参数，即带大间隙的交错序列（[[words-and-codes]]）。[[near-orthogonality-theorem-s]] 中的 Poincaré 级数由顶权离散序列的矩阵系数构造，因为间隙大，这些矩阵系数可积；期望维数 \(D_*\) 含有它们的形式维数；在 Gram 块的主项中，局部质量与形式维数恰好相消。Theorem S 的维数一款是一个带速率的极限重数陈述：所有间隙至少为 \(Cr^{19}f^5\log(b\operatorname{rd}_E)\) 的离散序列，其重数在因子 \(1+O(e^{-crf\log r})\) 之内等于 \(D_*\)（[[pretrace-formula]]）。

## 出处

- Harish-Chandra 1965、1966（离散序列）；Schmid 1975、Hecht–Schmid 1975（最低 \(K\) 型与 Blattner 公式）；Knapp 1986（带例子的概观；\(\mathrm{SL}_2(\mathbb R)\)）；Wallach 1988（Harish-Chandra 模）；Lang 1975（\(\mathrm{SL}_2(\mathbb R)\)）。
- paper-jaswal-zenodo §4.1（\(D_*\) 是体积、指标与形式维数之积）；paper-rubinstein-zeta §III.8 的 (R3)（带速率的极限重数与间隙条件）；paper-adriazola-route §4.6（预迹公式中离散序列矩阵系数的平方可积与带权可积）。
- alpoge-lean-archive：`Formalism/SharpRestriction/CuspSpanNormBounds/OnePlaceEstimates.lean`（`FormalDegreeRatioAlt`，形式维数之比）。
- 数值：直接计算。
