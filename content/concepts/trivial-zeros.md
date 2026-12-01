## 陈述

对每个整数 \(n\ge1\)，\(\zeta(-2n)=0\)，并且是单零点。这些点 \(-2,-4,-6,\dots\) 称为 \(\zeta\) 的**平凡零点**（trivial zeros）。在闭半平面 \(\operatorname{Re}s\le0\) 中 \(\zeta\) 没有别的零点；特别地 \(\zeta(0)=-\tfrac12\)，并且对 \(n\ge1\)
\[
\zeta(1-2n)=-\frac{B_{2n}}{2n}\neq0 ,
\]
\(B_{2n}\) 是 [[bernoulli-numbers]]。

## 证明

记 \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) 为 [[completed-zeta]]，并把 \(\zeta\) 写成亚纯函数的乘积 \(\zeta(s)=\Lambda(s)\cdot\bigl(1/\Gamma_{\mathbb R}(s)\bigr)\)。这里 \(1/\Gamma_{\mathbb R}\) 是整函数，零点恰为 \(0,-2,-4,\dots\)，都是单零点。

在 \(s=-2n\)（\(n\ge1\)）处，\(\Lambda(-2n)=\Lambda(1+2n)=\Gamma_{\mathbb R}(1+2n)\zeta(1+2n)\)，这是有限的非零数，因为 \(\operatorname{Re}(1+2n)>1\)（[[euler-product]]）。所以 \(\zeta\) 在 \(-2n\) 处的零点阶等于 \(1/\Gamma_{\mathbb R}\) 的零点阶，即 1。“\(\Lambda(-2n)\) 有限且不为零”这一条不能省：若 \(\Lambda\) 在那里也为零，零点阶就会升高。

设 \(\operatorname{Re}s<0\) 且 \(s\) 不是负偶数。则 \(1/\Gamma_{\mathbb R}(s)\neq0\)，而 \(\Lambda(s)=\Lambda(1-s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\neq0\)，因为 \(\operatorname{Re}(1-s)>1\)。在虚轴上、\(s\neq0\) 处同样有 \(\Lambda(s)=\Lambda(1-s)\neq0\)，这里用到 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上不为零（[[zeta-nonvanishing-re-one]]）。在 \(s=0\) 处，\(\Lambda\) 的单极点（留数 \(-1\)）抵消 \(1/\Gamma_{\mathbb R}\) 的单零点，\(\zeta(0)=\lim_{s\to0}(-1/s)/(2/s)=-\tfrac12\)。

负奇数处的值来自 [[functional-equation-zeta]]。在非对称形式中取 \(s=2n\)，并用 \(\zeta(2n)=(-1)^{n+1}B_{2n}(2\pi)^{2n}/\bigl(2(2n)!\bigr)\)：
\[
\zeta(1-2n)=2(2\pi)^{-2n}(2n-1)!\cos(\pi n)\,\zeta(2n)=(-1)^n\frac{2(2n-1)!}{(2\pi)^{2n}}\cdot(-1)^{n+1}\frac{B_{2n}(2\pi)^{2n}}{2(2n)!}=-\frac{B_{2n}}{2n}.
\]

## 直观理解

平凡零点来自阿基米德因子：\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) 在 \(-2n\) 处有极点，而对称的 \(\Lambda\) 在那里有限，所以 \(\zeta=\Lambda/\Gamma_{\mathbb R}\) 必须为零。它们的位置完全由 \(\Gamma\) 函数决定，与素数无关，所以叫“平凡”。函数方程把 \(-2n\) 映到 \(1+2n\)，那里 \(\zeta\) 不为零；平凡零点没有对称的伙伴，因为它们属于 \(\Gamma_{\mathbb R}\)，而不属于 \(\Lambda\)。

对 Dirichlet 特征，阿基米德因子随特征的奇偶性而变（[[character-parity]]）：偶特征用 \(\Gamma_{\mathbb R}(s)\)，奇特征用 \(\Gamma_{\mathbb R}(s+1)\)，后者的极点在 \(-1,-3,\dots\)，所以奇特征的平凡零点在负奇数处。

在素数和里，平凡零点的贡献很小。设 \(x>1\)，\(\psi_0(x)\) 是 \(\psi\) 在 \(x\) 处左右极限的平均。则
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr),
\]
其中 \(\rho\) 遍历非平凡零点并按重数计，求和按高度对称地截断再取极限（[[explicit-formula]]）。最后一项是平凡零点之和 \(-\sum_{k\ge1}x^{-2k}/(-2k)\) 的闭合形式。对平滑 Chebyshev 函数，平凡零点 \(-2k\) 贡献 \(-x^{-2k}/\bigl(2k(2k+1)\bigr)\)，总和是 \(O(x^{-2})\)。

## 例子

\(B_3=0\)，所以 \(\zeta(-2)=0\)；\(B_4=-\tfrac1{30}\)，所以 \(\zeta(-3)=-B_4/4=\tfrac1{120}\)。由非对称函数方程在 \(s=3\) 也能看出 \(\zeta(-2)=0\)：\(\cos(3\pi/2)=0\)，其余因子有限且不为零。

零点是单的，可以从导数直接看出。经典公式 \(\zeta'(-2n)=(-1)^n\dfrac{(2n)!}{2(2\pi)^{2n}}\zeta(2n+1)\) 在 \(n=1\) 给出
\[
\zeta'(-2)=-\frac{\zeta(3)}{4\pi^2}\approx-\frac{1.2020569}{39.4784}\approx-0.0304485\neq0 ,
\]
在 \(n=2\) 给出 \(\zeta'(-4)\approx0.0079838>0\)，斜率的符号交替。

负奇数处的值依次是
\[
\zeta(-1)=-\tfrac1{12},\quad \zeta(-3)=\tfrac1{120},\quad \zeta(-5)=-\tfrac1{252},\quad \zeta(-7)=\tfrac1{240},\quad \zeta(-9)=-\tfrac1{132},\quad \zeta(-11)=\tfrac{691}{32760},\quad \zeta(-13)=-\tfrac1{12}.
\]
相邻两个平凡零点之间 \(\zeta\) 变号，与零点是单零点一致。这些值的绝对值先变小，在 \(\zeta(-5)\) 处最小，然后增大：由 \(|B_{2n}|=2(2n)!\zeta(2n)/(2\pi)^{2n}\)，当 \(n\to\infty\) 时 \(|\zeta(1-2n)|=2(2n-1)!\,\zeta(2n)/(2\pi)^{2n}\) 按阶乘增长。

在 \(\psi\) 的公式里，\(x=10\) 时平凡零点的总贡献是 \(-\tfrac12\log(1-10^{-2})\approx0.00503\)；在平滑 Chebyshev 函数的公式里，\(k=1\) 的项在 \(x=10\) 处是 \(-\tfrac{10^{-2}}6\approx-0.00167\)。负偶数处的零点与负奇数处的 Bernoulli 值在数值上都核对过，见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

黎曼猜想只谈非平凡零点，所以任何陈述都必须把平凡零点排除；否则命题因 \(\zeta(-2)=0\) 而不成立。这本书讲的 Lean 证明的第一条最终陈述正是这样写的：\(\zeta(s)=0\)、\(s\) 不是 \(-2,-4,\dots\) 且 \(s\neq1\) 时 \(\operatorname{Re}s=\tfrac12\)（[[final-statement-rh]]）。\(s=0\) 不必排除，因为 \(\zeta(0)=-\tfrac12\)。

在主线最后一步的推导中（[[endgame-reduction]]），平凡零点恰是 \(\Gamma_{\mathbb R}\) 的那些使 \(\Lambda\) 有限的极点：在 \(s=-2k\)（\(k\ge1\)）处 \(\Lambda(s)=\Lambda(1+2k)\) 有限且不为零，所以 \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)=0\)，而函数方程不把它反射成右半平面的零点。推导因此只对不是平凡零点的 \(s\) 进行。关于 Dirichlet \(L\) 函数的临界线陈述只谈 \(0<\operatorname{Re}s<1\) 中的零点，平凡零点不在其中，不需要逐一排除。

## 出处

- Titchmarsh 1986：平凡零点与函数方程，\(\zeta'(-2n)\) 的公式。
- Davenport 2000：含 \(-\tfrac12\log(1-x^{-2})\) 一项的 \(\psi\) 的显式公式。
- Washington 1997：\(\zeta(1-n)=-B_n/n\)。
- Liu，*The Rhythm of Primes*，§1.1（第 3 页）与定理 9.8（第 38 页）。
- Lean，commit `72fead10`：`riemannHypothesis`（`Main.lean`）与 `New.zeta_zeros_on_line`（`New/Main.lean`）；Mathlib 的 `riemannZeta_neg_two_mul_nat_add_one`。
- \(\zeta'(-2)\)、\(\zeta'(-4)\) 的数值：mpmath 计算；负整数处的值的核对：计算一栏 functional-equations。
