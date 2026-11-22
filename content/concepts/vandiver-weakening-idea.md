## 内容

**公告的说法。** 时间线第 17 条（日期 11/15）说：对 \(H^1\bigl(\mathcal O_E[1/\ell],\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\) 中无法用扭消去的类，要争取 Vandiver 猜想的一个显著弱化。第 4 页的脚注 6 补充了两点：这一弱化仍然很强，作者相信由它可以推出 \(\mathbb Z\) 的若干 \(K\) 群为零、某些 \(K\) 群在 100 左右以内是循环群；又因为手里有 Lichtenbaum 的结果，知道对付这些 \(K\) 群时余量很大 {{status:unverified}}。公告没有给出陈述或证明。

**Vandiver 猜想。** 对奇素数 \(\ell\)，Kummer 判别法说 \(\ell\) 整除分圆域 \(\mathbb Q(\zeta_\ell)\) 的类数，当且仅当 \(\ell\) 整除某个 Bernoulli 数 \(B_k\)（\(k=2,4,\dots,\ell-3\)）的分子（这时称 \(\ell\) 非正则，[[bernoulli-numbers]]）。类群的 \(\ell\) 部分在复共轭下分成负部与正部。负部由 Bernoulli 数控制（[[stickelberger-theorem]]、[[herbrand-ribet]]）；[[vandiver-conjecture|Vandiver 猜想]]断言正部总是零，即 \(\ell\nmid h(\mathbb Q(\zeta_\ell)^+)\)。它至今未被证明。

**上同调的写法。** 对数域 \(F\)、素数 \(\ell\) 与整数 \(e\)，令 \(S_\ell\) 为 \(\ell\) 上方的素位与无穷素位，
\[
\text{Ш}^1_\ell(F,e)=\ker\Bigl(H^1\bigl(G_{F,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\to\prod_{v\mid\ell}H^1\bigl(F_v,\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\Bigr)
\]
（[[sha-of-tate-twist]]、[[tate-shafarevich-groups]]）。由 [[poitou-tate-duality|Poitou–Tate 对偶]]，它的长度与 \(H^2(G_{F,S_\ell},\mathbb Z_\ell(e+1))\) 的一个子群相同；后者在 \(\ell\) 为奇数时同构于 \(K_{2e}(\mathcal O_F)\otimes\mathbb Z_\ell\)（[[quillen-lichtenbaum]]、[[algebraic-k-theory]]）。复共轭把群分成 \((-1)^e\) 与 \((-1)^{e+1}\) 两个特征子空间（[[sign-decomposition]]）：负部的长度由广义 Bernoulli 数 \(B_{e+1,\eta}\) 的赋值控制；正部是"Vandiver 部分"，在 \(F=\mathbb Q\) 时，\(\ell\) 处的 Vandiver 猜想推出偶数 \(e\) 的群为零。所以公告所说"无法用扭消去的类"就是这些 \(\text{Ш}\) 群中的类。

**开发的形式 (V)。** 归档的 `UpperTheory.Top.VWin` 定义为 `∀ ψ : PChar, VWinAt ψ 401`。读出来是：对每个本原特征 \(\psi\)、每个 \(0<\varepsilon<\tfrac1{52}\) 与每个满足 \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\) 的函数 \(e(x)\)，存在 \(J\ge1\) 与 \(X_0\)，使得对每个 \(X\ge X_0\) 与尺度 \(X^{1/J}\) 上的每个窗口素数对 \((q,d)\)，存在 \(Y\)，\(X^{1/J}\le Y\)、\(Y^2\le X\)，使对一切 \(x\in[Y,Y^2]\) 与每个 [[chi-field|\(\chi\) 域]] \(E\)（\(\mathbb Q(\zeta_N)\) 中被 \(a\equiv\pm1\bmod 2^{e(x)+2}\)、\(\psi(a)=1\)、\((a/q)=(a/d)=1\) 的那些 \(a\) 固定的子域），对 \(E\) 的每个代数闭包与每族局部数据：所有 \(0<e'<t\) 的 \(\text{Ш}\) 长度有限，且对每个有限素数集 \(S\)
\[
\sum_{\ell\in S}\log\ell\sum_{1\le e'<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}^1_\ell(E,e')\le\sqrt{\exp(x^\varepsilon)},\qquad t=\lfloor x^{401}\rfloor
\]
（[[sha-window-bound-v]]）{{status:code-review}}。这里的长度是 `Module.length ℤ_[l]` {{status:code-review}}。

**对应已确认，深部未核对。** "公告第 17 条的类"与"(V) 控制的群"是同一类对象：在扭位处，链上格的整性损失 `etaSum` 由 `LinkN_at` 界定，界中的一项 `∑' l, vvTerm D l` 正是 \(\log\ell\cdot\sum_e\operatorname{len}\text{Ш}\) 的和 {{status:code-review}}。(V) 本身的证明（符号分解、负部的 Stickelberger 型界、正部经剩余可约表示的自守性、Iwasawa 理论给出的例外扭与窗口引理、有效有限性 Lemma K）只有各份重构的文字描述，本站没有核对，主线论文也把其中几块列为未读完的包 {{status:unverified}}。

## 直观理解

**分母从哪里来。** 链上的映射要保持整结构，但投影到 Hecke 本征分量会引入分母：一个同余模。它的大小由 Selmer 群与 \(\text{Ш}\) 群的长度控制。用特征扭可以消去一部分类，剩下的就必须直接给出上界。

**为什么"弱化"够用。** Vandiver 型的陈述会说这些群为零；论证只需要它们的加权总长度不超过 \(\exp(\tfrac12x^\varepsilon)=\sqrt b\)，而这个预算与链上其余各项相比极其宽松（[[sha-budget]]）。弱化体现在两处：只要上界、不要消失；只在适当的窗口里要。但它在另一个方向上更强：域 \(E\) 的次数约为 \(4x^{2+8\varepsilon}\)，扭指数一直到 \(x^{401}\)，界要对整族一致。

**脚注里的 \(K\) 群。** \(F=\mathbb Q\) 时上面的群与 \(K_{2e}(\mathbb Z)\) 的 \(\ell\) 部分紧密相连（\(\ell\) 上方的局部项为零时两者长度相同），而这些 \(K\) 群的阶由 \(\zeta\) 在负整数处的值表示（Lichtenbaum 猜想，交换域情形已由主猜想得到，[[lichtenbaum-conjecture]]、[[iwasawa-main-conjecture]]）。有了阶的公式，先验的大小就已知，这大概就是脚注说的"余量"。

## 例子

**\(\ell=5\)：全部为零。** \(\mathbb Q(\zeta_5)\) 次数 4，判别式 \(5^3=125\)，两个复素位，Minkowski 界是
\[
\Bigl(\frac4\pi\Bigr)^2\frac{4!}{4^4}\sqrt{125}\approx1.621\times0.09375\times11.18\approx1.70<2 ,
\]
所以每个理想类含范数为 1 的理想，类数为 1。类群的 \(5\) 部分为零，按 \(\zeta\) 情形导读 §III.9 的命题 G3（膨胀–限制的经典论证），\(\text{Ш}^1_5(\mathbb Q,e)=0\) 对一切 \(e\neq0\) 成立。

**\(\ell=691\)、\(e=11\)：负部不为零。** \(B_{12}=-\tfrac{691}{2730}\)，\(691\) 是素数，所以 \(691\) 非正则。\(e=11\) 是奇数，\(\eta=1\) 满足 \(\eta(-1)=(-1)^{e+1}\)，这是负部。负部的 Stickelberger 型上界（长度不超过 \(v_\ell\bigl(\prod_{p\le e+2}p\cdot B_{e+1,\eta}\bigr)\)）在这里给出
\[
v_{691}\Bigl(\prod_{p\le13}p\cdot B_{12}\Bigr)=v_{691}\Bigl(30030\cdot\frac{-691}{2730}\Bigr)=v_{691}(-691\cdot11)=1 ,
\]
而经典的结果 \(K_{22}(\mathbb Z)\cong\mathbb Z/691\) 说明这个群确实非零，长度为 1。这一项对 (V) 左边的贡献是 \(\log691\approx6.54\)。

所以这些群可以为零，也可以不为零；Vandiver 猜想只预言正部为零，负部由 Bernoulli 数决定。(V) 对两部分一视同仁，只给加权总长度的上界。

## 在本问题中的作用

- **位置。** 第六部[Tate–Shafarevich 群的窗口界](#/book/gal-sha)与[加部：自守同余](#/book/gal-plus)两章的出发点；负部与正部分别是[[minus-part-bound-m]]与[[plus-part-bound-p]]。
- **它进入论证的地方。** 按主线论文的重构，(V)（主线论文称接口陈述 R4 的一部分）只在一处进入：作为 `LinkDIV` 在扭位处的假设，经损失界 `LinkN`（[[loss-at-twisted-places]]）进入可除性不等式；在宿主域的存在中，`supplyChi` 的唯一假设是 `VWinAt` 形式的 R4 {{status:unverified}}。
- **承重点。** 正部的界依赖于常数一致的剩余可约自守性提升，这是承重点 (D)（[[load-bearing-d-sha-plus]]）{{status:unverified}}。主线论文说找不到这一陈述的先例，把它与迭代 theta 提升链、链长的选取并列为三个没有先例的想法；代码地图导读把它的几个组成部分（`LinkN`、`CorGK`、Lemma K）列为找不到文献的陈述。

## 常见误区

- **这里的 \(\text{Ш}\) 不是椭圆曲线的 Tate–Shafarevich 群。** 它是分圆 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\) 的局部平凡类。
- **"弱化"不等于"容易"。** 它不要求消失，但要求对次数约 \(4x^{2+8\varepsilon}\) 的域、到 \(x^{401}\) 的全部扭一致成立。
- **界是 \(\exp(\tfrac12x^\varepsilon)\)，不是 \(\tfrac12x^\varepsilon\)。** 被界定的和本身已经带着 \(\log\ell\)；形式陈述的右边是 \(\sqrt{\exp(x^\varepsilon)}\)（[[sha-bound-size-correction]]）{{status:code-review}}。
\(- **(V)\) 不推出 \(K\) 群为零。** (V) 只给总长度的上界，不断言任何一个群为零。脚注说的 \(K\) 群消失与循环性不是 (V) 的字面推论，本站也没有在任何文本中找到这样的推导 {{status:unverified}}。

## 出处

- 公告（alpoge-remark）第 4 页时间线第 17 条与脚注 6（\(K\) 群、Lichtenbaum）。
- 主线论文（paper-adriazola-route）§1（弱化的 Vandiver 陈述作为没有先例的想法；Kurihara、Lichtenbaum 的联系）、§1.2（R4：扭位处的局部项由分圆域 \(\text{Ш}\) 群的长度界定）、§4.2（`LinkN` 与 `DIVinN`）、§4.6（R4 的两个界 `LinkN`、`VWin` 及其机制）、§6（接口陈述 R4）、§9.4（`supplyChi` 以 `VWinAt` 为唯一假设）、§11（内部包）。
\(- \zeta\) 情形导读（paper-rubinstein-zeta）§I.9（第 17 步对应 §I.7 “Denominators”）、§III.9（陈述、用法、证明结构、\(\mathbb Q\) 与 \(\mathbb Q(i)\) 的最简单情形，命题 G3）。
- 代码地图导读（paper-jaswal-zenodo）§5.1（陈述）、Table 1（`LinkN`、`CorGK`、Lemma K 无文献）、Table 3（公告第 17 步对应 `VWin` 与 `vwin_of_row`）。
- Washington 1997（*Introduction to Cyclotomic Fields*）：Kummer 判别法、Vandiver 猜想、Herbrand–Ribet 定理；M. Kurihara, Compositio Math. 81 (1992)（Vandiver 猜想与 \(\mathbb Z\) 的 \(K\) 群）；S. Lichtenbaum, LNM 342 (1973)（\(\zeta\) 值与 \(K\) 群）；B. Mazur, A. Wiles, Invent. Math. 76 (1984)（主猜想）；C. Soulé 1979（\(K\) 群的有限性）。
- 本仓库 `paper/parts/06-galois/24-sha.tex`（PDF 总稿中的窗口界与负部定理）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`UpperTheory.Top.VVle`、`IsChiField`、`WinPair`、`PageN`、`VAt`、`VWinAt`、`VWin`）；`src/Formalism/GaloisCohomology/Statement.lean`（`Formalism.GaloisCohomology.shaLen`）；`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`vvTerm`、`LinkN_at`、`LinkN`）。
