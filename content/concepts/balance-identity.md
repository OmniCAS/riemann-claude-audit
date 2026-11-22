## 陈述

**群与记号**（[[frame]]）。设 \(H\) 是有限交换群，\(\mathfrak G=(\mathbb Z/2)^2\times H\)，元素记为 \(g=(e_1,e_2,h)\)。令
\[
\Phi=\{g:\ e_1=0\},\qquad f=|\Phi|=2|H|,\qquad p_t(g)=g+(1,1,0)+(0,0,t)\quad(t\in H).
\]
\(\Phi\) 是指数 2 的子群（按主线论文 §9.3 的读法，在宿主域上它对应开发的 CM 型 {{status:unverified}}），\(p_t\) 是 \(\mathfrak G\setminus\Phi\) 到 \(\Phi\) 的双射（[[partner-bijection|伙伴双射]]）。记 \(\chi_C(g)=(-1)^{e_1}\)，它是在 \(\Phi\) 上平凡的唯一非平凡特征。

**算术数据**（[[arithmetic-datum]]）。素数 \(q_1,d\)；对每个素数 \(p\)，一个子群 \(I_p\le\mathfrak G\)（“惯性”）与一个元素 \(\sigma_p\in\mathfrak G\)（“Frobenius”）。**宿主事实** \((\mathrm{HF})_S\)（[[host-facts]]）是关于一个有限素数集 \(S\) 的条件：\(d\) 是素数；\(2,q_1\in S\)，\(d\notin S\)；\(p\notin S\cup\{d\}\) 时 \(I_p=0\)；\(p\in S\) 时 \(I_p\subset\Phi\) 且 \(\sigma_p\in\Phi\)；\(I_d=\{0,(1,0,0)\}\)。

**陪集平均与 \(G^\Psi\)**（[[coset-means-g-psi]]）。对 \(\mathfrak G\) 的特征 \(\psi\) 与素数幂 \(p^i\)，令 \(\psi(p^i)=|I_p|^{-1}\sum_{x\in I_p}\psi(i\sigma_p+x)\)（一般的 \(n\) 按素因子相乘；只有素数幂会被 \(\Lambda(n)\) 选中）。给定任意复数 \(\ell(\psi)\)，令 \(G^\Psi(1,y)=G(y)\)（[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]），对 \(\psi\neq1\)
\[
G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi).
\]

**三个量。** 对 \(a>0\)、\(t\in H\)、\(w:\Phi\to(0,\infty)\)，称 \(p\) **惰性**，若 \(p\notin S\cup\{d\}\) 且 \(\sigma_p\notin\Phi\)：
\[
\begin{aligned}
\mathrm{ASK}(a,t,w)&=2\sum_{p\ \text{惰性}}\log p\sum_{i\ge1,\ i\sigma_p\notin\Phi}\max\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr),0\Bigr)+\log d\sum_{i\ge1}\max\Bigl(\frac a{d^i}-w\bigl(p_tg_i\bigr),0\Bigr),\\
\mathrm{MAIN}(a,w)&=a\Bigl(\log a-1-\gamma+\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr),\\
\mathrm{De}(a,t,w)&=\frac1f\sum_{g\notin\Phi}\ \sum_{\psi}\overline{\psi(g)}\;w(p_tg)\;G^\Psi\!\Bigl(\psi,\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
其中 \(g_i\) 是陪集 \(i\sigma_d+I_d\) 中唯一不在 \(\Phi\) 里的元素，内层和遍历 \(\mathfrak G\) 的全部 \(2f\) 个特征。三者分别是[[local-excess-ask|局部超出量]]、[[main-term-fourier-side|主项与 Fourier 侧]]。

**定理（平衡恒等式）。** 在 \((\mathrm{HF})_S\) 下，对任意 \(\ell\)、\(a>0\)、\(t\in H\)、\(w\)，
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]

在归档中这是 `Deduction.ch_balance`，结论逐字为 `(ASK D N a t w : ℂ) - MAIN ell a w = De D ell a t w`，假设是 `HostFactsS D S`、\(a>0\)、\(w\) 在 \(\Phi\) 上为正，以及截断参数 \(N\) 满足 \(a/w(\rho)\le N\)（`ASK` 只数 \(p\le N\)、\(i\le N\)，这一条保证所有非零项都被数到）；同一命题另以 `AskMainBalance` 为名写成一个 `Prop`，其中宿主事实取 \(S=\{2,q_1\}\) 的形式 {{status:code-review}}。归档中的证明由全部模块的内核重放覆盖，那是第三方报告 {{status:third-party}}。主线论文在文中给出了证明（Proposition 7.3，单个二次域的情形是 Proposition 5.1）{{status:paper}}。

**证明。** 下面的论证照主线论文 §7.3 与归档的 `askExp` 写出 {{status:paper}}。

1. *正交性*（[[coset-orthogonality]]、[[character-orthogonality]]）。因为 \(|\mathfrak G|=2f\)，对 \(g\in\mathfrak G\) 与素数幂 \(p^i\)，
\[
\frac1f\sum_\psi\overline{\psi(g)}\,\psi(p^i)=\frac1{f|I_p|}\sum_{x\in I_p}\sum_\psi\psi(i\sigma_p+x-g)=\frac{2}{|I_p|}\,\mathbf 1\bigl[g\in i\sigma_p+I_p\bigr].
\]
2. *哪些素数幂留下来。* 只看 \(g\notin\Phi\)。\(p\notin S\cup\{d\}\)：\(I_p=0\)，权重 2 落在 \(g=i\sigma_p\) 上，而 \(\Phi\) 指数为 2，所以 \(i\sigma_p\notin\Phi\) 当且仅当 \(\sigma_p\notin\Phi\) 且 \(i\) 为奇数。\(p\in S\)：陪集 \(i\sigma_p+I_p\subset\Phi\)，没有贡献。\(p=d\)：陪集有两个元素，恰有一个 \(g_i\notin\Phi\)，权重 \(2/2=1\)。于是
\[
\mathrm{ASK}=\frac1f\sum_{g\notin\Phi}\sum_\psi\overline{\psi(g)}\sum_{n\ge1}\Lambda(n)\,\psi(n)\max\Bigl(\frac an-w_g,0\Bigr),\qquad w_g=w(p_tg).
\]
3. *换成 \(G^\Psi\)。* 记 \(y_g=a/w_g\)。对 \(\psi\neq1\)，内层和等于 \(w_gG^\Psi(\psi,y_g)-a\,\ell(\psi)\)；对 \(\psi=1\)，由 \(G\) 的定义等于 \(w_gG(y_g)+a\log a-a\log w_g-(1+\gamma)a\)。
4. *对 \(g\) 求和。* 第一部分之和就是 \(\mathrm{De}\)。平凡特征的其余部分：\(\mathfrak G\setminus\Phi\) 有 \(f\) 个元素，\(p_t\) 把它双射到 \(\Phi\)，所以得到 \(a\log a-(1+\gamma)a-\tfrac af\sum_{\rho\in\Phi}\log w(\rho)\)。非平凡特征的其余部分是 \(-\tfrac af\sum_{\psi\neq1}\ell(\psi)\sum_{g\notin\Phi}\overline{\psi(g)}\)；\(\mathfrak G\setminus\Phi\) 是 \(\Phi\) 的陪集，**颜色和** \(\sum_{g\notin\Phi}\overline{\psi(g)}\) 在 \(\psi=1\) 时为 \(f\)、在 \(\psi=\chi_C\) 时为 \(-f\)、其余为 0，所以这一部分等于 \(a\,\ell(\chi_C)\)。三部分相加，\(\mathrm{ASK}=\mathrm{De}+\mathrm{MAIN}\)。∎

## 直观理解

这是有限交换群 \(\mathfrak G\) 上的 Fourier 展开，与解析无关。\(\mathrm{ASK}\) 用“斜坡” \(\max(a/n-w,0)\) 加权数那些 Frobenius 落在 \(\Phi\) 之外的素数幂；指示函数 \(\mathbf 1[g\notin\Phi]\) 按特征展开，每个特征 \(\psi\) 拿走一份“扭过的素数和”，正好是 \(G^\Psi(\psi,\cdot)\) 的素数部分。平凡特征给出主项 \(a\log a\)，非平凡特征的线性项 \(y\,\ell(\psi)\) 被颜色和筛到只剩 \(\chi_C\) 一个。剩下的 \(\mathrm{De}\) 是这些扭过的 \(G\) 的带符号组合，在斜坡的各个节点 \(a/w(\rho)\) 处取值。

等式对任意的 \(\ell(\psi)\) 都成立，\(L\) 函数在 \(s=1\) 的值根本不出现。只有在选 \(\ell\) 与宿主[[compatibility-of-ell|相容]]、即 \(\ell(\psi)=\tfrac{L'}{L}(1,\chi)\) 时，\(G^\Psi(\psi,\cdot)\) 才是诱导本原特征 \(\chi\) 的 \(G_\chi\)（[[fourier-dictionary|Fourier 字典]]），恒等式才与 Dirichlet L 函数的零点发生联系；而这种联系由[[windowed-landau-criterion|带窗口的 Landau 判据]]建立，不由恒等式建立。

## 例子

**最小的群。** 取 \(H\) 平凡，\(\mathfrak G=(\mathbb Z/2)^2\)，\(\Phi=\{(0,0),(0,1)\}\)，\(f=2\)，伙伴映射 \(p(e_1,e_2)=(e_1+1,e_2+1)\)：\((1,0)\mapsto(0,1)\)，\((1,1)\mapsto(0,0)\)。四个特征 \(\psi_{\alpha\beta}(e_1,e_2)=(-1)^{\alpha e_1+\beta e_2}\)，其中 \(\chi_C=\psi_{10}\)。颜色和 \(\sum_{g\notin\Phi}\psi(g)=\psi(1,0)+\psi(1,1)\)：

| \(\psi\) | \(\psi_{00}=1\) | \(\psi_{01}\) | \(\psi_{10}=\chi_C\) | \(\psi_{11}\) |
|---|---|---|---|---|
| \(\psi(1,0)+\psi(1,1)\) | \(2=f\) | \(1-1=0\) | \(-2=-f\) | \(-1+1=0\) |

正交性的权重：若 \(\sigma_p=(1,0)\)，则 \(p^1,p^3,p^5,\dots\) 落在 \(g=(1,0)\notin\Phi\)，权重 2，而 \(2\sigma_p=0\in\Phi\)，偶次幂不计；若 \(\sigma_p\in\Phi\)，没有一个幂被计入。

**用一个二次特征实现。** 令 \(d=7\)，对 \(p\neq7\) 取 \(\sigma_p=(e_1,0)\)，\((-1)^{e_1}=(p/7)\)；取 \(S=\{2,11\}\)、\(q_1=11\)（\((2/7)=(11/7)=1\)，所以 \(\sigma_2,\sigma_{11}\in\Phi\)），\(I_p=0\)（\(p\neq7\)），\(I_7=\{0,(1,0)\}\)。宿主事实成立。此时 \(\chi_C(n)=(n/7)\) 对一切 \(n\)：对 \(p\nmid 7\) 是 \((p^i/7)\)，对 \(p=7\) 是陪集上 \(\pm1\) 的平均 0。所以 \(\ell(\chi_C)=\tfrac{L'}{L}(1,(\tfrac\cdot7))\) 时 \(G^\Psi(\chi_C,\cdot)\) 正是模 7 二次特征的 \(G_\chi\)：这就是 Fourier 字典的最小情形。

取常数 \(w\equiv1\)、\(a=10\)。因为 \(w\) 是常数，\(\mathrm{De}=\tfrac12\bigl(2G(10)-2G^\Psi(\chi_C,10)\bigr)=G(10)-G_\chi(10)\)，\(\psi_{01},\psi_{11}\) 因颜色和为 0 而消失，恒等式化为主线论文 Proposition 5.1 的形状：
\[
\mathrm{ASK}=\sum_{n\le10}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac{10}n-1\Bigr),\qquad \chi=(\tfrac\cdot7),
\]
\(\ell\) 两边抵消。逐项：\(n=2,4,8\)（\((2/7)=1\)，在 \(S\) 中）与 \(n=9\)（\(3^2\)，偶次幂）权重为 0；\(n=3,5\) 惰性，权重 2；\(n=7\) 分歧，权重 1。于是
\[
\mathrm{ASK}=2\log3\cdot\tfrac73+2\log5\cdot1+\log7\cdot\tfrac37\approx5.127+3.219+0.834=9.180 .
\]
“恒等式”在这里就是这张权重表：哪些素数幂带权重 2、1、0，完全由 Frobenius 是否落在 \(\Phi\) 中决定。若 \(w\) 不是常数（开发中厚节点与薄节点取值不同），\(\psi_{01},\psi_{11}\) 的项不再消失，它们要靠后面对平移的平均去掉（[[thick-part-averaging]]）。

## 在本问题中的作用

**位置。** 这是第三步（算术引擎）的入口，把链给出的上界接到特征平均上：

1. 第四步的链与簿记（主线论文 Proposition 4.1 与 §7.4 的第一条陈述 `ch_top`）给出对 \(t\in T\) 与提升序号 \(j\) 求和后的上界 \(\sum_t\sum_j\operatorname{Re}\mathrm{De}(a_t,t,w_{u_0,j})\le x^{C\varepsilon}\mathcal B\)；平衡恒等式正是把“\(\mathrm{ASK}\) 不超过 \(\mathrm{MAIN}\) 加误差”改写成这样一个关于 \(\mathrm{De}\) 的上界 {{status:unverified}}。
2. 核心不等式（[[core-inequality]]，归档的 `ch_core`，主线论文 Theorem 7.2 给出带显式常数的证明）对 \(u_0\in A_0\) 平均，去掉 \(\Psi_0\) 之外的全部特征，再对 \(t\in T\) 求和，使保留集 \(K\) 中每个特征得到正权重，得到 \(\sum_{\psi\in K}c_\psi\operatorname{Re}G_\psi(x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\psi\in\Psi_0\setminus K}|G_\psi(x)|\) {{status:paper}}。
3. 左边就是层级函数 \(G_\Xi(x)\)，右边多出的有界特征由辅助素数对控制；这就是[[window-inequality|窗口不等式]]，再由带窗口的 Landau 判据转成零点自由。

**强度在哪里。** 恒等式是精确的、初等的，不损失也不增加任何东西；全部重量在于 \(\mathrm{ASK}\) 的上界。以二次情形估量：节点 \(w\approx b\)、权重 \(a\approx xb\)，于是 \(\mathrm{ASK}\approx w\sum_{n\le x}\Lambda(n)(1-\chi(n))(x/n-1)\approx a\log x\)，与 \(\mathrm{MAIN}\) 同阶；而窗口判据要求 \(G(x)-G_\chi(x)\le x^{1/2+\varepsilon}\)，即 \(\mathrm{ASK}-\mathrm{MAIN}\le w\,x^{1/2+\varepsilon}=a\,x^{-1/2+\varepsilon}\)。所以链必须对惰性素数的超出量给出相对于它自身大小 \(x^{-1/2}\) 的节省，即平方根节省（[[engine-square-root-saving]]）{{status:paper}}。提供这一节省的是可除性不等式与损失界（承重点 (B)，[[load-bearing-b-divisibility]]），不是平衡恒等式。代码地图导读把 `ch_balance` 与 `core_gm` 列为链上“找不到文献”的陈述；这是对出处的记录，不是对正确性的质疑。

## 常见误区

- **名字暗示了它没有的分析。** “平衡”与早期说明中的“显式公式”式的叫法都暗示一种解析内容：零点、围道积分、\(L\) 函数的特殊值。恒等式里一样也没有，它对任意 \(\ell\) 成立（[[explicit-formula-naming]]）{{status:code-review}}。真正的显式公式在[[smoothed-chebyshev-functions|平滑 Chebyshev 函数]]的 Mellin 变换里，由窗口判据使用。
- **把 \(\mathrm{ASK}\) 当成误差项。** \(\mathrm{ASK}\) 是惰性素数幂的正和，大小约 \(a\log x\)；\(\mathrm{ASK}-\mathrm{MAIN}\) 可正可负。恒等式本身不给出任何不等式。
- **漏掉共轭。** \(\mathrm{De}\) 中是 \(\overline{\psi(g)}\)（归档写作 `starRingEnd ℂ (ψ g)`）{{status:code-review}}。因为 \(\ell\) 任意，\(G^\Psi(\bar\psi,\cdot)\) 与 \(G^\Psi(\psi,\cdot)\) 一般不同，不能随手去掉共轭；有的转写把横线丢了。
- **“惰性”是群论条件。** 归档的 `IsInert` 只要求 \(\sigma_p\notin\Phi\)；奇次幂的限制是 \(\Phi\) 指数为 2 的推论，不是定义的一部分 {{status:code-review}}。在实际的宿主域上它对应 \(p\) 在 \(\mathbb Q(\sqrt{-d})\) 中惰性，这是主线论文 §5.1、§9.3 对宿主数据的读法 {{status:unverified}}。
- **以为恒等式说明了链在数什么。** 归档中链所界的素数和 \(S\) 是否就是这里的 \(\mathrm{ASK}\)，是主线论文 §5.1、§4.1 的重构结论 {{status:unverified}}；恒等式只说明 \(\mathrm{ASK}\) 与 \(G\) 的关系。

## 出处

- 主线论文（paper-adriazola-route）§5.1 Proposition 5.1（单个二次域的情形，含 \(a=54321\)、\(w=3.7\) 的数值核对与 \(d=7\) 的图）、§7.2 Theorem 7.2（由超出量到单点的界，即 `ch_core`）、§7.3 Proposition 7.3（超出量恒等式，即 `AskMainBalance`，及其证明）、§7.4（组装：`ch_top`、`ch_core`、`sigA_le`）、§4.1 Proposition 4.1（簿记）、§9.3（宿主数据的编码）。
- 代码地图导读（paper-jaswal-zenodo）§3.6 Proposition 3.3 与证明梗概（`Deduction.ch_balance`、`HostFactsS`、`primVal`、`GPsi`），Table 1（`ch_balance`、`core_gm` 列为找不到文献的陈述）。
- 归档：`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean`（`Deduction.ch_balance`，以及 `CharacterBalance.askExp` 等引理）；`src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean`（`ArithData`、`HostFacts`、`cosetMean`、`primVal`、`GPsi`、`IsInert`、`askP`、`askD`、`ASK`、`MAIN`、`De`、`AskMainBalance`、`ColourSum`、`PartnerBij`）；`src/Formalism/ThickAverageLoss/PartnersToFactorsAt.lean`（`E0`、`InPhi`、`cconj`、`topPl`、`PhiSet`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`HostFactsS`）；`src/Formalism/StatementOC.lean`（`Formalism.Gz`）。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/Algebra/Group/AddChar.lean`（`AddChar.sum_eq_ite`）、`Mathlib/Analysis/Fourier/FiniteAbelian/PontryaginDuality.lean`（`AddChar.sum_apply_eq_ite`）。
- 数值：本站的核对脚本 `projects/11-22-riemann-claude-audit/playground/sample-pages/numerics.py`（\(d=7\)、\(a=10\) 的逐项和与颜色和）。
