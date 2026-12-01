## 内容

设 \(\mathcal H\) 是 \(D\) 维复内积空间。线性映射 \(A\colon V\to \mathcal H\) 的 **Hilbert–Schmidt 范数**是 \(\|A\|_{\mathrm{HS}}=\operatorname{tr}(A^*A)^{1/2}\)，即它在任意一组正交规范基下矩阵的 \(\ell^2\) 范数；它满足 \(|\operatorname{tr}(A^*B)|\le\|A\|_{\mathrm{HS}}\|B\|_{\mathrm{HS}}\)，特别地，对正交投影 \(\pi\) 有 \(|\operatorname{tr}(\pi E)|\le\sqrt{\operatorname{rk}\pi}\,\|E\|_{\mathrm{HS}}\)。

有限个线性映射 \(B_i\colon V_i\to \mathcal H\)（\(\dim V_i=d_i\)）连同权 \(\gamma_i>0\)，有**框架算子** \(Q=\sum_i\gamma_iB_iB_i^*\)，它是 \(\mathcal H\) 上的半正定算子；记 \(S=\sum_id_i\)。若 \(Q\) 是恒等的倍数，称这一族为**紧框架**。离等距构成的紧框架有多远，用两个数来量：
\[
\sum_i\bigl\|\gamma_iB_i^*B_i-1\bigr\|_{\mathrm{HS}}^2\le e\,S,\qquad \operatorname{tr}(Q^2)\le(1+\eta)\frac{(\operatorname{tr}Q)^2}D .
\]
前者说每个加权 Gram 块 \(\gamma_iB_i^*B_i\) 接近恒等；后者即**迹比**，说 \(Q\) 接近标量。

引理 1（迹比）。对 \(Q\ge0\)，\(Q\neq0\)，有 \(\operatorname{tr}(Q^2)\ge(\operatorname{tr}Q)^2/\operatorname{rk}Q\ge(\operatorname{tr}Q)^2/D\)，并且 \(\operatorname{tr}(Q^2)=(\operatorname{tr}Q)^2/D\) 当且仅当 \(Q\) 是非零标量。因此总有 \(\eta\ge0\)，\(\eta=0\) 恰对紧框架成立，并且 \(Q\) 的像的余维数至多 \(\frac\eta{1+\eta}D\)。

命题 2（秩引理）。设 \(e\le\frac14\)、\(\eta\ge0\) 如上，子空间 \(U_i\subset V_i\) 满足 \(\sum_i(d_i-\dim U_i)\le\alpha S\)。则
\[
\operatorname{codim}_H\sum_iB_iU_i\le\bigl(\eta+4\alpha+4\sqrt{\alpha e}\bigr)D\le\bigl(\eta+4\alpha+4\sqrt e\bigr)D .
\]

## 证明

引理 1。设 \(\lambda_1,\dots,\lambda_r>0\) 是 \(Q\) 的非零特征值，\(r=\operatorname{rk}Q\)。由 Cauchy–Schwarz，\((\sum\lambda_j)^2\le r\sum\lambda_j^2\)，而 \(r\le D\)。若 \(\operatorname{tr}(Q^2)=(\operatorname{tr}Q)^2/D\)，两个不等式都取等号：\(r=D\)，并且由 Cauchy–Schwarz 取等号的条件，所有特征值相等；反之非零标量使等号成立。最后一句是 \(r\ge(\operatorname{tr}Q)^2/\operatorname{tr}(Q^2)\ge D/(1+\eta)\)。

命题 2。记 \(A_i=\sqrt{\gamma_i}B_i\)，\(K_i=A_i^*A_i=1+E_i\)，\(c_i=d_i-\dim U_i\)；\(P\) 是到 \(X=\sum_iA_iU_i\) 的正交补上的正交投影，秩为 \(c\)；\(\pi_i\) 是 \(V_i\) 中到 \(U_i^\perp\) 的投影。

上界。\(PA_i\) 在 \(U_i\) 上为零，所以 \(PA_i=PA_i\pi_i\)，\(\|PA_i\|_{\mathrm{HS}}^2\le\|A_i\pi_i\|_{\mathrm{HS}}^2=\operatorname{tr}(\pi_iK_i)=c_i+\operatorname{tr}(\pi_iE_i)\le c_i+\sqrt{c_i}\,\|E_i\|_{\mathrm{HS}}\)。求和并用 Cauchy–Schwarz，
\[
\operatorname{tr}(PQ)=\sum_i\|PA_i\|_{\mathrm{HS}}^2\le\alpha S+\sqrt{\alpha S}\sqrt{eS}=(\alpha+\sqrt{\alpha e})S .
\]
下界。令 \(\lambda=\operatorname{tr}Q/D\)。则 \(\|Q-\lambda\|_{\mathrm{HS}}^2=\operatorname{tr}(Q^2)-(\operatorname{tr}Q)^2/D\le\eta\lambda^2D\)，所以 \(\operatorname{tr}(PQ)=\lambda c+\operatorname{tr}(P(Q-\lambda))\ge\lambda c-\sqrt c\,\lambda\sqrt{\eta D}\)。又 \(\operatorname{tr}Q=\sum_i(d_i+\operatorname{tr}E_i)\ge S-\sqrt S\sqrt{eS}\)，所以 \(\lambda\ge(1-\sqrt e)S/D\ge S/(2D)\)。

记 \(t=c/D\)，两个界给出 \(t-\sqrt{\eta t}\le\beta\)，\(\beta=2(\alpha+\sqrt{\alpha e})\)。解关于 \(\sqrt t\) 的二次不等式，\(t\le\frac12\bigl(\eta+2\beta+\sqrt{\eta^2+4\eta\beta}\bigr)\le\eta+2\beta\)，这就是第一个界；由 \(\alpha\le1\) 得第二个。∎

## 例子

平面上的三条直线。在 \(\mathcal H=\mathbb C^2\) 中取单位向量 \(v_1=(1,0)\)、\(v_2=(-\frac12,\frac{\sqrt3}2)\)、\(v_3=(-\frac12,-\frac{\sqrt3}2)\)，\(B_j\colon\mathbb C\to \mathcal H\)，\(1\mapsto v_j\)，权 \(\gamma_j=1\)。则 \(Q=\sum v_jv_j^*=\frac32\cdot1\) 是标量（\(\eta=0\)），每个 \(B_j^*B_j=1\)（\(e=0\)）：这是由等距构成的紧框架。然而三个像远非正交，\(i\neq j\) 时 \(|\langle v_i,v_j\rangle|^2=\frac14\)：它们的维数之和 \(S=3>D=2\)，引理 1 迫使 \(\sum_{i\neq j}\|B_i^*B_j\|_{\mathrm{HS}}^2=\operatorname{tr}(Q^2)-S\ge S^2/D-S=\frac32\)，这里取等号（六个有序对，每个 \(\frac14\)）。把 \(v_3\) 换成 \(v_2\)，则 \(\operatorname{tr}Q=3\)，\(\operatorname{tr}(Q^2)=1+4+4\cdot\frac14=6\)，于是 \(1+\eta=6/\frac92\)，\(\eta=\frac13\)：迹比察觉到框架偏向一边。

## 在本问题中的作用

主线的张成定理（定理 B）用的是这一页的语言，但结论的形式不同。设有限群 \(\Gamma\) 酉地作用在目标空间 \(T\) 上，\(T_0\) 是一个稳定子空间，\(\mathrm{pr}_0\) 是到它的正交投影，\(B\colon S\to T\) 是规范化的 Poincaré 映射。平移族 \(\{sB\}_{s\in\Gamma}\) 的框架算子是 \(Q=\sum_s sBB^*s^{-1}\)，并且 \(\operatorname{tr}Q=\#\Gamma\,\|B\|_{\mathrm{HS}}^2\)，\(\operatorname{tr}(Q^2)=\#\Gamma\sum_s\|B^*sB\|_{\mathrm{HS}}^2\)。定理 B 的一个输入是二阶矩的界 \(\dim T_0\cdot\sum_s\|B^*sB\|_{\mathrm{HS}}^2\le\#\Gamma(1+\varepsilon)(\dim S)^2\)；当 \(\|B\|_{\mathrm{HS}}^2=\dim S\) 时，它就是迹比条件 \(\operatorname{tr}(Q^2)\le(1+\varepsilon)(\operatorname{tr}Q)^2/\dim T_0\)，即二阶矩几乎小到引理 1 的 Cauchy–Schwarz 下界所允许的程度（[[second-moment]]）。另一个输入是均方意义下的近等距：对每个子空间 \(U\subseteq S\)，\(\|\mathrm{pr}_0B\,\mathrm{pr}_U\|_{\mathrm{HS}}^2\ge\dim U-\varepsilon\dim S\)，它代替了这里对 Gram 块的条件 \(e\)（[[near-isometry]]）。由这两条推出的不是命题 2，而是：对 \(T_0\) 中每个维数为 \(\alpha\dim T_0\) 的子空间 \(F\)，某个 \(\mathrm{pr}_0sB\) 下 \(F\) 的原像维数至多 \(\bigl(\tfrac{1+\alpha}2+\tfrac32\varepsilon\bigr)\dim S\)；再贪婪地选取，个数满足 \(\#\Sigma\cdot\dim S\le\tfrac52\bigl(1+\log\tfrac1{16\varepsilon}\bigr)\dim T_0\) 的一组平移的像张成维数至少 \((1-16\varepsilon)\dim T_0\) 的子空间（[[few-translates-fill]]、[[proof-of-theorem-b]]）。命题 2 本身主线不用。

## 出处

- Christensen 2016、Casazza–Kutyniok 2013（有限框架、紧框架、框架算子）；Benedetto–Fickus 2003（有限规范紧框架与框架势）；Bhatia 1997（Hilbert–Schmidt 范数）；Welch 1974（由二阶矩得到秩的界）。
- Lean（提交 `72fead10`）：`New/Spanning/SecondMoment/FewTranslates.lean`（`New.hilbertSchmidtNorm`、`New.IsNearIsometry`、`New.isSpread_of_second_moment`、`New.IsSpread.exists_few_le_finrank_iSup_range`）；`New/Spanning/SecondMoment/SpanningTheorem.lean`（`New.Data.isNearIsometry_e₀_comp_scaledPoincare`、`New.Data.targetDim_mul_sum_hilbertSchmidtNorm_sq_le`、`New.Data.isSpread_goodPoincare`）。
- Liu，*The Rhythm of Primes*，§22.1，引理 22.1、定理 22.2 与 22.3，第 156–157 页；§22.2，定理 22.6，第 159 页。
