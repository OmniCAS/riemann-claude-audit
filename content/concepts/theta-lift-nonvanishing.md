## 陈述

设 \(E\) 是含 \(5040\) 次本原单位根的 CM 域，\(E^+\) 是其最大全实子域，带一组 Weil 数据：一个纯虚元、一个有限 idele 与一个分裂特征 \(\upsilon\)（[[weil-representation]]）。Hermite 空间在每个有限位都有正交规范标架。theta 提升用 Weil 表示中的数据 \(v\otimes F\)：\(v\) 是实位处 Fock 模型中的向量，\(F\) 是有限 adele 上的数据（[[global-theta-lift]]）。称 \(F\) 在开子群 \(J\) 处是**锐的**，如果它在一个有限位集 \(S_0\) 之外是真空，并且在 \(S_0\) 之外整的有限点 \(g\) 处，\(\langle F,\omega(g)F\rangle\) 在 \(J\cap K_0\) 上等于 \(\langle F,F\rangle\)、在其余处为 \(0\)（\(K_0\) 是标准格的稳定子）；它的**质量**是 \(c=\langle F,F\rangle/[K_0:J\cap K_0]\)。

**定理 1**（大秩时提升是单射）。设 \(S\)、\(T\) 是 \(E\) 上的 Hermite 空间，\(\operatorname{rk}T>2\operatorname{rk}S\)，实向量 \(v\) 是从类型 \(e\) 出发的一条边（例如两个相配参数的联合调和多项式），\(F\) 在 \(J\) 处是锐的。则 \(v\otimes F\) 给出的 theta 提升 \(\Theta\) 在 \(J\) 不变的 \(e\) 型形式上是单射，并且
\[
\langle\Theta y',\Theta y\rangle=A\,c\sum_\gamma\mathrm{mc}(\gamma)\,\langle y',R(\gamma)y\rangle ,
\]
其中 \(A\neq0\) 只依赖于空间与实数据，\(\gamma\) 跑遍 \(S_0\) 之外整的有限点模 \(K_0\) 的陪集，\(\mathrm{mc}(\gamma)\) 是 \(\gamma\) 改变真空矩阵系数的因子。

**定理 2**（提升到更大的定号群）。设 \(f\neq0\) 是标准定号空间的 \(\mathrm U(n)\) 上权为 \((\kappa,e)\) 的代数模形式（Weyl 模 \(\kappa\) 乘以行列式的 \(e\) 次幂），\(b\) 是 \(\mathrm U(1)\) 的自守特征，权为 \(a\le e\)，驯顺部分平凡，并设 \(s>n\)。则标准定号空间的 \(\mathrm U(n+s)\) 上有权为 \((\kappa',0)\) 的形式 \(f'\neq0\)，其中 \(\kappa'\) 的前 \(n\) 项与 \(\kappa\) 相同，第 \(n+1\) 项是 \(e-a\)，其余为 \(0\)；在 \(f\) 为球的每个分裂位 \(w\) 处 \(f'\) 也是球的，并且若 \(f\) 在 \(w\) 处的 Hecke 多项式是 \(P\)，则 \(f'\) 在 \(w\) 处有 Hecke 多项式 \(Q\)，把 \(Q\) 的根都乘以 \(\theta_*\) 后得到
\[
P\cdot\prod_{l=0}^{s-1}(X-\theta_l).
\]
这里 \(\theta_l\) 是代数 Hecke 特征 \(x\mapsto b(x/\bar x)\,\upsilon(x)^{-(n+s)}\,|x|^{(s-l)-(n+s)/2}\) 在 \(w\) 处一致化元上的值，\(\theta_*\) 是 \(x\mapsto b(x/\bar x)\,\upsilon(x)^{-s}\,|x|^{s/2}\) 在同一处的值。相邻两个 \(\theta_l\) 之比是 \(w\) 处剩余域的阶 \(q_w\)，所以新增的根是一个“串”。

## 证明的思路

定理 1 由 Rallis 内积公式得到（[[rallis-inner-product-formula]]）。把 \(\langle\Theta y',\Theta y\rangle\) 写成倍化空间 \(S\oplus S^-\) 上的 theta 积分；因为 \(2\operatorname{rk}S<\operatorname{rk}T\)，Siegel–Weil 公式在收敛范围内适用，把它换成沿 Lagrange 子空间的零项之和（[[lit-siegel-weil-convergent]]）。锐的数据使只有作为等距图像的 Lagrange 子空间有贡献，并把有限点切成陪集，在每个陪集上矩阵系数就是真空的系数乘以 \(\mathrm{mc}(\gamma)\)。单射性是 Rallis 的论证：若提升为零，则 \(v\) 的实矩阵系数与形式的卷积为零；\(v\) 是一条边时，这个卷积是形式的非零倍数，所以形式为零。

定理 2 取 \(S\) 为 \(\mathrm U(n)\) 的空间、\(T\) 为 \(\mathrm U(n+s)\) 的空间，条件 \(s>n\) 正是定理 1 的 \(\operatorname{rk}T>2\operatorname{rk}S\)；取 \(v\) 为联合调和多项式、有限数据为一个锐的数据，由定理 1 得 \(f'\neq0\)。Hecke 多项式的关系来自分裂位处 \(\mathrm{GL}\) 的不分歧 theta 对应对 Hecke 算子的转移；这一步这里只陈述。

### 与经典结果的关系

在稳定范围内整体 theta 提升非零，这是 Rallis 与 Li 的定理，可以由 theta 塔得到，也可以由 Rallis 内积公式得到（[[theta-towers-stable-range]]）。定理 1 只在 \(\operatorname{rk}T>2\operatorname{rk}S\)（Weil 的收敛范围）、对一个水平处锐的有限数据证明，不用 \(L\) 函数；它不涉及 Howe 对偶，不断言提升不可约，也不断言局部分量被唯一决定。定理 2 在构造 Galois 表示时代替了内窥转移：偶秩的形式先提升到奇秩，提升在分裂位处的 Satake 参数是原来的参数加上一串由 \(b\) 决定的数，这是 Blasius–Rogawski 与 Shin 的想法。

## 例子

\(n=1\)，\(s=2\)。\(f\) 是 \(\mathrm U(1)\) 上的形式，在分裂位 \(w\) 处的 Hecke 多项式是 \(P=X-\alpha\)。提升 \(f'\) 在 \(\mathrm U(3)\) 上，秩为奇数；把它在 \(w\) 处 Hecke 多项式的根乘以 \(\theta_*\) 后，三个根是 \(\alpha\)、\(\theta_0\) 与 \(\theta_1=q_w\theta_0\)。条件 \(s>n\) 也就是 \(3>2\cdot1\)，与定理 1 的秩条件一致。

## 在本问题中的作用

定理 1 用在定理 C 一侧。单次提升 \(W_j\to V_j\) 中 \(\operatorname{rk}W_j=r\)、\(\operatorname{rk}V_j=r+t=6r\)，远在 \(2r\) 之上，所以它对每个扭都是单射，Gram 形式由陪集级数给出（[[adjoint-theta-lift]]、[[single-lift]]）；\(\mathrm U(1)\) 的特征提升到定号的 \(\mathrm U(2z)\)（\(z\ge2\)）时，范数也由它算出，成为部分 Hecke \(L\) 值（[[character-lift-hecke-l]]）。定理 2 用在 Galois 一侧：它把定号酉群上偶秩的特征形式提升到奇秩，从而为一切秩的特征形式构造 Galois 表示，并把一个形式的 Galois 表示与它的提升的 Galois 表示区分开（[[galois-reps-definite-unitary]]）；这些 Galois 表示用于定理 C 的同余部分（[第 61 章](#/book/cg-lifts)）。

## 出处

- Rallis 1984（大秩时 theta 提升的单射性）；Li 1992（酉群的非零性与倍化）；Kashiwara–Vergne 1978（联合调和多项式）；Blasius–Rogawski 1993、Shin 2011（以提升到奇秩代替内窥转移的想法）；Harris–Soudry–Taylor 1993（特征可变的 theta 提升）；Howe 1989、Gan–Takeda 2016（Howe 对偶）。
- Lean（提交 `72fead10`）：`Lib/SiegelWeil/RallisInner/SharpData.lean`（`New.SiegelWeil.exists_petersson_formLift_eq_rallisSeries`：定理 1；`New.SiegelWeil.IsSharpFn.isSharp`、`New.SiegelWeil.isSharp_vacuumDatum_of_mul_eq_one`：锐的数据）；`Lib/GaloisRep/Main/ThetaLift.lean`（`New.exists_theta_lift_heckePoly`：定理 2）；`New/Determinant/Norms/AdjointThetaLift.lean`（`New.Data.singleLift_injective`）。
- Liu，*The Rhythm of Primes*，附录 B.21，定理 B.34 (c)，第 479 页；附录 B.23，第 480 页；§30，第 255–259 页。
