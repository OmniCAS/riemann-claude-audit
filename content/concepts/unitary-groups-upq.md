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

主线中的签名。设 \(f\) 是 CM 域 \(E\) 的无穷位个数，\(k=r+1-m\)。对 \(1\le j\le m\)，\(E\) 上秩为 \(r=k+m-1\) 的 Hermite 空间 \(W_j\) 在每个无穷位处的签名都是 \((k+j-1,\,m-j)\)；\(Y_0\) 的秩也是 \(r\)，由定号的 \(X_0\)（秩 \(k\)）、\(\varrho=\tfrac m2-1\) 个双曲平面与一条范数为 \(-N\) 的直线组成，签名是 \((k+\frac m2-1,\,\frac m2)\)，与 \(W_{m/2}\) 相同；\(W_m\) 是定号的（[[spaces-x-y-w-v]]）。\(W_j\) 的对称域是 \(f\) 个 \(\mathcal D_{k+j-1,m-j}\) 之积，复维数为 \(f(k+j-1)(m-j)\)。作为示意（主线中 \(m\) 与 \(r\) 都很大）：\(k=6\)、\(m=2\) 时 \(W_1\) 与 \(Y_0\) 在每个无穷位处都是 \(\mathrm U(6,1)\)，对称域维数 \(6f\)，\(W_2\) 是紧群 \(\mathrm U(7)\)；\(k=8\)、\(m=4\) 时 \(W_1,W_2,W_3\) 是 \(\mathrm U(8,3)\)、\(\mathrm U(9,2)\)、\(\mathrm U(10,1)\)，\(Y_0\) 是 \(\mathrm U(9,2)\)，\(W_4\) 是紧群 \(\mathrm U(11)\)。

## 在本问题中的作用

主线的空间都在 CM 域 \(E\) 上，每个空间在各无穷位处的签名相同。\(X_j\)、\(V_j\)、\(W_m\)、\(Y_{m-1}\) 与 \(Y_m\) 是定号的，酉群在每个无穷位处是紧群，形式是代数模形式（[[definite-unitary-groups]]）。不定号的是 \(Y_j\)（\(j\le m-2\)，其中有 \(Y_0\)）与 \(W_j\)（\(j<m\)）。目标形式在 \(\mathrm U(Y_0)\) 上，它们在每个无穷位处的分量是目标参数给出的离散序列（[[target-forms]]、[[discrete-series]]）。\(W_j\) 与 \(Y_0\) 秩相同、只在无穷位处的签名不同；比较两边的简单迹公式，好形式中每个 Hecke 特征系的重数在两边相同，于是目标的维数可以在定号的 \(W_m\) 上数出（[[equal-multiplicities]]）。\(j<m\) 时，单次提升 \(W_j\to V_j\) 是不定号群到定号群的 theta 提升（[[descent-pairs]]、[[single-lift]]）。\(\mathrm U(p,q)\) 有紧 Cartan 子群，所以有离散序列，这正是这些形式的阿基米德分量；秩一酉群的 Cartan 分解与 \(\mathbb C^\kappa\) 上的极坐标用于估计实位处的 Bessel 函数（[[bessel-systems]]）。

## 出处

- Knapp 2002（实约化群，Cartan 分解）；Helgason 1978（Hermite 对称空间及其有界实现）。
- Lean（提交 `72fead10`）：`New/UpperBound/Objects/Rows.lean`（`New.Data.spaceY`、`New.Data.spaceW`、`New.Data.spaceY_gram_eq`、`New.Data.negCount_signsW`：\(W_j\) 恰有 \(m-j\) 个负号）；`New/UpperBound/Objects/Parameters.lean`（`New.Data.negCount_gridSigns`：\(Y_j\) 有 \(\lfloor(m-j)/2\rfloor\) 个负号）；`New/Spanning/Multiplicities/EqualMultiplicities.lean`（`New.Data.finrank_goodForms_inf_eigenPart_eq`）；`Lib/DiscreteSeries/Bruhat/ComplexPlace.lean`（秩一酉群的 Cartan 分解与极坐标）。
- Liu，*The Rhythm of Primes*，§15，定义 15.9 与命题 15.12，第 87–89 页；§23，定理 23.2，第 161 页。
