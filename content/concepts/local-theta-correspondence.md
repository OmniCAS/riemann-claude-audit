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

主线不用 Howe 对偶的全部内容（不可约与唯一），只用局部对应的两个具体部分。在实位处是离散序列的 theta 对应：若两个离散序列参数满足块规则（每一行与每一列或者带符号条件地配成对，或者落在两边秩之差留下的中间范围），就有一个联合调和多项式，它是沿层的子式之积，对两个群都是调和的最高权向量；它被第一个群的离散序列核投影后与自身的内积实部为正，并在第二个群的作用下生成一切投影后的多项式向量（Howe 的论证）。由此，这个联合调和多项式的 Fock 向量是两个类型之间的一条边：用它作数据的提升把一个类型的形式送到另一个类型的形式，两个方向都成立（[[weights-and-parameters]]、[[descent-pairs]]）。上面紧对偶对的例子是这一规则在两边都紧时的情形。在分裂位处用的是不分歧对应的算子形式：Hecke 多项式穿过提升时重新标度，并乘上一个 \(q\)-Pochhammer 因子，这个因子正是上面 Satake 参数中添上的那一段（[[hecke-operators]]）。

## 出处

- Howe 1979；howe-1989（阿基米德的 Howe 对偶）；Waldspurger 1990（\(p\ne2\)）；Gan–Takeda 2016（一切 \(p\) 进情形）；Kudla 1986（大 theta 的有限长度与首次出现）；Mœglin–Vignéras–Waldspurger 1987；Kashiwara–Vergne 1978（紧对偶对）；Mínguez 2008（第二型对偶对的显式对应）；Kudla 1996（不分歧对应的公式）。
- Lean（提交 `72fead10`）：`Lib/DiscreteSeries/Theta/BlockRule.lean`（`New.isBlockRule_iff_isMatch`）；`Lib/DiscreteSeries/Theta/LocalCorrespondence.lean`（`New.IsMatch.exists_isJointHarmonic`、`New.IsJointHarmonic.howe_argument`、`New.OscillatorPair.re_inner_integratedRep_pos`）；`Lib/Weil/Lift.lean`（`New.IsEdge`、`New.ParamsCorrespond.isEdge_jointHarmonic`）；`Lib/Weil/Unramified/HeckeTransfer.lean`（`New.SiegelWeil.hasHeckePolynomial_formLift`）。
- Liu，*The Rhythm of Primes*，附录 B.12，定理 B.24，第 468 页；附录 B.16，第 471 页；§15.2，第 81–82 页。
