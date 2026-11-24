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

\(\text{Ш}\) 的加部（Vandiver 部分）用 Ribet 方法的反方向：不是由同余构造 Selmer 类，而是用同余界定它们（[[plus-part-bound-p]]）。Tate 扭的 Selmer 类给出一个剩余可约的表示；在主要情形，它是虚二次域上三维的、与 \(1\oplus\Psi\oplus\Psi^{-1}\) 同余的表示，长度由 \(\operatorname{tr}\rho(\sigma)-\Psi(\sigma)-1-\Psi(\sigma)^{-1}\) 在形变环的自守点上的赋值控制（[[one-character-congruence-oc]]）。这里用到的自守性来自 \(R=\mathbb T\) 型陈述 (RT3) 所在定理的伴随陈述，(RT3) 本身进入计数 (CV)（[[r-equals-t-rt3]]）；另两种情形要求 \(\mathrm{GSp}_4\) 值形变环的不可约点都是自守的（[[gsp4-automorphy-sp4]]）。最接近的已发表结果是 Thorne 关于剩余可约自守性提升的定理，它是否覆盖所用的情形尚待核对；这是承重点 (D) 的核心（[[load-bearing-d-sha-plus]]、[[load-bearing-d-sha-plus]]）。

## 出处

- Ribet 引理与 Herbrand 逆定理：Ribet 1976（Invent. Math.）；Herbrand 1932。教材叙述：Washington 1997（分圆域）。
- 推广：Mazur–Wiles 1984；Bellaïche–Chenevier 2004（Ann. Sci. ENS）；Skinner–Urban 2006，2014。
- 剩余可约的自守性提升：Skinner–Wiles 1999；Thorne 2015（J. Amer. Math. Soc.）。
- \(\mathrm{GSp}_4\) 的 Galois 表示：Taylor 1991；Laumon 2005；Weissauer 2005（Astérisque 302）。
- Ramanujan 同余：Swinnerton-Dyer 1973。
- paper-jaswal-zenodo §5（Bellaïche–Chenevier 用 \(\mathrm U(3)\) 上的同余构造 Selmer 类，路线用它们界定 Selmer 类）。
