## 定义

这里的**实约化群**指 \(\mathbb R\) 上连通约化代数群的实点群 \(G\)。它有 **Cartan 对合** \(\theta\)：一个对合自同构，其不动点群 \(K\) 是极大紧子群；Lie 代数按 \(d\theta\) 的 \(\pm1\) 特征空间分解为 \(\mathfrak g_0=\mathfrak k_0\oplus\mathfrak p_0\)，并且 \((k,X)\mapsto k\exp X\) 是微分同胚 \(K\times\mathfrak p_0\to G\)，即 **Cartan 分解**。对 \(\mathrm{GL}_n(\mathbb R)\)，\(\theta(g)=(g^{\mathsf T})^{-1}\)，\(K=\mathrm O(n)\)，\(\mathfrak p_0\) 是对称矩阵的空间，Cartan 分解就是矩阵的极分解。

设 \(p,q\ge0\)，\(n=p+q\)，\(J=\operatorname{diag}(1_p,-1_q)\)。**签名为 \((p,q)\) 的酉群**是
\[
\mathrm U(p,q)=\{g\in\mathrm{GL}_n(\mathbb C):\ g^*Jg=J\},
\]
即 Hermite 型 \(\langle z,w\rangle=\sum_{i\le p}z_i\bar w_i-\sum_{i>p}z_i\bar w_i\) 的保型群；\(\mathbb C^n\) 上任何有 \(p\) 个正方向、\(q\) 个负方向的非退化 Hermite 型给出同构的群。它的 Lie 代数是 \(\{X:X^*J+JX=0\}\)，\(\theta(g)=JgJ\) 是 Cartan 对合，
\[
K=\mathrm U(p)\times\mathrm U(q),\qquad \mathfrak p_0=\Bigl\{\begin{pmatrix}0&B\\B^*&0\end{pmatrix}:\ B\in M_{p\times q}(\mathbb C)\Bigr\},\qquad \dim_{\mathbb R}\mathfrak p_0=2pq .
\]
对角酉矩阵构成 \(G\) 的极大环面 \(T\cong\mathrm U(1)^n\)，它含于 \(K\)：\(\mathrm U(p,q)\) 有紧 Cartan 子群，\(\operatorname{rank}G=\operatorname{rank}K=n\)。

命题。\(G\) 经 \(\begin{pmatrix}A&B\\C&D\end{pmatrix}Z=(AZ+B)(CZ+D)^{-1}\) 作用在有界域 \(\mathcal D_{p,q}=\{Z\in M_{p\times q}(\mathbb C):1_q-Z^*Z>0\}\) 上；作用可迁，\(Z=0\) 的稳定子群是 \(K\)，\(G/K\cong\mathcal D_{p,q}\) 是复维数 \(pq\) 的 Hermite 对称域。\(q=0\)（或 \(p=0\)）时群是紧的，对称域是一个点。

## 例子

\(\mathrm U(1,1)\)：\(\mathcal D_{1,1}\) 是单位圆盘，Cayley 变换 \(z\mapsto i\frac{1+z}{1-z}\) 把它变成上半平面，并把 \(\mathrm{SU}(1,1)\) 变成 \(\mathrm{SL}_2(\mathbb R)\)。所以全纯模形式是签名 \((1,1)\) 的酉群上最简单的自守形式。

路线中的签名。对 \(1\le j\le m\)，seesaw 中的 Hermite 空间 \(W_j\) 在宿主域上的秩为 \(r=k+m-1\)，在全实子域的每个实位处签名都是 \((k+j-1,\,m-j)\)（[[seesaw-along-chain]]）；链的基空间秩相同，签名是 \((k+\frac m2-1,\,\frac m2)\)，与 \(W_{m/2}\) 相同。有 \(f\) 个实位时，\(W_j\) 的对称域是 \(f\) 个 \(\mathcal D_{k+j-1,m-j}\) 之积，维数为 \(f(k+j-1)(m-j)\)。对 [[words-and-codes]] 中最小的秩向量 \(k=6\)、\(m=2\)，第 \(1\) 层与基空间在每个实位处都是 \(\mathrm U(6,1)\)，对称域维数 \(6f\)；第 \(2\) 层是紧群 \(\mathrm U(7)\)。对 \(k=8\)、\(m=4\)，第 \(1,2,3\) 层是 \(\mathrm U(8,3)\)、\(\mathrm U(9,2)\)、\(\mathrm U(10,1)\)，基空间是 \(\mathrm U(9,2)\)，第 \(4\) 层是紧群 \(\mathrm U(11)\)。

## 在本问题中的作用

提升链在定号酉群之间进行，这些群在每个实位处都是紧的（[[definite-unitary-groups]]）。阿基米德侧引入在各实位处不定的群：seesaw 中的空间，[[near-orthogonality-theorem-s]] 中 Poincaré 级数所在的 \(r=k+m-1\) 元酉群，以及承载 [[cusp-form-covolume-bound]] 中形式格的 \(fpq\) 维酉 Shimura 簇（[[shimura-varieties]]）。\(\mathrm U(p,q)\) 有紧 Cartan 子群，所以有离散序列（[[discrete-series]]），路线所用形式的阿基米德分量就是它们。

## 出处

- Knapp 2002（实约化群，Cartan 分解）；Helgason 1978（Hermite 对称空间及其有界实现）；Harris–Taylor 2001（签名 \((1,n-1)\) 的酉群及其 Shimura 簇）。
- paper-jaswal-zenodo §4.6（seesaw 空间的签名 \((k+j-1,m-j)\)）；paper-rubinstein-zeta §III.8（Bessel 周期所在的 \(k+m-1\) 元酉群）。
