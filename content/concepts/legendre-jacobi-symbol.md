## 定义

设 \(p\) 是奇素数，\(a\) 是整数。**Legendre 符号**定义为
\[
\Bigl(\frac ap\Bigr)=\begin{cases}0,& p\mid a,\\ 1,& a\ \text{是模 }p\text{ 的非零平方},\\ -1,&\text{其他}.\end{cases}
\]
Euler 判别法说 \((a/p)\equiv a^{(p-1)/2}\pmod p\)。\((\mathbb Z/p\mathbb Z)^\times\) 是偶数阶循环群，非零平方恰好组成指数为 \(2\) 的子群，所以 \(a\mapsto(a/p)\) 是模 \(p\) 唯一的 \(2\) 阶 [[dirichlet-character|Dirichlet 特征]]，称为模 \(p\) 的二次特征。它是本原的，导子为 \(p\)；它的[[character-parity|奇偶性]]由 \((-1/p)=(-1)^{(p-1)/2}\) 给出。

设 \(n\) 是正奇数，\(n=\prod_ip_i^{e_i}\)。**Jacobi 符号**定义为
\[
\Bigl(\frac an\Bigr)=\prod_i\Bigl(\frac a{p_i}\Bigr)^{e_i},\qquad\Bigl(\frac a1\Bigr)=1 .
\]
它对 \(a\) 与对 \(n\) 都是完全积性的，只依赖于 \(a\bmod n\)，取值在 \(\{0,\pm1\}\) 中，并且 \((a/n)=0\) 当且仅当 \(\gcd(a,n)>1\)。作为 \(a\) 的函数，它是模 \(n\) 的实特征。

[[quadratic-reciprocity|二次互反律]]对 Jacobi 符号成立：对互素的正奇数 \(m,n\)，
\[
\Bigl(\frac mn\Bigr)\Bigl(\frac nm\Bigr)=(-1)^{\frac{m-1}2\cdot\frac{n-1}2},\qquad
\Bigl(\frac{-1}n\Bigr)=(-1)^{\frac{n-1}2},\qquad
\Bigl(\frac2n\Bigr)=(-1)^{\frac{n^2-1}8}.
\]
后两个式子的右边就是 [[dirichlet-character]] 中模 \(8\) 的特征 \(\chi_{-4}(n)\) 与 \(\chi_8(n)\)。

## 直观理解

Legendre 符号是最简单的非主实特征，记录 \(a\) 是不是模 \(p\) 的平方。Jacobi 符号放弃了这个含义（见下面的例子），换来的是计算上的便利：用互反律可以像辗转相除那样计算 \((a/n)\)，既不必分解 \(a\)，也不必分解 \(n\)。每一步先把分子对分母取余，再用第二补充律提出分子中 \(2\) 的幂，最后用互反律交换分子与分母，直到分子变成 \(1\)。

互反律的另一面更重要：固定 \(a\)，把 \(n\) 看成变量。设 \(a\neq0\) 不是平方数，\(D\) 是二次域 \(\mathbb Q(\sqrt a)\) 的判别式，则 \(4a/D\) 是整数的平方，由互反律，对与 \(2a\) 互素的正奇数 \(n\) 有 \((a/n)=(D/n)\)，而 \(n\mapsto(D/n)\) 只依赖于 \(n\bmod|D|\)。所以在正奇数上，\(n\mapsto(a/n)\) 与一个 Dirichlet 特征一致，这个特征诱导自[[quadratic-character-field|二次域的特征]] \(\chi_D\)；\(a\) 的平方因子只在额外的素数处添上零值。若 \(a\) 是平方数，\(n\mapsto(a/n)\) 在与 \(a\) 互素的 \(n\) 上恒为 \(1\)，是主特征。把这个函数延拓到全部整数（包括偶数与负数）就是 Kronecker 符号（[[quadratic-character-field]]）。

## 例子

模 \(7\)。非零平方是 \(1,2,4\)（\(1^2\)、\(3^2\equiv2\)、\(2^2\)）。Euler 判别法：\(3^3=27\equiv-1\pmod7\)，所以 \((3/7)=-1\)。互反律给出同样的结果：\((3/7)(7/3)=(-1)^{1\cdot3}=-1\)，而 \((7/3)=(1/3)=1\)。

Jacobi 符号为 \(1\) 不意味着是平方。\((2/15)=(2/3)(2/5)=(-1)(-1)=1\)，但 \(x^2\equiv2\pmod{15}\) 无解，因为模 \(3\) 已经无解。另一方面，\(7\) 与 \(15\) 都 \(\equiv3\pmod4\)，所以 \((7/15)=-(15/7)=-(1/7)=-1\)；直接计算 \((7/3)(7/5)=(1/3)(2/5)=-1\)，结果相同。

不分解地计算。\(219\) 与 \(383\) 都 \(\equiv3\pmod4\)，于是
\[
\Bigl(\frac{219}{383}\Bigr)=-\Bigl(\frac{164}{219}\Bigr)=-\Bigl(\frac{41}{219}\Bigr)=-\Bigl(\frac{14}{41}\Bigr)=-\Bigl(\frac{2}{41}\Bigr)\Bigl(\frac{7}{41}\Bigr)=-\Bigl(\frac{6}{7}\Bigr)=1 .
\]
依次用了：\(383\equiv164\pmod{219}\)；\(164=4\cdot41\)，\((4/219)=1\)；\(41\equiv1\pmod4\)，可以直接交换，\(219\equiv14\pmod{41}\)；\(41\equiv1\pmod8\)，所以 \((2/41)=1\)；再交换，\(41\equiv6\pmod7\)；最后 \((6/7)=(-1/7)=-1\)。用 Euler 判别法核对：\(219^{191}\equiv1\pmod{383}\)。

## 在本问题中的作用

主线在域 \(K=\mathbb Q(\sqrt{-d})\) 上用到这两个符号，\(d\) 是 \(\equiv7\pmod8\) 的素数。素数 \(\ell\nmid2d\) 在 \(K\) 中惯性当且仅当 \((-d/\ell)=-1\)，由互反律（\(d\equiv3\pmod4\)）这等价于 \((\ell/d)=-1\)；所以 \(K\) 的特征就是 Legendre 符号 \(\chi_d=(\cdot/d)\)（[[quadratic-character-field]]），第二补充律给出 \((2/d)=1\)，\(2\) 分裂。同一个互反律说明整除 \(q_1\) 的每个素数 \(p\) 在 \(K\) 中分裂：\(p\) 整除 \(d+1\)，所以 \((p/d)=(-1/p)(d/p)=(-d/p)=(1/p)=1\)（[[sizes-of-data]] 的引理 5）。在[[choice-of-d]]中，\(d\) 要从分母移到分子：对 \(d\equiv7\pmod8\) 与每个 \(n\ge1\)，\((n/d)=(-d/n^\circ)\)，\(n^\circ\) 是 \(n\) 的奇部分（那里的引理 7）；于是一个模数的各特征被 \((\cdot/d)\) 扭过之后，构成 Jacobi 符号 \(n\mapsto(-v/n^\circ)\)（\(v\le T^2\)）的族，它的均方用 Pólya–Vinogradov 不等式界住（[[quadratic-twist-families]]，[[polya-vinogradov]]）。

## 常见误区

对分子是特征，对分母要靠互反律。\(a\mapsto(a/p)\) 是模 \(p\) 的特征；\(p\mapsto(a/p)\) 起初只在奇素数上有定义，要借助互反律才看出它与一个 Dirichlet 特征一致。合数 \(n\) 时 \((a/n)=1\) 也不推出 \(a\) 是模 \(n\) 的平方，见上面的 \((2/15)\)。

## 出处

- Ireland–Rosen 1990：Legendre 符号、Jacobi 符号与二次互反律。
- Davenport 2000：Jacobi 符号与实特征。
- Lean，commit `72fead10`：`Lib/General/NumberTheory/ImaginaryQuadraticField.lean` 中的 `New.chiK`、`New.QuadField.chiK_two` 与 `New.QuadField.q_eq_iff_chiK_ne_neg_one`；`New/Reduction/Data/FieldsAndPlaces.lean` 中的 `New.Parameters.chiK_eq_one_of_dvd`；`Lib/Analytic/QuadraticTwist.lean` 中的 `New.legendreSym_eq_jacobiSym_ordCompl`。
