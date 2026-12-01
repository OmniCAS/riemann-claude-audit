## 定义

**Bernoulli 数** \(B_n\) 由
\[
\frac{t}{e^t-1}=\sum_{n\ge0}B_n\frac{t^n}{n!}
\]
定义：\(B_0=1\)，\(B_1=-\tfrac12\)，\(B_2=\tfrac16\)，\(B_4=-\tfrac1{30}\)，……，\(n\ge3\) 为奇数时 \(B_n=0\)。**Bernoulli 多项式**是 \(B_n(X)=\sum_j\binom njB_jX^{n-j}\)。设 \(\chi\) 是导子为 \(f\) 的本原 Dirichlet 特征，**广义 Bernoulli 数** \(B_{n,\chi}\) 由
\[
\sum_{a=1}^f\chi(a)\frac{te^{at}}{e^{ft}-1}=\sum_{n\ge0}B_{n,\chi}\frac{t^n}{n!},\qquad\text{即}\quad B_{n,\chi}=f^{n-1}\sum_{a=1}^f\chi(a)B_n(a/f)
\]
定义。\(\chi=1\)（\(f=1\)）时 \(B_{n,1}=B_n\)，只有 \(B_{1,1}=+\tfrac12\) 不同。素数 \(p\) 称为**正则**的，如果 \(p\) 不整除 \(\mathbb Q(\zeta_p)\) 的类数；否则称为非正则的，\(p\mid B_k\)（\(2\le k\le p-3\) 为偶数）的 \((p,k)\) 称为**非正则对**。

## 陈述

设 \(n\ge1\)。

(1)（特殊值）\(\zeta(1-n)=-B_n/n\)（\(n\ge2\)），\(L(1-n,\chi)=-B_{n,\chi}/n\)（\(\chi\ne1\)）。\(B_{n,\chi}\ne0\) 当且仅当 \(\chi(-1)=(-1)^n\)（\(\chi=1\)、\(n=1\) 除外）。

(2)（von Staudt–Clausen）对偶数 \(n\ge2\)，\(B_n+\sum_{(p-1)\mid n}\frac1p\in\mathbb Z\)。

(3)（Kummer 同余）设 \(p\) 为素数，\(m,n\ge2\) 为偶数，\(m\equiv n\not\equiv0\pmod{p-1}\)，则 \(B_m/m\equiv B_n/n\pmod p\)。更一般地，若 \(m\equiv n\pmod{(p-1)p^a}\)（仍设 \(n\not\equiv0\pmod{p-1}\)），则 \((1-p^{m-1})B_m/m\equiv(1-p^{n-1})B_n/n\pmod{p^{a+1}}\)。

(4)（Kubota–Leopoldt）设 \(p\) 为奇素数，\(\chi\) 为偶的 Dirichlet 特征，\(\omega\) 为模 \(p\) 的 Teichmüller 特征。存在 \(\mathbb Z_p\) 上的 \(p\) 进亚纯函数 \(L_p(s,\chi)\)（\(\chi\ne1\) 时解析，\(\chi=1\) 时在 \(s=1\) 有单极点），使对一切 \(n\ge1\)
\[
L_p(1-n,\chi)=-\bigl(1-\chi\omega^{-n}(p)p^{n-1}\bigr)\frac{B_{n,\chi\omega^{-n}}}n .
\]
(3) 是 (4) 的推论。

(5)（整性与大小）若 \(f\mid N\)，则 \(N\prod_{p\le n+1}p\cdot B_{n,\chi}\) 是代数整数；对 \(n\ge2\) 与 \(0\le x\le1\)，\(|B_n(x)|\le4\,n!/(2\pi)^n\)，从而
\[
\Bigl|N\prod_{p\le n+1}p\cdot B_{n,\chi}\Bigr|\le16N^{n+1}n!\qquad(n\ge2).
\]

(6)（Kummer 判据）奇素数 \(p\) 正则当且仅当 \(p\) 不整除 \(B_2,B_4,\dots,B_{p-3}\) 的分子。

## 证明

(5)。由 \(B_n(X)=\sum_j\binom njB_jX^{n-j}\)，\(f^{n-1}B_n(a/f)=\sum_j\binom njB_ja^{n-j}f^{j-1}\)；分母只来自 \(j=0\) 一项的 \(f^{-1}\) 与 \(B_j\) 的分母，后者由 (2) 是无平方因子的、素因子 \(p\) 满足 \((p-1)\mid j\)，所以 \(p\le n+1\)。故 \(f\prod_{p\le n+1}p\cdot B_{n,\chi}\) 是整的，\(N\) 是 \(f\) 的倍数时亦然。大小：对 \(n\ge2\) 有 Fourier 展开 \(B_n(x)=-\frac{n!}{(2\pi i)^n}\sum_{k\ne0}\frac{e^{2\pi ikx}}{k^n}\)（\(0\le x\le1\)），所以 \(|B_n(x)|\le2\zeta(n)\,n!/(2\pi)^n\le\frac{\pi^2}3\,n!/(2\pi)^n\)。于是 \(|B_{n,\chi}|\le f^n\frac{\pi^2}3n!/(2\pi)^n\)。再用 \(\prod_{p\le n+1}p<4^{n+1}\)，得 \(|N\prod p\cdot B_{n,\chi}|\le N^{n+1}n!\cdot4\cdot\frac{\pi^2}3(2/\pi)^n\le16N^{n+1}n!\)。

(1) 由 Hurwitz zeta 函数在负整数处的值 \(\zeta(1-n,a)=-B_n(a)/n\) 与 \(L(s,\chi)=f^{-s}\sum_a\chi(a)\zeta(s,a/f)\) 得到（[[functional-equation-zeta]]）；奇偶性由 \(B_n(1-x)=(-1)^nB_n(x)\)。(2)、(3)、(4)、(6) 的证明见出处。

## 例子

\(B_{12}=-\tfrac{691}{2730}\)，\(2730=2\cdot3\cdot5\cdot7\cdot13\)，正是满足 \((p-1)\mid12\) 的素数之积；\(B_{12}+\tfrac12+\tfrac13+\tfrac15+\tfrac17+\tfrac1{13}=1\)。Kummer 同余：\(B_2/2=\tfrac1{12}\) 与 \(B_6/6=\tfrac1{252}\) 模 \(5\) 都是 \(3\)。对模 \(4\) 的特征 \(\chi_4\)：\(B_{1,\chi_4}=-\tfrac12\)，\(B_{3,\chi_4}=\tfrac32\)，\(B_{5,\chi_4}=-\tfrac{25}2\)，所以 \(5\) 整除 \(B_{5,\chi_4}/5=-\tfrac52\)。

\(1000\) 以下的 \(167\) 个奇素数中有 \(64\) 个非正则，非正则对共 \(81\) 个，最大的非正则指数是 \(3\)（\(\ell=491,617,647\)）。在一个固定的非正则对上，\(B_k/k\) 的 \(p\) 进赋值沿 \(k\) 的剩余类变化的方式反映了 (4)：对 \(p=37\)、\(k\equiv32\pmod{36}\)，在 \(k\le2660\) 的 \(74\) 个值中 \(v_{37}(B_k/k)\) 都是 \(1\)，只有 \(k\equiv284\pmod{1332}\) 时是 \(2\)；\(p=59\)、\(k\equiv44\pmod{58}\) 时，例外的类是 \(k\equiv914\pmod{3422}\)。这与 \(L_p(s,\omega^{k_0})\) 有一个单零点相符：赋值是 \(1+v_p(k-k_*)\) 的形状，\(k_*\in\mathbb Z_p\) 由零点决定。

## 在本问题中的作用

主线在奇类的界中用到广义 Bernoulli 数（[[odd-class-bound]]）。设 \(k=e+1\ge2\)，对模 \(N\) 的 Dirichlet 特征 \(\psi\) 按模 \(N\) 计算 \(B_{k,\psi}=N^{k-1}\sum_{a=1}^N\psi(a)B_k(a/N)\)。数 \((k+1)!\,N^kB_k(a/N)\) 都是整数；对每个 \(\psi\)，整数倍 \(2(k+1)!\,N\,B_{k,\psi}\)（在 \(B_{k,\psi}\) 因奇偶性为零时换成 \(\pm2\)）是同一个整矩阵的特征值。由 (1)，\(\psi(-1)=(-1)^k\) 时这些数不为零，所以矩阵的行列式不为零；它的大小由 (5) 的 Fourier 估计的粗形式 \(|B_k(x)|<17\,k!\)（\(0\le x\le1\)）控制。由此得到一个整数 \(0<X\le2^{(N+e+3)^6}\)。Voronoi 同余把 \((c^{k}-1)B_{k,\psi}\)（\(c\equiv1\pmod N\)）与以 \(\lfloor ca/(Nm)\rfloor\) 加权的幂和 \(\sum_a\psi(a)a^{k-1}\) 模 \(m\) 联系起来，于是 \((c^{k}-1)X\) 落在所有扭过的 Stickelberger 理想中，\(4X^2\) 零化 Tate 扭 \(e\) 的类的每个奇特征分量（于是 \(4\varphi(N)\cdot4X^2\) 零化奇类）。这是 Stickelberger 定理的类比，在主线中代替 Mazur–Wiles 的主猜想（[[cyclotomic-class-groups-plus-minus]]、[[cyclotomic-in-lib]]），并进入定理 C 一侧的三角中的 Taylor–Wiles 位与 Ribet 元（[[triangle-primes]]、[[ribet-element]]）。主线只用 (1)、(5) 的这一形式与 Voronoi 同余，不用 (3)、(4) 与 (6)。

## 出处

- Washington 1997（Bernoulli 数、广义 Bernoulli 数、von Staudt–Clausen、Kummer 同余、Kubota–Leopoldt \(p\) 进 \(L\) 函数、Kummer 判据）；Kubota–Leopoldt 1964；Iwasawa 1969；Ireland–Rosen 1990（Voronoi 同余）。
- Lean（提交 `72fead10`）：`Lib/Cyclotomic/Voronoi.lean`（`New.OddPart.LFunction_neg_nat_eq_zero_iff`：\(e\ne0\) 时 \(L(-e,\chi)=0\) 当且仅当 \(\chi(-1)=(-1)^e\)；`New.OddPart.abs_bernoulliFun_lt`：\(|B_{e+1}(x)|<17\,(e+1)!\)；`New.OddPart.voronoi_congruence_bernoulli`：Voronoi 同余；`New.OddPart.sum_mul_bernoulli_ne_zero`；`New.OddPart.exists_isStickelbergerBound`：整数 \(0<X\le2^{(N+e+3)^6}\)）；`Lib/Cyclotomic/OddSha.lean`（`New.exists_length_shaOdd_le`：奇类长度的显式界）。
- Liu，*The Rhythm of Primes*，附录 B.25，定理 B.41，第 484 页。
- 非正则素数的表：Washington 1997；\(37\) 与 \(59\) 处的赋值：用 Voronoi 同余模 \(\ell^3\)（Ireland–Rosen 1990）计算，并与精确的 Bernoulli 数核对。
