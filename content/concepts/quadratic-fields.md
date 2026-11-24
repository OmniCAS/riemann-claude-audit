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

证明路线的基本域是 \(K_0=\mathbb Q(\sqrt{-d})\)，\(d>3\) 是模 \(4\) 余 \(3\) 的素数。这时 \(-d\equiv1\pmod4\) 是基本判别式，\(\mathcal O_{K_0}=\mathbb Z\bigl[\tfrac{1+\sqrt{-d}}2\bigr]\)，单位只有 \(\pm1\)，唯一分歧的素数是 \(d\)（构造中实际取 \(d\equiv7\pmod{16}\)）。素数 \(p\) 在 \(K_0\) 中惯性时，\(p\mathcal O_{K_0}\) 是素理想，\(\mathcal O_{K_0}\otimes\mathbb Z_p\) 是 \(\mathbb Z_p\) 的非分歧二次扩张的整数环，复共轭在剩余域 \(\mathbb F_{p^2}\) 上诱导 Frobenius；提升的可除性正是在这些素数上得到的（[[inert-prime-credit]]、[[formal-groups-height]]）。以 \(\mathcal O_{K_0}\) 为复乘的椭圆曲线有 \(h(-d)\) 条，它们周期的类平均由 Chowla–Selberg 公式给出，是阿基米德侧的主项（[[chowla-selberg-formula]]、[[cm-mean-period]]）。宿主域同时含有 \(\sqrt{-d}\) 与另一个辅助素数 \(q\equiv3\pmod4\) 的 \(\sqrt{-q}\)（[[sha-window-bound-v]]）。

## 出处

- Ireland–Rosen 1990；Neukirch 1999（二次域的整数环、判别式与单位）。
- Cox 1989（二元二次型、理想类与复乘）；Cohen 1993（约化型与类数的计算）。
- paper-adriazola-route §4.3（惰性素数的类与 \(\frac{L'}{L}(1,\chi)\)）。
