## 内容

**方法。** 设 \(f\) 在带形 \(a\le\operatorname{Re}s\le c\) 的一个邻域上亚纯，在两条竖线上可积，并且有一列高度 \(T_k\to\infty\)，使水平线段 \([a\pm iT_k,\ c\pm iT_k]\) 上不含极点且 \(\int|f|\to0\)。对矩形 \([a,c]\times[-T_k,T_k]\) 用留数定理，再令 \(k\to\infty\)：
\[
\frac1{2\pi i}\int_{(c)}f(s)\,ds=\sum_{a<\operatorname{Re}\rho<c}\operatorname*{Res}_{s=\rho}f+\frac1{2\pi i}\int_{(a)}f(s)\,ds ,
\]
若极点无穷多，右边的和按 \(|\operatorname{Im}\rho|<T_k\) 截断后取极限。左边是要研究的量（通常来自 [[perron-formula|Perron 公式]]），留数之和是主项，剩下的竖线积分是误差，或者再继续左移。

**留数怎么算。** \(m\) 阶极点处 \(\operatorname*{Res}_\rho f=\frac1{(m-1)!}\lim_{s\to\rho}\frac{d^{m-1}}{ds^{m-1}}\bigl((s-\rho)^mf(s)\bigr)\)；实际中把各因子的 Laurent 展开相乘，读出 \((s-\rho)^{-1}\) 的系数。被积函数是 \(F(s)x^s\cdot(\text{核})\) 时，\(x^s=x^\rho e^{(s-\rho)\log x}=x^\rho\bigl(1+(s-\rho)\log x+\dots\bigr)\)：单极点给出 \(x^\rho\) 乘常数，二阶极点多出一个 \(\log x\)。

## 直观理解

每个奇点 \(\rho\) 贡献一项大小约 \(x^{\operatorname{Re}\rho}\) 的项；把积分线左移到 \(\operatorname{Re}s=a\)，就把积分换成了“越过的奇点之和加上一个 \(O(x^a)\) 的积分”。所以函数的奇点在哪里，系数的部分和就怎样增长：最右边的奇点给主项，零点给振荡的次要项。极点的阶反映为对数因子，留数的符号决定这一项是正是负。

## 例子

**\(S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)\)。** 由 Perron 公式的光滑形式，对 \(c>1\)，
\[
S_\zeta(x)=\frac1{2\pi i}\int_{(c)}\Bigl(-\frac{\zeta'}{\zeta}(s)\Bigr)\frac{x^s}{s(s-1)}\,ds .
\]
被积函数在 \(s=1\) 处有二阶极点（\(-\zeta'/\zeta\) 的极点与 \(1/(s-1)\) 叠加），在 \(s=0\) 处有单极点，在 \(\zeta\) 的每个零点处有极点。

- **\(s=1\)。** \(-\tfrac{\zeta'}{\zeta}(s)=\tfrac1{s-1}-\gamma+O(s-1)\)，\(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\)，\(x^s=x\bigl(1+(s-1)\log x+O((s-1)^2)\bigr)\)。三者相乘，
\[
\frac{x}{(s-1)^2}\bigl(1-\gamma(s-1)\bigr)\bigl(1-(s-1)\bigr)\bigl(1+(s-1)\log x\bigr)+O(1),
\]
\((s-1)^{-1}\) 的系数是 \(x(\log x-1-\gamma)\)。所以留数是 \(x\log x-(1+\gamma)x\)，恰好是 \(G\) 从 \(S_\zeta\) 中减去的项：\(G(x)=S_\zeta(x)-x\log x+(1+\gamma)x\)（[[smoothed-chebyshev-functions]]；同一展开在 [[euler-mascheroni-constant]] 中以 Mellin 变换的形式出现）。
- **\(s=0\)。** 留数是 \(-\tfrac{\zeta'}{\zeta}(0)\cdot\tfrac1{0-1}=\tfrac{\zeta'(0)}{\zeta(0)}=\log2\pi\)，因为 \(\zeta(0)=-\tfrac12\)、\(\zeta'(0)=-\tfrac12\log2\pi\)。
- **零点 \(\rho\)（阶 \(m\)）。** \(-\zeta'/\zeta\) 在 \(\rho\) 的留数是 \(-m\)（[[identity-theorem-isolated-zeros]]），所以这一项是 \(-m\,x^\rho/(\rho(\rho-1))=m\,x^\rho/(\rho(1-\rho))\)；平凡零点 \(-2k\) 给出 \(-x^{-2k}/(2k(2k+1))\)。

把线一直左移（在零点之间选取高度 \(T_k\)，并用函数方程控制 \(\zeta'/\zeta\) 在左边的增长），得到 \(G\) 的[[explicit-formula|显式公式]]
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)} ,
\]
零点按重数计。因为 \(\sum_\rho|\rho|^{-2}<\infty\)，这个级数绝对收敛，这正是斜坡加权的好处。数值上 \(G(10^4)\approx1.749\)，与 \(\log2\pi\approx1.838\) 只差零点的振荡项；更多数值见计算一栏。

## 在本问题中的作用

- **\(G\) 的归一化。** 第一部定义 \(G\) 与 \(G_\chi\) 时减去的项，就是上面 \(s=1\) 处的留数；减去后 Mellin 变换在 \(s=1\) 处解析，在 \(\operatorname{Re}s>0\) 中只剩零点处的极点（[[mellin-transform-chebyshev]]）。归档的 `Formalism.Gz` 正是 \(S_\zeta(x)-x\log x+(1+\gamma)x\) {{status:code-review}}。
- **判据不移线。** 带窗口的 Landau 判据（[[windowed-landau-criterion]]）不把积分线移过零点，也不用显式公式 {{status:paper}}。它在一个实点处展开 Mellin 变换，减去离展开点最近的极点的主部 \(R/(s-\rho)\)，再用 [[cauchy-estimates|Cauchy 估计]]控制余下的部分：这是留数计算的局部版本。最近的极点若是实的，起作用的就是它的留数的符号（[[positive-residue-real-zeros]]）。归档的极点数据 `Deduction.PoleData` 的字段 `pole` 正是要求在每个极点 \(\rho\) 附近 \(\Phi(s)=c/(s-\rho)+h(s)\)，\(c\neq0\)，\(h\) 解析，且 \(\rho\) 为实数时 \(c\) 是正实数 {{status:code-review}}。
- **显式公式只作启发。** RH 与 \(G(x)=O(x^{1/2+\varepsilon})\) 的等价性来自上面的显式公式（[[chebyshev-normalisation-heuristic]]），论证本身只需要“上界推出零点自由”这一方向。

## 常见误区

- **水平线段要避开零点。** 零点在任意高处都有，\(T_k\) 必须选在离零点足够远的高度，否则水平积分无法估计。
- **零点和的顺序。** 对 \(\psi(x)\) 的显式公式，\(\sum_\rho x^\rho/\rho\) 只条件收敛，必须按 \(|\operatorname{Im}\rho|<T\) 对称截断；对 \(G\) 才可以随意求和。
- **乘积的留数不是留数的乘积。** 在二阶极点处必须把 Laurent 展开相乘到下一项；漏掉 \(-\gamma\) 或 \(-1\) 就得到错误的常数 \(1+\gamma\)。
- **越过 \(\operatorname{Re}s=0\) 需要增长估计。** 在 \(\operatorname{Re}s<0\) 上 \(\zeta\) 按 \(|t|^{1/2-\sigma}\) 增长，只有函数方程才能给出这一估计。

## 出处

- Davenport 2000（*Multiplicative Number Theory*, 3rd ed.）：\(\psi(x)\) 的显式公式与移线时的估计。
- Ahlfors 1979（L. V. Ahlfors, *Complex Analysis*, 3rd ed., McGraw-Hill）：留数定理。
- Titchmarsh 1986（*The Theory of the Riemann Zeta-Function*, 2nd ed.）：\(\zeta'(0)/\zeta(0)=\log2\pi\)。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.1（\(G(x)\) 的数值）。
- 主线论文（paper-adriazola-route）§2.1（\(G\) 的定义与 Mellin 变换）、§2.3 Theorem 2.4 的证明（减去最近极点的主部）、§2.6（显式公式与数值）。
- 归档：`src/Formalism/StatementOC.lean`（`Formalism.Gz`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean`（`Deduction.PoleData`）。
