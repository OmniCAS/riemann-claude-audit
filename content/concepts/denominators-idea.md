## 内容

提升不必保持整结构。在自守形式的局部类型被扭过的位处，链上的格会失去整性：提升把整格映到的格不再包含在目标的整格里，要乘上一个分母才回到整格中。上一节说过，周期与用来扭的 Hecke 特征无关，所以一部分分母可以靠换一个特征去扭来消掉；消不掉的部分由 Tate 扭的 Tate–Shafarevich 群度量。

设 \(F\) 是数域，\(\ell\) 是素数，\(S_\ell\) 是 \(\ell\) 上方的位与无穷位，\(G_{F,S_\ell}\) 是 \(F\) 的在 \(S_\ell\) 之外不分歧的极大扩张的 Galois 群。对整数 \(e\)，**Tate 扭的 Tate–Shafarevich 群**是
\[
\text{Ш}^1_\ell(F,e)=\ker\Bigl(H^1\bigl(G_{F,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\to\prod_{v\mid\ell}H^1\bigl(F_v,\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\Bigr)
\]
（[[sha-of-tate-twist]]）。\(e=0\) 时它是把 \(\ell\) 上方的素理想取为平凡之后的类群的 \(\ell\) 部分的对偶；\(e\ge1\) 时它是这个类群的高次类比。对奇素数 \(\ell\) 与 CM 域 \(F\)，复共轭把它分成正部与负部。负部由 Bernoulli 数控制。Vandiver 猜想断言 \(\ell\) 不整除 \(\mathbb Q(\zeta_\ell)\) 的极大实子域的类数，即 \(\mathbb Q(\zeta_\ell)\) 的类群的正部没有 \(\ell\) 挠（[[vandiver-conjecture]]）；它至今未被证明，\(\text{Ш}^1_\ell(F,e)\) 的正部是它的高次类比。

Vandiver 型的陈述只涉及正部；负部一般不为零，下面 \(\ell=37\) 的例子就是一个。这条路线需要的是另一种陈述：窗口上正部与负部合在一起的一个加权总长度的界（[[sha-window-bound-v]]）：

断言 (V)。设 \(\psi\) 本原，\(0<\varepsilon<\tfrac1{52}\)。存在 \(J\ge1\)，使对一切充分大的尺度 \(X\) 与尺度 \(X^{1/J}\) 上每一对合格的辅助素数，都有 \(Y\) 满足 \(X^{1/J}\le Y\)、\(Y^2\le X\)，并且对一切 \(x\in[Y,Y^2]\)，记 \(t=\lfloor x^{401}\rfloor\)、\(E\) 为尺度 \(x\) 上的宿主域，群 \(\text{Ш}^1_\ell(E,e)\)（\(1\le e<t\)）都有限，且
\[
\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e)\le\exp\bigl(\tfrac12x^\varepsilon\bigr).
\]

(V) 与 Vandiver 型的陈述互不蕴含。(V) 只用一个很大的量去界一个加权的总长度，不断言任何正部消失；Vandiver 型的陈述不控制负部，也不涉及这里的域与扭：域 \(E\) 的次数约为 \(4x^{2+8\varepsilon}\)，扭一直到 \(x^{401}\)。称 (V) 为 Vandiver 猜想的弱形式，指的是它对正部的要求远低于正部消失。

这条路线对 (V) 的论证分三步。第一步，对奇的 \(\ell\)，长度按复共轭分成正部与负部，负部由 Bernoulli 数的赋值界住，界是 \([E:\mathbb Q]\) 与 \(t\) 的多项式；这是 Iwasawa 主猜想或 Gauss 和的 Euler 系能给出的那类结果。第二步，除去有限多个小素数，路线声称正部也有多项式的界，要用自守表示的 Galois 表示之间的同余；这是整个论证的承重点之一（[[load-bearing-d-sha-plus]]）。第三步，在剩下的小素数处，Iwasawa 理论说至多有 \(R\) 个例外的扭；把尺度分成 \(R+1\) 段，鸽笼原理给出一个避开所有例外的窗口 \([Y,Y^2]\)。多项式的界远小于 \(\exp(\tfrac12x^\varepsilon)\)。

窗口正是从这里来的：这个论证只在避开例外的尺度上给出界。把 \([Y,Y^2]\) 按宿主的需要重新标度，得到前面各节用的窗口 \([Z,Z^{3/2}]\)；为了在重新标度后的点上用到这个界，扭要取到 \(x^{400}\)，指数 \(401\) 与条件 \(\varepsilon<\tfrac1{52}\) 都由此而来。

## 例子

负部与 Bernoulli 数的关系可以在 \(\ell=37\) 上看到。由 \(t/(e^t-1)=\sum_nB_nt^n/n!\) 算得
\[
B_{32}=-\frac{7709321041217}{510},\qquad7709321041217=37\cdot208360028141 .
\]
在偶数 \(2\le n\le34\) 中，\(37\) 只整除 \(B_{32}\) 的分子；\(100\) 以下的非正则素数只有 \(37\)、\(59\)、\(67\)。由 Herbrand 定理与 Ribet 的逆定理，\(\mathbb Q(\zeta_{37})\) 的类群在特征 \(\omega^{1-32}=\omega^5\) 上的分量非零，\(\omega\) 是模 \(37\) 的 Teichmüller 特征。\(\omega^5\) 是奇特征，所以这个分量在负部，正如负部由 Bernoulli 数控制。Vandiver 猜想说正部没有 \(37\) 挠，对 \(\ell=37\) 这已经验证过。

(V) 中的量大得惊人。\(\varepsilon=0.01\) 时，界 \(\exp(\tfrac12x^\varepsilon)\) 在 \(x=10^{100}\) 处只有 \(e^5\approx150\)，在 \(x=10^{1000}\) 处约为 \(e^{5\times10^9}\)；而负部的多项式界约是 \([E:\mathbb Q]\,t^2\log(tN_E)\)，即 \(x^{802+O(1)}\) 量级。指数函数最终压过任何多项式，但只在非常大的 \(x\) 上：这里的论证都是渐近的存在性论证。

## 在本问题中的作用

(V) 在论证中只沿一条线被用到：宿主供给定理以它为唯一的假设，在指数为 \(\tfrac32\) 的窗口的每个尺度上给出宿主，同时带着上面的长度界（[[supply-theorem]]）；这个界再界住扭位处的整性损失，进入记账中的大小不等式 (A4)。陈述与证明的结构在[Tate–Shafarevich 群的窗口界](#/book/gal-sha)一章，正部在[加部与自守同余](#/book/gal-plus)，扭位处的损失在[扭位处的损失与 Wach 模](#/book/gal-wach)，背景在[分圆域与 Iwasawa 理论](#/book/gal-bg-iwasawa)与[Galois 上同调与对偶](#/book/gal-bg-cohomology)。它是这条路线中在文献里没有已知先例的三样东西之一。

## 常见误区

这里的 Tate–Shafarevich 群属于分圆的 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\)，不是椭圆曲线的 Tate–Shafarevich 群。“Vandiver 猜想的弱化”也不意味着证明了 Vandiver 猜想的任何一个实例。

## 出处

- Vandiver 猜想与 Kummer 的工作：Washington 1997；Herbrand 1932；Ribet 1976；Mazur–Wiles 1984（主猜想）；Kolyvagin 1990、Rubin 1990（Gauss 和的 Euler 系）。验证到 \(2^{31}\) 的计算：Hart–Harvey–Ong 2017。
- paper-jaswal-zenodo §5.1、§5.2、Table 1（(V) 的重构，找不到文献）。
- paper-rubinstein-zeta §III.9（Theorem G 的陈述与指数 \(401\) 的解释）、§I.7（“Denominators”）。
- paper-kramer-unpacking Ch. 9（Lemma 9.4，重新标度）。
- paper-adriazola-route §6（R4）、§9。
- alpoge-remark，时间线第 17 条与第 4 页的说明。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`VVle`、`VAt`、`VWinAt`、`VWin`）。
- 数值：Bernoulli 数用 Python 的有理数精确计算。
