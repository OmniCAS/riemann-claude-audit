## 陈述

设 \(E/F\) 是 CM 扩张，\(V\) 是 \(m\) 维 Hermite 空间，\(G_n=U(W_n)\) 是 \(2n\) 维分裂斜 Hermite 空间的酉群（无穷处为 \(U(n,n)\)），\(\omega\) 是 \(U(V)\times G_n\) 在 \(\mathcal S(V^n(\mathbb A))\) 上的 Weil 表示（[[weil-representation]]、[[reductive-dual-pairs]]）。对 \(\phi\in\mathcal S(V^n(\mathbb A))\)，令
\[
I(g,\phi)=\int_{[U(V)]}\theta(g,h;\phi)\,dh,\qquad \theta(g,h;\phi)=\sum_{x\in V^n(F)}\bigl(\omega(g,h)\phi\bigr)(x),
\]
测度规范化为 \([U(V)]\) 的总体积为 \(1\)；令 \(E(g,s,\Phi_\phi)\) 是由 \(\Phi_\phi(g)=(\omega(g)\phi)(0)\) 延拓成的标准截面的 Siegel Eisenstein 级数，\(s_0=\tfrac{m-n}2\)（[[siegel-eisenstein-series]]）。

定理（Siegel–Weil 公式，各向异性情形）。设 \(V\) 各向异性，例如全定号。则 \(E(g,s,\Phi_\phi)\) 在 \(s_0\) 处全纯，并且
\[
E(g,s_0,\Phi_\phi)=\kappa\,I(g,\phi),\qquad \kappa=\begin{cases}1,&n<m,\\2,&m\le n.\end{cases}
\]

\(m>2n\) 时两边都绝对收敛，这是 Weil 的定理；\(n<m\le2n\) 时由 Ichino 证明，\(m\le n\) 时由 Yamana 证明（Eisenstein 级数需要延拓，theta 积分仍然收敛，因为 \(V\) 各向异性）。\(V\) 各向同性时有正则化的形式（Kudla–Rallis 的首项与第二项恒等式，对酉群见 Ichino 与 Gan–Qiu–Takeda）。

证明的思路（收敛范围）。两边作为 \(\phi\) 的函数都是 \(U(V)(\mathbb A)\) 不变的，并且只通过 \(\Phi_\phi\) 依赖于 \(\phi\)：\(\mathcal S(V^n(\mathbb A))\) 的 \(U(V)(\mathbb A)\) 余不变量嵌入退化主序列，这是 Rallis 的定理。两边都是 \(G_n\) 上的自守形式，比较沿各个抛物子群的常数项，它们相同，于是差是尖形式；再由这个差所在的表示（\(I(s_0,\chi_V)\) 的商）不可能是尖的，得到差为零。\(\kappa=2\) 的来源在最简单的边界情形可以直接看到：例如 \(n=m=1\) 时 \(s_0=0\)，Eisenstein 级数沿 Siegel 抛物子群的常数项是 \(\Phi_\phi+M(0)\Phi_\phi=2\Phi_\phi\)，而 theta 积分的常数项是 \(\Phi_\phi\)；一般的 \(n\) 时这个常数项有 \(n+1\) 项。

经典的特例是 Siegel 公式。设 \(L\) 是正定的整格，\(L_1,\dots,L_h\) 是它的亏格中的类，则
\[
\frac{\sum_i\theta_{L_i}/|O(L_i)|}{\sum_i1/|O(L_i)|}=E_{\mathrm{gen}(L)},
\]
右边是一个 Eisenstein 级数，它的 Fourier 系数是局部表示密度之积。分母就是亏格的质量（[[siegel-mass-formula]]）。

## 例子

\(\mathbb Z^4\)（\(Q(x)=x\cdot x\)）的亏格只有一个类，\(|O(\mathbb Z^4)|=2^4\cdot4!=384\)，Siegel 公式就是 \(\theta^4\) 等于 \(\Gamma_0(4)\) 上权 \(2\) 的 Eisenstein 级数，即 Jacobi 四平方定理 \(r_4(n)=8\sum_{d\mid n,\,4\nmid d}d\)；例如 \(r_4(3)=32\)。\(E_8\) 的亏格也只有一个类，所以 \(\theta_{E_8}=E_4\)（[[theta-series]]）。

酉的边界情形 \(m=n=1\)：\(E=\mathbb Q(i)\)，\(V=E\) 正定，格 \(\mathbb Z[i]\) 的亏格只有一个类。\(\kappa=2\)，theta 积分就是 \(\theta_{\mathbb Z[i]}=\sum_xq^{|x|^2}\)，而常数项为 \(2\) 的 Eisenstein 级数除以 \(2\) 是 \(1+4\sum_n\bigl(\sum_{d\mid n}\chi_{-4}(d)\bigr)q^n\)。两边一致，得到 \(r_2(n)=4\sum_{d\mid n}\chi_{-4}(d)\)，例如 \(r_2(65)=16\)。

## 在本问题中的作用

Siegel 公式说，一个亏格的平均表示数由局部数据决定：这是“局部决定整体”的典型，也是 theta 级数与 Eisenstein 级数之间最基本的联系。

主线只用收敛范围（Weil 的定理，\(m>2n\)），并在它需要的形式下证明：基域是含 \(5040\) 次本原单位根的 CM 域，一边是 \(n\) 个双曲平面之和，另一边是秩 \(m\) 的空间，两边在每个有限位都幺模，Eisenstein 级数写成沿 Lagrange 子空间的零项之和（[[lit-siegel-weil-convergent]]）。它有三个用处。其一，对倍化空间用它得到倍化恒等式与 Rallis 内积公式，由此算出 theta 提升的范数、提升的单射性，以及 Hecke \(L\) 值作为 \(\mathrm U(1)\) 特征的提升的范数平方（[[rallis-sharp-data]]、[[adjoint-theta-lift]]、[[character-lift-hecke-l]]）。其二，对一个双曲平面与定号空间用它，得到上面 Siegel 公式的 Hermite 形式：表示一个全正数的向量的类和等于质量乘以一个显式的阿基米德因子与局部密度；在定理 B 的主项中它用作上界，把对有理点的和换成有限位处球面上的积分，它也给出相邻秩的质量之比（[[energy-estimate]]、[[siegel-mass-formula]]）。其三，伪提升一节用沿 Lagrange 子空间的零项计算 theta 提升的常数项（[[false-lifts]]）。

## 出处

- Siegel 1935（Siegel 公式）；Weil 1965（收敛范围的 Siegel–Weil 公式）；Rallis 1984、1987（余不变量与退化主序列）；Kudla–Rallis 1988、1994（正则化的首项恒等式）；Ichino 2004、2007（酉群）；Yamana 2011（奇异的情形，\(m\le n\)）；Gan–Qiu–Takeda 2014（第二项恒等式）；Braun 1941（Hermite 型的 Siegel 公式）；Grosswald 1985（四平方定理）。
- Lean（提交 `72fead10`）：`Lib/SiegelWeil/Formula/WeilRange.lean`（`New.SiegelWeil.siegel_weil`）；`Lib/SiegelWeil/OneVector/SiegelClassSum.lean`（`New.SiegelWeil.siegel_weil_one_vector`、`New.classSum_eq_mul_normDensity`、`New.abs_log_mass_ratio_sub_le`）；`Lib/SiegelWeil/RallisInner/Doubling.lean`（`New.SiegelWeil.integral_conj_theta_mul_theta`）；`New/Spanning/MainTerm/SiegelTopBound.lean`。
- Liu，*The Rhythm of Primes*，附录 B.18，定理 B.30 与 B.31，第 473–474 页；§28.4，第 222 页。
