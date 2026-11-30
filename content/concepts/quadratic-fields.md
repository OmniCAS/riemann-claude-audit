## 定义

设 \(D\neq0,1\) 是无平方因子的整数。\(K=\mathbb Q(\sqrt D)\) 称为**二次域**（quadratic field）；每个二次域恰好以一种方式写成这种形式。\(D>0\) 时 \(K\) 是实二次域（全实），\(D<0\) 时是虚二次域（全复）。\(K\) 的非平凡自同构是 \(x=a+b\sqrt D\mapsto\bar x=a-b\sqrt D\)，\(\operatorname{Tr}(x)=2a\)，\(N(x)=x\bar x=a^2-Db^2\)。

命题。(a) \(D\equiv2,3\pmod4\) 时 \(\mathcal O_K=\mathbb Z[\sqrt D]\)；\(D\equiv1\pmod4\) 时 \(\mathcal O_K=\mathbb Z\bigl[\tfrac{1+\sqrt D}2\bigr]\)。

(b) 判别式（[[discriminant-different]]）是 \(d_K=4D\) 或 \(d_K=D\)，相应地；统一地写，\(\mathcal O_K=\mathbb Z\bigl[\tfrac{d_K+\sqrt{d_K}}2\bigr]\)。这样的 \(d_K\) 称为基本判别式。

(c) 虚二次域的单位群是有限的单位根群：\(D=-1\) 时为 \(\{\pm1,\pm i\}\)，\(D=-3\) 时为六次单位根，其余情形为 \(\{\pm1\}\)。实二次域的单位群是 \(\{\pm\varepsilon^k:k\in\mathbb Z\}\)，\(\varepsilon>1\) 是基本单位（[[dirichlet-unit-theorem]]）。

素数在 \(K\) 中分裂、惯性还是分歧，由 Kronecker 符号 \(\chi_{d_K}(p)=1,-1,0\) 决定；这一规律与 \(\zeta_K(s)=\zeta(s)L(s,\chi_{d_K})\) 见[[quadratic-character-field]]，一般数域中的分解见[[prime-splitting-ramification]]。

## 证明

(a)：\(x=a+b\sqrt D\) 的极小多项式是 \(t^2-\operatorname{Tr}(x)t+N(x)\)，所以 \(x\) 是代数整数当且仅当 \(2a\) 与 \(a^2-Db^2\) 都是整数。写 \(a=u/2\)。由 \(4Db^2=u^2-4(a^2-Db^2)\in\mathbb Z\) 与 \(D\) 无平方因子，\(v=2b\) 是整数，条件变为 \(u^2\equiv Dv^2\pmod4\)。平方数模 \(4\) 只取 \(0,1\)：若 \(D\equiv2,3\pmod4\)，必须 \(u,v\) 都是偶数；若 \(D\equiv1\pmod4\)，条件是 \(u\equiv v\pmod2\)。

(b)：对基 \(1,\omega\)，\(\det\begin{pmatrix}1&1\\\omega&\bar\omega\end{pmatrix}^2=(\omega-\bar\omega)^2\)，对 \(\omega=\sqrt D\) 是 \(4D\)，对 \(\omega=\tfrac{1+\sqrt D}2\) 是 \(D\)。

(c)：虚二次域只有一个复位，\(N(x)=|x|^2\)。单位的范数是 \(1\)，所以单位落在格 \(\mathcal O_K\subset\mathbb C\) 与单位圆的交上，只有有限多个；解 \(a^2+|D|b^2=1\)（或 \(D\equiv1\bmod4\) 时 \(u^2+|D|v^2=4\)）即得所列的群。∎

## 例子

\(\mathbb Q(\sqrt5)\)：\(\tfrac{1+\sqrt5}2\) 满足 \(t^2-t-1=0\)，是整数但不在 \(\mathbb Z[\sqrt5]\) 中。\(\mathbb Z[\sqrt5]\) 在 \(\mathcal O_K\) 中的指数是 \(2\)，它的判别式是 \((2\sqrt5)^2=20=2^2\cdot d_K\)，与一般公式“子环的判别式等于指数的平方乘以 \(d_K\)”一致。基本单位是 \(\varepsilon=\tfrac{1+\sqrt5}2\)，\(N(\varepsilon)=-1\)。

\(\mathbb Q(\sqrt{-23})\)：\(-23\equiv1\pmod4\)，\(d_K=-23\)，\(\mathcal O_K=\mathbb Z[\alpha]\)，\(\alpha=\tfrac{1+\sqrt{-23}}2\)，\(\alpha^2=\alpha-6\)，单位只有 \(\pm1\)。范数形式是 \(N(a+b\alpha)=a^2+ab+6b^2\)，它在不超过 \(10\) 的正整数中只取 \(1,4,6,8,9\)。\(2\) 与 \(3\) 在 \(K\) 中都分裂（\(-23\equiv1\pmod8\)，\(-23\equiv1\pmod3\) 是平方），但没有范数为 \(2\) 或 \(3\) 的元素，所以它们之上的素理想都不是主理想。\(N(1+\alpha)=8\)，并且 \(1+\alpha\) 不被 \(2\) 整除，所以 \((1+\alpha)\) 是 \(2\) 之上某一个素理想的立方：它是 \(\bar{\mathfrak p}^3\)，\(\bar{\mathfrak p}=(2,1-\alpha)\)。判别式为 \(-23\) 的约化二次型恰有三个，\(x^2+xy+6y^2\) 与 \(2x^2\pm xy+3y^2\)，所以类数是 \(3\)，类群由 \(\mathfrak p=(2,\alpha)\) 生成。作为 \(\mathbb C\) 中的格，\(\mathcal O_K=\mathbb Z+\mathbb Z\alpha\)；三个理想类给出三个互不位似的格，也就是三条以 \(\mathcal O_K\) 为复乘的椭圆曲线（[[elliptic-curves]]、[[complex-multiplication]]）。

## 在本问题中的作用

证明路线的基本域是 \(K=\mathbb Q(\sqrt{-d})\)，\(d\) 是满足 \(d\equiv q_0/2-1\pmod{q_0}\) 的素数，\(18480\mid q_0\)（[[sizes-of-data]]）。由 \(16\mid q_0\) 得 \(d\equiv7\pmod8\)，所以 \(-d\equiv1\pmod8\) 是基本判别式，\(\mathcal O_K=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2\bigr]\)，差分是 \((\sqrt{-d})\)，单位只有 \(\pm1\)，唯一分歧的素数是 \(d\)，而 \(2\) 分裂。\(K\) 的二次特征 \(\chi_K\) 就是 Legendre 符号 \((\cdot/d)\)（[[quadratic-reciprocity]]）。素数和的权 \(1-\chi_K(n)\) 只在不分裂的素数（即惰性的素数与 \(d\)）的幂处不为零；整除 \(q_0\) 的素数都在 \(K\) 中分裂，所以不分裂的素数都不小于 \(13\)（[[one-sided-criterion]]、[[total-remainder]]）。数据中的素数 \(p_0,p_1\equiv1\pmod{q_2^2}\) 在 \(K\) 中分裂，类群上的鸽笼论证使 \(M=p_0p_1\) 成为 \(\mathcal O_K\) 中一个元素的范数 \(\pi_M\bar\pi_M\)（[[existence-of-data]]）。以 \(\mathcal O_K\) 为复乘的椭圆曲线的周期经 Chowla–Selberg 公式进入数 \(\Omega\)（[[chowla-selberg-formula]]）。

## 出处

- Ireland–Rosen 1990；Neukirch 1999（二次域的整数环、判别式与单位）。
- Cox 1989（二元二次型、理想类与复乘）；Cohen 1993（约化型与类数的计算）。
- Lean，在提交 `72fead10` 处对照，文件 `Lib/General/NumberTheory/ImaginaryQuadraticField.lean`：`New.QuadField`（\(K\)，二次 CM 域）、`New.QuadField.different_eq_span_and_adjoin_betaK`（\(d\equiv7\pmod8\) 时 \(\mathcal O_K=\mathbb Z[\tfrac{1+\sqrt{-d}}2]\)，差分为 \((\sqrt{-d})\)）、`New.QuadField.q_eq_iff_chiK_ne_neg_one` 与 `New.QuadField.prime_inert_or_eq_mul`（分解律）、`New.chiK`；`New.Parameters.chiK_eq_one_of_dvd` 与 `New.Parameters.thirteen_le_of_chiK_ne_one`（在 `New/Reduction/Data/FieldsAndPlaces.lean`）；`New.Parameters.exists_prime_pair_norm`（在 `New/Reduction/Data/Existence.lean`）。
- Liu，*The Rhythm of Primes*，§8.1，定义 8.1 与引理 8.2，第 28–29 页；§8.5，引理 8.12，第 33 页。
