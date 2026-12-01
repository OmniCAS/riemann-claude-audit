## 定义

设 \(F\) 是 \(p\) 进域，即 \(\mathbb Q_p\) 的有限扩张，整数环为 \(\mathcal O_F\)，一致化元为 \(\varpi\)，剩余域 \(k\) 有 \(q\) 个元素；\(G_F=\operatorname{Gal}(\bar F/F)\)。限制到剩余域给出满同态 \(G_F\to\operatorname{Gal}(\bar k/k)\cong\hat{\mathbb Z}\)，它的核是**惯性群** \(I_F\)。惯性群含有正规的 pro-\(p\) 子群 \(P_F\)，称为**野惯性群**；商 \(I_F/P_F\) 是驯惯性群。对与 \(p\) 互素的 \(m\)，\(\sigma\mapsto\sigma(\varpi^{1/m})/\varpi^{1/m}\) 给出 \(I_F\to\mu_m(\bar k)\)，取极限得到同构
\[
t\colon I_F/P_F\xrightarrow{\ \sim\ }\varprojlim_{p\nmid m}\mu_m(\bar k)\cong\prod_{\ell\ne p}\mathbb Z_\ell(1).
\]
若 \(\phi\in G_F\) 提升算术 Frobenius \(x\mapsto x^q\)，则 \(t(\phi\sigma\phi^{-1})=t(\sigma)^q\)。表示在 \(P_F\) 上平凡时称为**驯的**，在 \(I_F\) 上平凡时称为**不分歧的**。

**Weil 群** \(W_F\) 是 \(G_F\) 中在 \(\bar k\) 上作用为 Frobenius 整数次幂的元素组成的子群，拓扑取为使 \(I_F\)（带射有限拓扑）成为开子群的那一个。记几何 Frobenius 为 \(\Phi=\phi^{-1}\)，\(v\colon W_F\to\mathbb Z\) 满足 \(v(\Phi)=1\)，令 \(|w|=q^{-v(w)}\)。局部类域论给出同构 \(\operatorname{Art}_F\colon F^\times\cong W_F^{\mathrm{ab}}\)；取把一致化元映到几何 Frobenius 的归一化，则 \(|\operatorname{Art}_F(x)|=|x|_F\)。

定义。**Weil–Deligne 表示**（简称 WD 表示）是三元组 \((V,r,N)\)：\(V\) 是 \(\mathbb C\) 或 \(\bar{\mathbb Q}_\ell\) 上的有限维空间，\(r\colon W_F\to\mathrm{GL}(V)\) 在 \(I_F\) 的某个开子群上平凡，\(N\in\operatorname{End}(V)\) 满足
\[
r(w)\,N\,r(w)^{-1}=|w|\,N\qquad(w\in W_F).
\]
\(N\) 把 \(r(\Phi)\) 的 \(\lambda\) 特征空间映进 \(q^{-1}\lambda\) 特征空间，所以是幂零的，称为**单值算子**。\(r(\Phi)\) 可对角化时称表示是 **Frobenius 半单**的；把 \(r(\Phi)\) 换成它的 Jordan 分解中的半单部分、\(N\) 不变，得到 **Frobenius 半单化** \((V,r,N)^{F\text{-ss}}\)。**特殊表示** \(\mathrm{Sp}(n)\) 取 \(V=\mathbb C^n\)，\(r(w)e_i=|w|^ie_i\)，\(Ne_i=e_{i+1}\)（\(0\le i<n\)，约定 \(e_n=0\)）。每个不可分解的 Frobenius 半单 WD 表示同构于 \(\rho\otimes\mathrm{Sp}(n)\)，其中 \(\rho\) 是 \(W_F\) 的不可约表示。不可约的 WD 表示总有 \(N=0\)，因为 \(\ker N\) 是非零的子表示。

定理（Grothendieck 的 \(\ell\) 进单值定理）。设 \(\ell\ne p\)，\(\rho\colon G_F\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) 连续，\(t_\ell\colon I_F\to\mathbb Z_\ell\) 是 \(t\) 的 \(\ell\) 分量（取定 \(\mathbb Z_\ell(1)\) 的生成元）。则有 \(I_F\) 的开子群 \(I'\) 与唯一的幂零矩阵 \(N\)，使对一切 \(\sigma\in I'\)，\(\rho(\sigma)=\exp\bigl(t_\ell(\sigma)N\bigr)\)。令
\[
r(\Phi^m\sigma)=\rho(\Phi^m\sigma)\exp\bigl(-t_\ell(\sigma)N\bigr)\qquad(m\in\mathbb Z,\ \sigma\in I_F),
\]
则 \((\bar{\mathbb Q}_\ell^{\,n},r,N)\) 是 WD 表示，记作 \(\mathrm{WD}(\rho)\)；它的同构类与 \(\Phi\)、\(t_\ell\) 的选取无关。

## 证明

\(\rho(G_F)\) 是紧的，由 Baire 纲定理它落在某个有限扩张 \(L/\mathbb Q_\ell\) 上的 \(\mathrm{GL}_n(\mathcal O_L)\) 中。取开子群 \(H=1+\ell^2M_n(\mathcal O_L)\)，它是 pro-\(\ell\) 群，\(\log\) 与 \(\exp\) 在其上互逆。令 \(I'=\rho^{-1}(H)\cap I_F\)，这是开子群。pro-\(p\) 群 \(P_F\cap I'\) 在 pro-\(\ell\) 群 \(H\) 中的像只能平凡，所以 \(\rho|_{I'}\) 经过 \(I'\) 的最大 pro-\(\ell\) 交换商，即经过 \(t_\ell(I')=\ell^a\mathbb Z_\ell\)。取 \(\sigma_0\in I'\) 使 \(t_\ell(\sigma_0)=\ell^a\)，令 \(N=\ell^{-a}\log\rho(\sigma_0)\)。\(\sigma\mapsto\rho(\sigma)\) 与 \(\sigma\mapsto\exp(t_\ell(\sigma)N)\) 都是 \(\ell^a\mathbb Z_\ell\) 上的连续同态，在生成元上相等，所以处处相等。由 \(t_\ell(\phi\sigma\phi^{-1})=q\,t_\ell(\sigma)\) 得 \(\rho(\phi)N\rho(\phi)^{-1}=qN\)，于是 \(N\) 的特征值在乘以 \(q\) 下封闭，只能全为 \(0\)。最后，\(r\) 在 \(I'\) 上平凡，且 \(r(w)Nr(w)^{-1}=|w|N\) 由同一关系直接验证。换一个 \(\Phi\) 或 \(t_\ell\)，得到的 WD 表示相差一个共轭。∎

## 例子

分圆特征。\(\ell\ne p\) 时 \(\ell\) 进分圆特征 \(\chi_\ell\) 不分歧，几何 Frobenius 在 \(\mu_{\ell^\infty}\) 上作用为 \(\zeta\mapsto\zeta^{q^{-1}}\)，所以 \(\mathrm{WD}(\chi_\ell)\) 是特征 \(w\mapsto|w|\)，\(N=0\)。

Tate 曲线。设 \(E/F\) 有分裂乘法约化。Tate 一致化给出正合列 \(0\to\mathbb Q_\ell(1)\to V_\ell E\to\mathbb Q_\ell\to0\)，惯性群在适当的基下作用为 \(\begin{pmatrix}1&t_\ell(\sigma)\\0&1\end{pmatrix}\)。于是 \(N\ne0\)，把商 \(\mathbb Q_\ell\) 的基 \(e_0\)（\(r(\Phi)\) 的特征值 \(1\)）映到子空间 \(\mathbb Q_\ell(1)\) 的基 \(e_1\)（特征值 \(|\Phi|=q^{-1}\)），即 \(\mathrm{WD}(V_\ell E)\cong\mathrm{Sp}(2)\)。对偶的 \(H^1(E_{\bar F},\mathbb Q_\ell)\) 是 \(\mathrm{Sp}(2)\otimes|\cdot|^{-1}\)，它的 \(\ker N\) 由 \(e_0^*\) 张成，\(\Phi\) 在其上作用为 \(1\)，局部因子 \(\det(1-\Phi q^{-s}\mid\ker N)^{-1}=(1-q^{-s})^{-1}\) 正是分裂乘法约化处的 \(L\) 因子。这里 \(N\) 记录了约化的退化，Frobenius 特征值本身看不出这一点。

驯表示。若 \(r\) 是驯的，\(\sigma\) 是驯惯性的拓扑生成元，则 \(r(\sigma)\) 与 \(r(\sigma)^q\) 共轭，所以 \(r(\sigma)\) 的特征值多重集在 \(z\mapsto z^q\) 下不变。一个 \(n\) 维驯不可约表示上，这些特征值恰是一条长为 \(n\) 的轨道 \(z,z^q,\dots,z^{q^{n-1}}\)，其中 \(z^{q^n-1}=1\)。

## 在本问题中的作用

主线不构造 Weil–Deligne 表示，也不用单值定理。它的局部条件写成“一个多项式零化某个元素”：在分裂位处，Hecke 多项式零化几何 Frobenius；对 pro-\(p\) Iwahori 特征向量，多项式 \(\prod_i(X-\iota\xi_i(x))\) 零化分解群中在剩余域上作用为 \(q^k\) 次幂之逆的元素；对带标签的形式，由标签的驯特征作成的多项式零化惯性中的每个元素（[[galois-reps-definite-unitary]]、[[lift-settings]]）。在 \(\ell\) 上方，Weil–Deligne 表示的 Frobenius 换成周期环上的一个线性 Frobenius 算子（[[de-rham-crystalline-semistable]]）。这一页中主线真正用到的是驯惯性的部分：映射 \(t\)、关系 \(t(\phi\sigma\phi^{-1})=t(\sigma)^q\)，以及驯表示的惯性特征值构成 Frobenius 轨道。标签是剩余域上的多项式，它在选定位处给出的正是这样的驯惯性作用：惯性元把一致化元的 \(q^f-1\) 次根乘以一个单位根，惯性经由标签的根所对应的驯特征作用，这些根在 \(q\) 次幂下相互置换（[[conjugate-self-dual]]）。

## 出处

- Grothendieck 的单值定理：Serre–Tate 1968（附录）；Weil–Deligne 表示与 Frobenius 半单化：Deligne 1973；Tate 1979（Corvallis 文集）；归一化与 \(\mathrm{Sp}(n)\)：Taylor–Yoshida 2007。
- 局部类域论的归一化：Tate 1979。
- Lean（提交 `72fead10`）：`Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean`（`New.GaloisRep.Attached.local_global_of_eigencharacter`）；`Lib/GaloisRep/LocalGlobal/LabelCompatibility.lean`（`New.GaloisRep.IsTameExponent`、`New.GaloisRep.IsLabelledAt`、`New.GaloisRep.Attached.isLabelledAt`：驯惯性经由标签的根作用）；`Lib/PadicHodge/Crystalline/Basic.lean`（`New.Period.linearFrob`：代替 Weil–Deligne 表示的线性 Frobenius）。
- Liu，*The Rhythm of Primes*，附录 B.23，定理 B.36 (b)(c)，第 480 页；§37.1，第 361 页。
