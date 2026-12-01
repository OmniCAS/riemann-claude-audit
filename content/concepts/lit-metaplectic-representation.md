## 陈述

设 \((\mathbb W,\langle\,,\rangle)\) 为局部域上的辛空间，\(H(\mathbb W)=\mathbb W\times F\) 为 Heisenberg 群，\(\psi\) 为非平凡加法特征（[[weil-representation]]、[[reductive-dual-pairs]]、[[local-theta-correspondence]]）。经典的结果有下面五条。

**定理 1**（Stone–von Neumann）。中心特征为 \(\psi\) 的 \(H(\mathbb W)\) 的不可约酉表示（非阿基米德时为光滑表示）存在，并且在同构下唯一。

**定理 2**（Weil 表示）。辛群作用在 \(H(\mathbb W)\) 上并固定中心，由定理 1 它在这个表示上射影地作用；在亚辛二重覆盖 \(\mathrm{Mp}(\mathbb W)\) 上这成为真表示 \(\omega_\psi\)。实的情形实现在 \(L^2(\mathbb R^m)\) 上，保持 Schwartz 空间，Lie 代数经二次微分算子作用；Gauss 函数 \(e^{-\pi|x|^2}\) 是极大紧子群的特征向量，特征值 \(c\) 满足 \(c^2\det(\text{全纯部分})=1\)。

**定理 3**（酉对偶对上的分裂；Kudla）。设 \(E/F\) 是二次扩张，\(X\) 是 Hermite 空间，\(W\) 是斜 Hermite 空间，\(\chi_X,\chi_W\) 是 \(E^\times\)（整体时为 \(\mathbb A_E^\times/E^\times\)）的特征，在 \(F^\times\) 上的限制分别是 \(\eta_{E/F}^{\dim X}\) 与 \(\eta_{E/F}^{\dim W}\)。则亚辛覆盖在 \(\mathrm U(X)\times\mathrm U(W)\) 上分裂，得到 Weil 表示；\(W=Y\oplus Y'\) 分裂时，在 Schrödinger 模型中 Levi 的作用是 \(\omega(m(a))\varphi(x)=\chi_X(\det a)\,|\det a|_E^{\dim X/2}\,\varphi(xa)\)。

**定理 4**（整体 Weil 表示与 theta 分布；Weil）。在数域上，局部 Weil 表示的限制张量积是 adelic 的 Weil 表示；在 Schrödinger 模型中，theta 分布 \(\varphi\mapsto\sum_{x\in X(F)}\varphi(x)\) 在有理点下不变。

**定理 5**（多项式 Howe 对偶）。\(\mathrm{GL}_n(\mathbb C)\times\mathrm{GL}_{n'}(\mathbb C)\) 在 \(\mathbb C[M_{n\times n'}]\) 上的作用分解为 \(\bigoplus_\lambda V_\lambda\otimes V'_\lambda\)，\(\lambda\) 跑遍长度不超过 \(\min(n,n')\) 的分划，每个恰出现一次。

### 主线所用的形式

主线在 CM 域 \(E\) 上为酉对偶对自己构造 adelic 的 Weil 表示，只证明所需的部分（[[weil-in-lib]]）。\(E\) 含足够多的单位根，带一个分裂特征与一个自对偶的秩一格。(a) Heisenberg 群换成局部紧交换群上的 Heisenberg 余循环与一个“真空”：实位处是 Gauss 函数，有限位处是一个自对偶格的示性函数乘以一个半特征。满足一个再生公式的可积函数构成带不可约 Heisenberg 表示的 Banach 空间，Schur 引理成立；这代替了定理 1。(b) 不取极化：实位处用 Fock 模型，向量是对真空的可积系数，乘积法则不经过 Schrödinger 模型证明，分裂由真空的矩阵系数固定，有限余循环的符号来自一个模 \(4\) 的同余，所以不需要亚辛覆盖；Schrödinger 模型与混合模型中抛物子群的公式是证明出来的，而不是定义。(c) theta 泛函由真空的 theta 级数给出存在，由 Schur 引理在相差常数的意义下唯一，并且不依赖于从标准空间搬运它所用的群元（Landherr 定理，[[lit-hermitian-hasse-principle]]）；这是定理 4 的形式。(d) Fock 模型与经典 theta 函数的对照，以及子格的 theta 函数由主极化的 theta 函数的平移张成。(e) CM theta 函数与有限 Weil 表示上的 Galois 作用；定号空间之间模一个理想的 theta 核及其 seesaw 恒等式；实位处离散序列的 theta 对应，其中只证明定理 5 中用到的重数一部分。

## 例子

\(m=1\)，\(\mathrm{Sp}_2(\mathbb R)=\mathrm{SL}_2(\mathbb R)\)。极大紧子群 \(\mathrm{SO}(2)\) 中的旋转 \(k_\theta\) 的全纯部分是 \(e^{i\theta}\)，所以定理 2 的条件 \(c^2e^{i\theta}=1\) 给出 \(c=\pm e^{-i\theta/2}\)：Gauss 函数 \(e^{-\pi x^2}\) 是权 \(\tfrac12\) 的向量，符号 \(\pm\) 正是 \(k_\theta\) 在二重覆盖中的两个提升。\(\theta=\pi\) 时 \(k_\pi=-1\)，两个提升给出 \(c=\pm(-i)\)，平方为 \(-1\)，与 \(c^2\cdot(-1)=1\) 一致。

定理 5 在 \(n=2\)、\(n'=1\) 时：\(\mathbb C[x_1,x_2]\) 的 \(k\) 次齐次部分是 \(\mathrm{Sym}^k\mathbb C^2\otimes(t\mapsto t^k)\)，不同的 \(k\) 给出互不同构的对，这是最简单的 Howe 对偶。

## 在本问题中的作用

Weil 表示是主线中一切 theta 提升的来源。\(E\) 的 Weil 数据（一个纯虚元、一个有限 idele 与一个分裂特征）在 [[weil-data-e]] 中取定，真空在 Weil 表示下的展开给出整真空（[[integral-vacuum]]）。在定理 A 一侧，定号空间之间的 theta 核模一个理想满足形式律与 seesaw 恒等式，CM theta 函数上的 Galois 作用给出 theta 核的导数的共轭（[[definite-theta-kernels]]、[[gauge]]、[[jet-conjugates]]），seesaw 恒等式的展开在混合模型中计算（[[seesaw-identity]]）。在定理 C 一侧，实位处的 Fock 模型与离散序列的 theta 对应给出单次提升的实数据（[[descent-pairs]]），Rallis 内积公式与交换恒等式都在这个 Weil 表示中计算（[[rallis-sharp-data]]、[[exchange-identity]]）。

## 出处

- Weil 1964（亚辛表示；theta 分布在有理点下的不变性）；Stone 1930、von Neumann 1931；Kudla 1994（酉对偶对上的分裂）；Mœglin–Vignéras–Waldspurger 1987；Howe 1989（不变量理论与 Howe 对偶）；Kashiwara–Vergne 1978（联合调和多项式）；Shimura 1976（CM theta 函数上的 Galois 作用）；Mumford 1983（theta 函数）；Lion–Vergne 1980（Weil 表示的例子）。
- Lean（提交 `72fead10`）：`Lib/Weil/Construction/HeisenbergModel.lean` 与 `Lib/Weil/Construction/WeilOperators.lean`（Heisenberg 余循环、真空与 Schur 引理；不经过 Schrödinger 模型的乘积法则）；`Lib/Weil/Construction/AdelicRepresentation.lean` 与 `Lib/Weil/Construction/CanonicalTheta.lean`（`New.Space.exists_isThetaFunctional`、`New.Space.theta_omega_eq_of_mapsTo_ratVectors`）；`Lib/Weil/Construction/ThetaDictionary.lean`；`Lib/Weil/Construction/FourierInversion.lean`（`New.Space.fourier_inversion`）；`Lib/Weil/MixedModel/ThetaInvariance.lean`（Schrödinger 模型与混合模型，theta 泛函在有理点下不变）；`Lib/Weil/Fock/OscillatorPair.lean`（\(\mathrm U(p,q)\) 的 Bargmann–Fock 模型）；`Lib/Weil/DualPair/GaloisLaw.lean`；`Lib/Weil/DualPair/KernelLaws.lean`；`Lib/DiscreteSeries/Theta/FockJointHarmonics.lean`（Howe 对偶中用到的重数一部分）。
- Liu，*The Rhythm of Primes*，附录 B.10，第 467 页；附录 B.8，定理 B.18，第 464 页（分裂特征）；§17，第 98–102 页。
