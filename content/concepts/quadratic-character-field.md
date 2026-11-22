## 定义

**基本判别式**是满足下列之一的整数 \(D\neq1\)：\(D\equiv1\pmod4\) 且无平方因子；或 \(D=4m\)，\(m\equiv2,3\pmod4\) 且无平方因子。它们恰是[[quadratic-fields|二次域]] \(K=\mathbb Q(\sqrt D)\) 的判别式。**Kronecker 符号** \(\chi_D(n)=(D/n)\) 是 \(n\) 的完全积性函数，在素数上定义为
\[
\chi_D(p)=\Bigl(\frac Dp\Bigr)\ \ (p\ \text{奇素数，Legendre 符号}),\qquad
\chi_D(2)=\begin{cases}0,&D\ \text{偶},\\ 1,&D\equiv\pm1\pmod8,\\ -1,&D\equiv\pm3\pmod8.\end{cases}
\]

**定理（经典）。**

1. \(\chi_D\) 是导子为 \(|D|\) 的实本原 [[dirichlet-character|Dirichlet 特征]]，\(\chi_D(-1)=\operatorname{sign}D\)。反之，每个非平凡的实本原特征都是唯一一个基本判别式的 \(\chi_D\)。
2. **分解律**：素数 \(p\) 在 \(K\) 中分裂、惯性、分歧，分别当且仅当 \(\chi_D(p)=1,-1,0\)（[[prime-splitting-ramification]]）。等价地，\(\zeta_K(s)=\zeta(s)L(s,\chi_D)\)。
3. **[[class-number-formula-dirichlet|类数公式]]**：\(D<0\) 时 \(L(1,\chi_D)=\dfrac{2\pi h}{w\sqrt{|D|}}\)；\(D>0\) 时 \(L(1,\chi_D)=\dfrac{2h\log\varepsilon_D}{\sqrt D}\)。这里 \(h\) 是类数，\(w\) 是单位根的个数，\(\varepsilon_D>1\) 是基本单位。

**第三部的特殊情形。** 设 \(d\equiv3\pmod4\) 是素数。则 \(-d\) 是基本判别式，并且对一切 \(n\)，\(\chi_{-d}(n)=(n/d)\)：奇数 \(n\) 由 Jacobi 互反律，\(n=2\) 由 \((2/d)\) 的补充律（\(d\equiv7\pmod8\) 时两边都是 1，\(d\equiv3\pmod8\) 时都是 \(-1\)）。这个特征是奇的。奇素数 \(p\neq d\) 在 \(\mathbb Q(\sqrt{-d})\) 中惯性当且仅当 \((p/d)=-1\)。

## 直观理解

\(\operatorname{Gal}(K/\mathbb Q)=\{\pm1\}\)，素数 \(p\nmid D\) 的 Frobenius 元就是 \(\chi_D(p)\)：\(p\) 分裂时 Frobenius 平凡，惯性时是非平凡元。深刻之处在于这个符号只依赖于 \(p\bmod|D|\)，即它是一个 Dirichlet 特征；这是二次互反律，也是 Kronecker–Weber 定理最简单的情形（[[legendre-jacobi-symbol]]、[[abelian-fields-and-characters]]）。由于 \(\chi_D\) 是实的，\(L(s,\chi_D)\) 在实轴上取实值，它在 \((0,1)\) 中有没有实零点，是经典方法排除不了的问题（[[exceptional-zero-landau-page]]）。

类数公式说明 \(L(1,\chi_D)\) 记录了 \(K\) 的算术：它小，意味着类数小，或（实二次域时）基本单位小。Siegel 零点问题就是问 \(L(1,\chi_D)\) 能否小于 \(|D|^{-\varepsilon}\)；Siegel 定理说对每个 \(\varepsilon>0\) 这只发生有限次，但常数不可有效计算（[[siegel-theorem]]）。

## 例子

**\(K=\mathbb Q(\sqrt{-7})\)，\(D=-7\)。** \(\chi_{-7}(n)=(n/7)\)，在 \(n=1,\dots,6\) 上取 \(1,1,-1,1,-1,-1\)。整数环是 \(\mathbb Z[\alpha]\)，\(\alpha=\tfrac{1+\sqrt{-7}}2\)，极小多项式 \(x^2-x+2\)。

- \(p=2\)：\(\chi_{-7}(2)=1\)（\(-7\equiv1\pmod8\)），分裂：\(2=\alpha\bar\alpha\)，\(N(\alpha)=\tfrac{1+7}4=2\)。
- \(p=3\)：\((3/7)=-1\)，惯性：\(x^2-x+2\) 在 \(x=0,1,2\) 处模 3 取 \(2,2,1\)，无根。
- \(p=11\)：\((11/7)=(4/7)=1\)，分裂：\(11=(2+\sqrt{-7})(2-\sqrt{-7})\)。
- \(p=7\)：分歧，\(7=-(\sqrt{-7})^2\)。
- 奇偶：\(\chi_{-7}(-1)=\chi_{-7}(6)=-1\)，与 \(D<0\) 一致。
- 特殊值：\(L(0,\chi_{-7})=-\tfrac17\sum_{a=1}^6a\chi_{-7}(a)=-\tfrac17(1+2-3+4-5-6)=1\)；类数公式 \(h=1,\ w=2\) 给出 \(L(1,\chi_{-7})=\pi/\sqrt7\approx1.18741\)（数值求和得 \(1.187410\)），以及 \(\tfrac{L'}{L}(1,\chi_{-7})\approx0.01564\)。

**\(K=\mathbb Q(\sqrt5)\)，\(D=5\)。** 因为 \(5\equiv1\pmod4\)，互反律给出 \((5/p)=(p/5)\)，所以 \(\chi_5(n)=(n/5)\)，它是偶的，与 \(D>0\) 一致。\(\chi_5(2)=-1\)（\(5\equiv5\pmod8\)）：2 惯性，\(x^2-x-1\) 模 2 没有根。\(\chi_5(11)=(11/5)=(1/5)=1\)：11 分裂，\(11=\tfrac{7+\sqrt5}2\cdot\tfrac{7-\sqrt5}2\)。基本单位 \(\varepsilon_5=\tfrac{1+\sqrt5}2\)，类数 1，类数公式给出 \(L(1,\chi_5)=2\log\varepsilon_5/\sqrt5\approx0.430409\)。

**惰性素数恒等式中的系数。** 对 \(d=7\)，素数幂 \(p^i\) 处 \(1-\chi(p^i)\) 的值：\(p\) 惯性且 \(i\) 为奇数时是 2（如 \(1-\chi(3)=2\)），\(i\) 为偶数时是 0（\(1-\chi(9)=0\)），\(p=7\) 时是 1，\(p\) 分裂时是 0。

## 在本问题中的作用

- **惰性素数恒等式（Result 3）。** 设 \(d>3\) 是 \(\equiv3\pmod4\) 的素数，\(\chi\) 是模 \(d\) 的二次特征。惯性素数上奇次幂的截断项（权 \(2\log p\)）加上 \(d\) 处的项，恰等于 \(a\bigl(\log\tfrac aw-1-\gamma+\tfrac{L'}{L}(1,\chi)\bigr)+w(G-G_\chi)(\tfrac aw)\)；证明只用上面的系数表（[[inert-prime-identity]]）{{status:paper}}。\(\tfrac{L'}{L}(1,\chi_{-d})\) 有意义要求 \(L(1,\chi_{-d})\neq0\)（[[l-nonvanishing-re-one]]）；主线论文 §5.1 对 \(d=7\) 数值核对了两边。
- **宿主中的 \(d\)。** 宿主数据中的素数 \(d\equiv7\pmod{16}\) 给出虚二次域 \(\mathbb Q(\sqrt{-d})\)，链上的整除性增益发生在它的惰性素数上（[[host]]）{{status:paper}}。
- **归档里的写法。** 归档自己定义了 Kronecker 符号：`kronSym D n = jacobiSym D (n / 2 ^ n.factorization 2) * kron2 D ^ n.factorization 2`，其中 `kron2 D` 就是上面的 \(\chi_D(2)\)，并令 `chDir d = kron (-(d : ℤ))`（`Formalism/PeriodIntegrals/ClassNumImQ.lean`）{{status:code-review}}。它还把 \(\zeta_K=\zeta\cdot L(s,\chi)\) 写成命题 `SqfZetaFactor.Statement`：对无平方因子的 \(d\equiv3\pmod4\)、满足 \(\chi(k)=(k/d)\) 的模 \(d\) 特征与含 \(\sqrt{-d}\) 的二次域 \(K\)，在 \(\operatorname{Re}s>1\) 上 `dedekindZeta K s = riemannZeta s * LFunction χ s` {{status:code-review}}。
- **实特征与例外零点。** 第八部辅助素数的选取要应付实特征可能的例外零点（[[exceptional-zero-landau-page]]、[[siegel-theorem]]、[[real-box-thin-scale]]）。

## 常见误区

- **\(\chi_D\) 的模是 \(|D|\)，不是 \(|D|\) 的无平方部分。** 例如 \(\mathbb Q(i)\) 的特征是模 4 的 \(\chi_{-4}\)，\(\mathbb Q(\sqrt3)\) 的特征模 12（[[primitive-character-conductor]] 的例子）。
- **\((p/d)\) 与 \((-d/p)\)。** 二者对奇素数 \(p\neq d\) 相等，前提是 \(d\equiv3\pmod4\)；对 \(d\equiv1\pmod4\)，\(\mathbb Q(\sqrt{-d})\) 的判别式是 \(-4d\)，特征不同。

## 出处

- Davenport 2000（*Multiplicative Number Theory*）：Kronecker 符号、实本原特征与类数公式。
- Ireland–Rosen 1990（*A Classical Introduction to Modern Number Theory*）：二次域中素数的分解。
- 主线论文（paper-adriazola-route）Result 3、§5.1 Proposition 5.1（惰性素数恒等式与 \(d=7\) 的数值核对）。
- 归档：`src/Formalism/PeriodIntegrals/ClassNumImQ.lean`（`kron2`、`kronSym`、`kron`、`chDir`、`Induces`）；`src/GroundTheory/HeightsAndTheta/Heights/QuadraticFields/SqfZetaFactor.lean`（`SqfZetaFactor.Statement`）。
