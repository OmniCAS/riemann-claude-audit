## 定义

设 \(p\) 是素数，\(\chi_1,\chi_2\) 是 \(\mathbb F_p^\times\) 的特征（即模 \(p\) 的 [[dirichlet-character|Dirichlet 特征]]），约定每个特征（包括平凡特征）在 0 处取 0。**Jacobi 和**是

\[
J(\chi_1,\chi_2)=\sum_{a\in\mathbb F_p}\chi_1(a)\,\chi_2(1-a).
\]

同样的定义适用于任意有限域 \(\mathbb F_q\)。**基本事实**（\(\chi\) 表示非平凡特征）：

1. \(J(\mathbf 1,\mathbf 1)=p-2\)，\(J(\mathbf 1,\chi)=-1\)。
2. \(J(\chi,\bar\chi)=-\chi(-1)\)：\(a\neq0,1\) 时 \(\chi(a)\bar\chi(1-a)=\chi\bigl(a/(1-a)\bigr)\)，而 \(a/(1-a)\) 恰好取遍 \(\mathbb F_p^\times\setminus\{-1\}\)。
3. 若 \(\chi_1,\chi_2,\chi_1\chi_2\) 都非平凡，则
\[
J(\chi_1,\chi_2)=\frac{\tau(\chi_1)\,\tau(\chi_2)}{\tau(\chi_1\chi_2)},\qquad |J(\chi_1,\chi_2)|=\sqrt p .
\]
证明：\(\tau(\chi_1)\tau(\chi_2)=\sum_{a,b}\chi_1(a)\chi_2(b)e\bigl(\tfrac{a+b}p\bigr)\)。按 \(c=a+b\) 分组。\(c=0\) 的项是 \(\chi_2(-1)\sum_a(\chi_1\chi_2)(a)=0\)；\(c\neq0\) 时代换 \(a=cx\) 得到 \((\chi_1\chi_2)(c)e(c/p)J(\chi_1,\chi_2)\)，对 \(c\) 求和就是 \(J\cdot\tau(\chi_1\chi_2)\)。绝对值由 [[gauss-sum|Gauss 和]]的 \(|\tau|=\sqrt p\) 得到。

**计数。** 方程 \(x^2+y^2=1\)（及一般的 \(ax^m+by^n=c\)）在 \(\mathbb F_p\) 上的解数可以用 Jacobi 和写出：记 \(\eta\) 为二次特征，\(\#\{x:x^2=a\}=1+\eta(a)\)，所以
\[
\#\{(x,y):x^2+y^2=1\}=\sum_{a+b=1}\bigl(1+\eta(a)\bigr)\bigl(1+\eta(b)\bigr)=p+J(\eta,\eta)=p-\eta(-1).
\]

## 直观理解

Jacobi 和是两个特征在“加法卷积”下的配对，它数的是曲线 \(x^m+y^n=1\) 上的点。\(|J|=\sqrt p\) 说点数与 \(p\) 的偏差是平方根量级：这是有限域上曲线的黎曼猜想最早的一批情形，Gauss 和 Jacobi 用纯代数的方法（经 Gauss 和）证明了它。反过来，Weil 关于一般曲线的定理把点数写成 Frobenius 特征值之和，而费马曲线的这些特征值正是 Jacobi 和；这是 Weil 本人提出猜想时的出发点之一。

## 例子

**\(p=5\)，\(\chi=\chi_1\)**（\(\chi(2)=i\)，表见 [[dirichlet-character]]）：
\[
J(\chi,\chi)=\underbrace{\chi(2)\chi(4)}_{a=2}+\underbrace{\chi(3)\chi(3)}_{a=3}+\underbrace{\chi(4)\chi(2)}_{a=4}=-i+(-1)+(-i)=-1-2i .
\]
（\(a=0,1\) 的项为 0。）\(|J|^2=1+4=5\)，于是 \(5=1^2+2^2\)：Jacobi 和给出了 \(p\equiv1\pmod4\) 的素数是两个平方和的构造性证明。用 Gauss 和核对：\(\tau(\chi)^2=\sqrt5\,(-1-2i)\)（\(\tau(\chi)\approx-1.175571+1.902113i\)），\(\tau(\chi^2)=\tau\bigl((\cdot/5)\bigr)=\sqrt5\)，比值正是 \(-1-2i\)。顺带得到根数的平方 \(\varepsilon(\chi)^2=-\tau(\chi)^2/5=(1+2i)/\sqrt5\)。

**第 2 条**：\(J(\chi,\bar\chi)=-\chi(-1)=-\chi(4)=1\)。

**计数**：\(p=5\) 时 \(\eta(-1)=\eta(4)=1\)，\(x^2+y^2=1\) 有 \(5-1=4\) 个解，即 \((\pm1,0),(0,\pm1)\)；\(x=\pm2\) 时 \(y^2=1-4=2\) 不是平方。

**\(p=7\)，三次特征。** 令 \(\chi(3)=\omega=e^{2\pi i/3}\)（即 [[character-order-subgroup]] 例子中的 \(\psi\)）。直接求和得 \(J(\chi,\chi)=-1-3\omega=\tfrac12-\tfrac{3\sqrt3}2i\)，\(|J|^2=1-3+9=7\)。于是 \(4\cdot7=28=1^2+27\cdot1^2\)：这是 Gauss 关于 \(p\equiv1\pmod3\) 可写成 \(L^2+27M^2\) 的定理的一个实例。曲线 \(x^3+y^3=1\) 在 \(\mathbb F_7\) 上的点数：仿照上面的计数，\(\#\{x:x^3=a\}=1+\chi(a)+\bar\chi(a)\)，得
\[
N=p+2\operatorname{Re}J(\chi,\chi)-2\chi(-1)=7+1-2=6 .
\]
直接数：模 7 的立方是 \(0,1,6\)，所以只能 \(x^3+y^3=0+1\) 或 \(1+0\)，各 3 个解，共 6 个。

## 在本问题中的作用

- **开发中的“素数上的 Jacobi 和”指的不是这个。** 第八部选取辅助素数对时，开发与主线论文估计的是 \(\sum_{q\in P}(n/q)(n'/q)\) 这样的和：\(q\) 跑遍一组候选素数（\(q\equiv3\pmod8\)、在规定区间内），被加项是两个 [[legendre-jacobi-symbol|Legendre 符号]]之积。由互反律，\(q\mapsto(nn'/q)\) 是 \(q\) 的一个实 Dirichlet 特征，所以这是**特征在素数上的和**，大小由 \(L\) 函数的零点控制，除至多一个由 Landau–Page 定理决定的例外外都很小（[[jacobi-sums-over-primes]]、[[exceptional-zero-landau-page]]）；主线论文 §8.6 Proposition 8.7 称之为“候选素数上的 Legendre 符号之和” {{status:paper}}。它与本页的 \(J(\chi_1,\chi_2)\) 没有关系：后者是在一个有限域的全部元素上求和，大小由代数恒等式精确决定。
- **第二部的模型。** 有限域上的 Jacobi 和与 Gauss 和是曲线黎曼猜想的最简单实例，Stepanov 方法给出不依赖于这些恒等式的初等证明（[[weil-bound-character-sums]]、[[stepanov-method]]）；整个路线的出发点是把这一机制搬到整数上。

## 常见误区

- **平凡特征在 0 处的约定。** 这里（与 Mathlib 一致）平凡特征在 0 处也取 0，所以 \(J(\mathbf 1,\mathbf 1)=p-2\) 而不是 \(p\)；有的教材约定 \(\mathbf 1(0)=1\)，公式相应改变。
- **第 3 条要求 \(\chi_1\chi_2\neq\mathbf 1\)**；\(\chi_2=\bar\chi_1\) 时 \(|J|=1\)，见第 2 条。

## 出处

- Ireland–Rosen 1990（*A Classical Introduction to Modern Number Theory*）：Jacobi 和、它与 Gauss 和的关系，以及有限域上方程的计数。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/JacobiSum/Basic.lean`（`jacobiSum`、`jacobiSum_one_one`、`jacobiSum_one_nontrivial`、`jacobiSum_nontrivial_inv`、`jacobiSum_eq_gaussSum_mul_gaussSum_div_gaussSum`、`jacobiSum_mul_jacobiSum_inv`）。
- 主线论文（paper-adriazola-route）§8.6 Proposition 8.7（候选素数上的 Legendre 符号之和）。
