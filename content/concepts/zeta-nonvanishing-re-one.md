## 陈述

**定理。** 对一切实数 \(t\neq0\)，\(\zeta(1+it)\neq0\)。与 [[euler-product|Euler 乘积]]合起来：\(\zeta\) 在闭半平面 \(\operatorname{Re}s\ge1\) 上除极点 \(s=1\) 外没有零点。对任意 Dirichlet 特征 \(\chi\)，\(L(s,\chi)\neq0\) 在 \(\operatorname{Re}s\ge1\) 上同样成立（平凡特征除去 \(s=1\)，[[l-nonvanishing-re-one]]）。

**证明（3–4–1 不等式）。** 对一切实数 \(\theta\)，
\[
3+4\cos\theta+\cos2\theta=2(1+\cos\theta)^2\ge0 .
\]
设 \(\sigma>1\)。由 \(\log\zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k\)，有 \(\log|\zeta(\sigma+it)|=\sum_{p,k}\tfrac1k p^{-k\sigma}\cos(kt\log p)\)，于是
\[
\log\bigl|\zeta(\sigma)^3\zeta(\sigma+it)^4\zeta(\sigma+2it)\bigr|=\sum_{p,k}\frac{p^{-k\sigma}}{k}\bigl(3+4\cos(kt\log p)+\cos(2kt\log p)\bigr)\ge0,
\]
即 \(|\zeta(\sigma)|^3|\zeta(\sigma+it)|^4|\zeta(\sigma+2it)|\ge1\)。假设 \(\zeta(1+it)=0\)（\(t\neq0\)）。令 \(\sigma\to1^+\)：\(\zeta(\sigma)^3\sim(\sigma-1)^{-3}\)；\(\zeta(\sigma+it)=O(\sigma-1)\)，四次方是 \(O((\sigma-1)^4)\)；\(\zeta(\sigma+2it)\) 有界，因为 \(1+2it\neq1\) 不是极点。乘积是 \(O(\sigma-1)\to0\)，与 \(\ge1\) 矛盾。

对特征 \(\chi\) 用 \(L(\sigma,\chi_0)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\)，\(\chi_0\) 是同模的平凡特征。唯一需要另外处理的是 \(\chi^2=1\)、\(t=0\)，即实特征在 \(s=1\) 处：这时 \(L(1,\chi)\neq0\) 是 Dirichlet 定理的核心，要用别的方法（类数公式或正性论证）。

## 直观理解

若 \(\zeta(1+it)=0\)，那么对"大多数"素数 \(p\) 必须有 \(p^{-it}\approx-1\)，使 \(\log|\zeta(\sigma+it)|\) 趋于 \(-\infty\)。但那样 \(p^{-2it}\approx+1\)，\(\zeta(\sigma+2it)\) 就会像 \(\zeta(\sigma)\) 一样在 \(\sigma\to1\) 时变大，仿佛 \(1+2it\) 处有极点，这不可能。3–4–1 不等式把这一推理量化：权重 3、4、1 使组合恒为非负。

这条定理是素数定理的关键输入：\(\psi(x)\sim x\) 等价于 \(\zeta\) 在 \(\operatorname{Re}s=1\) 上没有零点（[[prime-number-theorem]]）。原因是：\(\int_1^\infty(\psi(x)-x)x^{-s-1}dx=-\tfrac{\zeta'(s)}{s\,\zeta(s)}-\tfrac1{s-1}\)（\(\operatorname{Re}s>1\)）只有在 \(\zeta\) 于直线 \(\operatorname{Re}s=1\) 上无零点时才能连续延拓到这条直线上，而 Tauber 型定理（Wiener–Ikehara）正是从这种边界上的连续性推出 \(\psi(x)/x\to1\)。它比 RH 弱得多，却已经需要真正的论证：Euler 乘积在 \(\sigma=1\) 上不收敛。

加上 \(\zeta'/\zeta\) 的部分分式（[[hadamard-product]]），同一个 3–4–1 组合给出定量的结论：若 \(\beta+i\gamma\) 是零点且 \(|\gamma|\ge2\)，则 \(1-\beta\ge c/\log|\gamma|\)。这就是 de la Vallée Poussin 的零点区域（[[zero-free-region-zeta]]），它给出带误差项 \(x\,e^{-c\sqrt{\log x}}\) 的素数定理。

## 例子

**不等式本身。** \(\theta=\pi\)：\(3-4+1=0\)，等号成立；\(\theta=\pi/2\)：\(3+0-1=2\)。展开验证：\(2(1+\cos\theta)^2=2+4\cos\theta+2\cos^2\theta=3+4\cos\theta+\cos2\theta\)。

**数值。** 取第一个零点的纵坐标 \(t=14.134725\)。在 \(\sigma=1.1\)：\(|\zeta(1.1+it)|\approx0.377\)，乘积 \(|\zeta(1.1)^3\zeta(1.1+it)^4\zeta(1.1+2it)|\approx44.4\)；在 \(\sigma=1.01\)：\(|\zeta(1.01+it)|\approx0.331\)，乘积 \(\approx2.38\times10^4\)。\(|\zeta(\sigma+it)|\) 虽小，却不会像 \((\sigma-1)\) 那样趋于零，而 \(\zeta(\sigma)^3\approx(\sigma-1)^{-3}\) 迅速增大，乘积远大于 1。同一个 \(t\) 在 \(\sigma=\tfrac12\) 处是零点：零点离直线 \(\operatorname{Re}s=1\) 有距离 \(\tfrac12\)。

**实特征在 \(s=1\)。** 3–4–1 论证管不到的情形由类数公式处理：对虚二次域 \(\mathbb Q(\sqrt d)\)（\(d<0\) 为判别式），\(L(1,\chi_d)=\dfrac{2\pi h}{w\sqrt{|d|}}>0\)，\(h\) 是类数，\(w\) 是单位根个数（[[class-number-formula-dirichlet]]）。取 \(\mathbb Q(i)\)：\(d=-4\)、\(h=1\)、\(w=4\)，右边是 \(2\pi/(4\cdot2)=\pi/4\)，正是 \(L(1,\chi_4)=1-\tfrac13+\tfrac15-\cdots\)。

**直线 \(\operatorname{Re}s=1\) 上的值。** \(|\zeta(1+i)|\approx1.095\)，\(|\zeta(1+10i)|\approx1.395\)，\(|\zeta(1+14.1347i)|\approx0.326\)，\(|\zeta(1+100i)|\approx1.634\)。在第一个零点的纵坐标处 \(|\zeta(1+it)|\) 明显变小，因为水平距离 \(\tfrac12\) 处有一个零点；但它不为零。定理不给出 \(|\zeta(1+it)|\) 的下界的大小，定量的下界 \(1/|\zeta(1+it)|=O(\log|t|)\) 要用零点区域。

## 在本问题中的作用

- **末端的标准事实 (M2)。** "\(\zeta(0)=-\tfrac12\)，且 \(\operatorname{Re}s\ge1\) 上 \(\zeta(s)\neq0\)"是[[standard-facts-m1-m10|末端所用的标准事实]]之一，由 Mathlib 的 `riemannZeta_ne_zero_of_one_le_re` 提供 {{status:mathlib}}。本站的 `rh_of_right` 不需要它（它只在 \(\operatorname{Re}s>\tfrac12\) 上用深部陈述）；归档的第二条推导 `Claim.zeta` 用它两次：排除 \(\operatorname{Re}s\ge1\) 的零点，以及在 \(\operatorname{Re}s\le0\) 时对反射点 \(1-s\) 得出矛盾 {{status:code-review}}（[[rh-second-route]]）。
- **带窗口的 Landau 判据。** 判据（主线论文 Theorem 2.4）要求 Mellin 变换在 \(\operatorname{Re}s>\theta\) 中的极点实部小于 1；这些极点是 \(L\) 函数的零点，所以需要 \(\operatorname{Re}s\ge1\) 上没有零点 {{status:paper}}。主线论文 §2.1 把它列为所用的四条经典事实中的第一条。归档的 `Deduction.charFamily_LFunction_ne_zero_of_one_le_re` 对特征族中的每个成员给出这一点：模 1 时用 `riemannZeta_ne_zero_of_one_le_re`，否则用 `LFunction_ne_zero_of_one_le_re` {{status:code-review}}（[[windowed-landau-criterion]]）。
- **平滑 Chebyshev 函数的定义。** \(G_\chi\) 中的 \(\tfrac{L'}{L}(1,\chi)\) 需要 \(L(1,\chi)\neq0\)（[[smoothed-chebyshev-functions]]）。
- **定量加强。** 第八部用到的零点区域 \(\sigma>1-c/\log(|t|+2)\) 是同一论证的定量版本（[[zero-free-region-zeta]]）；主线论文 §8.1 的 (C2)（特征的素数定理）就建立在它的 Dirichlet 版本之上 {{status:classical}}。
- **Mathlib 的组织方式。** Mathlib 先对一般的 Dirichlet 特征证明 `LFunction_ne_zero_of_one_le_re`（实二次特征在 \(s=1\) 处单独处理），\(\zeta\) 的情形 `riemannZeta_ne_zero_of_one_le_re` 由模 1 的特征 `LFunction_modOne_eq` 得到 {{status:mathlib}}。

## 常见误区

- **\(s=1\) 是极点。** Mathlib 的 `riemannZeta_ne_zero_of_one_le_re` 在 \(s=1\) 也成立，那只是因为约定值 \(\zeta(1)=(\gamma-\log4\pi)/2\) 不为零，不是数学内容（[[mathlib-junk-values]]）。
- **Euler 乘积不能直接给出这条结论。** 乘积在 \(\sigma=1\) 上不收敛；证明用的是 \(\sigma>1\) 处的不等式与 \(\sigma\to1\) 的极限。
- **它不是零点区域。** 这条定理只说直线 \(\operatorname{Re}s=1\) 上没有零点，不给出直线左边任何一个固定宽度的无零点带。
- **实特征在 \(s=1\) 处要单独处理。** 3–4–1 论证在 \(\chi^2=1\)、\(t=0\) 时失效。

## 出处

- Titchmarsh 1986：\(\zeta(1+it)\neq0\) 的 3–4–1 证明（Mertens）。
- Davenport 2000：\(L(1+it,\chi)\neq0\) 与 \(L(1,\chi)\neq0\)。
- Mathlib（提交 `0df444a360eaa60ab8c11dca51a86af692955474`）：`Mathlib/NumberTheory/LSeries/Nonvanishing.lean`（`DirichletCharacter.norm_LSeries_product_ge_one`、`DirichletCharacter.norm_LFunction_product_ge_one`、`DirichletCharacter.LFunction_ne_zero_of_re_eq_one`、`DirichletCharacter.LFunction_ne_zero_of_one_le_re`、`riemannZeta_ne_zero_of_one_le_re`）；`Mathlib/NumberTheory/LSeries/Dirichlet.lean`（`riemannZeta_ne_zero_of_one_lt_re`）。
- 主线论文（paper-adriazola-route）§2.1（四条经典事实）、§2.3 Theorem 2.4、§8.1 (C2)。
\(- \zeta\) 在 \(\operatorname{Re}s=1\) 上的值与 3–4–1 乘积的数值：本站用 mpmath 计算（计算，不是证明）。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`（`Claim.zeta`）；`src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/CharFamilyLFunctionNeZeroOfOneLeRe.lean`（`Deduction.charFamily_LFunction_ne_zero_of_one_le_re`）。
