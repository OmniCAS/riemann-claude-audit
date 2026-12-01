## 定义

设 \(k\) 是整数，\(\Gamma\subset\mathrm{SL}_2(\mathbb Z)\) 是同余子群，例如 \(\Gamma_0(N)=\bigl\{\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)\in\mathrm{SL}_2(\mathbb Z):N\mid c\bigr\}\)。上半平面 \(\mathfrak H\) 上的全纯函数 \(f\) 称为对 \(\Gamma\) 的权 \(k\) **模形式**（modular form），如果
\[
f\Bigl(\frac{a\tau+b}{c\tau+d}\Bigr)=(c\tau+d)^k f(\tau)\qquad\text{对一切 }\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\Gamma,
\]
并且 \(f\) 在每个尖点全纯：对每个 \(\gamma\in\mathrm{SL}_2(\mathbb Z)\)，\((c\tau+d)^{-k}f(\gamma\tau)\) 有只含非负幂的展开 \(\sum_{n\ge0}a_nq^{n/h}\)，\(q=e^{2\pi i\tau}\)。若在每个尖点常数项都为 \(0\)，\(f\) 称为**尖形式**。带特征 \(\chi\) 的模形式把右边换成 \(\chi(d)(c\tau+d)^kf(\tau)\)；半整数权要把 \((c\tau+d)^k\) 换成 theta 函数的自守因子（[[theta-series]]）。权 \(k\) 的模形式构成有限维空间 \(M_k(\Gamma)\)，乘法使 \(\bigoplus_kM_k(\Gamma)\) 成为分次环。

对 \(\Gamma=\mathrm{SL}_2(\mathbb Z)\) 与偶数 \(k\ge4\)，**Eisenstein 级数**
\[
E_k(\tau)=\frac12\sum_{\gcd(c,d)=1}(c\tau+d)^{-k}=1-\frac{2k}{B_k}\sum_{n\ge1}\sigma_{k-1}(n)\,q^n
\]
是模形式，其中 \(B_k\) 是 Bernoulli 数，\(\sigma_{k-1}(n)=\sum_{d\mid n}d^{k-1}\)。例如 \(E_4=1+240\sum\sigma_3(n)q^n\)，\(E_6=1-504\sum\sigma_5(n)q^n\)。\(\Delta=(E_4^3-E_6^2)/1728=q\prod_{n\ge1}(1-q^n)^{24}\) 是权 \(12\) 的尖形式。它们与椭圆曲线的联系是 \(g_2(\mathbb Z+\mathbb Z\tau)=\tfrac{4\pi^4}{3}E_4(\tau)\)，\(g_3(\mathbb Z+\mathbb Z\tau)=\tfrac{8\pi^6}{27}E_6(\tau)\)，\(j=1728E_4^3/(E_4^3-E_6^2)\)（[[elliptic-curves]]）。

定理（\(\mathrm{SL}_2(\mathbb Z)\) 的模形式环）。\(\bigoplus_kM_k(\mathrm{SL}_2(\mathbb Z))=\mathbb C[E_4,E_6]\)，且 \(E_4,E_6\) 代数无关。于是对偶数 \(k\ge0\)，\(\dim M_k=\lfloor k/12\rfloor+1\)（\(k\not\equiv2\pmod{12}\)）或 \(\lfloor k/12\rfloor\)（\(k\equiv2\pmod{12}\)）；奇数权的空间为 \(0\)。

证明梗概。沿基本区域的边界对 \(f'/f\) 作围道积分，得到价公式 \(v_\infty(f)+\tfrac12v_i(f)+\tfrac13v_\rho(f)+\sum_{p}v_p(f)=k/12\)，其中 \(\rho=e^{2\pi i/3}\)，最后的和遍历基本区域中其余的点。由它，\(E_4\) 只在 \(\rho\) 有单零点，\(E_6\) 只在 \(i\) 有单零点，\(\Delta\) 在 \(\mathfrak H\) 上没有零点而在 \(\infty\) 有单零点。对 \(f\in M_k\)，\(f-a_0(f)E_k\) 是尖形式，除以 \(\Delta\) 落到 \(M_{k-12}\)；对 \(k\) 归纳即得。

## 例子

\(M_8\) 是一维的，所以 \(E_4^2=E_8\)。由 \(B_8=-\tfrac1{30}\)，\(E_8=1+480\sum\sigma_7(n)q^n\)；比较 \(q^n\) 的系数得到
\[
\sigma_7(n)=\sigma_3(n)+120\sum_{m=1}^{n-1}\sigma_3(m)\,\sigma_3(n-m).
\]
\(n=2\) 时 \(129=9+120\)，\(n=3\) 时 \(2188=28+120\cdot(9+9)\)，\(n=4,5\) 时两边是 \(16513\) 与 \(78126\)。同样，\(\Delta\) 的系数是 Ramanujan 的 \(\tau(n)\)：\(\Delta=q-24q^2+252q^3-1472q^4+4830q^5-\cdots\)。

CM 点处的值。\(E_6(-1/\tau)=\tau^6E_6(\tau)\) 在 \(\tau=i\) 给出 \(E_6(i)=-E_6(i)\)，所以 \(E_6(i)=0\)；同理 \(E_4(\rho)=0\)。数值上 \(E_4(i)\approx1.455763\)，与 \(3\Gamma(\tfrac14)^8/(2\pi)^6\) 一致，这是 Chowla–Selberg 公式的一个特例（[[chowla-selberg-formula]]）；乘以 \(\tfrac{4\pi^4}3\) 得到 \(g_2(\mathbb Z[i])\approx189.0727\)。

## 在本问题中的作用

模形式是 \(\mathrm{GL}_2\) 上的自守形式（[[automorphic-forms-adelic]]）。Riemann 用权 \(\tfrac12\) 的 theta 函数证明 \(\zeta\) 的函数方程（[[functional-equation-zeta]]），这是它们与本问题最早的联系。

主线不用 \(\mathrm{SL}_2(\mathbb Z)\) 上模形式的理论本身（模形式环与维数公式）；它用到的是格与 CM 点上的几个模函数。其一，\(g_2=60G_4\)、\(g_3=140G_6\) 与判别式 \(g_2^3-27g_3^2\) 作为格的函数，用于单值化与共轭格：以 \((\sigma g_2,\sigma g_3)\) 为不变量的格就是共轭的 CM 格（[[main-theorem-cm]]）。其二，Kronecker 第一极限公式：格的 Epstein zeta 函数在 \(s=1\) 处的常数项用面积与判别式写出，其中出现 \(\log\bigl|q\prod_{n\ge1}(1-q^n)^{24}\bigr|\)，即 \(\Delta\) 的乘积展开；对理想类求和就是 Chowla–Selberg 公式的对数形式（[[chowla-selberg-formula]]）。主线只在实的 \(s\in(1,2)\) 上与 \(s=1\) 处的右导数证明它。其三，模单位：在挠点 \(u\) 处，Klein 形式的十二次幂乘以判别式是代数整数，若 \(u\) 的零化理想被 \(K\) 的两个不同素理想整除，它是单位；这些数在相差符号下是 Weber 函数的 \(24\) 次幂。主线在二阶点 \(t\) 处用它（零化理想 \((2)\) 在 \(K\) 中分裂），得到 \(a_1^4-64\) 是单位（[[complex-multiplication]]）。

## 出处

- Serre 1973（模形式环、价公式与维数公式）；Diamond–Shurman 2005（同余子群、尖点与带特征的模形式）；Zagier 2008（CM 点处的值、导数与 Chowla–Selberg 公式）；Deligne 1974（\(|\tau(p)|\le2p^{11/2}\)）；Kubert–Lang 1981（模单位）；Birch 1969（Weber 类不变量）；Siegel 1961（Kronecker 极限公式）。
- Lean（提交 `72fead10`）：`Lib/CM/KroneckerLimit.lean`（`New.kronecker_limit`）；`Lib/CM/GoodReduction.lean`（`New.CMLattice.norm_scaledDisc_le_one`、`New.CMLattice.prod_scaledDisc_t`、`New.CMLattice.norm_disc_eq_one`：二阶点处的判别式是单位）；`Lib/CM/ConjugateCurve.lean`（`New.CMLattice.exists_galConjugate_of_g₂_g₃`）。
- Liu，*The Rhythm of Primes*，附录 B.9，第 465 页；定理 B.21，第 466 页。
- 数值：\(E_4(i)\) 由 \(q\) 展开计算；\(\sigma_7\) 的恒等式对 \(n\le5\) 逐项核对。
