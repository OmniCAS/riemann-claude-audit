## 定义

设 \(E/F\) 是 CM 扩张，\((V,h)\) 是 \(E\) 上的 Hermite 空间，\(L\subset V\) 是 Hermite 格（[[hermitian-lattices]]）。对 \(F\) 的有限位 \(v\)，记 \(L_v=L\otimes_{\mathcal O_F}\mathcal O_{F_v}\)。两个格 \(L,M\) 属于同一个**亏格**（genus），如果对每个有限位 \(v\) 有 \(g_v\in U(V)(F_v)\) 使 \(g_vL_v=M_v\)；属于同一个**类**（class），如果有 \(g\in U(V)(F)\) 使 \(gL=M\)。\(L\) 的**自同构群**是 \(\mathrm{Aut}(L)=\{g\in U(V)(F):gL=L\}\)。亏格中类的个数称为 \(L\) 的**类数**。同一亏格中的格同时整或同时幺模。\(U(V)\) 是有理簇，由弱逼近，\(U(V)(F)\) 在每个 \(U(V)(F_v)\) 中稠密；而 \(\operatorname{Stab}(L_v)\) 是开子群，所以对每个 \(v\)，定义中的 \(g_v\) 可以取成一个整体等距 \(g\in U(V)(F)\)（依赖于 \(v\)）。因此两个格同亏格，当且仅当在每个局部化上它们相差一个整体等距。

命题。(a) 令 \(K_L=\prod_v\operatorname{Stab}(L_v)\subset U(V)(\mathbb A_{F,f})\)，它是开紧子群。映射 \(g\mapsto gL\)（\((gL)_v=g_vL_v\)）诱导双射
\[
U(V)(F)\backslash U(V)(\mathbb A_{F,f})/K_L\ \xrightarrow{\ \sim\ }\ \{L\ \text{的亏格中的类}\},
\]
并且 \(U(V)(F)\cap gK_Lg^{-1}=\mathrm{Aut}(gL)\)。

(b) 若 \(V\) 全定，则 \(\mathrm{Aut}(L)\) 是有限群，\(L\) 的亏格只有有限多个类。

## 证明

(a)：格由它的局部化决定，\(L=V\cap\bigcap_vL_v\)；反过来，几乎处处等于 \(L_v\) 的一族局部格 \((M_v)\) 来自唯一的格。所以 \(gL\) 是格，并且按定义属于 \(L\) 的亏格。若 \(M\) 属于亏格，取 \(g_v\) 使 \(g_vL_v=M_v\)；几乎所有 \(v\) 处 \(M_v=L_v\)，可取 \(g_v\in\operatorname{Stab}(L_v)\)，于是 \(g=(g_v)\in U(V)(\mathbb A_{F,f})\)，\(gL=M\)。\(gL=g'L\) 当且仅当 \(g^{-1}g'\in K_L\)，\(gL\) 与 \(\gamma gL\) 同类；稳定子的等式由定义读出。

(b)：把 \(h\) 乘以一个正整数不改变酉群、自同构群、亏格与类，所以不妨设 \(L\) 是整的。\(V\) 全定时 \(\operatorname{Tr}_{E/\mathbb Q}h(x,x)\) 是 \(L\) 上的正定整二次型，\(\mathrm{Aut}(L)\) 保持它与 \(L\)，所以是有限群。类数有限是 Minkowski 约化：亏格中每个格都含 \(n\) 个线性无关的向量，它们的 Hermite 内积在每个嵌入下有统一的上界（[[successive-minima]]）；整的、有界的 Gram 矩阵只有有限多个，而格夹在这些向量张成的子格与它的对偶之间，选择也只有有限多种。∎

## 例子

\(E=\mathbb Q(i)\)，\(L=\mathbb Z[i]^n\)，\(h=\sum x_k\bar y_k\)。\(h(x,x)=1\) 的向量恰是只有一个坐标为单位 \(\pm1,\pm i\)、其余为 \(0\) 的 \(4n\) 个向量，\(\mathrm{Aut}(L)\) 置换它们，所以 \(\mathrm{Aut}(L)\) 是以 \(\{\pm1,\pm i\}\) 为非零元的单项矩阵群，阶为 \(4^nn!\)。

当 \(n\le4\) 时 \(L\) 的亏格只有一类。设 \(M\) 属于这个亏格，\(B=\operatorname{Re}h\)。由 \(\operatorname{Re}h(x,iy)=\operatorname{Im}h(x,y)\)，\(M\) 关于 \(B\) 的 \(\mathbb Z\) 对偶就是 \(M^\sharp=M\)，所以 \((M,B)\) 是秩 \(2n\le8\) 的正定幺模 \(\mathbb Z\) 格；它在 \(2\) 处与 \(L\) 局部等距，含 \(B(x,x)\) 为奇数的向量。秩不超过 \(8\) 的奇幺模正定格只有 \(\mathbb Z^{2n}\)。乘以 \(i\) 是 \(\mathbb Z^{2n}\) 的正交变换 \(J\)，\(J^2=-1\)：它是带符号的置换矩阵，把坐标两两配对，所有这样的 \(J\) 在 \(\mathrm O(\mathbb Z^{2n})\) 中共轭。而 \(h(x,y)=B(x,y)+iB(x,Jy)\) 由 \(B\) 与 \(J\) 决定，所以 \(M\cong L\)。

## 在本问题中的作用

由 (a)，定酉群的类集就是一个亏格中的格类，类的稳定子就是格的自同构群；主线的代数模形式是这些类上的函数，定空间上的积分是按稳定子阶的倒数加权的类和（[[automorphic-forms-definite-unitary]]）。(b) 的有限性在主线中以两种形式出现。一是定性的：对全定空间，有限层下类有限、稳定子有限，证明用 Mahler 判别法与短基，与上面的 Minkowski 约化是同一个思路。二是定量的：标准格 \(\mathcal O_E^n\) 的亏格中类的个数有一个显式的粗糙上界。一个类由它的格的一组短基的 Gram 矩阵与基变换的一个有理逼近决定，两者都是元素有界的整矩阵，计数即得上界；这个上界进入复合提升的阿基米德大小的估计（[[archimedean-size]]）。

## 出处

- Shimura 1964（Hermite 格的亏格与类）；O'Meara 1963（二次型格的亏格、类与类数有限）；Conway–Sloane 1999（秩不超过 \(8\) 的奇幺模格）。
- Lean（提交 `72fead10`）：`Lib/Adelic/Reduction/DefiniteClassSums.lean`（`New.Space.mahler_criterion`、`New.Space.hasFiniteType_of_isLevel`）；`Lib/Adelic/Hecke/Basic.lean`（`New.classSum`：按 \(1/\#(\Gamma\cap gKg^{-1})\) 加权的类和）；`Lib/Adelic/Hecke/ClassSums.lean`（`New.HasFiniteType`）；`New/UpperBound/Size/ClassCount.lean`（`New.Space.card_stdClasses_le`：标准格的亏格中类的个数的上界；`New.Space.stdClasses_eq_of_gram_eq`）。
- Liu，*The Rhythm of Primes*，附录 B.14，第 469 页；§20，命题 20.1，第 137 页。
