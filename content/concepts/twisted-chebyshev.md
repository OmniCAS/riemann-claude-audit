## 定义

设 \(\chi\) 是模 \(q\) 的 Dirichlet 特征（[[dirichlet-character]]）。**特征扭的 Chebyshev 函数**是
\[
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)=\sum_{p^k\le x}\chi(p)^k\log p .
\]
主特征 \(\chi_0\) 只去掉 \(p\mid q\) 的素数幂：\(0\le\psi(x)-\psi(x,\chi_0)\le\omega(q)\log x\)，\(\omega(q)\) 是 \(q\) 的素因子个数。若 \(\chi\) 由本原特征 \(\chi^*\) 诱导（[[induced-character]]），两者只在 \(p\mid q\) 的素数幂上不同，同样有 \(|\psi(x,\chi)-\psi(x,\chi^*)|\le\omega(q)\log x\)。

**算术级数。** 对 \((a,q)=1\)，令 \(\psi(x;q,a)=\sum_{n\le x,\ n\equiv a\ (q)}\Lambda(n)\)。由特征的正交关系（[[character-orthogonality]]），
\[
\psi(x;q,a)=\frac1{\varphi(q)}\sum_{\chi\bmod q}\overline{\chi(a)}\,\psi(x,\chi).
\]

**经典事实。**
- （算术级数中的素数定理，[[pnt-arithmetic-progressions]]）对非主特征 \(\chi\)，\(\psi(x,\chi)=o(x)\)；与正交关系合起来就是 \(\psi(x;q,a)\sim x/\varphi(q)\)。
- 对非主特征 \(\chi\)：\(L(s,\chi)\) 满足 GRH 当且仅当对每个 \(\varepsilon>0\)，\(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\)。“\(\Leftarrow\)”：这时 \(-\tfrac{L'}{L}(s,\chi)=s\int_1^\infty\psi(x,\chi)x^{-s-1}\,dx\) 在 \(\operatorname{Re}s>\tfrac12+\varepsilon\) 上绝对收敛，没有极点，所以 \(L\) 没有零点；“\(\Rightarrow\)”来自显式公式（[[explicit-formula]]）。

**与 \(G_\chi\) 的关系。** 按书中的记号（与主线论文 (2.2) 一致），
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x,\qquad G_\chi=\operatorname{Re}\widehat G_\chi .
\]
因为 \(\sum_n\Lambda(n)\chi(n)/n\) 收敛到 \(-\tfrac{L'}{L}(1,\chi)\)，分部求和（[[partial-summation]]）给出
\[
\widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]

## 直观理解

特征把剩余类分开：\(\psi(x,\chi)\) 记录素数在各剩余类之间的偏差，以 \(\chi\) 为“探针”。非主特征的值在单位圆上转动，所以和式相消，\(\psi(x,\chi)=o(x)\)；相消到什么程度由 \(L(s,\chi)\) 的零点决定，每个零点贡献一项 \(-x^\rho/\rho\)。GRH 说相消达到平方根的程度。上面的积分公式说明 \(\widehat G_\chi\) 是 \(\psi(u,\chi)\) 对 \(du/u^2\) 的尾部积分再乘以 \(x\)：它比 \(\psi(x,\chi)\) 光滑，量级相同。

把模 \(q\) 的全部特征合起来，GRH 给出算术级数中的平方根误差：\(\psi(x;q,a)=x/\varphi(q)+O(\sqrt x\log^2(qx))\)，对 \(q\) 一致。没有 GRH 时，能对 \(q\) 一致的只有 \(q\) 不超过 \(\log x\) 的某个幂的范围（Siegel–Walfisz），瓶颈是实特征可能的实零点。第八部选取辅助素数时面对的正是这种一致性问题。

## 例子

**模 4。** 取 \(\chi_{-4}\)：奇数 \(n\equiv1\pmod 4\) 时取 1，\(n\equiv3\pmod4\) 时取 \(-1\)，偶数取 0。\(x=10\) 以内的奇素数幂是 \(3,5,7,9\)：
\[
\psi(10,\chi_{-4})=-\log3+\log5-\log7+\log3=\log\tfrac57\approx-0.3365 .
\]
主特征给出 \(\psi(10,\chi_0)=\log3+\log5+\log7+\log3=\log315\)。正交关系：
\[
\psi(10;4,1)=\tfrac12\bigl(\log315+\log\tfrac57\bigr)=\tfrac12\log225=\log15=\Lambda(5)+\Lambda(9),
\]
\(\psi(10;4,3)=\tfrac12\bigl(\log315-\log\tfrac57\bigr)=\log21=\Lambda(3)+\Lambda(7)\)，都与直接计数相符。

**模 3。** \(\chi_{-3}(n)\) 在 \(n\equiv1\pmod3\) 时为 1，\(n\equiv2\) 时为 \(-1\)，\(3\mid n\) 时为 0。\(10\) 以内与 3 互素的素数幂是 \(2,4,5,7,8\)：\(\psi(10,\chi_{-3})=-\log2+\log2-\log5+\log7-\log2=\log\tfrac7{10}\approx-0.357\)。这里 \(4=2^2\) 的符号为正，\(8=2^3\) 为负：\(\chi(p^k)=\chi(p)^k\)。

**数值与 Chebyshev 偏差。** 在 \(x=10^6\) 处 \(\psi(x,\chi_{-4})\approx-835.8\)，与 \(\sqrt x=1000\) 同量级；单个值当然不能说明 GRH。只数素数的版本 \(\theta(x,\chi_{-4})=\sum_{p\le x}\chi_{-4}(p)\log p\) 在同一点约为 \(-1816.6\)，并且 \(\pi(10^6;4,3)-\pi(10^6;4,1)=147\)：模 4 余 3 的素数领先。原因可以从两者之差读出：奇素数的平方都 \(\equiv1\pmod4\)，在 \(\psi(x,\chi_{-4})\) 中贡献 \(+\theta(\sqrt x)\approx+\sqrt x\)，而 \(\theta\) 不含它们，所以 \(\theta(x,\chi_{-4})\approx\psi(x,\chi_{-4})-\sqrt x\)。若 GRH 成立，\(\psi(x,\chi_{-4})\) 在 0 附近振荡，\(\theta(x,\chi_{-4})\) 则围绕 \(-\sqrt x\) 振荡，这就是“Chebyshev 偏差”。

## 在本问题中的作用

- **第一部。** \(G_\chi\) 是 \(\psi(u,\chi)\) 的平滑版本（[[smoothed-chebyshev-functions]]），进入层级函数 \(G_\Lambda=G+\sum_{\psi\neq1}w(\psi)G_\psi\)（[[weighted-g-lambda]]），再进入[[windowed-landau-criterion|带窗口的 Landau 判据]]。
- **Lipschitz 界。** \(G_\chi\) 在整数之间的导数是 \(\operatorname{Re}\sum_{n\le x}\Lambda(n)\chi(n)/n+\operatorname{Re}\tfrac{L'}{L}(1,\chi)\)，由特征版本的 Mertens 估计（[[mertens-estimates]]）有界；这给出判据需要的 \(|G_\chi(x)|\le Bx\) {{status:paper}}。
- **第八部（辅助素数）。** 主线论文 §8 直接用 \(\psi(u,\chi)\) 工作：§8.1 的经典输入包括特征的素数定理 (C2) 与截断显式公式 (C4)，Lemma 8.1 在一个无零点的方盒下估计 \(\psi(u,\chi)\)，Lemma 8.2 的 (8.1) 就是上面的积分公式 {{status:paper}}。归档里对应的函数是 `psiChi`，与上面的定义相同 {{status:code-review}}。相关概念见[[siegel-walfisz]]、[[tail-and-log-derivative]]与[第八部](#/book/part-host)。

## 常见误区

- **主特征与模 1 的特征。** \(\psi(x,\chi_0)\sim x\)，不是 \(o(x)\)；只有非主特征才相消。模 1 的唯一特征给出 \(\psi(x)\) 本身。
- **记号。** 书中 \(G_\chi\) 指实部，复值函数记作 \(\widehat G_\chi\)；有的页面与文本直接把复值函数记作 \(G_\chi\) 再取实部。两种写法在 \(G_\Lambda\) 中给出同一个函数。
- **为什么取实部。** 复特征 \(\chi\) 的 \(\widehat G_\chi\) 是复值函数，“上界”对它没有意义；取实部 \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\) 同时看见 \(L(s,\chi)\) 与 \(L(s,\bar\chi)\) 的零点，这也是层级要求 \(K\) 在 \(\psi\mapsto\psi^{-1}\) 下封闭的原因（[[level]]）。
- **单侧界的方向。** 等价于 GRH 的是双侧界 \(|\psi(x,\chi)|\ll x^{1/2+\varepsilon}\)。单侧的上界 \(\psi(x,\chi)\le Cx^\theta\) 排除不了实零点 \(\beta>\theta\)：它贡献 \(-x^\beta/\beta\)，把 \(\psi(x,\chi)\) 往下推。平滑成 \(\widehat G_\chi\) 后符号翻转，实零点贡献 \(+x^\beta/\bigl(\beta(1-\beta)\bigr)\)，上界才能排除它（[[positive-residue-real-zeros]]）。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：\(\psi(x,\chi)\)、正交关系、算术级数中的素数定理。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：\(\psi(x,\chi)\) 与零点。
- Mathlib（本站固定版本）：`Mathlib/NumberTheory/LSeries/PrimesInAP.lean`（`ArithmeticFunction.vonMangoldt.residueClass`、`ArithmeticFunction.vonMangoldt.residueClass_apply`）。
- 主线论文（paper-adriazola-route）§2.1 (2.2)、§8 开头（复值的 \(G_\chi\)）、§8.1 (C2)、(C4)、Lemma 8.1、Lemma 8.2 (8.1)。
- 归档：`src/Development/AbelianVarietyTheory/Definitions/Foundations/RayPrimes.lean`（`psiChi`）。
