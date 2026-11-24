## 定义

设 \(K\) 是数域，\(G_K=\operatorname{Gal}(\bar K/K)\)，\(\ell\) 是素数。**\(\ell\) 进 Galois 表示**是连续同态 \(r\colon G_K\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\)。由紧性与 Baire 纲定理，\(r\) 的像落在某个有限扩张 \(L/\mathbb Q_\ell\) 上的 \(\mathrm{GL}_n(L)\) 中，并且保持一个 \(\mathcal O_L\) 格。对 \(K\) 的有限位 \(v\)，若 \(r\) 在惯性群 \(I_v\) 上平凡，称 \(r\) 在 \(v\) 处**不分歧**，此时 Frobenius 共轭类的特征多项式 \(\det\bigl(X-r(\operatorname{Frob}_v)\bigr)\) 有定义。最基本的例子是分圆特征 \(\chi_\ell\colon G_K\to\mathbb Z_\ell^\times\)，它在 \(v\nmid\ell\) 处不分歧，\(\chi_\ell(\operatorname{Frob}_v)=Nv\)；以及椭圆曲线的 Tate 模 \(V_\ell E=T_\ell E\otimes\mathbb Q_\ell\)。

### 剩余表示

设 \(r\) 的像在 \(\mathrm{GL}_n(L)\) 中，\(T\subset L^n\) 是 \(G_K\) 稳定的 \(\mathcal O_L\) 格，\(\mathbb F\) 是 \(\mathcal O_L\) 的剩余域。\(G_K\) 在 \(T/\varpi T\) 上的作用 \(\bar r_T\) 称为 \(r\) 的一个剩余表示。不同的格可能给出不同的 \(\bar r_T\)，但半单化 \(\bar r^{\mathrm{ss}}\) 与格无关：它的特征多项式是 \(r\) 的特征多项式模 \(\varpi\) 的约化，而由 Brauer–Nesbitt 定理，特征多项式决定半单表示。\(\bar r^{\mathrm{ss}}\) 可约时称 \(r\) **剩余可约**。

### 伪特征

设 \(A\) 是交换环，\(\Gamma\) 是群，\(d\ge1\)。函数 \(T\colon\Gamma\to A\) 称为 \(d\) 维**伪特征**（Taylor），如果 \(T(1)=d\)，\(T(gh)=T(hg)\)，并且对一切 \(g_1,\dots,g_{d+1}\in\Gamma\)，
\[
\sum_{\sigma\in S_{d+1}}\operatorname{sgn}(\sigma)\,T_\sigma(g_1,\dots,g_{d+1})=0,\qquad T_\sigma=\prod_{(i_1\cdots i_k)}T(g_{i_1}\cdots g_{i_k}),
\]
乘积取遍 \(\sigma\) 的轮换分解。一个 \(d\) 维表示的迹是 \(d\) 维伪特征：上式是 \(\wedge^{d+1}\) 消失的迹形式。

### 两条定理

定理。(a)（Chebotarev 与 Brauer–Nesbitt）设 \(r,r'\colon G_K\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) 是半单的 \(\ell\) 进表示，都在有限集 \(S\) 外不分歧。若对一个 Dirichlet 密度为 \(1\) 的位集合中的 \(v\)，\(r(\operatorname{Frob}_v)\) 与 \(r'(\operatorname{Frob}_v)\) 的特征多项式相同，则 \(r\cong r'\)。(b)（Taylor，Rouquier）设 \(k\) 是特征 \(0\) 的代数闭域。\(\Gamma\) 上每个取值于 \(k\) 的 \(d\) 维伪特征都是唯一一个（在同构意义下）半单表示 \(\Gamma\to\mathrm{GL}_d(k)\) 的迹。若 \(\Gamma\) 是射有限群、\(T\) 连续且取值于 \(\bar{\mathbb Q}_\ell\)，则这个表示连续，并且可以定义在 \(\mathbb Q_\ell\) 的有限扩张上。

## 证明

(a) 的证明。由 Chebotarev 密度定理，密度为 \(1\) 的集合中的 \(v\) 的 Frobenius 元在 \(G_{K,S}\) 中稠密。两个特征多项式的系数是 \(G_{K,S}\) 上的连续函数，在稠密集上相等，所以处处相等；特别地 \(\operatorname{tr}r=\operatorname{tr}r'\)。在特征 \(0\) 中，迹决定半单表示，因为互不同构的不可约表示的特征标线性无关（Burnside 稠密性定理），所以 \(r\cong r'\)。(b) 的证明较长，见出处；连续性的部分用到伪特征的取值在 \(\mathbb Q_\ell\) 的有限扩张中，这又来自 \(\Gamma\) 的拓扑有限生成性或 Baire 纲定理。∎

伪特征的定义只含多项式恒等式，所以伪特征在逐点极限下封闭：若 \(T_m\to T\) 逐点（\(\ell\) 进地）收敛，且每个 \(T_m\) 是 \(d\) 维伪特征，则 \(T\) 也是。这正是用同余构造 Galois 表示的出发点：自守形式的 Galois 表示的迹若 \(\ell\) 进收敛，极限是伪特征，再由 (b) 实现为半单表示。

## 例子

分圆特征模 \(\ell\)。\(\bar\chi_\ell\) 是 \(G_{\mathbb Q}\) 在 \(\mu_\ell\) 上的作用，\(\bar\chi_\ell(\operatorname{Frob}_p)=p\bmod\ell\)。

剩余可约的例子。判别式形式 \(\Delta=\sum\tau(n)q^n\) 有二维 \(\ell\) 进表示 \(\rho_\Delta\)，\(\operatorname{tr}\rho_\Delta(\operatorname{Frob}_p)=\tau(p)\)（[[galois-reps-automorphic]]）。Ramanujan 同余 \(\tau(n)\equiv\sigma_{11}(n)\pmod{691}\) 说明 \(\rho_\Delta\) 模 \(691\) 的剩余表示的特征多项式是 \((X-1)(X-p^{11})\)，所以 \(\bar\rho_\Delta^{\mathrm{ss}}\cong1\oplus\bar\chi_{691}^{11}\)。以 \(p=2\) 核对：\(\tau(2)=-24\)，\(\sigma_{11}(2)=1+2^{11}=2049\)，差 \(-2073=-3\cdot691\)。\(\rho_\Delta\) 本身不可约，但它的剩余表示可约；选格使约化成为非分裂扩张，就是 Ribet 方法的起点（[[residually-reducible-automorphy]]）。

## 在本问题中的作用

这一页的三件事在路线的 Galois 侧各用一次。Chebotarev 与 Brauer–Nesbitt 是减法原理的工具：两个奇秩扩张的 Galois 表示在密度为 \(1\) 的位上有相同的 Frobenius 特征多项式（差一组已知特征），由此剥出所求的表示（[[lg-construction-architecture]]）。伪特征是极限陈述 (Lim) 的工具：缺项权初始形式的表示的迹 \(\ell\) 进收敛，极限由半单表示实现（[[limit-statement-lim]]）。剩余可约表示是 \(\text{Ш}\) 加部的出发点：Tate 扭的 Selmer 类给出剩余为 \(1\oplus\Psi\oplus\Psi^{-1}\) 型的三维表示（[[residually-reducible-automorphy]]、[[load-bearing-d-sha-plus]]）。弱局部–整体陈述 (LG) 断言存在的 \(r\) 是这一页意义下的连续半单表示（[[weak-local-global-lg]]）。

## 出处

- Chebotarev 密度定理与 Brauer–Nesbitt：Serre 1968（\(\ell\) 进表示的讲义）。
- 伪特征：Taylor 1991（Duke Math. J.）；Rouquier 1996；Chenevier 2014（行列式的推广）。
- Ramanujan 同余与 \(\Delta\) 的剩余表示：Swinnerton-Dyer 1973。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TraceLimits/LimFinOddOf.lean`（`limFinOdd_of`：由迹的极限得到表示）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/CoreAtQIffRowQ.lean`（`SubtractQ`、`subtractQ_of`：减法原理）；`src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/TwoUpOKOfSteps.lean`（`twoUpOK_of_k`）。
