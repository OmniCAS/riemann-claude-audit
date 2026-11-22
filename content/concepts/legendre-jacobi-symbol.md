## 定义

**Legendre 符号。** 设 \(p\) 是奇素数，\(a\in\mathbb Z\)：

\[
\Bigl(\frac ap\Bigr)=\begin{cases}0,& p\mid a,\\ 1,& a\ \text{是模 }p\text{ 的非零平方},\\ -1,&\text{其他}.\end{cases}
\]

**Euler 判别法**：\((a/p)\equiv a^{(p-1)/2}\pmod p\)。因为 \((\mathbb Z/p)^\times\) 是偶数阶循环群，平方恰好构成指数 2 的子群，所以 \(a\mapsto(a/p)\) 是模 \(p\) 唯一的 2 阶 [[dirichlet-character|Dirichlet 特征]]，称为模 \(p\) 的二次特征；它的导子是 \(p\)，奇偶性由 \((-1/p)=(-1)^{(p-1)/2}\) 给出。

**Jacobi 符号。** 设 \(n\) 是正奇数，\(n=\prod_ip_i^{e_i}\)：
\[
\Bigl(\frac an\Bigr)=\prod_i\Bigl(\frac a{p_i}\Bigr)^{e_i},\qquad\Bigl(\frac a1\Bigr)=1 .
\]
它对 \(a\) 与对 \(n\) 都是积性的，只依赖于 \(a\bmod n\)，取值在 \(\{0,\pm1\}\)，\((a/n)=0\) 当且仅当 \(\gcd(a,n)>1\)。作为 \(a\) 的函数它是模 \(n\) 的实特征。

**[[quadratic-reciprocity|二次互反律]]（Jacobi 形式）。** 对互素的正奇数 \(m,n\)：
\[
\Bigl(\frac mn\Bigr)\Bigl(\frac nm\Bigr)=(-1)^{\frac{m-1}2\cdot\frac{n-1}2},\qquad
\Bigl(\frac{-1}n\Bigr)=(-1)^{\frac{n-1}2}=\chi_4(n),\qquad
\Bigl(\frac2n\Bigr)=(-1)^{\frac{n^2-1}8}=\chi_8(n).
\]

Mathlib 中 `legendreSym p a`（注意参数顺序：素数在前）定义为 `quadraticChar (ZMod p) a`；`jacobiSym a b` 是 `b` 的素因子列表上 Legendre 符号之积，记号 `J(a | b)`；互反律是 `legendreSym.quadratic_reciprocity` 与 `jacobiSym.quadratic_reciprocity`，补充律是 `jacobiSym.at_neg_one`、`jacobiSym.at_two`。

## 直观理解

Legendre 符号是最简单的非平凡实特征，记录“\(a\) 是不是平方”。Jacobi 符号放弃了这个含义（见下面的例子），换来的是计算上的便利：借助互反律可以像辗转相除一样算 \((a/n)\)，不必分解 \(a\)。更重要的是互反律的另一面：固定 \(a\)，\(n\mapsto(a/n)\) 也是一个特征，模数是 \(4|a|\) 的因子。这正是二次域的特征：素数 \(p\) 在 \(\mathbb Q(\sqrt a)\) 中如何分解只依赖于 \(p\) 模 \(4|a|\) 的同余类（[[quadratic-character-field]]）。

## 例子

**模 7。** 非零平方是 \(1,2,4\)（\(1^2,3^2\equiv2,2^2\)）。Euler 判别法：\(3^3=27\equiv-1\pmod7\)，所以 \((3/7)=-1\)。互反律给出同样的结果：\((3/7)(7/3)=(-1)^{1\cdot3}=-1\)，而 \((7/3)=(1/3)=1\)。

**Jacobi 符号不等于“是平方”。** \((2/15)=(2/3)(2/5)=(-1)(-1)=1\)，但 \(x^2\equiv2\pmod{15}\) 无解，因为模 3 已经无解。

**用互反律计算。** \(7\) 与 \(15\) 都 \(\equiv3\pmod4\)，所以 \((7/15)=-(15/7)=-(1/7)=-1\)。直接算：\((7/3)(7/5)=(1/3)(2/5)=1\cdot(-1)=-1\)。

**不分解也能算。** \(219\) 与 \(383\) 都 \(\equiv3\pmod4\)，所以
\[
\Bigl(\frac{219}{383}\Bigr)=-\Bigl(\frac{164}{219}\Bigr)=-\Bigl(\frac{41}{219}\Bigr)=-\Bigl(\frac{14}{41}\Bigr)=-\Bigl(\frac{7}{41}\Bigr)=-\Bigl(\frac{6}{7}\Bigr)=1 .
\]
依次用了：\(383\equiv164\pmod{219}\)；\(164=4\cdot41\)；\(41\equiv1\pmod4\)，可以直接翻转，\(219\equiv14\pmod{41}\)；\(41\equiv1\pmod8\)，所以 \((2/41)=1\)；再翻转，\(41\equiv6\pmod7\)；\((6/7)=(-1/7)=-1\)。分解 \(219=3\cdot73\) 来核对：\((3/383)=-(383/3)=-(2/3)=1\)，\((73/383)=(383/73)=(18/73)=(2/73)=1\)，乘积为 1。

**补充律。** \((2/n)\) 在 \(n\equiv1,3,5,7\pmod8\) 上依次为 \(1,-1,-1,1\)，就是 [[dirichlet-character]] 的表中的 \(\chi_8\)。

## 在本问题中的作用

- **扭。** 宿主域给出的特征是扭 \(\operatorname{tw}(\xi,q,d,i,j)(a)=\xi(a)(a/q)^i(a/d)^j\)（[[twists-zero-free-boxes]]）。归档用 Mathlib 的 `jacobiSym` 写这两个 Legendre 符号因子（`TwistAny.lean`）{{status:code-review}}。
- **宿主的素数。** 宿主数据要求素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\) 满足 \((-d/q)=1\)（[[host]]）；主线论文 Proposition 9.5 用它们构造宿主域（[[host-field-existence]]）{{status:paper}}。
- **惰性素数。** 素数 \(\ell\nmid 2d\) 在 \(\mathbb Q(\sqrt{-d})\) 中惯性当且仅当 \((-d/\ell)=-1\)。归档的 `GlobalTheory.Survey.InertPlacesGoodSet.inert_jacobi` 由惯性推出 `jacobiSym (-(D.host.d : ℤ)) l ≠ 1` {{status:code-review}}。第三部的惰性素数恒等式中，模 \(d\) 的二次特征就是 \((n/d)\)（[[inert-prime-identity]]、[[local-excess-ask]]）。
- **辅助素数。** 主线论文 §8.6 Proposition 8.7 估计 Legendre 符号在候选素数 \(q\equiv3\pmod8\) 上的和，证明中用到 Jacobi 符号的互反律，并用模 8 的四个特征检测 \(q\) 的同余类（[[jacobi-sums-over-primes]]）{{status:paper}}。§9.4 也把二次互反律列为宿主构造中大小引理所依赖的经典事实之一 {{status:unverified}}。

## 常见误区

- **Mathlib 的参数顺序。** `legendreSym p a` 是 \((a/p)\)，`jacobiSym a b` 是 \((a/b)\)，两者顺序相反。
- **\((a/n)=1\) 不推出 \(a\) 是模 \(n\) 的平方**（\(n\) 不是素数时），见上面的 \((2/15)\)。
- **“素数上的 Jacobi 和”不是 [[jacobi-sum|Jacobi 和]]。** 前者是 Legendre 符号在一组素数上的求和，后者是有限域上两个特征的卷积。
- **对分子是特征，对分母要靠互反律。** \(a\mapsto(a/p)\) 是模 \(p\) 的特征；\(p\mapsto(a/p)\) 起初只在素数上有定义，要借助互反律才延拓成一个 Dirichlet 特征，即 Kronecker 符号（[[quadratic-character-field]]）。

## 出处

- Ireland–Rosen 1990（*A Classical Introduction to Modern Number Theory*）：Legendre 符号、Jacobi 符号与二次互反律。
- Mathlib（固定版本 tag v4.33.1）：`Mathlib/NumberTheory/LegendreSymbol/Basic.lean`（`legendreSym`、`legendreSym.eq_pow`、`legendreSym.eq_one_iff`）；`Mathlib/NumberTheory/LegendreSymbol/QuadraticReciprocity.lean`（`legendreSym.quadratic_reciprocity`、`legendreSym.at_two`）；`Mathlib/NumberTheory/LegendreSymbol/JacobiSymbol.lean`（`jacobiSym`、`jacobiSym.quadratic_reciprocity`、`jacobiSym.quadratic_reciprocity_three_mod_four`、`jacobiSym.at_neg_one`、`jacobiSym.at_two`）。
- 主线论文（paper-adriazola-route）§8.6 Proposition 8.7、§9.4、Proposition 9.5。
- 归档：`src/Development/AutomorphicArithmetic/CharacterBoxes/TwistAny.lean`；`src/Development/AbelianVarietyTheory/Counterexamples/HeckeCharacterExamples/InertPlacesGoodSet.lean`（`inert_jacobi`）。
