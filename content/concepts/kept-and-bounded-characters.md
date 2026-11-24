## 定义

对平移平均之后，Fourier 一侧只剩下在 \(A_0\) 上平凡的特征（[[core-inequality]]）。这一页把它们分成两类：组成 \(G_{\operatorname{cyc}\psi}\) 的保留特征，以及只需要绝对值估计的有界特征；并说明顶的份额怎样给出权重 \(\tfrac1{3o+1}\)。

记号同 [[host]]：\(\mathcal G=(\mathbb Z/2)^2\times H\)，\(A_0\le H\) 的指数为 \(o\)，\(T\subseteq H\) 是顶的集合，\(N_T=|T|\)。令
\[
\Psi_0=\{\psi:\ \psi(0,0,s)=1\ \text{对一切}\ s\in A_0\},\qquad X^\pm=\{\psi\in\Psi_0:\ \psi(1,0,0)=\pm1\}.
\]
\((1,0,0)\) 是 \(d\) 处惯性群的生成元，\(\psi(1,0,0)=\pm1\)。设 \(\Lambda\) 是层级，\(K\) 是它的本原特征集（[[level]]），\(\chi_\psi\) 是 \(\psi\) 经 Artin 映射诱导的本原特征（[[fourier-dictionary]]）。

定义 1。\(\psi\in\Psi_0\) 称为**保留的**（kept），若 \(\psi\in X^+\) 且 \(\chi_\psi\in K\)；保留特征的集合记作 \(\mathcal K_A\)。\(\Psi_0\) 中其余的特征称为**有界的**（bounded）：\(X^+\) 中 \(\chi_\psi\notin K\) 的特征，以及 \(X^-\) 的全部特征。对 \(\psi\in \mathcal K_A\)，若 \(\psi\) 在 \(\{0\}\times H\) 上平凡，令 \(c_\psi=1\)，否则 \(c_\psi=c\)。

定义 2（特征假设 (KB)）。设 \(c\in[-1,1]\)，\(M_\Psi,K_o,C_E\ge0\)，\(\varepsilon>0\)，\(x>0\)，\(\ell\) 是非平凡特征上的常数。称 (KB) 成立，如果

(KB1) 平凡特征是保留的；

(KB2) 每个保留特征属于 \(\Psi_0\) 且在 \((1,0,0)\) 处取值 \(1\)；

(KB3) \(|\Psi_0|\le M_\Psi\)；

(KB4) 对每个在 \(\{0\}\times H\) 上非平凡的保留特征 \(\psi\)，\(\bigl|\sum_{\tau\in T}\psi(0,0,\tau)-c\,N_T\bigr|\le M_\Psi\,x^{-1+\varepsilon}N_T\)；

(KB5) 非平凡的保留特征有 \(|\ell(\psi)|\le K_o\)，有界特征有 \(|\ell(\psi)|\le C_E\log x\)。

## 陈述

引理 1（指数）。\(|\Psi_0|=4\,|H/A_0|=4o\)。

引理 2（份额给出权重）。设 \(\delta\ge0\)，并且对每个 \(\gamma\in H\)，
\[
\Bigl|\#\{\tau\in T:\tau-\gamma\in A_0\}-\lambda_\gamma N_T\Bigr|\le\delta N_T,\qquad \lambda_\gamma=\frac4{3o+1}\ (\gamma\in A_0),\quad \lambda_\gamma=\frac3{3o+1}\ (\gamma\notin A_0).
\]
则 \(H\) 的每个在 \(A_0\) 上平凡的非平凡特征 \(\chi\) 满足 \(\bigl|\sum_{\tau\in T}\chi(\tau)-\frac{N_T}{3o+1}\bigr|\le o\,\delta N_T\)。

命题 3（由宿主条件得到 (KB)）。设 \(x>0\)，宿主对循环层级 \(\Lambda=\operatorname{cyc}\psi_0\) 满足以 \(C\) 为常数的[[host-conditions|宿主条件]] (E1)–(E6)，顶在误差 \(x^{-1+\varepsilon}\) 内有期望份额，\(\ell\) 与宿主相容。则 (KB) 以 \(c=\frac1{3o+1}\)、\(M_\Psi=4o\)、\(K_o=\sum_{\xi\in K,\,\xi\ne1}|\frac{L'}L(1,\xi)|\)、\(C_E=C\) 成立。

命题 4（读出保留特征与有界特征）。在命题 3 的假设下：

(a) 用 [[host-field-existence]] 命题 1 (v) 的记号 \(\psi_{\alpha,\beta,j}=(\alpha,\ \beta+\varepsilon_j,\ \psi_0^j)\)（\(\varepsilon_j\) 是 \(\psi_0^j\) 的奇偶性），保留特征恰是 \(\psi_{0,0,j}\)（\(0\le j<o\)），共 \(o\) 个；有界特征是 \(\psi_{\alpha,\beta,j}\)，\((\alpha,\beta)\ne(0,0)\)，共 \(3o\) 个，对应于扭 \(\xi(\tfrac\cdot q)^\beta(\tfrac\cdot d)^\alpha\)，\(\xi\in\langle\psi_0\rangle\)；

(b) \(\displaystyle\sum_{\psi\in \mathcal K_A}c_\psi\operatorname{Re}G^\Psi(\psi,x)=G_{\operatorname{cyc}\psi_0}(x)\)；

(c) \(\displaystyle\sum_{\psi\in\Psi_0\setminus \mathcal K_A}|G^\Psi(\psi,x)|\le4o\,x^{1/2+\varepsilon}\)。

## 证明

引理 1。\(\mathcal G\) 的特征是 \((\mathbb Z/2)^2\) 的 \(4\) 个特征与 \(H\) 的特征之积；在 \(\{0\}\times\{0\}\times A_0\) 上平凡当且仅当 \(H\) 的因子在 \(A_0\) 上平凡，即是 \(H/A_0\) 的特征，有 \(o\) 个。

引理 2。令 \(\gamma_1=0,\gamma_2,\dots,\gamma_o\) 代表 \(A_0\) 的陪集，\(n_i\) 是 \(T\) 落在第 \(i\) 个陪集中的元素个数。\(\chi\) 在陪集上是常数，且诱导 \(H/A_0\) 的非平凡特征，所以 \(\sum_i\chi(\gamma_i)=0\)（[[character-orthogonality]]），
\[
\sum_{i=1}^o\chi(\gamma_i)\lambda_{\gamma_i}=\frac{4+3\sum_{i\ge2}\chi(\gamma_i)}{3o+1}=\frac{4-3}{3o+1}=\frac1{3o+1}.
\]
于是 \(\sum_\tau\chi(\tau)-\frac{N_T}{3o+1}=\sum_i\chi(\gamma_i)(n_i-\lambda_{\gamma_i}N_T)\)，\(o\) 项中每一项的绝对值至多 \(\delta N_T\)。

命题 3。由 [[fourier-dictionary]] 的 (b)，\(\psi\mapsto\chi_\psi\) 是单射。(KB1)：平凡特征属于 \(X^+\)，\(\chi_1=1\in K\)。(KB2)：保留特征按定义属于 \(X^+\)。(KB3)：(E1) 说宿主的 \(o\) 等于层级的 \(o\)，再用引理 1。(KB4)：在 \(\{0\}\times H\) 上非平凡的保留特征在 \(H\) 上的限制是 \(H/A_0\) 的非平凡特征，由 (E4) 与引理 2（\(\delta=x^{-1+\varepsilon}\)），误差至多 \(o\,x^{-1+\varepsilon}N_T\le4o\,x^{-1+\varepsilon}N_T\)。(KB5)：由相容性，\(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\)，保留特征的 \(\chi_\psi\in K\)，有界特征由 (E6)。

命题 4。(a) 由 [[fourier-dictionary]] 的 (d)，\(\chi_{\psi_{\alpha,\beta,j}}\) 诱导 \((\tfrac\cdot d)^\alpha(\tfrac\cdot q)^\beta\psi_0^j\)，导子是 \(d^\alpha q^\beta\) 乘以 \(\psi_0^j\) 的导子。\(\psi(1,0,0)=(-1)^\alpha\)，所以 \(X^+\) 是 \(\alpha=0\)。\(K_\psi\) 中的特征的导子整除 \(\psi_0\) 的导子 \(M\)，而 \(q\nmid M\)，所以 \(\beta=1\) 的特征不保留；\(\alpha=\beta=0\) 的 \(o\) 个特征 \(\psi_{0,0,j}\) 的 \(\chi=(\psi_0^j)^*\) 恰是 \(K_\psi\)。(b) 由 (a) 与 [[fourier-dictionary]] 的 (c)，左边是 \(G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\xi\ne1}G_\xi(x)\)，即[[level]]中的 \(G_{\operatorname{cyc}\psi_0}(x)\)。(c) 由 (E5)，每个有界特征有 \(|\widehat G_{\chi_\psi}(x)|\le x^{1/2+\varepsilon}\)，个数至多 \(|\Psi_0|=4o\)。

## 例子

[计算一栏](#/computations?at=host-averaging)中模 \(7\) 的三阶特征的宿主：\(o=3\)，\(\tfrac1{3o+1}=\tfrac1{10}\)，\(|A_0|=8\)。顶 \(T\) 取 \(A_0\) 中 \(8\) 个元素、其余两个陪集中各 \(6\) 个，\(N_T=20\)，份额恰为 \(\tfrac4{10}\) 与 \(\tfrac3{10}\)；于是 \(\frac1{N_T}\sum_\tau\psi_0^j(\tau)=1,\ 0.1,\ 0.1\)（\(j=0,1,2\)），与引理 2 一致。如果三个陪集的份额相等，系数是 \(0\)，\(\psi_0\) 的各次幂就不会以正权重留下。份额改成 \(7,7,6\)（\(\delta=0.05\)）时，\(|\sum_\tau\psi_0(\tau)-2|=1.732\)，不超过 \(o\delta N_T=3\)。

在 \(x=10^5\) 处，保留部分是 \(G(x)+\tfrac1{10}\bigl(G_{\psi_0}+G_{\bar\psi_0}\bigr)(x)=3.671+\tfrac2{10}\cdot24.984=8.668\)，即 \(G_{\operatorname{cyc}\psi_0}(10^5)\)。九个有界特征的 \(|\widehat G_\chi(10^5)|\) 从 \(5.8\)（导子 \(3\)）到 \(1151.6\)（导子 \(3507\)），后者超过 \(\sqrt x=316.2\)：这个宿主的 \(q,d\) 很小，没有按好素数对选取。路线中 \(\log q\) 与 \(\log d\) 是 \(Y\) 的幂，(E5) 的界是[辅助素数对](#/book/h-primes)一章的内容。

## 在本问题中的作用

命题 3 与命题 4 是[[core-inequality|核心不等式]]与 \(G_{\operatorname{cyc}\psi_0}\) 之间的桥：核心不等式在 (KB) 之下给出 \(\sum_{\mathcal K_A}c_\psi\operatorname{Re}G^\Psi(\psi,x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\Psi_0\setminus \mathcal K_A}|G^\Psi(\psi,x)|\)，命题 4 把左边读成 \(G_{\operatorname{cyc}\psi_0}(x)\)，把右边的和界为 \(4o\,x^{1/2+\varepsilon}\)，这就是指数账目中的最后一个 \(+\varepsilon\)（[[window-inequality-at-point]]）。

权重 \(\tfrac1{3o+1}\) 来自较大的份额 \(\tfrac4{3o+1}\)：在每个非平凡的陪集特征上，\(\tfrac4{3o+1}\) 与 \((o-1)\) 个 \(\tfrac3{3o+1}\) 的组合只剩 \(\tfrac{4-3}{3o+1}\)。这是 [[level]] 中权重的来历。在 \(\zeta\) 的情形 \(o=1\)，\(A_0=H\)，没有非平凡的保留特征，有界特征是三个二次扭，平均后剩下的组合是 \(G+G_{(\cdot/q)}-G_{(\cdot/d)}-G_{(\cdot/qd)}\)，即权 \((1+\chi_q)(1-\chi_d)\)（[辅助素数与宿主域](#/book/part-host)）。

## 出处

- paper-adriazola-route §9.4 Lemma 9.6 与其后的说明（引理 2，\(c=1/(3o+1)\)，\(\nu=o\,x^{-1+\varepsilon}\)），§9.3 第 8 项（\(X_\pm\)、保留特征与 (E1)–(E6) 的完整陈述），§7.4（`CharsA` 的要求：\(\nu=4o\,x^{-1+\varepsilon}\)，有界特征是 \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)）。
- paper-jaswal-zenodo §3.7。
- paper-kramer-unpacking 式 (2.17)。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`PsiA`、`wtA`、`GmA`、`SigA`、`CharsA`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`Frame.Xp`、`Frame.Xm`、`HostRaw.Kept`、`HostRaw.Bounded`、`KeptInXp`、`BoundedCharsPointwise`）；`Development/AutomorphicArithmetic/PrimitiveCosets/CardPsiA.lean`（引理 1）、`TopsSum.lean`（`UpperTheory.Comparison₂.tops_sum`，引理 2）、`charsA.lean`（命题 3）、`GmAEq.lean`（命题 4 (b)）、`SigALe.lean`（命题 4 (c)）、`CoreAtH.lean`（`keptA`、`koOf`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean`（`Frame.lam`、`Frame.Shares`、`EAtH`）。
