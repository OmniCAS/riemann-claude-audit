## 定义

设 \(E/F\) 是 CM 扩张，\(F\) 全实，\(f=[F:\mathbb Q]\)（[[cm-fields]]）。\(E\) 上的 Hermite 空间 \((V,h)\)（[[hermitian-spaces]]）称为**全定的**（totally definite），如果在 \(F\) 的每个实位上 \(h\) 是定号的，即符号差为 \((n,0)\) 或 \((0,n)\)。这时
\[
U(V)(F\otimes_{\mathbb Q}\mathbb R)\cong U(n)^f
\]
是紧群，\(U(V)\) 称为**全定酉群**。标准空间 \(E^n\)，\(h=\sum_ix_i\bar y_i\)，是全定的。

定理。设 \(V\) 全定，\(U=U(V)\)，\(K_f\subset U(\mathbb A_{F,f})\) 是开紧子群。

(a) \(U(F)\) 在 \(U(\mathbb A_{F,f})\) 中离散；对每个 \(g\)，\(\Gamma_g=U(F)\cap gK_fg^{-1}\) 是有限群。

(b) 类集 \(U(F)\backslash U(\mathbb A_{F,f})/K_f\) 是有限集。

(c) 取类的代表 \(g_1,\dots,g_c\)，\(\Gamma_i=\Gamma_{g_i}\)，则
\[
U(F)\backslash U(\mathbb A_F)/K_f\ \cong\ \bigsqcup_{i=1}^c\Gamma_i\backslash U(F\otimes\mathbb R),
\]
是紧群被有限群所商的有限个拷贝之并。

命题 1（奇偶性）。若 \(E/F\) 在每个有限位都不分歧，则 \(f\) 是偶数。

命题 2。设 \(q\neq d\) 是 \(\equiv3\pmod4\) 的素数，\(E\) 是含 \(\sqrt{-q}\) 与 \(\sqrt{-d}\) 的交换数域，\(E^+\) 是它的最大全实子域。则 \(E/E^+\) 在每个有限位都不分歧。

## 证明

(a)：\(F\) 在 \(\mathbb A_F\) 中离散，所以 \(U(F)\) 在 \(U(\mathbb A_F)\) 中离散；\(U(F\otimes\mathbb R)\) 紧，所以投影到 \(U(\mathbb A_{F,f})\) 后仍离散。离散子群与紧集 \(gK_fg^{-1}\) 的交是有限的。(b) 是约化群的类数有限定理（见出处）；对格的稳定子，也可以像 [[genus-and-class]] 中那样用 Minkowski 约化直接证明。(c)：\(U(\mathbb A_F)=\bigsqcup_iU(F)\,g_i\,U(F\otimes\mathbb R)K_f\)，第 \(i\) 块模去 \(U(F)\) 与 \(K_f\) 后就是 \(\Gamma_i\backslash U(F\otimes\mathbb R)\)。

命题 1：设 \(\eta=\prod_v\eta_v\) 是 \(E/F\) 的二次特征（[[global-class-field-theory]]）。\(\eta(-1)=1\)。在每个实位上 \(E_v=\mathbb C\)，\(\eta_v\) 是符号函数，\(\eta_v(-1)=-1\)；在不分歧的有限位上 \(\eta_v\) 在单位上平凡，\(\eta_v(-1)=1\)。所以 \((-1)^f=1\)。

命题 2：\(E\) 交换，复共轭 \(c\) 在 Galois 群中居中，\(E/E^+\) 在 \(p\) 之上分歧当且仅当 \(c\) 属于惯性群 \(I_p(E/\mathbb Q)\)。设 \(E\subset\mathbb Q(\zeta_N)\)，\(N=p^kN'\)，\(p\nmid N'\)。由分圆域的分解律，\(I_p\) 由 \(\sigma_a\)（\(a\equiv1\pmod{N'}\)）在 \(E\) 上的限制组成（[[cyclotomic-fields]]）。若 \(p\neq q\)，这样的 \(a\equiv1\pmod q\)，\(\sigma_a(\sqrt{-q})=(a/q)\sqrt{-q}=\sqrt{-q}\)，而 \(c(\sqrt{-q})=-\sqrt{-q}\)，所以 \(c\notin I_p\)。若 \(p=q\)，对 \(\sqrt{-d}\) 作同样的论证。∎

## 例子

\(E=\mathbb Q(\sqrt{-3},\sqrt{-23})\)，\(E^+=F=\mathbb Q(\sqrt{69})\)，\(f=2\)。由命题 2，\(E/F\) 在有限位都不分歧：\(3\) 在 \(E\) 与 \(F\) 中的分歧指数都是 \(2\)，\(23\) 也是，\(2\) 在两者中都不分歧（[[prime-splitting-ramification]]）。标准空间 \(E^n\) 的酉群满足 \(U(F\otimes\mathbb R)\cong U(n)\times U(n)\)。另一个例子是 \(E=\mathbb Q(\zeta_{12})=\mathbb Q(\sqrt{-1},\sqrt{-3})\) 在 \(F=\mathbb Q(\sqrt3)\) 上。命题 2 的论证照样适用，只是在 \(p=3\) 处用 \(\sqrt{-1}\) 代替 \(\sqrt{-d}\)：模 \(4\) 余 \(1\) 的 \(a\) 固定 \(i\)，而 \(c(i)=-i\)。直接看分歧指数也一样：\(2\) 在 \(\mathbb Q(\sqrt{-3})\) 中不分歧，在 \(\mathbb Q(i)\) 与 \(\mathbb Q(\sqrt3)\) 中分歧，所以在 \(E\) 与 \(F\) 中的分歧指数都是 \(2\)；\(3\) 同理。反过来，\(f=1\) 时命题 1 说 \(E/\mathbb Q\) 必在某个素数处分歧，这与 Minkowski 定理“\(\mathbb Q\) 的非平凡扩张都有分歧素数”一致（[[minkowski-convex-body]]）。

## 在本问题中的作用

这条路线的提升链只用全定酉群 \(U(X_j)\)（[[iterated-theta-lifts]]）。由 (c)，\(U(X_j)\) 上的自守形式由有限多个类上的向量决定，群上的积分是按 \(1/|\Gamma_i|\) 加权的有限和，于是一次 theta 提升是可以写出来的矩阵（[[automorphic-forms-definite-unitary]]、[[column-chain]]）。在这样的群上 theta 积分是有限和，没有收敛问题；Siegel–Weil 公式在这里把有限和等同于 Eisenstein 级数的值，收敛的问题都留在 Eisenstein 级数一侧（[[global-theta-lift]]、[[lit-siegel-weil-convergent]]）。路线取 CM 扩张 \(E/F\) 在一切有限位不分歧；宿主域含 \(\sqrt{-q}\) 与 \(\sqrt{-d}\)，\(q\equiv d\equiv3\pmod4\)，由命题 2 满足这一条件，由命题 1 它的最大全实子域的次数是偶数，与 \([E^+:\mathbb Q]=2n\) 一致（[[host]]）。这个条件使幺模格在每个有限位上局部唯一，质量公式不含局部修正因子（[[siegel-mass-formula]]）。

## 出处

- Borel 1963（理想元群的类数有限）；Gross 1999（定号群上的代数模形式，类集与有限稳定子）；Shimura 1964（酉群的算术）。
- paper-adriazola-route §4.7（提升塔中的群是定号的，自守形式是框架上多项式函数的有限向量，周期积分化为对类的有限和）。
- alpoge-lean-archive：`src/Formalism/LocalRingCardinality/DataSpaces.lean`（`CMData`：要求 `IsCMUnram`；`HSpace.IsDefinite`；`Spaces` 中 `X_def`）；`src/Formalism/HermitianLattices/StatementMass.lean`（`IsCMUnram`）；`src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/FiniteClassSetHermitianUnitaryOpenLevel.lean`（`exists_finset_classes`：任意开子群下类集有限）。
