## 陈述

定理（Hensel 引理）。设 \(F\) 是非阿基米德完备域，\(\mathcal O\) 是它的赋值环，\(f\in\mathcal O[X]\)，\(a\in\mathcal O\) 满足
\[
|f(a)|<|f'(a)|^2 .
\]
则存在唯一的 \(\alpha\in\mathcal O\) 使 \(f(\alpha)=0\) 且 \(|\alpha-a|<|f'(a)|\)；并且 \(|\alpha-a|=|f(a)/f'(a)|\)，\(|f'(\alpha)|=|f'(a)|\)。特别地，模 \(p\) 的单根唯一地提升为 \(\mathbb Z_p\) 中的根。

## 证明

Newton 迭代 \(a_{n+1}=a_n-f(a_n)/f'(a_n)\)，\(a_0=a\)。记 \(t=|f(a)|/|f'(a)|^2<1\)。由 Taylor 展开 \(f(x+h)=f(x)+f'(x)h+h^2g(x,h)\)（\(g\) 的系数在 \(\mathcal O\) 中），归纳可得 \(|f'(a_n)|=|f'(a)|\) 与 \(|f(a_n)|\le|f'(a)|^2t^{2^n}\)。所以 \(|a_{n+1}-a_n|=|f(a_n)|/|f'(a)|\le|f'(a)|t^{2^n}\to0\)，\((a_n)\) 是 Cauchy 列，极限 \(\alpha\) 满足 \(f(\alpha)=0\)，且 \(|\alpha-a|=|a_1-a|=|f(a)/f'(a)|<|f'(a)|\)。唯一性：若 \(\beta\) 是另一个这样的根，则 \(0=f(\beta)-f(\alpha)=(\beta-\alpha)\bigl(f'(\alpha)+(\beta-\alpha)c\bigr)\)，\(|c|\le1\)，而 \(|\beta-\alpha|<|f'(\alpha)|\) 使括号非零，故 \(\beta=\alpha\)。

## 例子

\(-1\) 在 \(\mathbb Z_5\) 中的平方根：\(f=X^2+1\)，\(a=2\)，\(f(2)=5\)，\(f'(2)=4\) 是单位。迭代给出 \(a_1=2-5/4\equiv7\pmod{25}\)，\(7^2+1=50\equiv0\pmod{25}\)；再一步得 \(57\)，\(57^2+1=3250=125\cdot26\)。于是 \(\mathbb Q(i)\) 在 \(5\) 上方的两个位对应 \(i\equiv7\) 与 \(i\equiv-7\pmod{25}\)。

幂级数环上的同一论证。设 \(\mathcal O\) 是完备赋值环，\(a\in\mathcal O\)。三次式 \(f(Y)=Y^3+(1-aX)Y-X^2\in\mathcal O[\![X]\!][Y]\) 满足 \(f(0)=-X^2\equiv0\)、\(f'(0)=1-aX\equiv1\pmod X\)，所以 \(0\) 是模 \(X\) 的单根。环 \(\mathcal O[\![X]\!]\) 关于 \((X)\) 完备，同样的迭代（这里取 \(Y\mapsto X^2+aXY-Y^3\)，它在 \((X)\) 中压缩）收敛到唯一的根 \(Y\in X\mathcal O[\![X]\!]\)：
\[
Y=X^2+aX^3+a^2X^4+a^3X^5+(a^4-1)X^6+(a^5-4a)X^7+O(X^8),
\]
系数都是 \(a\) 的整系数多项式。

## 在本问题中的作用

主线用的是上面第二个例子的形式：幂级数环 \(\mathcal O[\![X]\!]\)（\(\mathcal O\) 是 \(\mathbb C_p\) 的赋值环）关于 \((X)\) 是 Hensel 的。CM 曲线 \(y^2+a_1xy=x^3+x\) 的方程说 \(x\) 是 \(Y^3+(1-a_1X)Y-X^2\) 在 \(X=y\) 处的根；它与上面的根 \(Y\) 模 \((y)\) 都是单根 \(0\)，所以相等，于是 \(x=Y(y)\) 是 \(y\) 的整幂级数，只要 \(a_1\) 是整的。这是 CM 曲线形式群的整性、形式参数与 \(\theta\) 的 Frobenius 同余的第一步（[[frobenius-congruence-theta]]、[[formal-groups-height]]）。

## 出处

- Neukirch 1999（*Algebraic Number Theory*）；Serre 1973（*A Course in Arithmetic*）；Cassels 1986（*Local Fields*）。
- Mathlib：`hensels_lemma`、`HenselianRing`。
- Lean（提交 `72fead10`）：`Lib/CM/FormalGroup/IntegralParameter.lean`（`New.exists_isRoot_cubic_constantCoeff_eq_zero`：三次式在 \(X\mathcal O[\![X]\!]\) 中有根；`New.CMLattice.taylorVia_translatedX_mem_integralSeriesRing`：\(x\in\mathcal O[\![y]\!]\)）。
- Liu，*The Rhythm of Primes*，§11.2，定理 11.3 (iii)，第 47 页；附录 B.9，第 465 页。
