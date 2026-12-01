## 陈述

记 \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[gamma-function]]）与 \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\)（[[completed-zeta]]）。

\(\Lambda\) 延拓为 \(\mathbb C\) 上的亚纯函数，只在 \(s=0\) 与 \(s=1\) 有单极点，并且
\[
\Lambda(1-s)=\Lambda(s).
\]
等价地，作为 \(\mathbb C\) 上亚纯函数的恒等式，
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr)\zeta(s).
\]
在 \(s\notin\{1,0,-1,-2,\dots\}\) 处，第二式两边的每个因子都有限，它是数值之间的等式。

前者称为对称形式，后者称为非对称形式。

## 证明

令 \(\vartheta(t)=\sum_{n\in\mathbb Z}e^{-\pi n^2t}\)（\(t>0\)）与 \(\omega(t)=\tfrac12(\vartheta(t)-1)=\sum_{n\ge1}e^{-\pi n^2t}\)。函数 \(e^{-\pi x^2t}\) 的 Fourier 变换是 \(t^{-1/2}e^{-\pi\xi^2/t}\)，Poisson 求和公式 \(\sum_nf(n)=\sum_n\hat f(n)\) 给出
\[
\vartheta(1/t)=\sqrt t\,\vartheta(t),\qquad\text{即}\qquad \omega(1/t)=\sqrt t\,\omega(t)+\tfrac12\bigl(\sqrt t-1\bigr).
\]
对 \(\operatorname{Re}s>1\)，由 \(\int_0^\infty e^{-\pi n^2t}t^{s/2}\tfrac{dt}t=\pi^{-s/2}\Gamma(s/2)n^{-s}\) 逐项积分（绝对收敛允许交换），得 \(\Lambda(s)=\int_0^\infty\omega(t)\,t^{s/2}\tfrac{dt}t\)。在 \(t=1\) 处拆开，在 \((0,1)\) 上作代换 \(t\mapsto1/t\) 并用上面的变换公式：
\[
\int_0^1\omega(t)t^{s/2}\frac{dt}t=\int_1^\infty\omega(t)t^{(1-s)/2}\frac{dt}t+\frac12\int_1^\infty\bigl(t^{(1-s)/2}-t^{-s/2}\bigr)\frac{dt}t=\int_1^\infty\omega(t)t^{(1-s)/2}\frac{dt}t+\frac1{s-1}-\frac1s .
\]
所以对 \(\operatorname{Re}s>1\)，
\[
\Lambda(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(t^{s/2}+t^{(1-s)/2}\bigr)\,\omega(t)\,\frac{dt}t .
\]
\(\omega(t)\) 在 \(t\to\infty\) 时按 \(e^{-\pi t}\) 衰减，所以右边的积分是 \(s\) 的整函数；右边整体在 \(s\mapsto1-s\) 下不变。这同时给出 \(\Lambda\) 的延拓、极点与对称性。

非对称形式由对称形式与 \(\Gamma\) 的两个公式得到。由 \(\zeta=\Lambda/\Gamma_{\mathbb R}\)，\(\zeta(1-s)=\zeta(s)\cdot\Gamma_{\mathbb R}(s)/\Gamma_{\mathbb R}(1-s)\)，而
\[
\frac{\Gamma_{\mathbb R}(s)}{\Gamma_{\mathbb R}(1-s)}=\frac{\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(1+s)}{\Gamma_{\mathbb R}(1-s)\Gamma_{\mathbb R}(1+s)}=\frac{2(2\pi)^{-s}\Gamma(s)}{\pi^{-1}\,\Gamma\bigl(\tfrac{1-s}2\bigr)\Gamma\bigl(\tfrac{1+s}2\bigr)}=2(2\pi)^{-s}\Gamma(s)\cos\Bigl(\frac{\pi s}2\Bigr),
\]
分子用倍元公式 \(\Gamma_{\mathbb R}(s)\Gamma_{\mathbb R}(s+1)=2(2\pi)^{-s}\Gamma(s)\)，分母用反射公式 \(\Gamma(\tfrac{1-s}2)\Gamma(\tfrac{1+s}2)=\pi/\cos(\pi s/2)\)。

## 直观理解

函数方程涉及两种映射，不要混淆。\(s\mapsto1-s\) 是绕点 \(\tfrac12\) 的半周旋转，它把 \(\Lambda\) 变成自己。由于系数是实数，又有 \(\Lambda(\bar s)=\overline{\Lambda(s)}\)。两者合成得 \(s\mapsto1-\bar s\)，这才是关于临界线 \(\operatorname{Re}s=\tfrac12\) 的镜像反射；零点集合在这三种映射下都不变。对称性的来源是整数格的自对偶：Poisson 求和说的就是 \(\mathbb Z\subset\mathbb R\) 的对偶格还是 \(\mathbb Z\)。

函数方程也决定了 \(\zeta\) 在竖直方向的增长。非对称形式中的因子模长约为 \((|t|/2\pi)^{\sigma-1/2}\)（Stirling 公式），所以在 \(\operatorname{Re}s=-\delta\) 上 \(|\zeta|\) 约为 \(|t|^{1/2+\delta}\)，而在 \(\operatorname{Re}s=1+\delta\) 上 \(\zeta\) 有界。用 Phragmén–Lindelöf 原理在两条直线之间插值，得到凸性界：对每个 \(\varepsilon>0\)，\(\zeta(\tfrac12+it)=O_\varepsilon\bigl((1+|t|)^{1/4+\varepsilon}\bigr)\)。[[lindelof-hypothesis]] 断言对每个 \(\varepsilon>0\) 有 \(\zeta(\tfrac12+it)=O_\varepsilon\bigl((1+|t|)^{\varepsilon}\bigr)\)，它是黎曼猜想的推论。

\(\zeta\) 的函数方程是一大族函数方程的第一个例子：每个本原 Dirichlet 特征、每个数域、每个自守表示都有完全 \(L\) 函数与形如 \(\Lambda(1-s,\tilde\pi)=\varepsilon\,\Lambda(s,\pi)\) 的函数方程。对 \(\zeta\)，根数 \(\varepsilon=1\)，对偶就是它自己。

## 例子

取 \(s=4\)：
\[
\zeta(-3)=2(2\pi)^{-4}\,\Gamma(4)\cos(2\pi)\,\zeta(4)=\frac{2\cdot6}{16\pi^4}\cdot\frac{\pi^4}{90}=\frac1{120},
\]
与 \(\zeta(-3)=-B_4/4=\tfrac1{120}\)（\(B_4=-\tfrac1{30}\)）一致。

对称形式在 \(s=2\) 与 \(s=-1\)：\(\Lambda(2)=\pi^{-1}\Gamma(1)\zeta(2)=\tfrac\pi6\)；另一边 \(\Gamma(-\tfrac12)=-2\sqrt\pi\)，\(\zeta(-1)=-\tfrac1{12}\)，
\[
\Lambda(-1)=\pi^{1/2}\,\Gamma\bigl(-\tfrac12\bigr)\,\zeta(-1)=\sqrt\pi\cdot(-2\sqrt\pi)\cdot\Bigl(-\frac1{12}\Bigr)=\frac\pi6 .
\]

左半平面的增长：在 \(s=2-100i\) 处，因子 \(|2(2\pi)^{-s}\Gamma(s)\cos(\pi s/2)|\approx63.497\)，与 \((100/2\pi)^{3/2}\approx63.494\) 几乎相同；\(|\zeta(2-100i)|\approx1.1920\)，于是 \(|\zeta(-1+100i)|\approx75.688\)。直线 \(\operatorname{Re}s=-1\) 上的 \(\zeta\) 按 \(|t|^{3/2}\) 增长，而它在 \(\operatorname{Re}s=2\) 上的镜像处有界。

余弦因子在奇数处为零。\(s=3,5,7,\dots\) 给出平凡零点 \(\zeta(-2)=\zeta(-4)=\dots=0\)（[[trivial-zeros]]）。在 \(s=1\) 处余弦为零而 \(\zeta(s)\) 有极点，乘积有限，结果是 \(\zeta(0)=-\tfrac12\neq0\)；在 \(s=-1,-3,\dots\) 处余弦的零点与 \(\Gamma(s)\) 的极点相抵。模不超过 30 的全部特征的函数方程都在数值上核对过，见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

函数方程把非平凡零点限制在临界带中，并使它们关于临界线对称；因此“\(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上没有零点”等价于黎曼猜想。但函数方程本身推不出黎曼猜想：Davenport 与 Heilbronn 构造的函数是两个 \(L\) 函数的线性组合，满足同一类函数方程，却没有 Euler 乘积；它在 \(\operatorname{Re}s>1\) 中有无穷多个零点，数值计算在 \(\tfrac12<\operatorname{Re}s<1\) 中也找到了它的零点。

主线最后一步用的是对称形式（[[endgame-reduction]]，定理 5 取 \(M=1\)）。设 \(\zeta(s)=0\)，\(s\ne1\)，\(s\) 不是平凡零点。由 \(\zeta(0)=-\tfrac12\) 也有 \(s\ne0\)，所以 \(\Gamma_{\mathbb R}(s)\) 有限，\(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)=0\)，于是 \(\Lambda(1-s)=0\)；又因 \(1-s\ne0,1\) 且 \(1/\Gamma_{\mathbb R}\) 是整函数，\(\zeta(1-s)=0\)。把“\(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 上除 \(s=1\) 外不为零”分别用在 \(s\) 与 \(1-s\) 上，得 \(\operatorname{Re}s=\tfrac12\)。这一推导不限于临界带：\(\operatorname{Re}s\le0\) 处平凡零点以外的零点会被反射到 \(\operatorname{Re}s\ge1\)，同样被排除。对 Dirichlet \(L\) 函数，推导用本原特征的 [[functional-equation-dirichlet]]，它把 \(\chi\) 换成 \(\bar\chi\)。

## 出处

- Riemann 1859：函数方程与 \(\theta\) 函数证明。
- Titchmarsh 1986：\(\theta\) 函数证明与两种形式的函数方程；竖直方向的增长、凸性界与 Lindelöf 猜想；Davenport–Heilbronn 的例子。
- Davenport 2000：\(\theta\) 函数与 Poisson 求和。
- Liu，*The Rhythm of Primes*，定理 9.8（第 38 页）。
- Lean，commit `72fead10`：`New.zeta_zeros_on_line`（`New/Main.lean`）；Mathlib 的 `completedRiemannZeta_one_sub`、`riemannZeta_one_sub`。
- 左半平面增长的数值：mpmath 计算；函数方程的数值核对：计算一栏 functional-equations。
