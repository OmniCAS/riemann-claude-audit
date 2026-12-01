## 陈述

设 \(\mathbb k\) 是有 \(q\) 个元素的有限域，\(\bar{\mathbb k}\) 是它的代数闭包，\(T\colon\bar{\mathbb k}^\times\to\mathbb C^\times\) 是一个单射的乘法特征。对 \(\mathbb k\) 的有限扩张 \(\mathbb F_{q^d}\)，\(T\) 给出同构 \(x\mapsto\theta_x\)，从 \(\mathbb F_{q^d}^\times\) 到它的特征群。\(\theta\) 称为**正则的**，如果 \(\theta,\theta^q,\dots,\theta^{q^{d-1}}\) 两两不同；\(\theta_x\) 正则当且仅当 \(x\) 生成 \(\mathbb F_{q^d}\)，即 \(x\) 的极小多项式 \(P\) 的次数是 \(d\)。

**定义**。度为 \(r\) 的**标签**（label）是 \(\mathbb k[X]\) 中首一、无平方因子、常数项不为零的 \(r\) 次多项式 \(c\)。对 \(d\) 次首一不可约的 \(P\neq X\)，\(\tau_P\) 是 \(\mathrm{GL}_d(\mathbb k)\) 的由正则特征 \(\theta_x\)（\(x\) 是 \(P\) 的一个根）给出的 Green 尖特征；在特征多项式不可约、有根 \(z\in\mathbb F_{q^d}\) 的元素 \(g\) 上，
\[
\tau_P(g)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_x\bigl(z^{q^i}\bigr),\qquad \tau_P(1)=\prod_{i=1}^{d-1}(q^i-1).
\]
对标签 \(c=P_1\cdots P_s\)，\(\Xi_c\) 是 \(\tau_{P_1},\dots,\tau_{P_s}\) 的抛物诱导乘积，是 \(\mathrm{GL}_r(\mathbb k)\) 上的类函数；\(e_c\in\mathbb C[\mathrm{GL}_r(\mathbb k)]\) 是由 \(\Xi_c\) 按通常的公式 \(e_c=\tfrac{\Xi_c(1)}{|\mathrm{GL}_r(\mathbb k)|}\sum_g\overline{\Xi_c(g)}\,g\) 构成的元素。乘法特征 \(\chi\) 由 \(\mathbb k^\times\) 中的一个元素 \(x_\chi\) 命名，即 \(\chi=\theta_{x_\chi}|_{\mathbb k^\times}\)。

定理（Green）。(a) 每个 \(\tau_P\) 是尖的不可约特征，只依赖于 \(P\)，不依赖于根的选取；\(\Xi_c\)（\(c\) 取遍度为 \(r\) 的标签）是 \(\mathrm{GL}_r(\mathbb k)\) 的两两不同的不可约特征，关于类函数的内积标准正交。

(b) 诸 \(e_c\) 是两两正交的中心幂等元；对一族有限域 \(\mathbb k_w\) 与每个域上的一个标签 \(c_w\)，张量积 \(\bigotimes_we_{c_w}\) 是 \(\prod_w\mathrm{GL}_r(\mathbb k_w)\) 的群代数中两两正交的中心幂等元。

(c) \(\Xi_c\cdot(\chi\circ\det)=\Xi_{c'}\)，其中 \(c'\) 的根是 \(c\) 的根乘以 \(x_\chi\)。

(d) 设 \(l\in\mathbb k^r\) 非零，\(x_\chi\) 不是 \(c\) 的根。则 \(e_c\) 消灭 \(\sum_h\chi(\det h)^{-1}h\)，和取遍形如 \(h=1+ul^{\mathsf T}\)（\(u\in\mathbb k^r\)）的可逆矩阵。

(e) \(\operatorname{Re}\Xi_c(1)\ge0\)，并且 \(|\Xi_c(1)|^2/|\mathrm{GL}_r(\mathbb k)|\ge(1-r/q)/q^r\)。

这是 Green 对 \(\mathrm{GL}_r(\mathbb k)\) 的特征理论中只涉及尖特征及其在无平方因子多项式上的乘积的部分：经典定理给出全部不可约特征（由 \(\mathbb k[X]\) 上的分拆值函数编号），这里只用标签给出的那些。

## 证明

(a) 是 Green 的定理：\(\tau_P\) 由从 Coxeter 环面诱导的特征与 Steinberg 特征得到，内积在 Hall 代数中计算，乘积 \(\Xi_c\) 的正交性来自各因子两两不同。(b) 是 (a) 与特征标的正交关系的推论：不可约特征 \(\chi\) 的元素 \(\tfrac{\chi(1)}{|G|}\sum_g\overline{\chi(g)}g\) 是中心幂等元，不同的不可约特征给出的两两正交；直积群上的张量积同理。(c)：\(\chi\circ\det\) 在 Coxeter 环面上是 \(\chi\circ N_{\mathbb F_{q^d}/\mathbb k}=\theta_{x_\chi}\circ N\)，乘以它就是把正则特征 \(\theta_x\) 换成 \(\theta_{x_\chi x}\)。(d)：这些 \(h\) 的和张成从逐点固定超平面 \(\ker l\) 的群诱导的表示，取特征 \(\chi\circ\det\)（\(\det h\) 就是 \(h\) 在 \(\mathbb k^r/\ker l\) 上的作用），它的不可约成分的标签都以 \(x_\chi\) 为根，所以与 \(e_c\) 正交。(e) 来自 \(\tau_P(1)\) 的公式与抛物诱导的次数。完整的证明见出处。∎

## 例子

\(d=2\)：尖表示的维数是 \(q-1\)；正则特征有 \((q^2-1)-(q-1)=q^2-q\) 个，按 \(\theta\sim\theta^q\) 成对，所以 \(\mathrm{GL}_2(\mathbb F_q)\) 有 \((q^2-q)/2\) 个尖表示。\(q=2\) 时 \(\mathrm{GL}_2(\mathbb F_2)\cong S_3\)，只有一个尖表示，维数 \(1\)：它是符号特征。验证特征标公式：三阶元的特征多项式 \(x^2+x+1\) 不可约，根 \(z\in\mathbb F_4\) 是三次本原单位根；\(\theta\) 是 \(\mathbb F_4^\times\) 的三阶特征，\(\tau=-(\theta(z)+\theta(z^2))=-(\omega+\omega^2)=1\)，正是三轮换的符号。\(\mathbb F_2\) 上度为 \(2\) 的标签只有 \(X^2+X+1\)，因为 \(X+1\) 是唯一常数项非零的一次多项式，而 \((X+1)^2\) 有平方因子。

\(q=3\)、\(r=2\)。度为 \(2\) 的标签有四个：\((X-1)(X+1)=X^2-1\)，以及三个不可约的 \(X^2+1\)、\(X^2+X+2\)、\(X^2+2X+2\)。第一个给出主序列 \(\operatorname{Ind}_B^G(\theta_1\otimes\theta_{-1})\)，维数 \(q+1=4\)；后三个给出尖表示，维数 \(q-1=2\)。\(|\mathrm{GL}_2(\mathbb F_3)|=48\)，(e) 的下界是 \((1-\tfrac23)/9=\tfrac1{27}\)，而 \(2^2/48=\tfrac1{12}\)、\(4^2/48=\tfrac13\) 都不小于它。\(X^2+X+2\) 与 \(X^2+2X+2\) 的根是 \(\mathbb F_9^\times\) 的 \(8\) 阶元（例如 \(1\pm i\)，\(i^2=-1\)），即本原多项式；\(X^2+1\) 的根 \(\pm i\) 只有 \(4\) 阶。取 \(\chi\) 为 \(\mathbb F_3^\times\) 的符号特征，\(x_\chi=-1\)：由 (c)，乘以 \(\chi\circ\det\) 把 \(X^2+X+2\) 换成根乘以 \(-1\) 的 \(X^2+2X+2\)，而 \(X^2+1\) 与 \(X^2-1\) 不变。

## 在本问题中的作用

主线在选定位上用这些特征来取出目标形式（[[labels-good-forms]]）。在 \(p_0\)、\(p_1\) 之上的每个选定位 \(w\)，层是主同余子群，它的商是 \(\mathrm{GL}_r(\mathbb k_w)\)；一族标签称为好的，如果没有标签以 \(q_2\) 次单位根为根，并且在 \(p_0\) 与 \(p_1\) 之上各至少有一个本原标签。由 (b)，好族的幂等元 \(\bigotimes_we_{c_w}\) 之和 \(e_0\) 是中心投影，它在主层形式上的像就是目标形式（[[target-forms]]）。(d) 用于伪提升的周期（[[false-lifts]]），(e) 用于定理 B 主项中“坏份额”的估计（[[energy-estimate]]），(b) 中幂等元的正交性用于链的范数与分母的界（[[chain-norm-factorisation]]、[[denominator-bound]]），中心投影也用于把 Galois 表示与标签对齐（[[lift-settings]]）。Hall 代数中尖类函数的计算另外用于 Hecke 算子初等因子的缺陷计数（[[defect-count]]）。

## 出处

- Green 1955（有限一般线性群的特征标）；Springer 1974；Carter 1985（有限 Lie 型群）；Serre 1977（特征标的正交关系与中心幂等元）。
- Lean（提交 `72fead10`）：`Lib/LocalGL/Green/TauFunctions.lean`（`New.greenTau`、`New.labelChar`、`New.IsLabel`、`New.charName`、`New.rankInner_greenTau`、`New.labelChar_degree_bounds`）；`Lib/LocalGL/Green/LabelCharacters.lean`（`New.IsLabel.isIrreducibleChar_labelChar`、`New.labelIdem_orthogonal`、`New.isCentralProj_tupleIdem`、`New.tupleIdem_orthogonal`、`New.evalGL_labelChar_mul_det`、`New.hyperplaneSum_mul_labelIdem`）；`Lib/LocalGL/Green/CuspidalFunctions.lean`（`New.Hall.isCuspidal_greenCuspidal`）；`New/UpperBound/Objects/LabelsAndIndexTypes.lean`（`New.IsPrimitivePolynomial`、好族的幂等元）。
- Liu，*The Rhythm of Primes*，附录 B.13，定理 B.25，第 469 页；§15.4，命题 15.6，第 85 页。
