## 定义

[[core-inequality|核心不等式]]把平移平均中的位处分成厚与细两类：厚位处的节点接近 \(b\)，它们承载要读出的特征组合；细位处的节点很小，它们检验极大尺度上的素数，只需要证明它们的贡献可以忽略。这一页给出节点与参数必须满足的条件，构造满足它们的节点，并说明这些参数为什么必须取得如此极端。

记号同 [[good-host-conditions]]：\(b=e^{x^\varepsilon}\)，\(a=xb\)，\(X'=\exp(x^{\varepsilon/3})\)，\(b'=a/X'\)，\(f=2n\)；\(w(u_0,j,\rho)\) 是平移 \(u_0\) 处第 \(j\) 次提升在位处 \(\rho\in\Phi\) 的节点；厚位处是 \((0,1,s+u_0)\)，\(s\in T_2\)。

定义（节点与参数的条件）。设 \(x\ge3\)，\(\eta',\theta\ge0\)，\(X',b'>0\)。

(N1) 顶的权：\(|a_\tau/b-x|\le1\)（\(\tau\in T\)）。

(N2) 厚节点：对相对于 \(u_0\) 为厚的 \(\rho\)，\(b\le w(u_0,j,\rho)\le b+\eta'\)。

(N3) 细节点：对其余的 \(\rho\in\Phi\)，\(0<w(u_0,j,\rho)\le2b'\)，并且 \(b'X'\le xb\)。

(CW) 成本窗口：\(2f(x+1)\theta\le\dfrac1x\)，\(6f(x+1)\eta'\le\dfrac bx\)。

(TS) 细尺度：对 \(\mathcal G\) 的每个特征 \(\psi\)（包括平凡特征）与每个 \(y\ge X'/3\)，\(|G^\Psi(\psi,y)|\le\theta y\)（[[real-box-thin-scale]]）。

(RS) 余项大小：\(a\le2xb\)，\(N_T\ge\tfrac12x^{-\varepsilon/8}n\)，\(|T_2|\ge x^{-\varepsilon}n\)，\(m\ge x^{1/2-\varepsilon}\)，\(k\le n^2x^{1/2-\varepsilon}\)。

(SW) 大小窗口：(RS) 加上 \(|T_2|\le n\)、\(m\le x^{1/2+\varepsilon/2}\)、\(xm\le k\) 与 \(x^{3\varepsilon/8}\ge26\)；这正是 [[three-error-shapes]] 命题 2 的假设。

在形式化中厚节点的上界写成 \(b+\eta+1\)，即 \(\eta'=\eta+1\)。

## 陈述

命题 1（节点）。设 \(0<\varepsilon<\tfrac1{52}\)，\(c_h\ge0\)。存在 \(x_0\)，使得对 \(x\ge x_0\)、正整数 \(n\le2x^{9/4}\)、\(m\le2\sqrt x\)、\(W\le32n^2\)、\(h_0=2\lceil x^{c_h}\rceil\)、整数 \(b_1\) 与 \(w_j=b_1+(j+\tfrac12)h_0\)（\(0\le j<m\)）：

(i) 若 \(\lceil b\rceil\le b_1<\lceil b\rceil+W\)，则 \(b\le w_j\le b+\eta'\)，\(\eta'=W+mh_0\)，并且 \(\eta'\le b\)，\(6f(x+1)\eta'\le b/x\)；

(ii) 若 \(b_1=\lceil b'/(xn)\rceil\)，或 \(b'\le b_1-\lfloor b'/x\rfloor\le\tfrac54b'\)，则 \(0<w_j\le2b'\)；

(iii) 若 \(a\le a_\tau\le a+a/(kx^{13})\)（\(k\ge1\)），则 \(|a_\tau/b-x|\le1\)；

(iv) \(b'X'=xb\)，并且 \(\theta=\exp(-x^{\varepsilon/8})\) 满足 \(2f(x+1)\theta\le1/x\)。

命题 2（参数的量级）。(a) (CW) 迫使 \(\theta\le\dfrac1{2fx(x+1)}<\tfrac14x^{-4-8\varepsilon}\)，并使厚节点与 \(b\) 的相对偏差不超过 \(\tfrac1{12}x^{-4-8\varepsilon}\)。

(b) 设 \(\chi\) 的导子为 \(Q\)，\(L(s,\chi)\) 在经典零点区域中没有例外零点。用经典零点区域估计 \(\widehat G_\chi(y)\)，要在 \(y\ge X'/3\) 上得到 \(|\widehat G_\chi(y)|\le\theta y\)，充分条件是 \(\log X'\ge C\bigl(\log Q\cdot\log\tfrac1\theta+\log^2\tfrac1\theta\bigr)\)。宿主的特征有 \(\log Q\le2x^{\varepsilon/5}\log^2x\)；(a) 允许的 \(\theta\) 都满足 \(\log\frac1\theta\ge(4+8\varepsilon)\log x\)；即使取这个量级（\(\log\frac1\theta\asymp\log x\)），也要求 \(\log X'\gtrsim x^{\varepsilon/5}\log^3x\)。

(c) 路线取 \(\theta=\exp(-c_6x^{\varepsilon/8})\)、\(X'=\exp(x^{\varepsilon/3})\)。这时 (b) 的条件是 \(x^{\varepsilon/3}\ge C\bigl(x^{13\varepsilon/40}\log^2x+x^{\varepsilon/4}\bigr)\)，对大的 \(x\) 成立，指数上的余量是 \(\tfrac\varepsilon3-\tfrac{13\varepsilon}{40}=\tfrac\varepsilon{120}\)。

(d) 细节点 \(w\ge\lceil b'/(xn)\rceil\) 处检验的素数幂可以大到 \(a/w\le xnX'=X''\)。

## 证明

命题 1。\(n,m,h_0,W\) 都以 \(x\) 的幂为界，而 \(b,b'\) 与 \(1/\theta\) 比 \(x\) 的任何幂增长都快；取 \(x_0\) 使下面用到的比较成立。(i) \(w_j\ge\lceil b\rceil\ge b\)，\(w_j\le\lceil b\rceil+W-1+(m-\tfrac12)h_0\le b+W+mh_0\)；\(12n(x+1)x\,\eta'\) 以 \(x\) 的幂为界，至多为 \(b\)。(ii) 第一种情形 \(w_j\le b'/(xn)+1+mh_0\le2b'\)；第二种情形 \(b_1\le\tfrac54b'+b'/x\)，\(w_j\le b'(\tfrac54+\tfrac1x)+mh_0\le2b'\)；两种情形 \(w_j>0\)。(iii) \(0\le a_\tau/b-x\le x/(kx^{13})\le1\)。(iv) 前者是 \(b'\) 的定义，后者因为 \(4n(x+1)x\le\exp(x^{\varepsilon/8})\) 对大的 \(x\) 成立。

\(W\) 是宿主域中单位根的个数：\(\mathbb Q(\zeta_W)\subseteq E\)，所以 \(\varphi(W)\le4n\)，又 \(\varphi(W)\ge\sqrt{W/2}\)，故 \(W\le32n^2\)。

命题 2。(a) \(f=2n\ge2x^{2+8\varepsilon}\)，代入 (CW)。

(b) 由 [[smoothed-chebyshev-functions]] 的命题 1(b)，\(\widehat G_\chi(y)=-y\sum_{n>y}\Lambda(n)\chi(n)/n-\psi(y,\chi)\)，两项都由 \(\psi(u,\chi)\)（\(u\ge y\)）控制（分部求和）。截断的显式公式与零点区域 \(\sigma>1-c/\log(Q(|t|+2))\)（[[zero-free-region-dirichlet]]）给出，取截断高度 \(T=\exp(\sqrt{\log u})\)，
\[
\psi(u,\chi)\ll u\exp\Bigl(-\frac{c\log u}{\log Q+\sqrt{\log u}}\Bigr)+u\exp\bigl(-\tfrac12\sqrt{\log u}\bigr).
\]
要使右边不超过 \(\theta u\)，只需 \(\log u\ge C\log Q\log\frac1\theta\) 与 \(\sqrt{\log u}\ge C\log\frac1\theta\)。取 \(\log\frac1\theta\asymp\log x\)（(a) 允许的最大的 \(\theta\) 约为 \(\tfrac14x^{-4-8\varepsilon}\)）得 \(\log X'\gtrsim x^{\varepsilon/5}\log^3x\) 与 \(\log X'\gtrsim\log^2x\)。

(c) 代入 \(\log\frac1\theta=c_6x^{\varepsilon/8}\)：\(\log Q\log\frac1\theta\le2c_6x^{\varepsilon/5+\varepsilon/8}\log^2x=2c_6x^{13\varepsilon/40}\log^2x\)，\(\log^2\frac1\theta=c_6^2x^{\varepsilon/4}\)。(CW)：命题 1 (iv) 对 \(c_6=1\) 写出；对任意 \(c_6>0\)，同样的论证给出 \(4n(x+1)x\le\exp(c_6x^{\varepsilon/8})\) 对大的 \(x\) 成立，所以 (CW) 的第一条成立，第二条与 \(\theta\) 无关。

(d) \(a/w\le a\,xn/b'=xnX'\)。

## 例子

取 \(\varepsilon=\tfrac1{100}\)。(a) 中 \(\theta\) 的上界约为 \(x^{-4.08}\)；路线的 \(\theta=\exp(-x^{0.00125})\) 在 \(x=10^{1000}\) 时是 \(e^{-17.8}\)，在 \(x=10^{10^4}\) 时是 \(e^{-3.2\times10^{12}}\)。\(\log X'=x^{1/300}\)：\(x=10^{1000}\) 时是 \(2154\)，而 (b) 中的 \(x^{\varepsilon/5}\log^3x\) 是 \(10^2\cdot2302.6^3=1.2\times10^{12}\)，条件远不满足；\(x^{\varepsilon/120}\) 要超过 \(\log^2x\)，需要 \(\log x\) 达到约 \(3\times10^5\)。所以这些条件只在极大的 \(x\) 上成立，这是允许的：所有陈述都是“对足够大的 \(x\)”，判据只需要任意远处的窗口。

细位处的尺度：\(x=10^{1000}\) 时 \(X''=xnX'\approx10^{3080}\cdot e^{2154}\)，即约 \(10^{4016}\)，比 \(x\) 大得多。

## 在本问题中的作用

这些条件是核心不等式的假设：(N1)–(N3) 让厚位处的样本点 \(a_\tau/w\) 落在 \(x\) 附近，(CW) 使细位处与厚节点移动的误差合起来不超过 \(2b/x\)，除以厚样本的权重后是 \(4x^{\varepsilon-1}\)，属于指数账目中的 \(\tfrac3{13}\) 部分（[[core-inequality]]、[[window-inequality-at-point]]）。命题 1 说明节点可以这样选；(TS) 由宿主的选取保证（[[good-host-conditions]] 的 (G4)）。

命题 2 记录的是代价。成本窗口把 \(\theta\) 压到 \(x^{-4-8\varepsilon}\) 以下，细尺度条件因而要求对宿主的每个特征（包括平凡特征）在 \(\exp(x^{\varepsilon/3})\) 以上有相对误差极小的素数定理型估计；导子 \(Q_Sqd\) 的大小使经典方法在指数上只留出 \(\tfrac\varepsilon{120}\) 的余量。另一方面，细位处检验到 \(X''\) 的素数幂：记账中的局部超出量包括这些位处，损失的界 (A1) 必须对它们成立（[[seven-inequalities]]）。这些极端的参数能否与余项大小、误差窗口与斜率假设同时被实际的格满足，是几何核心的问题，这里只核对了算术上的相容性 {{status:unverified}}。

## 出处

- paper-adriazola-route §9.1（尺度：\(b\)、\(a\)、\(X'\)、\(b'\)、\(\delta_1\)，以及 \(\theta=\exp(-cx^{\varepsilon/8})\)），§9.2 Proposition 9.2 及其证明与其后的说明（\(W\le32n^2\)，顶的位处），§7.2（定理中对节点的假设），§7.1（`GrowthInequalityForm` 中厚与细的节点）。
- paper-jaswal-zenodo §3.7。
- Davenport 2000：零点区域与算术级数中的素数定理。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`SizesA`，即 (N1)–(N3)）；`Formalism/SizeWindowBrackets/SChain.lean`（`CostWindows`、`RestSize`）；`Formalism/SizeWindowBrackets/GrowthBoundGivesRiemannHypothesis.lean`（`ThinScales`）；`Formalism/SharpRestriction/GlobalSchurBounds/QuadraticLogDerivCongr.lean`（`Nodes_at`，即命题 1）。
