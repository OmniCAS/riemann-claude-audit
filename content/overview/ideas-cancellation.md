这是整条证明的中心：三条定理从两侧界定同一个 Gram 行列式，一个巨大的主量在比较中相消，剩下的余项乘以链长 \(m\) 被误差界住，除以 \(m\ge\sqrt x\) 就得到指数 \(\tfrac12\)。从三条定理到最终的界，本书有完整的证明；三条定理本身的证明分布在第 33–68 章，本书目前只读了它们的陈述。

## 要比较的量

固定 \(18480\) 的倍数 \(q_0\) 与素数 \(d\equiv q_0/2-1\pmod{q_0}\)，\(K=\mathbb Q(\sqrt{-d})\)。对每个大整数 \(x\)，证明固定一组可容许数据（[[sizes-of-data]]）：尺度 \(x<x_1<b\)，\(x^{10^6}\le x_1\)，\(x_1^{10^6}\le b\)；求导的阶 \(a=xb\)；提升的个数 \(m\in[\sqrt x,2\sqrt x]\)；秩 \(k\ge x^5/2\)；CM 域 \(E=K(\zeta_{q_1})\)，它的 \(f\ge x^{11}\) 个无穷位构成群 \(\Phi\cong(\mathbb Z/q_1)^\times\)，其中 *\(a\)-位* \(\Phi_a\) 模 \(q_0\) 余 \(1\)，稀疏的 *\(b\)-位* \(\Phi_b\) 余 \(-1\)；位的权 \(\kappa\) 在 \(\Phi_b\) 上是 \(b\)，其余是 \(a/x_1\)。

记 \(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\)，并令
\[
s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda_K(\nu)\Bigl(\frac y\nu-\kappa(-\nu\tau)\Bigr)_+,\qquad s_\infty(j)=\log j!+j\log\frac M\Omega .
\]
\(s_{\mathrm{fin}}\) 是在位 \(\tau\) 处求 \(y\) 阶导数时被保证的可除性（[新的“整数”](#/ideas-cm-integers)），\(s_\infty\) 是记在一个 \(j\) 阶导数上的大小。由它们定义（[[total-remainder]]）：

- **主量** \(h=mk\sum_{\tau\in\Phi}\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr)\)：\(m\) 次提升在约 \(k\) 个方向上求导，可除性未能偿还的那部分代价；它至少是 \(x^4fa\)。
- **余项** \(\mathrm{rem}=\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr)\)：\(a\)-位上的素数和减去期望值 \(s_{\mathrm{main}}=a(\log(a/\bar\kappa)+c_1)\)。

两个截断的恒等式把余项写成素数余项（[[one-sided-bound]]，命题 2）{{status:proof}}：
\[
\mathrm{rem}=a\Bigl(\#\Phi_b\bigl(R_{q_0}(x)-R_{q_0}(x_1)\bigr)+\#\Phi_a\,R_1(x_1)\Bigr).
\]
\(x_1\) 处的项由素数定理变得可以忽略，所以 \(\mathrm{rem}\) 本质上是 \(a\,\#\Phi_b\,R_{q_0}(x)\)：上界 \(\mathrm{rem}\) 就是上界 \(R_{q_0}(x)\)。

## 三条定理

目标空间 \(\mathcal T\) 是不定酉群 \(\mathrm U(Y_0)\) 上好形式的一个 \(D\) 维空间（\(Y_0\) 有 \(\lfloor m/2\rfloor\) 个负号）。对每个扭 \(\xi\)（一个反分圆的 Hecke 特征），\(\Theta_\xi\) 是 \(m\) 次 theta 提升构成的链 \(Y_0\to\cdots\to Y_m\)，终点 \(\mathrm U(Y_m)\) 是定酉群；目标形式的整性就通过 \(\Theta_\xi\) 在 \(Y_m\) 上读出（[[target-lattice]]）。源空间 \(\mathcal S\) 由定酉群 \(\mathrm U(X_0)\) 上的代数模形式构成，其中的形式经正规化的 Poincaré 映射 \(\mathfrak p_g\)（\(g\) 取遍一个有限群 \(\bar G\)）进入 \(\mathcal T\)。**协体积**是 \(\Theta_1\) 下的像的 Gram 行列式在各共轭处的对数，**指标**度量一族离整有多远（[[main-inequality]]）。记 \(E_0=fa\log^4b\)。

**定理 A（短形式）。** \(\mathcal S\) 由满足 \(\|\Theta_1\mathfrak p_g\varphi\|_\sigma^2\le\exp(h-m\,\mathrm{rem}+E_0)\)（对一切 \(g,\sigma\)）的整形式 \(\varphi\) 张成；对有限集 \(\Sigma\subset\bar G\)，每个成员都落在某个 \(\mathfrak p_g(\mathcal S^{\mathrm{int}})\)（\(g\in\Sigma\)）中的有限族，指标至多为 \(\#\Sigma\cdot\dim\mathcal S\cdot2fa\log^3b\)。

**定理 B（足够多的形式）。** 有 \(\Sigma\subset\bar G\)，\(\#\Sigma\dim\mathcal S\le5D\log(1+2b^2)\)，使 \(\sum_{g\in\Sigma}\mathfrak p_g(\mathcal S)\) 的维数至少是 \((1-4/b^2)D\)。

**定理 C（整形式是长的）。** \(\mathcal T\) 中 \(n\ge(1-4/b^2)D\) 个线性无关的形式，若指标至多为 \(\delta\)、协体积至多为 \(c\)，则 \(c+2\delta\ge D\,(h-3E_0)\)。

三条定理的证明本书只读了陈述 {{status:statement}}：A 在[上界](#/book/part-upper)，用到[theta 函数的导数](#/book/part-derivatives)；B 在[张成](#/book/part-spanning)；C 在[行列式与一次提升](#/book/part-determinant)与[同余](#/book/part-congruences)。

## 什么与什么相消

由 A 与 B 取 \(\mathcal T\) 中 \(n\) 个短的整形式作为基。由 Hadamard 不等式，它们的协体积至多为 \(n(h-m\,\mathrm{rem}+E_0)\)；指标至多为 \(D\,I_0\)，\(I_0=10\log(1+2b^2)\,fa\log^3b\)。定理 C 给出
\[
D\,(h-3E_0)\le n\,(h-m\,\mathrm{rem}+E_0)+2D\,I_0 .
\]
两边都有主量 \(h\)，系数是 \(D\) 与 \(n\)，二者只差因子 \(1-4/b^2\)；\(h\) 相消，再用 \(D\le2n\)，得到

**主不等式。** \(m\,\mathrm{rem}\le fa\log^5b\)（[[main-inequality]]）{{status:proof}}。

主量至少是 \(x^4fa\)，但从来不需要算出它的值：它通过 A 进入上界，通过 C 进入下界。剩下的误差都比它至少小一个因子 \(x^4/\log^5b\)：提升的大小 \(fa\log^4b\)（定理 A），指标计两次 \(20\log(1+2b^2)fa\log^3b\)（定理 A 与 B），协体积 \(3fa\log^4b\)（定理 C）。所以每条定理都必须几乎是精确的：A 要几乎精确地捕捉提升的可除性，B 只能损失维数的 \(4/b^2\)，C 不能损失主量的任何部分。

定理 A 内部还有两处相消：每个素数 \(\ell\) 处要求的可除指数 \(g_\ell\)（增益）在大小与赋值之间相消；常数 \(\tfrac{L'}L(1,\chi_d)\) 在 \(s_\infty(a)\) 与 \(s_{\mathrm{main}}\) 之间相消（[新的“整数”](#/ideas-cm-integers)）。

## 二分之一从哪里来

由两个截断的恒等式与主不等式（[[one-sided-bound]]，命题 3）{{status:proof}}，
\[
R_{q_0}(x)\le\frac{\varphi(q_0)\log^6b}{m}+|R_{q_0}(x_1)|+\log b\cdot|R_1(x_1)| .
\]
\(\log^5b\) 来自主不等式，另一个 \(\log b\) 来自 \(\#\Phi_a/\#\Phi_b\le\log b\)；因子 \(1/m\) 是链的收益：余项对 \(m\) 次提升中的每一次都进入定理 A 的上界一次。数据满足 \(m\ge\sqrt x\)、\(\log b\le2x^{\eta}\)，\(x_1\) 处的项由素数定理小于 \(x^{-2}\)，于是
\[
R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta},
\]
取 \(7\eta\le\varepsilon\) 即得 \(R_{q_0}(x)\le x^{-1/2+\varepsilon}\) {{status:proof}}。

指数 \(\tfrac12\) 是 \(m\asymp\sqrt x\) 中指数的倒数，形状与 Stepanov 的平衡相同：收益是 \(1/m\)，代价随 \(m^2\) 增长。证明中有三个不等式要求 \(m^2\) 不超过 \(x\) 乘以 \(\log b\) 的幂（定理 C 中一次提升的代价、扭的分母，定理 A 中层 \(N\) 处的损失）；把 \(m\) 取成 \(x^{1/2+\theta}\)，界至少变差 \(x^{5\theta}\) 倍（[[one-sided-bound]]，命题 5）。各量的大小见[[sizes-of-data]]的表。

## 出处

- 定义与恒等式：Lean `New.Data.primeSum`、`New.Data.jetSize`、`New.Data.mainAmount`、`New.Data.totalRemainder`、`New.Data.totalRemainder_eq`（提交 `72fead10`）；证明见 [[total-remainder]] 与 [[one-sided-bound]]。
- 空间的符号：`GUIDE.md` §2，Lean `New.Data.signsY`、`New.Data.negCount_gridSigns`（\(Y_j\) 有 \(\lfloor(m-j)/2\rfloor\) 个负号），目标形式 `New.Data.targetForms` 及 `New/Reduction/IntegralTargetForms.lean` 的文件头（提交 `72fead10`）。
- 三条定理与主不等式：Lean `New.Data.span_short_integralRamified_eq_top`、`New.Data.indexLe_normalizedPoincare`（定理 A），`New.Data.enough_forms`（定理 B），`New.Data.integral_forms_long`（定理 C），`New.star_inequality`（提交 `72fead10`），以及证明该不等式的文件开头的误差表；证明见 [[main-inequality]]。
- 最终的界：Lean `New.Data.primeRemainder_le`、`New.eventually_primeRemainder_natCast_le`、`New.eventually_primeRemainder_le_rpow`（提交 `72fead10`）。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§2.4–2.7（增益的相消、各量的大小），§9（定理 A、B、C 与定理 9.4，第 36–37 页；定理 9.6，第 37 页）。
- Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），第 9–10 步与“Iteration and the square root”一节。
