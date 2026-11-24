## 定义

设 \(E\) 是数域，\(\ell\) 是素数，\(i\ge1\)。\(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) 是 Tate 扭 \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) 的 Tate–Shafarevich 群（[[sha-of-tate-twist]]；Galois 群经 \(\chi_{\mathrm{cyc}}^{-i}\) 作用），当它有限时，\(\operatorname{len}\) 记它作为 \(\mathbb Z_\ell\) 模的长度，即阶的 \(\ell\) 进赋值。

定义（\(\text{Ш}\) 预算）。设 \(t\ge1\)，\(B>0\)。称 \(E\) 满足参数为 \((t,B)\) 的 **\(\text{Ш}\) 预算**，如果对每个素数 \(\ell\) 与 \(0<i<t\)，\(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) 有限，并且
\[
\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\le B ,
\]
左边对一切素数 \(\ell\) 求和（等价地，对每个有限的素数集合求和都不超过 \(B\)）。

在尺度 \(x\) 上，宿主要求 \(R_\psi\)（[[supply-theorem]]）对宿主域 \(E\) 取 \(t\) 为秩参数、\(B=\sqrt b=\exp(x^\varepsilon/2)\)；秩的关系给出 \(t\le x^{400}\)，而 \(E\) 的次数是 \(4n\le8x^{2+8\varepsilon}\)。

## 陈述

命题（预算如何被吸收）。设宿主域满足参数为 \((t,\sqrt b)\) 的 \(\text{Ш}\) 预算，\(B_0=2nmb\,x^{\varepsilon}\)。损失条件 (LN) 对每次提升 \(j\)（\(1\le j\le m\)）给出扭位处整性损失 \(\eta_j\) 的界
\[
\eta_j\le D_0\Bigl(C\bigl(x^{\varepsilon}B_0+\log^2x\cdot N_c\bigr)+\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\Bigr),
\]
其中 \(D_0\) 是数据中的一个正整数，\(C\) 是常数：\(\text{Ш}\) 项对每次提升出现一次，并与其余各项乘以同一个 \(D_0\)。当 \(\log^2x\le x^\varepsilon\) 时，由预算得缺陷界 (DB)：\(\eta_j\le D_0(|C|+1)\,x^{\varepsilon}(B_0+N_c)\)。每次提升中 \(\text{Ш}\) 项至多 \(D_0\sqrt b\)，而可用的量至少 \(D_0x^{\varepsilon}B_0=D_0\cdot2nmb\,x^{2\varepsilon}\)，余量是 \(2nm\,x^{2\varepsilon}\sqrt b\) 倍。

推论（误差括号中的比例）。\(B_0/a=2nm\,x^{\varepsilon-1}\)，约为 \(x^{3/2+9\varepsilon}\)，但在误差括号中 \(mB_0\) 与样本的总权重 \(N_Tmb\) 相比：
\[
\frac{mB_0}{N_Tmb}=\frac{2nm\,x^{\varepsilon}}{N_T}\le4m\,x^{9\varepsilon/8}\le4x^{1/2+13\varepsilon/8},
\]
这是[[three-error-shapes|误差的第三种形状]]，与指数 \(\tfrac12\) 相容。

## 证明

命题。由预算，\(\text{Ш}\) 项至多 \(\sqrt b\)。\(b=e^{x^\varepsilon}\ge1\) 给出 \(\sqrt b\le b\)，\(n,m\ge1\) 给出 \(b\le B_0\le x^\varepsilon(B_0+N_c)\)；\(\log^2x\le x^\varepsilon\) 给出 \(C(x^\varepsilon B_0+\log^2x\,N_c)\le|C|\,x^\varepsilon(B_0+N_c)\)。相加得 (DB)；完整的证明在 [[loss-at-twisted-places]]。对 \(m\) 次提升求和，\(\text{Ш}\) 项总共至多 \(mD_0\sqrt b\)；(DB) 的界与 (A4) 的误差中 \(c_Dm(B_0+N_c)x^{e_D\varepsilon}\) 一项同形，\(D_0\) 如何并入常数与指数 \(e_D\) 这里没有追踪。

推论。由尺度的取法，\(N_T\ge\tfrac12\delta_1n=\tfrac12x^{-\varepsilon/8}n\)，所以 \(2nm\,x^\varepsilon/N_T\le4m\,x^{9\varepsilon/8}\)；再用 \(m\le2\sqrt{x\delta_1}\le x^{1/2+\varepsilon/2}\)（\(x\) 大时）。\(B_0/a\) 的量级由 \(a=xb\)、\(n\approx x^{2+8\varepsilon}\)、\(m\approx x^{1/2}\) 得到。

## 例子

取 \(\varepsilon=\tfrac1{100}\)、\(x=10^{24}\)。则 \(x^\varepsilon=10^{0.24}=1.738\)，\(b=e^{1.738}=5.69\)，预算 \(\sqrt b=2.38\)；而 \(t\le x^{400}=10^{9600}\)，\(E\) 的次数约为 \(4x^{2.08}\approx10^{50.5}\)。在这个尺度上预算其实很紧：\(\ell=3\) 处总长度为 \(3\) 就给出 \(3\log3=3.30>2.38\)。预算只是在 \(x\) 很大时才宽松：\(x=10^{1000}\) 时 \(x^\varepsilon=10^{10}\)，\(\sqrt b=\exp(5\times10^9)\)，比 \(x\) 的任何固定次幂都大得多。所以 (V) 要求的是：长度之和的增长慢于 \(\exp(x^\varepsilon/2)\)；对次数与扭的个数都是 \(x\) 的幂的一族，任何关于 \(x\) 多项式的界都满足它。

另一侧，[[three-error-shapes]] 的例子中 \(\varepsilon=\tfrac1{100}\)：第三种形状 \(m\,x^{9\varepsilon/8}\le2x^{0.51063}\)，而 \(B_0/a\) 的量级是 \(x^{1.59}\)；这一比例没有出现在最终的指数中，因为 \(B_0\) 只在除以 \(N_Tmb\) 之后进入括号。

## 在本问题中的作用

在记账中，\(\text{Ш}\) 预算是 (V) 交付的定量信息：它界住扭位处的整性损失，进入 (A4) 的误差（[[seven-inequalities]]、[[bookkeeping-lemma]]）。它由 (V) 提供，经宿主的供给落到每个尺度上（[[sha-window-bound-v]]、[[supply-theorem]]）；(V) 是这条路线的声称，在这一部中是假设。

预算的两侧都很宽松。一侧，误差 \(e_4\) 中可用的量 \(x^{\varepsilon}(B_0+N_c)\) 比 \(\sqrt b\) 大得多，所以即使 \(\text{Ш}\) 项大到 \(b\) 的量级，指数也不变。另一侧，\(\exp(x^\varepsilon/2)\) 比 \(x\) 的任何幂都大，(V) 对长度之和只要求亚指数的界。这与 Vandiver 猜想（\(p\) 不整除 \(\mathbb Q(\zeta_p)^+\) 的类数）的关系是两面的：所要求的界比 Vandiver 猜想弱得多，但一致性的要求强得多——它要对次数约为 \(4x^{2+8\varepsilon}\) 的一族域、对 \(1\le i<x^{401}\) 的全部 Tate 扭与全部素数 \(\ell\) 同时成立（[[vandiver-weakening-idea]]）。宽松的代价全部由 \(B_0\) 中的因子 \(b\) 支付，而这个因子在误差括号中与样本的权重相消（推论）。斜率不等式本身能否在这样的 \(B_0\) 下对实际的格成立，是几何核心的问题，不在这一页 {{status:unverified}}。

## 出处

- paper-adriazola-route §6（R4：\(\text{Ш}\) 长度的界 \(\sqrt b\)），§9.3 第 8 项。
- paper-jaswal-zenodo §3.8（\(\text{Ш}\) 的加权长度在 \(1\le i<t\) 上以 \(\sqrt b\) 为界，\(t\le x^{400}\)），§5.1。
- paper-rubinstein-zeta §III.9。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean`（`VVle`、`VAt`）；`Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean`（`GChi` 中的 `VVle H.E t (Real.sqrt s.b)`）；`Formalism/GaloisCohomology/Statement.lean`（`shaLen`、`LData`）；`Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean`（\(t\le x^{400}\) 的使用）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkN_at`，即 (LN)；`vvTerm`；`DIVinN_at`，即 (DB)）；`Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean`（`HypV`、`divinN_at`、`divinN_of_hypV`）。
