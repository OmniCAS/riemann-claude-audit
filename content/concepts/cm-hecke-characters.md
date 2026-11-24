## 陈述

设 \(F\) 是数域，\(\mathfrak f\) 是 \(\mathcal O_F\) 的非零理想，\(I(\mathfrak f)\) 是与 \(\mathfrak f\) 互素的分式理想群。同态 \(\psi\colon I(\mathfrak f)\to\mathbb C^\times\) 称为**代数 Hecke 特征**（algebraic Hecke character），如果有整数 \(n_\tau\)（\(\tau\) 取遍 \(F\to\mathbb C\) 的嵌入），使得对一切 \(\alpha\equiv1\pmod^\times\mathfrak f\)（在实位处为正），
\[
\psi\bigl((\alpha)\bigr)=\prod_\tau\tau(\alpha)^{n_\tau}.
\]
\((n_\tau)\) 称为它的**无穷型**（infinity type）。它是 [[hecke-characters]] 中的理想元类特征在理想上的写法，它的值生成一个数域。对每个素数 \(\ell\)，它对应 \(G_F\) 的一个连续 \(\ell\) 进特征，在 \(\mathfrak f\ell\) 之外的素理想处，Frobenius 映到 \(\psi(\mathfrak p)\)（[[lit-hecke-l-adic-characters]]、[[absolute-galois-group]]）。虚二次域 \(K\) 上无穷型为“恒等嵌入的一次”的特征满足 \(\psi((\alpha))=\alpha\)（\(\alpha\equiv1\bmod^\times\mathfrak f\)）。

定理（CM 曲线的 Hecke 特征）。设 \(\mathcal C\) 定义在数域 \(L\supset K\) 上，以 \(\mathcal O_K\) 为复乘环，自同态都在 \(L\) 上定义（[[complex-multiplication]]）。存在 \(L\) 的代数 Hecke 特征 \(\psi=\psi_{\mathcal C/L}\)，取值于 \(K\)，导子只含 \(\mathcal C\) 的坏约化素理想，在主理想上 \(\psi((\alpha))=N_{L/K}(\alpha)\)（\(\alpha\equiv1\bmod^\times\mathfrak f\)），并且

(a) 在 \(\mathcal C\) 的每个好约化素理想 \(\mathfrak P\) 处，\(\psi(\mathfrak P)\in\mathcal O_K\) 约化成 \(\tilde{\mathcal C}\) 的 \(N\mathfrak P\) 次 Frobenius 自同态；

(b) \(L(\mathcal C/L,s)=L(\psi,s)L(\bar\psi,s)\)；\(\ell\) 进 Tate 模作为 \(G_L\) 的表示是 \(\psi\) 对应的 \(\ell\) 进特征，取值于 \((K\otimes\mathbb Q_\ell)^\times\)。

若 \(\mathcal C\) 定义在 \(\mathbb Q\) 上（这时 \(h_K=1\)），则 \(L(\mathcal C/\mathbb Q,s)=L(\psi,s)\)，\(\psi\) 是 \(K\) 的特征；\(V_\ell \mathcal C\) 是从 \(G_K\) 诱导到 \(G_{\mathbb Q}\) 的表示；在 \(K\) 中惰性的 \(p\) 处 \(a_p=0\)，在 \(p=\mathfrak p\bar{\mathfrak p}\) 分裂处 \(a_p=\psi(\mathfrak p)+\psi(\bar{\mathfrak p})\)。

## 证明

(a) 在好约化的 \(\mathfrak P\) 处，Frobenius 自同态 \(\pi_{\mathfrak P}\) 与 \(\mathcal O_K\) 的约化交换；\(\operatorname{End}^0(\tilde{\mathcal C})\) 中 \(K\) 的中心化子就是 \(K\)（常的情形 \(\operatorname{End}^0\) 本身是 \(K\)，超奇异的情形是包含 \(K\) 的四元数代数），所以 \(\pi_{\mathfrak P}\in\mathcal O_K\)，次数 \(N\mathfrak P\)。\(\mathfrak P\mapsto\pi_{\mathfrak P}\) 是 Hecke 特征、并且在主理想上是 \(N_{L/K}\)，由[[main-theorem-cm]]得到。(b) \(\#\tilde{\mathcal C}(\mathbb F_{N\mathfrak P})=N\mathfrak P+1-(\pi_{\mathfrak P}+\bar\pi_{\mathfrak P})\)，所以 \(\mathfrak P\) 处的 Euler 因子是 \((1-\pi_{\mathfrak P}N\mathfrak P^{-s})(1-\bar\pi_{\mathfrak P}N\mathfrak P^{-s})\)。完整证明见出处。

## 例子

\(\mathcal C\colon y^2=x^3-x\) 定义在 \(\mathbb Q\) 上，\(K=\mathbb Q(i)\)，导子 \(32\)，\(\psi\) 的导子是 \(\mathfrak f=(2+2i)\)（\(32=N\mathfrak f\cdot|d_K|=8\cdot4\)）。每个与 \(2\) 互素的理想有唯一的生成元 \(\pi=a+bi\equiv1\pmod{2+2i}\)，即 \((a,b)\equiv(1,0)\) 或 \((3,2)\pmod4\)，称为**准素的**，并且 \(\psi((\pi))=\pi\)。分裂素数：\(5=(-1+2i)(-1-2i)\)，\(a_5=-2\)；\(13\) 取 \(3+2i\)，\(a_{13}=6\)；\(17\) 取 \(1+4i\)，\(a_{17}=2\)；\(29\) 取 \(-5+2i\)，\(a_{29}=-10\)。这与逐点计数的结果一致（[[complex-multiplication]]），对 \(400\) 以内的全部 \(p\equiv1\pmod4\) 也逐一核对过。惰性素数 \(p\equiv3\pmod4\)：\(-p\) 是 \((p)\) 的准素生成元，\(\psi((p))=-p\)，所以 \(\tilde{\mathcal C}\) 在 \(\mathbb F_{p^2}\) 上的 Frobenius 是 \(-p\)，Euler 因子是 \(1+p\cdot p^{-2s}\)，\(a_p=0\)。Frobenius 是 \(p\) 乘以单位，这就是高为 \(2\) 的形式群（[[formal-groups-height]]）。

## 在本问题中的作用

CM 曲线的 \(L\) 函数与 Galois 表示都来自 Hecke 特征，这是虚二次域上 Iwasawa 理论与 Selmer 群结果的出发点（[[rubin-imaginary-quadratic]]）；CM 阿贝尔簇的一般情形见 [[cm-abelian-varieties]]。在惰性素数处的增益中，上面的例子说明惰性素数处 Frobenius 等于 \(p\) 乘以单位，这是形式群高为 \(2\) 的算术形式。路线的 theta 核在构造中还带一个特征因子 \(\chi\)：它定义在宿主 CM 域 \(E\) 的范数为 \(1\) 的理想上，在乘法上相容，并且对 \(z\bar z=1\) 的 \(z\) 满足 \(\chi((z))=\prod_{\tau\in\Phi}\tau(z)^{-1}\)，也就是无穷型由 CM 型 \(\Phi\) 给出的代数特征（[[cm-fields]]）；核的整性定理对每个这样的 \(\chi\) 成立（[[theta-kernel-integrality-inert]]）。

## 出处

- Deuring 1953–1956（CM 曲线的 \(L\) 函数）；Shimura 1971；Silverman 1994（Hecke 特征、Frobenius 与 Tate 模）；Ireland–Rosen 1990（\(y^2=x^3-x\) 的点数与准素元）；Neukirch 1999（Hecke 特征与 \(\ell\) 进特征）。
- alpoge-lean-archive：`Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/IsDiscriminantTwelfthRootOfIdealLattice.lean`（`IdE`、`N1`、`IsChi`：核中的特征因子）；`Formalism/LocalToGlobal/InertKernelTheory/StatementInt.lean`（`IntInert` 对每个这样的特征成立）。
- 数值：\(a_p\) 由逐点计数与准素元 \(\pi\) 的迹两种方式计算，\(p<400\)。
