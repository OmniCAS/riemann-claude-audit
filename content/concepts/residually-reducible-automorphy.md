## 陈述

自守性提升定理通常假设剩余表示的像足够大（[[r-equals-t]]）。剩余表示可约时，形变环与 Hecke 代数之间的比较要难得多；但正是在这种情形，自守形式之间的同余与 Galois 上同调中的类发生联系。这一页陈述三件经典的事：Ribet 引理与 Ribet 的方法，剩余可约情形的自守性提升，以及 \(\mathrm{GSp}_4\) 的 Galois 表示。

### Ribet 引理与 Ribet 的方法

引理（Ribet）。设 \(L/\mathbb Q_\ell\) 是有限扩张，\(\rho\colon\Gamma\to\mathrm{GL}_2(L)\) 连续且不可约，剩余表示的半单化是 \(\chi_1\oplus\chi_2\)（[[l-adic-galois-representations]]）。则有 \(\Gamma\) 稳定的格，其约化是非分裂的扩张 \(0\to\chi_1\to\bar\rho\to\chi_2\to0\)。

定理（Herbrand–Ribet）。设 \(p\) 是奇素数，\(k\) 是偶数，\(2\le k\le p-3\)，\(A=\operatorname{Cl}(\mathbb Q(\mu_p))\otimes\mathbb F_p\)，\(\omega\) 是 Teichmüller 特征。则 \(A\) 的 \(\omega^{1-k}\) 特征分量非零当且仅当 \(p\mid B_k\)（[[euler-systems]]）。

“仅当”是 Herbrand 的定理，“当”是 Ribet 的。Ribet 的论证是：若 \(p\mid B_k\)，则有尖形式 \(f\) 与 Eisenstein 级数模 \(p\) 同余，于是 \(\rho_f\) 不可约而 \(\bar\rho_f^{\mathrm{ss}}\cong1\oplus\omega^{k-1}\)；由引理取非分裂的约化，扩张类给出 \(\mathbb Q(\mu_p)\) 的一个不分歧 \(\mathbb Z/p\) 扩张，Galois 群在其上按 \(\omega^{1-k}\) 作用。这个“由同余构造 Selmer 类”的方法后来推广到主猜想（Mazur–Wiles），推广到 \(\mathrm U(3)\) 上非缓增形式与 Bloch–Kato 猜想（Bellaïche–Chenevier），也推广到 \(\mathrm{GSp}_4\) 与 \(\mathrm U(2,2)\)（Skinner–Urban）。

### 剩余可约情形的自守性提升

定理的形状（Skinner–Wiles；Thorne）。设 \(\rho\) 是极化的、在 \(\ell\) 上方普通的 \(\ell\) 进表示，剩余表示是两个不可约表示的非分裂扩张（\(\mathrm{GL}_2\) 时是两个特征的扩张），并满足关于这两个成分与它们之间的 Selmer 群的若干条件。若 \(\bar\rho\) 来自某个自守表示（在适当意义下），则 \(\rho\) 是自守的。证明用伪特征与广义矩阵代数研究形变环，因为剩余可约时形变函子一般不可表示。

### \(\mathrm{GSp}_4\) 的 Galois 表示

定理（Taylor；Laumon；Weissauer）。设 \(\pi\) 是 \(\mathrm{GSp}_4(\mathbb A_{\mathbb Q})\) 的尖自守表示，\(\pi_\infty\) 属于权 \((k_1,k_2)\)（\(k_1\ge k_2\ge3\)）的全纯离散序列。则有连续表示 \(\rho_\pi\colon G_{\mathbb Q}\to\mathrm{GSp}_4(\bar{\mathbb Q}_\ell)\)，在水平与 \(\ell\) 之外不分歧，\(\rho_\pi(\operatorname{Frob}_p)\) 的特征多项式是 \(p\) 处的旋量 Hecke 多项式。

## 例子

\(691\)。\(B_{12}=-\tfrac{691}{2730}\)，所以 \(691\mid B_{12}\)，\(k=12\le688\)。判别式形式满足 Ramanujan 同余 \(\tau(n)\equiv\sigma_{11}(n)\pmod{691}\)；在 \(n=2\) 处，\(\tau(2)-\sigma_{11}(2)=-24-2049=-3\cdot691\)。这是权 \(12\)、水平 \(1\) 的尖形式与 Eisenstein 级数 \(E_{12}\) 的同余，\(\bar\rho_\Delta^{\mathrm{ss}}\cong1\oplus\bar\chi_{691}^{11}\)。按 Herbrand–Ribet，\(\operatorname{Cl}(\mathbb Q(\mu_{691}))\) 的 \(\omega^{-11}\) 特征分量非零。

## 在本问题中的作用

主线用的是 Ribet 的方法，不用剩余可约的自守性提升，也不用 \(\mathrm{GSp}_4\) 的 Galois 表示。形式是任意秩、一阶的：对一族共轭自对偶的 \(\ell\) 进表示，其中一些的迹是一个扭过的主求和项加上分圆特征的 \(t\) 个幂，在新加入的位处取联系 \(\tau_j-1-X_j(\varphi_j-1)H_j(\varphi_j)\)，构造一个 Hecke 元，它是联系参数 \(X_j\) 的多项式，模去联系之后零化一切 \(\det(1-ug)\)；在提升上它没有真正整除 \(\prod_jX_j\) 的项，而 \(\prod_jX_j\) 的系数的赋值有界（[[ribet-element]]）。代数核心是离散赋值环上的一阶 Ribet 引理：一个元素同时服务于一切组合 \(\sum\omega(g)(u_x(g)-1)\) 的行列式（[[ribet-lemma-dvr]]、[[amitsur-ribet-matrices]]）。方向与 Herbrand–Ribet 相反：不是由同余构造 Selmer 类，而是在扭过的 Selmer 群都短的前提下，用 Ribet 元界住同余，即界住投影到 theta 提升的分母（[[denominator-bound]]）。偶类的阶，也就是 Vandiver 猜想所在之处，不进入这个界。

## 出处

- Ribet 引理与 Herbrand 逆定理：Ribet 1976（Invent. Math.）；Herbrand 1932。教材叙述：Washington 1997（分圆域）。
- 推广：Mazur–Wiles 1984；Bellaïche–Chenevier 2004（Ann. Sci. ENS）；Skinner–Urban 2006，2014。
- 剩余可约的自守性提升：Skinner–Wiles 1999；Thorne 2015（J. Amer. Math. Soc.）。
- \(\mathrm{GSp}_4\) 的 Galois 表示：Taylor 1991；Laumon 2005；Weissauer 2005（Astérisque 302）。
- Ramanujan 同余：Swinnerton-Dyer 1973。
- Lean（提交 `72fead10`）：`New/Congruences/FirstOrder/RibetLemma.lean`（`New.Selmer.exists_isCommonRibetElement_addVal_le`：离散赋值环上的一阶 Ribet 引理）；`New/Congruences/FirstOrder/RibetElement.lean`（`New.Selmer.ribet_columns`：Ribet 元及其系数的界）；`New/Congruences/FirstOrder/DenominatorBound.lean`（`New.Selmer.denominatorLe_clearingBound`：分母的界）。
- Liu，*The Rhythm of Primes*，§38，第 369 页；§40.3–40.4，第 388–390 页。
