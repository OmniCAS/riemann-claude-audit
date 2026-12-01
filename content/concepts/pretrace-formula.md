## 内容

Poincaré 级数的 Gram 矩阵都按同一个程序计算：把其中一个级数换成它的定义，把求和与积分合并（**展开**，unfolding），再按双陪集整理剩下的项。单位陪集给出主项，其余给出轨道积分。这一页先在经典情形、再在一般情形写出这个程序，并说明它属于哪些迹公式。

### Petersson 内积与 Poincaré 级数

对 \(\Gamma=\mathrm{SL}_2(\mathbb Z)\) 上权 \(k\) 的尖点形式 \(f,g\)（[[modular-forms]]），**Petersson 内积**是 \(\langle f,g\rangle=\int_{\Gamma\backslash\mathbb H}f(z)\overline{g(z)}\,y^k\,\frac{dx\,dy}{y^2}\)；Hecke 算子对它自伴，所以尖点形式有一组正交的特征形式基。用 adèle 的语言，它是 \(G(F)\backslash G(\mathbb A_F)\) 模中心上的 \(L^2\) 内积（[[automorphic-forms-adelic]]）。对偶数 \(k\ge4\) 与 \(m\ge1\)，**Poincaré 级数**
\[
P_m(z)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}j(\gamma,z)^{-k}e(m\gamma z),\qquad j(\gamma,z)=cz+d,\quad e(w)=e^{2\pi iw}
\]
绝对收敛，是尖点形式；\(\Gamma_\infty\) 是 \(\infty\) 的稳定子群。

命题 1（Petersson）。对权 \(k\) 的尖点形式 \(f=\sum_na_f(n)e(nz)\)，\(\langle f,P_m\rangle=\frac{\Gamma(k-1)}{(4\pi m)^{k-1}}\,a_f(m)\)。

证明。由 \(f(\gamma z)=j(\gamma,z)^kf(z)\) 与 \(\operatorname{Im}\gamma z=y/|j(\gamma,z)|^2\)，被积函数是 \(\sum_\gamma f(\gamma z)\overline{e(m\gamma z)}(\operatorname{Im}\gamma z)^k\) 乘以不变测度。对 \(\Gamma_\infty\backslash\Gamma\) 的求和与 \(\Gamma\backslash\mathbb H\) 上的积分合起来，是 \(\Gamma_\infty\backslash\mathbb H=\{0\le x\le1,\ y>0\}\) 上的积分：
\[
\langle f,P_m\rangle=\int_0^\infty\int_0^1f(x+iy)\,e(-mx)\,e^{-2\pi my}\,y^{k-2}\,dx\,dy=a_f(m)\int_0^\infty e^{-4\pi my}y^{k-2}\,dy.
\]
∎

对 \(f=P_n\) 做同样的展开，\(P_n\) 的各项按双陪集 \(\Gamma_\infty\backslash\Gamma/\Gamma_\infty\) 整理，双陪集由 \(c\ge0\) 与 \(d\bmod c\) 标记：单位陪集 \(c=0\) 给出 \(\delta_{mn}\)，其余给出 Kloosterman 和 \(S(m,n;c)=\sum_{x\bmod c}^*e\bigl((mx+n\bar x)/c\bigr)\) 乘以 Bessel 函数。这就是 Petersson 公式
\[
\langle P_m,P_n\rangle=\frac{\Gamma(k-1)}{(4\pi\sqrt{mn})^{k-1}}\Bigl(\delta_{mn}+2\pi i^{-k}\sum_{c\ge1}\frac{S(m,n;c)}c\,J_{k-1}\Bigl(\frac{4\pi\sqrt{mn}}c\Bigr)\Bigr).
\]
由于 \(J_{k-1}(t)\le(t/2)^{k-1}/\Gamma(k)\)，当 \(4\pi\sqrt{mn}\) 比 \(k\) 小得多时，非单位项极小：这时不同频率的 Poincaré 级数近乎正交。

### 预迹公式

设 \(G\) 幺模，\(\Gamma\subset G\) 是余体积有限的离散子群，\(k\) 是 \(G\) 上的可积函数。\(L^2(\Gamma\backslash G)\) 上的算子 \(R(k)\varphi(x)=\int_Gk(g)\varphi(xg)\,dg\) 在级数收敛时有核 \(K(x,y)=\sum_{\gamma\in\Gamma}k(x^{-1}\gamma y)\)；在离散谱上，对正交规范基 \(\varphi_j\) 有 \(K(x,y)=\sum_j(R(k)\varphi_j)(x)\overline{\varphi_j(y)}\)。几何的和与谱的和之间的这个恒等式就是**预迹公式**。若 \(k(g)=d_\pi\overline{\langle\pi(g)v,v\rangle}\) 是可积离散序列 \(\pi\) 的规范化矩阵系数，\(\|v\|=1\)，则由 Schur 正交性，\(R(k)\) 是到 \(\pi\) 迷向部分中 \(v\) 型向量上的正交投影（[[discrete-series]]）。对 \(\Gamma\) 无挠且余紧的情形，在 \(\Gamma\backslash G\) 上对对角 \(x=y\) 积分，得到
\[
m(\pi,\Gamma)=d_\pi\operatorname{vol}(\Gamma\backslash G)+\sum_{\{\gamma\}\neq1}\operatorname{vol}(\Gamma_\gamma\backslash G_\gamma)\int_{G_\gamma\backslash G}k(x^{-1}\gamma x)\,dx :
\]
单位元贡献形式维数乘体积；其余轨道积分小时，重数接近它。\(\Gamma\) 缩小时 \(m(\pi,\Gamma)/\operatorname{vol}(\Gamma\backslash G)\to d_\pi\)，这是极限重数定理。

### 迹公式

\(\Gamma\backslash G\) 紧时，对每个检验函数积分后的预迹公式就是 **Selberg 迹公式**：\(\sum_\pi m(\pi,\Gamma)\operatorname{tr}\pi(k)=\sum_{\{\gamma\}}\operatorname{vol}(\Gamma_\gamma\backslash G_\gamma)\int_{G_\gamma\backslash G}k(x^{-1}\gamma x)\,dx\)。**Arthur 迹公式**把它推广到数域上的约化群，那里连续谱与非紧的轨道需要截断。**相对迹公式**（Jacquet）把核对两个子群 \(H_1\)、\(H_2\) 乘以特征积分：谱的一侧成为沿 \(H_1\) 与 \(H_2\) 的周期之积的和，几何一侧成为 \(H_1\backslash G/H_2\) 上相对轨道积分的和。Petersson 公式是 \(\mathrm{SL}_2\)、\(H_1=H_2\) 为幂幺子群、特征为 \(e(mx)\)、\(e(nx)\) 的情形。

## 例子

\(\Gamma=\mathrm{SL}_2(\mathbb Z)\)；记 \(\widetilde G_{mn}\) 为 Petersson 公式中的括号。\(k=12\) 时尖点形式空间由 \(\Delta\) 张成，\(m,n\in\{1,2\}\) 的 \(2\times2\) 矩阵是
\[
\widetilde G=\begin{pmatrix}2.84029&-1.50629\\-1.50629&0.79883\end{pmatrix},\qquad\det\widetilde G\approx3\times10^{-24},
\]
它必须是奇异的：一维空间中的两个 Poincaré 级数成比例。命题 1 给出 \(P_1=\frac{\Gamma(11)}{(4\pi)^{11}\|\Delta\|^2}\Delta\)，从而 \(\widetilde G_{11}=\Gamma(11)/((4\pi)^{11}\|\Delta\|^2)\)；由 \(\widetilde G_{11}=2.84029\) 反解得 \(\|\Delta\|^2=1.0353620568\times10^{-6}\)。\(k=24\)（维数 \(2\)）时，\(m,n\le3\) 的 \(3\times3\) 矩阵是奇异的：在计算精度内行列式为零。\(k=100\)（维数 \(8\)）时，\(m,n\le3\) 的矩阵非对角元都小于 \(2.2\times10^{-39}\)，对角元与 \(1\) 之差都小于 \(4\times10^{-31}\)。

## 在本问题中的作用

主线在两处用到这个程序。其一是定理 B 的二阶矩。Poincaré 映射的像是沿 Bessel 子群的 Poincaré 级数，算子 \(\mathcal P^*s\mathcal P\) 的各块是这些级数的 Petersson 内积；把其中一个级数展开，剩下的和按有理点 \(\gamma\) 相对于一个迷向标架的位置分类：落在 Bessel 子群中的项给出一个扭平移，其余的项分成近项、余项与主项，主项落在 Bruhat 分解的大胞腔中，在有限个位处化为 Kloosterman 和乘以无穷处的轨道积分（[[unfolding-second-moment]]、[[terms-and-cells]]、[[kloosterman-orbital]]、[[energy-estimate]]）。这是相对迹公式的几何一侧；主线只要二阶矩的上界，不用谱一侧。其二是目标维数的计数。比较 \(\mathrm U(Y_0)\) 与 \(\mathrm U(W_j)\) 上的简单迹公式，检验函数在无穷处是间隙很大的离散序列幂等元（即上面预迹公式中的 \(k\)），在一个分裂位处是尖的；离散序列幂等元的轨道积分在非椭圆元上为零（Selberg 原理），椭圆项在两边相同，于是两边 Hecke 特征系的重数相等（[[equal-multiplicities]]）。目标的维数由此在定号的 \(W_m\) 上数出，以形式维数乘质量为上界，与上面极限重数的主项同形（[[proof-of-theorem-b]]）。

## 出处

- Petersson 1932（内积与 Poincaré 级数）；Iwaniec 1997、Iwaniec–Kowalski 2004（Petersson 公式、Kloosterman 和、\(J_{k-1}\) 的界）；Selberg 1956；Arthur 2005（迹公式导引）；Jacquet 1986（相对迹公式）；DeGeorge–Wallach 1978、Clozel 1986（极限重数）；Arthur–Clozel 1989、Harris–Labesse 2004（带尖分量的简单迹公式）；Harish-Chandra 1966（Selberg 原理）。
- Lean（提交 `72fead10`）：`New/Spanning/Unfolding/PoincareSeries.lean`（`New.Filling.Fits.poincareSeries`、`New.Filling.Fits.petersson_poincare`：平移后的级数的 Petersson 内积是振幅和）；`New/Spanning/MainTerm/KloostermanSum.lean`；`Lib/Adelic/TraceFormula/TraceComparison.lean`（`New.trace_comparison`、`New.Space.orbitalIntegral_eq_zero`）；`New/Spanning/SecondMoment/SpanningTheorem.lean`（`New.Data.targetDim_le_card_mul_besselDegree_mul_mass`）。
- Liu，*The Rhythm of Primes*，§25，定理 25.6，第 182 页；§26，第 186 页；§28，第 216 页；§23，定理 23.2，第 161 页；附录 B.17，定理 B.29，第 472 页。
- 数值：用 mpmath 按 Petersson 公式计算，30 位；\(k=12\) 时 \(c\le400\)，\(k=24\) 时 \(c\le200\)，\(k=100\) 时 \(c\le50\)。
