## 陈述

CM 域上正则代数的尖表示有 Galois 表示（[[galois-reps-automorphic]]）。设 \(E\) 为 CM 域，\(E^+\) 为其全实子域，\(\pi\) 为 \(\mathrm{GL}_a(\mathbb A_E)\) 的尖自守表示，\(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\)。

**定理 1**（Clozel）。若 \(\pi\) 是代数的（无穷小特征在 \(\mathbb Z+\tfrac{a-1}2\) 中），则它是纯的：存在整数 \(w_0\)，使对每个嵌入 \(\tau\)，\(\pi\) 在 \(\bar\tau\) 处的无穷小特征是 \(w_0\) 减去 \(\tau\) 处的。若 \(\pi\) 还是正则的，则它是上同调的。对 \(a=1\)，这就是经典的事实：CM 域上代数 Hecke 特征的无穷型满足 \(n_\tau+n_{\bar\tau}=w_0\)，与 \(\tau\) 无关。

**定理 2**（极化表示的 Galois 表示）。设 \(\pi\) 正则代数，并关于 \(E^+\) 的一个 Hecke 特征 \(\chi\) 极化。则存在连续半单的 \(r_{\pi,\iota}\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\)，使在 \(\pi\) 不分歧、不在 \(\ell\) 之上的位 \(w\)，\(r_{\pi,\iota}\) 不分歧，\(\operatorname{Frob}_w\) 的特征多项式由 \(\pi_w\) 的 Satake 参数给出（规范化到 \(\pi_w\otimes|\det|^{(1-a)/2}\)）；\(r_{\pi,\iota}\) 在 \(\ell\) 之上是 de Rham 的，Hodge–Tate 权由 \(\pi_\infty\) 的无穷小特征决定，并且与 \(\chi\) 一起满足相应的极化。

**定理 3**（局部–整体相容）。在定理 2 的情形，在每个有限位 \(w\)（包括 \(\ell\) 之上的位），\(r_{\pi,\iota}|_{G_{E_w}}\) 的 Weil–Deligne 表示的 Frobenius 半单化同构于 \(\operatorname{rec}(\pi_w\otimes|\det|^{(1-a)/2})\)，\(\operatorname{rec}\) 是局部 Langlands 对应（[[local-langlands-gln]]）。

### 主线所用的形式

主线不对 \(\mathrm{GL}_a\) 的尖表示用这些定理，而对定酉群上的特征形式证明一个弱形式（[[galois-reps-definite-unitary]]）。设 \(f\) 是 CM 域 \(E\)（含 \(5040\) 次本原单位根）上秩 \(n\) 的定酉群的特征形式，Hecke 多项式为 \(P_w\)。称迹形式非退化的连续表示 \(r\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) **附于** \(f\)，如果对每个 \(\varepsilon>0\)，对大多数 Frobenius 元 \(s\)，\(\det(X-r(s))\) 的系数与 \(\iota(P_w)\) 的相差小于 \(\varepsilon\)。(a) 附着的表示存在，它的迹由 \(P\) 决定；在 \(f\) 的级最大的位处，附着的表示不分歧，或在 \(\ell\) 之上是晶体的，Hodge–Tate 跳跃由权给出；在分裂位处 Hecke 多项式零化几何 Frobenius，但不必是它的特征多项式。秩一时，附着的表示就是代数 Hecke 特征的 \(\ell\) 进实现（[[lit-hecke-l-adic-characters]]）。(b) 对分裂位处的 pro-\(p\) Iwahori 特征向量与带标签的形式，有相应的局部条件：一个多项式零化 Weil 元或惯性元。主线不构造 Weil–Deligne 表示，不用局部 Langlands 对应，也不经 \(\mathrm{GL}_n\) 的基变换；构造经过签名 \((1,n-1)\) 的 Kuga–Sato 整模型上的同余关系、原始比较定理、\(\ell\) 进极限与伪特征，先做奇秩，偶秩经两次 theta 提升到秩 \(2n+1\)（[[congruence-relation]]、[[trace-limit]]、[[shimura-in-lib]]）。定理 1 不用。

## 例子

取 \(E=\mathbb Q(i)\)，\(a=1\)，\(\pi=\psi\) 为椭圆曲线 \(y^2=x^3-x\) 的 Hecke 特征：对 \(\alpha\equiv1\pmod{(2+2i)}\)，\(\psi((\alpha))=\alpha\)。在两个复嵌入 \(\tau,\bar\tau\) 处它的无穷型是 \((1,0)\)，所以 \(n_\tau+n_{\bar\tau}=1\)，定理 1 的 \(w_0=1\)。它的 \(\ell\) 进实现 \(\psi_\ell\colon G_E\to\bar{\mathbb Q}_\ell^\times\)（[[lit-hecke-l-adic-characters]]）诱导到 \(G_{\mathbb Q}\) 上就是 Tate 模 \(V_\ell E\)：例如 \(p=5=(2+i)(2-i)\)，取 \(\pi_5=-1+2i\equiv1\pmod{(2+2i)}\)，\(\operatorname{tr}\operatorname{Frob}_5=\pi_5+\bar\pi_5=-2\)，而 \(\#E(\mathbb F_5)=5+1-(-2)=8\)，与直接数点一致（\(x=0,1,4\) 给出 \(y=0\)，\(x=2,3\) 各给出两个 \(y\)，加上无穷远点）。

## 在本问题中的作用

这个弱形式是定理 C 的 Galois 一侧的出发点：单次提升 \(W_j\to V_j\) 两边的特征形式附有 Galois 表示，它们的提升设定、主求和项、坏位处的局部条件与共轭自对偶性由此读出（[[lift-settings]]、[[main-summands]]、[[conjugate-self-dual]]）；一阶的 Ribet 方法与 Selmer 数据都作用在这些表示上（[[amitsur-ribet-matrices]]、[[selmer-data-tied]]）。

## 出处

- Clozel 1990（代数自守表示的纯性与上同调性）；Harris–Taylor 2001；Shin 2011；Chenevier–Harris 2013（Camb. J. Math. 1，定理 3.2.3）；Caraiani 2012、2014；Barnet-Lamb–Gee–Geraghty–Taylor 2014（局部–整体相容与权的改变）。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/Main/AttachedRepresentations.lean`（`New.GaloisRep.Attached`）；`Lib/GaloisRep/Main/OddRank.lean`（`New.GaloisRep.sphericalCompat_of_odd`）；`Lib/GaloisRep/Main/AllRanks.lean`（`New.GaloisRep.sphericalCompat_std`：一切秩）；`Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean`（`New.GaloisRep.Attached.local_global_of_eigencharacter`）；`Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean`（`New.GaloisRep.Attached.isLabelledAt`）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36，第 480 页；§37.2，第 363 页。
