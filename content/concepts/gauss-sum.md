## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，\(e(x)=e^{2\pi ix}\)。\(\chi\) 的 **Gauss 和**是

\[
\tau(\chi)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac aN\right),
\qquad\text{更一般地}\qquad
\tau(\chi,b)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac{ab}N\right)\quad(b\in\mathbb Z).
\]

它把乘性特征 \(\chi\) 与加性特征 \(a\mapsto e(a/N)\) 配对。

**性质。**

1. 若 \(\gcd(b,N)=1\)，代换 \(a\mapsto ab^{-1}\) 给出 \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\)。
2. 若 \(\chi\) **本原**，则 \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\) 对**一切** \(b\) 成立：\(\gcd(b,N)>1\) 时两边都是 0。左边为 0 这一点恰好需要本原性。
3. 若 \(\chi\) 本原，则 \(|\tau(\chi)|=\sqrt N\)。证明：由第 2 条，\(\sum_{b\bmod N}|\tau(\chi,b)|^2=\varphi(N)|\tau(\chi)|^2\)；另一方面展开平方，对 \(b\) 求和时只有 \(a=a'\) 的项留下，左边等于 \(N\sum_a|\chi(a)|^2=N\varphi(N)\)。
4. \(\overline{\tau(\chi)}=\chi(-1)\,\tau(\bar\chi)\)，所以本原时 \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\)。
5. **非本原的情形**：若 \(\chi\) 由模 \(N^*\) 的本原特征 \(\chi^*\) 诱导，则 \(\tau(\chi)=\mu(N/N^*)\,\chi^*(N/N^*)\,\tau(\chi^*)\)。所以非本原特征的 Gauss 和可以是 0，绝对值也可以不是 \(\sqrt N\)。
6. **二次 Gauss 和**：对奇素数 \(p\)，\(\tau\bigl((\cdot/p)\bigr)^2=(-1/p)\,p\)；Gauss 确定了符号：\(p\equiv1\pmod4\) 时 \(\tau=\sqrt p\)，\(p\equiv3\pmod4\) 时 \(\tau=i\sqrt p\)。因此 \(\sqrt{(-1/p)p}\in\mathbb Q(\zeta_p)\)：每个二次域都含在某个分圆域里。

**根数。** 对奇偶指标为 \(\mathfrak a\) 的本原特征，\(\varepsilon(\chi)=\tau(\chi)/(i^{\mathfrak a}\sqrt N)\) 称为根数，由第 3 条 \(|\varepsilon(\chi)|=1\)；它是[[functional-equation-dirichlet|函数方程]]中的常数。

## 直观理解

第 2 条可以读成 \(\chi\) 的有限 Fourier 展开：\(\chi(n)\,\tau(\bar\chi)=\sum_a\bar\chi(a)e(an/N)\)，即本原特征的离散 Fourier 变换是它自己的共轭乘以 \(\tau(\bar\chi)/N\)。所以凡是要对 \(\chi\) 作 Poisson 求和的地方（函数方程），Gauss 和就作为“Fourier 变换的代价”出现。\(|\tau(\chi)|=\sqrt N\) 是 \(\varphi(N)\) 个单位复数之和的平方根抵消，是“平方根大小”这一现象最简单、完全精确的实例。

## 例子

**模 5**（\(\zeta=e^{2\pi i/5}\)，特征表见 [[dirichlet-character]]）。

- \(\chi_2=(\cdot/5)\)：\(\tau=\zeta-\zeta^2-\zeta^3+\zeta^4=2\cos72^\circ-2\cos144^\circ=0.618034+1.618034=2.236068=\sqrt5\)。偶特征，\(\varepsilon=1\)，与第 6 条（\(5\equiv1\pmod4\)）一致。
- \(\chi_1\)（\(\chi_1(2)=i\)，奇）：\(\tau=\zeta+i\zeta^2-i\zeta^3-\zeta^4=(\zeta-\zeta^4)+i(\zeta^2-\zeta^3)=2i\sin72^\circ-2\sin144^\circ\approx-1.175571+1.902113\,i\)。\(|\tau|^2=1.381966+3.618034=5\)。根数 \(\varepsilon(\chi_1)=\tau/(i\sqrt5)\approx0.850651+0.525731\,i\)，辐角约 \(31.72^\circ\)，不是 \(\pm1\)。

**模 3。** \(\tau(\chi_{-3})=e^{2\pi i/3}-e^{4\pi i/3}=i\sqrt3\)，奇特征，\(\varepsilon=1\)（\(3\equiv3\pmod4\)）。

**模 7 的二次 Gauss 和。** 模 7 的平方是 \(1,2,4\)，非平方是 \(3,5,6=7-4,7-2,7-1\)，而 \(\zeta_7^a-\zeta_7^{-a}=2i\sin\tfrac{2\pi a}7\)，所以
\[
\tau\bigl((\cdot/7)\bigr)=2i\Bigl(\sin\tfrac{2\pi}7+\sin\tfrac{4\pi}7-\sin\tfrac{\pi}7\Bigr)=2i\,(0.781831+0.974928-0.433884)=2.645751\,i=i\sqrt7 ,
\]
与第 6 条一致（\(7\equiv3\pmod4\)）；于是 \(\sqrt{-7}\in\mathbb Q(\zeta_7)\)。

**非本原。** 模 25 的特征 \(\chi\) 由 \((\cdot/5)\) 诱导。写 \(a=b+5k\)（\(b=1,\dots,4\)，\(k=0,\dots,4\)），\(\chi(a)=(b/5)\)，所以
\[
\tau(\chi)=\sum_{b=1}^4\Bigl(\frac b5\Bigr)e\!\left(\frac b{25}\right)\sum_{k=0}^4e\!\left(\frac k5\right)=0 ,
\]
与第 5 条一致（\(\chi^*(25/5)=\chi^*(5)=0\)）。模 5 的平凡特征：\(\tau(\mathbf 1_5)=\zeta+\zeta^2+\zeta^3+\zeta^4=-1\)（第 5 条：\(\mu(5)=-1\)）。

对模不超过 30 的全部本原特征，\(|\tau(\chi)|^2=q\) 的数值核对见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

- **末端推导中的根数。** Mathlib 把根数定义为 `rootNumber χ = gaussSum χ stdAddChar / I ^ a / N ^ (1/2)`，出现在函数方程 `IsPrimitive.completedLFunction_one_sub` 的右边（[[functional-equation-dirichlet]]）。本站认证的 `RHAudit.prim_reflect` 只把这个等式用于“右边为零推出左边为零”，根数的值、它不为零或模为 1，都没有用到 {{status:certified}}。
- **宿主域。** 第 6 条说 \(\mathbb Q(\sqrt{-d})\subset\mathbb Q(\zeta_d)\)（\(d\equiv3\pmod4\)），宿主域 \(E\subset\mathbb Q(\zeta_N)\) 正是这样把二次特征 \((\cdot/q)\)、\((\cdot/d)\) 放进分圆域里的（[[host-field-existence]]、[[cyclotomic-fields]]）。主线论文 §9.4 把“带二次 Gauss 和的分圆域 Galois 理论”列为宿主构造所依赖的经典事实之一 {{status:unverified}}。
- **第六部。** 分圆单位与 Gauss 和组成 Euler 系，用来界定分圆域类群的特征分量（[[gauss-sum-euler-system]]）。
- **第二部的类比。** 有限域上 Gauss 和与 [[jacobi-sum|Jacobi 和]]的绝对值 \(\sqrt p\) 是曲线上黎曼猜想的最简单情形（[[weil-bound-character-sums]]）。

## 常见误区

- **\(|\tau(\chi)|=\sqrt N\) 只对本原特征成立**，见上面模 25 与平凡特征的例子。
- **根数一般不是 \(\pm1\)。** 实本原特征的根数是 1（Gauss 的符号定理），复特征的根数是模为 1 的一般复数。
- **Mathlib 的 `gaussSum` 是一般的定义**（有限交换环上一个乘法特征与一个加法特征），`gaussSum_mul_gaussSum_eq_card` 等结果要求定义域是有限域；在固定的 Mathlib 版本中，本站没有找到对合数模本原特征的 \(|\tau(\chi)|=\sqrt N\)。
- **只知道绝对值，不知道辐角。** 除二次情形外，\(\tau(\chi)\) 的辐角一般没有闭形式；例如三次 Gauss 和的辐角如何分布，是 Kummer 提出、至今只部分解决的问题。函数方程只需要 \(\varepsilon(\chi)\) 存在，不需要知道它是多少。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：Gauss 和、本原特征的 \(|\tau(\chi)|=\sqrt N\) 与二次 Gauss 和的符号。
- Montgomery–Vaughan 2007（*Multiplicative Number Theory I*）：非本原特征的 Gauss 和公式。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/GaussSum.lean`（`gaussSum`、`gaussSum_mul_gaussSum_eq_card`、`gaussSum_sq`）；`Mathlib/NumberTheory/DirichletCharacter/GaussSum.lean`（`gaussSum_mulShift_of_isPrimitive`、`gaussSum_eq_zero_of_isPrimitive_of_not_isPrimitive`）；`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`（`rootNumber`）。
- 主线论文（paper-adriazola-route）§9.4。
- 本仓库：`lean/Solution/Endgame.lean`（`RHAudit.prim_reflect`）。
