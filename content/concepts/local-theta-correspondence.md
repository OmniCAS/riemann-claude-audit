## 定义

设 \(F\) 是局部域，\((G,G')\) 是对偶对，已取定使亚辛覆盖在 \(G\times G'\) 上分裂的数据，于是 Weil 表示 \(\omega\) 是 \(G\times G'\) 的光滑表示（[[reductive-dual-pairs]]、[[weil-representation]]；阿基米德情形改用 Harish-Chandra 模）。对 \(G\) 的不可约光滑表示 \(\pi\)，\(\omega\) 的最大 \(\pi\) 迷向商具有形式
\[
\omega\big/\textstyle\bigcap_{f\in\operatorname{Hom}_G(\omega,\pi)}\ker f\;\cong\;\pi\otimes\Theta(\pi),
\]
其中 \(\Theta(\pi)\) 是 \(G'\) 的光滑表示，称为 \(\pi\) 的**大 theta 提升**；\(\pi\) 不是 \(\omega\) 的商时 \(\Theta(\pi)=0\)。\(\Theta(\pi)\ne0\) 时它有有限长度，它的最大半单商记作 \(\theta(\pi)\)，称为**小 theta 提升**。

定理（Howe 对偶）。若 \(\Theta(\pi)\ne0\)，则 \(\theta(\pi)\) 不可约；并且 \(\theta(\pi_1)\cong\theta(\pi_2)\ne0\) 推出 \(\pi_1\cong\pi_2\)。

于是在 \(G\times G'\) 的不可约表示中，作为 \(\omega\) 的商出现的那些恰好构成一个双射 \(\pi\leftrightarrow\theta(\pi)\) 的图像，这就是**局部 theta 对应**（local theta correspondence）。一切都不分歧时（\(\psi\) 的导子、空间、特征都不分歧），\(\omega\) 有一个球向量，即一个自对偶格的特征函数；不分歧的 \(\pi\) 的提升仍然不分歧，Satake 参数可以显式算出。

## 例子

紧对偶对。在实数域上取 \(V\) 正定、\(\dim V=n\)，\(W\) 定号、\(\dim W=m\)。由 \((\mathrm{GL}_n,\mathrm{GL}_m)\) 对偶，Fock 模型中 \(U(n)\) 的类型是 \(\pi_\mu\otimes\det^{m/2}\)，\(\mu\) 是至多 \(\min(n,m)\) 行的分拆，与它配对的是 \(U(m)\) 的 \(\pi_\mu\otimes\det^{n/2}\)（在共轭与对偶的约定下）。所以 \(U(n)\) 的最高权为 \(\lambda\) 的表示能提升到 \(U(m)\)，当且仅当 \(\lambda-\tfrac m2(1,\dots,1)\) 的各坐标非负且非零坐标至多 \(m\) 个；\(m\ge n\) 时后一条件自动成立。例如 \(n=1\)：\(U(1)\) 的特征 \(s^{c}\) 能提升到 \(U(m)\) 当且仅当 \(c\ge m/2\)，提升是 \(\operatorname{Sym}^{c-m/2}\mathbb C^m\) 乘以一个行列式的幂。

分裂位。若 \(E\otimes F_v=F_v\times F_v\)，则 \(U(V)\cong\mathrm{GL}_n(F_v)\)、\(U(W)\cong\mathrm{GL}_m(F_v)\)，对偶对是第二型，Weil 表示实现在 \(\mathcal S(M_{n\times m}(F_v))\) 上，作用是左右乘法乘以行列式的特征。对 \(n\le m\) 与不分歧主序列 \(\pi\)（Satake 参数 \(\alpha_1,\dots,\alpha_n\)），\(\theta(\pi)\) 是不分歧的，参数是 \(\alpha_i\) 的逆，再添上长为 \(m-n\) 的一段 \(q^{(m-n-1)/2},q^{(m-n-3)/2},\dots,q^{-(m-n-1)/2}\)（相差由约定决定的不分歧扭）。添上的这一段就是 Arthur 参数中多出来的块 \(\mathbf 1\boxtimes S_{m-n}\)（[[iterated-theta-lifts]]）。

## 在本问题中的作用

对这条路线，局部理论在三处出现。第一，代码中稳定范围的提升定理断言：定号酉群 \(U(n)\) 的自守表示有到 \(U(d)\) 的提升，在每个分裂位处两边的局部分量之间有一个来自 Weil 表示的非零映射（[[theta-lift-nonvanishing]]）。这只说 \(\pi_v\otimes\pi'_v\) 是 \(\omega_v\) 的商，比 Howe 对偶的全部内容（不可约与唯一）弱。它的无穷位条件是对最高权的每个坐标 \(\lambda_i\) 都有 \(d+m_W\le2\lambda_i\)（\(m_W\) 是分裂特征在无穷处的指数），与上面紧对偶对的条件相符 {{status:code-review}}。第二，记录的构造用到不分歧的 Howe 对偶来分离泛函（[[separation-of-functionals]]）。第三，沿链的 seesaw 恒等式在分裂位处归结为 \((\mathrm{GL}_a,\mathrm{GL}_b)\) 的线性模型中的局部恒等式（[[seesaw-along-chain]]）。阿基米德的 Howe 对偶与多项式上的 Howe 对偶作为文献定理出现在形式化的文献中（[[lit-archimedean-howe-duality]]、[[lit-howe-duality-polynomial]]）。

## 出处

- Howe 1979；howe-1989（阿基米德的 Howe 对偶）；Waldspurger 1990（\(p\ne2\)）；Gan–Takeda 2016（一切 \(p\) 进情形）；Kudla 1986（大 theta 的有限长度与首次出现）；Mœglin–Vignéras–Waldspurger 1987；Kashiwara–Vergne 1978（紧对偶对）；Mínguez 2008（第二型对偶对的显式对应）；Kudla 1996（不分歧对应的公式）。
- paper-jaswal-zenodo §5.3（稳定范围的提升与分裂位处来自 Weil 表示的非零映射）；paper-adriazola-route §4.7（seesaw 中 \((\mathrm{GL}_a,\mathrm{GL}_b)\) 的 Howe 对偶）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean`（`TLiftK`，对每个坐标的权条件 \(d+m_W\le2\lambda_i\)）。
