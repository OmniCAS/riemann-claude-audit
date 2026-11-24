## 陈述

设 \(\chi\ne1\) 是本原特征。对 \(w\ge1\)，\(-\frac{L'}L(1,\chi)\) 的级数在 \(w\) 之后的**尾项**是
\[
t_\chi(w)=-\frac{L'}L(1,\chi)-\sum_{n\le w}\frac{\Lambda(n)\chi(n)}n=\sum_{n>w}\frac{\Lambda(n)\chi(n)}n .
\]

命题 1（方盒下的尾项）。设 \(\chi\ne1\) 本原，导子不超过 \(Q\)，\(Q\ge2\)，并且 \(L(s,\chi)\) 有高度 \(Q\) 的零点自由方盒（[[good-pair-of-primes]]）。则对 \(w\ge2\)、\(0<\eta\le1\)、\(0<\delta\le\tfrac1{800}\)，
\[
|t_\chi(w)|\le K_\delta\Bigl((\log Q)^2w^{-1/400+\delta}+\frac{w\log Q}{\eta Q}\Bigr)+\frac{2(w\eta+1)\log(2w)}w ,
\]
其中 \(K_\delta\) 只依赖于 \(\delta\)。

推论 2。设 \(0<\varepsilon\le1\)，\(K\ge1\)，\(Z=Y^{400K}\)，\(Y\) 充分大，\(\chi\) 如命题 1，且 \(Y^{\varepsilon/6}\le\log Q\le Y^{\varepsilon/4}\)。则

(a) \(Y^K|t_\chi(Z)|\le Y^\varepsilon\)；

(b) \(|\tfrac{L'}L(1,\chi)|\le C\log Y\)，\(C\) 是绝对常数；

(c)（常数 \(4\)）若还有 \(\varepsilon<\tfrac1{52}\) 与 \(\log Q\le aY^{\varepsilon/5}(\log Y)^2\)（\(a\ge1\) 固定），则 \(Y\ge Y_0(\varepsilon,a)\) 时 \(|\tfrac{L'}L(1,\chi)|\le4\log Y\)。

推论 3（由小和得到界）。对 \(y\le Z\)，
\[
\widehat G_\chi(y)=-S_Z(y)-y\,t_\chi(Z),\qquad S_Z(y)=\sum_{n\le Z}\Lambda(n)\chi(n)\min\Bigl(1,\frac yn\Bigr).
\]
因此在推论 2 的条件下，若 \(\varepsilon\le\tfrac14\)、\(\tau>0\)，并且 \(|S_Z(y)|\le\tfrac12y^{1/2+\tau}\) 对一切 \(y\in[Y,Y^K]\) 成立，则 \(|\widehat G_\chi(y)|\le y^{1/2+\tau}\) 在 \([Y,Y^K]\) 上成立。

## 证明

命题 1。令 \(h=w\eta\)。直接由定义，
\[
\widehat G_\chi(w+h)-\widehat G_\chi(w)=-h\,t_\chi(w)+\sum_{w<n\le w+h}\Lambda(n)\chi(n)\Bigl(\frac{w+h}n-1\Bigr),
\]
最后的和中至多 \(h+1\) 项，每项至多 \(\log(2w)\cdot h/w\)。另一方面，由 [[perron-formula]]，取核 \(y^s/(s(s-1))\)，
\[
\widehat G_\chi(y)-y\frac{L'}L(1,\chi)=\frac1{2\pi i}\int_{(2)}\Bigl(-\frac{L'}L(s,\chi)\Bigr)\frac{y^s}{s(s-1)}\,ds .
\]
把积分线上 \(|\operatorname{Im}s|\le Q/2\) 的部分移到 \(\operatorname{Re}s=\sigma_1=1-\tfrac1{400}+\delta\)（[[contour-shift-residues]]）。方盒保证中间没有零点；\(s=1\) 处的极点留数是 \(-y\frac{L'}L(1,\chi)\)，正好抵消左边的那一项。于是 \(\widehat G_\chi(y)\) 等于新围道上的积分。在 \(y=w+h\) 与 \(y=w\) 处取差：在 \(\operatorname{Re}s=\sigma_1\) 上 \(|(w+h)^s-w^s|\le2\eta|s|w^{\sigma_1}\)，消去一个因子 \(|s|\)；由 Landau 引理（[[borel-caratheodory]]）与凸性界，方盒中 \(\operatorname{Re}s\ge\sigma_1\)、\(|\operatorname{Im}s|\le Q-1\) 上 \(|\frac{L'}L(s,\chi)|\le K_\delta\log Q\)。这一段贡献至多 \(K_\delta(\log Q)^2\eta w^{\sigma_1}\)；水平线段与 \(\operatorname{Re}s=2\) 上其余部分贡献至多 \(K_\delta w^2\log Q/Q\)。两边比较后除以 \(h\) 即得。

推论 2 (a)。取 \(w=Z\)、\(\eta=Y^{-2K}\)、\(\delta=\varepsilon/(1600K)\)。第一项给出 \(Y^K\cdot Y^{\varepsilon/2}\cdot Y^{-K+\varepsilon/4}\)，第二项至多 \(Y^{404K}e^{-Y^{\varepsilon/6}}\)，第三项至多 \(801KY^{-K}\log Y\)。这里 \(400\) 与 \(\tfrac1{400}\) 正好配对：\(Z^{-1/400}=Y^{-K}\) 抵消了因子 \(y\le Y^K\)。

(b)。对 \(K=1\) 用 (a)，再用 Mertens 估计 \(\sum_{n\le Y^{400}}\Lambda(n)/n\le400\log Y+C\)。

(c)。取 \(w=(\log Q)^{1000}\)、\(\eta=(\log Q)^{-5}\)、\(\delta=\tfrac1{4000}\)，则 \((\log Q)^2w^{-1/400+\delta}=(\log Q)^{-1/4}\)，命题 1 给出 \(|t_\chi(w)|\le C\)；而 \(|\sum_{n\le w}\Lambda(n)\chi(n)/n|\le\log w+C=1000\log\log Q+C\)。由 \(\log\log Q\le\log a+\tfrac\varepsilon5\log Y+2\log\log Y\)，
\[
\Bigl|\frac{L'}L(1,\chi)\Bigr|\le200\varepsilon\log Y+2000\log\log Y+C' .
\]
\(\varepsilon<\tfrac1{52}\) 给出 \(200\varepsilon<4-\tfrac2{13}\)，余下的 \(\tfrac2{13}\log Y\) 在 \(Y\) 大时吸收低阶项。这一步本身只需要 \(\varepsilon<\tfrac1{50}\)；在辅助素数这一层，它是最接近用到 \(\varepsilon<\tfrac1{52}\) 的地方。

推论 3。\(-S_Z(y)=-\sum_{n\le y}\Lambda(n)\chi(n)-y\sum_{y<n\le Z}\Lambda(n)\chi(n)/n\)，\(-y\,t_\chi(Z)=y\frac{L'}L(1,\chi)+y\sum_{n\le Z}\Lambda(n)\chi(n)/n\)，相加即得 \(\widehat G_\chi(y)\)。由 (a)，\(y|t_\chi(Z)|\le Y^K|t_\chi(Z)|\le Y^\varepsilon\le Y^{1/4}\)，而 \(Y\ge16\) 时 \(Y^{1/4}\le\tfrac12y^{1/2}\)。

## 例子

对 \(\chi=(\tfrac\cdot{19})\) 与 \(\chi=(\tfrac\cdot{139})\)，由 Hurwitz \(\zeta\) 函数精确算出 \(\frac{L'}L(1,\chi)\approx-0.0849\) 与 \(-0.4022\)，再取 \(Z=10^7\) 比较 \(\widehat G_\chi(y)\) 与 \(-S_Z(y)\)。在 \(10^2\le y\le10^5\) 上，\(|\widehat G_\chi(y)|/\sqrt y\) 的最大值分别是 \(0.85\) 与 \(1.88\)，而尾项 \(y|t_\chi(Z)|/\sqrt y\) 的最大值只有 \(0.068\) 与 \(0.071\)：截断后的和 \(S_Z\) 几乎就是全部。这里的导子很小，\(Z\) 也远小于 \(y^{400}\)，所以这只是推论 3 的分解的数值样本。见[计算一栏](#/computations?at=aux-pairs)。

推论 2 (c) 的算术：取 \(\varepsilon=\tfrac1{53}\)，\(200\varepsilon\approx3.774\)，留给低阶项的余量是 \(0.226\log Y\)。

## 在本问题中的作用

[[engine-theorem]]把均方给出的小和（[[mean-square-prime-family]]）与零密度给出的方盒（[[zero-density-box]]）通过推论 3 合成 \(\widehat G_\chi\) 在整个窗口上的界；推论 2 (b) 给出 \(L'/L(1,\chi)\) 的粗界。推论 2 (c) 是好素数对 (P2) 中常数 \(4\) 的来源，这个 \(4\) 就是宿主要求中的常数（[[host-conditions]]）。整个推导只用到方盒内没有零点，以及经典的 Perron 公式与 Landau 引理；方盒的宽度 \(\tfrac1{400}\) 与截断点 \(Z=Y^{400K}\) 相互配合。

## 出处

- paper-adriazola-route §8.7 Proposition 8.8（用显式公式的版本；指数 \(400\) 的选取使方盒在截断点处节省 \(Z^{-1/400}\)）。
- paper-rubinstein-zeta §III.1，Theorem III.1.1 的证明 Step 4（式 (III.14)–(III.17)，推论 (a)、(b)）与 Step 5（式 (III.18)、(III.19)）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/TailKExp.lean`（`tailK`）；`Development/AutomorphicArithmetic/MeanSquareBounds/kappaC.lean`（`kappaC`）；`Development/AutomorphicArithmetic/MeanSquareBounds/Kappa4Loglog.lean`（`kappa4_loglog`、`kappa4`）；`Development/AutomorphicArithmetic/MeanSquareBounds/BoxOfS.lean`（`box_of_S`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PrimeSetTwoBounds.lean`（`GoodC`、`Box`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/TailDiff.lean`（`tail_diff_schi`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/TailMertens.lean`（`tail_mertens`）。
