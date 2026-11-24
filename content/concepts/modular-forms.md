## 定义

设 \(k\) 是整数，\(\Gamma\subset\mathrm{SL}_2(\mathbb Z)\) 是同余子群，例如 \(\Gamma_0(N)=\bigl\{\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)\in\mathrm{SL}_2(\mathbb Z):N\mid c\bigr\}\)。上半平面 \(\mathfrak H\) 上的全纯函数 \(f\) 称为对 \(\Gamma\) 的权 \(k\) **模形式**（modular form），如果
\[
f\Bigl(\frac{a\tau+b}{c\tau+d}\Bigr)=(c\tau+d)^k f(\tau)\qquad\text{对一切 }\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\Gamma,
\]
并且 \(f\) 在每个尖点全纯：对每个 \(\gamma\in\mathrm{SL}_2(\mathbb Z)\)，\((c\tau+d)^{-k}f(\gamma\tau)\) 有只含非负幂的展开 \(\sum_{n\ge0}a_nq^{n/h}\)，\(q=e^{2\pi i\tau}\)。若在每个尖点常数项都为 \(0\)，\(f\) 称为**尖形式**（[[modular-forms]]）。带特征 \(\chi\) 的模形式把右边换成 \(\chi(d)(c\tau+d)^kf(\tau)\)；半整数权要把 \((c\tau+d)^k\) 换成 theta 函数的自守因子（[[theta-series]]）。权 \(k\) 的模形式构成有限维空间 \(M_k(\Gamma)\)，乘法使 \(\bigoplus_kM_k(\Gamma)\) 成为分次环。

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

在证明路线里，模形式以三种方式出现。第一，格的 theta 级数是模形式，这是 theta 提升最简单的情形；路线中的提升有同样的有限和形状，是否就是 theta 提升见 [[global-theta-lift]]（[[theta-series]]）。第二，它们是检验可除性的例子：对 \(E_4\) 在 CM 点 \(i\) 处直到 \(n=220\) 阶的导数，数值上观察到它在惰性素数 \(p\) 处的可除性增长速率约为 \(2n/(p^2-1)\)，远小于惰性素数处的信用 \(np/(p^2-1)\)；这一速率没有在文献中找到，只是计算的观察。所以单个模形式在一个 CM 点的导数看来给不出路线需要的增益（[[invariant-derivation-cm-idea]]、[[inert-prime-credit]]）。第三，尖形式、Hecke 算子与 Petersson 内积是有限位与阿基米德侧所用工具的原型（[[hecke-operators]]、[[petersson-inner-product]]）。

## 出处

- Serre 1973（模形式环、价公式与维数公式）；Diamond–Shurman 2005（同余子群、尖点与带特征的模形式）；Zagier 2008（CM 点处的值、导数与 Chowla–Selberg 公式）；Deligne 1974（\(|\tau(p)|\le2p^{11/2}\)）。
- paper-adriazola-route §4.4（\(E_4\) 在 \(i\) 处 \(r\le110\) 阶 Taylor 系数的计算，数值上观察到的可除性速率 \(2n/(p^2-1)\)，没有找到文献中的陈述）。
- 数值：\(E_4(i)\) 由 \(q\) 展开计算；\(\sigma_7\) 的恒等式对 \(n\le5\) 逐项核对。
