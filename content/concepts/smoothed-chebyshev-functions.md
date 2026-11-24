## 定义

记 \(\Lambda(n)\) 为 [[von-mangoldt-function]]，\(\gamma\) 为 [[euler-mascheroni-constant]]。对实数 \(x\ge1\)，**平滑 Chebyshev 函数**（smoothed Chebyshev function）是
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x .
\]
设 \(\chi\) 是模 \(q\) 的非主 Dirichlet 特征。由 [[l-nonvanishing-re-one]]，\(L(1,\chi)\neq0\)，于是可以定义复值函数
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x
\]
与它的实部
\[
G_\chi(x)=\operatorname{Re}\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+\operatorname{Re}\frac{L'}{L}(1,\chi)\,x .
\]
对模 \(1\) 的平凡特征约定 \(\widehat G_1=G_1=G\)。称一个特征是**容许的**（admissible），如果它是模 \(1\) 的平凡特征或者是非主特征；\(G_\chi\) 只对容许特征使用。

因为 \(n\le x\) 时 \(x/n-1\ge0\)，求和也可以写成对一切 \(n\ge1\) 的和，权重换成斜坡 \((x/n-1)_+=\max(x/n-1,0)\)。这个权重与它的 Mellin 核 \(\frac1{s(s-1)}\) 在 [[smoothed-prime-sums]] 中与其他平滑方式作了比较；减去的线性项与 \(x\log x\) 项的来历见下面的命题 1(b) 与 [[mellin-transform-chebyshev]]。

命题 1。设 \(\chi\) 是非主特征。

(a) \(G\) 与 \(\widehat G_\chi\) 在 \([1,\infty)\) 上连续；在相邻整数之间可微，且
\[
G'(x)=\sum_{n\le x}\frac{\Lambda(n)}n-\log x+\gamma,\qquad \widehat G_\chi'(x)=\sum_{n\le x}\frac{\Lambda(n)\chi(n)}n+\frac{L'}{L}(1,\chi).
\]

(b) 记 \(\psi(x)=\sum_{n\le x}\Lambda(n)\)、\(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\)（[[chebyshev-functions]]、[[twisted-chebyshev]]），则
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x,\qquad \widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi).
\]

(c) \(\widehat G_{\bar\chi}(x)=\overline{\widehat G_\chi(x)}\)。因此 \(G_\chi=\tfrac12\bigl(\widehat G_\chi+\widehat G_{\bar\chi}\bigr)\)，且 \(G_{\bar\chi}=G_\chi\)。

(d) 对一切 \(x\ge1\) 有 \(|\widehat G_\chi(x)|\le C_\chi x^2\)，\(|G(x)|\le Cx^2\)。更精确地，有常数 \(B,K\)（依赖于 \(\chi\)）使得对 \(x,y\ge1\)
\[
|G(x)|\le Bx,\quad|\widehat G_\chi(x)|\le Bx,\quad|G(x)-G(y)|\le K|x-y|,\quad|\widehat G_\chi(x)-\widehat G_\chi(y)|\le K|x-y| .
\]

## 证明

(a) 第 \(n\) 项 \(\Lambda(n)\chi(n)(x/n-1)\) 在 \(x=n\) 处取值 \(0\)，所以 \(x\) 越过整数 \(n\) 时新加入的项从 \(0\) 开始，和是连续的。在 \((m,m+1)\) 内求和的范围不变，逐项求导即得两个公式；对 \(G\) 还要用 \(\frac d{dx}\bigl(-x\log x+(1+\gamma)x\bigr)=-\log x+\gamma\)。

(b) 交换求和与积分：\(x\int_1^x\psi(t)t^{-2}\,dt=x\sum_{n\le x}\Lambda(n)\int_n^xt^{-2}\,dt=\sum_{n\le x}\Lambda(n)(x/n-1)\)；又 \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\)。对 \(\chi\)，级数 \(\sum_n\Lambda(n)\chi(n)/n\) 收敛到 \(-\frac{L'}{L}(1,\chi)\)（[[log-derivative-l]]），所以 \(\frac{L'}{L}(1,\chi)x=-x\sum_{n\le x}\Lambda(n)\chi(n)/n-x\sum_{n>x}\Lambda(n)\chi(n)/n\)，代入定义即得。

(c) \(\bar\chi(n)=\overline{\chi(n)}\)。函数 \(s\mapsto\overline{L(\bar s,\chi)}\) 是全纯的，由 Dirichlet 级数，它在 \(\operatorname{Re}s>1\) 上等于 \(L(s,\bar\chi)\)；由恒等定理（[[identity-theorem-isolated-zeros]]），\(L(s,\bar\chi)=\overline{L(\bar s,\chi)}\) 在整个平面成立。求导并取 \(s=1\) 得 \(\frac{L'}{L}(1,\bar\chi)=\overline{\frac{L'}{L}(1,\chi)}\)。逐项取共轭就得到 (c)。

(d) 由 \(\Lambda(n)\le\log n\le n\) 与 \(0\le x/n-1\le x/n\)，每一项的绝对值至多是 \(x\)，项数不超过 \(x\)，所以和至多 \(x^2\)；线性项与 \(x\log x\le x^2\) 一并吸收进常数。精确的界来自 (a)：由 [[mertens-estimates]]，\(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\)，所以 \(G'\) 有界；\(\sum_{n\le x}\Lambda(n)\chi(n)/n\) 收敛，所以也有界，\(\widehat G_\chi'\) 有界。导数有界的连续函数是 Lipschitz 的，再由 \(|G(x)|\le|G(1)|+K(x-1)\) 得线性界，\(\widehat G_\chi\) 同理。

路线只用到粗界 \(Cx^2\)；线性界用于采样和（[[windowed-landau-criterion]]）与数值估计。

## 例子

\(G(1)=1+\gamma\approx1.5772\)，因为和是空的。在 \([1,2]\) 上和仍是空的（\(\Lambda(1)=0\)，\(n=2\) 的项在 \(x=2\) 处为零），所以 \(G(2)=2(1+\gamma)-2\log2\approx1.7681\)。由不超过 \(2\cdot10^6\) 的素数幂直接累加：

\[
\begin{array}{lcccccc}
x & 10 & 10^2 & 10^4 & 10^5 & 10^6 & 2\cdot10^6\\
G(x) & 1.8608 & 1.7217 & 1.7493 & 3.6715 & 11.0404 & -12.2678\\
\sqrt x & 3.16 & 10 & 100 & 316.2 & 1000 & 1414.2
\end{array}
\]
\(G\) 在 \(\log2\pi\approx1.8379\) 附近摆动，摆幅远小于 \(\sqrt x\)；它的大小与零点的关系见 [[chebyshev-normalisation-heuristic]]。

取模 \(4\) 的非主特征 \(\chi_{-4}\)（\(\chi_{-4}(n)=1,-1,0\) 分别当 \(n\equiv1,3\) 与 \(n\) 为偶数）。\(L(1,\chi_{-4})=\pi/4\)，用 Hurwitz zeta 函数的 Laurent 展开（[[hurwitz-zeta]]）算得 \(\frac{L'}{L}(1,\chi_{-4})\approx0.245610\)。在 \(x=10\)，参与求和的素数幂是 \(3,5,7,9\)：
\[
-\log3\cdot\tfrac73+\log5\cdot1-\log7\cdot\tfrac37+\log3\cdot\tfrac19\approx-2.5634+1.6094-0.8340+0.1221=-1.6659,
\]
加上 \(10\times0.245610\) 得 \(G_{\chi_{-4}}(10)\approx0.7902\)。更大的值是 \(G_{\chi_{-4}}(10^4)\approx6.995\)、\(G_{\chi_{-4}}(10^6)\approx-18.850\)、\(G_{\chi_{-4}}(2\cdot10^6)\approx53.754\)。对复特征，取模 \(5\) 的四阶特征 \(\psi\)，\(\psi(2)=i\)；\(\frac{L'}{L}(1,\psi)\approx0.157865-0.088336\,i\)，\(\widehat G_\psi(10^6)\approx21.749-50.668\,i\)，所以 \(G_\psi(10^6)=G_{\bar\psi}(10^6)\approx21.749\)。

## 在本问题中的作用

\(G\) 是 \(\psi(x)-x\) 积分一次后的版本（命题 1(b)），所以它的增长阶与 \(\psi(x)-x\) 一样由零点的实部决定，而它的零点展开绝对收敛（[[chebyshev-normalisation-heuristic]]）。减去的两项 \(x\log x\) 与 \((1+\gamma)x\)，以及 \(G_\chi\) 中的线性项，恰好消去 Mellin 变换在 \(s=1\) 的主部，使变换在 \(\operatorname{Re}s>0\) 中的极点恰好是零点（[[mellin-transform-chebyshev]]）。取实部使 \(G_\chi\) 是实函数，可以比较大小；由 (c)，它同时看到 \(\chi\) 与 \(\bar\chi\) 的零点。

[证明路线](#/book/part-statement)要证明的不等式是关于正组合 \(G+\sum_iw_iG_{\chi_i}\) 的单侧上界：[[windowed-landau-criterion]] 说明这样的上界在一列窗口上成立就排除 \(\operatorname{Re}s>\theta\) 中的零点，[[level]] 给出路线实际使用的组合 \(G_\Lambda\)，[[window-inequality]] 是剩下要证的上界。斜坡权的选择使一个假想的实零点 \(\beta\in(0,1)\) 贡献正项 \(x^\beta/(\beta(1-\beta))\)，这正是单侧上界能起作用的原因（[[smoothed-prime-sums]]）。

## 出处

- Davenport 2000：\(\sum_n\Lambda(n)\chi(n)/n\) 的收敛与 \(L'/L\) 的性质；Montgomery–Vaughan 2007：Mertens 估计。
- paper-adriazola-route §2.1，式 (2.1)、(2.2)、(2.6)、(2.7)。
- paper-rubinstein-zeta §I.1，式 (I.2) 与 \(G(10^4)\)、\(G(10^5)\)、\(G(10^6)\)、\(G(2\cdot10^6)\) 的数值。
- paper-jaswal-zenodo §3.1–3.2。
- alpoge-lean-archive：`Formalism/StatementOC.lean`（`Formalism.Gz`、`Formalism.Gchi`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`An.G`、`An.gChi`）；`Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean`（`Deduction.ramp`、`Deduction.Gchi`、`Deduction.G`）；同目录 `LandauTheorems/GchiGrowth.lean`（`Gchi_growth`）、`GchiConj.lean`（`Gchi_conj`）、`LFunctionConj.lean`（`LFunction_conj`）。
- 归档中 \(G\) 有三个定义（`Formalism.Gz`、`An.G`、`Deduction.G`），对 \(x\ge1\) 逐点相等；`Formalism.Gchi` 是 \(G_\chi\) 的实值写法，只对 \(\chi\neq1\) 使用。
- 数值：素数幂由筛法得到，直接累加；\(L'/L(1,\chi)\) 由 mpmath 的 Stieltjes 常数算出。
