## 陈述

定理（Hensel 引理）。设 \(F\) 是非阿基米德完备域，\(\mathcal O\) 是它的赋值环，\(f\in\mathcal O[X]\)，\(a\in\mathcal O\) 满足
\[
|f(a)|<|f'(a)|^2 .
\]
则存在唯一的 \(\alpha\in\mathcal O\) 使 \(f(\alpha)=0\) 且 \(|\alpha-a|<|f'(a)|\)；并且 \(|\alpha-a|=|f(a)/f'(a)|\)，\(|f'(\alpha)|=|f'(a)|\)。特别地，模 \(p\) 的单根唯一地提升为 \(\mathbb Z_p\) 中的根。

## 证明

Newton 迭代 \(a_{n+1}=a_n-f(a_n)/f'(a_n)\)，\(a_0=a\)。记 \(t=|f(a)|/|f'(a)|^2<1\)。由 Taylor 展开 \(f(x+h)=f(x)+f'(x)h+h^2g(x,h)\)（\(g\) 的系数在 \(\mathcal O\) 中），归纳可得 \(|f'(a_n)|=|f'(a)|\) 与 \(|f(a_n)|\le|f'(a)|^2t^{2^n}\)。所以 \(|a_{n+1}-a_n|=|f(a_n)|/|f'(a)|\le|f'(a)|t^{2^n}\to0\)，\((a_n)\) 是 Cauchy 列，极限 \(\alpha\) 满足 \(f(\alpha)=0\)，且 \(|\alpha-a|=|a_1-a|=|f(a)/f'(a)|<|f'(a)|\)。唯一性：若 \(\beta\) 是另一个这样的根，则 \(0=f(\beta)-f(\alpha)=(\beta-\alpha)\bigl(f'(\alpha)+(\beta-\alpha)c\bigr)\)，\(|c|\le1\)，而 \(|\beta-\alpha|<|f'(\alpha)|\) 使括号非零，故 \(\beta=\alpha\)。

## 例子

\(-1\) 在 \(\mathbb Z_5\) 中的平方根：\(f=X^2+1\)，\(a=2\)，\(f(2)=5\)，\(f'(2)=4\) 是单位。迭代给出 \(a_1=2-5/4\equiv7\pmod{25}\)，\(7^2+1=50\equiv0\pmod{25}\)；再一步得 \(57\)，\(57^2+1=3250=125\cdot26\)。于是 \(\mathbb Q(i)\) 在 \(5\) 上方的两个位对应 \(i\equiv7\) 与 \(i\equiv-7\pmod{25}\)。这正是计算 \(\text{Ш}^1_5(\mathbb Q(i),4)\) 时区分两个位所用的同余。

## 在本问题中的作用

这一部只在局部计算中用到 Hensel 引理，例如上面区分 \(\mathbb Q(i)\) 在 \(5\) 上方的两个位，这是直接证明 \(\text{Ш}^1_5(\mathbb Q(i),4)=0\) 的一步（[[sha-of-tate-twist]]）。

## 出处

- Neukirch 1999（*Algebraic Number Theory*）；Serre 1973（*A Course in Arithmetic*）；Cassels 1986（*Local Fields*）。
- \(\mathbb Q(i)\) 在 \(5\) 上方的两个位与 \(\text{Ш}^1_5(\mathbb Q(i),4)=0\) 的证明：paper-rubinstein-zeta §III.9.5。
- Mathlib：`hensels_lemma`。
