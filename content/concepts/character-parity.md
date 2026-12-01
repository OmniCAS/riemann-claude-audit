## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。因为 \(\chi(-1)^2=\chi(1)=1\)，所以 \(\chi(-1)\in\{1,-1\}\)。\(\chi(-1)=1\) 时称 \(\chi\) 为**偶特征**（even character），\(\chi(-1)=-1\) 时称为**奇特征**（odd character）。记 \(\mathfrak a=\mathfrak a(\chi)\in\{0,1\}\) 为由 \(\chi(-1)=(-1)^{\mathfrak a}\) 确定的**奇偶指标**，则对一切整数 \(n\)，
\[
\chi(-n)=(-1)^{\mathfrak a}\chi(n).
\]

奇偶性是特征群到 \(\{\pm1\}\) 的同态 \(\chi\mapsto\chi(-1)\)：\((\chi\psi)(-1)=\chi(-1)\psi(-1)\)，\(\bar\chi\) 与 \(\chi\) 同奇偶，主特征是偶的。对 \(N\ge3\)，\(-1\not\equiv1\pmod N\)，由[[character-orthogonality|正交关系]] \(\sum_\chi\chi(-1)=0\)，所以奇特征与偶特征各有 \(\varphi(N)/2\) 个；\(N=1,2\) 时只有一个特征，它是偶的。若 \(\chi\) 的阶 \(o\) 是奇数，则 \(\chi(-1)^o=\chi^o(-1)=1\)，与 \(\chi(-1)=\pm1\) 合起来得 \(\chi(-1)=1\)：奇数阶的特征总是偶的。因为 \(-1\) 与每个模数互素，[[induced-character|诱导特征]]与诱导它的本原特征同奇偶。

奇偶性决定[[completed-dirichlet-l-function|完全 L 函数]]的 \(\Gamma\) 因子
\[
\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a),\qquad \Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2).
\]

## 直观理解

\(\Gamma\) 因子为什么由 \(\chi(-1)\) 决定，可以从函数方程的证明看出来。对偶特征，\(\theta\) 级数 \(\theta_\chi(t)=\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\) 不恒为零：\(t\to\infty\) 时它由 \(n=\pm1\) 两项 \(2e^{-\pi t/N}\) 主导。它的 Mellin 变换给出 \(\Gamma(s/2)L(s,\chi)\)。对奇特征，\(n\) 与 \(-n\) 两项相消，这个级数恒等于零，必须换成 \(\sum_{n}\chi(n)\,n\,e^{-\pi n^2t/N}\)。多出的因子 \(n\) 把 Mellin 变换中的 \(\Gamma(s/2)\) 变成 \(\Gamma((s+1)/2)\)，这就是 \(\gamma_\chi\) 中的 \(\mathfrak a\)（[[functional-equation-dirichlet]]）。

于是奇偶性也决定平凡零点的位置。设 \(\chi\) 是非主的本原特征。完全 \(L\) 函数是整函数，所以 \(\gamma_\chi\) 在 \(s=-\mathfrak a-2k\)（\(k\ge0\)）处的单极点必须被 \(L(s,\chi)\) 的零点抵消：偶特征在 \(s=0,-2,-4,\dots\) 为零，奇特征在 \(s=-1,-3,-5,\dots\) 为零。模 \(1\) 的特征是例外：\(\zeta(0)=-\tfrac12\neq0\)，\(\Gamma_{\mathbb R}(s)\) 在 \(s=0\) 的极点没有被抵消，完全 \(\zeta\) 函数在那里有极点（[[completed-zeta]]）。

在 Galois 一侧，\(\chi(-1)\) 是复共轭在 \(\chi\) 对应的交换域上的作用。偶特征对应实域，奇特征对应虚域；对二次域的特征 \(\chi_D\)，\(\chi_D(-1)\) 就是判别式 \(D\) 的符号（[[quadratic-character-field]]）。

## 例子

模 \(5\)。\(-1\equiv4=2^2\)，所以 \(\chi(-1)=\chi(2)^2\)。按 [[dirichlet-character]] 中的记号 \(\chi_k(2)=i^k\)，\(\chi_k(-1)=(-1)^k\)：\(\chi_0\) 与 \(\chi_2=(\cdot/5)\) 是偶的，\(\chi_1,\chi_3\) 是奇的，各 \(2=\varphi(5)/2\) 个。

用 \(s=0\) 处的值可以看到平凡零点。对非主特征，\(L(0,\chi)=-\frac1N\sum_{a=1}^{N}a\,\chi(a)\)（由 [[hurwitz-zeta]] 的 \(\zeta(0,x)=\tfrac12-x\) 得到）。对偶特征 \(\chi_2\)，\(\sum a\chi_2(a)=1-2-3+4=0\)，所以 \(L(0,\chi_2)=0\)，这是 \(s=0\) 处的平凡零点。对奇特征 \(\chi_1\)，\(\sum a\chi_1(a)=1+2i-3i-4=-3-i\)，所以 \(L(0,\chi_1)=\tfrac{3+i}5\neq0\)；它的平凡零点在 \(s=-1,-3,\dots\)。

模 \(8\)。\(\chi_{-4}(7)=-1\)，\(\chi_{-8}(7)=-1\)，\(\chi_8(7)=1\)：\(\chi_{-4}\) 与 \(\chi_{-8}\) 是奇的，对应虚二次域 \(\mathbb Q(i)\) 与 \(\mathbb Q(\sqrt{-2})\)；\(\chi_8\) 是偶的，对应实二次域 \(\mathbb Q(\sqrt2)\)。

模 \(7\)。\(3\) 生成 \((\mathbb Z/7\mathbb Z)^\times\)，\(-1\equiv6\equiv3^3\)，所以 \(\chi(-1)=\chi(3)^3\)。取 \(\chi(3)=e^{2\pi ik/6}\)（\(k=0,\dots,5\)），得 \(\chi(-1)=(-1)^k\)。\(k=1,3,5\) 的三个特征是奇的，其中 \(k=3\) 给出 \((\cdot/7)\)，与 \((-1/7)=(-1)^{(7-1)/2}=-1\) 一致；\(k=0,2,4\) 的三个是偶的，其中 \(k=2,4\) 是两个 \(3\) 阶特征，符合“奇数阶的特征是偶的”。

## 在本问题中的作用

对 \(\operatorname{Re}s>0\)，\(\Gamma_{\mathbb R}(s+\mathfrak a)\) 的自变量 \((s+\mathfrak a)/2\) 实部为正，不是 \(\Gamma\) 的极点，而 \(\Gamma\) 没有零点，所以 \(\gamma_\chi(s)\) 有限且不为零（[[endgame-reduction]] 的引理 2）。因此在临界带中 \(L(s,\chi)\) 与完全 \(L\) 函数的零点相同，可以用函数方程把 \(\operatorname{Re}s<\tfrac12\) 的零点反射到 \(\operatorname{Re}s>\tfrac12\)；主线正是这样从半平面上的非零性 (S2) 得到临界线上的陈述（[[endgame-reduction]] 的命题 6），其中引理 4 还用到诱导特征与诱导它的本原特征奇偶性相同。

奇偶性还决定[[choice-of-d]]中 theta 级数的权。\(K=\mathbb Q(\sqrt{-d})\)（\(d\equiv3\pmod4\)）的特征 \(\chi_d=(\cdot/d)\) 是奇的，因为 \((-1/d)=-1\)；所以特征 \(\psi\) 的扭 \(\psi\chi_d\) 的奇偶性与 \(\psi\) 相反，表示 \(\Gamma_j(s)L(s,\psi\chi_d)\) 的是权为 \(z^je^{-\pi z^2}\) 的 theta 级数，\(j\) 是扭的奇偶性（[[dirichlet-theta-series]]，[[choice-of-d]] 的引理 7）。每个 \(\psi\) 对所有 \(d\) 确定同一个奇偶性，所以只出现 \(j\) 的两个值。

## 常见误区

“偶”指的是 \(\chi(-1)=1\)，与 \(n\) 的奇偶无关；偶特征在奇数上照样可以非零。另外，模 \(N>1\) 的主特征有 \(L(0,\mathbf 1_N)=0\)，那来自 Euler 因子 \(1-p^{-s}\)（\(p\mid N\)）在 \(s=0\) 的零点，而不是 \(\Gamma\) 因子（[[l-function-imprimitive-factors]]）。

## 出处

- Davenport 2000：奇偶性、\(\theta\) 级数与函数方程中的 \(\mathfrak a\)。
- Washington 1997：\(L(0,\chi)\) 与广义 Bernoulli 数，偶特征与实交换域。
- Lean，commit `72fead10`：`Lib/Analytic/ZeroSymmetry.lean` 中的 `New.gammaFactor_changeLevel`（Mathlib 的 `DirichletCharacter.gammaFactor` 对偶特征是 \(\Gamma_{\mathbb R}(s)\)，对奇特征是 \(\Gamma_{\mathbb R}(s+1)\)）；`Lib/Analytic/DirichletTheta.lean` 中的 `New.gaussianMonomial` 与 `New.hasMellin_thetaSeries_char`（带假设 \(\chi(-1)=(-1)^j\)）。
