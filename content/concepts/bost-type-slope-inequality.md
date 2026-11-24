## 陈述

这是路线实际使用的斜率不等式。它用 [[normalised-slopes]] 的单位写出：斜率是 Bost 规范化的两倍，高度是各个无穷位上 \(\log\|\varphi\|_v^2\) 的平均。

设 \(K\) 是全复数域，\(P\) 是它的无穷位的集合；\(V,W\) 是有限维 \(K\) 向量空间，各带一组基与框架 \(X\)、\(X'\)（[[hermitian-frames-realisation]]）；\(\varphi\colon V\to W\) 是 \(K\) 线性映射，
\[
h(\varphi)=\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2 .
\]

定理 1（各位平均的斜率不等式）。设 \(A\subset V\) 是有限生成的 \(\mathcal O_K\) 子模，\(\varphi(A)\neq0\)。则

(a) \(\mu_{\min}(A)-h(\varphi)\le\mu_{\min}(\varphi(A))\)；

(b) 对每个包含 \(\varphi(A)\) 的有限生成 \(\mathcal O_K\) 子模 \(B\subset W\)，\(\mu_{\min}(A)\le\mu_{\max}(B)+h(\varphi)\)；

(c) 若 \(\varphi\) 在 \(A\) 上单射，则 \(\mu_{\max}(A)\le\mu_{\max}(B)+h(\varphi)\)。

除以 2，(c) 就是 Bost 不等式（[[bost-slope-inequality]] 的定理 3）在 \(\varphi(A)\subset B\) 时的形式：这时有限位上的高度贡献非正，可以略去，剩下的是阿基米德部分。(a) 与 (b) 是它的最小斜率形式。

它从一个只用一个常数的 Euclid 形式得到。设 \(\rho,\rho'\) 是两个实现，\(\varphi\colon L\to M\) 是格之间的线性映射，\(C>0\)，并且对一切 \(x\) 有 \(\|\rho'(\varphi x)\|\le C\|\rho(x)\|\)。

命题 2（Euclid 形式）。在 \(\operatorname{slope}_\rho\) 的单位下：若 \(\varphi\neq0\)，则 \(\mu_{\min}(L)-\log C\le\mu_{\min}(\varphi(L))\) 且 \(\mu_{\min}(L)\le\mu_{\max}(M)+\log C\)；若 \(\varphi\) 单射且 \(L\neq0\)，则 \(\mu_{\max}(L)\le\mu_{\max}(M)+\log C\)。

“各位平均”的意思是：定理 1 的高度是各位的平均，而命题 2 只能用整个实现上的一个常数 \(C\)，它至少是 \(\max_v\|\varphi\|_v\)。

## 证明

命题 2。设 \(Q\) 是 \(\varphi(L)\) 的饱和子模，\(Q\neq\varphi(L)\)，令 \(N=\varphi^{-1}(Q)\cap L\)。它在 \(L\) 中饱和，\(\varphi\) 诱导群同构 \(L/N\to\varphi(L)/Q\)；两边取商范数（到正交补的投影），这个同构的范数不超过 \(C\)，所以 \(\operatorname{covol}(\varphi(L)/Q)\le C^{\operatorname{rk}}\operatorname{covol}(L/N)\)，即 \(\operatorname{slope}(\varphi(L)/Q)\ge\operatorname{slope}(L/N)-\log C\ge\mu_{\min}(L)-\log C\)。对 \(Q\) 取下确界得第一式。由第一式与 \(\mu_{\min}\le\operatorname{slope}\le\mu_{\max}\)（[[normalised-slopes]] 命题 2(b)），\(\mu_{\min}(L)-\log C\le\operatorname{slope}(\varphi(L))\le\mu_{\max}(M)\)，得第二式。单射时，对每个非零子模 \(N\subset L\)，\(\varphi\) 是 \(N\to\varphi(N)\) 的同构，范数不超过 \(C\)，所以 \(\operatorname{slope}(N)-\log C\le\operatorname{slope}(\varphi(N))\le\mu_{\max}(M)\)，对 \(N\) 取上确界。

定理 1。令 \(a_v=\|\varphi\|_v\)，由于 \(\varphi\neq0\) 且每个 \(\sigma_v\) 单射，\(a_v>0\)。把源空间的框架换成 \(X_v/a_v\)：\(v\) 处的范数乘以 \(a_v\)，\(\varphi\) 在每个位上的算子范数变成 1，于是 \(\|\rho'(\varphi x)\|^2=\sum_v\|\varphi x\|_v^2\le\sum_va_v^2\|x\|_v^2=\|\rho_{\mathrm{new}}(x)\|^2\)，命题 2 可以用 \(C=1\)。另一方面，框架乘以 \(c_v=a_v^{-1}\) 使规范化斜率与 \(\mu_{\max}\)、\(\mu_{\min}\) 都加上 \(\frac2{|P|}\sum_v\log c_v=-h(\varphi)\)（[[normalised-slopes]]）。把 \(C=1\) 的命题 2 换回原来的框架，就是 (a)、(b)、(c)。

## 例子

\(K=\mathbb Q(i)\)，只有一个无穷位。\(V=W=K\)，标准框架，\(\varphi\) 是乘以 \(1+2i\)，\(h(\varphi)=\log|1+2i|^2=\log5\)。取 \(A=\mathbb Z[i]\)，\(\mu(A)=0\)；\(\varphi(A)=(1+2i)\) 是范数 5 的理想，\(\mu(\varphi(A))=-2\log5/2=-\log5\)。(a) 取等号：\(0-\log5=-\log5\)。(b) 取 \(B=\mathbb Z[i]\) 得 \(0\le0+\log5\)；取 \(B=\varphi(A)\) 本身，得 \(0\le-\log5+\log5\)，也取等号：可除性恰好抵消了阿基米德一侧的大小，这就是乘积公式。

平均的作用要在多个位上才看得出。\(K=\mathbb Q(\zeta_8)\) 有两个复位，在它们上 \(\sqrt2\) 分别取 \(\sqrt2\) 与 \(-\sqrt2\)。取 \(V=W=K\)，标准框架，\(A=\mathcal O_K\)，\(\varphi\) 为乘以单位 \(u=1+\sqrt2\)；\(\|\varphi\|_{v_1}=1+\sqrt2\)，\(\|\varphi\|_{v_2}=\sqrt2-1\)，所以 \(h(\varphi)=\tfrac12\bigl(\log(1+\sqrt2)^2+\log(\sqrt2-1)^2\bigr)=0\)，定理 1 (c) 给出 \(\mu_{\max}(A)\le\mu_{\max}(uA)\)，而 \(uA=A\)，等号成立。命题 2 必须取 \(C=1+\sqrt2\)，换成规范化单位损失 \(2\log(1+\sqrt2)\approx1.763\)。

## 在本问题中的作用

[[frame-theorem]] 证明的第二步用的就是它：源格中斜率高于 \(s-\tau\) 的 Harder–Narasimhan 段，经周期配对送进目标格 \(R^\vee\) 中斜率至少为 \(s-\tau\) 的台阶。框架定理给出[链的记账](#/book/part-chain)中的不等式 (A3)（[[seven-inequalities]]），对实际格的应用见 [[slope-inequality-actual-lattices]]。

## 出处

- bost-1996；paper-jaswal-zenodo §4.1（代码用平方范数，\(\mu=2\widehat\mu\)；经典不等式在代码中的证明）与 §4.6（覆盖界中的 `DescentSlope`）。
- alpoge-remark 第 4 页，时间线第 13 条（Bost 斜率不等式）；paper-jaswal-zenodo §7 Table 3 第 13 条（这一条在代码中有明确的对应）。
- alpoge-lean-archive：`src/Formalism/HarderNarasimhan/StatementPl.lean`（`SlopeIneqMean`、`Twist`、`PlLat`、`htMap`、`muMinDef`、`muMaxDef`）；`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean`（`slope_inequality_mean`，由 `slopeIneqMean_of` 从 `Twist`、`PlLat` 与 `SlopeIneq` 推出）；`src/Formalism/HarderNarasimhan/Statement.lean`（`SlopeIneq`）；`src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean`（`slope_inequality_general`）。
