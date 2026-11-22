## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]。因为 \(\chi(-1)^2=\chi(1)=1\)，所以 \(\chi(-1)\in\{1,-1\}\)。\(\chi(-1)=1\) 时称 \(\chi\) 为**偶特征**（even），\(\chi(-1)=-1\) 时称为**奇特征**（odd）。**奇偶指标** \(\mathfrak a\in\{0,1\}\) 由 \(\chi(-1)=(-1)^{\mathfrak a}\) 定义，于是对一切整数 \(n\)，
\[
\chi(-n)=(-1)^{\mathfrak a}\chi(n).
\]

基本性质：

- 奇偶性是同态 \(\chi\mapsto\chi(-1)\)：\((\chi\psi)(-1)=\chi(-1)\psi(-1)\)，\(\bar\chi\) 与 \(\chi\) 同奇偶。
- 平凡特征是偶的。对 \(N\ge3\)，\(-1\not\equiv1\pmod N\)，由[[character-orthogonality|正交关系]] \(\sum_\chi\chi(-1)=0\)，所以奇特征与偶特征各占一半，都是 \(\varphi(N)/2\) 个；\(N=1,2\) 时只有一个特征，它是偶的。
- 因为 \(-1\) 与每个模数互素，[[induced-character|诱导特征]]与诱导它的本原特征同奇偶。
\(- **\Gamma\) 因子由奇偶性决定**：\(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\)，\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\)（[[completed-dirichlet-l-function]]）。

Mathlib 中 `DirichletCharacter.Even ψ` 定义为 `ψ (-1) = 1`，`Odd ψ` 定义为 `ψ (-1) = -1`，`even_or_odd` 说两者必居其一。

## 直观理解

函数方程来自 \(\theta\) 函数的 Poisson 求和。\(\chi\) 是偶函数时，\(\sum_{n\in\mathbb Z}\chi(n)e^{-\pi n^2t/N}\) 不为零，可以直接用；\(\chi\) 是奇函数时，这个和的 \(n\) 与 \(-n\) 两项相消，恒等于零，必须换成 \(\sum_n\chi(n)\,n\,e^{-\pi n^2t/N}\)。多出的因子 \(n\) 把 Mellin 变换里的 \(\Gamma(s/2)\) 变成 \(\Gamma((s+1)/2)\)，这就是 \(\gamma_\chi\) 中的 \(\mathfrak a\)。所以奇偶性决定 \(\Gamma\) 因子，从而决定平凡零点的位置：\(\Gamma\) 因子的极点必须被 \(L(s,\chi)\) 的零点抵消。

另一面：对二次域的特征 \(\chi_D\)，\(\chi_D(-1)\) 等于判别式 \(D\) 的符号（[[quadratic-character-field]]）；一般地，\(\chi(-1)\) 是复共轭在 \(\chi\) 对应的交换域上的作用，偶特征对应全实域，奇特征对应 CM 域。

## 例子

**模 5。** \(\chi(-1)=\chi(4)=\chi(2)^2\)。按 [[dirichlet-character]] 中的记号 \(\chi_k(2)=i^k\)，\(\chi_k(-1)=(-1)^k\)：\(\chi_0\) 与 \(\chi_2=(\cdot/5)\) 是偶的，\(\chi_1,\chi_3\) 是奇的，各 \(2=\varphi(5)/2\) 个。

**平凡零点在哪里。** 对非平凡的 \(\chi\)，\(L(0,\chi)=-\frac1N\sum_{a=1}^{N}a\,\chi(a)\)。
- \(\chi_2\)（偶）：\(\sum a\chi_2(a)=1-2-3+4=0\)，所以 \(L(0,\chi_2)=0\)：偶的非平凡本原特征在 \(s=0\) 有平凡零点，此外还在 \(s=-2,-4,\dots\)。
- \(\chi_1\)（奇）：\(\sum a\chi_1(a)=1\cdot1+2i+3(-i)+4(-1)=-3-i\)，所以 \(L(0,\chi_1)=\tfrac{3+i}{5}\neq0\)（数值 \(0.6+0.2i\)）；奇特征的平凡零点在 \(s=-1,-3,-5,\dots\)。

**模 8。** \(\chi_{-4}(7)=-1\)、\(\chi_{-8}(7)=-1\)、\(\chi_8(7)=1\)：\(\chi_{-4},\chi_{-8}\) 是奇的，对应虚二次域 \(\mathbb Q(i),\mathbb Q(\sqrt{-2})\)；\(\chi_8\) 是偶的，对应实二次域 \(\mathbb Q(\sqrt2)\)。

**模 7：奇数阶的特征是偶的。** 3 生成 \((\mathbb Z/7)^\times\)，\(-1\equiv6=3^3\)，所以 \(\chi(-1)=\chi(3)^3\)。取 \(\chi(3)=e^{2\pi ik/6}\)（\(k=0,\dots,5\)），得 \(\chi(-1)=(-1)^k\)：\(k=1,3,5\) 的三个特征是奇的，其中 \(k=3\) 是 \((\cdot/7)\)，它奇是因为 \((-1/7)=(-1)^{(7-1)/2}=-1\)；\(k=0,2,4\) 的三个是偶的，包括两个 3 阶特征（[[character-order-subgroup]] 的例子中 \(\psi(6)=1\)）。一般地，若 \(\chi\) 的阶 \(o\) 为奇数，则 \(\chi(-1)=\pm1\) 且 \(\chi(-1)^o=\chi^o(-1)=1\)，所以 \(\chi(-1)=1\)。

## 在本问题中的作用

- **末端推导。** Mathlib 的 `gammaFactor χ s` 按 `χ.Even` 取 \(\Gamma_{\mathbb R}(s)\) 或 \(\Gamma_{\mathbb R}(s+1)\)。对 \(\operatorname{Re}s>0\)，两者的自变量实部都为正，不在 \(\Gamma\) 的极点上，而 \(\Gamma\) 没有零点，所以 \(\gamma_\chi(s)\neq0\)；本站认证的 `RHAudit.gamma_ne_zero` 正是对两种奇偶分别验证这一点（[[gamma-factor-nonvanishing]]）{{status:certified}}。于是在临界带内 \(L(s,\chi)=0\) 等价于完全 \(L\) 函数为零，可以用[[functional-equation-dirichlet|函数方程]]反射。
- **层级中的特殊特征。** 层级允许至多一个权重为 1 的“特殊”特征，要求它是奇的实特征（[[level]]）；路线上用到的循环层级没有特殊特征 {{status:code-review}}。
- **惰性素数所在的域。** 第三部的虚二次域 \(\mathbb Q(\sqrt{-d})\)（\(d\equiv3\pmod4\) 素数）的特征是 \((n/d)\)，它是奇的（[[inert-prime-identity]]）。
- **第六部。** \(\text{Ш}\) 窗口界中，复共轭把模分成特征值 \((-1)^e\) 与 \((-1)^{e+1}\) 的两部分（[[sign-decomposition]]），加部由满足 \(\psi(-1)=(-1)^e\) 的特征控制（[[plus-part-to-characters]]）{{status:paper}}。

## 常见误区

- **“偶”说的是 \(\chi(-1)\)，不是 \(n\)。** 偶特征在奇数上照样可以非零。
- **\(s=0\) 处的零点不全来自 \(\Gamma\) 因子。** 模 \(N>1\) 的平凡特征有 \(L(0,\mathbf 1_N)=0\)，那来自 Euler 因子 \(1-p^{-s}\) 在 \(s=0\) 的零点（见 [[dirichlet-l-function]]），不是平凡零点。
- **函数方程不改变 \(\Gamma\) 因子。** \(\bar\chi\) 与 \(\chi\) 同奇偶，所以 \(\Lambda(s,\chi)\) 与 \(\Lambda(1-s,\bar\chi)\) 用的是同一个 \(\Gamma_{\mathbb R}(s+\mathfrak a)\)。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：奇偶性与 \(\theta\) 函数、函数方程中的 \(\mathfrak a\)。
- Washington 1997（*Introduction to Cyclotomic Fields*）：\(L(0,\chi)=-B_{1,\chi}\)，偶特征对应全实交换域。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（`DirichletCharacter.Even`、`DirichletCharacter.Odd`、`DirichletCharacter.even_or_odd`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`gammaFactor`、`Even.LFunction_neg_two_mul_nat_add_one`、`Odd.LFunction_neg_two_mul_nat_sub_one`）。
- 主线论文（paper-adriazola-route）§7.4（(7.9) 中至多一个奇实特征权重为 1）。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.gamma_ne_zero`）、`lean/comparator/endgame.json`。
